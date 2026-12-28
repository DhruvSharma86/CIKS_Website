import { ChessboardScene } from "../components/ChessboardScene";
import { FoundingPawnGallery } from "../components/FoundingPawnGallery";
import { FacultyGallery } from "../components/FacultyGallery";
import { StaffGallery } from "../components/StaffGallery";

/**
 * V9 Leadership & Founding experience:
 * - ChessboardScene: Book beside board -> King (Director) -> Queen -> Bishop -> Knight -> Rook
 * - FoundingPawnGallery (#founders): Horizontal row of EXACTLY 8 founding A.S.T.R.Ā pawns
 * - FacultyGallery & StaffGallery: Preserved separate horizontal corridors
 */
export function Leadership() {
  return (
    <>
      <ChessboardScene />
      <FoundingPawnGallery />
      <div className="lintel stone" aria-hidden="true" />
      <FacultyGallery />
      <StaffGallery />
    </>
  );
}
