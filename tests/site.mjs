// Whole-site checks: skills sheet and tooltip, about / contact / footer / 404, command palette and egg,
// CSP (headers, no violations, an injected script is blocked) and keyboard use.
// Run against a built site served with its headers:
//   node scripts/serve-dist.mjs 4330   then   BASE=http://127.0.0.1:4330 node tests/site.mjs
import { chromium, devices } from "playwright";
import fs from "node:fs";

const base = process.env.BASE || "http://127.0.0.1:4330";
const shots = process.env.SHOTS || "tests/out";
fs.mkdirSync(shots, { recursive: true });
const out = [];
const check = (name, ok, extra = "") => out.push(`${ok ? "PASS" : "FAIL"}  ${name} ${ok ? "" : extra}`);
const b = await chromium.launch();

// ---------- CSP: header present, no violations and no errors on every page
const pages = ["", "about/", "services/", "contact/", "projects/", "projects/stocky/", "projects/auto-engineering-services/", "building/smartqueue/", "cv/"].flatMap((p) => [`/en/${p}`, `/fr/${p}`]);
pages.push("/404.html");
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const head = await page.request.get(`${base}/en/`);
  const csp = head.headers()["content-security-policy"] ?? "";
  check("CSP header is sent, no unsafe-inline for scripts", /script-src 'self' 'sha256-/.test(csp) && !/script-src[^;]*unsafe-inline/.test(csp), csp.slice(0, 120));
  const bad = [];
  page.on("console", (m) => m.type() === "error" && bad.push(`${page.url()} console: ${m.text()}`));
  page.on("pageerror", (e) => bad.push(`${page.url()} error: ${e}`));
  await page.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => console.error(`CSP ${e.violatedDirective} ${e.blockedURI}`)));
  for (const path of pages) {
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 700) {
        scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
    });
  }
  check(`CSP: ${pages.length} pages load with no violation and no error`, bad.length === 0, bad.slice(0, 5).join(" | "));
  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  const ran = await page.evaluate(async () => {
    window.__pwned = false;
    const s = document.createElement("script");
    s.textContent = "window.__pwned = true";
    document.head.append(s);
    await new Promise((r) => setTimeout(r, 100));
    return window.__pwned;
  });
  check("CSP: an injected inline script is blocked", ran === false);
  await ctx.close();
}

