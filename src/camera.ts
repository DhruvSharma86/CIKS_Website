import { camera } from "./data/animation";
import { gsap } from "gsap";

// Continuous Hermite knots for entrance -> room approach -> reading hold -> mandatory retreat.
const path: [number, number, number][] = [
  [camera.establish, 0, 0],
  [camera.approachStart, 0.085, 0.71],
  [camera.openDoors, 0.22, 0.91],
  [0.55, 0.405, 1.03],
  [camera.crossThreshold, 0.55, 1.97],
  [camera.arriveRoom, 1.0, 1.15],
  [camera.readStart, 1.2, 0],
  [camera.retreatStart, 1.2, 0],
  [camera.retreatEnd, 1.0, 0],
];

function samplePath(t: number) {
  for (let i = 1; i < path.length; i++) {
    const [end, b, vb] = path[i];
    if (t > end) continue;
    const [start, a, va] = path[i - 1];
    const dt = end - start;
    const u = (t - start) / dt;
    return (
      a +
      (b - a) * u * u * (3 - 2 * u) +
      dt * u * (1 - u) * ((1 - u) * va - u * vb)
    );
  }
  return 1.0;
}

function plane(el: HTMLElement, distance: number, base = distance) {
  return (z: number) => {
    const gap = distance - z;
    const behind = gap < (distance === 0.76 ? 0.43 : 0.076);
    if (el.hidden !== behind) el.hidden = behind;
    if (!behind) el.style.transform = `scale(${base / gap})`;
  };
}

