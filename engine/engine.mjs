#!/usr/bin/env node
// Blog engine helper: verse | check | build | publish. See engine/README.md.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARTICLES = path.join(ROOT, "lib/content/articles");
const QURAN_DIR = process.env.QURAN_DIR ?? "/mnt/project-files";
const [cmd, arg] = process.argv.slice(2);

const fail = (msg) => {
  console.error(msg);
  process.exit(1);
};
const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

const ZAD_PAGE = /^Level [1-4], pp?\. \d+/;

let verses;
function loadVerses() {
  if (verses) return verses;
  verses = new Map();
  const add = (file, approved) => {
    const full = path.join(QURAN_DIR, file);
    if (!fs.existsSync(full)) fail(`Verse file not found: ${full}. Set QURAN_DIR.`);
    for (const v of readJson(full).verses) {
      const key = `${v.surah}:${v.ayah}`;
      const entry = verses.get(key) ?? { segments: [], approved };
      entry.segments.push(v);
      verses.set(key, entry);
    }
  };
  add("quran-creole-approved-verses.json", true);
  add("quran-creole-surahs-112-114-not-sheikh-approved.json", false);
  return verses;
}

function lookup(ref) {
  const m = /^(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?$/.exec(ref);
  if (!m) throw new Error(`Bad Quran reference: ${ref}`);
  const from = Number(m[2]);
  const to = Number(m[3] ?? m[2]);
  if (to < from) throw new Error(`Bad Quran range: ${ref}`);
  const arabic = [];
  const creole = [];
  let approved = true;
  for (let n = from; n <= to; n++) {
    const entry = loadVerses().get(`${m[1]}:${n}`);
    if (!entry) throw new Error(`No approved Creole text for ${m[1]}:${n}`);
    const parts = [...entry.segments].sort((a, b) => a.segment - b.segment);
    // Segments of one ayah may each repeat the full Arabic.
    arabic.push([...new Set(parts.map((p) => p.arabic.replace(/\uFEFF/g, "").trim()))].join(" "));
    creole.push(parts.map((p) => p.creole.trim()).join(" "));
    approved &&= entry.approved;
  }
  return { ref, arabic: arabic.join(" ۝ "), creole: creole.join(" "), approved };
}

/** Forms the shared vocabulary list says to avoid: Markdown tables with "Use" and "Avoid" columns. */
function avoidedForms() {
  const file = path.join(QURAN_DIR, "vocabulary.md");
  if (!fs.existsSync(file)) return null;
  const forms = [];
  let columns = null;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    if (!line.trim().startsWith("|")) {
      columns = null;
      continue;
    }
    const cells = line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.replace(/[*`]/g, "").trim());
    if (!columns) {
      columns = { use: cells.findIndex((c) => /^use$/i.test(c)), avoid: cells.findIndex((c) => /^avoid$/i.test(c)) };
      continue;
    }
    if (columns.use < 0 || columns.avoid < 0 || /^:?-+:?$/.test(cells[0])) continue;
    for (const form of (cells[columns.avoid] ?? "").split(";").map((f) => f.trim()))
      if (/\p{L}/u.test(form)) forms.push({ form, use: cells[columns.use] });
  }
  return forms;
}

const plain = (s) => s.normalize("NFC").replace(/[\u2018\u2019\u02BC]/g, "'").toLowerCase();
const hasTerm = (text, form) =>
  new RegExp(`(?<![\\p{L}\\p{N}'])${plain(form).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "u").test(plain(text));

function readDraft(slug) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? "")) fail("Give a slug: lowercase letters, digits and dashes.");
  const dir = path.join(ROOT, "engine/posts", slug);
  const file = path.join(dir, "draft.md");
  if (!fs.existsSync(file)) fail(`No draft at ${file}`);
  const raw = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if (!m) fail("draft.md needs a --- header with title, excerpt and category.");
  const meta = Object.fromEntries(
    m[1].split("\n").filter(Boolean).map((l) => {
      const i = l.indexOf(":");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }),
  );
  return { dir, meta, body: m[2].trim(), hash: createHash("sha256").update(raw).digest("hex") };
}

const optionalJson = (dir, name) => {
  const file = path.join(dir, name);
  return fs.existsSync(file) ? readJson(file) : null;
};
const quranRefs = (body) => [...body.matchAll(/\[QURAN ([^\]]+)\]/g)].map((m) => m[1]);
const wordCount = (body) =>
  body.replace(/\[QURAN [^\]]+\]/g, "").split(/\s+/).filter((w) => /\p{L}/u.test(w)).length;

const STATIC_PAGES = new Set([
  "/", "/aprann", "/atik", "/chemen", "/kesyon", "/kisa-izlam-ye",
  "/kontakte-nou", "/poze-kesyon", "/resous", "/sou-nou",
]);

function check(slug) {
  const { dir, meta, body } = readDraft(slug);
  const errors = [];
  const warnings = [];
  const research = optionalJson(dir, "research.json");
  const categories = fs.readFileSync(path.join(ROOT, "lib/content/seed-categories.ts"), "utf8");

  const range = (name, value = "", min, max) => {
    if (value.length < min || value.length > max)
      errors.push(`${name} is ${value.length} characters, needs ${min}-${max}`);
  };
  range("title", meta.title, 30, 65);
  range("excerpt", meta.excerpt, 110, 160);
  if (!meta.category || !categories.includes(`slug: "${meta.category}"`))
    errors.push(`unknown category: ${meta.category}`);

  const words = wordCount(body);
  if (words < 500 || words > 1100) errors.push(`${words} words, needs 500-1100`);

  if (/:::/.test(body)) errors.push("Quran and hadith blocks are never typed by hand; use [QURAN x:y]");
  if (/[\u0621-\u064A]{2,}/.test(body)) errors.push("Arabic text typed by hand");
  if (/\[(HADITH|BIBLE|TODO)/i.test(body)) errors.push("unfinished placeholder");
  if (/<[a-z/!]/i.test(body)) errors.push("HTML is not allowed");

  const refs = quranRefs(body);
  if (!refs.length) warnings.push("no Quran verse in the post");
  for (const ref of refs) {
    if (!body.split("\n").includes(`[QURAN ${ref}]`)) errors.push(`[QURAN ${ref}] must be alone on its line`);
    try {
      if (!lookup(ref).approved) warnings.push(`${ref}: not approved on the platform, tell the sheikh`);
    } catch (e) {
      errors.push(e.message);
    }
    if (research && !research.quran?.some((q) => q.ref === ref)) errors.push(`${ref} is not in research.json`);
  }

  if (!research) errors.push("research.json is missing");
  else {
    for (const s of [...(research.sources ?? []), ...(research.hadith ?? [])])
      if (!/^https:\/\//.test(s.url ?? "")) errors.push(`source without an https link: ${s.title ?? s.ref}`);
    for (const r of research.rulings ?? []) {
      // Zad Academy's books come first; a Hanbali work only where Zad is silent.
      const inZad = ZAD_PAGE.test(r.zad ?? "");
      if (!inZad && r.zad !== "not covered")
        errors.push(`ruling must give "zad" as "Level N, p. N" or "not covered": ${r.ruling_en}`);
      if (!inZad && (!r.hanbali_work?.trim() || !/^https:\/\//.test(r.url ?? "")))
        errors.push(`not in Zad, so it needs a Hanbali work and link: ${r.ruling_en}`);
    }
    for (const h of research.hadith ?? [])
      if (!/sahih|hasan/i.test(h.grade ?? "")) errors.push(`hadith not graded sahih or hasan: ${h.ref}`);
  }

  const links = [...body.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1]);
  if (new Set(links).size < 2) errors.push("needs at least 2 links to other pages of the site");
  for (const link of links) {
    const article = /^\/atik\/([a-z0-9-]+)$/.exec(link);
    const ok = article
      ? fs.existsSync(path.join(ARTICLES, `${article[1]}.json`)) &&
        readJson(path.join(ARTICLES, `${article[1]}.json`)).status === "published"
      : STATIC_PAGES.has(link);
    if (!ok) errors.push(`link to a page that isn't live: ${link}`);
  }

  const readable = [meta.title, meta.excerpt, body.replace(/\]\([^)]*\)/g, "]").replace(/\[QURAN [^\]]+\]/g, "")].join("\n");
  const forms = avoidedForms();
  if (!forms) errors.push("vocabulary.md, the shared word list, is missing");
  else if (!forms.length) errors.push('vocabulary.md has no table with "Use" and "Avoid" columns');
  // Rules the list gives in its notes: names inside other names, and forms that are wrong only in our own text.
  const own = readable.replace(/Abou Dawoud/g, "");
  if (/(?<![\p{L}'’])[nwklym] ap(?!\p{L})/iu.test(own)) errors.push("write n'ap, w'ap, k'ap, l'ap, y'ap, m'ap with an apostrophe");
  if (hasTerm(own, "lapriyè")) errors.push('write "priyè", not "lapriyè", outside Quran quotes');
  if (hasTerm(`${meta.title}\n${meta.excerpt}`, "Bondye")) errors.push('write "Allah", not "Bondye", in the title and excerpt');
  for (const sentence of body.split(/(?<=[.?!])\s+/).filter((x) => hasTerm(x, "Bondye")))
    warnings.push(`"Bondye" is only for explaining Allah or for what others say: ${sentence}`);
  for (const { form, use } of forms ?? [])
    if (hasTerm(own, form)) errors.push(`"${form}" is on the avoid list, write "${use}"`);

  for (const w of warnings) console.log(`warning: ${w}`);
  for (const e of errors) console.log(`error: ${e}`);
  console.log(errors.length ? `FAILED: ${errors.length} error(s)` : `OK: ${words} words, verses ${refs.join(", ") || "none"}`);
  return errors.length === 0;
}

function toArticle(slug, status) {
  const { dir, meta, body } = readDraft(slug);
  const research = optionalJson(dir, "research.json");
  const file = path.join(ARTICLES, `${slug}.json`);
  const existing = fs.existsSync(file) ? readJson(file) : null;
  if (existing && existing.kind !== "blog") fail(`${slug} is already one of the site's articles.`);
  const filled = body.replace(/^\[QURAN ([^\]]+)\]$/gm, (_, ref) => {
    const v = lookup(ref);
    return `:::ayah{ref="${ref}"}\n\n${v.arabic}\n\n${v.creole}\n\n:::`;
  });
  const now = new Date().toISOString();
  const article = {
    id: existing?.id ?? `blog-${slug}`,
    slug,
    kind: "blog",
    category_slug: meta.category,
    title_ht: meta.title,
    excerpt_ht: meta.excerpt,
    body_ht: filled,
    reading_time_min: Math.max(2, Math.round(wordCount(body) / 180)),
    status,
    published_at: existing?.status === "published" ? existing.published_at : now,
    ...(existing?.status === "published" ? { updated_at: now } : {}),
    author: "Limyè Ayiti",
    sources: [
      ...(research?.rulings ?? [])
        .filter((r) => ZAD_PAGE.test(r.zad ?? ""))
        .map((r) => ({ title: `Zad Academy, Fiqh, ${r.zad}` })),
      ...(research?.hadith ?? []).map((h) => ({ title: h.ref, url: h.url })),
      ...(research?.sources ?? []).map((s) => ({ title: s.title, url: s.url })),
    ],
  };
  fs.writeFileSync(file, JSON.stringify(article, null, 2) + "\n");
  console.log(`${status}: ${path.relative(ROOT, file)}`);
}

function requireReviewed(slug) {
  if (!check(slug)) process.exit(1);
  const { dir } = readDraft(slug);
  const review = optionalJson(dir, "review.json");
  if (review?.verdict !== "pass") fail("The reviewer has not passed this post.");
  if (typeof review.has_ruling !== "boolean") fail("review.json must say has_ruling: true or false.");
}

/** Why the sheikh has to approve this post; empty when the owner is enough. */
function sheikhReasons(slug) {
  const { dir, body } = readDraft(slug);
  const research = optionalJson(dir, "research.json");
  const review = optionalJson(dir, "review.json");
  const reasons = [];
  if (review?.has_ruling || research?.rulings?.length) reasons.push("ruling");
  if (research?.hadith?.length) reasons.push("hadith");
  if (quranRefs(body).some((ref) => !lookup(ref).approved)) reasons.push("Quran wording not yet approved");
  if (review?.doubt || review?.for_scholar?.length) reasons.push("point the reviewer wants checked");
  return reasons;
}

switch (cmd) {
  case "verse":
    try {
      const v = lookup(arg ?? "");
      console.log(`${v.ref} ${v.approved ? "(approved by the sheikh)" : "(NOT approved on the platform)"}\n${v.arabic}\n${v.creole}`);
    } catch (e) {
      fail(e.message);
    }
    break;
  case "check":
    process.exit(check(arg) ? 0 : 1);
    break;
  case "build": {
    requireReviewed(arg);
    const { dir, hash } = readDraft(arg);
    const current = path.join(ARTICLES, `${arg}.json`);
    if (fs.existsSync(current) && readJson(current).status === "published")
      fail("This post is live. A changed version needs new approvals, then publish.");
    toArticle(arg, "draft");
    const reasons = sheikhReasons(arg);
    console.log(`approval needed: owner${reasons.length ? ` and sheikh (${reasons.join(", ")})` : ""}`);
    fs.writeFileSync(path.join(dir, "built.json"), JSON.stringify({ draft_sha256: hash }, null, 2) + "\n");
    break;
  }
  case "publish": {
    requireReviewed(arg);
    const { dir, hash } = readDraft(arg);
    const approval = optionalJson(dir, "approval.json");
    const needed = sheikhReasons(arg).length ? ["owner", "scholar"] : ["owner"];
    for (const who of needed)
      if (!approval?.[who]?.words?.trim() || !approval[who].date) fail(`Missing approval: ${who}`);
    if (optionalJson(dir, "built.json")?.draft_sha256 !== hash)
      fail("The words changed since the version that was approved. Build again and ask again.");
    toArticle(arg, "published");
    break;
  }
  default:
    fail("Usage: node engine/engine.mjs verse <s:a> | check <slug> | build <slug> | publish <slug>");
}
