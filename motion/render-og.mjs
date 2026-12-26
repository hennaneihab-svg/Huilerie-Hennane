import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const IMAGES_DIR = path.join(PROJECT_ROOT, 'public', 'assets', 'images');
const OUT_PATH = path.join(IMAGES_DIR, 'og-huilerie-hennane.jpg');

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

const executablePath = CHROME_CANDIDATES.find((c) => fs.existsSync(c));
const logoUri = toDataUri(path.join(IMAGES_DIR, 'logo_transparent_crop.png'));
const bottlesUri = toDataUri(path.join(IMAGES_DIR, 'hero_background_real.jpg'));

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Fraunces:opsz,wght@9..144,600&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    background: #121810; color: #F7F4EE;
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    display: grid; grid-template-columns: 700px 500px;
  }
  .left {
    padding: 52px 58px;
    display: flex; flex-direction: column; justify-content: space-between;
    background: radial-gradient(circle at 20% 25%, #23331F 0%, #121810 75%);
    border-right: 1px solid rgba(216, 172, 82, 0.25);
  }
  .brand { display: flex; align-items: center; gap: 18px; }
  .brand img { height: 54px; width: auto; }
  .eyebrow {
    font-size: 14px; letter-spacing: 0.22em; text-transform: uppercase;
    color: #D8AC52; font-weight: 700;
  }
  h1 {
    font-family: 'Fraunces', Georgia, serif;
    font-size: 62px; line-height: 1.04; letter-spacing: -0.02em;
    color: #F7F4EE; margin-top: 18px;
  }
  .ar {
    font-family: 'Amiri', serif; font-size: 40px; color: #D8AC52;
    margin-top: 8px; direction: rtl; text-align: left;
  }
  .sub {
    font-size: 21px; line-height: 1.45; color: rgba(247, 244, 238, 0.85);
    margin-top: 20px; max-width: 560px;
  }
  .bar {
    display: flex; align-items: center; gap: 14px;
    padding-top: 22px; border-top: 1px solid rgba(216, 172, 82, 0.25);
    font-size: 16px; color: #F7F4EE; font-weight: 600;
  }
  .badge {
    background: #B88A2E; color: #1C1E19; padding: 8px 18px;
    border-radius: 999px; font-weight: 700; font-size: 15px;
  }
  .right { position: relative; overflow: hidden; background: #1B2718; }
  .right img { width: 100%; height: 100%; object-fit: cover; object-position: center 45%; }
  .right::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(18,24,16,0.35) 0%, rgba(18,24,16,0.05) 45%, rgba(18,24,16,0.18) 100%);
  }
</style>
</head>
<body>
  <div class="left">
    <div class="brand">
      <img src="${logoUri}" alt="Huilerie Hennane" />
      <span class="eyebrow">Sabra · Tlemcen · Depuis 1970</span>
    </div>
    <div>
      <h1>Huilerie Hennane</h1>
      <div class="ar">معصرة هنان بصبرة</div>
      <p class="sub">Extraction à froid sur meule en pierre et scourtins. Vente directe au moulin (1 L, 5 L, gros volumes) et trituration.</p>
    </div>
    <div class="bar">
      <span class="badge">Vente directe au moulin</span>
      <span>043 53 17 32 · Sabra, Tlemcen</span>
    </div>
  </div>
  <div class="right">
    <img src="${bottlesUri}" alt="Huile d'olive Huilerie Hennane" />
  </div>
</body>
</html>`;

const browser = await chromium.launch({ executablePath, headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: OUT_PATH, type: 'jpeg', quality: 90 });
await browser.close();
console.log('Generated OG image:', OUT_PATH, Math.round(fs.statSync(OUT_PATH).size / 1024), 'KB');
