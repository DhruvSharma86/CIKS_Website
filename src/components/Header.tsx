import { library } from "../data/animation";
import { logos } from "../data/assets";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, navTargets, university } from "../data/site";
export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const button = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    let sections: (HTMLElement | null)[] = [];
    let positions: number[] = [];
    function measure() {
      sections = Object.keys(nav).map((id) =>
        document.getElementById(navTargets[id as keyof typeof nav] ?? id),
      );
      positions = sections.map((el) => {
        if (!el) return Infinity;
        const position = el.getBoundingClientRect().top + scrollY;
        // #domains jumps to the settled index. Highlight it earlier,
        // when the desk takes over from the statement wall.
        const passage = el.closest<HTMLElement>(".passage.guided");
        if (!passage) return position;
        const stage = passage.querySelector<HTMLElement>(".facade")!;
        const travel = passage.offsetHeight - stage.offsetHeight;
        const focus = {
          about: 0,
          vision: library.wall[0],
          domains: (library.approach[0] + library.approach[1]) / 2,
          leadership: library.toBoard[0] + 0.55,
          founders: library.toWall[0] + 0.55,
          contact: library.toContact[0] + 0.55,
        }[el.id];
        if (focus === undefined) return position;
        return (
          passage.getBoundingClientRect().top +
          scrollY +
          (focus * travel) / library.end +
          innerHeight * 0.35 -
          parseFloat(getComputedStyle(stage).top)
        );
      });
      update();
    }
    function update() {
      header.current?.classList.toggle("raised", scrollY > 20);
      const current = sections
        .filter((_, i) => positions[i] <= scrollY + innerHeight * 0.35)
        .at(-1);
      setActive(
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2
          ? "contact"
          : current?.id || "",
      );
    }
    function close(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    measure();
    window.addEventListener("scroll", update);
    document.addEventListener("pointerdown", close);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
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
          {logos.centre ? (
            <img src={import.meta.env.BASE_URL + logos.centre} alt="CIKS" />
          ) : (
            <strong>CIKS</strong>
          )}
          <span>
            {logos.university ? (
              <img
                src={import.meta.env.BASE_URL + logos.university}
                alt={university}
              />
            ) : (
              university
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
            const target = navTargets[id as keyof typeof nav] ?? id;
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
  );
}
