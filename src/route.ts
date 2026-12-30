import { portraits } from "./portraits";
import { library as path } from "./data/animation";
import { chessLeadership, chessScene, type CameraTarget } from "./data/chess";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(t: number, a: number, b: number) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}

const boardSwitch = (path.toBoard[0] + path.toBoard[1]) / 2;

const boardWidth = (w: number, h: number) =>
  Math.max(w, Math.min((h * 16) / 9, w * 3.4));

function board(section: HTMLElement, signal: AbortSignal) {
  const world = section.querySelector<HTMLElement>(".chess-world")!;
  const intro = section.querySelector<HTMLElement>(".chess-intro-overlay")!;
  const panels = Array.from(
    section.querySelectorAll<HTMLElement>(".chess-profile-slot"),
  );
  const markers = section.querySelectorAll<HTMLElement>(".chess-marker");
  let selected = -1,
    selectedAt = 0,
    time = 0;
  markers.forEach((marker, i) =>
    marker.addEventListener(
      "click",
      () => {
        selected = selected === i ? -1 : i;
        selectedAt = time;
        showDetails();
      },
      { signal },
    ),
  );
  section.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Escape") {
        selected = -1;
        showDetails();
      }
    },
    { signal },
  );
  let lastIntroOpacity = "",
    lastWorldTransform = "";
  const lastPanelShow = panels.map(() => -1);
  const lastPanelY = panels.map(() => NaN);
  function showDetails() {
    const clock = (time - path.leaders) / path.leaderStep;
    const direct = selected !== -1;
    section.classList.toggle("picked", direct);
    const introOpacity = String(
      direct ? 0 : 1 - ease(time, path.leaders - 0.09, path.leaders + 0.21),
    );
    if (introOpacity !== lastIntroOpacity) {
      lastIntroOpacity = introOpacity;
      intro.style.opacity = introOpacity;
    }
    panels.forEach((panel, i) => {
      const local = clock - i;
      const show = direct
        ? Number(i === selected)
        : ease(local, 0.29, 0.55) * (1 - ease(local, 0.95, 1.2));
      const y = (1 - show) * (local < 0.7 ? 14 : -12);
      if (show !== lastPanelShow[i]) {
        lastPanelShow[i] = show;
        panel.style.opacity = String(show);
        if (panel.inert !== (show === 0)) panel.inert = show === 0;
      }
      if (y !== lastPanelY[i]) {
        lastPanelY[i] = y;
        panel.style.transform = "translate3d(0," + y + "px,0)";
      }
      const pressed = String(i === selected);
      if (markers[i].getAttribute("aria-pressed") !== pressed)
        markers[i].setAttribute("aria-pressed", pressed);
      markers[i].classList.toggle("lit", show > 0.5);
    });
  }
  const view = (
    from: CameraTarget,
    to: CameraTarget,
    f: number,
    w: number,
    h: number,
  ) => {
    const zoom = mix(from.scale, to.scale, f);
    const scale = (1 + (zoom - 1) * (w <= 800 ? 0.68 : 0.88)) * 1.11;
    const width = boardWidth(w, h);
    const compact = w < 840 || h < 530;
    const actual = compact ? Math.min(scale, (w * 4.5) / width) : scale;
    const dx = width * actual,
      dy = (dx * 9) / 16;
    // Keep the entire front rank inside the portrait crop at the overview.
    const focus =
      mix(from.x, to.x, f) + (compact ? 2 * (1 - ease(zoom, 1.13, 1.8)) : 0);
    const limit = Math.max(0, (dx * 0.914 - w) / 2);
    const x = Math.min(limit, Math.max(-limit, (0.5 - focus / 100) * dx));
    const y =
      h * (h < 530 ? 0.245 : compact ? 0.32 : 0.4) -
      dy * (mix(from.y, to.y, f) / 100 + 0.1);
    const nextTransform =
      "translate3d(-50%,0,0) translate3d(" +
      x +
      "px," +
      y +
      "px,0) scale(" +
      actual +
      ")";
    if (nextTransform !== lastWorldTransform) {
      lastWorldTransform = nextTransform;
      world.style.transform = nextTransform;
    }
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
    const f = ease(clock - slot, 0, w <= 800 ? 0.68 : 0.58);
    if (slot < 0)
      view(
        establish,
        { ...establish, scale: 1.13 },
        ease(t, boardSwitch, path.toBoard[1] + 0.06),
        w,
        h,
      );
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
    time = t;
    if (Math.abs(t - selectedAt) > 0.08) selected = -1;
    showDetails();
  };
}

