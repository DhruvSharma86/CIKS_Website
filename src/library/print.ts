import { syllabus } from "../data/site";
import { surface, texture, type Materials } from "./room";
type Page = "title" | "pending" | "chapter" | "detail";
const pageWidth = 900,
  pageHeight = 1200;
const ink = "#341c14",
  red = "#7a2017";
const serif = '"Cormorant Garamond", Georgia, serif';
export function print(art: Materials, kind: Page) {
  const c = surface(pageWidth, pageHeight);
  c.fillStyle = "#fff3d8";
  c.fillRect(0, 0, 900, 1200);
  c.globalAlpha = 0.19;
  c.drawImage(art.paper.image, 0, 0, 900, 1200);
  c.globalAlpha = 1;
  const left = ["title", "chapter"].includes(kind);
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
  function text(
    s: string,
    y: number,
    size: number,
    colour = ink,
    x = 450,
    max = 736,
    font = serif,
  ) {
    c.fillStyle = colour;
    c.textAlign = x === 450 ? "center" : "left";
    c.font = "600 " + size + "px " + font;
    c.fillText(s, x, y, max);
  }
  if (left) text(syllabus.title, 615, 98, red);
  else text(syllabus.summary, 610, 50, ink);
  return texture(c);
}
