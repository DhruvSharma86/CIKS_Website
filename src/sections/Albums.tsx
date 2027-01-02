import { useState, type CSSProperties } from "react";
import { useDeck } from "../components/Deck";
import { Overlay } from "../components/Overlay";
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
  const [failed, setFailed] = useState(false);
  if (failed) return <span>{photo.alt} (unavailable)</span>;
  return (
    <img
      draggable={false}
      onError={() => setFailed(true)}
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

export default function Albums({ mobile }: { mobile: boolean }) {
  const deck = useDeck(albums.length, mobile, "album");
  const [gallery, setGallery] = useState<{
    album: Album;
    opener: HTMLElement;
  }>();
  const album = gallery?.album;
  return (
    <>
      {!albums.length ? (
        <p>Events will be listed here.</p>
      ) : (
        <ol className="album-stack" {...deck.gestures}>
          {albums.map((album, index) => (
            <li
              key={album.id}
              style={{ "--depth": -index } as CSSProperties}
              {...deck.layer(index)}
            >
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(e) => setGallery({ album, opener: e.currentTarget })}
              >
                <Photograph photo={album.cover} cover />
                <span>{album.title}</span>
                <AlbumDate date={album.date} />
              </button>
            </li>
          ))}
        </ol>
      )}
      {deck.controls}
      {gallery && album && (
        <Overlay
          label={album.title}
          opener={gallery.opener}
          close={() => setGallery(undefined)}
        >
          <AlbumDate date={album.date} />
          <p>{album.description ?? "Description pending confirmation."}</p>
          {[album.cover, ...album.gallery].map((photo) => (
            <Photograph photo={photo} key={photo.src} />
          ))}
        </Overlay>
      )}
    </>
  );
}
