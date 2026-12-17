// Checks for the live-first projects, real screenshots, building pages and lightbox.
// Run against a built site:  node scripts/serve-dist.mjs 4330   then   BASE=http://127.0.0.1:4330 node tests/projects.mjs
// Screenshots go to SHOTS (default: tests/out). Open them and look.
import { chromium, devices } from "playwright";
import fs from "node:fs";

const base = process.env.BASE || "http://127.0.0.1:4330";
const shots = process.env.SHOTS || "tests/out";
fs.mkdirSync(shots, { recursive: true });
const out = [];
const check = (name, ok, extra = "") => out.push(`${ok ? "PASS" : "FAIL"}  ${name} ${ok ? "" : extra}`);
const LIVE = ["stocky", "bix", "oasis-doc", "pdv-leadex-quiz", "clinique-la-bienveillance", "auto-engineering-services"];
const BUILDING = ["easy-klin", "smartqueue", "oasis-management"];
const HOSTS = ["stocky.host", "github.com/Diego23436/bix", "oasisdocu.com", "leadexquizapp.online", "cliniquelabienveillance.com", "autoengineeringservices.com"];

const b = await chromium.launch();
const sizes = {
  1440: { viewport: { width: 1440, height: 900 } },
  768: { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true },
  390: { ...devices["iPhone 13"] },
};

