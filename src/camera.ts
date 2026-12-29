import { rooms } from "./route";
import { readingHeight } from "./library/layout";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { library } from "./data/animation";
import type { createScene } from "./library/scene";

export function walkthrough() {
  const root = document.querySelector<HTMLElement>(".passage")!;
  const get = (s: string) => root.querySelector<HTMLElement>(s)!;
  const stage = get(".facade"),
    door = get(".exterior");
  const canvas = root.querySelector<HTMLCanvasElement>(".library-view")!;
  let world: Awaited<ReturnType<typeof createScene>> | undefined;
  let alive = true,
    visible = false;
  if (!canvas.getContext("webgl2", { alpha: true, antialias: false })) return;
  const index = get(".index-actions"),
    controls = get(".book-actions"),
    back = get("[data-back]");
  const dialog = root.querySelector<HTMLDialogElement>(".facade > dialog")!;
  const painting = get(".study-painting");
  const clock = { time: 0, chapter: 0 };
  let selected = 0,
    chapterFrame = 0;
  const events = new AbortController(),
    options = { signal: events.signal };
  let pendingVision = location.hash === "#vision";
  // Keep the wall pose stable through touch momentum and resize. Native
  // dialog handles focus containment, Escape and returning to the opener.
  let wallTime: number | undefined;
  let resizeTime: number | undefined;
  dialog.addEventListener(
    "close",
    () => {
      if (wallTime === undefined || dialog.open) return;
      const time = wallTime;
      wallTime = undefined;
      if (Math.abs(time - clock.time) > 0.001) {
        const start =
          root.getBoundingClientRect().top +
          scrollY -
          parseFloat(getComputedStyle(stage).top);
        window.scrollTo({
          top:
            start +
            ((root.offsetHeight - stage.offsetHeight) * time) / library.end,
          behavior: "instant",
        });
      }
    },
    options,
  );
  function read(source: HTMLElement, label: string, statement?: string) {
    if (dialog.open) return;
    dialog.setAttribute("aria-label", label);
    if (statement) {
      dialog.dataset.statement = statement;
      wallTime = clock.time;
    } else delete dialog.dataset.statement;
    dialog
      .querySelector("div")!
      .replaceChildren(
        ...Array.from(source.children, (n) => n.cloneNode(true)),
      );
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function readStatement(frame: HTMLElement) {
    const id = frame.dataset.statement!;
    frame.focus({ preventScroll: true });
    read(
      get('[data-copy="' + id + '"]'),
      frame.querySelector("b")!.innerText,
      id,
    );
  }
  function chapter(target: 0 | 1) {
    cancelAnimationFrame(chapterFrame);
    if (target) {
      index.hidden = true;
      back.hidden = false;
      back.focus({ preventScroll: true });
    }
    // Use elapsed time so GSAP lag smoothing on a slow GPU cannot extend
    // an interrupted turn indefinitely. Scroll still owns the route.
    const from = clock.chapter;
    const start = performance.now();
    const ease = gsap.parseEase("sine.inOut");
    function tick(now: number) {
      const step = gsap.utils.clamp(
        0,
        1,
        (now - start) / (1000 * library.chapterSeconds),
      );
      clock.chapter = from + (target - from) * ease(step);
      if (step === 1) clock.chapter = target;
      paint();
      if (step < 1 && chapterFrame) chapterFrame = requestAnimationFrame(tick);
      else {
        chapterFrame = 0;
        if (
          !target &&
          !index.hidden &&
          document.activeElement === document.body
        )
          get('[data-domain="' + selected + '"]').focus({
            preventScroll: true,
          });
      }
    }
    chapterFrame = requestAnimationFrame(tick);
  }
  root.addEventListener(
    "click",
    (e) => {
      const button = (e.target as HTMLElement).closest("button");
      if (!button) return;
      if (button.dataset.domain !== undefined && !index.hidden) {
        selected = Number(button.dataset.domain);
        chapter(1);
      }
      if (button === back) chapter(0);
      if (button.dataset.statement) readStatement(button);
      if (button.hasAttribute("data-reader")) {
        const source = clock.chapter
          ? get("#domains li:nth-child(" + (selected + 1) + ")")
          : get("#domains");
        read(source, "Knowledge Book");
      }
    },
    options,
  );
  document.addEventListener(
    "click",
    (e) => {
      const link = (e.target as HTMLElement).closest("a");
      if (
        !link ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey ||
        e.defaultPrevented
      )
        return;
      pendingVision = link.hash === "#vision";
      if (pendingVision) requestAnimationFrame(paint);
      if (link.hash === "#domains" && clock.chapter) chapter(0);
    },
    options,
  );
  window.addEventListener(
    "hashchange",
    () => {
      if (dialog.open && location.hash !== "#vision") {
        wallTime = undefined;
        dialog.close();
      }
      pendingVision = location.hash === "#vision" && !dialog.open;
      if (location.hash === "#domains" && clock.chapter) chapter(0);
      paint();
    },
    options,
  );
  for (const event of ["wheel", "touchstart", "pointerdown"])
    window.addEventListener(
      event,
      () => {
        pendingVision = false;
      },
      options,
    );
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape" && !dialog.open && clock.chapter) chapter(0);
    },
    options,
  );
  // A distant shortcut seeks one frame directly. Leave ordinary wheel,
  // keyboard and touch travel under native scroll control.
  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (
        !link ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target || !root.contains(target)) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      target.scrollIntoView({ behavior: "instant" });
      ScrollTrigger.update();
      paint();
    },
    options,
  );
  root.classList.add("guided");
  const journey = rooms(root, events.signal);
  root.style.setProperty("--intro", String(library.vision / library.end));
  root.style.setProperty("--index", String(library.domains / library.end));
  function paint() {
    if (!alive) return;
    const t = wallTime ?? resizeTime ?? clock.time;
    journey.draw(t);
    const step = gsap.utils.clamp(
      0,
      1,
      (t - library.enter[0]) / (library.enter[1] - library.enter[0]),
    );
    const scale = 1 / (1 - 0.91 * step * step * (3 - 2 * step));
    door.hidden = !!world && scale > 9;
    if (!door.hidden)
      door.style.transform = "scale(" + (world ? scale : 1) + ")";
    painting.inert = !world || t < library.enter[1] || t > library.approach[0];
    const margin = Math.min(t - library.open[1], library.close[0] - t);
    if (margin <= 0 && (chapterFrame || clock.chapter)) {
      cancelAnimationFrame(chapterFrame);
      chapterFrame = 0;
      clock.chapter = 0;
    }
    const fold = gsap.utils.clamp(0, 1, margin / 0.095);
    controls.hidden = !world || margin < 0.095;
    index.hidden = controls.hidden || clock.chapter > 0;
    back.hidden = clock.chapter === 0;
    if (visible && world) {
      if (t <= library.toBoard[1])
        world.draw(t, clock.chapter * fold * fold * (3 - 2 * fold), selected);
      if (pendingVision && Math.abs(t - library.vision) < 0.015) {
        pendingVision = false;
        readStatement(get('[data-statement="vision"]'));
      }
    }
  }
  function resize() {
    if (!alive || !stage.clientWidth || !stage.clientHeight) return;
    root.style.setProperty(
      "--distance",
      (innerWidth <= 800 ? library.mobileTravel : library.travel) + "svh",
    );
    stage.style.setProperty(
      "--unit",
      stage.clientHeight /
        readingHeight(stage.clientWidth / stage.clientHeight) +
        "px",
    );
    journey.resize(stage.clientWidth, stage.clientHeight);
    world?.resize(stage.clientWidth, stage.clientHeight);
  }
  resize();
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) paint();
    },
    { rootMargin: "160px" },
  );
  observer.observe(root);
  const [start, end] = library.doors;
  const route = gsap.timeline({
    onUpdate: paint,
    scrollTrigger: {
      trigger: root,
      start: () => "top " + getComputedStyle(stage).top,
      end: () => "+=" + (root.offsetHeight - stage.offsetHeight),
      scrub: true,
      onRefreshInit: resize,
      // matchMedia temporarily rewinds scrub timelines during measurement.
      // Only paint the restored position, never the transient zero.
      onRefresh: paint,
    },
  });
  route.to(
    clock,
    { time: library.end, duration: library.end, ease: "none" },
    0,
  );
  for (const [selector, rotationY] of [
    [".left-door", 91],
    [".right-door", -91],
  ] as const)
    route.fromTo(
      get(selector),
      { rotationY: 0 },
      { rotationY, duration: end - start, ease: "sine.inOut" },
      start,
    );
  route.fromTo(
    door.querySelectorAll("i"),
    { opacity: 0 },
    { opacity: 0.45, duration: end - start },
    start,
  );
  // A new viewport changes both the start of the sticky stage and the
  // length of its scroll range. Preserve progress through that recalculation.
  window.addEventListener(
    "resize",
    () => {
      if (clock.time <= 0 || clock.time >= library.end) return;
      resizeTime = clock.time;
      const trigger = route.scrollTrigger!;
      trigger.refresh();
      const top =
        trigger.start +
        ((trigger.end - trigger.start) * resizeTime) / library.end;
      window.scrollTo({ top, behavior: "instant" });
      ScrollTrigger.update();
      resizeTime = undefined;
      paint();
    },
    options,
  );
  function cleanup() {
    alive = false;
    events.abort();
    journey.dispose();
    dialog.close();
    cancelAnimationFrame(chapterFrame);
    delete root.dataset.ready;
    observer.disconnect();
    world?.dispose();
    world = undefined;
    root.classList.remove("guided");
    door.hidden = false;
    door.style.removeProperty("transform");
  }
  function fallback() {
    if (!alive) return;
    route.scrollTrigger?.kill();
    cleanup();
    ScrollTrigger.refresh();
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }
  canvas.addEventListener("webglcontextlost", fallback, options);
  void import("./library/scene")
    .then(async ({ createScene }) => {
      if (!alive) return;
      const created = await createScene(canvas, painting);
      if (!alive) {
        created.dispose();
        return;
      }
      world = created;
      resize();
      paint();
      root.dataset.ready = "true";
    })
    .catch(fallback);
  return cleanup;
}
export function connectRooms() {
  const lintels = gsap.utils.toArray<HTMLElement>(".lintel");
  lintels.forEach((beam) => {
    const room = beam.nextElementSibling!;
    const backdrop = room.querySelector(".arcade,.screen");
    const timeline = gsap.timeline({
      defaults: { ease: "sine.inOut", duration: 1 },
      scrollTrigger: {
        trigger: beam,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
    timeline.fromTo(beam, { scaleY: 1 }, { scaleY: 1.55, scaleX: 1.06 }, 0);
    if (backdrop) {
      timeline.fromTo(backdrop, { scale: 1.12 }, { scale: 1 }, 0);
    }
  });
}
