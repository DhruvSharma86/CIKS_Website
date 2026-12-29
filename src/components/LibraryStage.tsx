import { ZoomIn } from "lucide-react";

import { library, study } from "../data/animation";

import { Leadership } from "../sections/Leadership";

import { vision, objectives, draft, syllabus } from "../data/site";
import "./library.css";
import "./parchment.css";
import "./passage.css";

export function LibraryStage() {
  return (
    <div className="passage" data-end={library.astra}>
      <div className="library-text wrap">
        <section id="vision">
          {study.frames.map(({ id, title }) => (
            <div key={id} data-copy={id}>
              <h2>{title}</h2>
              {id === "vision" ? (
                <p>{vision}</p>
              ) : (
                <ol>
                  {objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ol>
              )}
            </div>
          ))}
        </section>
        <section id="syllabus">
          <h2>{syllabus.title}</h2>
          <p>{syllabus.summary}</p>
          {syllabus.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </section>
      </div>
      <div className="facade">
        <section id="about" className="introduction">
          <div className="wrap split">
            <div>
              <span className="eyebrow">About CIKS</span>
              <h2>A Living Tradition of Knowledge</h2>
            </div>
            <p>{draft.intro}</p>
          </div>
        </section>
        <div className="reading-room">
          <canvas className="table-surface" aria-hidden="true" />
          <div
            className="study-painting"
            style={{ width: study.width, height: study.height }}
          >
            <div className="study-rear">
              {study.frames.map(({ id, title, y }) => (
                <button
                  key={id}
                  className="wall-frame"
                  data-statement={id}
                  style={{
                    left: study.frameX - study.frameWidth / 2,
                    top: y - study.frameHeight / 2,
                    width: study.frameWidth,
                    height: study.frameHeight,
                  }}
                  aria-haspopup="dialog"
                  aria-label={"Read " + title}
                >
                  <span>
                    <b>{title}</b>
                    <em>Read statement →</em>
                  </span>
                </button>
              ))}
            </div>
            <div className="desk-details" aria-hidden="true" />
            <div className="study-apron" />
          </div>
          <canvas className="library-view" aria-hidden="true" />
          <div className="exterior" aria-hidden="true">
            <div className="pavement" />
            <div className="hinges">
              <div className="left-door door">
                <i />
              </div>
              <div className="right-door door">
                <i />
              </div>
            </div>
            <div className="masonry" />
          </div>
          <div className="book-actions" hidden>
            <button
              data-reader
              aria-label="Enlarge page"
              aria-haspopup="dialog"
            >
              <ZoomIn size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <dialog aria-label="Knowledge Book">
          <div className="scroll-roller scroll-roller-top" aria-hidden="true" />
          <div className="reader-sheet">
            <form method="dialog">
              <button autoFocus>Close ×</button>
            </form>
            <div className="reader-copy" tabIndex={-1} />
          </div>
          <div
            className="scroll-roller scroll-roller-bottom"
            aria-hidden="true"
          />
        </dialog>
        <Leadership />
        <div className="drape" aria-hidden="true">
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
