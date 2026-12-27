import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const pwPath = path.join(REPO_ROOT, 'motion', 'node_modules', 'playwright-core', 'index.mjs');
const { chromium } = await import(pathToFileURL(pwPath).href);

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

// Hard safety guard: verify ZERO WhatsApp references remain in any publication template
const srcDir = path.join(__dirname, 'src');
for (const f of fs.readdirSync(srcDir).filter((x) => x.endsWith('.html'))) {
  const txt = fs.readFileSync(path.join(srcDir, f), 'utf-8');
  if (/whatsapp|واتساب/i.test(txt)) {
    throw new Error(`VIOLATION: WhatsApp reference still found in ${f}!`);
  }
}

const assets = {
  logoWhite: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-white.png')),
  logoDark: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-dark.png')),
  bottles: toDataUri(path.join(REPO_ROOT, 'public', 'assets', 'images', 'hero-bottles.webp')),
  pour: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'nb-oil-pour-sunlit.jpg')),
  harvest: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'nb-harvest-sunlit.jpg')),
  table: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'nb-table-terroir-sunlit.jpg')),
  stoneMill: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'nb-stone-mill-sunlit.jpg')),
  courtyard: toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'nb-tlemcen-courtyard-oil.jpg')),
};

const jobs = [
  { html: 'pub-01-recolte-feed.html', out: 'pub-01-recolte-feed.png', width: 1080, height: 1350 },
  { html: 'pub-02-editorial-cream-feed.html', out: 'pub-02-editorial-cream-feed.png', width: 1080, height: 1350 },
  { html: 'pub-03-offres-story.html', out: 'pub-03-offres-story.png', width: 1080, height: 1920 },
  { html: 'pub-04-savoir-faire-feed.html', out: 'pub-04-savoir-faire-feed.png', width: 1080, height: 1350 },
  { html: 'pub-05-trituration-pro-feed.html', out: 'pub-05-trituration-pro-feed.png', width: 1080, height: 1350 },
  { html: 'pub-06-table-terroir-feed.html', out: 'pub-06-table-terroir-feed.png', width: 1080, height: 1350 },
];

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});

for (const job of jobs) {
  const ctx = await browser.newContext({ viewport: { width: job.width, height: job.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(path.join(srcDir, job.html)).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(async (a) => {
    window.setAssets(a);
    if (typeof window.setTime === 'function') window.setTime(99);
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = r; img.onerror = r; })
      )
    );
  }, assets);
  await page.waitForTimeout(260);
  const outPath = path.join(__dirname, job.out);
  await page.screenshot({ path: outPath, type: 'png' });
  console.log(`Rendered ${job.out} (${job.width}x${job.height}, ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
  await ctx.close();
}

await browser.close();
