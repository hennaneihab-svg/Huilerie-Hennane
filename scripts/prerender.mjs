import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_HTML = path.join(ROOT, 'dist', 'index.html');
const SSR_DIR = path.join(ROOT, 'dist-ssr');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');

async function prerender() {
  if (!fs.existsSync(DIST_HTML)) {
    throw new Error(`Missing client build output: ${DIST_HTML}`);
  }
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error(`Missing SSR bundle output: ${SSR_ENTRY}`);
  }

  const { render } = await import(pathToFileURL(SSR_ENTRY).href);
  const appHtml = render();

  const template = fs.readFileSync(DIST_HTML, 'utf-8');
  if (!template.includes('<!--app-html-->')) {
    throw new Error('Placeholder <!--app-html--> not found in dist/index.html');
  }

  const finalHtml = template.replace('<!--app-html-->', appHtml);
  fs.writeFileSync(DIST_HTML, finalHtml, 'utf-8');

  // Clean up temporary SSR bundle
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  // Automated technical SEO & path integrity checks
  const checks = [
    { name: 'Has <h1>', ok: /<h1[\s>]/.test(finalHtml) },
    { name: 'Has Huilerie Hennane', ok: finalHtml.includes('Huilerie Hennane') },
    { name: 'Has Offers section', ok: finalHtml.includes('Familles &amp; Particuliers') && finalHtml.includes('Commerçants &amp; Gros volumes') },
    { name: 'Has FAQ section', ok: finalHtml.includes('Comment conserver votre huile') },
    { name: 'Has Sabra/Tlemcen address', ok: finalHtml.includes('Huilerie Hennane — Sabra, Wilaya de Tlemcen, Algérie') && finalHtml.includes('https://share.google/ucyyOxlDXy1H7NOei') && !finalHtml.includes('Rue Sebih Ahmed') && !finalHtml.includes('openstreetmap.org') },
    { name: 'Has landline CTA & zero WhatsApp', ok: finalHtml.includes('tel:+21343531732') && !/wa\.me|whatsapp|واتساب/i.test(finalHtml) },
    { name: 'Has JSON-LD LocalBusiness', ok: finalHtml.includes('"@type": "LocalBusiness"') },
    { name: 'Has absolute OG image JPG', ok: finalHtml.includes('https://hennaneihab-svg.github.io/Huilerie-Hennane/assets/images/og-huilerie-hennane.jpg') },
    { name: 'No root-relative /assets/ broken path', ok: !/(?:src|href|url\()=["']?\/assets\//.test(finalHtml) },
  ];

  let failed = false;
  for (const check of checks) {
    console.log(`  [${check.ok ? 'PASS' : 'FAIL'}] ${check.name}`);
    if (!check.ok) failed = true;
  }

  console.log(`Prerendered dist/index.html (${(Buffer.byteLength(finalHtml, 'utf-8') / 1024).toFixed(1)} KB)`);
  if (failed) {
    process.exit(1);
  }
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
