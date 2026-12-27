import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Huilerie Hennane — Official 10.0s Vertical Ad Master (1080x1920, 30fps, 9:16)
 * Crafted with ffmpeg-skill, ad-creative/short-form-video-specs & canvas-design restraint:
 * - 00.0s -> 08.0s: Real Sabra mill footage (IMG_4686.MOV 00:00.80 -> 00:08.80) at 100% NATURAL 1.0x speed
 *   (strictly inside first 10s, zero fast-forward parody, clean warm Mobius HLG->BT.709 sunlit grade,
 *   minimalist cinema subtitles strictly inside the 720x1200 cross-platform safe band).
 * - 08.0s -> 10.0s: Smooth 0.45s warm sunlit dissolve into bright limestone-cream (#F6F1E7)
 *   Huilerie Hennane official H monogram end-card (zero dark gloom, clean stationary ending).
 * - Audio: Real live-recorded Maghrebi/Andalusian acoustic oud (Houssem Bettaibi, Wikimedia Commons,
 *   CC BY-SA 3.0) gently warmed & blended with a subtle natural breath of Sabra outdoor air (-18 dB),
 *   mastered to -14 LUFS with smooth 0.9s fade-out. Zero synthetic MIDI.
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

// Ultra-restrained cinema overlay: NO pills, NO boxes, NO bloated badges.
// Strictly inside 720x1200 safe band (x: 180..900, y: 220..1420).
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
    .hairline { width: 56px; height: 2px; background: #F2D07A; margin-bottom: 4px; }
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

// Bright, warm sunlit limestone-cream End-Card (ZERO dark/gloomy black screen!)
// Clean official dark-olive H monogram + Arabic slogan + Sabra, Tlemcen + crisp contact line
function buildSunlitLogoEndcardHtml(logoDarkUri) {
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
      background: #F6F1E7; color: #1A2617;
      font-family: 'Outfit', system-ui, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .stage {
      position: relative; width: 1080px; height: 1920px; overflow: hidden;
      background: radial-gradient(ellipse at 50% 44%, #FCF9F2 0%, #F4EDE0 62%, #EAE0CD 100%);
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      padding: 260px 110px 420px; text-align: center;
    }
    .frame {
      position: absolute; inset: 48px;
      border: 1px solid rgba(166,124,46,0.34);
      pointer-events: none;
    }
    .logo { height: 185px; width: auto; }
    .rule { width: 88px; height: 2px; background: #B88A2E; margin: 36px 0 32px; }
    .ar-slogan {
      font-family: 'Amiri', serif; font-size: 62px; font-weight: 700;
      line-height: 1.32; letter-spacing: 0; color: #1A2617;
    }
    .house {
      margin-top: 26px;
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 46px; font-weight: 700; color: #1A2617; letter-spacing: -0.01em;
    }
    .loc {
      margin-top: 10px;
      font-size: 24px; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase;
      color: #8A6318;
    }
    .loc-ar {
      margin-top: 8px;
      font-family: 'Cairo', sans-serif; font-size: 28px; font-weight: 700; letter-spacing: 0;
      color: #3E4D3A;
    }
    .contact {
      margin-top: 48px; padding-top: 28px;
      border-top: 1px solid rgba(26,38,23,0.18);
      display: flex; flex-direction: column; align-items: center; gap: 12px;
      min-width: 560px;
    }
    .wa-line {
      display: inline-flex; align-items: center; gap: 16px;
      color: #1A2617; font-size: 46px; font-weight: 700;
      direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums;
    }
    .wa-ico { color: #2D4A26; width: 40px; height: 40px; }
    .handle { font-size: 28px; font-weight: 600; color: #8A6318; direction: ltr; }
  </style>
</head>
<body>
  <div class="stage">
    <div class="frame"></div>
    <img class="logo" src="${logoDarkUri}" alt="Huilerie Hennane" />
    <div class="rule"></div>
    <h1 class="ar-slogan" dir="rtl" lang="ar">زيت زيتون طبيعي...<br />كما صنعه الأجداد</h1>
    <p class="house">Huilerie Hennane</p>
    <p class="loc">SABRA, WILAYA DE TLEMCEN · DEPUIS 1970</p>
    <p class="loc-ar" dir="rtl" lang="ar">معصرة هنان · صبرة، ولاية تلمسان</p>
    <div class="contact">
      <div class="wa-line">
        <svg class="wa-ico" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <span>043 53 17 32</span>
      </div>
      <p class="handle">@huilerie_hennane</p>
    </div>
  </div>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// 1. Render crisp PNG overlays + sunlit limestone-cream End-Card
// ---------------------------------------------------------------------------
console.log('1/4 Rendering minimalist cinema overlays & sunlit cream Huilerie Hennane end-card...');
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

async function renderHtml(html, file, transparent = false) {
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(160);
  await page.screenshot({ path: path.join(TMP_DIR, file), type: 'png', omitBackground: transparent });
}

await renderHtml(
  buildCinemaOverlayHtml('منذ 1970... معصرة تقليدية عائلية', 'Depuis 1970, au cœur de Sabra'),
  'ov_part1.png',
  true
);
await renderHtml(
  buildCinemaOverlayHtml('زيت زيتون طبيعي معصور على البارد', 'Extraction traditionnelle à froid'),
  'ov_part2.png',
  true
);

const logoDarkUri = toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-dark.png'));
await renderHtml(buildSunlitLogoEndcardHtml(logoDarkUri), 'endcard_sunlit.png', false);
await browser.close();

// ---------------------------------------------------------------------------
// 2. Extract STRICTLY 00:00.80 -> 00:08.80 (8.00s exact, 100% NATURAL 1.0x SPEED!)
//    Zero frames past 00:10.0, zero fast-forward parody, warm sunlit Mobius grade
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
// 3. Render 2.45s Sunlit Cream Logo End-Card (overlaps 0.45s dissolve -> exact 10.00s master!)
// ---------------------------------------------------------------------------
console.log('3/4 Rendering 2.45s sunlit limestone-cream logo end-card...');
const endcardPath = path.join(TMP_DIR, 'endcard_245s.mp4');
const endFrames = Math.round(2.45 * 30);
await runFfmpeg(
  [
    '-y',
    '-loop', '1',
    '-i', path.join(TMP_DIR, 'endcard_sunlit.png'),
    '-vf',
    `scale=1134:2016:flags=lanczos,zoompan=z='1.022-0.022*min(1,on/30)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${endFrames}:s=1080x1920:fps=30,format=yuv420p`,
    '-t', '2.45',
    '-an', '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p',
    endcardPath,
  ],
  'endcard_sunlit'
);

// ---------------------------------------------------------------------------
// 4. Master Final 10.0s Cut with Real Recorded Acoustic Oud + Subtle Ambient Mill Air
// ---------------------------------------------------------------------------
console.log('4/4 Mastering 10.0s flagship MP4 with real recorded acoustic oud (zero MIDI)...');
const finalOutput = path.join(__dirname, 'huilerie-hennane-pub-officielle.mp4');
await runFfmpeg(
  [
    '-y',
    '-i', footage8sPath,
    '-i', endcardPath,
    '-ss', '0.0', '-t', '10.00', '-i', REAL_OUD_AUDIO,
    '-filter_complex',
    [
      // Smooth sunlit dissolve at 7.55s -> 8.00s (total exact duration = 8.00 + 2.45 - 0.45 = 10.00s)
      '[0:v][1:v]xfade=transition=fade:duration=0.45:offset=7.55,format=yuv420p[v]',
      // Real outdoor Sabra ambient air gently tucked under (-18 dB), faded out smoothly into endcard
      '[0:a]highpass=f=120,lowpass=f=4500,volume=0.14,afade=t=in:st=0:d=0.4,afade=t=out:st=7.0:d=1.0,apad=pad_dur=2.2[amb]',
      // Real recorded acoustic oud (Houssem Bettaibi, CC BY-SA 3.0) warmed with gentle room air + smooth ending fade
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

// Extract 5-frame QA strip (1.2s, 3.0s, 5.4s, 7.2s, 9.1s)
const qaDir = path.join(TMP_DIR, 'qa');
fs.mkdirSync(qaDir, { recursive: true });
const qaTimes = ['1.2', '3.0', '5.4', '7.2', '9.1'];
for (let i = 0; i < qaTimes.length; i++) {
  await runFfmpeg(
    ['-y', '-ss', qaTimes[i], '-i', finalOutput, '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '3', path.join(qaDir, `qa_${i + 1}.jpg`)],
    `qa_${i + 1}`
  );
}
const qaStripPath = path.join(TMP_DIR, 'qa-strip-10s-final.jpg');
await runFfmpeg(
  ['-y', '-i', path.join(qaDir, 'qa_%d.jpg'), '-filter_complex', 'tile=5x1', '-q:v', '3', qaStripPath],
  'qa_tile'
);
console.log('Saved QA strip:', qaStripPath);
