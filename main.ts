// Starlight Duel （星辉牌局） — entry point (Node 22+, standard library only).
// Hands the game in: copies game/ and screenshots/ beside this file to /output
// (MAKEFUN_OUTPUT_DIR outside the grader) and writes dossier.json there with the
// vendored make.fun library, exactly as the kit requires.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(here, "game", "index.html"))) {
  console.error("game/index.html not found — nothing to hand in.");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps for this bounty (kit.json): dossier text 160 KiB, at most
// 4 screenshots of 256 KiB each, game/ at most 993 entries / 48 MiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Starlight Duel handed in -> ${join(out, "dossier.json")}`);
console.log("Open game/index.html in any desktop browser. Fully offline, no network requests.");
