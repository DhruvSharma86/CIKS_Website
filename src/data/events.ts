export type Photo = { src: string; alt: string };
export type CentreEvent = {
  title: string;
  date: string;
  description: string;
  cover: Photo;
  photos: Photo[];
};
export const events: CentreEvent[] = [];
