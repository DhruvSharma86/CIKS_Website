import { centre, university, location, contact } from "../data/site";
import "./closing.css";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";
import albums from "virtual:event-albums";
import type { Album, Photo } from "../data/events";

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "long",
  timeZone: "UTC",
});

function AlbumDate({ date }: { date: Album["date"] }) {
  return date ? (
    <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
  ) : (
    <small>Date pending confirmation</small>
  );
}

function Photograph({
  photo,
  cover = false,
}: {
  photo: Photo;
  cover?: boolean;
}) {
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={cover ? "min(70vw, 270px)" : "min(82vw, 960px)"}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
    />
  );
}

function Gallery({ album, back }: { album: Album; back: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const box = ref.current!;
    const opener = document.activeElement;
    const y = window.scrollY;
    box.showModal();
    return () => {
      box.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="album-title"
      onCancel={back}
      onClick={(e) => {
        if (e.target === e.currentTarget) back();
      }}
    >
      <div className="album-pages">
        <div className="album-toolbar">
          <button type="button" autoFocus onClick={back}>
            <ArrowLeft size={18} aria-hidden />
            Back
          </button>
          <AlbumDate date={album.date} />
        </div>
        <h3 id="album-title">{album.title}</h3>
        <p>{album.description ?? "Description pending confirmation."}</p>
        {[album.cover, ...album.gallery].map((photo) => (
          <Photograph key={photo.src} photo={photo} />
        ))}
      </div>
    </dialog>
  );
}

export function Events() {
  const [active, setActive] = useState<Album>();
  return (
    <section id="events" aria-labelledby="events-title">
      <div className="wrap">
        <span className="eyebrow">CIKS</span>
        <h2 id="events-title">Events</h2>
        {!albums.length ? (
          <p>Events will be listed here.</p>
        ) : (
          <ol className="album-stack">
            {albums.map((album) => (
              <li key={album.id}>
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setActive(album)}
                >
                  <Photograph photo={album.cover} cover />
                  <span>{album.title}</span>
                  <AlbumDate date={album.date} />
                </button>
              </li>
            ))}
          </ol>
        )}
        {active && <Gallery album={active} back={() => setActive(undefined)} />}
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
