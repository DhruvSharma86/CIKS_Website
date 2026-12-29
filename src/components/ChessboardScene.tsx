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
        <div className="chess-world">
          <div className="chess-backdrop" />
          <div className="chess-atmosphere" />
          <div className="chess-markers">
            {chessLeadership.map((leader) => (
              <button
                type="button"
                aria-label={"Explore " + leader.pieceLabel}
                aria-controls={"leader-" + leader.piece}
                key={leader.piece}
                className="chess-marker"
                onClick={(event) => {
                  const stage = event.currentTarget.closest(".chess-stage")!;
                  if (!stage.closest(".guided")) {
                    const panel = document.getElementById(
                      "leader-" + leader.piece,
                    )!;
                    panel.focus({ preventScroll: true });
                    panel.scrollIntoView({
                      block: "center",
                      behavior: "instant",
                    });
                  }
                }}
                style={{
                  left: leader.anchor.x + "%",
                  top: leader.anchor.y + "%",
                }}
              >
                <span className="chess-marker-ring" />
              </button>
            ))}
          </div>
        </div>
        <div className="chess-intro-overlay">
          <BookToChessTransition />
        </div>
        <div className="chess-profiles-layer">
          {chessLeadership.map((leader) => (
            <div
              key={leader.piece}
              tabIndex={-1}
              id={"leader-" + leader.piece}
              className="chess-profile-slot"
            >
              <LeadershipProfile leader={leader} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
