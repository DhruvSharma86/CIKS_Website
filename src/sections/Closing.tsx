import { useRef, useState } from "react";
import { events, type Photo } from "../data/events";
import { centre, university, location, contact } from "../data/site";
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
            {events.map((e) => (
              <li key={e.date + e.title}>
                <time dateTime={e.date}>{e.date}</time>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
                <div className="photos">
                  {[e.cover, ...e.gallery].map((pic) => (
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
      <div className="wrap">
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
