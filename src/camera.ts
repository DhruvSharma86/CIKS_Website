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
  [0.99, 1.2, 0],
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

function smooth(start: number, end: number, value: number) {
  const x = gsap.utils.clamp(0, 1, (value - start) / (end - start));
  return x * x * (3 - 2 * x);
}

export function walkthrough() {
  const passage = document.querySelector<HTMLElement>(".passage")!;
  const find = (s: string) => passage.querySelector<HTMLElement>(s)!;
  const stage = find(".facade"),
    wall = find(".hall-view"),
    next = find(".colonnade"),
    corner = find(".corner");
  const porch = find(".veranda"),
    front = find(".exterior"),
    hall = find(".chamber"),
    frame = find(".inner-frame");
  const near = plane(porch, 0.76),
    threshold = plane(front, 1),
    room = plane(hall, 2.55, 1.35);
  const clock = { time: 0 };
  let width = 0;
  const paint = () => {
    const t = clock.time;
    const z = forward(t);
    near(z);
    threshold(z);
    room(z);
    frame.style.transform = "scale(" + ((2.55 - z) / (1.95 - z)) * 0.568 + ")";
    // Only one environment is exposed. The near screen spans 180% of
    // the viewport and covers both edges around the midpoint of its arc.
    const progress = (t - 0.99) / (1.68 - 0.99);
    const entering = progress >= 0.65;
    const scene = entering ? next : wall;
    wall.style.opacity = entering ? "0" : "";
    next.style.visibility = entering ? "" : "hidden";
    const amount = entering
      ? 1 - smooth(0.65, 1, progress)
      : smooth(0.25, 0.65, progress);
    const yaw = (entering ? -1 : 1) * amount * (width < 801 ? 5 : 10);
    const scale = 1 + amount * (width < 801 ? 0.14 : 0.22);
    // Overscan the rotating surface around eye height. Its receding edge
    // stays outside the stage even before the screen arrives.
    scene.style.transform =
      amount === 0
        ? "none"
        : `perspective(${width * 1.8}px) translateX(${-yaw * 0.45}%) rotateY(${yaw}deg) scale(${scale})`;
    const arc = Math.PI * gsap.utils.clamp(0, 1, (progress - 0.33) / 0.64);
    const offset = Math.cos(arc);
    corner.style.transform = `translateX(${offset * width * 1.52}px) perspective(${width * 2}px) rotateY(${offset * -9}deg) scale(${0.92 + 0.08 * Math.sin(arc)})`;
  };
  const measure = () => {
    width = stage.clientWidth;
    paint();
  };
  const warmup = new IntersectionObserver(
    ([entry]) => passage.classList.toggle("moving", entry.isIntersecting),
    { rootMargin: "220px" },
  );
  warmup.observe(passage);
  passage.classList.add("guided");
  measure();
  const route = gsap.timeline({
    defaults: { ease: "none" },
    onUpdate: paint,
    scrollTrigger: {
      trigger: passage,
      start: () => "top " + getComputedStyle(stage).top,
      end: () => "+=" + (passage.offsetHeight - stage.offsetHeight),
      scrub: 0.38,
      onRefresh: measure,
    },
  });
  route
    .addLabel("establish", 0)
    .addLabel("approach", 0.2)
    .addLabel("open", 0.35)
    .addLabel("cross", 0.65)
    .addLabel("arrive", 0.85)
    .addLabel("read", 0.99)
    .addLabel("turn", 1.1625)
    .addLabel("occluded", 1.4385)
    .addLabel("knowledge", 1.68)
    .to(clock, { time: 1.68, duration: 1.68 }, 0)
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
    .fromTo(".shade", { opacity: 0.32 }, { opacity: 0, duration: 0.26 }, 0.6);
  return () => {
    warmup.disconnect();
    passage.classList.remove("guided", "moving");
    for (const node of [porch, front, hall, frame, wall, corner, next]) {
      node.hidden = false;
      node.style.removeProperty("transform");
      node.style.removeProperty("visibility");
      node.style.removeProperty("opacity");
    }
  };
}

// A lintel travels with each native section boundary. It overlaps both
// environments so that a background never needs to slide past its edge.
export function connectRooms() {
  const lintels = gsap.utils.toArray<HTMLElement>(".lintel");
  lintels.forEach((beam) => {
    const room = beam.nextElementSibling!;
    const backdrop = room.querySelector(".arcade,.chamber-wings,.screen");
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
