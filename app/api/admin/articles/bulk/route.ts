import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/content";
import {
  getArticleBySlug,
  writeArticle,
} from "@/lib/content/articles-store";
import { ADMIN_COOKIE_NAME, verifySession } from "@/lib/admin-session";

const schema = z.object({
  slugs: z.array(z.string().min(1)).min(1).max(100),
  status: z.enum(["draft", "published", "archived"]),
});

export async function POST(req: Request) {
  const cookieStore = await cookies();
  if (!verifySession(cookieStore.get(ADMIN_COOKIE_NAME)?.value)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  // Supabase mode: not handled — this is the file-mode bulk path.
  if (isSupabaseConfigured) {
    return NextResponse.json(
      { error: "bulk endpoint only available in file mode" },
      { status: 501 },
    );
  }

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const { slugs, status } = parsed.data;

  const updated: string[] = [];
  const missing: string[] = [];
  const nowIso = new Date().toISOString();

  for (const slug of slugs) {
    const existing = await getArticleBySlug(slug);
    if (!existing) {
      missing.push(slug);
      continue;
    }
    const next = {
      ...existing,
      status,
      published_at:
        status === "published" && existing.status !== "published"
          ? nowIso
          : existing.published_at,
    };
    await writeArticle(next);
    updated.push(slug);
  }

  return NextResponse.json({ ok: true, updated, missing, fileMode: true });
}
