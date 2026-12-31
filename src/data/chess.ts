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

// Front rank traced on a 2000 × 1125 rendering, local origin (790, 510).
export const pieceLight: Record<
  ChessPieceKey,
  { base: [number, number]; path: string }
> = {
  king: {
    base: [410, 235],
    path: "M406 75h10v5h6v11h-6v8Q443 103 425 133Q441 143 423 151Q425 178 433 190L430 199Q456 235 411 236Q363 237 391 200L388 191Q398 168 399 151Q382 143 397 133Q381 103 406 99V92H401V80H406Z",
  },
  queen: {
    base: [334, 252],
    path: "M328 115Q332 98 341 109L341 115Q354 115 357 125L348 150Q365 159 346 166Q347 190 357 210L354 216Q385 248 334 252Q287 252 310 217L309 210Q323 185 321 166Q306 160 320 150L312 125Q316 116 328 115Z",
  },
  bishop: {
    base: [256, 268],
    path: "M251 146Q247 132 261 138L261 146Q284 167 267 184Q282 196 266 200Q270 227 277 234L274 238Q304 267 256 268Q207 268 238 238L236 233Q245 222 246 200Q229 194 246 184Q232 171 251 146Z",
  },
  knight: {
    base: [177, 285],
    path: "M155 240Q139 183 172 162L181 157L179 169L188 164Q191 176 208 187Q210 204 195 198L188 195L180 205Q217 240 192 249Q225 282 178 285Q133 285 158 251Q146 247 155 240Z",
  },
  rook: {
    base: [89, 303],
    path: "M65 196L74 191L79 198L81 188H92L96 197L102 191L111 196V214L104 222Q103 252 113 266L111 272Q139 302 90 303Q40 303 65 272L63 266Q76 238 74 222L65 214Z",
  },
};
