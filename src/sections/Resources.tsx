import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Download, ExternalLink, ChevronDown } from "lucide-react";
import documents from "virtual:ciks-documents";
import chest from "../art/manuscript-chest-960.webp";
import small from "../art/manuscript-chest-480.webp";
import "./resources.css";

// Scroll-linked stacking depth constants (Parul University Campus Life pattern).
// Adjusting these tunes how far covered cards recede without changing layout flow.
const STACK_SCALE_STEP = 0.045;
const STACK_MIN_SCALE = 0.82;
const STACK_DIM_STEP = 0.075;
const STACK_MIN_BRIGHTNESS = 0.68;

export function Resources() {
  const [open, setOpen] = useState(false);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = stackRef.current;
    if (!open || !container || documents.length <= 1) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".doc-card"),
    );
    const items = Array.from(
      container.querySelectorAll<HTMLElement>(".doc-slot"),
    );
    const reset = () => {
      for (const card of cards) {
        card.style.removeProperty("transform");
        card.style.removeProperty("filter");
      }
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      reset();
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      if (motionQuery.matches || window.innerHeight < 540) {
        reset();
        return;
      }
      const rects = items.map((el) => el.getBoundingClientRect());
      for (let i = 0; i < cards.length; i++) {
        let covered = 0;
        const currTop = rects[i].top;
        const currHeight = Math.max(1, rects[i].height);
        for (let j = i + 1; j < rects.length; j++) {
          const nextTop = rects[j].top;
          const overlap = Math.max(
            0,
            Math.min(1, (currTop + currHeight - nextTop) / currHeight),
          );
          covered += overlap;
        }
        if (covered <= 0.001) {
          cards[i].style.removeProperty("transform");
          cards[i].style.removeProperty("filter");
        } else {
          const scale = Math.max(
            STACK_MIN_SCALE,
            1 - covered * STACK_SCALE_STEP,
          );
          const brightness = Math.max(
            STACK_MIN_BRIGHTNESS,
            1 - covered * STACK_DIM_STEP,
          );
          cards[i].style.transform = `scale(${scale.toFixed(4)})`;
          cards[i].style.filter = `brightness(${brightness.toFixed(3)})`;
        }
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reset();
    };
  }, [open]);

  return (
    <div
      id="resources"
      className="wrap"
      role="region"
      aria-labelledby="resources-title"
    >
      <h2 id="resources-title">Resources</h2>
      <div
        className="repository"
        data-open={open}
        data-multi={documents.length > 1 ? "true" : "false"}
      >
        <button
          className="chest-trigger"
          type="button"
          aria-expanded={open}
          aria-controls="documents"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            "Close chest"
          ) : (
            <>
              <span className="mouse-action">Click to open</span>
              <span className="touch-action">Tap to open</span>
            </>
          )}
          <ChevronDown size={17} aria-hidden />
        </button>
        <div className="coffer">
          {["lid", "front", "base"].map((part) => (
            <div className={part} key={part} aria-hidden="true">
              <img
                src={chest}
                srcSet={`${small} 480w, ${chest} 960w`}
                sizes="(max-width:740px) 84vw, min(40vw,560px)"
                width="960"
                height="409"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
          <div id="documents" inert={!open}>
            <div ref={stackRef} className="doc-stack">
              {documents.length === 0 && (
                <p className="doc-empty">No documents available yet.</p>
              )}
              {documents.map((doc, index) => {
                const num = String(index + 1).padStart(2, "0");
                const isLast = index === documents.length - 1;
                return (
                  <div
                    key={doc.id}
                    className={`doc-slot${isLast ? " is-last" : ""}`}
                    style={
                      {
                        "--layer": Math.min(index, 8),
                        zIndex: index + 1,
                      } as CSSProperties
                    }
                  >
                    <a
                      className="doc-card"
                      href={doc.url}
                      {...(doc.type === "PDF"
                        ? { download: doc.filename.split("/").pop() }
                        : { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      <span className="doc-index" aria-hidden="true">
                        {num}
                      </span>
                      <span className="doc-body">
                        <strong>{doc.title}</strong>
                        {doc.description && (
                          <span className="doc-desc">{doc.description}</span>
                        )}
                        <small>
                          {doc.category} ·{" "}
                          {doc.type === "PDF"
                            ? "Download PDF"
                            : "External Link · Opens in new tab"}
                          {doc.size && ` · ${doc.size}`}
                          {doc.published && (
                            <time dateTime={doc.published}>
                              {" "}
                              · {doc.published}
                            </time>
                          )}
                        </small>
                      </span>
                      <span className="doc-icon" aria-hidden="true">
                        {doc.type === "PDF" ? (
                          <Download size={20} />
                        ) : (
                          <ExternalLink size={20} />
                        )}
                      </span>
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
