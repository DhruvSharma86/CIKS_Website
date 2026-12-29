import { chessLeadership } from "../data/chess";
import { BookToChessTransition } from "./BookToChessTransition";
import { LeadershipProfile } from "./LeadershipProfile";
import "./chess.css";

// The courtyard is already visible through the passage during the approach.
// Its camera and the five profile cues are sampled from the shared route.
export function ChessboardScene() {
  return (
    <section
      id="leadership"
      className="chess-section"
      aria-labelledby="leadership-heading"
    >
      <div className="chess-stage">
        <div className="chess-world" aria-hidden="true">
          <div className="chess-backdrop" />
          <div className="chess-atmosphere" />
          <div className="chess-markers">
            {chessLeadership.map((leader) => (
              <span
                key={leader.piece}
                className="chess-marker"
                style={{
                  left: leader.anchor.x + "%",
                  top: leader.anchor.y + "%",
                }}
              >
                <span className="chess-marker-ring" />
              </span>
            ))}
          </div>
        </div>
        <div className="chess-intro-overlay">
          <BookToChessTransition />
        </div>
        <div className="chess-profiles-layer">
          {chessLeadership.map((leader) => (
            <div key={leader.piece} className="chess-profile-slot">
              <LeadershipProfile leader={leader} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
