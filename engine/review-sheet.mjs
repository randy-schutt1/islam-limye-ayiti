#!/usr/bin/env node
// Makes the page a person reads before approving a post: the full text as built,
// then the reviewer's points for the sheikh.
// Usage: node engine/review-sheet.mjs <slug> <output.html>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";

const [slug, out] = process.argv.slice(2);
if (!/^[a-z0-9-]+$/.test(slug ?? "") || !out) {
  console.error("Usage: node engine/review-sheet.mjs <slug> <output.html>");
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const article = read(`lib/content/articles/${slug}.json`);
const review = read(`engine/posts/${slug}/review.json`);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = async (s) =>
  String(await unified().use(remarkParse).use(remarkRehype).use(rehypeStringify).process(s));

const verses = [];
const text = article.body_ht
  .replace(/:::ayah\{ref="([^"]+)"\}\n\n(.+)\n\n(.+)\n\n:::/g, (_, ref, ar, ht) => {
    verses.push(`<figure><p class="ar" dir="rtl" lang="ar">${esc(ar)}</p><p>${esc(ht)}</p><figcaption>Kor'an ${esc(ref)}</figcaption></figure>`);
    return `VERSE${verses.length - 1}END`;
  });
const body = (await md(text)).replace(/<p>VERSE(\d+)END<\/p>/g, (_, i) => verses[i]);
// Embedded, because a missing Arabic font drops letters from the verses.
const face = (family, file, range) => {
  const data = fs.readFileSync(path.join(root, "engine/fonts", file)).toString("base64");
  return `@font-face{font-family:"${family}";src:url(data:font/woff2;base64,${data}) format("woff2");unicode-range:${range}}`;
};
const fonts = [
  face("Sheet Quran", "amiri-quran-extra-400-normal.woff2", "U+0-10FFFF"),
  face("Sheet Quran", "amiri-quran-arabic-400-normal.woff2", "U+0020,U+0600-06FF,U+0750-077F,U+08A0-08FF"),
  face("Sheet Salawat", "amiri-arabic-400-normal.woff2", "U+FDFA"),
].join("");
const ownerPoints = (review.for_owner ?? []).map((p) => `<li>${esc(p)}</li>`).join("");
const points = (review.for_scholar ?? []).map((p) => `<li>${esc(p)}</li>`).join("");

fs.writeFileSync(out, `<!doctype html><html lang="ht"><meta charset="utf-8"><title>${esc(article.title_ht)}</title>
<style>
${fonts}
@page{size:Letter;margin:18mm 20mm}
body{font:11.5pt/1.6 "Sheet Salawat","Source Sans 3","Inter",sans-serif;color:#16203a;max-width:44rem;margin:auto}
h1{font-size:22pt;line-height:1.2;color:#0b2e8a;margin:.2em 0}h2{font-size:14pt;color:#0b2e8a;margin:1.4em 0 .3em;break-after:avoid}
.note{color:#5a6278;font-size:10pt}figure{margin:1.2em 0;padding:1em 1.4em;background:#faf5e6;border-radius:8px;text-align:center;break-inside:avoid}
.ar{font:19pt/2 "Sheet Quran";margin:0 0 .4em}figcaption{font-size:9.5pt;color:#5a6278}
.points{break-inside:avoid;margin-top:2em}.points li{margin:.6em 0}a{color:#0b2e8a}
</style>
<p class="note">Draft for approval. Not on the site.</p>
<h1>${esc(article.title_ht)}</h1><p class="note">${esc(article.excerpt_ht)}</p>
${body}
${article.sources?.length ? `<h2>Sous</h2><ul class="note">${article.sources.map((s) => `<li>${s.url ? `<a href="${esc(s.url)}">${esc(s.title)}</a>` : esc(s.title)}</li>`).join("")}</ul>` : ""}
${ownerPoints ? `<section class="points"><h2>For the owner</h2><ol>${ownerPoints}</ol></section>` : ""}
${points ? `<section class="points"><h2>For the sheikh</h2><p>Please confirm or correct each point.</p><ol>${points}</ol></section>` : ""}
</html>`);
console.log(out);
