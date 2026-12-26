import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ffmpegPath from 'ffmpeg-static';
import { chromium } from 'playwright-core';
import { generatePromoAudioWav } from './audio.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const IMAGES_DIR = path.join(PROJECT_ROOT, 'public', 'assets', 'images');
const PUBLIC_MOTION_DIR = path.join(PROJECT_ROOT, 'public', 'assets', 'motion');

const CHROME_CANDIDATES = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

function findBrowserExecutable() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error('No Chrome/Edge executable found on this machine.');
}

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime =
    ext === '.png'
      ? 'image/png'
      : ext === '.webp'
        ? 'image/webp'
        : 'image/jpeg';
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

function runFfmpeg(args) {
  return new Promise((resolve, reject) => {
    const proc = spawn(ffmpegPath, args, { stdio: ['pipe', 'ignore', 'pipe'] });
    let stderr = '';
    proc.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    proc.on('close', (code) => {
      if (code === 0) resolve(stderr);
      else reject(new Error(`ffmpeg exited ${code}:\n${stderr.slice(-1200)}`));
    });
  });
}

async function renderSceneToPipes({
  browser,
  htmlPath,
  width,
  height,
  fps,
  durationSec,
  assets,
  outputMp4,
  outputWebm,
  audioWavPath,
  crfMp4 = '24',
  crfWebm = '34',
}) {
  const totalFrames = Math.round(fps * durationSec);
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
  await page.evaluate(async (assetMap) => {
    window.setAssets(assetMap);
    await document.fonts.ready;
    // Wait for all injected data-URI images to decode
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? img.decode().catch(() => {}) : new Promise((r) => { img.onload = r; img.onerror = r; })
      )
    );
  }, assets);

  // Pipe JPEG quality 96 frames directly into ffmpeg (fast, sharp, zero disk thrash)
  const mp4Args = [
    '-y',
    '-f', 'image2pipe',
    '-vcodec', 'mjpeg',
    '-framerate', String(fps),
    '-i', 'pipe:0',
  ];

  if (audioWavPath) {
    mp4Args.push('-i', audioWavPath);
  }

  mp4Args.push(
    '-c:v', 'libx264',
    '-preset', 'slow',
    '-crf', crfMp4,
    '-pix_fmt', 'yuv420p',
    '-colorspace', 'bt709',
    '-color_primaries', 'bt709',
    '-color_trc', 'bt709',
    '-movflags', '+faststart'
  );

  if (audioWavPath) {
    mp4Args.push('-c:a', 'aac', '-b:a', '128k', '-shortest');
  } else {
    mp4Args.push('-an');
  }

  mp4Args.push(outputMp4);

  const ffmpegProc = spawn(ffmpegPath, mp4Args, { stdio: ['pipe', 'ignore', 'pipe'] });
  let stderr = '';
  ffmpegProc.stderr.on('data', (c) => { stderr += c.toString(); });

  const done = new Promise((resolve, reject) => {
    ffmpegProc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg mp4 exited ${code}:\n${stderr.slice(-1200)}`));
    });
  });

  const t0 = Date.now();
  for (let frame = 0; frame < totalFrames; frame++) {
    const t = frame / fps;
    await page.evaluate((sec) => window.renderAt(sec), t);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ffmpegProc.stdin.write(buf)) {
      await new Promise((r) => ffmpegProc.stdin.once('drain', r));
    }
    if (frame % Math.max(1, Math.floor(totalFrames / 5)) === 0 || frame === totalFrames - 1) {
      const pct = Math.round(((frame + 1) / totalFrames) * 100);
      console.log(`  [${path.basename(outputMp4)}] ${pct}% (${frame + 1}/${totalFrames})`);
    }
  }
  ffmpegProc.stdin.end();
  await done;
  await context.close();
  console.log(`  Encoded ${path.basename(outputMp4)} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

  // Optional VP9 WebM transcode from the high-quality H.264 master
  if (outputWebm) {
    const tWebm = Date.now();
    await runFfmpeg([
      '-y',
      '-i', outputMp4,
      '-c:v', 'libvpx-vp9',
      '-b:v', '0',
      '-crf', crfWebm,
      '-row-mt', '1',
      '-deadline', 'good',
      '-cpu-used', '2',
      '-pix_fmt', 'yuv420p',
      '-an',
      outputWebm,
    ]);
    console.log(`  Encoded ${path.basename(outputWebm)} in ${((Date.now() - tWebm) / 1000).toFixed(1)}s`);
  }
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1];
  const executablePath = findBrowserExecutable();
  console.log('Browser:', executablePath);
  console.log('FFmpeg:', ffmpegPath);

  const assets = {
    logoWhite: toDataUri(path.join(IMAGES_DIR, 'logo_transparent_crop.png')),
    history: toDataUri(path.join(IMAGES_DIR, 'history_ancestors_new.jpg')),
    oil: toDataUri(path.join(IMAGES_DIR, 'product_detail.webp')),
    bottles: toDataUri(path.join(IMAGES_DIR, 'hero_background_real.jpg')),
  };

  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--disable-gpu-sandbox', '--font-render-hinting=none'],
  });

  try {
    if (!onlyArg || onlyArg === 'hero') {
      console.log('\n=== 1. Rendering Hero Web Loop (1920x1080, 60fps, 8s, seamless) ===');
      const heroMp4 = path.join(__dirname, 'hero-loop.mp4');
      const heroWebm = path.join(__dirname, 'hero-loop.webm');
      await renderSceneToPipes({
        browser,
        htmlPath: path.join(__dirname, 'scenes', 'hero-loop.html'),
        width: 1920,
        height: 1080,
        fps: 60,
        durationSec: 8,
        assets,
        outputMp4: heroMp4,
        outputWebm: heroWebm,
        crfMp4: '25',
        crfWebm: '36',
      });

      // Mirror web assets into public/assets/motion for Vite build
      fs.mkdirSync(PUBLIC_MOTION_DIR, { recursive: true });
      fs.copyFileSync(heroMp4, path.join(PUBLIC_MOTION_DIR, 'hero-loop.mp4'));
      fs.copyFileSync(heroWebm, path.join(PUBLIC_MOTION_DIR, 'hero-loop.webm'));
    }

    if (!onlyArg || onlyArg === 'promo') {
      console.log('\n=== 2. Rendering Vertical Launch Film (1080x1920, 30fps, 20s, FR/AR) ===');
      const wavPath = path.join(__dirname, '_promo_audio.wav');
      generatePromoAudioWav(wavPath, 20);
      const promoMp4 = path.join(__dirname, 'huilerie-hennane-promo.mp4');
      await renderSceneToPipes({
        browser,
        htmlPath: path.join(__dirname, 'scenes', 'promo-vertical.html'),
        width: 1080,
        height: 1920,
        fps: 30,
        durationSec: 20,
        assets,
        outputMp4: promoMp4,
        audioWavPath: wavPath,
        crfMp4: '22',
      });
      fs.rmSync(wavPath, { force: true });
    }
  } finally {
    await browser.close();
  }

  // Print final deliverable sizes
  console.log('\n=== Deliverables ===');
  for (const name of ['hero-loop.mp4', 'hero-loop.webm', 'huilerie-hennane-promo.mp4']) {
    const p = path.join(__dirname, name);
    if (fs.existsSync(p)) {
      const mb = (fs.statSync(p).size / (1024 * 1024)).toFixed(2);
      console.log(`  ${name}: ${mb} MB`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
