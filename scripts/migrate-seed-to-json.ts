import { promises as fs } from "node:fs";
import path from "node:path";
import { seedArticles } from "../lib/content/seed-articles";

const OUT_DIR = path.join(process.cwd(), "lib", "content", "articles");

async function main(): Promise<void> {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const article of seedArticles) {
    const file = path.join(OUT_DIR, `${article.slug}.json`);
    await fs.writeFile(file, JSON.stringify(article, null, 2) + "\n", "utf8");
    console.log(`wrote ${article.slug}.json`);
  }
  console.log(`\n✓ migrated ${seedArticles.length} articles to ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
