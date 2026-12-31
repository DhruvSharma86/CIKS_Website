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
  assert.equal(await page.locator("#astra li").count(), 12);
  assert.equal(
    await page
      .locator("#heritage, .landmarks, .corner, a[href='#heritage']")
      .count(),
    0,
  );
  assert.equal(await page.locator("#vision li").count(), 7);
  assert.equal(await page.locator(".portrait-frame-3x4").count(), 17);
  assert.equal(await page.locator(".chess-profile-slot").count(), 5);
  assert.equal(
    await page.locator("#staff,#faculty,#founders,.guided,.folio").count(),
    0,
  );
  assert.equal(await page.locator('nav a[href="#astra"]').count(), 1);
  assert.match(await page.innerText("#vision"), /Vishwa Guru/);
  assert.equal(await page.locator(".album-stack").count(), 0);
  await page.locator(".event-entries img, .coffer img").evaluateAll((images) =>
    Promise.all(
      images.map((image) => {
        image.loading = "eager";
        return image.decode();
      }),
    ),
  );
  assert(
    await page.evaluate(
      () =>
        [...document.images].every((i) => i.naturalWidth > 0) &&
        [...document.querySelectorAll('a[href^="#"]')].every((a) =>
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
    [393, 852],
    [402, 874],
    [412, 915],
    [430, 932],
    [768, 1024],
    [1024, 768],
    [1440, 900],
    [375, 812],
    [414, 896],
    [820, 1180],
    [1280, 720],
    [1366, 768],
    [2560, 1440],
    [3440, 1440],
    [3840, 2160],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    const marks = await page.locator(".brand img").evaluateAll((images) =>
      images.map((img) => ({
        alt: img.alt,
        left: img.getBoundingClientRect().left,
        right: img.getBoundingClientRect().right,
        error: Math.abs(
          (img.width * img.naturalHeight) / img.naturalWidth - img.height,
        ),
      })),
    );
    assert.deepEqual(
      marks.map((mark) => mark.alt),
      ["Parul University", "CIKS"],
    );
    assert(marks[0].right < marks[1].left && marks[1].right <= width);
    assert(marks.every((mark) => mark.error < 1));
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - innerWidth,
      cta: document.querySelector(".actions").getBoundingClientRect().bottom,
      clipped: [...document.querySelectorAll("h1,h2,h3,.brand")]
        .filter((h) => h.scrollWidth > h.clientWidth + 1)
        .map((h) => h.innerText),
    }));
    console.log(width, metrics);
    assert.equal(metrics.overflow, 0);
    assert(
      await page.evaluate(() => {
        const sections = ["#about", "#vision", "#syllabus", "#leadership"].map(
          (s) => document.querySelector(s).getBoundingClientRect(),
        );
        return sections.every(
          (r, i) => !i || r.top >= sections[i - 1].bottom - 1,
        );
      }),
      "Static reading sections must remain in normal flow",
    );
    if (width <= 768) {
      assert.equal(await page.locator(".event-entries").count(), 0);
      assert(
        await page
          .locator(".carpet")
          .evaluate(
            (rug) =>
              Math.abs(
                rug.offsetWidth - rug.closest(".event-stage").clientWidth,
              ) <= 1,
          ),
      );
    }
    assert(metrics.cta <= height);
    assert.deepEqual(metrics.clipped, []);
    if (await menu.isVisible()) {
      await menu.tap();
      assert.equal(await menu.getAttribute("aria-expanded"), "true");
      await page.keyboard.press("Escape");
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      await menu.focus();
      await page.keyboard.press("Enter");
      await page.locator('nav a[href="#astra"]').last().tap();
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
      assert.equal(new URL(page.url()).hash, "#astra");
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
  const guide = page.locator(".scroll-guide");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForFunction(() => !document.querySelector(".scroll-guide"));
  await page.evaluate(() =>
    scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    }),
  );
  await page.waitForFunction(
    () => document.querySelector(".scroll-guide")?.hash === "#top",
  );
  await guide.click();
  await page.waitForFunction(() => scrollY === 0);
  const base = new URL(page.url());
  base.hash = "vision";
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("about:blank");
  await page.goto(base.href, { waitUntil: "networkidle" });
  await page.waitForSelector(".passage[data-ready=true]");
  const modal = page.locator(".facade > dialog");
  const vision = page.locator('button[data-statement="vision"]');
  const objectives = page.locator('button[data-statement="objectives"]');
  await modal.waitFor({ state: "visible" });
  assert(await guide.isHidden());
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
  assert(await objectives.evaluate((el) => el === document.activeElement));
  await page.keyboard.press("Enter");
  await modal.waitFor({ state: "visible" });
  assert.equal(
    await modal.locator("ol").textContent(),
    await page.textContent('[data-copy="objectives"] ol'),
  );
  const paper = modal.locator(".reader-copy");
  assert(
    await paper.evaluate((sheet) => {
      sheet.scrollTop = sheet.scrollHeight;
      return (
        sheet.scrollWidth === sheet.clientWidth &&
        sheet.querySelector("li:last-child").getBoundingClientRect().bottom <=
          sheet.getBoundingClientRect().bottom + 1
      );
    }),
  );
  await modal.locator("button").click();
  await modal.waitFor({ state: "hidden" });
  await page.locator('nav a[href="#vision"]').click();
  await modal.waitFor({ state: "visible" });
  await page.mouse.click(2, 250);
  await modal.waitFor({ state: "hidden" });
  await page.locator('nav a[href="#syllabus"]').press("Enter");
  // The index becomes visible before the glide finishes. Wait for the anchor before
  // sending another pointerdown, which intentionally cancels navigation.
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector("#syllabus").getBoundingClientRect().top -
          document.querySelector("header").offsetHeight,
      ) < 2,
  );
  const reader = page.locator(".book-index");
  const links = reader.locator(".index-links button");
  await reader.waitFor({ state: "visible" });
  await page.waitForFunction(
    () =>
      document.activeElement === document.querySelector(".book-index button"),
  );
  const chapters = await reader.locator(".chapter-title").allTextContents();
  const actions = reader.locator(".chapter-actions button");
  const checkChapter = async (i) => {
    await reader.locator(".chapter-text p").waitFor();
    assert.equal(await reader.locator("h2").innerText(), chapters[i]);
    assert.equal(await actions.first().isDisabled(), i === 0);
    assert.equal(await actions.last().isDisabled(), i === chapters.length - 1);
    assert.equal(new URL(page.url()).hash, "#syllabus");
    await page.waitForSelector(".book-index[data-turn]", { state: "detached" });
  };
  const startY = await page.evaluate(() => scrollY);
  for (let i = 0; i < chapters.length; i++) {
    if (!i) await page.keyboard.press("Enter");
    else await links.nth(i).click();
    await checkChapter(i);
    if (!i && chapters.length > 1) {
      await actions.last().click();
      await checkChapter(1);
      await actions.first().click();
      await checkChapter(0);
    }
    await actions.nth(1).click();
    await links.first().waitFor();
    await page.waitForSelector(".book-index[data-turn]", { state: "detached" });
    assert.equal(await page.evaluate(() => scrollY), startY);
  }
  async function checkGlass() {
    assert(
      await page.locator("header").evaluate((header) => {
        const style = getComputedStyle(header);
        const stage = document.querySelector(".guided .facade");
        return (
          style.backdropFilter.includes("blur(") &&
          parseFloat(style.getPropertyValue("--density")) < 1 &&
          getComputedStyle(stage).top === "0px" &&
          stage.offsetHeight >= innerHeight - 1
        );
      }),
    );
  }
  await checkGlass();
  const seek = async (id) => {
    console.log("Direct navigation", id);
    await page
      .locator('nav a[href="#' + id + '"]')
      .last()
      .click();
    await page.waitForFunction((id) => {
      const link = document.querySelector('nav [aria-current="location"]');
      return (
        (link?.hash === "#" + id &&
          Math.abs(
            document.getElementById(id).getBoundingClientRect().top -
              document.querySelector("header").offsetHeight,
          ) <= 0.5) ||
        (id === "resources" &&
          link?.hash === "#contact" &&
          document.querySelector(".chest-trigger").getBoundingClientRect()
            .bottom <= innerHeight) ||
        (id === "contact" && link?.hash === "#contact")
      );
    }, id);
    await checkGlass();
  };
  await seek("about");
  await modal.waitFor({ state: "visible" });
  assert.equal(await modal.locator("h2").innerText(), "About CIKS");
  assert.equal(
    await modal.locator("p").textContent(),
    await page.textContent('[data-copy="about"] p'),
  );
  await page.keyboard.press("Escape");
  await modal.waitFor({ state: "hidden" });
  await seek("leadership");
  await page.locator(".chess-world").waitFor({ state: "visible" });
  assert.equal(await guide.count(), 0);
  const boardY = await page.evaluate(() => scrollY);
  const pieces = page.locator(".chess-marker");
  assert.equal(await pieces.count(), 5);
  for (const piece of await pieces.all()) {
    await piece.click();
    assert.equal(await piece.getAttribute("aria-pressed"), "true");
    assert(
      await piece.evaluate((button) => {
        const index = [...document.querySelectorAll(".chess-marker")].indexOf(
          button,
        );
        return [...document.querySelectorAll(".piece-lights g")].every(
          (light, i) => Number(light.style.opacity) === Number(i === index),
        );
      }),
    );
    const panel = page.locator(
      "#" + (await piece.getAttribute("aria-controls")),
    );
    assert(await panel.evaluate((el) => !el.inert && el.style.opacity === "1"));
    assert.equal(await page.evaluate(() => scrollY), boardY);
  }
  await page.keyboard.press("Escape");
  assert.equal(
    await page.locator('.chess-marker[aria-pressed="true"]').count(),
    0,
  );
  await seek("astra");
  assert.equal(await guide.getAttribute("href"), "#events");
  const heading = page.locator("#students-title");
  assert.equal(await heading.innerText(), "A.S.T.R.Ā");
  const titleBox = await heading.boundingBox();
  assert(titleBox.y >= 0);
  assert(
    titleBox.y + titleBox.height <
      (await page.locator(".student-track").boundingBox()).y,
  );
  assert.equal(await page.locator(".student-track .mount").count(), 12);
  assert.equal(
    await page
      .locator(".student-track :is(button, a, dialog, [tabindex])")
      .count(),
    0,
  );
  const strip = page.locator(".portrait-window");
  const buttons = page.locator(".member-controls button");
  const progress = page.locator(".member-controls output");
  const atMember = async (n) =>
    page.waitForFunction(
      (n) =>
        document.querySelector(".member-controls output").textContent ===
        n + " / 12",
      n,
    );
  await buttons.last().click();
  await atMember(1);
  await page.waitForFunction(
    () =>
      Math.abs(
        document.querySelector(".portrait-window").scrollLeft -
          parseFloat(
            document.querySelector(".students").style.getPropertyValue("--bay"),
          ),
      ) < 1,
  );
  const area = await strip.boundingBox();
  const x = area.x + area.width * 0.7,
    y = area.y + area.height * 0.45;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x - 400, y, { steps: 8 });
  await page.mouse.up();
  await page.waitForFunction(
    () =>
      parseInt(document.querySelector(".member-controls output").textContent) >=
      2,
  );
  while (await buttons.first().isEnabled()) {
    const before = await progress.textContent();
    await buttons.first().click();
    await page.waitForFunction(
      (text) =>
        document.querySelector(".member-controls output").textContent !== text,
      before,
    );
    await page.waitForTimeout(500);
  }
  assert.equal(await progress.textContent(), "Vision");
  const stop = async (t) =>
    page.evaluate(async (time) => {
      const root = document.querySelector(".passage"),
        stage = root.querySelector(".facade");
      scrollTo({
        top:
          scrollY +
          root.getBoundingClientRect().top -
          parseFloat(getComputedStyle(stage).top) +
          (time / Number(root.dataset.end)) *
            (root.offsetHeight - stage.offsetHeight),
        behavior: "instant",
      });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
    }, t);
  for (let i = 1; i <= 12; i++) {
    await strip.evaluate((el, i) => {
      el.scrollLeft = ((el.scrollWidth - el.clientWidth) * i) / 12;
    }, i);
    await page.waitForFunction((i) => {
      const r = document
        .querySelectorAll(".student-track li")
        [i - 1].getBoundingClientRect();
      return (
        Math.abs(r.left + r.width / 2 - innerWidth / 2) < innerWidth * 0.05
      );
    }, i);
    const portrait = await page
      .locator(".student-track .mount")
      .nth(i - 1)
      .boundingBox();
    assert(
      portrait.x > 0 && portrait.x + portrait.width < page.viewportSize().width,
    );
    assert(portrait.y + portrait.height <= page.viewportSize().height);
    assert.deepEqual(await heading.boundingBox(), titleBox);
  }
  // Vertical travel must reveal Events immediately and leave the rope alone.
  const lastMemberX = await strip.evaluate((el) => el.scrollLeft);
  await page.mouse.move(x, y);
  await page.mouse.wheel(0, 240);
  await page.waitForFunction(
    () =>
      document.querySelector("#events").getBoundingClientRect().top <
      innerHeight - 100,
  );
  assert.equal(await strip.evaluate((el) => el.scrollLeft), lastMemberX);
  await page.mouse.wheel(0, -240);
  await page.waitForFunction(
    () =>
      document.querySelector("#events").getBoundingClientRect().top >=
      innerHeight - 2,
  );
  assert.equal(await strip.evaluate((el) => el.scrollLeft), lastMemberX);
  // Reverse through the opening curtain directly to the closed book.
  await stop(4.23);
  await page.waitForFunction(() => {
    const gather = Number(
      document.querySelector(".drape").style.getPropertyValue("--gather"),
    );
    const intro = getComputedStyle(
      document.querySelector(".chess-intro-overlay"),
    );
    return (
      gather > 0.5 &&
      gather < 0.8 &&
      intro.visibility === "visible" &&
      intro.opacity === "1"
    );
  });
  await checkGlass();
  await stop(3.48);
  await page.waitForFunction(() => {
    const gather = Number(
      document.querySelector(".drape").style.getPropertyValue("--gather"),
    );
    return (
      gather > 0 &&
      gather < 0.2 &&
      !document.querySelector(".reading-room").inert
    );
  });
  for (const time of [1.05, 0.64]) {
    await stop(time);
    await page.waitForFunction(
      () => !document.querySelector(".reading-room").inert,
    );
    for (const frame of [
      vision,
      objectives,
      page.locator('button[data-statement="about"]'),
    ]) {
      await frame.click();
      await modal.waitFor({ state: "visible" });
      await page.keyboard.press("Escape");
      await modal.waitFor({ state: "hidden" });
    }
  }
  await page.mouse.move(0, 0);
  await seek("events");
  const entries = page.locator(".event-entries button");
  assert.equal(await entries.count(), 1);
  assert.equal(await entries.first().innerText(), "Organized Events");
  assert.equal(await page.locator(".queue").count(), 0);
  await entries.first().tap();
  await page.locator(".album-stack, #events p:not([role])").first().waitFor();
  assert.equal(await page.locator("#events dialog").count(), 0);
  const album = page.locator(".album-stack button").first();
  await page.waitForFunction(() => {
    const rug = document.querySelector(".carpet-weave");
    return rug.getAnimations().length === 0 && !rug.parentElement.inert;
  });
  const rail = page.locator(".event-rail");
  assert.equal(
    await page.locator(".event-controls button").count(),
    await rail.evaluate((el) => (el.scrollWidth > el.clientWidth + 1 ? 2 : 0)),
  );
  if (await album.count()) {
    await album.click();
    const gallery = page.locator("#events dialog").last();
    const last = gallery.locator("img").last();
    await last.scrollIntoViewIfNeeded();
    await last.evaluate((image) => image.decode());
    await gallery.locator("button").click();
    await page.waitForFunction(
      () => document.querySelectorAll("dialog[open]").length === 0,
    );
    await album.click();
    await gallery.waitFor();
    await page.mouse.click(4, 4);
    await gallery.waitFor({ state: "hidden" });
  }
  const cardBox = await entries.first().boundingBox();
  const rugBox = await page.locator(".carpet").boundingBox();
  assert(cardBox.x > 0 && Math.abs(cardBox.y - rugBox.y) < 1);
  assert(Math.abs(cardBox.height - rugBox.height) < 1);
  await entries.first().click();
  await page.waitForFunction(
    () =>
      document.querySelector(".carpet").inert &&
      document.querySelector(".event-entries").getAnimations().length === 0,
  );
  await seek("resources");
  const chest = page.locator(".chest-trigger");
  assert.equal(await page.locator(".contact-room #resources").count(), 1);
  const coffer = page.locator(".coffer");
  assert(await coffer.locator(".closed-art").isVisible());
  assert(await coffer.locator(".base").isHidden());
  assert(
    await coffer.evaluate(
      (box) => getComputedStyle(box, "::before").visibility === "hidden",
    ),
  );
  assert(
    await coffer.evaluate((box) => {
      const rect = (name) => box.querySelector(name).getBoundingClientRect();
      return (
        Math.abs(rect(".lid").bottom - rect(".front").top) < 1 &&
        Math.abs(rect(".front").bottom - rect(".base").top) < 1
      );
    }),
  );
  await chest.tap();
  await page.waitForFunction(() => {
    const rotation = (part) =>
      new DOMMatrix(
        getComputedStyle(document.querySelector(".coffer ." + part)).transform,
      ).m23;
    return rotation("lid") > 0.7 && rotation("front") < -0.85;
  });
  assert.equal(await page.locator("dialog[open]").count(), 0);
  assert(await guide.isVisible());
  assert(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).overflowY !== "hidden",
    ),
  );
  for (const item of await page.locator("#documents a").all()) {
    if ((await item.getAttribute("target")) === "_blank") {
      assert.match(await item.getAttribute("href"), /^https:\/\//);
    } else assert(await item.getAttribute("download"));
  }
  await coffer.evaluate(async (box) => {
    await Promise.all(
      box.getAnimations({ subtree: true }).map((a) => a.finished),
    );
  });
  const count = await page.locator("#documents a").count();
  if (count > 1) {
    assert(await coffer.locator(".closed-art").isHidden());
    const viewport = page.locator("#documents");
    await viewport.hover();
    const position = await coffer.boundingBox();
    for (const [delta, number] of [
      [100, 2],
      [-100, 1],
    ]) {
      await page.mouse.wheel(0, delta);
      await page.waitForFunction(
        (expected) =>
          document.querySelector("#resources output").textContent === expected,
        number + " / " + count,
      );
      assert.deepEqual(await coffer.boundingBox(), position);
    }
    const size = await coffer.evaluate((box) => [
      box.offsetWidth,
      box.offsetHeight,
    ]);
    for (let i = 1; i <= count; i++) {
      await page.getByRole("button", { name: "Next resource" }).click();
      assert.equal(
        await page
          .locator("#documents a:not([inert])")
          .getAttribute("data-rank"),
        "0",
      );
      assert.equal(
        await page.innerText("#resources output"),
        (i % count) + 1 + " / " + count,
      );
      assert.deepEqual(
        await coffer.evaluate((box) => [box.offsetWidth, box.offsetHeight]),
        size,
      );
    }
    assert(
      await coffer.evaluate((box) => {
        const card = box.querySelector("a");
        const extra = Array.from({ length: 10 }, () => card.cloneNode(true));
        const height = box.offsetHeight;
        card.parentNode.append(...extra);
        const stable = box.offsetHeight === height;
        extra.forEach((node) => node.remove());
        return stable;
      }),
    );
  }
  await page.locator("#contact .social a").first().focus();
  assert.equal(await chest.getAttribute("aria-expanded"), "true");
  await chest.focus();
  await page.keyboard.press("Enter");
  await page.locator("#documents").waitFor({ state: "hidden" });
  assert.equal(await chest.getAttribute("aria-expanded"), "false");
  await seek("contact");
  await page.locator(".contact-room").waitFor({ state: "visible" });
  await seek("syllabus");
  await reader.waitFor({ state: "visible" });
  for (const [width, height] of [
    [768, 1024],
    [320, 640],
    [390, 844],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(500);
    await page.evaluate(() =>
      document
        .querySelector("#syllabus")
        .scrollIntoView({ behavior: "instant" }),
    );
    await reader.waitFor({ state: "visible" });
    assert(
      await links.evaluateAll((nodes) =>
        nodes.every((a) => {
          const r = a.getBoundingClientRect();
          return (
            r.left >= 0 &&
            r.right <= innerWidth &&
            r.bottom <= innerHeight &&
            a.scrollWidth <= a.clientWidth + 1
          );
        }),
      ),
    );
    if (width === 390) {
      await links.first().tap();
      await checkChapter(0);
      await actions.nth(1).tap();
      await reader.waitFor({ state: "visible" });
    }
    await page.evaluate(() =>
      document.querySelector("#vision").scrollIntoView({ behavior: "instant" }),
    );
    await page.waitForFunction(() =>
      [...document.querySelectorAll(".wall-frame")].every((e) => {
        const r = e.getBoundingClientRect();
        return (
          e.tabIndex === 0 &&
          r.left >= 0 &&
          r.right <= innerWidth &&
          r.top >= document.querySelector("header").offsetHeight
        );
      }),
    );
    // Compare the three frames at the same camera position during reverse travel.
    const [upper, middle, lower] = await page
      .locator(".wall-frame")
      .evaluateAll((frames) =>
        frames.map((frame) => frame.getBoundingClientRect().toJSON()),
      );
    // The hovered or focused frame scales around its centre.
    assert(upper.bottom < middle.top && middle.bottom < lower.top);
    assert(Math.abs(upper.x + upper.width / 2 - lower.x - lower.width / 2) < 1);
    assert(
      upper.x >= 0 &&
        lower.x + lower.width <= width &&
        lower.y + lower.height <= height,
    );
    await page.locator('button[data-statement="about"]').tap();
    await modal.waitFor({ state: "visible" });
    assert.equal(await modal.locator("h2").innerText(), "About CIKS");
    await modal.locator("button").tap();
    await modal.waitFor({ state: "hidden" });
    await objectives.tap();
    await modal.waitFor({ state: "visible" });
    assert.equal(await modal.locator("h2").innerText(), "Objectives");
    await page.keyboard.press("Escape");
    await modal.waitFor({ state: "hidden" });
  }
  await vision.click();
  await modal.waitFor({ state: "visible" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForSelector(".guided", { state: "detached" });
  assert.equal(await modal.locator(".reader-copy").textContent(), "");
  assert(await page.locator("#syllabus button").first().isVisible());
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
