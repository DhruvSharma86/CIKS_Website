import { staff } from "../data/people";
import { HorizontalGallery } from "./HorizontalGallery";

export function StaffGallery() {
  return (
    <HorizontalGallery
      id="staff"
      eyebrow="Centre Administration"
      title="Staff"
      people={staff}
      emptyMessage="Staff profiles are awaiting institutional confirmation."
    />
  );
}
