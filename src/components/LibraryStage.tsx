import type { CSSProperties } from "react";
import { library } from "../data/animation";
import { domains } from "../data/domains";
import { draft } from "../data/site";
import "./library.css";

export function LibraryStage() {
  return (
    <div className="passage" data-end={library.end}>
      <div className="facade">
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
          <button data-reader>Read text</button>
          <a href="#domains">Index →</a>
          <a href="#vision">← Vision</a>
          <button data-back>← Index</button>
        </div>
        <dialog aria-label="Knowledge Book">
          <form method="dialog">
            <button>Close ×</button>
          </form>
          <div />
        </dialog>
      </div>
      <div className="library-text wrap">
        <section id="vision">
          <small>Draft for review</small>
          <h2>Vision</h2>
          <p>{draft.vision}</p>
          <h2>Mission</h2>
          <p>{draft.mission}</p>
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
    </div>
  );
}
