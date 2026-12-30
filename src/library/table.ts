import { lightweight } from "../quality";
import * as T from "three";
import { readingHeight } from "./layout";

// The carved apron and lamp remain in the illustration between the walnut
// and the volume. Use one WebGL context and project both passes with the
// same camera. Reuse the desk pass for every page turn and reading hold.
export async function createTable(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d")!;
  const loader = new T.TextureLoader();
  const compact = lightweight || matchMedia("(max-width:800px)").matches;
  const maps = await Promise.all([
    loader.loadAsync(
      new URL("../materials/walnut-1600.webp", import.meta.url).href,
    ),
    loader.loadAsync(
      compact
        ? new URL("../materials/normal-768.webp", import.meta.url).href
        : new URL("../materials/walnut-normal.webp", import.meta.url).href,
    ),
    loader.loadAsync(
      compact
        ? new URL("../materials/roughness-768.webp", import.meta.url).href
        : new URL("../materials/walnut-roughness.webp", import.meta.url).href,
    ),
  ]);
  const [map, normalMap, roughnessMap] = maps;
  map.colorSpace = T.SRGBColorSpace;
  const material = new T.MeshStandardMaterial({
    map,
    normalMap,
    roughnessMap,
    normalScale: new T.Vector2(0.24, 0.24),
    roughness: 0.89,
  });
  const scene = new T.Scene();
  const top = new T.Mesh(new T.PlaneGeometry(12, 12), material);
  top.rotation.x = -Math.PI / 2;
  scene.add(top, new T.HemisphereLight(0xfff6e9, 0xaf7550, 1.4));
  const windowLight = new T.PointLight(0xffedcd, 5.2);
  windowLight.position.set(-1.3, 1.65, -0.62);
  scene.add(windowLight);
  const sun = new T.DirectionalLight(0xffecd6, 1.1);
  sun.position.set(-3, 4, -1);
  scene.add(sun);
  function resize(aspect: number) {
    const height = readingHeight(aspect);
    for (const t of maps) {
      t.wrapS = t.wrapT = T.MirroredRepeatWrapping;
      t.repeat.set(
        12 / Math.max(2.95, height * aspect + 1),
        12 / Math.max(1.87, height + 0.45),
      );
      t.offset.set((1 - t.repeat.x) / 2, (1 - t.repeat.y) / 2);
    }
  }
  function render(
    renderer: T.WebGLRenderer,
    camera: T.PerspectiveCamera,
    bounds?: T.Vector4,
  ) {
    const src = renderer.domElement;
    if (canvas.width !== src.width || canvas.height !== src.height) {
      canvas.width = src.width;
      canvas.height = src.height;
    }
    if (bounds) {
      if (bounds.z <= 0 || bounds.w <= 0) return;
      renderer.setScissor(bounds);
      renderer.setScissorTest(true);
    }
    renderer.render(scene, camera);
    if (bounds) renderer.setScissorTest(false);
    context.globalCompositeOperation = "copy";
    context.drawImage(src, 0, 0);
  }
  function dispose() {
    top.geometry.dispose();
    material.dispose();
    maps.forEach((t) => t.dispose());
    canvas.width = canvas.height = 1;
  }
  return { render, resize, dispose };
}
