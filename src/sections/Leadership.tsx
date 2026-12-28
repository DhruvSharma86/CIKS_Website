import { DirectorChamber } from "../components/DirectorChamber";
import { FacultyGallery } from "../components/FacultyGallery";
import { StaffGallery } from "../components/StaffGallery";

export function Leadership() {
  return (
    <>
      <DirectorChamber />
      <div className="lintel stone" aria-hidden="true" />
      <FacultyGallery />
      <StaffGallery />
    </>
  );
}
