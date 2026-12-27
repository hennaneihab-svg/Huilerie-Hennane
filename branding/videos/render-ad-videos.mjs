import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Huilerie Hennane — Official 10.0s Vertical Ad Master (1080x1920, 30fps, 9:16)
 * - 00.0s -> 08.0s: Real Sabra mill footage (IMG_4686.MOV 00:00.80 -> 00:08.80) at 100% NATURAL 1.0x speed
 *   (strictly inside first 10s, zero fast-forward parody, balanced warm Mobius HLG->BT.709 grade,
 *   high-contrast cinema subtitles inside the 720x1200 cross-platform safe band).
 * - 07.55s -> 10.0s: Smooth 0.45s dissolve into an ANIMATED 30fps Classic Algerian / Tlemcen End-Card
 *   (Pierre de Mansourah #F6EFE0, double brass frame + Khatam frieze drawing smoothly, official H logo,
 *   RTL Arabic slogan reveal, ZERO WhatsApp -> classic telephone handset + 043 53 17 32 + Sam-Jeu 08h-18h
 *   + Message privé @huilerie_hennane).
 * - Audio: Real live-recorded Maghrebi acoustic oud (Houssem Bettaibi, CC BY-SA 3.0) + subtle real
 *   Sabra courtyard ambient air (-18 dB), mastered to -14 LUFS. Zero synthetic MIDI.
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const FFMPEG = path.join(REPO_ROOT, 'motion', 'node_modules', 'ffmpeg-static', 'ffmpeg.exe');
const PW_PATH = path.join(REPO_ROOT, 'motion', 'node_modules', 'playwright-core', 'index.mjs');
const SOURCE_VIDEO = 'C:\\Users\\pccom\\Desktop\\IMG_4686.MOV';
const REAL_OUD_AUDIO = path.join(REPO_ROOT, 'branding', 'assets', 'audio-oud-ccbysa.ogg');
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
      else reject(new Error(`ffmpeg [${label}] exited ${code}:\n${err.slice(-1600)}`));
    });
  });
}

const FONTS_LINK =
  'https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Cairo:wght@600;700&family=Outfit:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,600&display=swap';

