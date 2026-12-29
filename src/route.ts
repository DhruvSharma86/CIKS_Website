import { library as path } from "./data/animation";
import { chessLeadership, chessScene, type CameraTarget } from "./data/chess";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number, a: number, b: number) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}

// Project a pair of adjoining walls around their shared vertical edge.
// The nearer lintel leaves the field of view before the stone arcade.
function passage(root: HTMLElement) {
  const shell = root.querySelector<HTMLElement>(".crossing")!;
  const wood = shell.querySelector<HTMLElement>(".timber-plane")!;
  const stone = shell.querySelector<HTMLElement>(".arc-plane")!;
  return (
    out: HTMLElement,
    into: HTMLElement,
    progress: number,
    width: number,
    index: number,
  ) => {
    const yaw = ease(progress, 0, 0.52);
    const depth = ease(progress, 0.32, 1);
    const edge = (1 - yaw) * width;
    const lens = Math.max(width * 1.18, 700);
    const turn = (x: number, angle: number) =>
      `translate3d(${x}px,0,0) perspective(${lens}px) rotateY(${angle}deg)`;
    out.style.transformOrigin = "right center";
    out.style.transform = turn(edge - width, yaw * 32);
    into.style.transformOrigin = "left center";
    shell.style.transform = into.style.transform = turn(
      edge - 1 + depth,
      -32 * (1 - yaw),
    );
    shell.dataset.crossing = String(index);
    const near = 1 / Math.max(0.36, 1 - depth * 1.43);
    const far = 1 / Math.max(0.19, 1 - depth * 0.81);
    wood.hidden = near > 2.12;
    stone.hidden = far > 4.5;
    wood.style.transform = `scale(${near})`;
    stone.style.transform = `scale(${far})`;
  };
}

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
      view(establish, { ...establish, scale: 1.13 }, ease(t, 7.03, 8.21), w, h);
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
    intro.style.opacity = String(ease(t, 8, 8.21) * (1 - ease(t, 8.61, 8.91)));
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
    find(".pawn-gallery-section"),
    find(".contact-room"),
  ];
  const intro = find(".introduction");
  const rail = (["about", "leadership", "founders", "contact"] as const).map(
    (id) => {
      const content = find("#" + id);
      const anchor = document.createElement("div");
      anchor.className = "route-stop";
      anchor.style.top = `calc(var(--travel) * ${path[id] / path.end})`;
      content.removeAttribute("id");
      anchor.id = id;
      root.append(anchor);
      return { content, anchor };
    },
  );
  const crossing = find(".crossing");
  const cross = passage(root);
  const chess = board(sections[1]);
  const contact = find(".contact-room .wrap");
  const wall = find(".gallery-wall");
  const track = find(".pawn-track");
  const entrances = [path.toBoard, path.toWall, path.toContact];
  const pictures = Array.from(track.querySelectorAll("button"));
  let width = 0,
    height = 0,
    range = 0;
  function resize(w: number, h: number) {
    width = w;
    height = h;
    const bay = Math.min(h * 0.54, w * 0.85, 470);
    const offset = w * 0.5;
    // Even the end portraits have room to sit inside the viewport.
    const base = offset - bay / 2;
    range = (pictures.length - 1) * bay;
    wall.style.setProperty("--bay", bay + "px");
    wall.style.setProperty("--margin", base + "px");
  }
  track.addEventListener(
    "focusin",
    (event) => {
      const i = pictures.indexOf(event.target as HTMLButtonElement);
      if (i === -1) return;
      const r = pictures[i].closest(".mount")!.getBoundingClientRect();
      if (r.left >= 0 && r.right <= width) return;
      const t = mix(...path.traverse, i / (pictures.length - 1));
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
    const active = entrances.findIndex(([, end]) => t < end);
    const current = active < 0 ? sections.length - 1 : active;
    const passing = active >= 0 && t >= entrances[active][0];
    if (crossing.hidden !== !passing) crossing.hidden = !passing;
    for (const [i, el] of sections.entries()) {
      const visible = i === current || (passing && i === current + 1);
      const visibility = visible ? "visible" : "hidden";
      if (el.style.visibility !== visibility) el.style.visibility = visibility;
      if (el.inert !== (!visible || passing)) el.inert = !visible || passing;
      if (!visible) continue;
      if (!passing) el.style.transform = "";
    }
    if (current === 1 || (current === 0 && passing)) chess(t, width, height);
    if (current >= 2) {
      contact.style.transform = `translateY(${(1 - ease(t, 19.61, 19.97)) * 95}vh)`;
    }
    if (current === 2 || (current === 1 && passing)) {
      const x = clamp(
        (t - path.traverse[0]) / (path.traverse[1] - path.traverse[0]),
      );
      wall.style.transform = `translate3d(${-x * range}px,0,0)`;
    }
    if (passing) {
      const [start, end] = entrances[current];
      cross(
        sections[current],
        sections[current + 1],
        (t - start) / (end - start),
        width,
        current,
      );
    }
  }
  function dispose() {
    root
      .querySelector<HTMLDialogElement>(".pawn-gallery-section dialog")
      ?.close();
    for (const { content, anchor } of rail) {
      content.id = anchor.id;
      anchor.remove();
    }
    intro.hidden = false;
    intro.style.opacity = "";
    contact.style.transform = "";
    for (const el of [
      ...sections,
      ...root.querySelectorAll<HTMLElement>(
        ".chess-section [style]:not(.chess-marker),.gallery-wall",
      ),
    ]) {
      el.removeAttribute("style");
      el.inert = false;
    }
  }
  return { resize, draw, dispose };
}