for (const [size, opts] of Object.entries(sizes)) {
  for (const lang of ["en", "fr"]) {
    const ctx = await b.newContext({ ...opts });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    const tag = `${size} ${lang}`;

    // ---------- Home
    await page.goto(`${base}/${lang}/`, { waitUntil: "networkidle" });
    const home = await page.evaluate(() => {
      const tiles = [...document.querySelectorAll("#work [data-tile]")];
      const see = document.querySelector("#work .see-all a");
      return { slugs: tiles.map((t) => t.dataset.slug), live: tiles.every((t) => t.dataset.status === "live" && t.querySelector(".tile-live i")), see: see?.getAttribute("href"), first: tiles[0]?.classList.contains("tile--feature") };
    });
    check(`${tag} home: only the 5 live projects, in order`, JSON.stringify(home.slugs) === JSON.stringify(LIVE.slice(0, 5)), JSON.stringify(home.slugs));
    check(`${tag} home: every card has the lime live dot, Stocky is the big card`, home.live && home.first);
    check(`${tag} home: "See all" goes to the projects page`, home.see === `/${lang}/projects/`, home.see);
    await page.locator("#work").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${shots}/home-work-${size}-${lang}.png`, fullPage: false });

    // ---------- Projects page
    await page.goto(`${base}/${lang}/projects/`, { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const pj = await page.evaluate(() => {
      const group = (name) => [...document.querySelectorAll(`[data-group="${name}"] [data-tile]`)].map((t) => t.dataset.slug);
      const urls = [...document.querySelectorAll("[data-group=live] .frame-url")].map((e) => e.textContent.trim());
      const priv = [...document.querySelectorAll("[data-group=building] .frame-url")].every((e) => /priv/.test(e.textContent) && e.querySelector("svg"));
      const go = [...document.querySelectorAll("[data-tile]")].map((t) => {
        const a = t.querySelector(".tile-go");
        return { slug: t.dataset.slug, href: a.getAttribute("href"), target: a.getAttribute("target"), rel: a.getAttribute("rel") };
      });
      const fake = document.body.innerHTML.includes("nkforlan.tech/projects/");
      const badges = [...document.querySelectorAll("[data-group=building] [data-tile] .tile-building")].length;
      const lime = [...document.querySelectorAll("[data-group=building] .tile-live")].length;
      return { live: group("live"), building: group("building"), urls, priv, go, fake, badges, lime };
    });
    check(`${tag} projects: Live section = 6 live projects`, JSON.stringify(pj.live) === JSON.stringify(LIVE), JSON.stringify(pj.live));
    check(`${tag} projects: In progress section = 3 building projects, silver badge, no lime`, JSON.stringify(pj.building) === JSON.stringify(BUILDING) && pj.badges === 3 && pj.lime === 0);
    check(`${tag} projects: address bars show the real domains`, JSON.stringify(pj.urls) === JSON.stringify(HOSTS), JSON.stringify(pj.urls));
    check(`${tag} projects: building frames show a lock + private, no fake nkforlan.tech URL`, pj.priv && !pj.fake);
    const goOk = pj.go.every((g) => (LIVE.includes(g.slug) ? /^https:\/\//.test(g.href) && g.target === "_blank" && g.rel === "noopener" : g.href === `/${lang}/building/${g.slug}/` && !g.target));
    check(`${tag} projects: Go live = real site (new tab, noopener) or the building page`, goOk, JSON.stringify(pj.go));
    // Filter counts = cards really shown
    const chips = await page.$$eval("[data-filter]", (els) => els.map((e) => ({ key: e.dataset.filter, n: Number(e.querySelector("[data-count]").textContent) })));
    let countsOk = true;
    const detail = [];
    for (const chip of chips) {
      await page.click(`[data-filter="${chip.key}"]`);
      await page.waitForTimeout(900);
      const shown = await page.evaluate(() => [...document.querySelectorAll("[data-tile]")].filter((t) => !t.hidden && t.getBoundingClientRect().height > 0).length);
      if (shown !== chip.n) countsOk = false;
      detail.push(`${chip.key}:${chip.n}/${shown}`);
    }
    check(`${tag} projects: every filter count = cards shown`, countsOk, detail.join(" "));
    await page.click('[data-filter="all"]');
    await page.waitForTimeout(700);
    await page.screenshot({ path: `${shots}/projects-${size}-${lang}.png`, fullPage: true });

    // ---------- Case study
    await page.goto(`${base}/${lang}/projects/stocky/`, { waitUntil: "networkidle" });
    const cs = await page.evaluate(() => {
      const hero = document.querySelector(".cs-cover picture source[type='image/avif']");
      const img = document.querySelector(".cs-cover .frame-img");
      const btn = document.querySelector(".cs-actions .btn");
      return { avif: !!hero, w: img?.getAttribute("width"), h: img?.getAttribute("height"), href: btn?.getAttribute("href"), rel: btn?.getAttribute("rel"), shots: document.querySelectorAll("[data-shot]").length };
    });
    check(`${tag} case study: hero is the real shot (AVIF/WebP, width+height set)`, cs.avif && cs.w && cs.h, JSON.stringify(cs));
    check(`${tag} case study: Go live opens stocky.host with noopener`, cs.href === "https://stocky.host" && cs.rel === "noopener", JSON.stringify(cs));
    check(`${tag} case study: gallery has the screenshots`, cs.shots >= 2, String(cs.shots));
    await page.screenshot({ path: `${shots}/case-${size}-${lang}.png`, fullPage: false });

    // ---------- Building page
    const res = await page.goto(`${base}/${lang}/building/easy-klin/`, { waitUntil: "networkidle" });
    const bp = await page.evaluate(() => ({
      robots: document.querySelector('meta[name="robots"]')?.content,
      hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.hreflang + "=" + new URL(l.href).pathname),
      links: [...document.querySelectorAll(".building-links a")].map((a) => a.getAttribute("href")),
      percent: /\d+\s?%/.test(document.querySelector(".building")?.textContent ?? ""),
      overflow: document.documentElement.scrollWidth > innerWidth + 1,
    }));
    check(`${tag} building page: 200, noindex`, res.status() === 200 && bp.robots === "noindex", JSON.stringify(bp));
    check(`${tag} building page: hreflang EN/FR`, bp.hreflang.includes("en=/en/building/easy-klin/") && bp.hreflang.includes("fr=/fr/building/easy-klin/"), JSON.stringify(bp.hreflang));
    check(`${tag} building page: case study, live projects and contact links; no fake percentage`, JSON.stringify(bp.links) === JSON.stringify([`/${lang}/projects/easy-klin/`, `/${lang}/projects/`, `/${lang}/contact/`]) && !bp.percent, JSON.stringify(bp.links));
    check(`${tag} building page: no sideways scroll`, !bp.overflow);
    await page.screenshot({ path: `${shots}/building-${size}-${lang}.png`, fullPage: true });

    // ---------- Layout shift on the projects page and home
    for (const path of [`/${lang}/`, `/${lang}/projects/`]) {
      const cls = await ctx.newPage();
      await cls.addInitScript(() => {
        window.__cls = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await cls.goto(base + path, { waitUntil: "networkidle" });
      await cls.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      await cls.waitForTimeout(500);
      const value = await cls.evaluate(() => window.__cls);
      check(`${tag} no layout shift on ${path} (CLS < 0.05)`, value < 0.05, value.toFixed(3));
      await cls.close();
    }
    check(`${tag} no page errors`, errors.length === 0, errors.join(" | "));
    await ctx.close();
  }
}

// ---------- Hover scroll: on desktop, off on touch
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/projects/`, { waitUntil: "networkidle" });
  const tile = page.locator('[data-tile][data-slug="clinique-la-bienveillance"]');
  await tile.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await tile.hover();
  await page.waitForTimeout(3500);
  const moving = await tile.evaluate((t) => { const f = t.querySelector(".frame-full"); const m = getComputedStyle(f).transform; return { opacity: getComputedStyle(f).opacity, ty: new DOMMatrix(m).m42 }; });
  await page.screenshot({ path: `${shots}/hover-scroll-1440.png` });
  check("desktop: hover scrolls the full-page shot", moving.opacity === "1" && moving.ty < -20, JSON.stringify(moving));
  await page.mouse.move(5, 5);
  await page.waitForTimeout(1600);
  const back = await tile.evaluate((t) => { const m = getComputedStyle(t.querySelector(".frame-full")).transform; return new DOMMatrix(m).m42; });
  check("desktop: it goes back up when the mouse leaves", Math.abs(back) < 2, String(back));
  await ctx.close();
  const touch = await b.newContext({ ...devices["iPhone 13"] });
  const tp = await touch.newPage();
  await tp.goto(`${base}/en/projects/`, { waitUntil: "networkidle" });
  const ttile = tp.locator('[data-tile][data-slug="clinique-la-bienveillance"] .frame-full');
  const touchState = await ttile.evaluate((f) => getComputedStyle(f).opacity).catch(() => "absent");
  check("touch: no hover scroll (full shot stays hidden)", touchState === "0" || touchState === "absent", touchState);
  await touch.close();
  const rm = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const rp = await rm.newPage();
  await rp.goto(`${base}/en/projects/`, { waitUntil: "networkidle" });
  const rt = rp.locator('[data-tile][data-slug="clinique-la-bienveillance"]');
  await rt.scrollIntoViewIfNeeded();
  await rt.hover();
  await rp.waitForTimeout(1500);
  check("reduced motion: no hover scroll", (await rt.evaluate((t) => getComputedStyle(t.querySelector(".frame-full")).opacity)) === "0");
  await rm.close();
}

