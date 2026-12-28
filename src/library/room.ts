import * as T from "three";
import { logos } from "../data/assets";
import { library } from "../data/animation";

export function surface(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d")!;
}
export function texture(c: CanvasRenderingContext2D) {
  const map = new T.CanvasTexture(c.canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
export function box(
  parent: T.Object3D,
  mat: T.Material | T.Material[],
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
) {
  const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
export function shadow(
  parent: T.Object3D,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
) {
  const c = surface(256, 256);
  c.filter = "blur(9px)";
  c.fillStyle = "#1b0903";
  c.fillRect(23, 23, 210, 210);
  const mesh = new T.Mesh(
    new T.PlaneGeometry(w * 1.24, h * 1.24),
    new T.MeshBasicMaterial({
      map: texture(c),
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

// The release fallback draws shelves instead of bundling unapproved studies.
function shelving() {
  const c = surface(1600, 640);
  c.fillStyle = "#331a10";
  c.fillRect(0, 0, 1600, 640);
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < 106; j++) {
      const x = j * 15,
        y = (i + 1) * 106,
        h = 52 + ((j * 37 + i * 17) % 39);
      c.fillStyle = ["#8f462c", "#693322", "#af783e", "#484435", "#845024"][
        (i + j * 7) % 5
      ];
      c.fillRect(x, y - h, 14, h);
      c.fillStyle = "#d39a50";
      c.fillRect(x, y - 17, 14, 3);
    }
    c.fillStyle = "#502510";
    c.fillRect(0, i * 106, 1600, 10);
  }
  for (let x = 0; x < 1600; x += 200) {
    c.fillStyle = "#532511";
    c.fillRect(x, 0, 20, 640);
    c.fillStyle = "#af733d";
    c.fillRect(x, 0, 3, 640);
  }
  return texture(c);
}
export async function materials() {
  const loader = new T.TextureLoader();
  const image = async (url: string) => {
    const t = await loader.loadAsync(url);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  const art =
    import.meta.env.DEV || import.meta.env.MODE === "review"
      ? await import("./review")
      : null;
  const [shelves, wood, logo, paper, stone] = await Promise.all([
    art ? image(art.shelves) : shelving(),
    art
      ? image(art.wood)
      : image(new URL("../materials/plaster.webp", import.meta.url).href),
    image(import.meta.env.BASE_URL + logos.centre),
    image(new URL("../materials/plaster.webp", import.meta.url).href),
    image(new URL("../materials/blocks.webp", import.meta.url).href),
  ]);
  return { shelves, wood, logo, paper, stone, review: !!art };
}
export type Materials = Awaited<ReturnType<typeof materials>>;
export function furnish(scene: T.Scene, art: Materials) {
  const wood = new T.MeshLambertMaterial({
    map: art.wood,
    color: art.review ? 0x995941 : 0x683523,
  });
  const trim = new T.MeshLambertMaterial({ color: 0xb8803d });
  const table = new T.MeshLambertMaterial({
    map: art.wood,
    color: art.review ? 0xc18a62 : 0x99522f,
  });
  const wall = new T.MeshBasicMaterial({ map: art.shelves, color: 0xe7d5c6 });
  const side = new T.MeshBasicMaterial({ map: art.shelves, color: 0xbfa592 });
  box(scene, wall, 10, 4.1, 0.1, 0, 1.05, -4.05);
  for (const s of [-1, 1]) {
    box(scene, side, 0.1, 4.1, 11, s * 5, 1.05, 1.45);
    for (const z of [-3.6, 0, 3.6]) {
      box(scene, wood, 0.32, 4, 0.32, 4 * s, 1, z);
      for (const y of [-0.88, 2.81])
        box(scene, wood, 0.55, 0.34, 0.55, 4 * s, y, z);
    }
  }
  const floor = art.stone;
  floor.wrapS = floor.wrapT = T.RepeatWrapping;
  floor.repeat.set(2.3, 2.2);
  box(
    scene,
    new T.MeshLambertMaterial({ map: floor, color: 0xc8af91 }),
    10,
    0.06,
    12,
    0,
    -1.03,
    2,
  );
  for (let i = -4; i < 7; i++) box(scene, wood, 10, 0.18, 0.24, 0, 2.94, i);
  box(scene, wood, 10, 0.1, 12, 0, 3.07, 2);
  shadow(scene, 3.9, 2.4, 0.08, -0.997, 0.03);
  const top = box(scene, table, 3.3, 0.108, 2, 0, -0.054, 0);
  box(scene, trim, 3.31, 0.011, 2.01, 0, -0.051, 0);
  box(scene, wood, 3.18, 0.14, 1.87, 0, -0.17, 0);
  for (const x of [-1.45, 1.45])
    for (const z of [-0.79, 0.79]) {
      const lathe = new T.LatheGeometry(
        [
          [0.12, -1],
          [0.12, -0.94],
          [0.08, -0.9],
          [0.12, -0.8],
          [0.069, -0.68],
          [0.095, -0.43],
          [0.14, -0.35],
          [0.12, -0.2],
        ].map(([r, h]) => new T.Vector2(r, h)),
        16,
      );
      const leg = new T.Mesh(lathe, wood);
      leg.position.set(x, 0, z);
      scene.add(leg);
      shadow(scene, 0.42, 0.39, x, -0.995, z);
    }
  // Narrow brass inlay follows the actual perimeter of the writing surface.
  for (const s of [-1, 1]) {
    box(scene, trim, 3.08, 0.001, 0.006, 0, 0.001, s * 0.89);
    box(scene, trim, 0.006, 0.001, 1.78, s * 1.54, 0.001, 0);
  }
  scene.add(new T.HemisphereLight(0xfff4df, 0xe0b992, 1.45));
  const sun = new T.DirectionalLight(0xffecd7, 2.05);
  sun.position.set(-3, 6, 2);
  scene.add(sun);
  return (aspect: number) => {
    top.scale.z = Math.max(1, 0.68 / aspect);
    top.scale.x = Math.max(1, 0.34 * aspect);
  };
}
export function ease(range: readonly [number, number], t: number) {
  const u = T.MathUtils.clamp((t - range[0]) / (range[1] - range[0]), 0, 1);
  return u * u * (3 - 2 * u);
}
export function positionCamera(
  camera: T.PerspectiveCamera,
  t: number,
  open: number,
) {
  const enter = ease(library.enter, t),
    move = ease(library.approach, t) * (1 - ease(library.withdraw, t) * 0.86);
  const tilt = ease([0.22, 1], move);
  const a = camera.aspect;
  const fit = Math.max(1.05, 1.29 / a);
  const distance = 2.35;
  const fov = (2 * Math.atan(fit / (2 * distance)) * 180) / Math.PI;
  const x = 0.26 * move * (1 - open);
  camera.fov = T.MathUtils.lerp(51, fov, tilt);
  camera.position.set(
    x,
    1.07 + (distance + 0.09 - 1.07) * tilt,
    (7.3 - enter * 1.7) * (1 - move),
  );
  camera.up.set(0, 1 - tilt, -tilt);
  camera.lookAt(x, 0.09 + 0.15 * (1 - move), 0);
  camera.updateProjectionMatrix();
}
