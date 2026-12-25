import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = await readFile(resolve(root, 'game/index.html'), 'utf8');
const main = await readFile(resolve(root, 'main.ts'), 'utf8');
assert.match(html, /\[hidden\]\s*\{\s*display:\s*none\s*!important\s*\}/);
assert.doesNotMatch(html, /<(?:script|link|img|audio|video)\b[^>]*(?:src|href)=["'](?:https?:)?\/\//i);
assert.doesNotMatch(html, /url\(["']?https?:\/\//i);
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
assert.equal(scripts.length, 1);
new Function(scripts[0][1]);
for (const feature of ['#world', '#mini', '#quest', '#mapbox', '#log', '#start', 'places', 'shells', 'boat', 'tideLevel', 'localStorage']) {
  assert.ok(html.includes(feature), `feature ${feature}`);
}
for (const feature of ['buildDossier', 'MAKEFUN_OUTPUT_DIR', 'game_max_files', 'screenshots']) assert.ok(main.includes(feature), feature);
console.log('PASS static gate: hidden safeguard, no external refs, valid inline script, tide world systems, dossier build');