// ---------- Lightbox with the keyboard only
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/projects/oasis-doc/`, { waitUntil: "networkidle" });
  const first = page.locator("[data-shot]").first();
  await first.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  const state = () => page.evaluate(() => ({ open: document.querySelector("[data-lightbox]").open, shown: [...document.querySelectorAll("[data-lb-item]")].findIndex((i) => !i.hidden), inside: document.querySelector("[data-lightbox]").contains(document.activeElement) }));
  let s = await state();
  check("lightbox: Enter opens it on the first shot, focus inside", s.open && s.shown === 0 && s.inside, JSON.stringify(s));
  await page.screenshot({ path: `${shots}/lightbox-1440.png` });
  await page.keyboard.press("ArrowRight");
  s = await state();
  check("lightbox: → shows the next shot", s.shown === 1, JSON.stringify(s));
  await page.keyboard.press("ArrowLeft");
  s = await state();
  check("lightbox: ← goes back", s.shown === 0, JSON.stringify(s));
  for (let i = 0; i < 6; i++) await page.keyboard.press("Tab");
  s = await state();
  check("lightbox: Tab keeps focus inside", s.inside, JSON.stringify(s));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => ({ open: document.querySelector("[data-lightbox]").open, back: document.activeElement?.hasAttribute("data-shot") }));
  check("lightbox: Esc closes it and focus returns to the shot", !after.open && after.back, JSON.stringify(after));
  await ctx.close();
}

// ---------- Sitemap
{
  const page = await b.newPage();
  const index = await (await page.request.get(`${base}/sitemap-0.xml`)).text();
  check("sitemap: no building page, has the new case study", !/\/building\//.test(index) && /auto-engineering-services/.test(index));
  await page.close();
}

await b.close();
console.log(out.join("\n"));
console.log(`\n${out.filter((l) => l.startsWith("PASS")).length} passed, ${out.filter((l) => l.startsWith("FAIL")).length} failed`);
