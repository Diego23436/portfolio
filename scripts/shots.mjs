// Real screenshots of the live projects, plus your own manual screenshots.
// Run on your PC only:  npm run shots        (one project: npm run shots -- stocky)
// Never runs during the Cloudflare build. Commit the images it writes.
//
// For each live project it opens the PUBLIC page (no login, nothing typed), closes cookie or popup
// banners, waits for the network and the fonts, and saves three shots:
//   desktop (1440x900 @2x), mobile (390x844 @2x), full (desktop, full page, height capped at ~4000px)
// Output: src/assets/projects/<slug>/desktop|mobile|full .webp and .avif
// Manual shots: put PNG/JPG files in src/assets/projects/<slug>/manual/ -> gallery-1, gallery-2... (.webp/.avif)
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "src", "assets", "projects");

// Keep this list in step with status: "live" in src/data/projects.ts.
const live = {
  stocky: "https://stocky.host",
  "oasis-doc": "https://oasis-doc.pages.dev",
  "pdv-leadex-quiz": "https://leadexquizapp.online",
  "clinique-la-bienveillance": "https://cliniquelabienveillance.com",
  "auto-engineering-services": "https://autoengineeringservices.com",
};
const allSlugs = [...Object.keys(live), "easy-klin", "smartqueue", "oasis-management"];

const only = process.argv[2];
const MAX_DESKTOP = 250 * 1024;
const FULL_CAP = 4000;

/** Encode one PNG buffer to WebP + AVIF at a given width, lowering quality until it fits the byte budget. */
async function save(buffer, file, width, budget) {
  let quality = 78;
  let webp;
  for (;;) {
    webp = await sharp(buffer).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toBuffer();
    if (!budget || webp.length <= budget || quality <= 40) break;
    quality -= 6;
  }
  const avif = await sharp(buffer).resize({ width, withoutEnlargement: true }).avif({ quality: Math.max(35, quality - 22), effort: 5 }).toBuffer();
  fs.writeFileSync(`${file}.webp`, webp);
  fs.writeFileSync(`${file}.avif`, avif);
  return `${path.relative(root, file)} webp ${Math.round(webp.length / 1024)} KB, avif ${Math.round(avif.length / 1024)} KB (q${quality})`;
}

/** Close cookie banners and popups, then stop animations so every shot is still and complete. */
async function tidy(page) {
  const words = /^(accept|accept all|accepter|tout accepter|j'accepte|ok|okay|got it|agree|i agree|close|fermer|×|x|dismiss|continue)$/i;
  for (const frame of page.frames()) {
    const buttons = await frame.$$("button, a[role=button], [aria-label*=close i], [aria-label*=fermer i]");
    for (const button of buttons) {
      const text = ((await button.textContent().catch(() => "")) || (await button.getAttribute("aria-label").catch(() => "")) || "").trim();
      if (words.test(text) && (await button.isVisible().catch(() => false))) await button.click({ timeout: 1500 }).catch(() => {});
    }
  }
  // Scroll through the page so lazy images and scroll reveals load, then come back up.
  await page.evaluate(async () => {
    const step = Math.max(400, innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content: "*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important;caret-color:transparent!important;scroll-behavior:auto!important}",
  });
  await page.waitForTimeout(600);
}

async function shoot(browser, slug, url) {
  const dir = path.join(assets, slug);
  fs.mkdirSync(dir, { recursive: true });
  const out = [];
  for (const kind of ["desktop", "mobile"]) {
    const phone = kind === "mobile";
    const ctx = await browser.newContext({
      viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      deviceScaleFactor: 2,
      isMobile: phone,
      hasTouch: phone,
      reducedMotion: "reduce",
      locale: "fr-FR",
    });
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    // Single-page apps show a spinner first: wait until real text is on screen.
    await page.waitForFunction(() => (document.body?.innerText ?? "").trim().length > 40, null, { timeout: 20000 }).catch(() => {});
    await page.waitForTimeout(1200);
    await tidy(page);
    const shot = await page.screenshot({ type: "png" });
    out.push(await save(shot, path.join(dir, kind), phone ? 780 : 2000, phone ? 160 * 1024 : MAX_DESKTOP));
    if (!phone) {
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      const full = await page.screenshot({ type: "png", fullPage: height <= FULL_CAP, clip: height > FULL_CAP ? { x: 0, y: 0, width: 1440, height: FULL_CAP } : undefined });
      out.push(await save(full, path.join(dir, "full"), 900, 400 * 1024));
    }
    await ctx.close();
  }
  return out;
}

async function manual(slug) {
  const dir = path.join(assets, slug, "manual");
  fs.mkdirSync(dir, { recursive: true });
  const readme = path.join(dir, "README.md");
  if (!fs.existsSync(readme)) fs.writeFileSync(readme, "Drop your own PNG screenshots here (desktop size, 16:10 works best). Then run `npm run shots`.\n");
  const files = fs.readdirSync(dir).filter((name) => /\.(png|jpe?g|webp)$/i.test(name)).sort();
  const out = [];
  for (const [index, name] of files.entries()) {
    out.push(await save(fs.readFileSync(path.join(dir, name)), path.join(assets, slug, `gallery-${index + 1}`), 2000, MAX_DESKTOP));
  }
  return out;
}

const browser = await chromium.launch();
try {
  for (const slug of allSlugs) {
    if (only && only !== slug) continue;
    if (live[slug]) {
      try {
        for (const line of await shoot(browser, slug, live[slug])) console.log(line);
      } catch (error) {
        console.error(`${slug}: could not take the shots (${error.message.split("\n")[0]}). The old images are kept.`);
      }
    }
    for (const line of await manual(slug)) console.log(line);
  }
} finally {
  await browser.close();
}
