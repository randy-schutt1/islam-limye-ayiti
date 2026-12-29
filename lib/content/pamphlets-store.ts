import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/** Written by scripts/add-pamphlet.py. */
export type Pamphlet = {
  slug: string;
  title_ht: string;
  description_ht: string;
  sort_order: number;
  /** Date the sheikh signed the pamphlet off. null = draft. */
  approved_on: string | null;
  pages: number;
  phone_bytes: number;
  print_bytes: number;
  cover: { width: number; height: number };
};

const APPROVED_DIR = path.join(process.cwd(), "lib", "content", "pamphlets");
// Filled by scripts/copy-drafts.mjs, which skips production builds.
const DRAFTS_DIR = path.join(process.cwd(), "public", "bwochi-bouyon");

async function readDir(dir: string): Promise<Pamphlet[]> {
  const names = await fs.readdir(dir).catch(() => [] as string[]);
  return Promise.all(
    names
      .filter((name) => name.endsWith(".json"))
      .map(
        async (name) =>
          JSON.parse(await fs.readFile(path.join(dir, name), "utf8")) as Pamphlet,
      ),
  );
}

export async function getPamphlets(): Promise<Pamphlet[]> {
  const [approved, drafts] = await Promise.all([
    readDir(APPROVED_DIR),
    process.env.VERCEL_ENV === "production" ? [] : readDir(DRAFTS_DIR),
  ]);
  return [...approved, ...drafts].sort((a, b) => a.sort_order - b.sort_order);
}
