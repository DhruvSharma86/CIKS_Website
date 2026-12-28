import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
});
const errors = [];
try {
  const page = await browser.newPage({
    reducedMotion: "reduce",
    hasTouch: true,
  });
  page.setDefaultTimeout(5000);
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
  assert.equal(await page.locator("#founders li").count(), 12);
  assert.equal(
    await page
      .locator("#heritage, .landmarks, .corner, a[href='#heritage']")
      .count(),
    0,
  );
  assert.equal(await page.locator("#domains li").count(), 11);
  assert.equal(await page.locator(".folio").count(), 2);
  assert.equal(await page.locator(".inscription").count(), 0);
  if (await page.locator(".scene .people").count()) {
    // CSS backgrounds are absent from document.images.
    await page.evaluate(async () => {
      for (const selector of [
        ".people",
        ".masonry",
        ".hall-view",
        ".colonnade",
        ".study",
        "#contact .arcade",
      ]) {
        const image = new Image();
        const url = getComputedStyle(
          document.querySelector(selector),
          selector === ".hall-view" ? "::before" : null,
        ).backgroundImage;
        image.src = url.match(/url\("([^"]+)"\)/)[1];
        await image.decode();
      }
    });
  }
  assert.match(await page.innerText("#staff"), /awaiting confirmation/);
  assert.match(await page.innerText("#leadership"), /Name pending/);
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
      columns: getComputedStyle(
        document.querySelector(".profiles"),
      ).gridTemplateColumns.split(" ").length,
      cta: document.querySelector(".actions").getBoundingClientRect().bottom,
      clipped: [...document.querySelectorAll("h1,h2,h3,.brand")]
        .filter((h) => h.scrollWidth > h.clientWidth + 1)
        .map((h) => h.innerText),
    }));
    console.log(width, metrics);
    assert.equal(metrics.overflow, 0);
    assert.equal(
      metrics.columns,
      width < 350 ? 1 : width <= 960 ? 2 : width <= 1100 ? 3 : 4,
    );
    assert(metrics.cta <= height);
    assert.deepEqual(metrics.clipped, []);
    if (await menu.isVisible()) {
      await menu.tap();
      assert.equal(await menu.getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await menu.focus();
      await page.keyboard.press("Enter");
      await page.locator('nav a[href="#founders"]').tap();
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
  assert.equal(await page.locator("#founders .portrait").count(), 12);
  assert.equal(
    await page
      .locator(".passage")
      .evaluate((el) => el.offsetHeight - el.firstElementChild.offsetHeight),
    0,
  );
  for (let n = 0; n < 2; n++) {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.waitForFunction(
      () => document.querySelector(".canopy").getAnimations().length === 1,
    );
    if (n === 0) {
      await page.waitForFunction(
        () =>
          document.querySelector(".bird").getBoundingClientRect().x >
          document.querySelector(".scene").getBoundingClientRect().right,
        {},
        { timeout: 8000 },
      );
      await page.waitForFunction(
        () =>
          [...document.querySelectorAll(".drift,.leaf")].every(
            (el) => el.getAnimations()[0]?.playState === "finished",
          ),
        null,
        { timeout: 8000 },
      );
      const positions = () =>
        page.locator(".leaf").evaluateAll((nodes) =>
          nodes.map((node) => {
            const box = node.getBoundingClientRect(),
              scene = node.closest(".scene").getBoundingClientRect();
            return (box.top - scene.top) / scene.height;
          }),
        );
      const landed = await positions();
      assert.equal(landed.length, 4);
      assert(landed.every((y) => y > 0.74 && y < 0.87));
      await page.waitForTimeout(350);
      assert.deepEqual(await positions(), landed);
    }
    for (const fraction of [
      0, 0.35, 0.5, 0.65, 1.05, 1.15, 1.35, 1.51, 1.68, 1.51, 1.35, 1.15, 1.05,
      0.65, 0.5, 0.35, 0,
    ]) {
      await page.locator(".passage").evaluate((el, f) => {
        const facade = el.firstElementChild;
        scrollTo({
          top:
            el.getBoundingClientRect().top +
            scrollY -
            parseInt(getComputedStyle(facade).top) +
            (f / 1.68) * (el.offsetHeight - facade.offsetHeight),
          behavior: "instant",
        });
      }, fraction);
      await page.waitForFunction((f) => {
        const wall = document.querySelector(".hall-view");
        if (f >= 1.05) {
          const book = document.querySelector(".book-stage");
          const page = document.querySelector(".turning-page");
          const angle = new DOMMatrix(getComputedStyle(page).transform).m11;
          if (
            f <= 1.15 &&
            (wall.style.transform !== "none" || Number(book.style.opacity) > 0)
          )
            return false;
          if (f >= 1.35 && Number(book.style.opacity) < 0.999) return false;
          if (f === 1.35 && angle < 0.999) return false;
          if (f === 1.51 && Math.abs(angle) > 0.06) return false;
          if (f === 1.68 && angle > -0.999) return false;
        }
        if (
          document.querySelector(".exhibit").style.transform ||
          document.querySelector(".chamber").style.transform
        )
          return false;
        if (
          f === 0.65 &&
          !(new DOMMatrix(getComputedStyle(wall).transform).m11 < 1)
        )
          return false;
        const portal = document.querySelector(".exterior");
        const stage = document.querySelector(".facade");
        return (
          Math.abs(
            stage.getBoundingClientRect().top -
              parseFloat(getComputedStyle(stage).top),
          ) < 2 &&
          (f >= 0.85 ? portal.hidden : !portal.hidden) &&
          (f !== 0 || portal.getBoundingClientRect().width <= innerWidth + 3)
        );
      }, fraction);
      await page.waitForFunction(
        (f) =>
          [...document.querySelectorAll(".door")].every((el, i) => {
            if (f >= 0.85)
              return el.style.transform.includes(
                i ? "rotateY(-91deg)" : "rotateY(91deg)",
              );
            const m = new DOMMatrix(getComputedStyle(el).transform);
            return (
              Math.abs(
                m.m13 -
                  (i ? 1 : -1) *
                    Math.sin(
                      (Math.min(1, Math.max(0, (f - 0.35) / 0.3)) *
                        91 *
                        Math.PI) /
                        180,
                    ),
              ) < 0.035
            );
          }),
        fraction,
      );
    }
    await page.evaluate(() => scrollTo({ top: 400, behavior: "instant" }));
    await page.waitForFunction(() =>
      document
        .querySelector(".architecture")
        .style.transform.includes("translate"),
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(
      () => !document.querySelector(".architecture").style.transform,
    );
    await page.waitForFunction(
      () => !document.querySelector(".door").style.transform,
    );
    assert(
      await page
        .locator(".hall-view")
        .evaluate((el) => !el.style.transform && !el.style.opacity),
    );
    await page.evaluate(() => scrollTo(0, 0));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const deep = new URL(page.url());
  deep.hash = "founders";
  await page.goto("about:blank");
  await page.goto(deep.href, { waitUntil: "networkidle" });
  const offset = await page
    .locator("#founders")
    .evaluate((el) => el.getBoundingClientRect().top);
  assert(Math.abs(offset - 72) < 2, "Cold-load founders offset " + offset);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  deep.hash = "vision";
  await page.goto("about:blank");
  await page.goto(deep.href, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector(".exterior").hidden);
  assert(
    await page
      .locator(".exhibit")
      .evaluate(
        (el) =>
          el.getBoundingClientRect().top >= 70 &&
          el.getBoundingClientRect().bottom <= innerHeight,
      ),
  );
  await page.waitForFunction(
    () =>
      document.querySelector(".chamber").getBoundingClientRect().width >=
      innerWidth - 1,
  );
  assert.equal(
    await page.locator(".hall-view").evaluate((el) => el.style.transform),
    "none",
  );
  for (const [width, height] of [
    [568, 320],
    [320, 640],
    [768, 1024],
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(350);
    await page
      .locator("#vision")
      .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await page.waitForFunction(() => {
      const wall = document.querySelector(".hall-view");
      const exhibit = document
        .querySelector(".exhibit")
        .getBoundingClientRect();
      return (
        wall.style.transform === "none" &&
        !wall.style.opacity &&
        exhibit.top >=
          document.querySelector("header").getBoundingClientRect().bottom - 1 &&
        exhibit.bottom <= innerHeight + 1 &&
        exhibit.left >= 0 &&
        exhibit.right <= innerWidth
      );
    });
  }
  for (const id of ["domains", "leadership", "astra", "founders", "contact"]) {
    await page
      .locator("#" + id)
      .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
    await page.waitForFunction(
      () => document.documentElement.scrollWidth <= innerWidth,
    );
    assert(
      await page
        .locator("#" + id)
        .evaluate((el) => el.getBoundingClientRect().top >= 71),
    );
  }
  assert.deepEqual(errors, []);
  console.log("Passed Chromium", browser.version());
} finally {
  await browser.close();
}
