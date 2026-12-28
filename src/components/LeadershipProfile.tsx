import type { ChessLeaderRecord } from "../data/chess";
import { ChessPiece } from "./ChessPiece";
import { PortraitFrame } from "./PortraitFrame";

/**
 * Reusable editorial leadership presentation integrated cleanly into the chessboard composition.
 * Director (King) order:
 * 1. King / Rājā identification
 * 2. Under the Guidance of
 * 3. Director's 3:4 Portrait Frame
 * 4. Director's name
 * 5. Official designation
 * 6. Parul University
 * 7. Director's quote or message
 * 8. Biography (if available)
 */
export function LeadershipProfile({
  leader,
  active,
}: {
  leader: ChessLeaderRecord;
  active?: boolean;
}) {
  return (
    <article
      className={`chess-profile align-${leader.side}${active ? " is-active" : ""}`}
      data-piece={leader.piece}
      aria-label={`${leader.pieceLabel}: ${leader.name}`}
    >
      <div className="chess-profile-badge">
        <ChessPiece type={leader.piece} />
        <div>
          <span className="chess-piece-name">{leader.pieceLabel}</span>
          {leader.sanskritHint && (
            <small className="chess-piece-hint">{leader.sanskritHint}</small>
          )}
        </div>
      </div>

      {leader.eyebrow && (
        <span className="chess-eyebrow">{leader.eyebrow}</span>
      )}

      <div className="chess-profile-body">
        <PortraitFrame
          src={leader.portrait}
          alt={leader.portraitAlt}
          objectPosition={leader.objectPosition}
          placeholder={leader.placeholder}
          className="is-leader"
        />

        <div className="chess-profile-copy">
          <h3>{leader.name}</h3>
          <p className="chess-designation">
            {leader.designation}
            <br />
            <span>{leader.organization}</span>
          </p>
          {leader.message && (
            <blockquote className="chess-quote">{leader.message}</blockquote>
          )}
          {leader.bio && <p className="chess-bio">{leader.bio}</p>}
        </div>
      </div>
    </article>
  );
}
