// Makes the files in drafts/ readable on the site. Runs before `dev` and
// `build`. Pamphlets show on the live site too, labelled as drafts, until the
// sheikh signs them off. Draft books show only in previews and `pnpm dev`.
import { cpSync, existsSync, rmSync } from "node:fs";

for (const [from, to, live] of [
  ["drafts/bwochi", "public/bwochi-bouyon", true],
  ["drafts/liv", "public/liv-bouyon", false],
]) {
  rmSync(to, { recursive: true, force: true });
  if ((live || process.env.VERCEL_ENV !== "production") && existsSync(from)) {
    cpSync(from, to, { recursive: true });
  }
}
