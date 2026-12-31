import { halfDepth, readingDistance, readingScale, boardWidth } from "./layout";
import * as T from "three";
import { logos } from "../data/assets";
import { library, study } from "../data/animation";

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
  mat: T.Material,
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

export async function materials() {
  const loader = new T.TextureLoader();
  async function load(url: string) {
    const map = await loader.loadAsync(url);
    map.colorSpace = T.SRGBColorSpace;
    return map;
  }
  const [logo, paper] = await Promise.all([
    load(import.meta.env.BASE_URL + logos.centre),
    load(new URL("../materials/plaster-540.webp", import.meta.url).href),
  ]);
  return { logo, paper };
}
export type Materials = Awaited<ReturnType<typeof materials>>;
export function ease(range: readonly [number, number], t: number) {
  const u = T.MathUtils.clamp((t - range[0]) / (range[1] - range[0]), 0, 1);
  return u * u * (3 - 2 * u);
}

export function illuminate(scene: T.Scene) {
  scene.add(new T.HemisphereLight(0xfff4df, 0xe0b992, 1.45));
  const sun = new T.DirectionalLight(0xffecd7, 2.05);
  sun.position.set(-3, 6, 2);
  scene.add(sun);
}
const mix = T.MathUtils.lerp;
let lastRise = -1;
export function pose(t: number) {
  const pan = ease(library.wall, t);
  const move = ease(library.approach, t);
  return { pan, move, entry: ease(library.enter, t) };
}
// The illustration and its buttons share one pixel space. The perspective
// camera's principal point follows the very same desk anchor in screen space.
export function positionCamera(
  camera: T.PerspectiveCamera,
  painting: HTMLElement,
  view: ReturnType<typeof pose>,
  open: number,
  w: number,
  h: number,
) {
  const { pan, move, entry } = view;
  const { width, height, deskX, deskY, frameX } = study;
  const base = Math.max(w / width, h / height);
  const halfW = w / (2 * base),
    halfH = h / (2 * base);
  const clamp = T.MathUtils.clamp;
  const safeTop = (w <= 1200 ? 72 : 86) + 18;
  const safeBottom = 22;
  const usableH = Math.max(240, h - safeTop - safeBottom);
  const frameSpan = study.frames[2].y - study.frames[0].y + study.frameHeight;
  const frameScale = Math.min(
    1,
    ((w - 36) / base) / (study.frameWidth + 16),
    ((usableH - 16) / base) / frameSpan,
  );
  painting.style.setProperty("--frame-scale", String(frameScale));
  const scaledHalfFrameW = (study.frameWidth * frameScale) / 2;
  const minRightMargin = 24 / base;
  const wallX = clamp(
    Math.max(width / 2, frameX + scaledHalfFrameW + minRightMargin - halfW),
    halfW,
    width - halfW,
  );
  const safeCenterOffset = ((safeTop - safeBottom) / 2) / base;
  const wallY = clamp(
    study.frames[1].y - safeCenterOffset,
    halfH,
    height - halfH,
  );
  const startX = clamp(785, halfW, width - halfW);
  const centerX = mix(startX, wallX, pan);
  const centerY = wallY;
  const approach = ease([0, 0.85], move);
  const tilt = ease([0.31, 1], move);
  const pixels = mix(
    base * 150 * (0.97 + 0.03 * entry),
    readingScale(w, h),
    move ** 1.45,
  );
  const zoom = mix(
    base * (1 + move ** 1.6 * 3),
    Math.max(w / 240, h / 320),
    tilt,
  );
  const x = clamp(
    w / 2 + (deskX - centerX) * base * (1 - approach),
    w - (width - deskX) * zoom,
    deskX * zoom,
  );
  const y = clamp(
    h / 2 + (deskY - centerY) * base * (1 - approach),
    h - (height - deskY) * zoom,
    deskY * zoom,
  );
  const rise = (tilt * Math.max(h * 0.61, pixels * 0.8)) / zoom;
  // Split the illustration at the front lip. Its near edge moves down
  // and widens as the lamp and manuscripts recede with the wall.
  if (rise !== lastRise) {
    lastRise = rise;
    painting.style.setProperty("--rise", rise + "px");
    painting.style.setProperty("--splay", rise * 0.42 + "px");
    painting.style.setProperty("--lip-scale", String(1 + (rise * 0.42) / 189));
  }
  painting.style.transform =
    "translate3d(" +
    (x - deskX * zoom) +
    "px," +
    (y - deskY * zoom) +
    "px,0) scale(" +
    zoom +
    ")";
  // A low oblique view matches the perspective of the reading table.
  const pitch = mix(Math.asin(0.269), Math.PI / 2, tilt);
  const distance = mix(6.6, readingDistance, move);
  const lateral = distance * 0.216 * (1 - tilt);
  const cx = (boardWidth / 2) * (1 - ease([0.25, 1], open));
  camera.position.set(
    cx + lateral,
    halfDepth * tilt + distance * Math.sin(pitch),
    distance * Math.cos(pitch),
  );
  camera.rotation.x = -pitch;
  camera.fov = (2 * Math.atan(h / (2 * distance * pixels)) * 180) / Math.PI;
  camera.setViewOffset(w, h, w / 2 - x - lateral * pixels, h / 2 - y, w, h);
  // Before tilt the desk shows only through the cutout in .study-rear.
  // Include the painted seam, converting CSS coordinates to WebGL bottom-left.
  if (!rise) {
    const left = Math.max(0, Math.floor(x + (530 - deskX) * zoom));
    const right = Math.min(w, Math.ceil(x + (924 - deskX) * zoom));
    const bottom = Math.max(0, Math.floor(h - y - (714 - deskY) * zoom));
    const top = Math.min(h, Math.ceil(h - y - (640 - deskY) * zoom));
    return new T.Vector4(left, bottom, right - left, top - bottom);
  }
}
