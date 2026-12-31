// Makes the pamphlets in drafts/bwochi downloadable. They show on the live site
// too, labelled as drafts, until the sheikh signs them off. Runs before `dev`
// and `build`.
import { cpSync, existsSync, rmSync } from "node:fs";

const from = "drafts/bwochi";
const to = "public/bwochi-bouyon";

rmSync(to, { recursive: true, force: true });
if (existsSync(from)) {
  cpSync(from, to, { recursive: true });
}
