import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const game = join(root, 'game');
const shots = join(root, 'screenshots');
mkdirSync(shots, { recursive: true });
let playwright;
try { playwright = await import('playwright'); } catch {
  playwright = createRequire('/home/hatch/workspace/makefun/tools/pwshot/package.json')('playwright');
}
const { chromium } = playwright;
const server = createServer(async (req, res) => {
  const name = (req.url ?? '/').split('?')[0] === '/' ? '/index.html' : (req.url ?? '/');
  try { const body = await readFile(join(game, name)); res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); res.end(body); }
  catch { res.writeHead(404); res.end('not found'); }
});
await new Promise(resolveServer => server.listen(0, '127.0.0.1', resolveServer));
const port = server.address().port;
const exe = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const browser = await chromium.launch({ headless: true, ...(existsSync(exe) ? { executablePath: exe } : {}) });
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
const failures = [];
page.on('pageerror', error => failures.push(`pageerror: ${error.message}`));
page.on('request', request => { if (!request.url().startsWith(`http://127.0.0.1:${port}/`)) failures.push(`external request: ${request.url()}`); });
const shot = name => page.screenshot({ path: join(shots, name), type: 'jpeg', quality: 80 });
const move = async (key, ms) => { await page.keyboard.down(key); await page.waitForTimeout(ms); await page.keyboard.up(key); };

await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load' });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'load' });
await page.click('#start');
await page.waitForTimeout(400);
if (await page.locator('#tutorial:not(.off)').count()) await page.click('#guideclose');
await page.waitForTimeout(900);
await shot('1-map.jpg');
for(let i=0;i<40 && !(await page.locator('#interact').innerText()).includes('Oldlight');i++) await move('w',400);
await page.keyboard.press('e');
await page.waitForTimeout(250);
assert.match(await page.locator('#visits').innerText(), /1 \/ 7/);
assert.match(await page.locator('#logline').innerText(), /Oldlight|light/i);
await shot('2-landmark.jpg');
for(let i=0;i<40 && !(await page.locator('#interact').innerText()).includes('skiff');i++) await move('s',400);
await page.keyboard.press('e');
await page.waitForTimeout(1700);
await page.keyboard.press('e');
await page.waitForTimeout(250);
assert.match(await page.locator('#logline').innerText(), /silverfin|redtail|moon carp|bright/i);
await shot('3-boat.jpg');
for(let i=0;i<40 && (await page.locator('#shells').innerText())!=='1';i++){await move('a',200);await move('w',200);}
await page.waitForTimeout(300);
assert.equal(await page.locator('#shells').innerText(), '1');
assert.match(await page.locator('#logline').innerText(), /MOON SHELL|shell/i);
await shot('4-quest.jpg');
assert.deepEqual(failures, [], failures.join('\n'));
await browser.close();
server.close();
console.log('PASS playtest: movement, landmark, boat, shell, 4 JPEG q80 screenshots, zero external requests/pageerrors');
