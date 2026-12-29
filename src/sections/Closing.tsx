import { useRef, useState } from "react";
import { events, type Photo } from "../data/events";
import { centre, university, location, contact } from "../data/site";
import { Fountain } from "../components/Fountain";
import "./closing.css";
export function Events() {
  const box = useRef<HTMLDialogElement>(null);
  const [photo, show] = useState<Photo>();
  return (
    <section id="events">
      <div className="wrap">
        <span className="eyebrow">CIKS</span>
        <h2>Events</h2>
        {!events.length ? (
          <p>Events will be listed here.</p>
        ) : (
          <ol>
            {[...events]
              .sort((a, b) => a.date.localeCompare(b.date))
              .map((e) => (
                <li key={e.date + e.title}>
                  <time dateTime={e.date}>{e.date}</time>
                  <h3>{e.title}</h3>
                  <p>{e.description}</p>
                  <div className="photos">
                    {[e.cover, ...e.photos].map((pic) => (
                      <button
                        key={pic.src}
                        aria-haspopup="dialog"
                        onClick={() => {
                          show(pic);
                          box.current?.showModal();
                        }}
                      >
                        <img
                          src={import.meta.env.BASE_URL + pic.src}
                          alt={pic.alt}
                          loading="lazy"
                        />
                      </button>
                    ))}
                  </div>
                </li>
              ))}
          </ol>
        )}
        <dialog ref={box} aria-label="Event photograph">
          <form method="dialog">
            <button autoFocus>Close ×</button>
          </form>
          {photo && (
            <img src={import.meta.env.BASE_URL + photo.src} alt={photo.alt} />
          )}
        </dialog>
      </div>
    </section>
  );
}
export function Contact() {
  return (
    <section id="contact" className="contact-room">
      <div className="arcade" aria-hidden="true" />
      <Fountain />
      <div className="wrap">
        <span className="eyebrow">Contact</span>
        <h2>{centre}</h2>
        <h3>{university}</h3>
        <p>{location}</p>
        <p>{contact}</p>
        <div className="social">
          <a href="https://www.instagram.com/ciks_pu/">Instagram</a>
          <a href="https://www.linkedin.com/in/centre-for-indian-knowledge-systems-ciks-parul-university-1a533043b/">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
