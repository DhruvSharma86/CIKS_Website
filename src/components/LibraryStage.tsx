import { ZoomIn } from "lucide-react";
import type { CSSProperties } from "react";
import { library, study } from "../data/animation";
import { domains } from "../data/domains";
import { Leadership } from "../sections/Leadership";
import { Passage } from "./Passage";
import { centre, university, location, draft, contact } from "../data/site";
import "./library.css";
import "./passage.css";

export function LibraryStage() {
  return (
    <div className="passage" data-end={library.end}>
      <div className="library-text wrap">
        <section id="vision">
          {study.frames.map(({ id, title }) => (
            <div key={id} data-copy={id}>
              <small>Draft for review</small>
              <h2>{title}</h2>
              <p>{draft[id]}</p>
            </div>
          ))}
        </section>
        <section id="domains">
          <h2>Indian Knowledge Domains</h2>
          <ol>
            {domains.map((d) => (
              <li key={d.name}>
                <h3>{d.name}</h3>
                <strong>{d.field}</strong>
                <p>{d.description}</p>
              </li>
            ))}
          </ol>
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
          <div className="index-actions" hidden>
            {domains.map((d, i) => (
              <button
                key={d.name}
                data-domain={i}
                aria-label={d.name + " — " + d.field}
                style={
                  { "--row": i % 6, "--side": i < 6 ? -1 : 1 } as CSSProperties
                }
              />
            ))}
          </div>
          <div className="book-actions" hidden>
            <button
              data-reader
              aria-label="Enlarge page"
              aria-haspopup="dialog"
            >
              <ZoomIn size={20} aria-hidden="true" />
            </button>
            <button data-back>← Index</button>
          </div>
        </div>
        <dialog aria-label="Knowledge Book">
          <form method="dialog">
            <button autoFocus>Close ×</button>
          </form>
          <div />
        </dialog>
        <Leadership />
        <section id="contact" className="contact-room">
          <div className="contact-view">
            <div className="arcade" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="wrap split">
              <div>
                <span className="eyebrow">Contact</span>
                <h2>{centre}</h2>
              </div>
              <div>
                <h3>{university}</h3>
                <p>{location}</p>
                <p>{contact}</p>
              </div>
            </div>
          </div>
        </section>
        <Passage />
      </div>
    </div>
  );
}
