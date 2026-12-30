import { centre, university, location, contact } from "../data/site";
import "./closing.css";
import { useState, useEffect, lazy, Suspense } from "react";
import { CalendarDays, Images } from "lucide-react";
import { Overlay } from "../components/Overlay";
import { upcoming } from "../data/queue";
import court from "../art/event-court.webp";
import study from "../art/event-study.webp";
const Albums = lazy(() =>
  import("./Albums").catch(() => ({
    default: () => (
      <p role="alert">Albums unavailable. Please reload the page.</p>
    ),
  })),
);
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
});

function Queue() {
  const [items, setItems] = useState(() => upcoming());
  useEffect(() => {
    const refresh = () => setItems(upcoming());
    const timer = setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return items.length ? (
    <ol className="queue">
      {items.map(({ title, start, end }) => (
        <li key={start + title}>
          <strong>{title}</strong>
          <time dateTime={start}>
            {dateFormat.formatRange(new Date(start), new Date(end))}
          </time>
        </li>
      ))}
    </ol>
  ) : (
    <p>No upcoming events.</p>
  );
}

export function Events() {
  const [view, setView] = useState<{ title: string; opener: HTMLElement }>();

  return (
    <section id="events" aria-labelledby="events-title">
      <div className="wrap">
        <span className="eyebrow">CIKS</span>
        <h2 id="events-title">Events</h2>
        <div className="event-entries">
          {[
            { title: "Upcoming Events", art: court, Icon: CalendarDays },
            { title: "Organized Events", art: study, Icon: Images },
          ].map(({ title, art, Icon }) => (
            <button
              key={title}
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => setView({ title, opener: e.currentTarget })}
            >
              <img
                src={art}
                loading="lazy"
                decoding="async"
                width="720"
                height="350"
                alt=""
              />
              <Icon aria-hidden />
              <span>{title}</span>
            </button>
          ))}
        </div>
        {view && (
          <Overlay
            label={view.title}
            opener={view.opener}
            close={() => setView(undefined)}
          >
            {view.title === "Upcoming Events" ? (
              <Queue />
            ) : (
              <Suspense fallback={<p role="status">Loading albums…</p>}>
                <Albums />
              </Suspense>
            )}
          </Overlay>
        )}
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