// ---------- Skills: phone bottom sheet, desktop tooltip, filters
for (const [name, opts] of [["iPhone 13", devices["iPhone 13"]], ["360", { viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true }], ["768", { viewport: { width: 768, height: 1024 }, isMobile: true, hasTouch: true }]]) {
  for (const path of ["/fr/about/", "/en/"]) {
    const ctx = await b.newContext({ ...opts });
    const page = await ctx.newPage();
    await page.goto(base + path, { waitUntil: "networkidle" });
    const btns = page.locator(".skills-grid [data-skill-btn]");
    const n = await btns.count();
    let ok = n > 0;
    const notes = [];
    for (const index of [0, Math.floor(n / 2), n - 1]) {
      const btn = btns.nth(index);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await page.waitForTimeout(450);
      const s = await page.evaluate(() => {
        const sheet = document.querySelector("[data-sheet]");
        const card = sheet.querySelector("[data-sheet-card]").getBoundingClientRect();
        return { inBody: sheet.parentElement === document.body, open: !sheet.hidden, bottom: Math.round(card.bottom), top: Math.round(card.top), width: Math.round(card.width), vw: innerWidth, vh: innerHeight, locked: document.documentElement.classList.contains("sheet-open"), focusIn: sheet.contains(document.activeElement) };
      });
      const good = s.inBody && s.open && s.locked && s.focusIn && s.bottom <= s.vh + 1 && s.top >= s.vh * 0.25 && s.width >= s.vw - 2;
      if (!good) {
        ok = false;
        notes.push(JSON.stringify(s));
      }
      if (index === n - 1) await page.screenshot({ path: `${shots}/sheet-${name.replace(" ", "")}-${path.replace(/\//g, "_")}.png` });
      await page.keyboard.press("Escape");
      await page.waitForTimeout(400);
      const closed = await page.evaluate(() => ({ hidden: document.querySelector("[data-sheet]").hidden, unlocked: !document.documentElement.classList.contains("sheet-open"), back: document.activeElement?.hasAttribute("data-skill-btn") }));
      if (!closed.hidden || !closed.unlocked || !closed.back) {
        ok = false;
        notes.push("close " + JSON.stringify(closed));
      }
    }
    check(`skills sheet ${name} ${path}: full width at the bottom, scroll lock, Esc closes, focus returns`, ok, notes.join(" "));
    await ctx.close();
  }
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/about/`, { waitUntil: "networkidle" });
  const skill = page.locator("[data-skills] [data-skill]").first();
  await skill.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  await skill.hover();
  await page.waitForTimeout(400);
  const tip = await page.evaluate(() => { const t = document.querySelector("[data-tip]"); return { shown: !t.hidden, text: t.textContent.trim() }; });
  check("skills: desktop tooltip shows on hover", tip.shown && tip.text.length > 2, JSON.stringify(tip));
  check("skills: no 'No linked project yet' text anywhere", !/No linked project yet|Aucun projet lié/.test(await page.content()));
  await page.screenshot({ path: `${shots}/skills-tooltip-1440.png` });
  const filters = page.locator("[data-skill-filter]");
  await filters.nth(1).click();
  await page.waitForTimeout(500);
  check("skills: a filter chip becomes pressed", (await filters.nth(1).getAttribute("aria-pressed")) === "true");
  await ctx.close();
}

// ---------- About, contact form, footer, 404
for (const lang of ["en", "fr"]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  let posted = false;
  await page.route("https://formsubmit.co/**", (route) => {
    posted = true;
    return route.fulfill({ status: 200, contentType: "application/json", body: '{"success":"true"}' });
  });
  await page.goto(`${base}/${lang}/contact/`, { waitUntil: "networkidle" });
  check(`${lang} contact: reply time line`, (await page.content()).includes(lang === "en" ? "I usually reply within 24h" : "Je réponds en général sous 24 h"));
  await page.click("[data-form-toggle]");
  await page.waitForTimeout(500);
  await page.click("[data-submit]");
  await page.waitForTimeout(300);
  const invalid = await page.evaluate(() => ({ n: document.querySelectorAll("[aria-invalid='true']").length, focus: document.activeElement?.id }));
  check(`${lang} contact: empty send marks 4 fields and focuses the first`, invalid.n === 4 && invalid.focus === "f-name", JSON.stringify(invalid));
  await page.fill("#f-name", "Test");
  await page.fill("#f-email", "test@example.com");
  await page.fill("#f-subject", "Hello");
  await page.fill("#f-message", "Just a test message from the suite.");
  await page.click("[data-submit]");
  await page.waitForTimeout(1200);
  check(`${lang} contact: valid form is sent (mocked, nothing really sent)`, posted && (await page.locator("[data-sent]").isVisible()));
  const foot = await page.evaluate(() => ({ clock: /\d{2}:\d{2}/.test(document.querySelector("[data-clock]")?.textContent ?? ""), links: [...document.querySelectorAll("footer a")].map((a) => a.getAttribute("href")) }));
  check(`${lang} footer: clock, GitHub, mail, WhatsApp, CV`, foot.clock && foot.links.some((h) => h.includes("github.com")) && foot.links.some((h) => h.startsWith("mailto:")) && foot.links.some((h) => h.includes("wa.me")) && foot.links.some((h) => h.startsWith("/resume/") && h.endsWith(".pdf")), JSON.stringify(foot.links));
  await page.goto(`${base}/${lang}/about/`, { waitUntil: "networkidle" });
  check(`${lang} about: education line (GCE Advanced Level 2023, GBHS Bobongo)`, /GCE Advanced Level 2023/.test(await page.content()) && /Bobongo/.test(await page.content()));
  await ctx.close();
}
{
  const page = await b.newPage();
  const res = await page.goto(`${base}/no-such-page/`, { waitUntil: "networkidle" });
  check("404: unknown URL gives status 404 and the 404 page", res.status() === 404 && (await page.locator("[data-notfound]").count()) === 1);
  await page.close();
}

// ---------- Command palette and egg
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Control+k");
  await page.waitForTimeout(300);
  const open = await page.evaluate(() => document.activeElement?.hasAttribute("data-palette-input"));
  check("palette: Ctrl+K opens it with focus in the input", open);
  await page.keyboard.type("proj");
  await page.waitForTimeout(200);
  const rows = await page.locator("[data-palette-list] li").count();
  check("palette: typing filters the list", rows > 0 && rows < 30, String(rows));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  await page.keyboard.press("Control+k");
  await page.waitForTimeout(200);
  await page.keyboard.type("sudo hire forlan");
  ctx.on("page", (p) => p.close().catch(() => {}));
  await page.keyboard.press("Enter");
  await page.waitForTimeout(1200);
  check("palette: 'sudo hire forlan' runs the egg", await page.locator("[data-egg]").isVisible());
  await ctx.close();
}

// ---------- Keyboard: skip link, focus ring, theme toggle
for (const lang of ["en", "fr"]) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/${lang}/projects/`, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const skip = await page.evaluate(() => ({ text: document.activeElement?.textContent.trim(), visible: document.activeElement?.getBoundingClientRect().height > 0 }));
  check(`${lang} keyboard: first Tab lands on a visible skip link`, skip.visible && /skip|contenu/i.test(skip.text), JSON.stringify(skip));
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  await page.keyboard.press("Tab");
  const inMain = await page.evaluate(() => !!document.activeElement?.closest("main"));
  check(`${lang} keyboard: skip link moves focus into the main content`, inMain);
  let ring = true;
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press("Tab");
    // A project title link draws its ring around the whole card (the link covers the card).
    const r = await page.evaluate(() => { const ringed = (el) => { const cs = getComputedStyle(el); return cs.outlineStyle !== "none" || cs.boxShadow !== "none"; }; const a = document.activeElement; const tile = a.closest(".tile-title") && a.closest(".tile"); return ringed(a) || (!!tile && ringed(tile)); });
    if (!r) ring = false;
  }
  check(`${lang} keyboard: every focused item shows a focus ring`, ring);
  await page.focus("[data-theme-toggle]");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  check(`${lang} keyboard: theme toggle works (light → dark)`, await page.evaluate(() => document.documentElement.classList.contains("dark")));
  await ctx.close();
}
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${base}/en/`, { waitUntil: "networkidle" });
  check("theme: light by default", await page.evaluate(() => !document.documentElement.classList.contains("dark")));
  await ctx.close();
}

await b.close();
console.log(out.join("\n"));
console.log(`\n${out.filter((l) => l.startsWith("PASS")).length} passed, ${out.filter((l) => l.startsWith("FAIL")).length} failed`);
