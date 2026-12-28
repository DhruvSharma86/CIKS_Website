import type { ChessPieceKey } from "../data/chess";

type PieceType = ChessPieceKey | "pawn";

/**
 * Refined heritage-crafted silhouette emblem for rosewood/sandalwood chess pieces.
 * Used as subtle brass piece identifiers and focus indicators (not generic game sprites).
 */
export function ChessPiece({
  type,
  className = "",
}: {
  type: PieceType;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 64"
      className={`chess-piece-emblem ${className}`}
      fill="currentColor"
      aria-hidden="true"
    >
      {type === "king" && (
        <path d="M22 4h4v5h5v4h-5v4c4 1 7 4 7 8 0 3-2 6-5 7l2 17h4v5H14v-5h4l2-17c-3-1-5-4-5-7 0-4 3-7 7-8v-4h-5V9h5V4zm-10 52h24v4H12v-4z" />
      )}
      {type === "queen" && (
        <path d="M24 6a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm-13 6a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zm26 0a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM13 18l5 9 6-13 6 13 5-9-3 14H16l-3-14zm5 16h12l2 15h4v5H12v-5h4l2-15zm-6 22h24v4H12v-4z" />
      )}
      {type === "bishop" && (
        <path d="M24 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm0 7c5 3 8 8 8 13 0 4-2 7-5 9l3 15h4v5H14v-5h4l3-15c-3-2-5-5-5-9 0-5 3-10 8-13zm-2 9v6h4v-6h-4zm-10 35h24v4H12v-4z" />
      )}
      {type === "knight" && (
        <path d="M18 11c5-4 13-3 17 2 3 4 4 10 3 18l-1 18h4v5H13v-5h4l2-11-6-3-2-7 5-7-3-4 5-6zm7 7a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-13 38h24v4H12v-4z" />
      )}
      {type === "rook" && (
        <path d="M13 9h5v6h4V9h4v6h4V9h5v11l-4 3 2 26h4v5H11v-5h4l2-26-4-3V9zm-1 47h24v4H12v-4z" />
      )}
      {type === "pawn" && (
        <path d="M24 12a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm-5 17h10l3 20h4v5H12v-5h4l3-20zm-7 27h24v4H12v-4z" />
      )}
    </svg>
  );
}
