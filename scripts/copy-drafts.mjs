// Makes draft pamphlets downloadable in previews and `pnpm dev`, never on the
// live site. Runs before `dev` and `build`.
import { cpSync, existsSync, rmSync } from "node:fs";

const from = "drafts/bwochi";
const to = "public/bwochi-bouyon";

rmSync(to, { recursive: true, force: true });
if (process.env.VERCEL_ENV !== "production" && existsSync(from)) {
  cpSync(from, to, { recursive: true });
}