function buildCinemaOverlayHtml(arLine, frLine) {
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
      width: 1080px; height: 1920px; background: transparent; overflow: hidden;
      font-family: 'Outfit', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .stage { position: relative; width: 1080px; height: 1920px; }
    .bot-scrim {
      position: absolute; left: 0; right: 0; bottom: 0; height: 860px;
      background: linear-gradient(0deg, rgba(16,24,14,0.92) 0%, rgba(16,24,14,0.78) 48%, rgba(16,24,14,0.34) 76%, transparent 100%);
    }
    .sub-block {
      position: absolute; left: 120px; right: 120px; top: 1225px;
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 10px;
    }
    .hairline { width: 64px; height: 2px; background: #E2BE6D; margin-bottom: 4px; }
    .ar {
      font-family: 'Amiri', serif; font-size: 60px; font-weight: 700;
      line-height: 1.24; letter-spacing: 0; color: #FFFFFF;
      direction: rtl; text-align: center;
      text-shadow: 0 4px 24px rgba(0,0,0,0.92), 0 1px 4px rgba(0,0,0,0.9);
    }
    .fr {
      font-family: 'Playfair Display', Georgia, serif; font-style: italic;
      font-size: 32px; font-weight: 600; color: #F7E3B0;
      text-shadow: 0 3px 18px rgba(0,0,0,0.92), 0 1px 4px rgba(0,0,0,0.9);
    }
  </style>
</head>
<body>
  <div class="stage">
    <div class="bot-scrim"></div>
    <div class="sub-block">
      <div class="hairline"></div>
      <p class="ar" dir="rtl" lang="ar">${arLine}</p>
      <p class="fr" dir="ltr" lang="fr">${frLine}</p>
    </div>
  </div>
</body>
</html>`;
}

// Animated Classic Algerian / Tlemcen End-Card (Pierre de Mansourah, Khatam frieze, ZERO WhatsApp!)
function buildAnimatedTlemcenEndcardHtml(logoDarkUri) {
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
      background: #F6EFE0; color: #172419;
      font-family: 'Outfit', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .stage {
      position: relative; width: 1080px; height: 1920px; overflow: hidden;
      background: radial-gradient(ellipse at 50% 42%, #FBF7EC 0%, #F2E9D6 62%, #E6D8BC 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 250px 96px 390px; text-align: center;
    }
    .frame-outer {
      position: absolute; inset: 42px;
      border: 1.5px solid rgba(185,138,46,0.58); pointer-events: none;
    }
    .frame-inner {
      position: absolute; inset: 50px;
      border: 0.75px solid rgba(185,138,46,0.34); pointer-events: none;
    }
    .corner {
      position: absolute; width: 11px; height: 11px;
      background: #9E3B26; transform: rotate(45deg); pointer-events: none;
    }
    .c-tl { top: 37px; left: 37px; } .c-tr { top: 37px; right: 37px; }
    .c-bl { bottom: 37px; left: 37px; } .c-br { bottom: 37px; right: 37px; }

    .khatam {
      width: 460px; height: 24px; margin: 26px 0 24px;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='24' viewBox='0 0 40 24' fill='none'%3E%3Cline x1='0' y1='1' x2='40' y2='1' stroke='%23B98A2E' stroke-width='0.9' stroke-opacity='0.5'/%3E%3Cline x1='0' y1='23' x2='40' y2='23' stroke='%23B98A2E' stroke-width='0.9' stroke-opacity='0.5'/%3E%3Crect x='14.5' y='6.5' width='11' height='11' stroke='%23B98A2E' stroke-width='0.95' stroke-opacity='0.8'/%3E%3Crect x='14.5' y='6.5' width='11' height='11' transform='rotate(45 20 12)' stroke='%23B98A2E' stroke-width='0.95' stroke-opacity='0.8'/%3E%3Cline x1='0' y1='12' x2='12' y2='12' stroke='%23B98A2E' stroke-width='0.8' stroke-opacity='0.55'/%3E%3Cline x1='28' y1='12' x2='40' y2='12' stroke='%23B98A2E' stroke-width='0.8' stroke-opacity='0.55'/%3E%3Cpath d='M20 9.8 L22.2 12 L20 14.2 L17.8 12 Z' fill='%239E3B26'/%3E%3C/svg%3E");
      background-repeat: repeat-x; background-position: center;
      transform-origin: center;
    }
    .logo { height: 185px; width: auto; }
    .ar-slogan {
      font-family: 'Amiri', serif; font-size: 64px; font-weight: 700;
      line-height: 1.3; letter-spacing: 0; color: #172419;
    }
    .house {
      margin-top: 22px;
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 46px; font-weight: 700; color: #123828; letter-spacing: -0.01em;
    }
    .loc {
      margin-top: 10px;
      font-size: 22px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase;
      color: #8A6318;
    }
    .loc-ar {
      margin-top: 6px;
      font-family: 'Cairo', sans-serif; font-size: 26px; font-weight: 700; letter-spacing: 0;
      color: #495848;
    }
    /* Contact block: Classic Algerian Landline ONLY (ZERO WhatsApp!) */
    .contact {
      margin-top: 44px; padding-top: 28px;
      border-top: 1.5px solid rgba(185,138,46,0.45);
      display: flex; flex-direction: column; align-items: center; gap: 10px;
      min-width: 600px;
    }
    .tel-kicker {
      font-size: 16px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase;
      color: #9E3B26;
    }
    .tel-line {
      display: inline-flex; align-items: center; gap: 16px;
      color: #123828; font-size: 48px; font-weight: 700;
      direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums;
    }
    .hours { font-size: 21px; font-weight: 600; color: #495848; margin-top: 4px; }
    .handle { font-size: 24px; font-weight: 700; color: #8A6318; }
    .ltr { direction: ltr; unicode-bidi: isolate; }
  </style>
</head>
<body>
  <div class="stage">
    <div class="frame-outer"></div>
    <div class="frame-inner"></div>
    <div class="corner c-tl"></div><div class="corner c-tr"></div>
    <div class="corner c-bl"></div><div class="corner c-br"></div>

    <img id="el-logo" class="logo" src="${logoDarkUri}" alt="Huilerie Hennane" />
    <div id="el-frieze" class="khatam"></div>

    <h1 id="el-slogan" class="ar-slogan" dir="rtl" lang="ar">زيت زيتون طبيعي...<br />كما صنعه الأجداد</h1>

    <div id="el-house">
      <p class="house">Huilerie Hennane</p>
      <p class="loc">SABRA, WILAYA DE TLEMCEN · DEPUIS 1970</p>
      <p class="loc-ar" dir="rtl" lang="ar">معصرة هنان · صبرة، ولاية تلمسان</p>
    </div>

    <div id="el-contact" class="contact">
      <span class="tel-kicker">APPEL DIRECT AU MOULIN · للاتصال المباشر</span>
      <div class="tel-line">
        <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#123828" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
        </svg>
        <span>043 53 17 32</span>
      </div>
      <p class="hours">Accueil au moulin · Sam–Jeu, 08h–18h</p>
      <p class="handle">Message privé : <span class="ltr">@huilerie_hennane</span></p>
    </div>
  </div>
  <script>
    const easeOut = (x) => 1 - Math.pow(1 - Math.max(0, Math.min(1, x)), 4);
    window.setTime = (t) => {
      const lP = easeOut(t / 0.70);
      const logo = document.getElementById('el-logo');
      logo.style.opacity = lP.toFixed(3);
      logo.style.transform = \`scale(\${(0.94 + 0.06 * lP).toFixed(4)})\`;

      document.getElementById('el-frieze').style.transform = \`scaleX(\${easeOut((t - 0.12) / 0.65).toFixed(4)})\`;

      const sP = easeOut((t - 0.22) / 0.72);
      const sl = document.getElementById('el-slogan');
      sl.style.opacity = sP.toFixed(3);
      sl.style.clipPath = \`inset(0 0 0 \${((1 - sP) * 100).toFixed(1)}%)\`;

      const hP = easeOut((t - 0.42) / 0.68);
      const hs = document.getElementById('el-house');
      hs.style.opacity = hP.toFixed(3);
      hs.style.transform = \`translate3d(0, \${((1 - hP) * 14).toFixed(2)}px, 0)\`;

      const cP = easeOut((t - 0.62) / 0.70);
      const ct = document.getElementById('el-contact');
      ct.style.opacity = cP.toFixed(3);
      ct.style.transform = \`translate3d(0, \${((1 - cP) * 14).toFixed(2)}px, 0)\`;
    };
  </script>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// 1. Render cinema overlays + deterministic 30fps animated Tlemcen End-Card (2.45s = 74 frames)
// ---------------------------------------------------------------------------
console.log('1/4 Rendering cinema overlays & animated 30fps Tlemcen end-card (zero WhatsApp)...');
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

async function renderStaticHtml(html, file) {
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(160);
  await page.screenshot({ path: path.join(TMP_DIR, file), type: 'png', omitBackground: true });
}

await renderStaticHtml(
  buildCinemaOverlayHtml('منذ 1970... معصرة تقليدية عائلية', 'Depuis 1970, au cœur de Sabra'),
  'ov_part1.png'
);
await renderStaticHtml(
  buildCinemaOverlayHtml('زيت زيتون طبيعي معصور على البارد', 'Extraction traditionnelle à froid'),
  'ov_part2.png'
);

// Render 74 deterministic frames of the Tlemcen End-Card directly into FFmpeg
const logoDarkUri = toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-dark.png'));
await page.setContent(buildAnimatedTlemcenEndcardHtml(logoDarkUri), { waitUntil: 'networkidle' });
await page.evaluate(async () => { await document.fonts.ready; });
await page.waitForTimeout(150);

const endcardPath = path.join(TMP_DIR, 'endcard_tlemcen_245s.mp4');
const endFrames = 74; // 2.45s @ 30fps
const ffEnd = spawn(
  FFMPEG,
  [
    '-y',
    '-f', 'image2pipe', '-vcodec', 'png', '-framerate', '30', '-i', 'pipe:0',
    '-an', '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p',
    '-t', '2.45',
    endcardPath,
  ],
  { stdio: ['pipe', 'ignore', 'pipe'] }
);
let endErr = '';
ffEnd.stderr.on('data', (c) => { endErr += c.toString(); });
const endDone = new Promise((res, rej) => {
  ffEnd.on('close', (code) => (code === 0 ? res() : rej(new Error(`endcard ffmpeg ${code}:\n${endErr.slice(-1200)}`))));
});
for (let f = 0; f < endFrames; f++) {
  await page.evaluate((t) => window.setTime(t), f / 30);
  const buf = await page.screenshot({ type: 'png' });
  if (!ffEnd.stdin.write(buf)) await new Promise((r) => ffEnd.stdin.once('drain', r));
}
ffEnd.stdin.end();
await endDone;
await browser.close();

// ---------------------------------------------------------------------------
// 2. Extract STRICTLY 00:00.80 -> 00:08.80 (8.00s exact, 100% NATURAL 1.0x SPEED)
// ---------------------------------------------------------------------------
console.log('2/4 Extracting & grading 8.0s of natural-speed Sabra mill footage (00:00.8 -> 00:08.8)...');
const TONEMAP =
  'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=mobius:desat=0.22:peak=1.0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p';
const GRADE =
  'eq=contrast=1.08:brightness=-0.028:saturation=1.18:gamma=0.94,colorbalance=rs=0.015:gs=0.01:bs=-0.025:rm=0.03:gm=0.018:bm=-0.035:rh=0.01:gh=0.005:bh=-0.015,unsharp=5:5:0.35:3:3:0.12';

const footage8sPath = path.join(TMP_DIR, 'mill_8s_natural.mp4');
await runFfmpeg(
  [
    '-y',
    '-ss', '0.80',
    '-t', '8.00',
    '-i', SOURCE_VIDEO,
    '-loop', '1', '-t', '8.00', '-i', path.join(TMP_DIR, 'ov_part1.png'),
    '-loop', '1', '-t', '8.00', '-i', path.join(TMP_DIR, 'ov_part2.png'),
    '-filter_complex',
    [
      `[0:v]${TONEMAP},scale=1080:1920:flags=lanczos,${GRADE},fps=30,setpts=PTS-STARTPTS[bg]`,
      '[1:v]format=rgba,fade=t=in:st=0.35:d=0.35:alpha=1,fade=t=out:st=3.65:d=0.35:alpha=1[ov1]',
      '[2:v]format=rgba,fade=t=in:st=4.05:d=0.35:alpha=1,fade=t=out:st=7.45:d=0.35:alpha=1[ov2]',
      '[bg][ov1]overlay=0:0:enable=\'between(t,0.35,4.05)\'[v1]',
      '[v1][ov2]overlay=0:0:enable=\'between(t,4.05,7.85)\',format=yuv420p[v]',
    ].join(';'),
    '-map', '[v]',
    '-map', '0:a',
    '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-t', '8.00',
    footage8sPath,
  ],
  'mill_8s_natural'
);

// ---------------------------------------------------------------------------
// 3. Master Final 10.0s Cut with Real Recorded Acoustic Oud + Subtle Ambient Mill Air
// ---------------------------------------------------------------------------
console.log('3/4 Mastering 10.0s flagship MP4 with real acoustic oud & Tlemcen end-card...');
const finalOutput = path.join(__dirname, 'huilerie-hennane-pub-officielle.mp4');
await runFfmpeg(
  [
    '-y',
    '-i', footage8sPath,
    '-i', endcardPath,
    '-ss', '0.0', '-t', '10.00', '-i', REAL_OUD_AUDIO,
    '-filter_complex',
    [
      '[0:v][1:v]xfade=transition=fade:duration=0.45:offset=7.55,format=yuv420p[v]',
      '[0:a]highpass=f=120,lowpass=f=4500,volume=0.14,afade=t=in:st=0:d=0.4,afade=t=out:st=7.0:d=1.0,apad=pad_dur=2.2[amb]',
      '[2:a]aresample=48000,highpass=f=75,equalizer=f=240:width_type=o:width=1.4:g=2.0,equalizer=f=3200:width_type=o:width=1.8:g=1.2,aecho=0.8:0.86:24:0.14,afade=t=in:st=0:d=0.25,afade=t=out:st=9.05:d=0.95[oud]',
      '[oud][amb]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]',
    ].join(';'),
    '-map', '[v]',
    '-map', '[a]',
    '-r', '30',
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'slow', '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-movflags', '+faststart',
    '-t', '10.00',
    finalOutput,
  ],
  'master_10s'
);

const mb = (fs.statSync(finalOutput).size / (1024 * 1024)).toFixed(2);
console.log(`  OK ${path.basename(finalOutput)} -> 10.0s exact (${mb} MB)`);

console.log('4/4 Extracting 5-frame QA verification strip...');
const qaDir = path.join(TMP_DIR, 'qa');
fs.mkdirSync(qaDir, { recursive: true });
const qaTimes = ['1.2', '3.2', '5.4', '8.2', '9.4'];
for (let i = 0; i < qaTimes.length; i++) {
  await runFfmpeg(
    ['-y', '-ss', qaTimes[i], '-i', finalOutput, '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '3', path.join(qaDir, `qa_${i + 1}.jpg`)],
    `qa_${i + 1}`
  );
}
const qaStripPath = path.join(TMP_DIR, 'qa-strip-10s-tlemcen.jpg');
await runFfmpeg(
  ['-y', '-i', path.join(qaDir, 'qa_%d.jpg'), '-filter_complex', 'tile=5x1', '-q:v', '3', qaStripPath],
  'qa_tile'
);
console.log('Saved QA strip:', qaStripPath);
