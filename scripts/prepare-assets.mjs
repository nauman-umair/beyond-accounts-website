/**
 * One-off asset preparation: pulls the FINAL artwork from the handover folder
 * (../.. relative to this repo — see HANDOVER.md §5 asset manifest), caps
 * dimensions, and writes optimised palette PNGs into src/assets/ plus
 * favicons and the default OG image into public/.
 *
 * Astro's <Picture>/<Image> generates the final responsive WebP (+ PNG
 * fallback) from these at build time.
 *
 * Run from the repo root:  node scripts/prepare-assets.mjs
 */
import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const handover = path.resolve(repoRoot, '..');
const firefly = path.join(handover, 'firefly-assets');
const logos = path.join(handover, 'logo-png');

const out = {
  illustrations: path.join(repoRoot, 'src/assets/illustrations'),
  services: path.join(repoRoot, 'src/assets/illustrations/services'),
  logo: path.join(repoRoot, 'src/assets'),
  public: path.join(repoRoot, 'public'),
};
await Promise.all(Object.values(out).map((d) => mkdir(d, { recursive: true })));

const png = { compressionLevel: 9, palette: true, quality: 90 };

/** Resize to max width (never upscale), save as optimised palette PNG. */
async function prep(src, dest, maxWidth, { trim = false } = {}) {
  let img = sharp(src);
  if (trim) img = img.trim({ threshold: 25 });
  img = img.resize({ width: maxWidth, withoutEnlargement: true });
  await img.png(png).toFile(dest);
  const { width, height } = await sharp(dest).metadata();
  console.log(`${path.basename(dest)}: ${width}x${height}`);
}

// —— Illustrations (FINAL filenames per HANDOVER.md §5 — do not change) ——
const finals = [
  ['homepage-hero-v4-clean.png', 'hero.png', 2400],
  ['portrait-sadia-v2.png', 'portrait-sadia.png', 1200],
  ['portrait-nauman-v3.png', 'portrait-nauman.png', 1200],
  ['dentists-specialism-v2.png', 'dentists.png', 1200],
  ['small-businesses-and-start-ups.png', 'small-businesses.png', 1200],
  ['charities-and-non-profits-v2.png', 'charities.png', 1200],
];
for (const [src, dest, w] of finals) {
  await prep(path.join(firefly, src), path.join(out.illustrations, dest), w);
}

const serviceIcons = [
  ['service-limited-company-accounts-and-tax.png', 'limited-company.png'],
  ['service-self-assessment.png', 'self-assessment.png'],
  ['service-bookkeeping.png', 'bookkeeping.png'],
  ['service-vat-returns-v2.png', 'vat-returns.png'],
  ['service-payroll-and-auto-enrolment.png', 'payroll.png'],
  ['service-statutory-audits.png', 'statutory-audits.png'],
  ['service-business-start-up-advisory.png', 'start-up-advisory.png'],
  ['service-charity-and-non-profit-accounting.png', 'charity-accounting.png'],
];
for (const [src, dest] of serviceIcons) {
  // Trim the generous white margins so icons fill their display tiles.
  await prep(path.join(firefly, src), path.join(out.services, dest), 600, { trim: true });
}

// —— Logos (File-01 teal/black horizontal, File-03 white horizontal) ——
// Trim transparent padding, keep 4x headroom for a ~40px-tall header logo.
async function prepLogo(srcFile, dest, height) {
  const src = path.join(logos, srcFile);
  await sharp(src).trim().resize({ height }).png({ compressionLevel: 9 }).toFile(dest);
  const m = await sharp(dest).metadata();
  console.log(`${path.basename(dest)}: ${m.width}x${m.height}`);
}
await prepLogo('Beyond_Accounts_PNG_File-01.png', path.join(out.logo, 'logo-horizontal.png'), 160);
await prepLogo('Beyond_Accounts_PNG_File-03.png', path.join(out.logo, 'logo-horizontal-white.png'), 160);

// —— Favicons from the icon form (File-07, teal) ——
const icon = path.join(logos, 'Beyond_Accounts_PNG_File-07.png');
const iconTrimmed = await sharp(icon).trim().toBuffer();

// Square canvas helper: icon centred on transparent (or white) square
async function iconSquare(size, { background, scale = 0.82 }) {
  const inner = Math.round(size * scale);
  const resized = await sharp(iconTrimmed)
    .resize({ width: inner, height: inner, fit: 'inside' })
    .toBuffer();
  const meta = await sharp(resized).metadata();
  return sharp({
    create: { width: size, height: size, channels: 4, background },
  })
    .composite([
      {
        input: resized,
        left: Math.round((size - meta.width) / 2),
        top: Math.round((size - meta.height) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };
const white = { r: 255, g: 255, b: 255, alpha: 1 };

await writeFile(path.join(out.public, 'favicon-96.png'), await iconSquare(96, { background: transparent }));
// Apple touch icons get no alpha; white background per brand rules (teal icon on white)
await writeFile(path.join(out.public, 'apple-touch-icon.png'), await iconSquare(180, { background: white, scale: 0.7 }));
const ico = await pngToIco([
  await iconSquare(16, { background: transparent }),
  await iconSquare(32, { background: transparent }),
  await iconSquare(48, { background: transparent }),
]);
await writeFile(path.join(out.public, 'favicon.ico'), ico);
console.log('favicon.ico + favicon-96.png + apple-touch-icon.png written');

// —— Default Open Graph image: logo centred on white, teal keyline ——
const logoForOg = await sharp(path.join(logos, 'Beyond_Accounts_PNG_File-01.png'))
  .trim()
  .resize({ width: 720 })
  .toBuffer();
const ogMeta = await sharp(logoForOg).metadata();
const ogImg = sharp({
  create: { width: 1200, height: 630, channels: 4, background: white },
})
  .composite([
    {
      input: logoForOg,
      left: Math.round((1200 - ogMeta.width) / 2),
      top: Math.round((630 - 28 - ogMeta.height) / 2),
    },
    {
      input: {
        create: { width: 1200, height: 28, channels: 4, background: '#004B4A' },
      },
      left: 0,
      top: 630 - 28,
    },
  ])
  .png({ compressionLevel: 9 });
await writeFile(path.join(out.public, 'og-default.png'), await ogImg.toBuffer());
console.log('og-default.png written');
