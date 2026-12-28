import { surface, texture, type Materials } from "./room";
import { domains } from "../data/domains";
import { draft } from "../data/site";

type Page =
  "vision" | "mission" | "indexLeft" | "indexRight" | "chapter" | "detail";
export const pageWidth = 900,
  pageHeight = 1200;
export const rowTop = 183,
  rowStep = 151;
const ink = "#341c14",
  red = "#7a2017";
const serif = '"Cormorant Garamond", Georgia, serif';
export function print(art: Materials, kind: Page, chapter = 0) {
  const c = surface(pageWidth, pageHeight);
  c.fillStyle = "#fff3d8";
  c.fillRect(0, 0, 900, 1200);
  c.globalAlpha = 0.19;
  c.drawImage(art.paper.image, 0, 0, 900, 1200);
  c.globalAlpha = 1;
  const left = ["vision", "indexLeft", "chapter"].includes(kind);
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
  function wrap(s: string, y: number, size: number, max = 682) {
    c.font = "500 " + size + "px Georgia,serif";
    c.textAlign = "center";
    c.fillStyle = ink;
    let line = "";
    for (const word of s.split(" ")) {
      const next = line ? line + " " + word : word;
      if (c.measureText(next).width > max) {
        c.fillText(line, 450, y);
        line = word;
        y += size * 1.48;
      } else line = next;
    }
    c.fillText(line, 450, y);
  }
  function flower(x: number, y: number, r: number) {
    c.save();
    c.translate(x, y);
    c.strokeStyle = "#9d5126";
    c.lineWidth = 2.5;
    for (let i = 0; i < 12; i++) {
      c.rotate(Math.PI / 6);
      c.beginPath();
      c.ellipse(0, -r * 0.45, r * 0.16, r * 0.46, 0, 0, 2 * Math.PI);
      c.stroke();
    }
    c.restore();
  }
  text("C I K S     •     P A R U L   U N I V E R S I T Y", 103, 24, red);
  const d = domains[chapter];
  if (kind === "vision" || kind === "mission") {
    flower(450, 296, 81);
    text(kind === "vision" ? "Vision" : "Mission", 490, 105, red);
    wrap(draft[kind], 615, 44);
    text("Draft for review", 1046, 34, red);
  } else if (kind === "indexLeft" || kind === "indexRight") {
    text(left ? "Knowledge Domains" : "Index   ·   VII – XI", 166, 48, red);
    const start = left ? 0 : 6;
    domains.slice(start, left ? 6 : 11).forEach((domain, i) => {
      const y = rowTop + i * rowStep;
      c.fillStyle = "#ae783d";
      c.fillRect(76, y, 748, 1.6);
      text(String(start + i + 1).padStart(2, "0"), y + 73, 39, red, 79, 58);
      text(domain.name, y + 59, 44, ink, 157, 654);
      text(domain.field, y + 110, 32, red, 157, 654, "Georgia,serif");
    });
    if (!left) {
      flower(450, 1008, 50);
      text("Select a chapter to read", 1090, 32, red);
    }
  } else if (kind === "chapter") {
    text("Chapter " + String(chapter + 1).padStart(2, "0"), 299, 43, red);
    flower(450, 465, 94);
    text(d.name, 670, 79, red);
    wrap(d.field, 788, 43);
  } else {
    text(d.name, 320, 59, red);
    wrap(d.description, 495, 46);
    flower(450, 967, 64);
  }
  text(
    String(
      [
        "vision",
        "mission",
        "indexLeft",
        "indexRight",
        "chapter",
        "detail",
      ].indexOf(kind) + 1,
    ),
    1147,
    31,
    red,
  );
  return texture(c);
}
