import { camera } from "./data/animation";
import { gsap } from "gsap";

// Distance is measured from the start to the doors. Hermite tangents are
// velocities, shared by the two intervals meeting at each knot.
const path = [
  [0, 0, 0],
  [0.2, 0.085, 0.71],
  [0.35, 0.22, 0.91],
  [0.55, 0.405, 1.03],
  [0.65, 0.55, 1.97],
  [0.85, 1.02, 1.87],
  [camera.read, 1.2, 0],
];
function forward(t: number) {
  for (let i = 1; i < path.length; i++) {
    const [end, b, vb] = path[i];
    if (t > end) continue;
    const [start, a, va] = path[i - 1];
    const dt = end - start,
      u = (t - start) / dt;
    return (
      a +
      (b - a) * u * u * (3 - 2 * u) +
      dt * u * (1 - u) * ((1 - u) * va - u * vb)
    );
  }
  return 1.2;
}

function plane(el: HTMLElement, distance: number, base = distance) {
  return (z: number) => {
    const gap = distance - z;
    const behind = gap < (distance === 0.76 ? 0.43 : 0.076);
    if (el.hidden !== behind) el.hidden = behind;
    if (!behind) el.style.transform = "scale(" + base / gap + ")";
  };
}

export function walkthrough() {
  const passage = document.querySelector<HTMLElement>(".passage")!;
  const find = (s: string) => passage.querySelector<HTMLElement>(s)!;
  const stage = find(".facade"),
    wall = find(".hall-view"),
    front = find(".exterior"),
    porch = find(".veranda");
  const near = plane(porch, 0.76),
    threshold = plane(front, 1);
  const book = find(".book-stage");
  let approach = camera.approach;
  const clock = { time: 0 };
  const paint = () => {
    const z = forward(clock.time);
    near(z);
    threshold(z);
    // The wall, supporting structure and both exhibits form one rigid plane.
    wall.style.transform =
      z >= 1.2 ? "none" : `scale(${1 / (1 + (approach - 1) * (1 - z / 1.2))})`;
  };
  const measure = () => {
    approach =
      stage.clientWidth <= 800 ? camera.mobileApproach : camera.approach;
    passage.style.setProperty("--bleed", (approach - 1) * 50 + "%");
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
    .addLabel("establish", 0)
    .addLabel("approach", 0.2)
    .addLabel("open", 0.35)
    .addLabel("cross", 0.65)
    .addLabel("arrive", 0.85)
    .addLabel("read", camera.read)
    .addLabel("manuscript", camera.introduce)
    .addLabel("close", camera.close)
    .addLabel("knowledge", camera.end)
    .to(clock, { time: camera.end, duration: camera.end }, 0)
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
    // Clear the wall text before the illustrated pages become visible.
    .fromTo(
      find(".colonnade"),
      { opacity: 0 },
      {
        opacity: 1,
        duration: camera.liftBook - camera.introduce,
        ease: "sine.inOut",
      },
      "manuscript",
    )
    .fromTo(
      book,
      { opacity: 0 },
      {
        opacity: 1,
        duration: camera.openBook - camera.liftBook,
        ease: "sine.inOut",
      },
      camera.liftBook,
    )
    .fromTo(
      find(".book"),
      { yPercent: 32, rotationX: 26 },
      {
        yPercent: 0,
        rotationX: 0,
        duration: camera.openBook - camera.liftBook,
        ease: "sine.out",
      },
      camera.liftBook,
    )
    .fromTo(
      find(".turning-page"),
      { rotationY: 0 },
      {
        rotationY: camera.rotation,
        ease: "sine.inOut",
        duration: camera.settle - camera.close,
      },
      "close",
    )
    .fromTo(
      find(".book-title"),
      { opacity: 0 },
      { opacity: 1, duration: (camera.settle - camera.close) / 2 },
      (camera.close + camera.settle) / 2,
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
