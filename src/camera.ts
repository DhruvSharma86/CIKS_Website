import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { library } from "./data/animation";
import type { createScene } from "./library/scene";

export function walkthrough() {
  const root = document.querySelector<HTMLElement>(".passage")!;
  const get = (s: string) => root.querySelector<HTMLElement>(s)!;
  const stage = get(".facade"),
    door = get(".exterior");
  const canvas = root.querySelector("canvas")!;
  let world: Awaited<ReturnType<typeof createScene>> | undefined;
  let alive = true,
    visible = false;
  if (!canvas.getContext("webgl2", { alpha: false, antialias: false })) return;
  const index = get(".index-actions"),
    controls = get(".book-actions"),
    back = get("[data-back]");
  const dialog = root.querySelector("dialog")!;
  const clock = { time: 0, chapter: 0 };
  let selected = 0,
    chapterFrame = 0;
  const events = new AbortController(),
    options = { signal: events.signal };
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
      if (button.hasAttribute("data-reader")) {
        const source =
          clock.time < library.turn[0]
            ? get("#vision")
            : clock.chapter
              ? get("#domains li:nth-child(" + (selected + 1) + ")")
              : get("#domains");
        dialog.querySelector("div")!.innerHTML = source.innerHTML;
        dialog.showModal();
        dialog.scrollTop = 0;
      }
    },
    options,
  );
  document.addEventListener(
    "click",
    (e) => {
      if (
        (e.target as HTMLElement).closest('a[href="#domains"]') &&
        clock.chapter
      )
        chapter(0);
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
  root.classList.add("guided");
  root.style.setProperty("--intro", String(library.vision / library.end));
  root.style.setProperty("--index", String(library.domains / library.end));
  function paint() {
    const t = clock.time;
    const step = gsap.utils.clamp(
      0,
      1,
      (t - library.enter[0]) / (library.enter[1] - library.enter[0]),
    );
    const scale = 1 / (1 - 0.91 * step * step * (3 - 2 * step));
    door.hidden = !!world && scale > 9;
    if (!door.hidden)
      door.style.transform = "scale(" + (world ? scale : 1) + ")";
    const intro = t >= library.open[1] && t <= library.turn[0];
    const margin = Math.min(t - library.turn[1], library.close[0] - t);
    if (margin <= 0 && (chapterFrame || clock.chapter)) {
      cancelAnimationFrame(chapterFrame);
      chapterFrame = 0;
      clock.chapter = 0;
    }
    const fold = gsap.utils.clamp(0, 1, margin / 0.095);
    controls.hidden = !world || (!intro && margin < 0.095);
    index.hidden = controls.hidden || intro || clock.chapter > 0;
    back.hidden = clock.chapter === 0;
    get('.book-actions a[href="#domains"]').hidden = !intro;
    get('.book-actions a[href="#vision"]').hidden = intro || !back.hidden;
    if (visible)
      world?.draw(t, clock.chapter * fold * fold * (3 - 2 * fold), selected);
  }
  function resize() {
    root.style.setProperty(
      "--distance",
      (innerWidth <= 800 ? library.mobileTravel : library.travel) + "svh",
    );
    stage.style.setProperty(
      "--unit",
      Math.min(stage.clientHeight / 1.05, stage.clientWidth / 1.29) + "px",
    );
    world?.resize(stage.clientWidth, stage.clientHeight);
    paint();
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
  function cleanup() {
    alive = false;
    events.abort();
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
    if (["#vision", "#domains"].includes(location.hash))
      get(location.hash).scrollIntoView({ behavior: "instant" });
  }
  canvas.addEventListener("webglcontextlost", fallback, options);
  void import("./library/scene")
    .then(async ({ createScene }) => {
      if (!alive) return;
      const created = await createScene(canvas);
      if (!alive) {
        created.dispose();
        return;
      }
      world = created;
      resize();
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
