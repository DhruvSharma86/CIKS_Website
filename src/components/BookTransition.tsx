import "./book.css";

function Rosette({ petals = 16 }: { petals?: number }) {
  return (
    <svg viewBox="-54 -54 108 108" fill="none" stroke="currentColor">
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

// The front and back faces rotate together on the inner edge of the left page.
export function BookTransition() {
  return (
    <div className="book-stage" aria-hidden="true">
      <div className="book">
        <div className="book-title">
          Indian
          <br />
          Knowledge
          <br />
          Domains
        </div>
        <div className="folio right-page">
          <Rosette petals={12} />
          <span>Vijñāna</span>
          <small>II</small>
        </div>
        <div className="turning-page">
          <div className="folio left-page">
            <Rosette petals={8} />
            <span>Pramāṇa</span>
            <small>I</small>
          </div>
          <div className="binding">
            <Rosette />
            <span>CIKS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
