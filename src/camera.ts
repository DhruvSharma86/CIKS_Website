import { library } from "./data/animation";
import type { BookSpreadView } from "./components/KnowledgeBook";
import { gsap } from "gsap";

type PassageNode = HTMLElement & { __setSpread?: (v: BookSpreadView) => void };

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Continuous V12 Scroll-Driven Camera Timeline:
 * Heritage Entrance Doors -> Library (study.webp) -> Reading Table Approach
 * -> Persistent Physical CIKS Book -> Rigid Cover Opens -> Vision & Mission Spread
 * -> Flexible 8-Segment Curved Paper Turn -> Real Interactive 11-Domain Index
 * -> Rigid Cover Closes -> Gentle Pullback into Chessboard.
 */
export function walkthrough() {
  const passage = document.querySelector<PassageNode>(".passage")!;
  const find = (s: string) => passage.querySelector<HTMLElement>(s)!;
  const stage = find(".facade"),
    world = find(".library-world"),
    vignette = find(".library-vignette"),
    front = find(".exterior"),
    bookStage = find(".book-stage"),
    bookEl = find(".book"),
    coverLeaf = find(".front-cover-leaf"),
    coverShadow = find(".book-cover-shadow"),
    scrollTurnWrap = find(".scroll-turn-wrapper"),
    realIndex = find(".book-real-index");

  const frontFace = coverLeaf.querySelector<HTMLElement>(".binding-front");
  const insideFace = coverLeaf.querySelector<HTMLElement>(".binding-inside");
  const scrollSheet = scrollTurnWrap.querySelector<HTMLElement>(".cps-sheet");
  const scrollShadow = scrollTurnWrap.querySelector<HTMLElement>(".cps-shadow");
  const scrollSegs = Array.from(
    scrollTurnWrap.querySelectorAll<HTMLElement>(".cps-seg"),
  );

  let activeSpread: BookSpreadView = "intro";
  const clock = { time: 0 };

  const setSpread = (next: BookSpreadView) => {
    if (activeSpread !== next) {
      activeSpread = next;
      passage.__setSpread?.(next);
    }
  };

  const paint = () => {
    const t = clock.time;
    const isDesktop = stage.clientWidth > 860;
    const maxZoom = isDesktop
      ? library.tableZoomScale
      : library.mobileTableZoomScale;

    // 1. Entrance door facade clears cleanly as camera moves through doorway into Library
    const doorClear = smoothstep(library.openDoorsEnd * 0.85, library.enterLibraryEnd, t);
    const doorScale = 1 + smoothstep(library.approachDoors, library.enterLibraryEnd, t) * 1.45;
    front.hidden = doorClear >= 0.99;
    if (!front.hidden) {
      front.style.transform = `scale(${doorScale})`;
      front.style.opacity = String(1 - smoothstep(0.68, library.enterLibraryEnd, t));
    }

    // 2. Continuous Library camera: enter room -> approach reading table -> subtle pullback on exit
    const zoomIn = smoothstep(library.openDoorsStart, library.approachTableEnd, t);
    const pullBack = smoothstep(library.closeBookEnd, library.exitLibraryEnd, t);
    const camScale =
      library.enterScale + (maxZoom - library.enterScale) * zoomIn * (1 - pullBack * 0.55);
    const targetX = library.tableAnchor.x;
    const targetY = library.tableAnchor.y;
    const maxShift = Math.max(0, ((camScale - 1) / 2) * 100);
    const tx = Math.max(-maxShift, Math.min(maxShift, (50 - targetX) * camScale * zoomIn));
    const ty = Math.max(-maxShift, Math.min(maxShift, (50 - targetY) * camScale * zoomIn));
    world.style.transform = `translate3d(${tx}%, ${ty}%, 0) scale(${camScale})`;

    // Soft warm vignette deepens around the open book without obscuring the library atmosphere
    const vigOpen = smoothstep(library.enterLibraryEnd, library.approachTableEnd, t);
    const vigClose = 1 - smoothstep(library.closeBookEnd, library.exitLibraryEnd, t);
    vignette.style.opacity = (vigOpen * vigClose * 0.92).toFixed(3);

    // 3. Persistent physical CIKS book rises organically from table perspective into reading angle
    const tableReveal = smoothstep(library.enterLibraryEnd * 0.94, library.approachTableEnd, t);
    const bookExitFade = 1 - smoothstep(library.closeBookEnd + 0.08, library.exitLibraryEnd, t);
    const bookOpacity =
      smoothstep(library.enterLibraryEnd * 0.94, library.enterLibraryEnd + 0.14, t) *
      bookExitFade;
    bookStage.style.opacity = bookOpacity.toFixed(3);

    // Book open/close progress for rigid burgundy hardcover (0 = closed, 1 = open flat)
    const coverOpen = smoothstep(library.openCoverStart, library.openCoverEnd, t);
    const coverClose = smoothstep(library.closeBookStart, library.closeBookEnd, t);
    const openProgress = coverOpen * (1 - coverClose);

    // Switch live interactive spread cleanly between Vision/Mission ("intro") & 11-domain Index ("index")
    const turnMid = (library.turnToIndexStart + library.turnToIndexEnd) / 2;
    setSpread(t >= turnMid ? "index" : "intro");

    if (isDesktop) {
      // Scale book up physically from table size (0.36) to dominant reading size (1.0)
      const bookSize = 0.36 + 0.64 * tableReveal;
      const tiltX = (1 - tableReveal) * 22;
      const shiftX = -25 * (1 - openProgress);
      const bookY = (1 - tableReveal) * 16;
      bookEl.style.transform = `translate3d(${shiftX}%, ${bookY}%, 0) scale(${bookSize}) rotateX(${tiltX}deg)`;

      // Rigid hardcover swings smoothly around central spine (0deg -> -180deg)
      const coverAngle = -180 * openProgress;
      coverLeaf.style.transform = `rotateY(${coverAngle}deg)`;

      // Strict front/inside face swap at -90deg (50%) -> ZERO mirrored cover text ever
      const pastHalf = openProgress >= 0.5;
      if (frontFace) {
        frontFace.style.visibility = pastHalf ? "hidden" : "visible";
        frontFace.style.opacity = pastHalf ? "0" : "1";
      }
      if (insideFace) {
        insideFace.style.visibility = pastHalf ? "visible" : "hidden";
        insideFace.style.opacity = pastHalf ? "1" : "0";
      }
      coverLeaf.style.opacity =
        openProgress > 0.88 ? String(Math.max(0, (1 - openProgress) / 0.12)) : "1";

      // Moving shadow beneath lifting hardcover
      const shadowStrength =
        openProgress <= 0 || openProgress >= 0.96
          ? 0
          : Math.sin(openProgress * Math.PI) * 0.72;
      coverShadow.style.opacity = shadowStrength.toFixed(3);

      // Clip left page strictly until hardcover passes -90deg -> ZERO exposed left page when closed
      const leftReveal =
        openProgress <= 0.5
          ? 50.8
          : Math.max(0, 50.8 * (1 - (openProgress - 0.5) / 0.42));
      realIndex.style.clipPath = `inset(0 0 0 ${leftReveal}%)`;

      // 4. Scroll-driven flexible 8-segment curved paper sheet for Vision/Mission <-> Index turn
      const turnP =
        t > library.turnToIndexStart && t < library.turnToIndexEnd
          ? smoothstep(library.turnToIndexStart, library.turnToIndexEnd, t)
          : 0;
      const showTurn = turnP > 0.02 && turnP < 0.98;
      scrollTurnWrap.style.opacity = showTurn ? "1" : "0";
      if (showTurn && scrollSheet && scrollShadow) {
        const arc = Math.sin(turnP * Math.PI);
        scrollSheet.style.transform = `rotateY(${-180 * turnP}deg)`;
        scrollShadow.style.opacity = (arc * 0.7).toFixed(3);
        scrollShadow.style.transform = `translateX(${(0.5 - turnP) * 65}%)`;
        scrollSegs.forEach((seg, i) => {
          const factor = 1 - i / scrollSegs.length;
          const bend = arc * (i === 0 ? -2 : -7 * factor + 3 * (1 - factor));
          seg.style.transform = `rotateY(${bend.toFixed(2)}deg)`;
        });
      }
    } else {
      bookEl.style.transform = `scale(${0.86 + 0.14 * tableReveal})`;
      realIndex.style.clipPath = "none";
      scrollTurnWrap.style.opacity = "0";
    }

    // Enable live clicks whenever the book is open and reading
    const interactive =
      (t >= library.visionHoldStart - 0.08 && t <= library.indexHoldEnd + 0.08) ||
      !isDesktop;
    realIndex.style.pointerEvents = interactive && bookOpacity > 0.5 ? "auto" : "none";
    bookStage.style.pointerEvents = interactive && bookOpacity > 0.5 ? "auto" : "none";
  };

  const warmup = new IntersectionObserver(
    ([entry]) => passage.classList.toggle("moving", entry.isIntersecting),
    { rootMargin: "240px" },
  );
  warmup.observe(passage);

  passage.style.setProperty("--travel-desktop", library.travel + "svh");
  passage.style.setProperty("--travel-mobile", library.mobileTravel + "svh");
  passage.style.setProperty(
    "--vision-point",
    String(library.visionAnchor / library.end),
  );
  passage.style.setProperty(
    "--domains-point",
    String(library.domainsAnchor / library.end),
  );
  passage.classList.add("guided");
  paint();

  const route = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: paint,
    scrollTrigger: {
      trigger: passage,
      start: () => "top " + getComputedStyle(stage).top,
      end: () => "+=" + (passage.offsetHeight - stage.offsetHeight),
      scrub: library.scrub,
      onRefresh: paint,
    },
  });

  route
    .to(clock, { time: library.end, duration: library.end }, 0)
    .fromTo(
      ".left-door",
      { rotationY: 0 },
      {
        rotationY: 91,
        ease: "sine.inOut",
        duration: library.openDoorsEnd - library.openDoorsStart,
      },
      library.openDoorsStart,
    )
    .fromTo(
      ".right-door",
      { rotationY: 0 },
      {
        rotationY: -91,
        ease: "sine.inOut",
        duration: library.openDoorsEnd - library.openDoorsStart,
      },
      library.openDoorsStart,
    )
    .fromTo(
      ".door i",
      { opacity: 0 },
      {
        opacity: 0.52,
        duration: library.openDoorsEnd - library.openDoorsStart,
      },
      library.openDoorsStart,
    );

  return () => {
    warmup.disconnect();
    passage.classList.remove("guided", "moving");
    for (const node of [
      world,
      vignette,
      front,
      bookStage,
      bookEl,
      coverLeaf,
      coverShadow,
      scrollTurnWrap,
      realIndex,
    ]) {
      node.hidden = false;
      node.style.removeProperty("transform");
      node.style.removeProperty("clip-path");
      node.style.removeProperty("opacity");
      node.style.removeProperty("pointer-events");
    }
  };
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
