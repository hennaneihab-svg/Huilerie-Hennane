import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { generateAdAudioWav } from './audio-bed.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const FFMPEG = path.join(REPO_ROOT, 'motion', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const PW_PATH = path.join(REPO_ROOT, 'motion', 'node_modules', 'playwright-core', 'index.mjs');
const SOURCE_VIDEO = 'C:\\Users\\pccom\\Desktop\\IMG_4686.MOV';
const TMP_DIR = path.join(__dirname, '.tmp');
fs.mkdirSync(TMP_DIR, { recursive: true });

const { chromium } = await import(pathToFileURL(PW_PATH).href);

function toDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  return `data:${mime};base64,${fs.readFileSync(filePath).toString('base64')}`;
}

function runFfmpeg(args, label) {
  return new Promise((resolve, reject) => {
    const proc = spawn(FFMPEG, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let err = '';
    proc.stderr.on('data', (c) => { err += c.toString(); });
    proc.on('close', (code) => {
      if (code === 0) resolve(err);
      else reject(new Error(`ffmpeg [${label}] exited ${code}:\n${err.slice(-1400)}`));
    });
  });
}

// ---------------------------------------------------------------------------
// 1. Render crisp 1080x1920 transparent caption PNGs + Dark Botanical Outro PNG
// ---------------------------------------------------------------------------
const FONTS_LINK =
  'https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Sans+Arabic:wght@500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';

function buildCaptionOverlayHtml(arLine, frLine) {
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${FONTS_LINK}" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1080px;
      height: 1920px;
      background: transparent;
      overflow: hidden;
      -webkit-font-smoothing: antialiased;
    }
    .stage { position: relative; width: 1080px; height: 1920px; }
    .top-scrim {
      position: absolute; top: 0; left: 0; right: 0; height: 390px;
      background: linear-gradient(180deg, rgba(12,16,11,0.72) 0%, rgba(12,16,11,0.32) 55%, transparent 100%);
    }
    .bot-scrim {
      position: absolute; left: 0; right: 0; bottom: 0; height: 820px;
      background: linear-gradient(0deg, rgba(12,16,11,0.88) 0%, rgba(12,16,11,0.68) 48%, rgba(12,16,11,0.24) 76%, transparent 100%);
    }
    .top-sig {
      position: absolute; top: 262px; left: 72px; right: 72px;
      text-align: center;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 21px; font-weight: 600; letter-spacing: 0.24em;
      color: rgba(247, 244, 238, 0.88);
      text-shadow: 0 2px 12px rgba(0,0,0,0.6);
    }
    .caption-box {
      position: absolute;
      left: 84px; right: 84px; top: 1270px;
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px;
    }
    .gold-bar { width: 64px; height: 2.5px; background: #D8AC52; margin-bottom: 4px; }
    .ar {
      width: 100%;
      font-family: 'Amiri', serif;
      font-size: 58px; font-weight: 700; line-height: 1.24;
      letter-spacing: 0;
      color: #F7F4EE;
      direction: rtl; text-align: center;
      text-shadow: 0 4px 20px rgba(0,0,0,0.72);
    }
    .fr {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 23px; font-weight: 600; letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #D8AC52;
      text-align: center;
      text-shadow: 0 2px 14px rgba(0,0,0,0.8);
    }
  </style>
</head>
<body>
  <div class="stage">
    <div class="top-scrim"></div>
    <div class="bot-scrim"></div>
    <p class="top-sig">HUILERIE HENNANE &nbsp;·&nbsp; DEPUIS 1970</p>
    <div class="caption-box">
      <div class="gold-bar"></div>
      <p class="ar" dir="rtl" lang="ar">${arLine}</p>
      <p class="fr" dir="ltr" lang="fr">${frLine}</p>
    </div>
  </div>
</body>
</html>`;
}

function buildOutroHtml(logoUri, refBgUri) {
  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${FONTS_LINK}" rel="stylesheet" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1080px; height: 1920px; overflow: hidden;
      background: #121810; color: #F7F4EE;
      font-family: 'Plus Jakarta Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .stage { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #121810; }
    /* Pure luminous golden olive oil atmosphere (zero baked text/ghost logo) */
    .bg-botanical {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; object-position: center;
      transform: scale(1.18);
      opacity: 0.34;
      filter: blur(6px) brightness(0.68) contrast(1.12);
    }
    .scrim {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse at 50% 44%, rgba(27,39,24,0.45) 0%, rgba(12,16,11,0.92) 76%, #0C100B 100%);
    }
    .frame {
      position: absolute; inset: 42px;
      border: 1px solid rgba(216,172,82,0.28);
      border-radius: 6px;
    }
    .branch {
      position: absolute; right: -16px; bottom: 260px; width: 340px; opacity: 0.22;
    }
    .center {
      position: relative; z-index: 4;
      width: 100%; height: 100%;
      padding: 280px 84px 410px;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center; text-align: center;
      gap: 24px;
    }
    .logo { height: 155px; width: auto; filter: drop-shadow(0 8px 24px rgba(0,0,0,0.6)); }
    .rule { width: 104px; height: 2px; background: #D8AC52; margin: 6px 0; }
    .ar-slogan {
      font-family: 'Amiri', serif;
      font-size: 66px; font-weight: 700; line-height: 1.32; letter-spacing: 0;
      color: #F7F4EE;
    }
    .fr-house {
      font-family: 'Fraunces', serif;
      font-size: 40px; font-weight: 600; color: #F7F4EE; letter-spacing: -0.015em;
    }
    .eyebrow {
      font-size: 22px; font-weight: 600; letter-spacing: 0.22em;
      text-transform: uppercase; color: #D8AC52;
    }
    .wa-pill {
      margin-top: 16px;
      height: 92px; padding: 0 46px; border-radius: 999px;
      background: linear-gradient(135deg, #DFB55B 0%, #B88A2E 100%);
      color: #121810;
      display: inline-flex; align-items: center; gap: 18px;
      box-shadow: 0 14px 36px rgba(184,138,46,0.34);
    }
    .wa-num { font-size: 40px; font-weight: 800; direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums; }
    .handle { margin-top: 6px; font-size: 26px; font-weight: 600; color: #D8AC52; direction: ltr; }
    .sub-ar { font-family: 'IBM Plex Sans Arabic', sans-serif; font-size: 26px; color: #DCD4C4; letter-spacing: 0; }
  </style>
</head>
<body>
  <div class="stage">
    <img class="bg-botanical" src="${refBgUri}" alt="" />
    <div class="scrim"></div>
    <div class="frame"></div>
    <svg class="branch" viewBox="0 0 320 260" fill="none">
      <g stroke="#D8AC52" stroke-width="1.4" stroke-linecap="round">
        <path d="M24 236 C96 198, 178 148, 294 52" />
        <path d="M110 186 C86 154, 72 132, 64 106 C92 118, 114 142, 118 180" />
        <path d="M168 148 C142 122, 134 94, 138 66 C164 84, 178 112, 176 144" />
        <path d="M198 128 C230 124, 260 132, 286 148 C258 158, 224 152, 196 134" />
        <ellipse cx="114" cy="212" rx="18" ry="12" transform="rotate(-18 114 212)" />
        <ellipse cx="160" cy="216" rx="16" ry="11" transform="rotate(14 160 216)" />
      </g>
    </svg>
    <div class="center">
      <img class="logo" src="${logoUri}" alt="Huilerie Hennane" />
      <div class="rule"></div>
      <h1 class="ar-slogan" dir="rtl" lang="ar">زيت زيتون طبيعي...<br />كما صنعه الأجداد</h1>
      <p class="fr-house">Huilerie Hennane</p>
      <p class="eyebrow">SABRA · TLEMCEN · DEPUIS 1970</p>
      <div class="wa-pill">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span class="wa-num">043 53 17 32</span>
      </div>
      <p class="handle">@huilerie_hennane</p>
      <p class="sub-ar" dir="rtl" lang="ar">معصرة هنان · بيع مباشر من المعصرة</p>
    </div>
  </div>
</body>
</html>`;
}

const CAPTION_SPECS = [
  { file: 'cap1.png', ar: 'منذ 1970 — صبرة، تلمسان', fr: 'DEPUIS 1970 · SABRA, TLEMCEN' },
  { file: 'cap2.png', ar: 'معصرة تقليدية عائلية', fr: 'UN SAVOIR-FAIRE FAMILIAL' },
  { file: 'cap3.png', ar: 'عصر بارد تقليدي أصيل', fr: 'PRESSION TRADITIONNELLE À FROID' },
  { file: 'cap4.png', ar: 'نقاء عصري وأصالة الأجداد', fr: 'PURETÉ MODERNE · ÂME ANCESTRALE' },
];

console.log('1/4 Rendering crisp FR/AR caption overlays & dark botanical outro PNGs...');
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

for (const cap of CAPTION_SPECS) {
  await page.setContent(buildCaptionOverlayHtml(cap.ar, cap.fr), { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(TMP_DIR, cap.file), type: 'png', omitBackground: true });
}

const logoUri = toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-white.png'));
const refBgUri = toDataUri(path.join(REPO_ROOT, 'public', 'images', 'offers-oil-bg.webp'));
await page.setContent(buildOutroHtml(logoUri, refBgUri), { waitUntil: 'networkidle' });
await page.evaluate(async () => { await document.fonts.ready; });
await page.waitForTimeout(200);
const outroPng = path.join(TMP_DIR, 'outro-card.png');
await page.screenshot({ path: outroPng, type: 'png' });
await browser.close();

// ---------------------------------------------------------------------------
// 2. Color-grading & Beat Extraction Helper (4K HLG BT.2020 -> Warm Golden-Olive SDR BT.709)
// ---------------------------------------------------------------------------
const TONEMAP =
  'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p';
const GRADE_EXT =
  'eq=contrast=1.06:brightness=-0.015:saturation=1.10:gamma=0.97,colorbalance=rs=0.02:gs=0.01:bs=-0.03:rm=0.04:gm=0.02:bm=-0.05:rh=0.03:gh=0.02:bh=-0.02,unsharp=5:5:0.40:3:3:0.15,vignette=PI/5.2:eval=init';
const GRADE_INT =
  'eq=contrast=1.08:brightness=0.01:saturation=1.08:gamma=1.02,colorbalance=rs=0.03:gs=0.02:bs=-0.04:rm=0.05:gm=0.03:bm=-0.06:rh=0.02:gh=0.01:bh=-0.02,unsharp=5:5:0.45:3:3:0.20,vignette=PI/5.0:eval=init';

async function buildBeatClip({ name, startSec, srcDurSec, outDurSec, slowmoFactor, cropFilter, grade, capFile }) {
  const outMp4 = path.join(TMP_DIR, `${name}.mp4`);
  const capPath = path.join(TMP_DIR, capFile);

  const vChain = [
    TONEMAP,
    cropFilter ? `${cropFilter},scale=1080:1920:flags=lanczos` : 'scale=1080:1920:flags=lanczos',
    grade,
    slowmoFactor ? `setpts=${(1 / slowmoFactor).toFixed(4)}*PTS` : null,
    `fps=30`,
    `trim=duration=${outDurSec.toFixed(3)},setpts=PTS-STARTPTS`,
  ]
    .filter(Boolean)
    .join(',');

  const filterComplex = `[0:v]${vChain}[bg];[1:v]format=rgba,fade=t=in:st=0.05:d=0.22:alpha=1,fade=t=out:st=${Math.max(0.2, outDurSec - 0.2).toFixed(3)}:d=0.18:alpha=1[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]`;

  await runFfmpeg(
    [
      '-y',
      '-ss', startSec.toFixed(2),
      '-t', (srcDurSec + 0.35).toFixed(2),
      '-i', SOURCE_VIDEO,
      '-loop', '1',
      '-t', outDurSec.toFixed(3),
      '-i', capPath,
      '-filter_complex', filterComplex,
      '-map', '[v]',
      '-an',
      '-r', '30',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
      '-pix_fmt', 'yuv420p',
      outMp4,
    ],
    name
  );
  return outMp4;
}

async function buildOutroClip(name, durationSec) {
  const outMp4 = path.join(TMP_DIR, `${name}.mp4`);
  const totalFrames = Math.round(durationSec * 30);
  await runFfmpeg(
    [
      '-y',
      '-loop', '1',
      '-i', outroPng,
      '-vf', `scale=1134:2016:flags=lanczos,zoompan=z='1+0.04*on/${totalFrames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${totalFrames}:s=1080x1920:fps=30,format=yuv420p`,
      '-t', durationSec.toFixed(3),
      '-an',
      '-r', '30',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
      '-pix_fmt', 'yuv420p',
      outMp4,
    ],
    name
  );
  return outMp4;
}

async function assembleCut({ label, beats, outroDur, dissolveDur, outputPath }) {
  console.log(`Rendering ${label}...`);
  const beatFiles = [];
  for (const b of beats) {
    beatFiles.push(await buildBeatClip(b));
  }
  const outroFile = await buildOutroClip(`${label}_outro`, outroDur + dissolveDur);

  // Concat the 4 real footage beats with clean hard cuts
  const listPath = path.join(TMP_DIR, `${label}_concat.txt`);
  fs.writeFileSync(
    listPath,
    beatFiles.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'),
    'utf-8'
  );
  const footagePath = path.join(TMP_DIR, `${label}_footage.mp4`);
  await runFfmpeg(
    ['-y', '-f', 'concat', '-safe', '0', '-i', listPath, '-c', 'copy', footagePath],
    `${label}_concat`
  );

  const footageDur = beats.reduce((acc, b) => acc + b.outDurSec, 0);
  const totalDur = footageDur + outroDur;
  const xfadeOffset = footageDur - dissolveDur;

  // Generate mastered warm audio bed matching exact total duration
  const wavPath = path.join(TMP_DIR, `${label}_audio.wav`);
  generateAdAudioWav(wavPath, totalDur);

  await runFfmpeg(
    [
      '-y',
      '-i', footagePath,
      '-i', outroFile,
      '-i', wavPath,
      '-filter_complex',
      `[0:v][1:v]xfade=transition=fadeblack:duration=${dissolveDur.toFixed(2)}:offset=${xfadeOffset.toFixed(3)},format=yuv420p[v];[2:a]afade=t=in:st=0:d=0.2,afade=t=out:st=${(totalDur - 0.85).toFixed(2)}:d=0.85,loudnorm=I=-14:TP=-1.5:LRA=9[a]`,
      '-map', '[v]',
      '-map', '[a]',
      '-r', '30',
      '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'slow', '-crf', '18',
      '-pix_fmt', 'yuv420p',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
      '-movflags', '+faststart',
      '-shortest',
      outputPath,
    ],
    `${label}_final`
  );

  const mb = (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2);
  console.log(`  OK ${path.basename(outputPath)} -> ${totalDur.toFixed(1)}s (${mb} MB)`);
}

// Deliverable 1: HERO 10.0s AD MASTER (8.2s real 4-beat mill montage + 1.8s dark botanical outro = 10.0s exact)
console.log('2/4 Rendering Deliverable 1: huilerie-hennane-ad-10s.mp4 (strictly 10.0s)...');
await assembleCut({
  label: 'ad10s',
  beats: [
    { name: 'ad10s_b1', startSec: 0.2, srcDurSec: 2.55, outDurSec: 3.0, slowmoFactor: 0.85, cropFilter: null, grade: GRADE_EXT, capFile: 'cap1.png' },
    { name: 'ad10s_b2', startSec: 9.0, srcDurSec: 1.5, outDurSec: 1.5, slowmoFactor: null, cropFilter: 'crop=iw/1.12:ih/1.12:iw*0.10:ih*0.04', grade: GRADE_EXT, capFile: 'cap2.png' },
    { name: 'ad10s_b3', startSec: 35.8, srcDurSec: 1.87, outDurSec: 2.2, slowmoFactor: 0.85, cropFilter: null, grade: GRADE_INT, capFile: 'cap3.png' },
    { name: 'ad10s_b4', startSec: 54.2, srcDurSec: 1.5, outDurSec: 1.5, slowmoFactor: null, cropFilter: 'crop=iw/1.12:ih/1.12:0:ih*0.02', grade: GRADE_INT, capFile: 'cap4.png' },
  ],
  outroDur: 1.8,
  dissolveDur: 0.3,
  outputPath: path.join(__dirname, 'huilerie-hennane-ad-10s.mp4'),
});

// Deliverable 2: EXTENDED 12.0s CUT (10.0s real mill footage + 2.0s dark botanical outro = 12.0s)
console.log('3/4 Rendering Deliverable 2: huilerie-hennane-ad-12s.mp4 (10.0s footage + 2.0s outro)...');
await assembleCut({
  label: 'ad12s',
  beats: [
    { name: 'ad12s_b1', startSec: 0.2, srcDurSec: 3.23, outDurSec: 3.8, slowmoFactor: 0.85, cropFilter: null, grade: GRADE_EXT, capFile: 'cap1.png' },
    { name: 'ad12s_b2', startSec: 8.8, srcDurSec: 1.8, outDurSec: 1.8, slowmoFactor: null, cropFilter: 'crop=iw/1.12:ih/1.12:iw*0.10:ih*0.04', grade: GRADE_EXT, capFile: 'cap2.png' },
    { name: 'ad12s_b3', startSec: 35.8, srcDurSec: 2.21, outDurSec: 2.6, slowmoFactor: 0.85, cropFilter: null, grade: GRADE_INT, capFile: 'cap3.png' },
    { name: 'ad12s_b4', startSec: 54.0, srcDurSec: 1.8, outDurSec: 1.8, slowmoFactor: null, cropFilter: 'crop=iw/1.12:ih/1.12:0:ih*0.02', grade: GRADE_INT, capFile: 'cap4.png' },
  ],
  outroDur: 2.0,
  dissolveDur: 0.3,
  outputPath: path.join(__dirname, 'huilerie-hennane-ad-12s.mp4'),
});

// Extract a 5-frame QA verification strip from the final 10s master (t=1.2s, 3.7s, 5.5s, 7.3s, 9.2s)
console.log('4/4 Extracting final QA verification strip from huilerie-hennane-ad-10s.mp4...');
const qaDir = path.join(TMP_DIR, 'qa');
fs.mkdirSync(qaDir, { recursive: true });
const qaTimes = ['1.2', '3.7', '5.5', '7.3', '9.2'];
for (let i = 0; i < qaTimes.length; i++) {
  await runFfmpeg(
    ['-y', '-ss', qaTimes[i], '-i', path.join(__dirname, 'huilerie-hennane-ad-10s.mp4'), '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '3', path.join(qaDir, `qa_${i + 1}.jpg`)],
    `qa_${i + 1}`
  );
}
await runFfmpeg(
  ['-y', '-i', path.join(qaDir, 'qa_%d.jpg'), '-filter_complex', 'tile=5x1', '-q:v', '3', path.join(TMP_DIR, 'qa-strip-10s.jpg')],
  'qa_tile'
);
console.log('Saved QA strip:', path.join(TMP_DIR, 'qa-strip-10s.jpg'));
