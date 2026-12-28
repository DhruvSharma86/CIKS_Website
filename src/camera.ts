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

type Pose = {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  scale: number;
};
function view(
  target: HTMLElement,
  pose: Pose,
  perspective: number,
  angle = 0,
  overscan = 1,
) {
  const { x, y, z, yaw, pitch, scale } = pose;
  target.style.transform = `perspective(${perspective}px) translate3d(${-x}px,${-y}px,${perspective}px) rotateX(${pitch}deg) rotateY(${yaw - angle}deg) translateZ(${z - perspective}px) scale(${scale}) scaleY(${overscan})`;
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
  const bays = Array.from(next.querySelectorAll<HTMLElement>(".bay"));
  const pose: Pose = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, scale: 1 };
  const clock = { time: 0 };
  let width = 0,
    angle = 0,
    focal = 0;
  const paint = () => {
    const t = clock.time;
    const z = forward(t);
    near(z);
    threshold(z);
    room(z);
    frame.style.transform = "scale(" + ((2.55 - z) / (1.95 - z)) * 0.568 + ")";
    const u = gsap.utils.clamp(0, 1, (t - 1.12) / 0.56);
    const turn = u * u * (3 - 2 * u);
    pose.yaw = angle * turn;
    // Rotate two neighboring walls around the viewer. The corner column
    // covers their shared edge and travels slightly closer to the eye.
    const cover = 1 + 0.11 * Math.sin(Math.PI * turn);
    wall.style.opacity = turn === 1 ? "0" : "";
    next.style.visibility = turn === 0 ? "hidden" : "";
    if (turn === 0) wall.style.transform = "none";
    else view(wall, pose, focal, 0, cover);
    if (turn > 0) view(next, pose, focal, angle, cover);
    const edge = Math.tan(((angle / 2 - pose.yaw) * Math.PI) / 180) * focal;
    corner.style.transform =
      "translateX(-50%) translateX(" + edge * 1.45 + "px)";
    bays.forEach((bay, i) => {
      const depth = 1 + i * 0.48 - 0.29 * turn;
      bay.style.transform =
        "translateX(" +
        ((1 - turn) * -10) / depth +
        "%) scale(" +
        1 / depth +
        ")";
    });
  };
  const measure = () => {
    width = stage.clientWidth;
    angle = width <= 800 ? 26 : width < 1100 ? 35 : 46;
    focal = width / (2 * Math.tan((angle * Math.PI) / 360));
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
      scrub: 0.65,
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
    .addLabel("turn", 1.12)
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
    for (const node of [
      porch,
      front,
      hall,
      frame,
      wall,
      corner,
      next,
      ...bays,
    ]) {
      node.hidden = false;
      node.style.removeProperty("transform");
      node.style.removeProperty("visibility");
    }
  };
}

// Beyond the hall use short, overlapping camera moves as rooms enter normal flow.
export function connectRooms() {
  const narrow = () => window.innerWidth < 801;
  function chapter(
    target: string,
    background: string,
    foreground: string,
    direction: number,
  ) {
    const shot = { x: 0, y: 0, z: 0, yaw: 0, pitch: 0, scale: 1 };
    const wall = document.querySelector<HTMLElement>(background)!;
    const posts = document.querySelector<HTMLElement>(foreground)!;
    let w = innerWidth;
    const render = () => {
      view(wall, shot, w * 1.7);
      posts.style.transform =
        "translate3d(" +
        -shot.x * 2.4 +
        "px,0,0) scale(" +
        (1 + Math.abs(shot.x) / w) +
        ")";
    };
    gsap
      .timeline({
        onUpdate: render,
        scrollTrigger: {
          trigger: target,
          start: "top bottom",
          end: "top 13%",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onRefresh: () => {
            w = innerWidth;
            render();
          },
        },
      })
      .addLabel(target.slice(1))
      .fromTo(
        shot,
        {
          x: () => direction * innerWidth * (narrow() ? 0.035 : 0.08),
          yaw: () => direction * (narrow() ? 4 : 11),
          z: () => -innerWidth * 0.13,
        },
        { x: 0, yaw: 0, z: 0, duration: 1, ease: "sine.inOut" },
      );
  }
  chapter("#heritage", "#heritage .wrap", "#heritage .arcade", 1);
  chapter("#leadership", "#leadership .wrap", ".chamber-wings", -1);
  chapter("#astra", "#astra .wrap", "#astra .screen", 1);
  chapter("#contact", "#contact .wrap", "#contact .arcade", -1);
  gsap.fromTo(
    "#founders .profiles",
    { xPercent: -1.6, scale: 0.965 },
    {
      xPercent: 0,
      scale: 1,
      ease: "sine.out",
      scrollTrigger: {
        trigger: "#founders",
        start: "top bottom",
        end: "top 12%",
        scrub: 0.6,
      },
    },
  );
  return () =>
    document
      .querySelectorAll<HTMLElement>(
        "#heritage .wrap,#heritage .arcade,#leadership .wrap,.chamber-wings,#astra .wrap,#astra .screen,#contact .wrap,#contact .arcade",
      )
      .forEach((el) => el.style.removeProperty("transform"));
}
