import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/** Written by scripts/add-pamphlet.py. A file here means the pamphlet is live. */
export type Pamphlet = {
  slug: string;
  title_ht: string;
  description_ht: string;
  sort_order: number;
  /** Date the sheikh signed the pamphlet off. */
  approved_on: string;
  pages: number;
  phone_bytes: number;
  print_bytes: number;
  cover: { width: number; height: number };
};

const PAMPHLETS_DIR = path.join(process.cwd(), "lib", "content", "pamphlets");

export async function getPamphlets(): Promise<Pamphlet[]> {
  // The folder is absent until the first pamphlet is added.
  const names = await fs.readdir(PAMPHLETS_DIR).catch(() => [] as string[]);
  const pamphlets = await Promise.all(
    names
      .filter((name) => name.endsWith(".json"))
      .map(
        async (name) =>
          JSON.parse(
            await fs.readFile(path.join(PAMPHLETS_DIR, name), "utf8"),
          ) as Pamphlet,
      ),
  );
  return pamphlets.sort((a, b) => a.sort_order - b.sort_order);
}
