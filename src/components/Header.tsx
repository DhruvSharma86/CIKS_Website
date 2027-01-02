import { library } from "../data/animation";
import { logos } from "../data/assets";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { nav, university } from "../data/site";
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const destination = (
    {
      astra: "events",
      events: "resources",
      resources: "contact",
      contact: "top",
    } as Record<string, string>
  )[active];
  const hint = active === "events" ? "Resources" : "";
  useEffect(() => {
    const bar = header.current!;
    const positions: { id: string; top: number }[] = [];
    let lastActive = "",
      atTop: boolean | undefined,
      sharedGarden = false,
      limit = 0;
    function measure() {
      const passage = document.querySelector<HTMLElement>(".passage.guided");
      const h = bar.offsetHeight;
      const start = passage ? passage.getBoundingClientRect().top + scrollY : 0;
      const unit = passage
        ? (passage.offsetHeight -
            passage.querySelector<HTMLElement>(".facade")!.offsetHeight) /
          Number(passage.dataset.end)
        : 0;
      const focus: Record<string, number> = {
        about: 0,
        vision: (library.about + library.vision) / 2,
        syllabus: (library.approach[0] + library.approach[1]) / 2,
        leadership: (library.toBoard[0] + library.toBoard[1]) / 2,
        astra: (library.toWall[0] + library.toWall[1]) / 2,
      };
      limit = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      positions.length = 0;
      for (const id of Object.keys(nav)) {
        const target = document.getElementById(id);
        if (!target) continue;
        if (passage && id in focus) {
          positions.push({ id, top: start + unit * focus[id] });
          continue;
        }
        const top = target.getBoundingClientRect().top + scrollY - h;
        if (id === "resources") sharedGarden = top >= limit - 2;
        positions.push({ id, top: Math.min(limit, top - innerHeight * 0.16) });
      }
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
      // Side-by-side garden links can share the last scroll position.
      if (y >= limit - 2)
        current =
          location.hash === "#resources" && sharedGarden
            ? "resources"
            : "contact";
      if (current !== lastActive) {
        setActive(current);
        lastActive = current;
      }
    }
    function close(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    // The guided route uses pushState (no hashchange) even at shared stops.
    function afterClick(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[href^="#"]'))
        queueMicrotask(update);
    }
    document.addEventListener("click", afterClick);
    window.addEventListener("hashchange", update);
    document.addEventListener("pointerdown", close);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    measure();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      document.removeEventListener("click", afterClick);
      window.removeEventListener("hashchange", update);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
    <>
      <header
        className={`glass${["vision", "syllabus", "leadership", "astra"].includes(active) ? " on-dark" : ""}`}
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
                draggable={false}
                src={import.meta.env.BASE_URL + logos.university}
                width={1536}
                height={206}
                alt={university}
              />
            ) : (
              university
            )}
            <span>
              {logos.centre ? (
                <img
                  draggable={false}
                  width={512}
                  height={512}
                  src={import.meta.env.BASE_URL + logos.centre}
                  alt="CIKS"
                />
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
          <nav
            id="navigation"
            aria-label="Main"
            className={open ? "open glass" : ""}
          >
            {Object.entries(nav).map(([id, label]) => (
              <a
                key={id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setOpen(false)}
                href={"#" + id}
              >
                {label}
                {id === "contact" && <ArrowUpRight size={16} />}
              </a>
            ))}
          </nav>
        </div>
      </header>
      {destination && (
        <a
          className={`glass scroll-guide${destination === "top" ? " to-top" : ""}`}
          href={"#" + destination}
          aria-label={
            destination === "top"
              ? "Back to top"
              : (hint ? hint + " — " : "") +
                "Scroll to " +
                nav[destination as keyof typeof nav]
          }
          hidden={open}
        >
          {hint && <span>{hint}</span>}
          <ArrowDown size={20} aria-hidden="true" />
        </a>
      )}
    </>
  );
}
