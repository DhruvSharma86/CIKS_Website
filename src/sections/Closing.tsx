import { centre, university, location, contact } from "../data/site";
import "./closing.css";
import { useRef, useState, lazy, Suspense } from "react";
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
  const [opened, setOpened] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const entrance = useRef<HTMLButtonElement>(null);
  function move(step: number) {
    const el = rail.current!;
    const card = el.querySelector<HTMLElement>(".album-stack li");
    const distance =
      el.scrollLeft < 1 && step > 0
        ? el.clientWidth * 0.84
        : card
          ? card.offsetWidth - 22
          : el.clientWidth * 0.84;
    el.scrollBy({ left: step * distance });
  }
  function returnHome() {
    rail.current!.scrollTo({ left: 0 });
    entrance.current!.focus({ preventScroll: true });
  }
  return (
    <section id="events" aria-label="Organized Events">
      <div
        ref={rail}
        className="event-rail"
        onScroll={(e) => {
          const el = e.currentTarget;
          el.parentElement!.style.setProperty(
            "--progress",
            String(
              el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth),
            ),
          );
        }}
      >
        <div className="event-entries">
          <button
            ref={entrance}
            type="button"
            aria-expanded={opened}
            onClick={() => {
              if (opened) move(1);
              else setOpened(true);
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
        {opened && (
          <Suspense fallback={<p role="status">Loading albums…</p>}>
            <Albums />
          </Suspense>
        )}
      </div>
      {opened && (
        <div className="event-controls">
          <button aria-label="Previous album" onClick={() => move(-1)}>
            ←
          </button>
          <button onClick={returnHome}>Back to entrance</button>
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
