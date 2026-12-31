import * as T from "three";
import { paperWidth, paperLength } from "./layout";

// Integrate a unit tangent across the width, so bending preserves arc length.
// Both surfaces share positions. The reverse ink reads from fore-edge to gutter.
export function sheet(binding: T.Group, front: T.Texture, back: T.Texture) {
  const n = 80,
    rows = 12;
  const geo = new T.PlaneGeometry(paperWidth, paperLength, n, rows);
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
  binding.add(new T.Mesh(geo, face), new T.Mesh(geo, reverse));
  const width = paperWidth / n;
  for (let i = 0; i < positions.count; i++) {
    const tone = 1 - 0.27 * Math.exp((-(i % (n + 1)) / n) * 17);
    colors.setXYZ(i, tone, tone, tone);
  }
  function bend(progress: number) {
    const lift = Math.sin(progress * Math.PI);
    const angle = progress * Math.PI;
    for (let row = 0; row <= rows; row++) {
      const v = row / rows;
      let x = 0,
        y = 0;
      for (let col = 0; col <= n; col++) {
        const u = col / n;
        if (col) {
          const tangent =
            angle + lift * (0.85 * (2 * u - 1) + 0.16 * (v - 0.5));
          x += width * Math.cos(tangent);
          y += width * Math.sin(tangent);
        }
        const i = row * (n + 1) + col;
        // Both receiving stacks now meet the hinge at the same height.
        positions.setXYZ(
          i,
          x,
          y + (0.001 + 0.004 * lift) * Math.sin(u * Math.PI),
          paperLength * (v - 0.5),
        );
      }
    }
    positions.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }
  return bend;
}
