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
      else reject(new Error(`ffmpeg [${label}] exited ${code}:\n${err.slice(-1600)}`));
    });
  });
}

const FONTS_LINK =
  'https://fonts.googleapis.com/css2?family=Amiri:wght@700&family=Cairo:wght@700;800&family=Outfit:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,700;0,800;1,700&display=swap';

// ---------------------------------------------------------------------------
// 1. HTML templates for Act 1 transparent kinetic overlays + Act 2 & Act 3 vibrant scenes
// ---------------------------------------------------------------------------
function buildAct1OverlayHtml({ variant, arLine, frLine, bigNum }) {
  const isHeroHook = variant === 'hook';
  const isClean = variant === 'clean';
  const isBottleLock = variant === 'bottle-lock';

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
    /* Light, sunlit readability scrims (NEVER muddy or funeral-dark) */
    .top-scrim {
      position: absolute; top: 0; left: 0; right: 0; height: 340px;
      background: linear-gradient(180deg, rgba(20,30,17,0.62) 0%, rgba(20,30,17,0.22) 56%, transparent 100%);
    }
    .bot-scrim {
      position: absolute; left: 0; right: 0; bottom: 0; height: 700px;
      background: linear-gradient(0deg, rgba(20,30,17,0.82) 0%, rgba(20,30,17,0.52) 48%, transparent 100%);
    }
    .top-pill {
      position: absolute; top: 230px; left: 50%; transform: translateX(-50%);
      background: rgba(247,244,238,0.92); color: #1A2617;
      border: 1.5px solid #D8AC52; border-radius: 999px;
      padding: 10px 28px;
      display: inline-flex; align-items: center; gap: 12px;
      box-shadow: 0 10px 26px rgba(0,0,0,0.25);
      white-space: nowrap;
    }
    .tp-fr { font-size: 18px; font-weight: 800; letter-spacing: 0.16em; }
    .tp-ar { font-family: 'Cairo', sans-serif; font-size: 19px; font-weight: 800; letter-spacing: 0; color: #8A6318; }
    .hero-1970 {
      position: absolute; top: 310px; left: 0; right: 0; text-align: center;
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 168px; font-weight: 800; line-height: 0.9; letter-spacing: -0.03em;
      color: #F4D27A;
      text-shadow: 0 10px 34px rgba(18,28,15,0.68);
    }
    .caption-box {
      position: absolute; left: 72px; right: 72px; bottom: 390px;
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px;
    }
    .gold-ribbon {
      background: linear-gradient(135deg, #F4D27A 0%, #C89430 100%);
      color: #141E12; border-radius: 999px;
      padding: 10px 30px;
      font-size: 20px; font-weight: 800; letter-spacing: 0.16em; text-transform: uppercase;
      box-shadow: 0 10px 26px rgba(0,0,0,0.34);
    }
    .cream-ribbon {
      background: rgba(248,244,236,0.95);
      color: #1A2617; border: 2px solid #D8AC52; border-radius: 999px;
      padding: 12px 32px;
      font-size: 21px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
      box-shadow: 0 12px 30px rgba(0,0,0,0.32);
    }
    .ar {
      font-family: 'Amiri', serif;
      font-size: 64px; font-weight: 700; line-height: 1.24; letter-spacing: 0;
      color: #FBF7EE;
      direction: rtl; text-align: center;
      text-shadow: 0 6px 24px rgba(0,0,0,0.72);
    }
    .fr {
      font-size: 24px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase;
      color: #F4D27A;
      text-shadow: 0 3px 14px rgba(0,0,0,0.78);
    }
  </style>
</head>
<body>
  <div class="stage">
    <div class="top-scrim"></div>
    ${isClean ? '' : '<div class="bot-scrim"></div>'}
    <div class="top-pill">
      <span class="tp-fr">HUILERIE HENNANE</span>
      <span>·</span>
      <span class="tp-ar" dir="rtl" lang="ar">معصرة هنان</span>
    </div>
    ${isHeroHook && bigNum ? `<div class="hero-1970">${bigNum}</div>` : ''}
    ${
      isClean
        ? ''
        : `<div class="caption-box">
             ${isBottleLock ? `<div class="cream-ribbon">${frLine}</div>` : `<div class="gold-ribbon">${frLine}</div>`}
             <p class="ar" dir="rtl" lang="ar">${arLine}</p>
           </div>`
    }
  </div>
</body>
</html>`;
}

function buildOilPourOverlayHtml() {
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
      font-family: 'Outfit', system-ui, sans-serif; -webkit-font-smoothing: antialiased;
    }
    .stage { position: relative; width: 1080px; height: 1920px; }
    .top-scrim {
      position: absolute; top: 0; left: 0; right: 0; height: 390px;
      background: linear-gradient(180deg, rgba(20,30,17,0.68) 0%, transparent 100%);
    }
    .bot-scrim {
      position: absolute; left: 0; right: 0; bottom: 0; height: 820px;
      background: linear-gradient(0deg, rgba(18,28,15,0.92) 0%, rgba(18,28,15,0.65) 54%, transparent 100%);
    }
    .cream-badge {
      position: absolute; top: 235px; left: 50%; transform: translateX(-50%);
      background: #F7F4EE; color: #1A2617;
      border: 2px solid #D8AC52; border-radius: 999px;
      padding: 14px 34px; display: inline-flex; align-items: center; gap: 14px;
      box-shadow: 0 14px 32px rgba(0,0,0,0.34); white-space: nowrap;
    }
    .cb-fr { font-size: 21px; font-weight: 800; letter-spacing: 0.12em; }
    .cb-ar { font-family: 'Cairo', sans-serif; font-size: 23px; font-weight: 800; letter-spacing: 0; color: #8A6318; }
    .bot-box {
      position: absolute; left: 68px; right: 68px; bottom: 375px;
      display: flex; flex-direction: column; align-items: center; text-align: center; gap: 16px;
    }
    .ar-main {
      font-family: 'Amiri', serif; font-size: 86px; font-weight: 700;
      line-height: 1.12; letter-spacing: 0; color: #FBF7EE;
      text-shadow: 0 8px 28px rgba(0,0,0,0.65);
    }
    .fr-main {
      font-family: 'Playfair Display', Georgia, serif; font-style: italic;
      font-size: 44px; font-weight: 700; color: #F4D27A;
      text-shadow: 0 4px 16px rgba(0,0,0,0.65);
    }
    .chips { display: flex; align-items: center; justify-content: center; gap: 18px; margin-top: 12px; }
    .chip {
      background: rgba(247,244,238,0.16); border: 1.5px solid rgba(244,210,122,0.72);
      border-radius: 16px; padding: 14px 26px;
      display: flex; flex-direction: column; align-items: center; gap: 2px;
      backdrop-filter: blur(8px);
    }
    .chip-fr { font-size: 18px; font-weight: 800; letter-spacing: 0.1em; color: #FBF7EE; text-transform: uppercase; }
    .chip-ar { font-family: 'Cairo', sans-serif; font-size: 21px; font-weight: 700; letter-spacing: 0; color: #F4D27A; }
  </style>
</head>
<body>
  <div class="stage">
    <div class="top-scrim"></div>
    <div class="bot-scrim"></div>
    <div class="cream-badge">
      <span class="cb-fr">100 % NATURELLE</span>
      <span>·</span>
      <span class="cb-ar" dir="rtl" lang="ar">زيت زيتون حُرّ</span>
    </div>
    <div class="bot-box">
      <h2 class="ar-main" dir="rtl" lang="ar">عصر على البارد</h2>
      <p class="fr-main">Extraction à froid sur meule en pierre</p>
      <div class="chips">
        <div class="chip">
          <span class="chip-fr">MEULE EN PIERRE</span>
          <span class="chip-ar" dir="rtl" lang="ar">رحى حجرية وشوامي</span>
        </div>
        <div class="chip">
          <span class="chip-fr">SANS EAU CHAUDE</span>
          <span class="chip-ar" dir="rtl" lang="ar">بدون أي إضافات</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

// Vibrant Sunlit Cream-to-Gold Bottles Showcase (Beat 7: anti-sobre bright contrast!)
function buildBottlesShowcaseHtml(logoDarkUri, bottlesUri) {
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
      background: #F6EFE0; color: #1A2617;
      font-family: 'Outfit', system-ui, sans-serif; -webkit-font-smoothing: antialiased;
    }
    .stage {
      position: relative; width: 1080px; height: 1920px; overflow: hidden;
      background: radial-gradient(ellipse at 50% 42%, #FFF9EC 0%, #F4E9D2 58%, #E6D2A6 100%);
      padding: 230px 68px 340px;
      display: flex; flex-direction: column; align-items: center; justify-content: space-between;
      text-align: center;
    }
    .border-gold {
      position: absolute; inset: 34px;
      border: 2px solid rgba(184,138,46,0.45); border-radius: 10px; pointer-events: none;
    }
    .head { display: flex; flex-direction: column; align-items: center; gap: 10px; }
    .logo { height: 78px; width: auto; }
    .pill-new {
      background: #1E2E1B; color: #F4D27A; border-radius: 999px;
      padding: 10px 28px; display: inline-flex; align-items: center; gap: 12px;
      font-size: 19px; font-weight: 800; letter-spacing: 0.14em;
    }
    .pill-ar { font-family: 'Cairo', sans-serif; font-size: 20px; letter-spacing: 0; color: #FBF7EE; }
    .photo-card {
      position: relative; width: 880px; height: 670px;
      border-radius: 36px; overflow: hidden;
      border: 3px solid #C89B3C;
      box-shadow: 0 30px 70px rgba(26,38,23,0.28);
      background: #1D2B1A;
    }
    .bottles {
      width: 100%; height: 100%; object-fit: cover; object-position: 36% 28%;
      transform: scale(1.06);
      filter: brightness(1.18) contrast(1.08) saturate(1.16);
    }
    .photo-tag {
      position: absolute; left: 28px; right: 28px; bottom: 24px;
      background: rgba(247,244,238,0.94); color: #1A2617;
      border-radius: 999px; padding: 14px 28px;
      display: flex; align-items: center; justify-content: center; gap: 14px;
      font-size: 21px; font-weight: 800; letter-spacing: 0.08em;
      box-shadow: 0 10px 26px rgba(0,0,0,0.22);
    }
    .pt-ar { font-family: 'Cairo', sans-serif; font-size: 22px; letter-spacing: 0; color: #8A6318; }
    .title-block { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .ar-t {
      font-family: 'Amiri', serif; font-size: 68px; font-weight: 700;
      line-height: 1.18; letter-spacing: 0; color: #1A2617;
    }
    .fr-t {
      font-family: 'Playfair Display', Georgia, serif; font-size: 36px; font-weight: 700;
      color: #8A6318;
    }
    .formats { display: flex; align-items: center; justify-content: center; gap: 18px; width: 100%; }
    .fmt {
      flex: 1; background: #1D2B1A; color: #FBF7EE;
      border: 2px solid #C89B3C; border-radius: 20px; padding: 20px 14px;
      display: flex; flex-direction: column; align-items: center; gap: 4px;
      box-shadow: 0 12px 28px rgba(26,38,23,0.18);
    }
    .fmt.gold { background: linear-gradient(135deg, #F0C96A 0%, #C89430 100%); color: #121810; }
    .fmt-big { font-size: 38px; font-weight: 800; line-height: 1.05; direction: ltr; unicode-bidi: isolate; }
    .fmt-sub { font-family: 'Cairo', sans-serif; font-size: 20px; font-weight: 700; letter-spacing: 0; }
    .fmt:not(.gold) .fmt-sub { color: #F4D27A; }
  </style>
</head>
<body>
  <div class="stage">
    <div class="border-gold"></div>
    <div class="head">
      <img class="logo" src="${logoDarkUri}" alt="Huilerie Hennane" />
      <div class="pill-new">
        <span>NOUVELLE RÉCOLTE</span>
        <span>·</span>
        <span class="pill-ar" dir="rtl" lang="ar">موسم جديد</span>
      </div>
    </div>

    <div class="photo-card">
      <img class="bottles" src="${bottlesUri}" alt="Bouteilles Huilerie Hennane 1L et 5L" />
      <div class="photo-tag">
        <span>VENTE DIRECTE DU MOULIN</span>
        <span>·</span>
        <span class="pt-ar" dir="rtl" lang="ar">بيع مباشر من المعصرة</span>
      </div>
    </div>

    <div class="title-block">
      <h2 class="ar-t" dir="rtl" lang="ar">مباشرة من المعصرة إلى مائدتكم</h2>
      <p class="fr-t">Particuliers, Commerçants &amp; Oléiculteurs</p>
    </div>

    <div class="formats">
      <div class="fmt">
        <span class="fmt-big">1 L</span>
        <span class="fmt-sub" dir="rtl" lang="ar">قارورة</span>
      </div>
      <div class="fmt gold">
        <span class="fmt-big">5 L</span>
        <span class="fmt-sub" dir="rtl" lang="ar">للعائلة</span>
      </div>
      <div class="fmt">
        <span class="fmt-big">20 L+</span>
        <span class="fmt-sub" dir="rtl" lang="ar">بالجملة</span>
      </div>
    </div>
  </div>
</body>
</html>`;
}

// Radiant Emerald-Olive & Gold Brand Finale (Act 3: 14.0s -> 17.0s)
function buildFinaleHtml(logoWhiteUri, oilBgUri) {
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
      background: #1B2D18; color: #FBF7EE;
      font-family: 'Outfit', system-ui, sans-serif; -webkit-font-smoothing: antialiased;
    }
    .stage {
      position: relative; width: 1080px; height: 1920px; overflow: hidden;
      background: radial-gradient(ellipse at 50% 42%, #2F4B28 0%, #1C2E19 52%, #111D0F 100%);
    }
    .bg-oil {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; opacity: 0.24; mix-blend-mode: screen;
      filter: blur(5px) saturate(1.25);
    }
    .gold-aura {
      position: absolute; top: 340px; left: 50%; transform: translateX(-50%);
      width: 680px; height: 680px; border-radius: 50%;
      background: radial-gradient(circle, rgba(240,201,106,0.22) 0%, transparent 66%);
      pointer-events: none;
    }
    .frame {
      position: absolute; inset: 38px;
      border: 2px solid rgba(232,192,103,0.45); border-radius: 10px;
    }
    .center {
      position: relative; z-index: 4; width: 100%; height: 100%;
      padding: 260px 76px 380px;
      display: flex; flex-direction: column;
      align-items: center; justify-content: center; text-align: center;
      gap: 24px;
    }
    .logo { height: 170px; width: auto; filter: drop-shadow(0 12px 32px rgba(0,0,0,0.45)); }
    .rule { width: 120px; height: 3px; background: linear-gradient(90deg, transparent, #F4D27A, transparent); }
    .ar-slogan {
      font-family: 'Amiri', serif; font-size: 72px; font-weight: 700;
      line-height: 1.28; letter-spacing: 0; color: #FBF7EE;
      text-shadow: 0 6px 26px rgba(0,0,0,0.42);
    }
    .brand-row {
      display: flex; flex-direction: column; align-items: center; gap: 6px;
    }
    .fr-house {
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 46px; font-weight: 700; color: #F4D27A;
    }
    .addr {
      font-size: 24px; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase;
      color: #E8E2D4;
    }
    .addr-ar {
      font-family: 'Cairo', sans-serif; font-size: 26px; font-weight: 700; letter-spacing: 0;
      color: #F4D27A;
    }
    .wa-pill {
      margin-top: 18px;
      height: 108px; padding: 0 46px; border-radius: 999px;
      background: linear-gradient(135deg, #F6D57E 0%, #C89430 100%);
      color: #121810;
      display: inline-flex; align-items: center; gap: 20px;
      box-shadow: 0 18px 46px rgba(232,192,103,0.42);
    }
    .wa-stack { display: flex; flex-direction: column; align-items: flex-start; }
    .wa-k { font-size: 16px; font-weight: 800; letter-spacing: 0.1em; display: flex; gap: 8px; align-items: center; }
    .wa-kar { font-family: 'Cairo', sans-serif; font-size: 17px; letter-spacing: 0; }
    .wa-num { font-size: 44px; font-weight: 800; line-height: 1.02; direction: ltr; unicode-bidi: isolate; font-variant-numeric: tabular-nums; }
    .meta {
      margin-top: 8px; font-size: 26px; font-weight: 700; color: #FBF7EE;
      display: flex; align-items: center; gap: 14px;
    }
    .hours { font-size: 21px; font-weight: 500; color: #D2DACB; }
    .ltr { direction: ltr; unicode-bidi: isolate; }
  </style>
</head>
<body>
  <div class="stage">
    <img class="bg-oil" src="${oilBgUri}" alt="" />
    <div class="gold-aura"></div>
    <div class="frame"></div>
    <div class="center">
      <img class="logo" src="${logoWhiteUri}" alt="Huilerie Hennane" />
      <div class="rule"></div>
      <h1 class="ar-slogan" dir="rtl" lang="ar">زيت زيتون طبيعي...<br />كما صنعه الأجداد</h1>
      <div class="brand-row">
        <p class="fr-house">Huilerie Hennane</p>
        <p class="addr">SABRA, WILAYA DE TLEMCEN · DEPUIS 1970</p>
        <p class="addr-ar" dir="rtl" lang="ar">معصرة هنان · صبرة، ولاية تلمسان</p>
      </div>
      <div class="wa-pill">
        <svg width="42" height="42" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.93-4.36-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
        <div class="wa-stack">
          <span class="wa-k"><span>WHATSAPP · COURS DU JOUR</span><span>·</span><span class="wa-kar" dir="rtl" lang="ar">اطلب الآن</span></span>
          <span class="wa-num">043 53 17 32</span>
        </div>
      </div>
      <div class="meta">
        <span class="ltr" style="color:#F4D27A">@huilerie_hennane</span>
      </div>
      <p class="hours">Ouvert Sam–Jeu · 08h–18h · Vente directe &amp; Trituration</p>
    </div>
  </div>
</body>
</html>`;
}

// ---------------------------------------------------------------------------
// 2. Render all Chromium PNG layers once
// ---------------------------------------------------------------------------
console.log('1/5 Rendering vibrant FR/AR overlays, sunlit bottles card & emerald finale...');
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
});
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

async function renderHtml(html, outFile, transparent = false) {
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(async () => { await document.fonts.ready; });
  await page.waitForTimeout(160);
  await page.screenshot({ path: path.join(TMP_DIR, outFile), type: 'png', omitBackground: transparent });
}

await renderHtml(
  buildAct1OverlayHtml({
    variant: 'hook',
    bigNum: '1970',
    arLine: 'من 1970... نفس المعصرة، نفس الأمانة',
    frLine: 'SABRA · TLEMCEN · DEPUIS 1970',
  }),
  'ov_s1.png',
  true
);
await renderHtml(
  buildAct1OverlayHtml({
    variant: 'normal',
    arLine: 'ثلاثة أجيال في صبرة',
    frLine: '3 GÉNÉRATIONS DE SAVOIR-FAIRE',
  }),
  'ov_s2.png',
  true
);
await renderHtml(
  buildAct1OverlayHtml({
    variant: 'normal',
    arLine: 'معصرة تقليدية عائلية',
    frLine: 'MOULIN TRADITIONNEL FAMILIAL',
  }),
  'ov_s3.png',
  true
);
await renderHtml(
  buildAct1OverlayHtml({
    variant: 'clean',
    arLine: '',
    frLine: '',
  }),
  'ov_s4.png',
  true
);
await renderHtml(
  buildAct1OverlayHtml({
    variant: 'bottle-lock',
    arLine: 'صنع الأجداد... بأمانة',
    frLine: 'SAVOIR-FAIRE ANCESTRAL',
  }),
  'ov_s5.png',
  true
);
await renderHtml(buildOilPourOverlayHtml(), 'ov_oil.png', true);

const logoWhiteUri = toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-white.png'));
const logoDarkUri = toDataUri(path.join(REPO_ROOT, 'branding', 'assets', 'logo-h-dark.png'));
const bottlesUri = toDataUri(path.join(REPO_ROOT, 'public', 'assets', 'images', 'hero-bottles.webp'));
const oilBgUri = toDataUri(path.join(REPO_ROOT, 'public', 'images', 'offers-oil-bg.webp'));

await renderHtml(buildBottlesShowcaseHtml(logoDarkUri, bottlesUri), 'scene_bottles.png', false);
await renderHtml(buildFinaleHtml(logoWhiteUri, oilBgUri), 'scene_finale.png', false);
await browser.close();

// ---------------------------------------------------------------------------
// 3. Build Act 1: STRICTLY 00:00.0 -> 00:10.0 of IMG_4686.MOV (ZERO frames > 10.0s!)
//    Sunlit warm Mediterranean Mobius HLG -> BT.709 grade (NO muddy dark vignette!)
// ---------------------------------------------------------------------------
const TONEMAP_SUNLIT =
  'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=mobius:desat=0.25:peak=1.0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p';
const GRADE_SUNLIT =
  'eq=contrast=1.06:brightness=0.03:saturation=1.20:gamma=1.05,colorbalance=rs=0.015:gs=0.01:bs=-0.025:rm=0.035:gm=0.02:bm=-0.04:rh=0.03:gh=0.02:bh=-0.015,unsharp=5:5:0.42:3:3:0.15';

// 5 continuous beat-synced speed-ramp segments covering STRICTLY 00:00.00 -> 00:10.00
// Total Act 1 output duration = 1.80 + 1.80 + 1.80 + 1.40 + 1.70 = 8.50s
const ACT1_SEGMENTS = [
  {
    name: 'act1_s1',
    startSec: 0.0,
    endSec: 1.40,
    outDurSec: 1.80,
    crop: null,
    ov: 'ov_s1.png',
  },
  {
    name: 'act1_s2',
    startSec: 1.40,
    endSec: 3.60,
    outDurSec: 1.80,
    crop: null,
    ov: 'ov_s2.png',
  },
  {
    name: 'act1_s3',
    startSec: 3.60,
    endSec: 6.30,
    outDurSec: 1.80,
    crop: null,
    ov: 'ov_s3.png',
  },
  {
    name: 'act1_s4',
    startSec: 6.30,
    endSec: 9.00,
    outDurSec: 1.40,
    // Gentle 1.14x push shifting slightly away from bottom-left folding chair
    crop: 'crop=iw/1.14:ih/1.14:iw*0.12:ih*0.04',
    ov: 'ov_s4.png',
  },
  {
    name: 'act1_s5',
    startSec: 9.00,
    endSec: 10.00, // HARD CEILING: ZERO frames after 10.00s!
    outDurSec: 1.70,
    // Lossless 4K 1.45x crop locking cleanly on the painted yellow olive bottle & phone
    // Removes top barbed wire (y < 0.17) and bottom-left folding chair (x < 0.21, y > 0.86)
    crop: 'crop=iw/1.45:ih/1.45:iw*0.21:ih*0.17',
    ov: 'ov_s5.png',
  },
];

// Hard assertion to guarantee ZERO frames ever exceed 10.00s of IMG_4686.MOV
for (const s of ACT1_SEGMENTS) {
  if (s.endSec > 10.0001) {
    throw new Error(`VIOLATION: segment ${s.name} ends at ${s.endSec}s > 10.0s!`);
  }
}

console.log('2/5 Extracting & grading Act 1 (strictly 00:00.0 -> 00:10.0 of IMG_4686.MOV)...');
// First create one lossless/near-lossless 10.00s trimmed source master so ffmpeg NEVER reads past 10.00s
const trim10sPath = path.join(TMP_DIR, 'src_first10s_strict.mp4');
await runFfmpeg(
  [
    '-y',
    '-ss', '0',
    '-t', '10.00',
    '-i', SOURCE_VIDEO,
    '-vf', `${TONEMAP_SUNLIT},${GRADE_SUNLIT}`,
    '-an',
    '-r', '60',
    '-c:v', 'libx264', '-preset', 'fast', '-crf', '14',
    '-pix_fmt', 'yuv420p',
    trim10sPath,
  ],
  'strict_10s_trim'
);

const act1Files = [];
for (const seg of ACT1_SEGMENTS) {
  const srcDur = seg.endSec - seg.startSec;
  const ptsMult = seg.outDurSec / srcDur;
  const outMp4 = path.join(TMP_DIR, `${seg.name}.mp4`);
  const ovPath = path.join(TMP_DIR, seg.ov);

  const vChain = [
    seg.crop ? `${seg.crop},scale=1080:1920:flags=lanczos` : 'scale=1080:1920:flags=lanczos',
    `setpts=${ptsMult.toFixed(5)}*PTS`,
    'fps=30',
    `trim=duration=${seg.outDurSec.toFixed(3)},setpts=PTS-STARTPTS`,
  ].join(',');

  const filterComplex = `[0:v]${vChain}[bg];[1:v]format=rgba,fade=t=in:st=0.04:d=0.20:alpha=1,fade=t=out:st=${Math.max(0.2, seg.outDurSec - 0.16).toFixed(3)}:d=0.14:alpha=1[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]`;

  await runFfmpeg(
    [
      '-y',
      '-ss', seg.startSec.toFixed(3),
      '-t', srcDur.toFixed(3),
      '-i', trim10sPath,
      '-loop', '1',
      '-t', seg.outDurSec.toFixed(3),
      '-i', ovPath,
      '-filter_complex', filterComplex,
      '-map', '[v]',
      '-an',
      '-r', '30',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '15',
      '-pix_fmt', 'yuv420p',
      outMp4,
    ],
    seg.name
  );
  act1Files.push(outMp4);
}

const act1ListPath = path.join(TMP_DIR, 'act1_concat.txt');
fs.writeFileSync(act1ListPath, act1Files.map((f) => `file '${f.replace(/\\/g, '/')}'`).join('\n'), 'utf-8');
const act1Path = path.join(TMP_DIR, 'act1_full.mp4');
await runFfmpeg(['-y', '-f', 'concat', '-safe', '0', '-i', act1ListPath, '-c', 'copy', act1Path], 'act1_concat');

// ---------------------------------------------------------------------------
// 4. Build Act 2 (Oil Pour 2.98s + Sunlit Bottles 3.10s) & Act 3 (Finale 3.35s)
//    With xfade overlaps (0.28 + 0.30 + 0.35 = 0.93s) => EXACT 17.00s total!
// ---------------------------------------------------------------------------
console.log('3/5 Rendering Act 2 (Pouring Gold + Sunlit Bottles) & Act 3 (Brand Finale)...');

// Beat 6: Luminous golden pouring oil (validated sunlit Nano Banana photo) with smooth Ken Burns push-in
const oilPourImg = path.join(REPO_ROOT, 'branding', 'assets', 'nb-oil-pour-sunlit.jpg');
const beat6Path = path.join(TMP_DIR, 'act2_oil_pour.mp4');
const b6Dur = 2.98;
const b6Frames = Math.round(b6Dur * 30);
await runFfmpeg(
  [
    '-y',
    '-loop', '1', '-i', oilPourImg,
    '-loop', '1', '-t', b6Dur.toFixed(3), '-i', path.join(TMP_DIR, 'ov_oil.png'),
    '-filter_complex',
    `[0:v]scale=1620:2880:force_original_aspect_ratio=increase,crop=1620:2880,eq=brightness=0.03:contrast=1.08:saturation=1.22,zoompan=z='1.02+0.10*on/${b6Frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)-30*on/${b6Frames}':d=${b6Frames}:s=1080x1920:fps=30,format=yuv420p[bg];[1:v]format=rgba,fade=t=in:st=0.14:d=0.28:alpha=1[ov];[bg][ov]overlay=0:0:shortest=1,format=yuv420p[v]`,
    '-map', '[v]',
    '-t', b6Dur.toFixed(3),
    '-an', '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p',
    beat6Path,
  ],
  'act2_oil_pour'
);

// Beat 7: Sunlit Warm Cream-to-Gold Real Bottles Showcase (`scene_bottles.png`) with subtle float-in zoom
const beat7Path = path.join(TMP_DIR, 'act2_bottles.mp4');
const b7Dur = 3.10;
const b7Frames = Math.round(b7Dur * 30);
await runFfmpeg(
  [
    '-y',
    '-loop', '1', '-i', path.join(TMP_DIR, 'scene_bottles.png'),
    '-vf',
    `scale=1134:2016:flags=lanczos,zoompan=z='1+0.035*on/${b7Frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${b7Frames}:s=1080x1920:fps=30,format=yuv420p`,
    '-t', b7Dur.toFixed(3),
    '-an', '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p',
    beat7Path,
  ],
  'act2_bottles'
);

// Act 3: Radiant Emerald-Olive & Gold Brand Finale (`scene_finale.png`) — gentle settle to stationary last 1.5s
const act3Path = path.join(TMP_DIR, 'act3_finale.mp4');
const a3Dur = 3.35;
const a3Frames = Math.round(a3Dur * 30);
await runFfmpeg(
  [
    '-y',
    '-loop', '1', '-i', path.join(TMP_DIR, 'scene_finale.png'),
    '-vf',
    `scale=1134:2016:flags=lanczos,zoompan=z='1.028-0.028*min(1,on/52)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${a3Frames}:s=1080x1920:fps=30,format=yuv420p`,
    '-t', a3Dur.toFixed(3),
    '-an', '-r', '30',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '15', '-pix_fmt', 'yuv420p',
    act3Path,
  ],
  'act3_finale'
);

// ---------------------------------------------------------------------------
// 5. Master Final Assembly (17.00s) + 112 BPM Maghrebi/Andalusian Audio Master
// ---------------------------------------------------------------------------
console.log('4/5 Scoring 112 BPM Maghrebi/Andalusian groove & mastering flagship MP4...');
const TOTAL_DUR = 17.0;
const audioWav = path.join(TMP_DIR, 'pub_officielle_audio.wav');
generateAdAudioWav(audioWav, TOTAL_DUR);

const finalOutput = path.join(__dirname, 'huilerie-hennane-pub-officielle.mp4');
await runFfmpeg(
  [
    '-y',
    '-i', act1Path,
    '-i', beat6Path,
    '-i', beat7Path,
    '-i', act3Path,
    '-i', audioWav,
    '-filter_complex',
    [
      '[0:v][1:v]xfade=transition=fadewhite:duration=0.28:offset=8.22[v01]',
      '[v01][2:v]xfade=transition=smoothleft:duration=0.30:offset=10.90[v012]',
      '[v012][3:v]xfade=transition=fade:duration=0.35:offset=13.65,format=yuv420p[v]',
      '[4:a]afade=t=in:st=0:d=0.15,afade=t=out:st=16.0:d=1.0,loudnorm=I=-14:TP=-1.5:LRA=9[a]',
    ].join(';'),
    '-map', '[v]',
    '-map', '[a]',
    '-r', '30',
    '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.2', '-preset', 'slow', '-crf', '18',
    '-pix_fmt', 'yuv420p',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
    '-movflags', '+faststart',
    '-t', TOTAL_DUR.toFixed(2),
    finalOutput,
  ],
  'master_pub_officielle'
);

const mb = (fs.statSync(finalOutput).size / (1024 * 1024)).toFixed(2);
console.log(`  OK ${path.basename(finalOutput)} -> ${TOTAL_DUR.toFixed(1)}s (${mb} MB)`);

// ---------------------------------------------------------------------------
// 6. Extract 7-frame QA Verification Strip across all acts
// ---------------------------------------------------------------------------
console.log('5/5 Extracting 7-frame QA verification strip across all 3 acts...');
const qaDir = path.join(TMP_DIR, 'qa');
fs.mkdirSync(qaDir, { recursive: true });
const qaTimes = ['0.8', '2.7', '4.5', '7.6', '9.8', '12.6', '15.6'];
for (let i = 0; i < qaTimes.length; i++) {
  await runFfmpeg(
    [
      '-y', '-ss', qaTimes[i], '-i', finalOutput,
      '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '3',
      path.join(qaDir, `qa_${i + 1}.jpg`),
    ],
    `qa_${i + 1}`
  );
}
const qaStripPath = path.join(TMP_DIR, 'qa-strip-pub.jpg');
await runFfmpeg(
  ['-y', '-i', path.join(qaDir, 'qa_%d.jpg'), '-filter_complex', 'tile=7x1', '-q:v', '3', qaStripPath],
  'qa_tile'
);
console.log('Saved QA strip:', qaStripPath);
