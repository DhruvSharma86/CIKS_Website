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
  shadow(scene, 0.555, 0.744, 0.275, 0.003, 0.015);
  const leftShadow = shadow(scene, 0.55, 0.74, -0.265, 0.003, 0.01);
  box(scene, leather, 0.54, 0.018, 0.72, 0.27, 0.013, 0);
  box(scene, leather, 0.019, 0.092, 0.72, -0.004, 0.056, 0);
  box(scene, pages, 0.511, 0.069, 0.69, 0.263, 0.0565, 0);
  const hinge = new T.Group();
  scene.add(hinge);
  hinge.position.y = 0.061;
  box(hinge, leather, 0.54, 0.017, 0.72, 0.27, 0.05, 0);
  function page(parent: T.Object3D, map: T.Texture, h: number, inner = false) {
    const g = new T.PlaneGeometry(inner ? 0.518 : 0.511, 0.69, inner ? 48 : 1);
    if (inner) g.rotateY(Math.PI);
    g.rotateX(-Math.PI / 2);
    const face = new T.Mesh(g, new T.MeshBasicMaterial({ map }));
    face.position.set(0.264, h, 0);
    parent.add(face);
    return face;
  }
  const cover = page(hinge, binding(art), 0.059);
  cover.scale.set(1.052, 1, 1.04);
  cover.position.x = 0.27;
  const left = page(hinge, print(art, "indexLeft"), 0.041, true);
  // Carry the turning sheet's moving shadow onto the inside board now
  // that the left index is printed here instead of on a second leaf.
  const uv = left.geometry.getAttribute("uv");
  const tint = new T.BufferAttribute(new Float32Array(uv.count * 3), 3);
  left.geometry.setAttribute("color", tint);
  left.material.vertexColors = true;
  const leaf = sheet(scene, print(art, "indexRight"), print(art, "chapter"), 1);
  const detail = page(scene, print(art, "detail"), 0.0915);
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
    hinge.rotation.z = open * Math.PI;
    leftShadow.material.opacity = 0.74 * Math.max(0, open * 3 - 2);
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
