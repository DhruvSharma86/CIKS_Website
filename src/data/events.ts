export type Photo = {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
};
export type Album = {
  id: string;
  title: string;
  date: string | null;
  description: string | null;
  cover: Photo;
  gallery: Photo[];
};
