import { camera } from "./data/animation";
import { gsap } from "gsap";

// Continuous Hermite knots for the entrance -> room approach -> reading hold -> retreat.
// Distance z = 0 is the establishing exterior; z = 1.0 enters the full room;
// z = 1.2 settles close to the Vision & Mission boards; z retreats back to 1.0
// to reveal the surrounding chamber before the CIKS Book transition.
const path: [number, number, number][] = [
  [camera.establish, 0, 0],
  [camera.approachStart, 0.085, 0.71],
  [camera.openDoors, 0.22, 0.91],
  [0.55, 0.405, 1.03],
  [camera.crossThreshold, 0.55, 1.97],
  [camera.arriveRoom, 1.0, 1.15],
  [camera.readStart, 1.2, 0], // Settled at reading distance.
  [camera.retreatStart, 1.2, 0], // Stationary reading hold.
  [camera.retreatEnd, 1.0, 0], // Mandatory retreat revealing full chamber.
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
    bookFrame = find(".book-frame"),
    bookEl = find(".book"),
    turningPage = find(".turning-page"),
    rightPage = find(".right-page"),
    previewLeft = find(".preview-index-left"),
    previewRight = find(".preview-index-right");

  const near = plane(porch, 0.76),
    threshold = plane(front, 1);

  let approach = camera.approach;
  const clock = { time: 0 };

  const paint = () => {
    const t = clock.time;
    const z = samplePath(t);
    near(z);
    threshold(z);

    // The entire room (wall, ceiling, floor, pillars & Vision/Mission boards)
    // shares one rigid parent transform. Boards never scale independently.
    let wallScale = 1;
    if (z < 1.0) {
      // Entering through the doors up to full-frame room (scale 1.0).
      const enterProgress = Math.max(0, z / 1.0);
      wallScale = 0.92 + enterProgress * 0.08;
    } else {
      // Approach boards smoothly up to `approach`, hold, then retreat back to `1.0`.
      const closeFactor = (z - 1.0) / 0.2;
      wallScale = camera.retreat + (approach - camera.retreat) * closeFactor;
    }

    // After retreat, gently tuck the whole room into the open book spread.
    if (t > camera.frameBookStart) {
      const u = Math.min(
        1,
        (t - camera.frameBookStart) /
          (camera.frameBookEnd - camera.frameBookStart),
      );
      const ease = u * u * (3 - 2 * u);
      wallScale = 1 - (1 - camera.bookFrameScale) * ease;
    }

    wall.style.transform =
      Math.abs(wallScale - 1) < 0.0005 ? "none" : `scale(${wallScale})`;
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
    .addLabel("frameBook", camera.frameBookStart)
    .addLabel("closeBook", camera.closeBookStart)
    .addLabel("coverHold", camera.closeBookEnd)
    .addLabel("reopenBook", camera.reopenBookStart)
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
    // 2. After mandatory retreat, reveal the room framed as an open book spread
    .fromTo(
      bookStage,
      { opacity: 0 },
      {
        opacity: 1,
        duration: camera.frameBookEnd - camera.frameBookStart,
        ease: "sine.inOut",
      },
      camera.frameBookStart,
    )
    .fromTo(
      bookFrame,
      { opacity: 0, scale: 1.06 },
      {
        opacity: 1,
        scale: 1,
        duration: camera.frameBookEnd - camera.frameBookStart,
        ease: "sine.out",
      },
      camera.frameBookStart,
    )
    .fromTo(
      bookEl,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: (camera.frameBookEnd - camera.frameBookStart) * 0.85,
        ease: "sine.out",
      },
      camera.frameBookStart + 0.03,
    )
    // 3. Close the book naturally around its central spine (0 -> 180deg)
    // Shift left by 25% so the closed right-half cover sits dead-center in the viewport.
    .fromTo(
      turningPage,
      { rotationY: 0 },
      {
        rotationY: camera.rotation,
        ease: "sine.inOut",
        duration: camera.closeBookEnd - camera.closeBookStart,
      },
      camera.closeBookStart,
    )
    .to(
      bookEl,
      {
        xPercent: -25,
        ease: "sine.inOut",
        duration: camera.closeBookEnd - camera.closeBookStart,
      },
      camera.closeBookStart,
    )
    // Fade outer frame & static right folio as the maroon cover settles closed
    .to(
      bookFrame,
      {
        opacity: 0,
        duration: (camera.closeBookEnd - camera.closeBookStart) * 0.45,
        ease: "sine.inOut",
      },
      camera.closeBookStart + (camera.closeBookEnd - camera.closeBookStart) * 0.55,
    )
    .to(
      rightPage,
      {
        opacity: 0,
        duration: (camera.closeBookEnd - camera.closeBookStart) * 0.35,
      },
      camera.closeBookStart + (camera.closeBookEnd - camera.closeBookStart) * 0.65,
    )
    // Prepare preview Index pages underneath before reopening
    .to(
      [previewLeft, previewRight],
      {
        opacity: 1,
        duration: 0.05,
      },
      camera.reopenBookStart - 0.02,
    )
    // 4. After brief hold on the closed CIKS cover, reopen to reveal the centered Index spread
    .to(
      turningPage,
      {
        rotationY: 0,
        ease: "sine.inOut",
        duration: camera.reopenBookEnd - camera.reopenBookStart,
      },
      camera.reopenBookStart,
    )
    .to(
      bookEl,
      {
        xPercent: 0,
        ease: "sine.inOut",
        duration: camera.reopenBookEnd - camera.reopenBookStart,
      },
      camera.reopenBookStart,
    )
    // Hide the inner decorative faces while reopening so the Index pages show cleanly
    .to(
      turningPage.querySelector(".left-page")!,
      {
        opacity: 0,
        duration: 0.04,
      },
      camera.reopenBookStart,
    );

  return () => {
    warmup.disconnect();
    passage.classList.remove("guided", "moving");
    for (const node of [porch, front, wall]) {
      node.hidden = false;
      node.style.removeProperty("transform");
    }
  };
}

// A lintel travels with each native section boundary. It overlaps both
// environments so that a background never needs to slide past its edge.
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
    if (room.id === "founders") {
      timeline.fromTo("#founders .profiles", { scale: 0.97 }, { scale: 1 }, 0);
    }
  });
}
