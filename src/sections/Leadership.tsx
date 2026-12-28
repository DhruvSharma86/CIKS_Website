import { ChessboardScene } from "../components/ChessboardScene";
import { FoundingPawnGallery } from "../components/FoundingPawnGallery";

/**
 * V10 Leadership & Founding experience:
 * - ChessboardScene: Book beside board -> King (Director) -> Queen -> Bishop -> Knight -> Rook
 * - FoundingPawnGallery (#founders): Horizontal row of EXACTLY 8 founding A.S.T.R.Ā pawns
 * (Standalone Faculty and Staff sections removed per V10.)
 */
export function Leadership() {
  return (
    <>
      <ChessboardScene />
      <FoundingPawnGallery />
    </>
  );
}
