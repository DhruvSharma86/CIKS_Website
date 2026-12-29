import { createTable } from "./table";
import * as T from "three";
import { library } from "../data/animation";
import { materials, illuminate, positionCamera, ease, pose } from "./room";
import { buildBook } from "./book";

export async function createScene(
  canvas: HTMLCanvasElement,
  painting: HTMLElement,
) {
  const study = new Image();
  study.src = new URL("../art/study.webp", import.meta.url).href;
  const [art, table] = await Promise.all([
    materials(),
    createTable(
      painting.parentElement!.querySelector<HTMLCanvasElement>(
        ".table-surface",
      )!,
    ),
    study.decode(),
    document.fonts.load("600 44px Cormorant Garamond", "Vijñāna"),
  ]);
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: true,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(50, 1, 0.03, 30);

  illuminate(scene);
  const book = buildBook(scene, art);
  let last = "",
    lastCamera = "";
  function resize(w: number, h: number) {
    last = lastCamera = "";
    camera.aspect = w / h;
    table.resize(camera.aspect);

    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        library.pixelRatio,
        Math.sqrt(2100000 / (w * h)),
      ),
    );
    renderer.setSize(w, h, false);
  }
  function draw(t: number, chapter: number, selected: number) {
    const open = ease(library.open, t) * (1 - ease(library.close, t));
    const view = pose(t);
    const key = [
      view.pan,
      view.move,
      view.entry,
      open,
      chapter,
      selected,
    ].join();
    if (key === last) return;
    last = key;
    const cameraKey = [view.pan, view.move, view.entry, open].join();
    if (cameraKey !== lastCamera) {
      positionCamera(camera, painting, view, open);
      table.render(renderer, camera);
      lastCamera = cameraKey;
    }
    book(open, chapter, selected);
    renderer.render(scene, camera);
  }
  function dispose() {
    scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        for (const m of [o.material].flat()) {
          m.map?.dispose();
          m.dispose();
        }
      }
    });
    for (const item of Object.values(art))
      if (item instanceof T.Texture) item.dispose();
    table.dispose();
    renderer.dispose();
  }
  return { resize, draw, dispose };
}
