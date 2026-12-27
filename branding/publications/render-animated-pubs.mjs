import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Renders 4 flagship animated MP4 social publications (30fps, H.264 BT.709, +faststart)
 * deterministically from the HTML publication templates via Playwright `window.setTime(t)`
 * piped directly to FFmpeg (zero intermediate PNG sprawl) + unique real acoustic oud excerpts
 * from `branding/assets/audio-oud-ccbysa.ogg` (Houssem Bettaibi, CC BY-SA 3.0).
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const FFMPEG = path.join(REPO_ROOT, 'motion', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const PW_PATH = path.join(REPO_ROOT, 'motion', 'node_modules', 'playwright-core', 'index.mjs');
const REAL_OUD = path.join(REPO_ROOT, 'branding', 'assets', 'audio-oud-ccbysa.ogg');
const OUT_DIR = path.join(__dirname, 'animated');
fs.mkdirSync(OUT_DIR, { recursive: true });

const { chromium } = await import(pathToFileURL(PW_PATH).href);

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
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

const JOBS = [
  { html: 'pub-01-recolte-feed.html', out: 'pub-01-recolte-feed.mp4', width: 1080, height: 1350, dur: 7.0, audioOffset: 2.0 },
  { html: 'pub-03-offres-story.html', out: 'pub-03-offres-story.mp4', width: 1080, height: 1920, dur: 8.0, audioOffset: 11.5 },
  { html: 'pub-05-trituration-pro-feed.html', out: 'pub-05-trituration-pro-feed.mp4', width: 1080, height: 1350, dur: 7.5, audioOffset: 22.0 },
  { html: 'pub-06-table-terroir-feed.html', out: 'pub-06-table-terroir-feed.mp4', width: 1080, height: 1350, dur: 7.0, audioOffset: 31.5 },
];

const FPS = 30;
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});

for (const job of JOBS) {
  const totalFrames = Math.round(job.dur * FPS);
  const outPath = path.join(OUT_DIR, job.out);
  console.log(`Rendering animated ${job.out} (${job.width}x${job.height}, ${job.dur.toFixed(1)}s, ${totalFrames} frames)...`);

  const ctx = await browser.newContext({ viewport: { width: job.width, height: job.height }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(pathToFileURL(path.join(__dirname, 'src', job.html)).href, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(async (a) => {
    window.setAssets(a);
    window.setTime(0);
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = r; img.onerror = r; })
      )
    );
  }, assets);
  await page.waitForTimeout(150);

  const ff = spawn(
    FFMPEG,
    [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-framerate', String(FPS),
      '-i', 'pipe:0',
      '-ss', job.audioOffset.toFixed(2),
      '-t', job.dur.toFixed(2),
      '-i', REAL_OUD,
      '-filter_complex',
      `[1:a]aresample=48000,highpass=f=75,equalizer=f=240:width_type=o:width=1.4:g=2.0,equalizer=f=3200:width_type=o:width=1.8:g=1.0,aecho=0.8:0.86:24:0.14,afade=t=in:st=0:d=0.35,afade=t=out:st=${(job.dur - 0.9).toFixed(2)}:d=0.90,loudnorm=I=-14:TP=-1.5:LRA=9[a]`,
      '-map', '0:v',
      '-map', '[a]',
      '-r', String(FPS),
      '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'medium', '-crf', '18',
      '-pix_fmt', 'yuv420p',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
      '-movflags', '+faststart',
      '-t', job.dur.toFixed(2),
      outPath,
    ],
    { stdio: ['pipe', 'ignore', 'pipe'] }
  );

  let stderr = '';
  ff.stderr.on('data', (c) => { stderr += c.toString(); });
  const donePromise = new Promise((resolve, reject) => {
    ff.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg [${job.out}] exited ${code}:\n${stderr.slice(-1400)}`));
    });
  });

  for (let f = 0; f < totalFrames; f++) {
    const t = f / FPS;
    await page.evaluate((time) => window.setTime(time), t);
    const pngBuf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(pngBuf)) {
      await new Promise((r) => ff.stdin.once('drain', r));
    }
  }
  ff.stdin.end();
  await donePromise;
  await ctx.close();

  const mb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
  console.log(`  OK animated/${job.out} (${mb} MB)`);
}

await browser.close();
console.log('All 4 animated publications rendered cleanly!');
