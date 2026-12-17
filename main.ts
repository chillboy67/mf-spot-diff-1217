// SPOT IT! — hand-in program (Node 22, standard library only).
// Copies this repository's game/ and screenshots/ into the output folder and
// writes dossier.json there with the vendored buildDossier, the summary the
// judge reads. Run twice, it must write the same bytes both times.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps for a game entry: dossier text, screenshot count and
// size, and the game tree's file count, bytes and path length.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree(join(here, 'game'), join(out, 'game'));
copyTree(join(here, 'screenshots'), join(out, 'screenshots'));

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
  console.log(`SPOT IT! dossier written (${dossier.length} bytes), screenshots: ${shots.join(', ')}`);
  console.log('Open game/index.html in a browser to play: 5 scenes, 31 differences,');
  console.log('timed rounds, combo scoring, hints and star ratings — zero dependencies.');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier failed: ${err.message}`);
    process.exit(1);
  }
  throw err;
}
