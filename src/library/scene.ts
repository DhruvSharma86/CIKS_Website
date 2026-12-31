import { lightweight } from "../quality";
import { createTable } from "./table";
import * as T from "three";
import { library } from "../data/animation";
import { materials, illuminate, positionCamera, ease, pose } from "./room";
import { paperWidth, readingScale } from "./layout";
import { buildBook } from "./book";

export async function createScene(
  canvas: HTMLCanvasElement,
  painting: HTMLElement,
) {
  const study = new Image();
  study.src = matchMedia("(max-width:800px)").matches
    ? new URL("../art/study-1200.webp", import.meta.url).href
    : new URL("../art/study.webp", import.meta.url).href;
  const volumes = new Image();
  volumes.src = new URL("../art/leather-volumes.webp", import.meta.url).href;
  const [art, table] = await Promise.all([
    materials(),
    createTable(
      painting.parentElement!.querySelector<HTMLCanvasElement>(
        ".table-surface",
      )!,
    ),
    study.decode(),
    volumes.decode(),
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
  const index = painting
    .closest(".facade")!
    .querySelector<HTMLElement>(".book-index")!;
  let last = "";
  let headerHeight = 0,
    width = 0,
    height = 0;
  function resize(w: number, h: number) {
    if (w === width && h === height) return;
    headerHeight = document.querySelector("header")?.offsetHeight ?? 0;
    width = w;
    height = h;
    last = "";
    index.style.setProperty(
      "--spread",
      2 * paperWidth * readingScale(w, h) + "px",
    );
    camera.aspect = w / h;
    table.resize(camera.aspect);

    renderer.setPixelRatio(
      Math.min(
        lightweight ? 1 : devicePixelRatio,
        w <= 800 ? 1.35 : library.pixelRatio,
        Math.sqrt(
          (lightweight ? 600000 : w <= 800 ? 680000 : 1550000) / (w * h),
        ),
      ),
    );
    renderer.setSize(w, h, false);
  }
  function draw(t: number) {
    const open = ease(library.open, t) * (1 - ease(library.close, t));
    const view = pose(t);
    const key = [view.pan, view.move, view.entry, open].join();
    if (key === last) return;
    last = key;
    const bounds = positionCamera(
      camera,
      painting,
      view,
      open,
      width,
      height,
      headerHeight,
    );
    table.render(renderer, camera, bounds);
    book.pose(open);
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
  function turn(progress: number) {
    book.turn(progress);
    renderer.render(scene, camera);
  }
  return { resize, draw, turn, dispose };
}
