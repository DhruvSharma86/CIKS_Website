import { lightweight } from "../quality";
import { useState } from "react";
import { Download } from "lucide-react";
import { gsap } from "gsap";
import documents from "virtual:ciks-documents";
import { Overlay } from "../components/Overlay";
import "./resources.css";

function Chest() {
  return (
    <span className="coffer" aria-hidden="true">
      <span className="rim">
        <span className="lid">
          <i />
        </span>
      </span>
      <span className="casing">
        <i />
        <b />
        <i />
      </span>
    </span>
  );
}

// Match the dialog prop to the actual trigger before zooming. One timeline
// owns the camera, rear hinge and papers, including interrupted openings.
function openChest(box: HTMLDialogElement, source: HTMLElement) {
  const prop = source.querySelector(".coffer")!;
  const chest = box.querySelector(".coffer")!;
  const a = prop.getBoundingClientRect(),
    b = chest.getBoundingClientRect();
  const timeline = gsap.timeline({ defaults: { ease: "power2.inOut" } });
  if (lightweight) timeline.timeScale(1.5);
  timeline
    .from(chest, {
      x: a.left + a.width / 2 - b.left - b.width / 2,
      y: a.top + a.height / 2 - b.top - b.height / 2,
      scale: a.width / b.width,
      duration: 0.46,
    })
    .to(box.querySelector(".lid"), { rotationX: 117, duration: 0.45 }, 0.22)
    .from(
      box.querySelector(".manuscripts"),
      { y: 55, opacity: 0, scale: 0.84, duration: 0.32 },
      0.45,
    )
    .from(
      box.querySelector(".album-toolbar"),
      { opacity: 0, duration: 0.2 },
      0.2,
    );
  return {
    reverse(done: () => void) {
      if (!timeline.time()) done();
      else
        timeline
          .eventCallback("onReverseComplete", done)
          .timeScale(1.35)
          .reverse();
    },
    dispose() {
      timeline.kill();
    },
  };
}

export function Resources() {
  const [source, setSource] = useState<HTMLButtonElement>();
  return (
    <section id="resources" aria-labelledby="resources-title">
      <h2 id="resources-title">Resources</h2>
      <button
        type="button"
        className="chest-trigger"
        aria-haspopup="dialog"
        onClick={(e) => setSource(e.currentTarget)}
      >
        <Chest />
        <span>Open the Knowledge Chest</span>
      </button>
      {source && (
        <Overlay
          label="Knowledge Chest"
          opener={source}
          close={() => setSource(undefined)}
          animate={openChest}
        >
          <Chest />
          <div
            className="manuscripts"
            tabIndex={0}
            role="region"
            aria-label="Downloadable documents"
          >
            {!documents.length ? (
              <p>No documents available yet.</p>
            ) : (
              documents.map((doc) => (
                <a
                  key={doc.filename}
                  href={doc.url}
                  download={doc.filename.split("/").pop()}
                >
                  <span>
                    <small>{doc.category}</small>
                    <strong>{doc.title}</strong>
                    {doc.description && <span>{doc.description}</span>}
                    {doc.published && (
                      <time dateTime={doc.published}>{doc.published}</time>
                    )}
                  </span>
                  <Download aria-label="Download PDF" />
                </a>
              ))
            )}
          </div>
        </Overlay>
      )}
    </section>
  );
}
