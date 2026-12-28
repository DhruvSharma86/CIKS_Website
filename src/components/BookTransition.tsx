import { logos } from "../data/assets";
import { centre, university } from "../data/site";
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
 * Reusable scroll-driven CIKS Book Transition.
 * After the camera retreats from the Vision & Mission wall:
 * 1. The room is framed inside an open book spread with spine & page edges.
 * 2. The left cover/folio rotates 180deg around the central spine to close.
 * 3. The closed deep heritage-maroon CIKS cover holds briefly.
 * 4. The right-side cover reopens to reveal the Knowledge Book Index preview.
 */
export function BookTransition() {
  return (
    <div className="book-stage" aria-hidden="true">
      <div className="book-frame">
        <div className="book-spine-shadow" />
      </div>

      <div className="book">
        {/* Revealed right-side preview underneath the closing cover */}
        <div className="folio preview-index-right">
          <div className="preview-rule" />
          <span className="preview-label">Knowledge Domains</span>
          <small className="preview-sub">Chapters VII – XII</small>
          <div className="preview-lines">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <small className="preview-folio">Index · II</small>
        </div>

        {/* Underneath left-side index preview shown when cover reopens */}
        <div className="folio preview-index-left">
          <div className="preview-rule" />
          <span className="preview-label">CIKS Index</span>
          <small className="preview-sub">Chapters I – VI</small>
          <div className="preview-lines">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <small className="preview-folio">Index · I</small>
        </div>

        {/* Right static open folio during framing & closing */}
        <div className="folio right-page">
          <Rosette petals={12} />
          <span className="folio-sanskrit">Vijñāna</span>
          <small className="folio-roman">II</small>
        </div>

        {/* Left hinged leaf: inner open face + outer maroon/gold CIKS cover */}
        <div className="turning-page">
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