export function walkthrough() {
  const passage = document.querySelector<HTMLElement>(".passage")!;
  const find = (s: string) => passage.querySelector<HTMLElement>(s)!;
  const stage = find(".facade"),
    wall = find(".hall-view"),
    front = find(".exterior"),
    porch = find(".veranda"),
    bookStage = find(".book-stage"),
    bookEl = find(".book"),
    coverLeaf = find(".front-cover-leaf"),
    realIndex = find(".book-real-index");

  const near = plane(porch, 0.76),
    threshold = plane(front, 1);

  let approach = camera.approach;
  const clock = { time: 0 };

  const paint = () => {
    const t = clock.time;
    const z = samplePath(t);
    near(z);
    threshold(z);

    // 1. Rigid Vision & Mission chamber approach -> hold -> mandatory retreat back to scale 1.0
    let wallScale = 1;
    if (z < 1.0) {
      const enterProgress = Math.max(0, z / 1.0);
      wallScale = 0.92 + enterProgress * 0.08;
    } else {
      const closeFactor = (z - 1.0) / 0.2;
      wallScale = camera.retreat + (approach - camera.retreat) * closeFactor;
    }
    wall.style.transform =
      Math.abs(wallScale - 1) < 0.0005 ? "none" : `scale(${wallScale})`;

    // 2. Physical book open progress (0 = completely closed, 1 = completely open)
    let openProgress = 0;
    if (t >= camera.openBookStart && t <= camera.openBookEnd) {
      const u =
        (t - camera.openBookStart) /
        (camera.openBookEnd - camera.openBookStart);
      openProgress = u * u * (3 - 2 * u);
    } else if (t > camera.openBookEnd && t < camera.closeExitStart) {
      openProgress = 1;
    } else if (t >= camera.closeExitStart && t <= camera.closeExitEnd) {
      const u =
        (t - camera.closeExitStart) /
        (camera.closeExitEnd - camera.closeExitStart);
      openProgress = 1 - u * u * (3 - 2 * u);
    }

    // Rotate front cover around central spine (0deg closed -> -180deg flat open on left)
    const isDesktop = stage.clientWidth > 860;
    const frontFace = coverLeaf.querySelector<HTMLElement>(".binding-front");
    const insideFace = coverLeaf.querySelector<HTMLElement>(".binding-inside");
    if (isDesktop) {
      const angle = -180 * openProgress;
      coverLeaf.style.transform = `rotateY(${angle}deg)`;
      // Center the closed book (-25%) smoothly to full open spread (0%) as ONE rigid object
      const shiftX = -25 * (1 - openProgress);
      bookEl.style.transform = `translate3d(${shiftX}%, 0, 0)`;

      // Clip left half + spine edge while closed/opening so zero strip peeks out left of the spine
      const leftReveal =
        openProgress <= 0.5
          ? 50.8
          : Math.max(0, 50.8 * (1 - (openProgress - 0.5) / 0.42));
      realIndex.style.clipPath = `inset(0 0 0 ${leftReveal}%)`;

      // Swap front exterior cover & inside parchment face strictly at -90deg (50%).
      // Guarantees zero mirrored cover text ("SKIC" / logo) in every browser engine.
      const pastHalf = openProgress >= 0.5;
      if (frontFace) {
        frontFace.style.visibility = pastHalf ? "hidden" : "visible";
        frontFace.style.opacity = pastHalf ? "0" : "1";
      }
      if (insideFace) {
        insideFace.style.visibility = pastHalf ? "visible" : "hidden";
        insideFace.style.opacity = pastHalf ? "1" : "0";
      }

      // Moving shadow cast by the lifting hardcover onto the right Index page
      const coverShadow = passage.querySelector<HTMLElement>(".book-cover-shadow");
      if (coverShadow) {
        const shadowStrength =
          openProgress <= 0 || openProgress >= 0.96
            ? 0
            : Math.sin(openProgress * Math.PI) * 0.72;
        coverShadow.style.opacity = shadowStrength.toFixed(3);
      }

      // Fade out inside cover smoothly as the real left interactive Index finishes settling open
      coverLeaf.style.opacity =
        openProgress > 0.88
          ? String(Math.max(0, (1 - openProgress) / 0.12))
          : "1";
    } else {
      coverLeaf.style.transform = "none";
      bookEl.style.transform = "none";
      realIndex.style.clipPath = "none";
      if (frontFace) frontFace.style.removeProperty("visibility");
      if (insideFace) insideFace.style.removeProperty("visibility");
    }

    // Interactive clicks enabled only when the book is comfortably open on the Index
    const interactive = openProgress > 0.85;
    realIndex.style.pointerEvents = interactive ? "auto" : "none";
    bookStage.style.pointerEvents = interactive ? "auto" : "none";
  };

  const measure = () => {
    approach =
      stage.clientWidth <= 800 ? camera.mobileApproach : camera.approach;
    passage.style.setProperty("--bleed", Math.max(8, (approach - 1) * 60) + "%");
    paint();
  };

  const warmup = new IntersectionObserver(
    ([entry]) => passage.classList.toggle("moving", entry.isIntersecting),
    { rootMargin: "220px" },
  );
  warmup.observe(passage);

  passage.style.setProperty("--travel-desktop", camera.travel + "svh");
  passage.style.setProperty("--travel-mobile", camera.mobileTravel + "svh");
  passage.style.setProperty(
    "--reading-point",
    String(camera.vision / camera.end),
  );
  passage.classList.add("guided");
  measure();

  const route = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: paint,
    scrollTrigger: {
      trigger: passage,
      start: () => "top " + getComputedStyle(stage).top,
      end: () => "+=" + (passage.offsetHeight - stage.offsetHeight),
      scrub: camera.scrub,
      onRefresh: measure,
    },
  });

  route
    .addLabel("establish", camera.establish)
    .addLabel("approach", camera.approachStart)
    .addLabel("open", camera.openDoors)
    .addLabel("cross", camera.crossThreshold)
    .addLabel("arrive", camera.arriveRoom)
    .addLabel("read", camera.readStart)
    .addLabel("retreat", camera.retreatStart)
    .addLabel("ivory", camera.fadeToIvoryStart)
    .addLabel("closed", camera.fadeToIvoryEnd)
    .addLabel("openBook", camera.openBookStart)
    .addLabel("index", camera.openBookEnd)
    .addLabel("closeExit", camera.closeExitStart)
    .addLabel("end", camera.end)
    .to(clock, { time: camera.end, duration: camera.end }, 0)
    // 1. Palace doors open naturally on outer hinges
    .fromTo(
      ".left-door",
      { rotationY: 0 },
      { rotationY: 91, ease: "sine.inOut", duration: 0.3 },
      "open",
    )
    .fromTo(
      ".right-door",
      { rotationY: 0 },
      { rotationY: -91, ease: "sine.inOut", duration: 0.3 },
      "open",
    )
    .fromTo(".door i", { opacity: 0 }, { opacity: 0.52, duration: 0.3 }, "open")
    .fromTo(".shade", { opacity: 0.32 }, { opacity: 0, duration: 0.26 }, 0.6)
    // 2. Smoothly transition away from the Vision chamber onto the clean opaque warm ivory book stage
    .fromTo(
      bookStage,
      { opacity: 0 },
      {
        opacity: 1,
        duration: camera.fadeToIvoryEnd - camera.fadeToIvoryStart,
        ease: "sine.inOut",
      },
      camera.fadeToIvoryStart,
    );

  return () => {
    warmup.disconnect();
    passage.classList.remove("guided", "moving");
    for (const node of [
      porch,
      front,
      wall,
      bookEl,
      coverLeaf,
      realIndex,
      bookStage,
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
