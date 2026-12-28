import { useState } from "react";
import type { ChessLeaderRecord } from "../data/chess";
import { ChessPiece } from "./ChessPiece";

/**
 * Reusable editorial leadership presentation integrated cleanly into the chessboard composition.
 * Uses transparent dark-warm scrim styling (no opaque white generic card).
 */
export function LeadershipProfile({
  leader,
  active,
}: {
  leader: ChessLeaderRecord;
  active?: boolean;
}) {
  const [failed, setFailed] = useState(false);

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

      <div className="chess-profile-body">
        {leader.portrait && !failed && (
          <div className="chess-portrait-mount">
            <img
              src={import.meta.env.BASE_URL + leader.portrait}
              alt={`${leader.name}, ${leader.designation}`}
              loading="lazy"
              onError={() => setFailed(true)}
            />
          </div>
        )}

        <div className="chess-profile-copy">
          {leader.eyebrow && (
            <span className="chess-eyebrow">{leader.eyebrow}</span>
          )}
          <h3>{leader.name}</h3>
          <p className="chess-designation">
            {leader.designation}
            <br />
            <span>{leader.organization}</span>
          </p>
          {!leader.portrait && (
            <span className="chess-pending-tag">Portrait pending approval</span>
          )}
          {leader.message && (
            <blockquote className="chess-quote">{leader.message}</blockquote>
          )}
          {leader.bio && <p className="chess-bio">{leader.bio}</p>}
        </div>
      </div>
    </article>
  );
}
