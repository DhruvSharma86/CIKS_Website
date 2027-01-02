import { chessLeadership, pieceLight } from "../data/chess";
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
          <svg
            className="piece-lights"
            viewBox="800 540 480 360"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="rim">
                <stop stopColor="#ffe6ac" />
                <stop offset=".25" stopColor="#fac579" stopOpacity=".25" />
                <stop offset=".72" stopColor="#ffdda1" stopOpacity=".08" />
                <stop offset="1" stopColor="#ffe0a0" />
              </linearGradient>
              <radialGradient id="glint">
                <stop stopColor="#ffd793" stopOpacity=".6" />
                <stop offset="1" stopColor="#ffbe62" stopOpacity="0" />
              </radialGradient>
            </defs>
            {chessLeadership.map(({ piece }) => {
              const {
                base: [x, y],
                path,
              } = pieceLight[piece];
              return (
                <g key={piece} transform="translate(790 510)">
                  <ellipse
                    cx={x}
                    cy={y - 70}
                    rx="64"
                    ry="112"
                    fill="url(#glint)"
                    opacity=".34"
                  />
                  <ellipse
                    cx={x}
                    cy={y + 2}
                    rx="51"
                    ry="11"
                    fill="url(#glint)"
                  />
                  <path
                    d={path}
                    fill="url(#rim)"
                    fillOpacity=".32"
                    stroke="url(#rim)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })}
          </svg>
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
              />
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
