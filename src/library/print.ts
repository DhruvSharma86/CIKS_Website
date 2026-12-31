import { surface, texture, type Materials } from "./room";
const pageWidth = 900,
  pageHeight = 1200;
export function print(art: Materials, left: boolean) {
  const c = surface(pageWidth, pageHeight);
  c.fillStyle = "#fff3d8";
  c.fillRect(0, 0, 900, 1200);
  c.globalAlpha = 0.19;
  c.drawImage(art.paper.image, 0, 0, 900, 1200);
  c.globalAlpha = 1;
  const wash = c.createLinearGradient(left ? 900 : 0, 0, left ? 0 : 900, 0);
  wash.addColorStop(0, "#46190764");
  wash.addColorStop(0.065, "#6b341212");
  wash.addColorStop(0.2, "transparent");
  wash.addColorStop(0.93, "transparent");
  wash.addColorStop(1, "#a0724222");
  c.fillStyle = wash;
  c.fillRect(0, 0, 900, 1200);
  c.strokeStyle = "#af7947";
  c.lineWidth = 2;
  for (const d of [27, 35]) c.strokeRect(d, d, 900 - 2 * d, 1200 - 2 * d);
  return texture(c);
}
