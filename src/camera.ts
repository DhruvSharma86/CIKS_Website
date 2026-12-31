import { rooms } from "./route";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { library, scrollTiming } from "./data/animation";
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
  if (
    !("showModal" in HTMLDialogElement.prototype) ||
    !CSS.supports("position", "sticky") ||
    !CSS.supports("container-type", "size")
  )
    return;
  if (!canvas.getContext("webgl2", { alpha: true, antialias: false })) return;
  const index = get(".book-index");
  const dialog = root.querySelector<HTMLDialogElement>(".facade > dialog")!;
  const sheet = dialog.querySelector<HTMLElement>(".reader-sheet")!;
  const copy = dialog.querySelector<HTMLElement>(".reader-copy")!;
  const topRoller = dialog.querySelector<HTMLElement>(".scroll-roller-top")!;
  const bottomRoller = dialog.querySelector<HTMLElement>(
    ".scroll-roller-bottom",
  )!;
  const painting = get(".study-painting");
  let turning: gsap.core.Tween | undefined;
  function stopTurn() {
    if (!turning) return;
    turning.kill();
    turning = undefined;
    world?.turn(0);
    index.removeAttribute("data-turn");
  }
  const clock = { time: 0 };
  const events = new AbortController(),
    options = { signal: events.signal };
  index.addEventListener(
    "book-turn",
    (event) => {
      if (!world || !visible || !index.hasAttribute("data-open")) return;
      stopTurn();
      const reverse = (event as CustomEvent<boolean>).detail;
      const state = { p: reverse ? 1 : 0 };
      index.dataset.turn = "";
      turning = gsap.to(state, {
        p: reverse ? 0 : 1,
        duration: 0.64,
        ease: "power2.inOut",
        onUpdate: () => world?.turn(state.p),
        onComplete: stopTurn,
      });
    },
    options,
  );
  function statementFor(hash: string): "about" | "vision" | null {
    return hash === "#about" ? "about" : hash === "#vision" ? "vision" : null;
  }
  let pending: "about" | "vision" | "syllabus" | null = statementFor(
    location.hash,
  );
  // Keep the wall pose stable through touch momentum and resize. Native
  // dialog handles focus containment, Escape and returning to the opener.
  let wall: { time: number; y: number; height: number } | undefined;
  let resizeTime: number | undefined;
  const scrollState = { p: 0 };
  let scrollTween: gsap.core.Tween | undefined;
  let closing = false;
  let rollerTravel = 0;
  function measureRollers() {
    rollerTravel = Math.max(
      0,
      (sheet.offsetHeight - topRoller.offsetHeight) / 2,
    );
  }
  const SCROLL_DURATION = 0.72; // 720ms (within 600–800ms target)

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyScrollFrame(p: number) {
    if (!dialog.dataset.statement) return;
    const closedOffset = (1 - p) * rollerTravel;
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
      if (dialog.open) return;
      resetReader();
      if (!wall) return;
      const { time, y, height } = wall;
      wall = undefined;
      // Resize-safe restoration of exact scroll position and route camera time without jumping
      const trigger = routeRef.trigger!;
      const top =
        height === root.offsetHeight
          ? y
          : trigger.start +
            ((trigger.end - trigger.start) * time) / library.astra;
      if (Math.abs(window.scrollY - top) > 1) {
        window.scrollTo({ top, behavior: "instant" });
      }
      ScrollTrigger.update();
      paint();
    },
    options,
  );

  function resetReader() {
    scrollTween?.kill();
    closing = false;
    clearScrollStyles();
    copy.replaceChildren();
    delete dialog.dataset.statement;
  }

  function readStatement(frame: HTMLElement) {
    if (dialog.open) return;
    const id = frame.dataset.statement!;
    frame.focus({ preventScroll: true });
    dialog.setAttribute("aria-label", frame.querySelector("b")!.innerText);
    dialog.dataset.statement = id;
    wall = { time: clock.time, y: window.scrollY, height: root.offsetHeight };
    const source = get('[data-copy="' + id + '"]');
    copy.tabIndex = 0;
    copy.replaceChildren(
      ...Array.from(source.children, (n) => n.cloneNode(true)),
    );
    dialog.showModal();
    dialog.scrollTop = copy.scrollTop = 0;
    measureRollers();
    scrollState.p = prefersReducedMotion() ? 1 : 0;
    applyScrollFrame(scrollState.p);
    if (!scrollState.p) {
      scrollTween = gsap.to(scrollState, {
        p: 1,
        duration: SCROLL_DURATION,
        ease: "power3.inOut",
        onUpdate: () => applyScrollFrame(scrollState.p),
      });
    }
  }
  root.addEventListener(
    "click",
    (e) => {
      const button = (e.target as HTMLElement).closest("button");
      if (!button) return;
      if (button.dataset.statement) readStatement(button);
    },
    options,
  );
  window.addEventListener(
    "hashchange",
    () => {
      if (dialog.open && location.hash !== "#" + dialog.dataset.statement) {
        wall = undefined;
        dialog.close();
      }
      pending = dialog.open ? null : statementFor(location.hash);
      paint();
    },
    options,
  );
  let navTween: gsap.core.Tween | undefined;
  const routeRef: { trigger?: ScrollTrigger } = {};
  let lastScrollY = window.scrollY;
  let scrollingDown = true;
  const scrubFor = (down: boolean) => {
    const mobile = innerWidth <= 800;
    return down
      ? mobile
        ? scrollTiming.downMobileScrub
        : scrollTiming.downScrub
      : mobile
        ? scrollTiming.upMobileScrub
        : scrollTiming.upScrub;
  };
  const cancelNavScroll = () => {
    if (navTween) {
      navTween.kill();
      navTween = undefined;
      routeRef.trigger?.getTween()?.duration(scrubFor(scrollingDown));
    }
  };
  for (const event of ["wheel", "touchstart", "pointerdown"])
    window.addEventListener(
      event,
      () => {
        pending = null;
        cancelNavScroll();
      },
      { signal: events.signal, passive: true },
    );
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      if (Math.abs(y - lastScrollY) < 1) return;
      const down = y > lastScrollY;
      lastScrollY = y;
      if (down === scrollingDown) return;
      scrollingDown = down;
      if (!navTween) {
        routeRef.trigger?.getTween()?.duration(scrubFor(down));
      }
    },
    { signal: events.signal, passive: true },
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
  // Smooth anchor navigation shares its destination with the floating guide.
  // Downward travel is slower and scenic; upward travel is brisk.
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
      if (!target || targetId === "main") return;
      event.preventDefault();
      cancelNavScroll();
      if (dialog.open) {
        wall = undefined;
        dialog.close();
      }
      if (location.hash !== hash) history.pushState(null, "", hash);
      pending =
        hash === "#syllabus" && event.detail === 0
          ? "syllabus"
          : statementFor(hash);

      const guidedTarget = [
        "about",
        "vision",
        "syllabus",
        "leadership",
        "astra",
      ].includes(targetId);
      const barOffset = guidedTarget
        ? parseFloat(getComputedStyle(stage).top) || 0
        : document.querySelector("header")?.offsetHeight || 0;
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

      const mobile = innerWidth <= 800;
      const goingDown = destY > startY;
      const duration = goingDown
        ? Math.min(
            mobile ? scrollTiming.downMobileMax : scrollTiming.downMax,
            scrollTiming.downBase +
              Math.sqrt(distance) /
                (mobile
                  ? scrollTiming.downMobileDivisor
                  : scrollTiming.downDivisor),
          )
        : Math.min(
            mobile ? scrollTiming.upMobileMax : scrollTiming.upMax,
            scrollTiming.upBase +
              Math.sqrt(distance) /
                (mobile
                  ? scrollTiming.upMobileDivisor
                  : scrollTiming.upDivisor),
          );
      scrollingDown = goingDown;
      routeRef.trigger?.getTween()?.duration(scrollTiming.navScrub);
      const scrollProxy = { y: startY };
      navTween = gsap.to(scrollProxy, {
        y: destY,
        duration,
        ease: goingDown ? "sine.inOut" : "power2.out",
        onUpdate: () => {
          window.scrollTo({ top: scrollProxy.y, behavior: "instant" });
          ScrollTrigger.update();
        },
        onComplete: () => {
          navTween = undefined;
          routeRef.trigger?.getTween()?.duration(scrubFor(scrollingDown));
          ScrollTrigger.update();
          paint();
        },
      });
    },
    options,
  );
  root.classList.add("guided");
  const journey = rooms(root);

  function paint() {
    if (!alive) return;
    const t = wall?.time ?? resizeTime ?? clock.time;
    if (t >= library.approach[0] && !root.hasAttribute("data-board"))
      root.dataset.board = "";
    if (t >= library.leadership && !root.hasAttribute("data-hall"))
      root.dataset.hall = "";
    journey.draw(t);
    const step = gsap.utils.clamp(
      0,
      1,
      (t - library.enter[0]) / (library.enter[1] - library.enter[0]),
    );
    const scale = 1 / (1 - 0.91 * step * step * (3 - 2 * step));
    const pastGate = !!world && scale > 9;
    if (door.hidden !== pastGate) door.hidden = pastGate;
    if (!door.hidden) doors.time(t);
    if (!door.hidden)
      door.style.transform =
        "translate3d(0,0,0) scale(" + (world ? scale : 1) + ")";
    const reading = !!world && t >= library.open[1] && t <= library.close[0];
    if (!reading || document.hidden) stopTurn();
    if (reading !== index.hasAttribute("data-open"))
      index.toggleAttribute("data-open", reading);
    if (visible && world && !document.hidden) {
      if (t <= (library.toBoard[0] + library.toBoard[1]) / 2) world.draw(t);
      if (pending && !navTween && Math.abs(t - library[pending]) < 0.015) {
        const target = pending;
        pending = null;
        if (target === "syllabus")
          index.querySelector("button")?.focus({ preventScroll: true });
        else readStatement(get('button[data-statement="' + target + '"]'));
      }
    }
  }
  function resize() {
    if (!alive || !stage.clientWidth || !stage.clientHeight) return;
    root.style.setProperty(
      "--distance",
      (stage.clientWidth <= 800 ? library.mobileTravel : library.travel) +
        (CSS.supports("height", "100svh") ? "svh" : "vh"),
    );
    journey.resize(stage.clientWidth, stage.clientHeight);
    world?.resize(stage.clientWidth, stage.clientHeight);
  }
  resize();
  document.addEventListener("visibilitychange", paint, options);
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) paint();
      else {
        stopTurn();
        journey.rest();
      }
    },
    { rootMargin: "160px" },
  );
  observer.observe(root);
  // Safari can resize the sticky stage without dispatching a window resize.
  const stageSize = new ResizeObserver(() => {
    resize();
    paint();
  });
  stageSize.observe(stage);
  // Keep offscreen controls out of Tab order without disabling pointer input.
  const frames = new IntersectionObserver((entries) => {
    for (const entry of entries)
      (entry.target as HTMLButtonElement).tabIndex = entry.isIntersecting
        ? 0
        : -1;
  });
  painting.querySelectorAll("button").forEach((frame) => frames.observe(frame));
  const [start, end] = library.doors;
  const doors = gsap.timeline({ paused: true });
  for (const [selector, rotationY] of [
    [".left-door", 91],
    [".right-door", -91],
  ] as const)
    doors.fromTo(
      get(selector),
      { rotationY: 0 },
      { rotationY, duration: end - start, ease: "sine.inOut" },
      start,
    );
  doors.fromTo(
    door.querySelectorAll("i"),
    { opacity: 0 },
    { opacity: 0.45, duration: end - start },
    start,
  );
  const route = gsap.timeline({
    onUpdate: paint,
    scrollTrigger: {
      trigger: root,
      start: () => "top " + getComputedStyle(stage).top,
      end: () => "+=" + (root.offsetHeight - stage.offsetHeight),
      scrub: scrubFor(scrollingDown),
      onRefreshInit: resize,
      // matchMedia temporarily rewinds scrub timelines during measurement.
      // Only paint the restored position, never the transient zero.
      onRefresh: paint,
    },
  });
  routeRef.trigger = route.scrollTrigger;
  route.to(
    clock,
    { time: library.astra, duration: library.astra, ease: "none" },
    0,
  );
  // A new viewport changes both the start of the sticky stage and the
  // length of its scroll range. Preserve progress through that recalculation.
  let previousWidth = innerWidth;
  let pendingResize = 0;
  window.addEventListener(
    "resize",
    () => {
      cancelAnimationFrame(pendingResize);
      pendingResize = requestAnimationFrame(() => {
        if (wall) {
          measureRollers();
          applyScrollFrame(scrollState.p);
        }
        const changedWidth = previousWidth !== innerWidth;
        previousWidth = innerWidth;
        // Mobile browser chrome changes the visible stage, not the scroll rail.
        if (!changedWidth && matchMedia("(pointer:coarse)").matches) {
          resize();
          paint();
          return;
        }
        cancelNavScroll();
        const trigger = route.scrollTrigger!;
        trigger.getTween()?.duration(scrubFor(scrollingDown));
        if (!trigger.isActive) {
          resize();
          trigger.refresh();
          return;
        }
        resizeTime = wall?.time ?? trigger.progress * library.astra;
        resize();
        trigger.refresh();
        const top =
          trigger.start +
          ((trigger.end - trigger.start) * resizeTime) / library.astra;
        window.scrollTo({ top, behavior: "instant" });
        ScrollTrigger.update();
        resizeTime = undefined;
        paint();
      });
    },
    options,
  );
  function cleanup() {
    alive = false;
    cancelAnimationFrame(pendingResize);
    cancelNavScroll();
    resetReader();
    stopTurn();
    index.removeAttribute("data-open");
    doors.revert();
    events.abort();
    journey.dispose();
    dialog.close();
    delete root.dataset.ready;
    frames.disconnect();
    stageSize.disconnect();
    observer.disconnect();
    world?.dispose();
    world = undefined;
    root.classList.remove("guided");
    door.hidden = false;
    door.style.removeProperty("transform");
  }
  function fallback() {
    if (!alive) return;
    routeRef.trigger?.kill();
    cleanup();
    ScrollTrigger.refresh();
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
  }
  canvas.addEventListener("webglcontextlost", fallback, options);
  // Start the library on approach, before the visitor reaches the doors.
  // Deep links and restored sessions need the scene immediately.
  const approach = new AbortController();
  events.signal.addEventListener("abort", () => approach.abort(), {
    once: true,
  });
  function loadScene() {
    if (!alive || approach.signal.aborted) return;
    approach.abort();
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
  }
  if (location.hash || scrollY) loadScene();
  else {
    for (const type of [
      "scroll",
      "wheel",
      "pointerdown",
      "keydown",
      "hashchange",
    ])
      window.addEventListener(type, loadScene, {
        passive: true,
        signal: approach.signal,
      });
  }
  return cleanup;
}
