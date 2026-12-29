import { rooms } from "./route";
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
  const controls = get(".book-actions");
  const dialog = root.querySelector<HTMLDialogElement>(".facade > dialog")!;
  const sheet = dialog.querySelector<HTMLElement>(".reader-sheet")!;
  const copy = dialog.querySelector<HTMLElement>(".reader-copy")!;
  const topRoller = dialog.querySelector<HTMLElement>(".scroll-roller-top")!;
  const bottomRoller = dialog.querySelector<HTMLElement>(
    ".scroll-roller-bottom",
  )!;
  const painting = get(".study-painting");
  const clock = { time: 0 };
  const events = new AbortController(),
    options = { signal: events.signal };
  let pendingVision = location.hash === "#vision";
  // Keep the wall pose stable through touch momentum and resize. Native
  // dialog handles focus containment, Escape and returning to the opener.
  let wall: { time: number; y: number; height: number } | undefined;
  let resizeTime: number | undefined;
  const scrollState = { p: 0 };
  let scrollTween: gsap.core.Tween | undefined;
  let closing = false;
  const SCROLL_DURATION = 0.72; // 720ms (within 600–800ms target)

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyScrollFrame(p: number) {
    if (!dialog.dataset.statement) return;
    const sheetH = sheet.offsetHeight || window.innerHeight * 0.92;
    const rodH = topRoller.offsetHeight || 28;
    // Maximum travel from open position to flush meeting at vertical centre
    const maxTravel = Math.max(0, sheetH / 2 - rodH / 2);
    const closedOffset = (1 - p) * maxTravel;
    sheet.style.clipPath = `inset(${closedOffset.toFixed(2)}px 0)`;
    topRoller.style.transform = `translate3d(0, ${closedOffset.toFixed(2)}px, 0)`;
    bottomRoller.style.transform = `translate3d(0, ${(-closedOffset).toFixed(2)}px, 0)`;
    // Realistic opposite rolling wood-grain movement
    const grainShift = p * 60;
    topRoller.style.backgroundPositionY = `0, 0, 0, ${grainShift.toFixed(1)}%`;
    bottomRoller.style.backgroundPositionY = `0, 0, 0, ${(-grainShift).toFixed(1)}%`;
  }

  function clearScrollStyles() {
    sheet.style.removeProperty("clip-path");
    topRoller.style.removeProperty("transform");
    topRoller.style.removeProperty("background-position-y");
    bottomRoller.style.removeProperty("transform");
    bottomRoller.style.removeProperty("background-position-y");
  }

  function closeScroll(event?: Event) {
    if (!dialog.open || !dialog.dataset.statement) return;
    event?.preventDefault();
    if (closing) return;
    scrollTween?.kill();
    if (prefersReducedMotion() || scrollState.p <= 0.001) {
      scrollState.p = 0;
      dialog.close();
      return;
    }
    closing = true;
    const duration = Math.max(0.18, SCROLL_DURATION * scrollState.p);
    scrollTween = gsap.to(scrollState, {
      p: 0,
      duration,
      ease: "power3.inOut",
      onUpdate: () => applyScrollFrame(scrollState.p),
      onComplete: () => {
        closing = false;
        // Close dialog (removing backdrop blur) ONLY after both rollers meet at centre
        if (alive && dialog.open) dialog.close();
      },
    });
  }

  dialog.addEventListener("cancel", closeScroll, options);
  dialog.addEventListener("submit", closeScroll, options);
  dialog.addEventListener(
    "click",
    (event) => {
      if (event.target === dialog) closeScroll(event);
    },
    options,
  );
  dialog.addEventListener(
    "close",
    () => {
      scrollTween?.kill();
      closing = false;
      clearScrollStyles();
      if (!wall || dialog.open) return;
      const { time, y, height } = wall;
      wall = undefined;
      // Resize-safe restoration of exact scroll position and route camera time without jumping
      const trigger = route.scrollTrigger!;
      const top =
        height === root.offsetHeight
          ? y
          : trigger.start +
            ((trigger.end - trigger.start) * time) / library.end;
      if (Math.abs(window.scrollY - top) > 1) {
        window.scrollTo({ top, behavior: "instant" });
      }
      ScrollTrigger.update();
      paint();
    },
    options,
  );

  function read(source: HTMLElement, label: string, statement?: string) {
    if (dialog.open) return;
    scrollTween?.kill();
    closing = false;
    dialog.setAttribute("aria-label", label);
    if (statement) {
      dialog.dataset.statement = statement;
      wall = { time: clock.time, y: window.scrollY, height: root.offsetHeight };
    } else {
      delete dialog.dataset.statement;
      clearScrollStyles();
    }
    copy.tabIndex = statement ? 0 : -1;
    copy.replaceChildren(
      ...Array.from(source.children, (n) => n.cloneNode(true)),
    );
    dialog.showModal();
    dialog.scrollTop = copy.scrollTop = 0;

    if (statement) {
      if (prefersReducedMotion()) {
        scrollState.p = 1;
        applyScrollFrame(1);
      } else {
        scrollState.p = 0;
        applyScrollFrame(0);
        scrollTween = gsap.to(scrollState, {
          p: 1,
          duration: SCROLL_DURATION,
          ease: "power3.inOut",
          onUpdate: () => applyScrollFrame(scrollState.p),
        });
      }
    }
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
  root.addEventListener(
    "click",
    (e) => {
      const button = (e.target as HTMLElement).closest("button");
      if (!button) return;
      if (button.dataset.statement) readStatement(button);
      if (button.hasAttribute("data-reader")) {
        read(get("#syllabus"), "Syllabus");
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
    },
    options,
  );
  window.addEventListener(
    "hashchange",
    () => {
      if (dialog.open && location.hash !== "#vision") {
        wall = undefined;
        dialog.close();
      }
      pendingVision = location.hash === "#vision" && !dialog.open;
      paint();
    },
    options,
  );
  let navTween: gsap.core.Tween | undefined;
  const cancelNavScroll = () => {
    if (navTween) {
      navTween.kill();
      navTween = undefined;
    }
  };
  for (const event of ["wheel", "touchstart", "pointerdown"])
    window.addEventListener(
      event,
      () => {
        pendingVision = false;
        cancelNavScroll();
      },
      options,
    );
  window.addEventListener(
    "keydown",
    (e) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(e.key)
      ) {
        cancelNavScroll();
      }
    },
    options,
  );
  // Smoothly glide between anchor targets so visitors experience the full
  // scroll-driven animations at a balanced pace (0.95s–2.4s based on distance).
  // Manual scroll input cancels immediately; reduced motion jumps directly.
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
      const hash = link.hash;
      const targetId = hash.slice(1);
      const target =
        targetId === "top"
          ? document.documentElement
          : document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      cancelNavScroll();
      if (dialog.open) {
        wall = undefined;
        dialog.close();
      }
      if (location.hash !== hash) history.pushState(null, "", hash);
      pendingVision = hash === "#vision";

      const barOffset =
        parseFloat(getComputedStyle(stage).top) || 0;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const rawTop =
        targetId === "top"
          ? 0
          : target.getBoundingClientRect().top + window.scrollY - barOffset;
      const destY = Math.max(0, Math.min(maxScroll, rawTop));
      const startY = window.scrollY;
      const distance = Math.abs(destY - startY);

      if (prefersReducedMotion() || distance < 4) {
        window.scrollTo({ top: destY, behavior: "instant" });
        ScrollTrigger.update();
        paint();
        return;
      }

      // Sweet-spot duration: ~1.0s for short hops, ~1.8s–2.4s for full journeys
      const duration = Math.max(0.95, Math.min(2.4, distance / 1850));
      const scrollProxy = { y: startY };
      navTween = gsap.to(scrollProxy, {
        y: destY,
        duration,
        ease: "power2.inOut",
        onUpdate: () => {
          window.scrollTo({ top: scrollProxy.y, behavior: "instant" });
          ScrollTrigger.update();
        },
        onComplete: () => {
          navTween = undefined;
          ScrollTrigger.update();
          paint();
        },
      });
    },
    options,
  );
  root.classList.add("guided");
  const journey = rooms(root);
  root.style.setProperty("--intro", String(library.vision / library.end));
  root.style.setProperty("--syllabus", String(library.syllabus / library.end));
  function paint() {
    if (!alive) return;
    const t = wall?.time ?? resizeTime ?? clock.time;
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
    const margin = Math.min(t - library.open[1], library.close[0] - t);
    controls.hidden = !world || margin < 0.095;
    if (visible && world) {
      if (t <= (library.toBoard[0] + library.toBoard[1]) / 2) {
        const u = gsap.utils.clamp(0, 1, margin / 0.25);
        world.draw(t, u * u * (3 - 2 * u));
      }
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
  // Keep offscreen controls out of Tab order without disabling pointer input.
  const frames = new IntersectionObserver((entries) => {
    for (const entry of entries)
      (entry.target as HTMLButtonElement).tabIndex = entry.isIntersecting
        ? 0
        : -1;
  });
  painting.querySelectorAll("button").forEach((frame) => frames.observe(frame));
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
    cancelNavScroll();
    scrollTween?.kill();
    clearScrollStyles();
    events.abort();
    journey.dispose();
    dialog.close();
    delete root.dataset.ready;
    frames.disconnect();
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
