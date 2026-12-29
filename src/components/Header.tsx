import { library } from "../data/animation";
import { chessLeadership } from "../data/chess";
import { logos } from "../data/assets";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { nav, university } from "../data/site";
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const guide = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const arrow = guide.current!;
    const bar = header.current!;
    const stops: {
      id: string;
      label: string;
      top: number;
      detail?: boolean;
    }[] = [];
    const positions: { id: string; top: number }[] = [];
    let lastActive = "",
      lastGuide = "",
      atTop: boolean | undefined,
      hasAlbums = false,
      limit = 0;
    function measure() {
      const passage = document.querySelector<HTMLElement>(".passage.guided");
      const h = bar.offsetHeight;
      const start = passage
        ? passage.getBoundingClientRect().top + scrollY - h
        : 0;
      const unit = passage
        ? (passage.offsetHeight -
            passage.querySelector<HTMLElement>(".facade")!.offsetHeight) /
          Number(passage.dataset.end)
        : 0;
      const focus: Record<string, number> = {
        about: 0,
        vision: library.wall[0],
        syllabus: (library.approach[0] + library.approach[1]) / 2,
        leadership: (library.toBoard[0] + library.toBoard[1]) / 2,
        astra: (library.toWall[0] + library.toWall[1]) / 2,
      };
      hasAlbums = !!document.querySelector(".album-stack");
      limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      stops.length = positions.length = 0;
      for (const [id, label] of Object.entries(nav)) {
        const target = document.getElementById(id);
        if (!target) continue;
        const top = Math.min(
          limit,
          target.getBoundingClientRect().top + scrollY - h,
        );
        const guided = passage && id in focus;
        positions.push({
          id,
          top: guided
            ? start + unit * focus[id]
            : Math.min(limit, top - innerHeight * 0.16),
        });
        stops.push({ id, label, top });
        if (guided && id === "leadership")
          chessLeadership.forEach((leader, i) =>
            stops.push({
              id,
              label: leader.pieceLabel,
              detail: true,
              top:
                start +
                unit * (library.leaders + (i + 0.72) * library.leaderStep),
            }),
          );
      }
      lastGuide = "";
      update();
    }
    function update() {
      const y = scrollY;
      const nearTop = y <= 4;
      if (atTop !== nearTop) {
        atTop = nearTop;
        bar.classList.toggle("raised", !atTop);
      }
      let current = "";
      for (const position of positions)
        if (position.top <= y + 2) current = position.id;
      if (y >= limit - 2) current = "contact";
      if (current !== lastActive) {
        setActive(current);
        lastActive = current;
      }
      const hint =
        current === "leadership"
          ? "Tap a piece to explore."
          : current === "events" && hasAlbums
            ? "Open an album"
            : current === "contact" ||
                current === "astra" ||
                current === "events"
              ? ""
              : "Scroll to see the magic";
      const next =
        current === "contact"
          ? undefined
          : stops.find((stop) => stop.top > y + 5);
      const key = current + (next ? next.id + next.top : "top");
      if (key === lastGuide) return;
      lastGuide = key;
      arrow.classList.toggle("compact", !hint);
      arrow.querySelector("span")!.textContent = hint;
      arrow.setAttribute("href", "#" + (next?.id ?? "top"));
      arrow.classList.toggle("to-top", !next);
      arrow.setAttribute(
        "aria-label",
        hint
          ? hint + " — Next: " + (next?.label ?? "top")
          : next
            ? "Scroll to " + next.label
            : "Back to top",
      );
      if (next?.detail) arrow.dataset.stop = String(next.top);
      else delete arrow.dataset.stop;
    }
    function close(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    measure();
    window.addEventListener("scroll", update);
    document.addEventListener("pointerdown", close);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
    <>
      <header
        ref={header}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) {
            setOpen(false);
            button.current?.focus();
          }
        }}
      >
        <div className="wrap flex items-center justify-between">
          <a href="#top" className="brand" onClick={() => setOpen(false)}>
            {logos.university ? (
              <img
                src={import.meta.env.BASE_URL + logos.university}
                alt={university}
              />
            ) : (
              university
            )}
            <span>
              {logos.centre ? (
                <img src={import.meta.env.BASE_URL + logos.centre} alt="CIKS" />
              ) : (
                <strong>CIKS</strong>
              )}
            </span>
          </a>
          <button
            ref={button}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="navigation" aria-label="Main" className={open ? "open" : ""}>
            {Object.entries(nav).map(([id, label]) => {
              const target = id;
              return (
                <a
                  key={id}
                  aria-current={active === target ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  href={"#" + target}
                >
                  {label}
                  {id === "contact" && <ArrowUpRight size={16} />}
                </a>
              );
            })}
          </nav>
        </div>
      </header>
      <a
        ref={guide}
        className="scroll-guide"
        href="#about"
        aria-label="Scroll to see the magic"
        hidden={open}
      >
        <span>Scroll to see the magic</span>
        <ArrowDown size={20} aria-hidden="true" />
      </a>
    </>
  );
}
