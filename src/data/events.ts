import manifest from "./events.json";

export type Photo = { src: string; alt: string };
export type CentreEvent = {
  title: string;
  date: string;
  description: string;
  cover: Photo;
  gallery: Photo[];
};
function prepare(event: CentreEvent) {
  const [year, month] = event.date.split("-");
  const resolve = (photo: Photo) => ({
    ...photo,
    src: `images/events/${year}/${month}/${photo.src}`,
  });
  return {
    ...event,
    cover: resolve(event.cover),
    gallery: event.gallery.map(resolve),
  };
}

export const events = manifest
  .map(prepare)
  .sort((a, b) => b.date.localeCompare(a.date));
