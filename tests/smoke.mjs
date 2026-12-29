import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
  executablePath:
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
const errors = [];
try {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    deviceScaleFactor: 0.75,
    hasTouch: true,
  });
  page.setDefaultTimeout(60000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text() + m.location().url);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  await page.goto(process.argv[2] || "http://localhost:4173/", {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("#founders li").count(), 8);
  assert.equal(
    await page
      .locator("#heritage, .landmarks, .corner, a[href='#heritage']")
      .count(),
    0,
  );
  assert.equal(await page.locator("#domains li").count(), 11);
  assert.equal(await page.locator(".portrait-frame-3x4").count(), 13);
  assert.equal(await page.locator(".chess-profile-slot").count(), 5);
  assert.equal(
    await page.locator("#staff,#faculty,#astra,.guided,.folio").count(),
    0,
  );
  assert.equal(await page.locator('nav a[href="#founders"]').count(), 2);
  assert.match(await page.innerText("#vision"), /Draft for review/i);
  assert(
    await page.evaluate(
      () =>
        [...document.images].every((i) => i.naturalWidth > 0) &&
        [...document.links].every((a) =>
          document.getElementById(a.hash.slice(1)),
        ),
    ),
  );
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  await page.keyboard.press("Enter");
  await page.evaluate(() => scrollTo(0, 0));
  const menu = page.locator("header button");
  for (const [width, height] of [
    [320, 640],
    [360, 800],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      cta: document.querySelector(".actions").getBoundingClientRect().bottom,
      clipped: [...document.querySelectorAll("h1,h2,h3,.brand")]
        .filter((h) => h.scrollWidth > h.clientWidth + 1)
        .map((h) => h.innerText),
    }));
    console.log(width, metrics);
    assert.equal(metrics.overflow, 0);
    assert(metrics.cta <= height);
    assert.deepEqual(metrics.clipped, []);
    if (await menu.isVisible()) {
      await menu.tap();
      assert.equal(await menu.getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await menu.focus();
      await page.keyboard.press("Enter");
      await page.locator('nav a[href="#founders"]').last().tap();
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      assert.equal(new URL(page.url()).hash, "#founders");
      await page.locator("footer a").click();
      await page.evaluate(() => scrollTo(0, 0));
    }
    if (width === 390 || width === 1440) {
      await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
      const issues = await page.evaluate(async () =>
        (
          await window.axe.run({
            runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
          })
        ).violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
      );
      if (issues.length) errors.push(issues);
    }
  }
  for (const a of await page.locator("nav a,.actions a,footer a").all()) {
    const hash = await a.getAttribute("href");
    await a.click();
    await page.waitForURL((url) => url.hash === hash);
    const top = await page
      .locator(hash)
      .evaluate((e) => e.getBoundingClientRect().top);
    assert(hash === "#top" ? top === 0 : top >= 85, hash + " " + top);
  }
  assert(await page.evaluate(() => document.getAnimations().length === 0));
  assert.equal(await page.locator(".hero button").count(), 0);
  const base = new URL(page.url());
  base.hash = "vision";
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("about:blank");
  await page.goto(base.href, { waitUntil: "networkidle" });
  await page.waitForSelector(".passage[data-ready=true]");
  const modal = page.locator(".facade > dialog");
  const vision = page.locator('button[data-statement="vision"]');
  const mission = page.locator('button[data-statement="mission"]');
  await modal.waitFor({ state: "visible" });
  assert.equal(await modal.locator("h2").innerText(), "Vision");
  assert.equal(
    await modal.locator("p").innerText(),
    await page.innerText('[data-copy="vision"] p'),
  );
  const saved = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 700);
  await page.keyboard.press("Escape");
  await modal.waitFor({ state: "hidden" });
  assert.equal(await page.evaluate(() => scrollY), saved);
  assert(await vision.evaluate((el) => el === document.activeElement));
  await page.keyboard.press("Tab");
  assert(await mission.evaluate((el) => el === document.activeElement));
  await page.keyboard.press("Enter");
  await modal.waitFor({ state: "visible" });
  assert.equal(
    await modal.locator("p").innerText(),
    await page.innerText('[data-copy="mission"] p'),
  );
  await modal.locator("button").click();
  await page.locator('nav a[href="#vision"]').click();
  await modal.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await page.locator('nav a[href="#domains"]').click();
  const row = page.locator("[data-domain]");
  await row.first().waitFor({ state: "visible" });
  assert.equal(await row.count(), 11);
  await page
    .locator('nav a[href="#domains"][aria-current="location"]')
    .waitFor();
  const activeLink = page.locator('nav a[aria-current="location"]');
  assert.equal(await activeLink.getAttribute("href"), "#domains");
  assert.equal(
    await page.locator(".book-actions [data-reader]").innerText(),
    "",
  );
  assert.equal(
    await row.first().evaluate((el) => getComputedStyle(el).cursor),
    "pointer",
  );
  // A breakpoint refresh must keep the open spread without another anchor seek.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);
  await row.last().waitFor({ state: "visible" });
  await row.last().focus();
  await page.keyboard.press("Enter");
  await page.locator("[data-back]").waitFor({ state: "visible" });
  await page.setViewportSize({ width: 1240, height: 800 });
  await page.waitForTimeout(500);
  await page.locator("[data-back]").waitFor({ state: "visible" });
  await page.locator("[data-reader]").click();
  assert(
    (await page.innerText(".facade > dialog")).includes(
      await page.innerText("#domains li:last-child p"),
    ),
  );
  await page.keyboard.press("Escape");
  await page.keyboard.press("Escape");
  await row.last().waitFor({ state: "visible" });
  const seek = async (id) => {
    console.log("Direct navigation", id);
    await page
      .locator('nav a[href="#' + id + '"]')
      .last()
      .click();
    await page.waitForFunction((id) => {
      const link = document.querySelector('nav [aria-current="location"]');
      return (
        link?.hash === "#" + id &&
        Math.abs(
          document.getElementById(id).getBoundingClientRect().top -
            document.querySelector("header").offsetHeight,
        ) < 2
      );
    }, id);
  };
  await seek("about");
  await page.locator(".introduction").waitFor({ state: "visible" });
  await seek("leadership");
  await page.locator(".chess-world").waitFor({ state: "visible" });
  await seek("founders");
  const portraits = page.locator(".pawn-track button");
  assert.equal(await portraits.count(), 8);
  const profile = page.locator(".pawn-gallery-section dialog");
  for (let i = 0; i < 8; i++) {
    if (i === 0) await portraits.first().focus();
    else await page.keyboard.press("Tab");
    const portrait = portraits.nth(i);
    assert(await portrait.evaluate((el) => document.activeElement === el));
    await page.waitForFunction((i) => {
      const r = document
        .querySelectorAll(".pawn-track .mount")
        [i].getBoundingClientRect();
      return (
        r.left >= 0 &&
        r.right <= innerWidth &&
        r.bottom <= innerHeight &&
        r.top >= document.querySelector("header").offsetHeight
      );
    }, i);
    await page.keyboard.press("Enter");
    await profile.waitFor({ state: "visible" });
    assert.equal(
      await profile.locator("h2").innerText(),
      await portrait.innerText(),
    );
    await page.keyboard.press("Escape");
    await profile.waitFor({ state: "hidden" });
  }
  await seek("contact");
  await page.locator(".contact-room").waitFor({ state: "visible" });
  await seek("domains");
  await row.first().waitFor({ state: "visible" });
  for (const [width, height] of [
    [768, 1024],
    [390, 844],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(500);
    await page.evaluate(() =>
      document
        .querySelector("#domains")
        .scrollIntoView({ behavior: "instant" }),
    );
    await row.first().waitFor({ state: "visible" });
    assert(
      await row.evaluateAll((els) =>
        els.every((el) => {
          const r = el.getBoundingClientRect();
          return (
            r.top >= 70 &&
            r.bottom < innerHeight &&
            r.left >= 0 &&
            r.right <= innerWidth
          );
        }),
      ),
    );
    await row.first().click();
    await page.evaluate(() =>
      document
        .querySelector("#leadership")
        .scrollIntoView({ behavior: "instant" }),
    );
    await page.locator("[data-back]").waitFor({ state: "hidden" });
    await page.evaluate(() =>
      document.querySelector("#vision").scrollIntoView({ behavior: "instant" }),
    );
    await page.waitForFunction(
      () => !document.querySelector(".study-painting").inert,
    );
    const upper = await vision.boundingBox(),
      lower = await mission.boundingBox();
    assert(upper.y + upper.height < lower.y && Math.abs(upper.x - lower.x) < 1);
    assert(
      upper.x >= 0 &&
        lower.x + lower.width <= width &&
        lower.y + lower.height <= height,
    );
    await mission.tap();
    await modal.waitFor({ state: "visible" });
    assert.equal(await modal.locator("h2").innerText(), "Mission");
    await page.keyboard.press("Escape");
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForSelector(".guided", { state: "detached" });
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : get.call(this, type, ...args);
    };
  });
  await page.goto("about:blank");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(base.href, { waitUntil: "networkidle" });
  assert.equal(await page.locator(".guided").count(), 0);
  assert(await page.locator("#vision").isVisible());
  assert.deepEqual(errors, []);
  console.log("Passed Chromium", browser.version());
} finally {
  await browser.close();
}
