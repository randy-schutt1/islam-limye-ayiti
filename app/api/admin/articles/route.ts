import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";
import {
  getArticleBySlug,
  writeArticle,
} from "@/lib/content/articles-store";
import { ADMIN_COOKIE_NAME, verifySession } from "@/lib/admin-session";
import type { Article } from "@/lib/content/types";

const schema = z.object({
  slug: z.string().min(1),
  title_ht: z.string().min(1),
  excerpt_ht: z.string().optional().default(""),
  body_ht: z.string().min(1),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  reading_time_min: z.number().int().positive().optional(),
  category_slug: z.string().optional(),
});

type AdminCheck =
  | { mode: "file" }
  | { mode: "supabase"; supabase: Awaited<ReturnType<typeof loadSupabase>> }
  | { mode: "forbidden" };

async function loadSupabase() {
  const { createClient } = await import("@/lib/supabase/server");
  return createClient();
}

async function assertAdmin(): Promise<AdminCheck> {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const hasFileSession = verifySession(session);

  if (!isSupabaseConfigured) {
    return hasFileSession ? { mode: "file" } : { mode: "forbidden" };
  }

  const supabase = await loadSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return hasFileSession ? { mode: "file" } : { mode: "forbidden" };
  }
  const { data: prof } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  if (prof?.role !== "admin") return { mode: "forbidden" };
  return { mode: "supabase", supabase };
}

function estimateReadingTime(body: string): number {
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

async function writeFileMode(
  data: z.infer<typeof schema>,
  isCreate: boolean,
): Promise<NextResponse> {
  const existing = await getArticleBySlug(data.slug);
  if (isCreate && existing) {
    return NextResponse.json(
      { error: "Yon atik ak menm slug la deja egziste" },
      { status: 409 },
    );
  }
  const nowIso = new Date().toISOString();
  const next: Article = {
    // Keep fields this form doesn't edit (kind, sources).
    ...existing,
    id: existing?.id ?? `art-${data.slug}`,
    slug: data.slug,
    category_slug: data.category_slug ?? existing?.category_slug ?? data.slug,
    title_ht: data.title_ht,
    excerpt_ht: data.excerpt_ht,
    body_ht: data.body_ht,
    cover_image_url: existing?.cover_image_url,
    reading_time_min:
      data.reading_time_min ?? estimateReadingTime(data.body_ht),
    status: data.status,
    published_at:
      data.status === "published"
        ? existing?.status === "published" && existing.published_at
          ? existing.published_at
          : nowIso
        : existing?.published_at ?? nowIso,
    author: existing?.author ?? "Editè",
  };
  await writeArticle(next);
  return NextResponse.json({ ok: true, fileMode: true });
}

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success)
    return NextResponse.json({ error: "invalid" }, { status: 400 });

  const auth = await assertAdmin();
  if (auth.mode === "forbidden")
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (auth.mode === "file") return writeFileMode(parsed.data, true);

  const { supabase } = auth;
  const { error } = await supabase.from("articles").insert({
    slug: parsed.data.slug,
    title_ht: parsed.data.title_ht,
    excerpt_ht: parsed.data.excerpt_ht,
    body_ht: parsed.data.body_ht,
    status: parsed.data.status,
    reading_time_min: parsed.data.reading_time_min ?? null,
    published_at:
      parsed.data.status === "published" ? new Date().toISOString() : null,
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function PUT(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success)
    return NextResponse.json({ error: "invalid" }, { status: 400 });

  const auth = await assertAdmin();
  if (auth.mode === "forbidden")
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (auth.mode === "file") return writeFileMode(parsed.data, false);

  const { supabase } = auth;
  const { error } = await supabase
    .from("articles")
    .update({
      title_ht: parsed.data.title_ht,
      excerpt_ht: parsed.data.excerpt_ht,
      body_ht: parsed.data.body_ht,
      status: parsed.data.status,
      reading_time_min: parsed.data.reading_time_min ?? null,
      published_at:
        parsed.data.status === "published" ? new Date().toISOString() : null,
    })
    .eq("slug", parsed.data.slug);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
