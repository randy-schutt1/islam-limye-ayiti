// Makes draft pamphlets and books readable in previews and `pnpm dev`, never on
// the live site. Runs before `dev` and `build`.
import { cpSync, existsSync, rmSync } from "node:fs";

for (const [from, to] of [
  ["drafts/bwochi", "public/bwochi-bouyon"],
  ["drafts/liv", "public/liv-bouyon"],
]) {
  rmSync(to, { recursive: true, force: true });
  if (process.env.VERCEL_ENV !== "production" && existsSync(from)) {
    cpSync(from, to, { recursive: true });
  }
}
