import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { DAWAH_TOPICS } from "@/lib/content/topics";
import { openRouterChat } from "@/lib/ai/openrouter";
import { commitFileToGithub } from "@/lib/github/commit";
import type { Article } from "@/lib/content/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

const DEFAULT_MODEL =
  process.env.OPENROUTER_MODEL ?? "deepseek/deepseek-chat-v3-0324:free";

const GH_OWNER = "abdarrazzaq981";
const GH_REPO = "islam-limye-ayiti";
const GH_BRANCH = "main";

function dayOfYear(d: Date): number {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  const now = d.getTime();
  return Math.floor((now - start) / 86_400_000);
}

function todayHaitiISO(): { date: string; iso: string } {
  // Haiti is UTC-5 year-round (no DST). Cron fires at 13:00 UTC = 8am Haiti.
  const now = new Date();
  const haiti = new Date(now.getTime() - 5 * 60 * 60 * 1000);
  const date = haiti.toISOString().slice(0, 10);
  return { date, iso: now.toISOString() };
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function buildPrompt(topic: (typeof DAWAH_TOPICS)[number]): {
  system: string;
  user: string;
} {
  const system = `Ou se yon ekriven Mizilman ki ekri an Kreyòl Ayisyen pou yon piblik Ayisyen ki pa Mizilman. Ton ou: kalm, klè, respektye, semi-pwofesyonèl men aksesib (tankou yon zanmi entelijan k ap pataje yon bagay enpòtan). Pa preche. Pa kondane. Eksplike.

OBJEKTIF:
- Bay dawah (envitasyon respektye nan Izlam) bay moun ki pa Mizilman.
- Edike lektè a sou Izlam ak yon angle nouvo.
- Optimize pou SEO: title klè ak motkle, premye paragraf ki gen motkle prensipal yo, soutit (##) ki gen motkle SEO, repons dirèk pou featured snippets.

RÈG ESTRIK:
- Tout kontni dwe an Kreyòl Ayisyen natirèl (pa fransize, pa angle-ize).
- Itilize Markdown: ## pou soutit, **bold** pou aksan, > pou sitasyon, listes ak puces.
- Lè ou site Koran an, itilize blòk sa-a:
  :::ayah{ref="Sourat X:Y"}
  [tèks arab si w konnen-l, sinon sote-l]
  [tradiksyon kreyòl la]
  :::
- 1200 ak 2000 mo. Profon, men pa repetitif.
- Pa fè klèm sòti nan rèv. Pa envante hadith. Si w pa sèten, di-l jeneral.
- Pa atake lòt relijyon. Konpare ak respè lè li nesesè.
- Termine ak yon envitasyon dous, san presyon.

FÒMA RESPONS:
Ou DWE retounen yon objè JSON valid (pa gen tèks anvan oswa apre):
{
  "title_ht": "string (45-75 karaktè, SEO-friendly, an Kreyòl)",
  "excerpt_ht": "string (130-180 karaktè, meta description, an Kreyòl)",
  "body_ht": "string (Markdown, 1200-2000 mo)",
  "reading_time_min": number
}`;

  const user = `Sijè jodi a: ${topic.title_ht}

Kontèks/angle pou ekriven an (an angle pou klarte — men ekri atik la AN KREYÒL):
${topic.angle_en}

Kategori sit la: ${topic.category_slug}

Ekri atik la kounye-a. Retounen JSON SÈLMAN.`;

  return { system, user };
}

type ModelArticle = {
  title_ht: string;
  excerpt_ht: string;
  body_ht: string;
  reading_time_min: number;
};

function parseModelJson(raw: string): ModelArticle {
  // Strip code fences if present
  let s = raw.trim();
  if (s.startsWith("```")) {
    s = s.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  }
  // Sometimes models prefix narrative — find first { and last }
  const first = s.indexOf("{");
  const last = s.lastIndexOf("}");
  if (first >= 0 && last > first) s = s.slice(first, last + 1);

  const parsed = JSON.parse(s) as ModelArticle;
  if (
    typeof parsed.title_ht !== "string" ||
    typeof parsed.excerpt_ht !== "string" ||
    typeof parsed.body_ht !== "string"
  ) {
    throw new Error("Model JSON missing required fields");
  }
  if (typeof parsed.reading_time_min !== "number") {
    parsed.reading_time_min = Math.max(
      3,
      Math.round(parsed.body_ht.split(/\s+/).length / 200),
    );
  }
  return parsed;
}

function isAuthorized(req: Request): boolean {
  // Vercel Cron sends `Authorization: Bearer <CRON_SECRET>` when CRON_SECRET env is set.
  const secret = process.env.CRON_SECRET;
  if (!secret) return true; // dev / not configured — allow
  const auth = req.headers.get("authorization");
  return auth === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const { date, iso } = todayHaitiISO();
    const topic =
      DAWAH_TOPICS[dayOfYear(new Date()) % DAWAH_TOPICS.length];

    const { system, user } = buildPrompt(topic);
    const raw = await openRouterChat({
      model: DEFAULT_MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.75,
      max_tokens: 4500,
    });

    const generated = parseModelJson(raw);

    const titleSlug = slugify(generated.title_ht);
    const slug = `${date}-${titleSlug}`.slice(0, 80);

    const article: Article = {
      id: `auto-${randomUUID()}`,
      slug,
      category_slug: topic.category_slug,
      title_ht: generated.title_ht,
      excerpt_ht: generated.excerpt_ht,
      body_ht: generated.body_ht,
      reading_time_min: generated.reading_time_min,
      // Saved as draft so you can review in /admin/atik before it goes live.
      status: "draft",
      published_at: iso,
      author: "Editè (otomatik)",
    };

    const path = `lib/content/articles/${slug}.json`;
    const content = JSON.stringify(article, null, 2) + "\n";

    await commitFileToGithub({
      owner: GH_OWNER,
      repo: GH_REPO,
      branch: GH_BRANCH,
      path,
      content,
      message: `Daily draft: ${generated.title_ht} (${date})`,
    });

    return NextResponse.json({
      ok: true,
      slug,
      title: generated.title_ht,
      committed_path: path,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[cron/daily-article] failed:", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
