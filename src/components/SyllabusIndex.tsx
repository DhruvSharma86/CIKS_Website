import chapters from "../data/syllabus/index.json";
import "./syllabus.css";

export function SyllabusIndex() {
  const middle = Math.ceil(chapters.length / 2);
  return (
    <section id="syllabus" className="book-index" aria-label="Syllabus index">
      {[0, middle].map((offset, side) => (
        <div key={side} className="index-page">
          <h2>{side ? "Index" : "Syllabus"}</h2>
          <div className="index-links">
            {chapters.slice(offset, offset + middle).map(({ id, title }, i) => (
              <a
                key={id}
                href={"?chapter=" + encodeURIComponent(id)}
                onClick={(event) => {
                  // A native Back from a scroll-only visit must return to the book too.
                  if (
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey &&
                    !event.altKey
                  )
                    history.replaceState(history.state, "", "#syllabus");
                }}
              >
                <span>
                  {String(offset + i + 1).padStart(2, "0")}{" "}
                  <span aria-hidden="true">—</span>
                </span>
                <span className="chapter-title">{title}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
