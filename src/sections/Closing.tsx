import { centre, university, location, contact } from "../data/site";
import "./closing.css";
import { useLayoutEffect, useRef, useState, lazy, Suspense } from "react";
import { Images } from "lucide-react";

import { Resources } from "./Resources";
import palace from "../art/vadodara-960.webp";
import palaceSmall from "../art/vadodara-480.webp";
const Albums = lazy(() =>
  import("./Albums").catch(() => ({
    default: () => (
      <p role="alert">Albums unavailable. Please reload the page.</p>
    ),
  })),
);

import { gsap } from "gsap";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, t: number) => {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
};

export function Events() {
  const [opened, setOpened] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const cardWrap = useRef<HTMLDivElement>(null);
  const carpet = useRef<HTMLDivElement>(null);
  const weave = useRef<HTMLDivElement>(null);
  const roller = useRef<HTMLDivElement>(null);
  const cylinder = useRef<HTMLElement>(null);
  const albumRow = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const entrance = useRef<HTMLButtonElement>(null);
  const progress = useRef({ p: 0 });
  const tween = useRef<gsap.core.Tween | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);
  const [overflow, setOverflow] = useState(false);

  function applyProgress(raw: number) {
    const p = clamp(raw);
    const stageEl = stage.current;
    const cardEl = cardWrap.current;
    const carpetEl = carpet.current;
    const weaveEl = weave.current;
    const rollerEl = roller.current;
    const cylEl = cylinder.current;
    const rowEl = albumRow.current;
    if (!stageEl || !cardEl || !carpetEl || !weaveEl || !rollerEl || !cylEl || !rowEl) return;

    const stageW = stageEl.clientWidth;
    if (!stageW) return;
    const compact = stageW <= 640;
    const pad = stageW * (compact ? 0.025 : 0.03);
    const pairW = (stageW - pad * 2) / 2;
    const closedW = Math.min(stageW * 0.86, 680);
    const closedLeft = (stageW - closedW) / 2;

    const shift = smooth(0, 0.36, p);
    const unroll = smooth(0.24, 1, p);
    const cardW = closedW + (pairW - closedW) * shift;
    const cardLeft = closedLeft + (pad - closedLeft) * shift;
    const carpetLeft = cardLeft + cardW;

    cardEl.style.left = `${cardLeft.toFixed(2)}px`;
    cardEl.style.width = `${cardW.toFixed(2)}px`;
    carpetEl.style.left = `${carpetLeft.toFixed(2)}px`;
    carpetEl.style.width = `${pairW.toFixed(2)}px`;

    if (unroll <= 0.002) {
      carpetEl.style.visibility = "hidden";
      weaveEl.style.clipPath = "inset(-14px 100% -14px 0)";
      rollerEl.style.opacity = "0";
      cylEl.style.transform = "scaleX(0)";
      rowEl.style.opacity = "0";
    } else {
      carpetEl.style.visibility = "visible";
      const remainPct = (1 - unroll) * 100;
      weaveEl.style.clipPath = `inset(-14px ${remainPct.toFixed(3)}% -14px 0)`;
      const rollX = unroll * pairW;
      rollerEl.style.opacity = unroll >= 0.999 ? "1" : String(Math.min(1, unroll * 6));
      rollerEl.style.transform = `translate3d(${rollX.toFixed(2)}px, 0, 0)`;
      // Cylindrical roll shrinks smoothly as fabric unrolls; pile texture rotates in sync.
      const diameter = 1 - unroll * 0.62;
      cylEl.style.transform = `scaleX(${diameter.toFixed(3)})`;
      cylEl.style.backgroundPosition = `0 center, ${(unroll * 640).toFixed(1)}px center`;
      const albumVis = smooth(0.45, 0.96, unroll);
      rowEl.style.opacity = albumVis.toFixed(3);
      rowEl.style.transform = `translate3d(${((1 - albumVis) * -10).toFixed(2)}px, 0, 0)`;
    }
  }

  useLayoutEffect(() => {
    applyProgress(progress.current.p);
    const stageEl = stage.current!;
    const ro = new ResizeObserver(() => applyProgress(progress.current.p));
    ro.observe(stageEl);
    return () => {
      ro.disconnect();
      tween.current?.kill();
    };
  }, []);

  useLayoutEffect(() => {
    const el = rail.current!;
    const observer = new ResizeObserver(() => {
      setOverflow(el.scrollWidth > el.clientWidth + 1);
    });
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [loaded, opened]);

  function animateTo(nextOpen: boolean) {
    setOpened(nextOpen);
    tween.current?.kill();
    const target = nextOpen ? 1 : 0;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) {
      progress.current.p = target;
      applyProgress(target);
      return;
    }
    const distance = Math.abs(target - progress.current.p);
    tween.current = gsap.to(progress.current, {
      p: target,
      duration: Math.max(0.28, 1.05 * distance),
      ease: "power2.inOut",
      onUpdate: () => applyProgress(progress.current.p),
      onComplete: () => applyProgress(target),
    });
  }

  function move(step: number) {
    const el = rail.current!;
    const card = el.querySelector<HTMLElement>(".album-stack li");
    const second = card?.nextElementSibling as HTMLElement | null;
    if (card && second)
      el.scrollBy({ left: step * (second.offsetLeft - card.offsetLeft) });
  }
  function returnHome() {
    animateTo(false);
    entrance.current!.focus({ preventScroll: true });
  }
  return (
    <section id="events" aria-label="Organized Events" data-open={opened}>
      <div ref={stage} className="event-stage">
        <div ref={cardWrap} className="event-entries">
          <button
            ref={entrance}
            type="button"
            aria-expanded={opened}
            onClick={() => {
              if (opened) returnHome();
              else {
                rail.current!.scrollLeft = 0;
                setLoaded(true);
                animateTo(true);
              }
            }}
          >
            <img
              src={palace}
              srcSet={`${palaceSmall} 480w, ${palace} 960w`}
              sizes="(max-width: 600px) 88vw, 680px"
              loading="lazy"
              decoding="async"
              width="960"
              height="480"
              alt=""
            />
            <Images aria-hidden />
            <span>Organized Events</span>
          </button>
        </div>
        <div ref={carpet} className="carpet" inert={!opened}>
          <div ref={weave} className="carpet-weave">
            <div ref={rail} className="event-rail">
              <div ref={albumRow} className="album-row">
                {loaded && (
                  <Suspense fallback={<p role="status">Loading albums…</p>}>
                    <Albums />
                  </Suspense>
                )}
              </div>
            </div>
          </div>
          <div ref={roller} className="carpet-edge" aria-hidden="true">
            <i ref={cylinder} />
          </div>
        </div>
      </div>
      {opened && overflow && (
        <div className="event-controls">
          <button aria-label="Previous album" onClick={() => move(-1)}>
            ←
          </button>
          <button aria-label="Next album" onClick={() => move(1)}>
            →
          </button>
        </div>
      )}
    </section>
  );
}
export function Contact() {
  return (
    <section id="garden" className="contact-room">
      <div className="arcade" aria-hidden="true" />
      <Resources />
      <div id="contact" className="wrap">
        <span className="eyebrow">Contact</span>
        <h2>{centre}</h2>
        <h3>{university}</h3>
        <p>{location}</p>
        <p>
          {contact.email ? (
            <a href={"mailto:" + contact.email}>{contact.email}</a>
          ) : (
            "Email pending."
          )}
        </p>
        <div className="social">
          <a href={contact.instagram}>Instagram</a>
          <a href={contact.linkedin}>LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
