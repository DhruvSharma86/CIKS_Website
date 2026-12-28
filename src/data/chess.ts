// Centralized editable configuration for the V9 Chaturaṅga-inspired Chessboard experience.
// Modern chess pieces are used with Indian heritage craftsmanship; this is not claimed as
// an exact historical reconstruction of Chaturaṅga.

export type ChessPieceKey = "king" | "queen" | "bishop" | "knight" | "rook";

export type CameraTarget = {
  /** Horizontal focal point on the chessboard scene (percentage 0-100). */
  x: number;
  /** Vertical focal point on the chessboard scene (percentage 0-100). */
  y: number;
  /** Camera zoom factor relative to the full establishing scene. */
  scale: number;
};

export type ChessLeaderRecord = {
  piece: ChessPieceKey;
  pieceLabel: string;
  sanskritHint?: string;
  /** Optional eyebrow above the name (used for the Director). */
  eyebrow?: string;
  name: string;
  designation: string;
  organization: string;
  /** Optional approved quotation or short message. */
  message?: string;
  bio?: string;
  /** Path relative to public/, e.g. "people/director.webp". Leave blank until approved. */
  portrait: string;
  /** Portrait placement alignment relative to the focused piece ("left" | "right"). */
  side: "left" | "right";
  /** Physical coordinate of the piece on the chessboard painting (0-100%). */
  anchor: { x: number; y: number };
  /** Camera framing when presenting this piece. */
  camera: CameraTarget;
};

export type FoundingPawnRecord = {
  id: string;
  slot: number;
  name: string;
  designation: string;
  portrait: string;
  note?: string;
};

export const chessScene = {
  /** Scroll distance for the book-to-chess transition + piece sequence in viewport heights. */
  travel: 460,
  mobileTravel: 280,
  scrub: 0.35,
  /** Camera framing showing the closed book on the table beside the chessboard. */
  bookOnTable: { x: 24, y: 66, scale: 1.38 } satisfies CameraTarget,
  /** Full establishing chessboard view after camera rotates from the book. */
  establish: { x: 50, y: 52, scale: 1.0 } satisfies CameraTarget,
  /** Slight retreat framing the row of eight founding pawns. */
  pawnsOverview: { x: 50, y: 58, scale: 1.12 } satisfies CameraTarget,
  /** Horizontal founding pawn spacing in px. */
  pawnGap: 32,
  pawnCardWidth: 256,
  pawnMobileWidth: 224,
};

/**
 * Editable mapping from the five leadership chess pieces to institutional leaders.
 * Keep placeholders clearly marked until official names, designations and portraits are confirmed.
 */
export const chessLeadership: ChessLeaderRecord[] = [
  {
    // DIRECTOR (King) — edit name, portrait (path under public/), message, and bio here when ready.
    piece: "king",
    pieceLabel: "King",
    sanskritHint: "Rājā · Leadership",
    eyebrow: "Under the Guidance of",
    name: "Name pending",
    designation: "Director, Centre for Indian Knowledge Systems",
    organization: "Parul University",
    message: "Official message pending approval.",
    bio: "Biography pending approval.",
    portrait: "",
    side: "right",
    anchor: { x: 61.5, y: 53 },
    camera: { x: 61.5, y: 53, scale: 2.0 },
  },
  {
    piece: "queen",
    pieceLabel: "Queen",
    sanskritHint: "Mantrī · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    side: "left",
    anchor: { x: 56.5, y: 54.5 },
    camera: { x: 56.5, y: 54.5, scale: 1.92 },
  },
  {
    piece: "bishop",
    pieceLabel: "Bishop",
    sanskritHint: "Gaja · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    side: "right",
    anchor: { x: 51.8, y: 56.5 },
    camera: { x: 51.8, y: 56.5, scale: 1.88 },
  },
  {
    piece: "knight",
    pieceLabel: "Knight",
    sanskritHint: "Aśva · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    side: "left",
    anchor: { x: 46.8, y: 58.2 },
    camera: { x: 46.8, y: 58.2, scale: 1.88 },
  },
  {
    piece: "rook",
    pieceLabel: "Rook",
    sanskritHint: "Ratha · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    side: "right",
    anchor: { x: 41.2, y: 59.5 },
    camera: { x: 41.2, y: 59.5, scale: 1.85 },
  },
];

/**
 * Official V9 count: EXACTLY EIGHT founding A.S.T.R.Ā representatives.
 * Each pawn represents one founding member — the foundation and collective strength of CIKS.
 */
export const foundingPawns: FoundingPawnRecord[] = [
  { id: "pawn-01", slot: 1, name: "Founding Member 01", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-02", slot: 2, name: "Founding Member 02", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-03", slot: 3, name: "Founding Member 03", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-04", slot: 4, name: "Founding Member 04", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-05", slot: 5, name: "Founding Member 05", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-06", slot: 6, name: "Founding Member 06", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-07", slot: 7, name: "Founding Member 07", designation: "A.S.T.R.Ā · Pending", portrait: "" },
  { id: "pawn-08", slot: 8, name: "Founding Member 08", designation: "A.S.T.R.Ā · Pending", portrait: "" },
];