// Native fragment targets live on the scroll rail, outside the transformed
// stage. Restore their IDs to the static content on teardown.
export function rooms(root: HTMLElement) {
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

    content.removeAttribute("id");
    anchor.id = id;
    root.append(anchor);
    return { content, anchor };
  });
  const drape = find(".drape");
  const controller = new AbortController();
  const chess = board(sections[1], controller.signal);
  const world = find(".chess-world");
  const gallery = portraits(sections[2], controller.signal);
  let width = 0,
    height = 0,
    previous = -1,
    lastAboutOpacity = "",
    lastGather = "";
  function resize(w: number, h: number) {
    if (width === w && height === h) return;
    const end = path.astra;
    for (const { anchor } of rail) {
      const id = anchor.id as "about" | "leadership" | "astra";
      anchor.style.top = `calc(var(--travel) * ${path[id] / end})`;
    }
    root.style.setProperty("--intro", String(path.vision / end));
    root.style.setProperty("--syllabus", String(path.syllabus / end));
    world.style.width = boardWidth(w, h) + "px";
    width = w;
    height = h;
    gallery.resize(w, h);
  }
  function draw(t: number) {
    const v = ease(t, 0.91, 1.08) * (1 - ease(t, 1.34, 1.5));
    if (intro.hidden !== (v === 0)) intro.hidden = v === 0;
    const aboutOpacity = String(v);
    if (aboutOpacity !== lastAboutOpacity) {
      lastAboutOpacity = aboutOpacity;
      intro.style.opacity = aboutOpacity;
    }

    const curtain = (range: readonly [number, number]) => {
      const u = (t - range[0]) / (range[1] - range[0]);
      const edge = range === path.toBoard ? 0.5 : 0.46;
      return ease(u, 0, edge) - ease(u, 1 - edge, 1);
    };
    const current =
      t < boardSwitch ? 0 : t < (path.toWall[0] + path.toWall[1]) / 2 ? 1 : 2;
    const closure = curtain(path.toBoard) + curtain(path.toWall);
    const amount = mix(current === 2 ? 0.17 : 0, 1, closure);
    if (drape.hidden !== (amount === 0)) drape.hidden = amount === 0;
    const gather = String(amount);
    if (gather !== lastGather) {
      lastGather = gather;
      drape.style.setProperty("--gather", gather);
    }
    for (const [i, el] of sections.entries()) {
      el.style.visibility = i === current ? "visible" : "hidden";
      const inactive = i !== current || (i !== 0 && closure > 0.25);
      if (el.inert !== inactive) el.inert = inactive;
    }
    if (current !== 1 && previous === 1) chess(boardSwitch, width, height);
    previous = current;
    if (current === 1) chess(t, width, height);
    if (current !== 2) gallery.rest();
  }
  function dispose() {
    for (const { content, anchor } of rail) {
      content.id = anchor.id;
      anchor.remove();
    }
    intro.hidden = false;
    intro.style.opacity = "";
    controller.abort();
    gallery.dispose();
    sections[1].classList.remove("picked");
    for (const button of root.querySelectorAll(".chess-marker")) {
      button.removeAttribute("aria-pressed");
      button.classList.remove("lit");
    }
    root
      .querySelectorAll<HTMLElement>(".chess-profile-slot")
      .forEach((el) => (el.inert = false));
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
  return { resize, draw, dispose, rest: gallery.rest };
}
