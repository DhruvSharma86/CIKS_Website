import { centre, university, location, contact } from "../data/site";
import "./closing.css";
import { useLayoutEffect, useRef, useState, lazy, Suspense } from "react";
import { useCompact } from "../components/Deck";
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

export function Events() {
  const mobile = useCompact();
  const [opened, setOpened] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const entrance = useRef<HTMLButtonElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [overflow, setOverflow] = useState(false);
  useLayoutEffect(() => {
    const el = rail.current!;
    if (mobile) {
      if (loaded) return;
      const lazyLoad = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setLoaded(true);
        },
        { rootMargin: "600px" },
      );
      lazyLoad.observe(el);
      return () => lazyLoad.disconnect();
    }
    const observer = new ResizeObserver(() => {
      setOverflow(el.scrollWidth > el.clientWidth + 1);
    });
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [loaded, opened, mobile]);
  function move(step: number) {
    const el = rail.current!;
    const card = el.querySelector<HTMLElement>(".album-stack li");
    const second = card?.nextElementSibling as HTMLElement | null;
    if (card && second)
      el.scrollBy({ left: step * (second.offsetLeft - card.offsetLeft) });
  }
  function returnHome() {
    setOpened(false);
    entrance.current!.focus({ preventScroll: true });
  }
  return (
    <section
      id="events"
      aria-label="Organized Events"
      data-open={mobile || opened}
    >
      {mobile && <h2>Organized Events</h2>}
      <div className="event-stage">
        {!mobile && (
          <div className="event-entries">
            <button
              ref={entrance}
              type="button"
              aria-expanded={opened}
              onClick={() => {
                if (opened) returnHome();
                else {
                  rail.current!.scrollLeft = 0;
                  setLoaded(true);
                  setOpened(true);
                }
              }}
            >
              <img
                draggable={false}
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
        )}
        <div className="carpet" inert={!mobile && !opened}>
          <div className="carpet-weave">
            <div ref={rail} className="event-rail">
              <div className="album-row">
                {loaded && (
                  <Suspense fallback={<p role="status">Loading albums…</p>}>
                    <Albums mobile={mobile} />
                  </Suspense>
                )}
              </div>
            </div>
          </div>
          <div className="carpet-edge" aria-hidden="true">
            <i />
          </div>
        </div>
      </div>
      {!mobile && opened && overflow && (
        <div className="event-controls">
          <button
            className="glass"
            aria-label="Previous album"
            onClick={() => move(-1)}
          >
            ←
          </button>
          <button
            className="glass"
            aria-label="Next album"
            onClick={() => move(1)}
          >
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
      <div id="contact" className="wrap glass">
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
