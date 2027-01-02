import { SyllabusIndex } from "./SyllabusIndex";

import { library, study } from "../data/animation";

import { ChessboardScene } from "./ChessboardScene";
import { Students } from "./Students";

import { vision, objectives, draft } from "../data/site";
import "./library.css";
import "./parchment.css";
import "./passage.css";

export function LibraryStage() {
  return (
    <div className="passage" data-end={library.astra}>
      <div className="library-text wrap">
        <section id="about" data-copy="about">
          <h2>About CIKS</h2>
          <h3>{draft.heading}</h3>
          <p>{draft.intro}</p>
        </section>
        <section id="vision">
          <div data-copy="vision">
            <h2>Vision</h2>
            <p>{vision}</p>
          </div>
          <div data-copy="objectives">
            <h2>Objectives</h2>
            <ol>
              {objectives.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      <div className="facade">
        <div className="reading-room">
          <canvas className="table-surface" aria-hidden="true" />
          <div
            className="study-painting"
            style={{ width: study.width, height: study.height }}
          >
            <div className="study-rear">
              <div
                className="wall-frames"
                style={{
                  transformOrigin:
                    study.frameX + "px " + study.frames[1].y + "px",
                }}
              >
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
                  >
                    <span className="glass glaze">
                      <b>{title}</b>
                      <em>Read statement →</em>
                    </span>
                  </button>
                ))}
              </div>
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
        </div>
        <SyllabusIndex />
        <dialog aria-label="CIKS">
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
        <ChessboardScene />
        <Students />
        <div className="drape" aria-hidden="true">
          <i />
          <i />
        </div>
      </div>
    </div>
  );
}
