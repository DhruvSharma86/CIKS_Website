// Centralized editable configuration for the V11 Chaturaṅga-inspired Chessboard experience.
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
  /** Optional eyebrow above the portrait/name (used for the Director). */
  eyebrow?: string;
  name: string;
  designation: string;
  organization: string;
  /** Approved quotation or short message. */
  message?: string;
  bio?: string;
  /**
   * Portrait path relative to public/.
   * Example: "images/portraits/leadership/director.webp"
   * Leave blank until an approved photograph is placed in public/images/portraits/.
   */
  portrait: string;
  /** Accessible alt text for the uploaded portrait. */
  portraitAlt: string;
  /** CSS object-position for portrait framing (e.g. "50% 20%"). */
  objectPosition: string;
  /** Label shown inside the 3:4 frame when no photograph exists or fails to load. */
  placeholder: string;
  /** Placement side relative to the focused piece ("left" | "right"). */
  side: "left" | "right";
  /** Physical coordinate of the piece on the chessboard painting (0-100%). */
  anchor: { x: number; y: number };
  /** Camera framing when presenting this piece. */
  camera: CameraTarget;
};

export const chessScene = {
  establish: { x: 50, y: 52, scale: 1.0 } satisfies CameraTarget,
  pawnsOverview: { x: 50, y: 58, scale: 1.12 } satisfies CameraTarget,
};

type Position = Pick<ChessLeaderRecord, "side" | "anchor" | "camera">;
const positions: Record<ChessPieceKey, Position> = {
  king: {
    side: "right",
    anchor: { x: 60, y: 59.5 },
    camera: { x: 61.5, y: 53, scale: 2.0 },
  },
  queen: {
    side: "left",
    anchor: { x: 56.25, y: 61.3 },
    camera: { x: 56.5, y: 54.5, scale: 1.92 },
  },
  bishop: {
    side: "right",
    anchor: { x: 52.4, y: 63.6 },
    camera: { x: 51.8, y: 56.5, scale: 1.88 },
  },
  knight: {
    side: "left",
    anchor: { x: 48.3, y: 65.1 },
    camera: { x: 46.8, y: 58.2, scale: 1.88 },
  },
  rook: {
    side: "right",
    anchor: { x: 43.9, y: 67.2 },
    camera: { x: 41.2, y: 59.5, scale: 1.85 },
  },
};

/**
 * Editable mapping from the five leadership chess pieces to institutional leaders.
 * To add a portrait: place the file under public/images/portraits/leadership/
 * and set `portrait` below (e.g. "images/portraits/leadership/director.webp").
 */
const leaders: Omit<ChessLeaderRecord, keyof Position>[] = [
  {
    // DIRECTOR (King) — replace name, portrait, message, and bio here when ready.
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
    portraitAlt: "Director, Centre for Indian Knowledge Systems",
    objectPosition: "50% 20%",
    placeholder: "Director's Portrait",
  },
  {
    // QUEEN — drop approved image at public/images/portraits/leadership/queen.webp
    piece: "queen",
    pieceLabel: "Queen",
    sanskritHint: "Mantrī · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    portraitAlt: "Queen leadership representative",
    objectPosition: "50% 20%",
    placeholder: "Queen's Portrait",
  },
  {
    // BISHOP — drop approved image at public/images/portraits/leadership/bishop.webp
    piece: "bishop",
    pieceLabel: "Bishop",
    sanskritHint: "Gaja · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    portraitAlt: "Bishop leadership representative",
    objectPosition: "50% 20%",
    placeholder: "Bishop's Portrait",
  },
  {
    // KNIGHT — drop approved image at public/images/portraits/leadership/knight.webp
    piece: "knight",
    pieceLabel: "Knight",
    sanskritHint: "Aśva · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    portraitAlt: "Knight leadership representative",
    objectPosition: "50% 20%",
    placeholder: "Knight's Portrait",
  },
  {
    // ROOK — drop approved image at public/images/portraits/leadership/rook.webp
    piece: "rook",
    pieceLabel: "Rook",
    sanskritHint: "Ratha · Leadership",
    name: "Name pending",
    designation: "Leadership Representative · Pending confirmation",
    organization: "Centre for Indian Knowledge Systems",
    message: "Profile and approved message pending confirmation.",
    portrait: "",
    portraitAlt: "Rook leadership representative",
    objectPosition: "50% 20%",
    placeholder: "Rook's Portrait",
  },
];

export const chessLeadership = leaders.map((leader) => ({
  ...leader,
  ...positions[leader.piece],
}));
