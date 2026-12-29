import { library as path } from "./data/animation";
import { chessLeadership, chessScene, type CameraTarget } from "./data/chess";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number, a: number, b: number) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}

const boardSwitch = (path.toBoard[0] + path.toBoard[1]) / 2;

function board(section: HTMLElement) {
  const world = section.querySelector<HTMLElement>(".chess-world")!;
  const intro = section.querySelector<HTMLElement>(".chess-intro-overlay")!;
  const panels = Array.from(
    section.querySelectorAll<HTMLElement>(".chess-profile-slot"),
  );
  const markers = section.querySelectorAll<HTMLElement>(".chess-marker");
  const view = (
    from: CameraTarget,
    to: CameraTarget,
    f: number,
    w: number,
    h: number,
  ) => {
    const scale = mix(from.scale, to.scale, f) * 1.11;
    const dx = Math.max(w, (h * 16) / 9) * scale;
    const dy = Math.max(h, (w * 9) / 16) * scale;
    const shift = (percent: number, size: number, screen: number) => {
      const limit = Math.max(0, (size * 0.914 - screen) / 2);
      return Math.min(limit, Math.max(-limit, (0.5 - percent / 100) * size));
    };
    world.style.width = dx / scale + "px";
    world.style.height = dy / scale + "px";
    world.style.transform = `translate(-50%, -50%) translate(${shift(mix(from.x, to.x, f), dx, w)}px,${shift(mix(from.y, to.y, f), dy, h)}px) scale(${scale})`;
  };
  return (t: number, w: number, h: number) => {
    const clock = (t - path.leaders) / path.leaderStep;
    const slot = Math.floor(clock);
    const { establish, pawnsOverview } = chessScene;
    const count = panels.length;
    const from =
      slot < 1
        ? { ...establish, scale: 1.13 }
        : chessLeadership[Math.min(count, slot) - 1].camera;
    const to =
      slot < 0 ? establish : (chessLeadership[slot]?.camera ?? pawnsOverview);
    const f = ease(clock - slot, 0, 0.49);
    if (slot < 0)
      view(establish, { ...establish, scale: 1.13 }, ease(t, boardSwitch, path.toBoard[1] + 0.06), w, h);
    else if (slot >= count) {
      if (clock < count + 0.42)
        view(from, pawnsOverview, ease(clock, count, count + 0.42), w, h);
      else
        view(
          pawnsOverview,
          establish,
          ease(clock, count + 0.42, count + 0.85),
          w,
          h,
        );
    } else view(from, to, f, w, h);
    intro.style.opacity = String(1 - ease(t, path.leaders - 0.09, path.leaders + 0.21));
    panels.forEach((panel, i) => {
      const local = clock - i;
      const show = ease(local, 0.29, 0.55) * (1 - ease(local, 0.95, 1.2));
      panel.style.opacity = String(show);
      panel.style.transform = `translateY(${(1 - show) * (local < 0.7 ? 14 : -12)}px)`;
      if (panel.inert !== (show === 0)) panel.inert = show === 0;
      markers[i].style.opacity = String(0.45 + show * 0.55);
      markers[i].style.transform = `scale(${1 + show * 0.25})`;
    });
  };
}

// Native fragment targets live on the scroll rail, outside the transformed
// stage. Restore their IDs to the static content on teardown.
export function rooms(root: HTMLElement, signal: AbortSignal) {
  const find = (s: string) => root.querySelector<HTMLElement>(s)!;
  const sections = [
    find(".reading-room"),
    find(".chess-section"),
    find(".students"),
  ];
  const intro = find(".introduction");
  const rail = (["about", "leadership", "astra"] as const).map((id) => {
    const content = find("#" + id);
    const anchor = document.createElement("div");
    anchor.className = "route-stop";
    anchor.style.top = `calc(var(--travel) * ${path[id] / path.end})`;
    content.removeAttribute("id");
    anchor.id = id;
    root.append(anchor);
    return { content, anchor };
  });
  const drape = find(".drape");
  const chess = board(sections[1]);
  const track = find(".carriage");
  const pictures = Array.from(track.querySelectorAll("button"));
  let width = 0,
    height = 0,
    spacing = 0,
    position = 0;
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
    const speed = clamp(0.5 + delta / (height * dt * 8)) * 2 - 1;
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
  function resize(w: number, h: number) {
    width = w;
    height = h;
    spacing = Math.min(w * 0.8, h * 0.55, 450);
    track.style.setProperty("--bay", spacing + "px");
  }
  track.addEventListener(
    "focusin",
    (event) => {
      const i = pictures.indexOf(event.target as HTMLButtonElement);
      if (i === -1) return;
      const r = pictures[i].closest(".mount")!.getBoundingClientRect();
      if (r.left >= width * 0.1 && r.right <= width * 0.9) return;
      const t = mix(...path.traverse, (i + 1) / pictures.length);
      const stage = find(".facade");
      const start =
        root.getBoundingClientRect().top +
        scrollY -
        parseFloat(getComputedStyle(stage).top);
      window.scrollTo({
        top: start + ((root.offsetHeight - stage.offsetHeight) * t) / path.end,
        behavior: "instant",
      });
    },
    { signal },
  );
  function draw(t: number) {
    const v = ease(t, 0.91, 1.08) * (1 - ease(t, 1.45, 1.65));
    if (intro.hidden !== (v === 0)) intro.hidden = v === 0;
    intro.style.opacity = String(v);

    const curtain = (range: readonly [number, number]) => {
      const u = (t - range[0]) / (range[1] - range[0]);
      const edge = range === path.toBoard ? 0.5 : 0.46;
      return ease(u, 0, edge) - ease(u, 1 - edge, 1);
    };
    const current =
      t < boardSwitch
        ? 0
        : t < (path.toWall[0] + path.toWall[1]) / 2
          ? 1
          : 2;
    const closure = curtain(path.toBoard) + curtain(path.toWall);
    const amount = mix(current === 2 ? 0.17 : 0, 1, closure);
    drape.hidden = amount === 0;
    drape.style.setProperty("--gather", String(amount));
    for (const [i, el] of sections.entries()) {
      el.style.visibility = i === current ? "visible" : "hidden";
      el.inert = i !== current || closure > 0.25;
    }
    if (current === 1) chess(t, width, height);
    const progress = clamp(
      (t - path.traverse[0]) / (path.traverse[1] - path.traverse[0]),
    );
    const next = -spacing * pictures.length * progress;
    if (current === 2) {
      if (Math.abs(next - position) < spacing * 2) {
        delta += next - position;
        if (delta && !frame) {
          last = performance.now();
          frame = requestAnimationFrame(swing);
        }
      }
      track.style.transform = `translate3d(${next}px,0,0)`;
    }
    position = next;
  }
  function dispose() {
    root.querySelector<HTMLDialogElement>(".students dialog")?.close();
    for (const { content, anchor } of rail) {
      content.id = anchor.id;
      anchor.remove();
    }
    intro.hidden = false;
    intro.style.opacity = "";
    cancelAnimationFrame(frame);
    track.removeAttribute("style");
    for (const el of [
      ...sections,
      ...root.querySelectorAll<HTMLElement>(
        ".chess-section [style]:not(.chess-marker)",
      ),
    ]) {
      el.removeAttribute("style");
      el.inert = false;
    }
  }
  return { resize, draw, dispose };
}
