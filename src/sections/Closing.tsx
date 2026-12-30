import { centre, university, location, contact } from "../data/site";
import "./closing.css";
import { useState, lazy, Suspense } from "react";
import { Images } from "lucide-react";
import { Overlay } from "../components/Overlay";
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
  const [view, setView] = useState<HTMLElement>();

  return (
    <section id="events" aria-labelledby="events-title">
      <div className="wrap">
        <span className="eyebrow">CIKS</span>
        <h2 id="events-title">Events</h2>
        <div className="event-entries">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(e) => setView(e.currentTarget)}
          >
            <img
              src={palace}
              srcSet={`${palaceSmall} 480w, ${palace} 960w`}
              sizes="(max-width: 600px) 92vw, 520px"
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
        {view && (
          <Overlay
            label="Organized Events"
            opener={view}
            close={() => setView(undefined)}
          >
            <Suspense fallback={<p role="status">Loading albums…</p>}>
              <Albums />
            </Suspense>
          </Overlay>
        )}
      </div>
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
