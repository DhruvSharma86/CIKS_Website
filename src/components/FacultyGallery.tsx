import { faculty } from "../data/people";
import { HorizontalGallery } from "./HorizontalGallery";

export function FacultyGallery() {
  return (
    <HorizontalGallery
      id="faculty"
      eyebrow="Academic Corridor"
      title="Faculty"
      people={faculty}
      emptyMessage="Faculty profiles are awaiting institutional confirmation."
    />
  );
}
