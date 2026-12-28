import { logos } from "../data/assets";
import { domains } from "../data/domains";
import { centre, university } from "../data/site";
import { KnowledgeBook } from "./KnowledgeBook";
import "./book.css";

function Rosette({ petals = 16 }: { petals?: number }) {
  return (
    <svg
      viewBox="-54 -54 108 108"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <circle r="51" />
      <circle r="48" />
      <circle r="19" />
      {Array.from({ length: petals }, (_, i) => (
        <g key={i} transform={`rotate(${(i * 360) / petals})`}>
          <path d="M0 -15 Q-11 -26 0 -46 Q11 -26 0 -15Z" />
          <path d="M0 -20V-38 M0 -9Q-6 -16 0 -21Q6 -16 0 -9" />
        </g>
      ))}
      <circle r="9" />
      <circle r="4" fill="currentColor" />
    </svg>
  );
}

/**
 * Single unified physical Knowledge Book experience.
 * After the camera retreats from the Vision & Mission wall:
 * 1. The room is framed inside an open illustrated manuscript spread.
 * 2. The manuscript closes naturally around its central spine.
 * 3. The closed deep heritage-maroon & antique-gold CIKS cover holds briefly.
 * 4. THE SAME physical book opens directly to the REAL interactive KnowledgeBook Index (11 domains).
 * Zero dummy index lines. Zero duplicate book sections.
 */
export function BookTransition() {
  return (
    <div className="book-stage" id="domains">
      <div className="book-frame" aria-hidden="true">
        <div className="book-spine-shadow" />
      </div>

      <div className="book">
        {/* The ONE real interactive Knowledge Book revealed directly when the cover opens */}
        <div className="book-real-index">
          <KnowledgeBook domains={domains} />
        </div>

        {/* Right static illustrated folio during initial manuscript framing & closing */}
        <div className="folio right-page" aria-hidden="true">
          <Rosette petals={12} />
          <span className="folio-sanskrit">Vijñāna</span>
          <small className="folio-roman">II</small>
        </div>

        {/* Left hinged leaf: inner illustrated face + outer maroon/gold CIKS cover */}
        <div className="turning-page" aria-hidden="true">
          <div className="folio left-page">
            <Rosette petals={8} />
            <span className="folio-sanskrit">Pramāṇa</span>
            <small className="folio-roman">I</small>
          </div>
          <div className="binding">
            <div className="binding-frame">
              {logos.centre ? (
                <img
                  className="binding-logo"
                  src={import.meta.env.BASE_URL + logos.centre}
                  alt={centre}
                />
              ) : (
                <Rosette petals={16} />
              )}
              <span className="binding-mark">CIKS</span>
              <span className="binding-title">{centre}</span>
              <span className="binding-uni">{university}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
