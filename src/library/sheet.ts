import * as T from "three";
import { library } from "../data/animation";

// Integrate a unit tangent across the width, so bending preserves arc length.
// Both surfaces share positions. The reverse ink reads from fore-edge to gutter.
export function sheet(
  scene: T.Scene,
  front: T.Texture,
  back: T.Texture,
  order: number,
) {
  const n = library.subdivisions,
    rows = 12;
  const geo = new T.PlaneGeometry(0.51, 0.688, n, rows);
  const positions = geo.getAttribute("position");
  const colors = new T.BufferAttribute(
    new Float32Array(positions.count * 3),
    3,
  );
  geo.setAttribute("color", colors);
  back.repeat.x = -1;
  back.offset.x = 1;
  const face = new T.MeshStandardMaterial({
    map: front,
    side: T.FrontSide,
    vertexColors: true,
  });
  const reverse = new T.MeshStandardMaterial({
    map: back,
    side: T.BackSide,
    vertexColors: true,
  });
  scene.add(new T.Mesh(geo, face), new T.Mesh(geo, reverse));
  const width = 0.51 / n;
  function bend(progress: number, shade: number) {
    const lift = Math.sin(progress * Math.PI);
    const angle = progress * Math.PI;
    const axis = 0.097 - order * 0.003;
    for (let row = 0; row <= rows; row++) {
      const v = row / rows;
      let x = 0.006,
        y = axis;
      for (let col = 0; col <= n; col++) {
        const u = col / n;
        if (col) {
          const tangent =
            angle + lift * (0.85 * (2 * u - 1) + 0.16 * (v - 0.5));
          x += width * Math.cos(tangent);
          y += width * Math.sin(tangent);
        }
        const i = row * (n + 1) + col;
        const drop =
          (0.073 - order * 0.009) * progress ** 4 * (1 - Math.exp(-u * 11));
        positions.setXYZ(
          i,
          x,
          y - drop + 0.005 * Math.sin(u * Math.PI),
          0.688 * (v - 0.5),
        );
        const tone =
          1 -
          0.27 * Math.exp(-u * 17) -
          0.31 *
            Math.exp(-((u - Math.abs(Math.cos(shade * Math.PI))) ** 2) / 0.09) *
            Math.sin(shade * Math.PI);
        colors.setXYZ(i, tone, tone, tone);
      }
    }
    colors.needsUpdate = positions.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }
  return { bend, reverse, face };
}
