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
  date: string;
  description: string;
  cover: Photo;
  gallery: Photo[];
};
