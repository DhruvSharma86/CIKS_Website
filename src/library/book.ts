import { boardWidth, halfDepth, paperLength, paperWidth } from "./layout";
import { sheet } from "./sheet";
import { print } from "./print";
import * as T from "three";
import { box, shadow, surface, texture, type Materials } from "./room";

function binding(art: Materials) {
  const c = surface(900, 1200);
  c.fillStyle = "#631822";
  c.fillRect(0, 0, 900, 1200);
  c.globalAlpha = 0.15;
  c.globalCompositeOperation = "multiply";
  c.drawImage(art.paper.image, 0, 0, 900, 1200);
  c.globalAlpha = 1;
  c.globalCompositeOperation = "source-over";
  c.strokeStyle = c.fillStyle = "#f5ce81";
  for (const pad of [28, 42, 51]) {
    c.lineWidth = pad === 42 ? 4 : 2;
    c.strokeRect(pad + 25, pad, 850 - 2 * pad, 1200 - 2 * pad);
  }
  c.fillStyle = "#3e0d15";
  c.fillRect(26, 0, 14, 1200);
  c.save();
  c.beginPath();
  c.arc(450, 382, 189, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = "#fff5dc";
  c.fillRect(260, 192, 380, 380);
  c.drawImage(art.logo.image, 262, 194, 376, 376);
  c.restore();
  c.fillStyle = "#ffe1a1";
  c.textAlign = "center";
  c.font = "600 104px 'Cormorant Garamond',serif";
  c.fillText("C I K S", 450, 722);
  c.font = "600 47px 'Cormorant Garamond',serif";
  c.fillText("Centre for Indian", 450, 826);
  c.fillText("Knowledge Systems", 450, 887);
  c.font = "26px serif";
  c.fillText("P A R U L   U N I V E R S I T Y", 450, 1010);
  return texture(c);
}
export function buildBook(scene: T.Scene, art: Materials) {
  const leather = new T.MeshStandardMaterial({ color: 0x60131c });
  const edges = surface(512, 100);
  edges.fillStyle = "#ebd2a0";
  edges.fillRect(0, 0, 512, 100);
  edges.fillStyle = "#ac865a";
  for (let i = 1; i < 100; i += 4) edges.fillRect(0, i, 512, 1);
  const pages = new T.MeshStandardMaterial({ map: texture(edges) });
  // Closed, the two equal sections sandwich the turning sheet. The
  // front section (board, block and endpaper) rotates as one about its
  // bound edge. Reflecting the lower section puts both boards on the desk
  // at full extension, without translating the hinge.
  const bindingRoot = new T.Group();
  bindingRoot.position.y = halfDepth;
  scene.add(bindingRoot);
  const seam = new T.Mesh(
    new T.CylinderGeometry(0.0025, 0.0025, 0.72, 12),
    leather,
  );
  seam.rotation.x = Math.PI / 2;
  bindingRoot.add(seam);
  const front = new T.Group();
  bindingRoot.add(front);
  const boardThickness = 0.016;
  const stackDepth = halfDepth - boardThickness - 0.004;
  function section(parent: T.Group, side: 1 | -1, ink: T.Texture) {
    box(
      parent,
      leather,
      boardWidth,
      boardThickness,
      0.72,
      boardWidth / 2,
      side * (halfDepth - boardThickness / 2),
      0,
    );
    box(
      parent,
      leather,
      0.011,
      stackDepth + 0.002,
      0.72,
      0.0055,
      (side * (halfDepth - boardThickness + 0.002)) / 2,
      0,
    );
    box(
      parent,
      pages,
      paperWidth - 0.011,
      stackDepth,
      paperLength,
      (paperWidth + 0.011) / 2,
      side * (stackDepth / 2 + 0.004),
      0,
    );
    const g = new T.PlaneGeometry(paperWidth, paperLength, 48, 1);
    if (side === 1) g.rotateY(Math.PI);
    g.rotateX(-Math.PI / 2);
    g.translate(paperWidth / 2, 0, 0);
    const points = g.getAttribute("position");
    for (let i = 0; i < points.count; i++) {
      const u = points.getX(i) / paperWidth;
      points.setY(
        i,
        side *
          (0.003 - 0.001 * Math.sin(Math.PI * u)) *
          (1 - Math.exp(-u * 38)),
      );
    }
    g.computeVertexNormals();
    const face = new T.Mesh(
      g,
      new T.MeshStandardMaterial({ map: ink, roughness: 1 }),
    );
    parent.add(face);
    return face;
  }
  const left = section(front, 1, print(art, "indexLeft"));
  const detail = section(bindingRoot, -1, print(art, "detail"));
  const cover = new T.Mesh(
    new T.PlaneGeometry(boardWidth, 0.72),
    new T.MeshBasicMaterial({ map: binding(art) }),
  );
  cover.rotation.x = -Math.PI / 2;
  cover.position.set(boardWidth / 2, halfDepth + 0.00025, 0);
  front.add(cover);
  shadow(scene, 0.56, 0.755, 0.285, 0.0007, 0.012);
  const movingShadow = shadow(scene, 0.55, 0.755, 0, 0.0009, 0.012);
  // Carry the turning sheet's moving shadow onto the inside board now
  // that the left index is printed here instead of on a second leaf.
  const uv = left.geometry.getAttribute("uv");
  const tint = new T.BufferAttribute(new Float32Array(uv.count * 3), 3);
  left.geometry.setAttribute("color", tint);
  left.material.vertexColors = true;
  const leaf = sheet(
    bindingRoot,
    print(art, "indexRight"),
    print(art, "chapter"),
  );
  let printed = 0;
  return (open: number, chapter: number, selected: number) => {
    if (printed !== selected) {
      printed = selected;
      const back = print(art, "chapter", selected);
      back.repeat.x = -1;
      back.offset.x = 1;
      leaf.reverse.map?.dispose();
      leaf.reverse.map = back;
      detail.material.map?.dispose();
      detail.material.map = print(art, "detail", selected);
    }
    front.rotation.z = open * Math.PI;
    const reach = Math.min(0, Math.cos(front.rotation.z));
    movingShadow.position.x = (reach * boardWidth) / 2 + 0.009;
    movingShadow.scale.x = Math.max(0.04, -reach);
    movingShadow.material.opacity = 0.72 * reach * reach;
    const shadowCenter = Math.abs(Math.cos(chapter * Math.PI));
    for (let i = 0; i < uv.count; i++) {
      const u = 1 - uv.getX(i);
      const tone =
        1 -
        0.31 *
          Math.exp(-((u - shadowCenter) ** 2) / 0.09) *
          Math.sin(chapter * Math.PI);
      tint.setXYZ(i, tone, tone, tone);
    }
    tint.needsUpdate = true;
    detail.material.color.setScalar(1 - 0.3 * Math.sin(Math.PI * chapter));
    leaf.bend(chapter, 0);
  };
}
