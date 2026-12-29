import { library } from "./data/animation";

export function portraits(section: HTMLElement, signal: AbortSignal) {
  const viewport = section.querySelector<HTMLElement>(".portrait-window")!;
  const track = section.querySelector<HTMLElement>(".carriage")!;
  const output = section.querySelector("output")!;
  const [prev, next] = Array.from(section.querySelectorAll("button"));
  const count = track.querySelectorAll(".mount").length;
  let spacing = 0,
    height = 0,
    first = 0,
    index = -1,
    position = 0;
  let lastProgress = 0,
    manual = false,
    dragging = false;
  let origin = 0,
    start = 0,
    speed = 0,
    stamp = 0,
    previousX = 0;
  // A shared moving support excites equal-length pendulums. Integrate
  // the damped small-angle equation in seconds with bounded substeps.
  let angle = 0,
    omega = 0,
    last = 0,
    frame = 0,
    velocity = 0,
    delta = 0;
  function swing(now: number) {
    const dt = Math.max(0.008, Math.min(0.05, (now - last) / 1000));
    last = now;
    const speed = Math.max(-1, Math.min(1, delta / (height * dt * 4)));
    omega += (speed - velocity) * 0.88;
    velocity = speed;
    delta = 0;
    const n = Math.ceil(dt * 120);
    for (let i = 0; i < n; i++) {
      omega -= ((42 * angle + 4.2 * omega) * dt) / n;
      angle += (omega * dt) / n;
    }
    frame =
      Math.abs(angle) + Math.abs(omega) + Math.abs(speed) > 0.001
        ? requestAnimationFrame(swing)
        : 0;
    track.style.setProperty(
      "--swing",
      (frame ? 0.12 * Math.tanh(angle / 0.12) : 0) + "rad",
    );
  }
  function rest() {
    if (!frame && !delta) return;
    cancelAnimationFrame(frame);
    frame = omega = angle = velocity = delta = 0;
    track.style.removeProperty("--swing");
  }
  function update() {
    const x = viewport.scrollLeft;
    const change = position - x;
    position = x;
    if (!section.inert && change && Math.abs(change) < spacing * 2) {
      delta += change;
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(swing);
      }
    }
    const n = Math.min(count, Math.max(first, Math.round(x / spacing) + first));
    if (index !== n) {
      index = n;
      output.value = n ? n + " / " + count : "Vision";
      prev.disabled = n === first;
      next.disabled = n === count;
    }
  }
  const bound = (x: number) =>
    Math.min((count - first) * spacing, Math.max(0, x));
  function go(n: number) {
    manual = true;
    viewport.scrollTo({
      left: bound((n - first) * spacing),
      behavior: "smooth",
    });
  }
  prev.addEventListener("click", () => go(index - 1), { signal });
  next.addEventListener("click", () => go(index + 1), { signal });
  viewport.addEventListener("scroll", update, { signal, passive: true });
  viewport.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      manual = true;
      if (e.pointerType !== "mouse") return; // Native touch panning and momentum.
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      viewport.classList.add("dragging");
      start = viewport.scrollLeft;
      origin = previousX = e.clientX;
      stamp = e.timeStamp;
      speed = 0;
    },
    { signal },
  );
  viewport.addEventListener(
    "pointermove",
    (e) => {
      if (!dragging || !viewport.hasPointerCapture(e.pointerId)) return;
      const dt = Math.max(8, e.timeStamp - stamp);
      speed = 0.65 * speed + (0.35 * (previousX - e.clientX)) / dt;
      stamp = e.timeStamp;
      previousX = e.clientX;
      viewport.scrollLeft = bound(start + origin - e.clientX);
    },
    { signal },
  );
  viewport.addEventListener(
    "lostpointercapture",
    (e) => {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove("dragging");
      const glide =
        e.timeStamp - stamp < 90
          ? Math.max(-spacing, Math.min(spacing, speed * 135))
          : 0;
      go(first + Math.round((viewport.scrollLeft + glide) / spacing));
    },
    { signal },
  );
  function resize(w: number, h: number) {
    height = h;
    const mobile = w <= 800;
    const newSpacing = Math.min(w * 0.71, h * 0.46, 390);
    if (spacing === newSpacing && first === Number(mobile)) return;
    first = Number(mobile);
    spacing = newSpacing;
    section.style.setProperty("--bay", spacing + "px");
    viewport.scrollLeft = bound((index - first) * spacing);
    position = viewport.scrollLeft;
    update();
  }
  function draw(t: number) {
    if (first || dragging) return;
    const progress = Math.min(
      1,
      Math.max(
        0,
        (t - library.traverse[0]) / (library.traverse[1] - library.traverse[0]),
      ),
    );
    if (progress === lastProgress) return;
    // Resume vertical travel from the dragged position without snapping back.
    if (manual) {
      const advance = progress > lastProgress;
      const fraction =
        (progress - lastProgress) / ((advance ? 1 : 0) - lastProgress);
      viewport.scrollLeft =
        viewport.scrollLeft +
        ((advance ? count * spacing : 0) - viewport.scrollLeft) * fraction;
      if (progress === 0 || progress === 1) manual = false;
    } else viewport.scrollLeft = progress * count * spacing;
    lastProgress = progress;
  }
  function dispose() {
    rest();
    viewport.classList.remove("dragging");
    viewport.scrollLeft = 0;
  }
  return { resize, draw, rest, dispose };
}
