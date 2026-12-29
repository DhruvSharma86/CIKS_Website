import { useEffect, useRef } from "react";
// Turned sandstone profiles and ballistic jets in a single local coordinate system.
export function Fountain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      c = canvas.getContext("2d")!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      last = -100;
    function oval(
      x: number,
      y: number,
      r: number,
      h: number,
      color: string,
      stroke = false,
    ) {
      c.beginPath();
      c.ellipse(x, y, r, h, 0, 0, 2 * Math.PI);
      if (stroke) {
        c.strokeStyle = color;
        c.stroke();
      } else {
        c.fillStyle = color;
        c.fill();
      }
    }
    function stone(y: number, w: number, h: number, d: string) {
      c.save();
      c.translate(250, y);
      c.scale(w, h);
      const g = c.createLinearGradient(-1, 0, 1, 0);
      [
        "#65371f",
        "#dfa565",
        "#ffe2ac",
        "#d19a58",
        "#a56837",
        "#63351f",
        "#995b32",
      ].forEach((color, i) => g.addColorStop(i / 6, color));
      c.fillStyle = g;
      c.fill(new Path2D(d));
      c.restore();
    }
    const base = "M-1 0 Q-1 .58 -.72 .87 Q0 1.24 .72 .87 Q1 .58 1 0Z";
    function basin(y: number, r: number) {
      stone(y, r, r * 0.36, base);
      for (let i = -9; i <= 9; i++) {
        const a = i * 0.15;
        oval(
          250 + r * 0.86 * Math.sin(a),
          y + r * (0.11 + 0.12 * Math.cos(a)),
          r * 0.033 * Math.cos(a),
          r * 0.073,
          "#68341988",
        );
      }
      for (const [dy, k, col] of [
        [0.05, 1, "#623018"],
        [0.025, 1.01, "#d4995a"],
        [0, 1, "#ffdc94"],
        [0, 0.93, "#734625"],
        [0.012, 0.89, "#386260"],
      ] as const)
        oval(250, y + r * dy, r * k, r * k * 0.18, col);
    }
    function draw(t: number) {
      c.clearRect(0, 0, 500, 460);
      oval(250, 412, 223, 34, "#25170b57");
      basin(348, 208);
      for (let i = 0; i < 14; i++) {
        const offset = Math.sin(i * 1.8 + t * 3) * 6;
        oval(186 + offset, 341 + i * 1.6, 14 + i, 1, "#deb88765");
        oval(314 - offset, 341 + i * 1.6, 14 + i, 1, "#f7be7b44");
      }
      for (let i = 0; i < 38; i++)
        oval(
          250 + Math.sin(i * 75) * 151,
          348 + Math.cos(i * 42) * 18,
          5 + Math.sin(i + t * 4) * 4,
          1,
          "#fbe7ae73",
        );
      stone(
        206,
        74,
        154,
        "M-.31 0 Q-.8 .15 -.28 .3 Q-.14 .48 -.45 .59 Q-.82 .72 -.49 .8 L-.95 .91 L-1 1 Q0 1.16 1 1 L.95 .91 L.49 .8 Q.82 .72 .45 .59 Q.14 .48 .28 .3 Q.8 .15 .31 0Z",
      );
      for (const y of [243, 248, 328, 334, 345]) {
        oval(250, y, y < 300 ? 35 : 54, 8, "#744322");
        oval(250, y - 3, y < 300 ? 36 : 54, 7, "#d8a266");
      }
      basin(193, 102);
      stone(
        139,
        33,
        58,
        "M-.25 0 Q-1 .35 -.41 .65 L-1 1 H1 L.41 .65 Q1 .35 .25 0",
      );
      oval(250, 141, 11, 4, "#9e784a");
      function jet(
        x: number,
        y: number,
        dx: number,
        dy: number,
        lift: number,
        i: number,
      ) {
        const point = (u: number) => [
          x + dx * u,
          y + dy * u * u - lift * u * (1 - u),
        ];
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x + dx / 2, y - lift / 2, x + dx, y + dy);
        c.lineWidth = 3;
        c.strokeStyle = "#7ddcef77";
        c.stroke();
        c.lineWidth = 1;
        c.strokeStyle = "#ffffffb0";
        c.stroke();
        for (let j = 0; j < 12; j++) {
          const u = (j / 12 + t * 1.18 + i * 0.39) % 1;
          const [a, b] = point(u);
          oval(a + Math.sin(i + j) * u * 3, b, 1, 1 + u * 2, "#fffce8df");
        }
        const phase = (t * 1.7 + i * 0.3) % 1;
        oval(
          x + dx,
          y + dy,
          phase * 17,
          phase * 4,
          `rgba(225,255,255,${1 - phase})`,
          true,
        );
      }
      for (const sign of [-1, 1]) {
        for (let i = 0; i < 5; i++)
          jet(250, 140, sign * (14 + i * 15), 55, 475 - i * 58, i);
        for (let i = 0; i < 8; i++) {
          const a = 0.25 + i * 0.18;
          jet(
            250 + sign * 100 * Math.sin(a),
            193 + 17 * Math.cos(a),
            sign * 62 * Math.sin(a),
            155 + 9 * Math.cos(a),
            76,
            i,
          );
        }
      }
    }
    function tick(now: number) {
      if (now - last >= 32) {
        draw(now / 1000);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !still.matches)
        frame = requestAnimationFrame(tick);
      else if (still.matches) draw(0);
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    still.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      still.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="fountain"
      width="1000"
      height="920"
      aria-hidden="true"
    />
  );
}
