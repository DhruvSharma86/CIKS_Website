import * as T from "three";
import { library } from "../data/animation";
import { materials, furnish, positionCamera, ease } from "./room";
import { buildBook } from "./book";

export async function createScene(canvas: HTMLCanvasElement) {
  const [art] = await Promise.all([
    materials(),
    document.fonts.load("600 44px Cormorant Garamond", "Vijñāna"),
  ]);
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(50, 1, 0.03, 30);
  scene.background = new T.Color(0x482413);
  const resizeTable = furnish(scene, art);
  const book = buildBook(scene, art);
  let last = "";
  function resize(w: number, h: number) {
    last = "";
    camera.aspect = w / h;
    resizeTable(camera.aspect);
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
    const turn = ease(library.turn, t);
    const key = [
      ease(library.enter, t),
      ease(library.approach, t),
      ease(library.withdraw, t),
      open,
      turn,
      chapter,
      selected,
    ].join();
    if (key === last) return;
    last = key;
    positionCamera(camera, t, open);
    book(open, turn, chapter, selected);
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
    renderer.dispose();
  }
  return { resize, draw, dispose };
}
