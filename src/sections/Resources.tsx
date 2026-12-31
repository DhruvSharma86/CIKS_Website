import {
  useCallback,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  Download,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import documents from "virtual:ciks-documents";
import chest from "../art/manuscript-chest-960.webp";
import small from "../art/manuscript-chest-480.webp";
import "./resources.css";

// Physical deck geometry (centralized for easy manual tuning).
const STACK_Y_STEP = 9; // px upward peek per card behind the front
const STACK_SCALE_STEP = 0.042; // subtle depth scale reduction per slot
const STACK_ROTATIONS = [0, -1.3, 1.1, -0.8, 0.7]; // deg tilt per visible depth
const SWIPE_THRESHOLD = 36; // px drag needed to cycle cards

type CycleState = { id: string; dir: "next" | "prev"; tick: number } | null;

export function Resources() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [cycling, setCycling] = useState<CycleState>(null);
  const swipeStartY = useRef<number | null>(null);
  const lockTimer = useRef<number | undefined>(undefined);
  const count = documents.length;

  const step = useCallback(
    (dir: "next" | "prev") => {
      if (count <= 1) return;
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const outgoing =
        dir === "next" ? documents[active] : documents[(active - 1 + count) % count];
      setActive((prev) =>
        dir === "next" ? (prev + 1) % count : (prev - 1 + count) % count,
      );
      if (reduced) {
        setCycling(null);
        return;
      }
      window.clearTimeout(lockTimer.current);
      setCycling({ id: outgoing.id, dir, tick: Date.now() });
      lockTimer.current = window.setTimeout(() => setCycling(null), 560);
    },
    [active, count],
  );

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (count <= 1) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      step("next");
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      step("prev");
    }
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (count <= 1 || e.pointerType === "mouse") return;
    swipeStartY.current = e.clientY;
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (swipeStartY.current === null) return;
    const dy = e.clientY - swipeStartY.current;
    swipeStartY.current = null;
    if (Math.abs(dy) < SWIPE_THRESHOLD) return;
    step(dy < 0 ? "next" : "prev");
  };

  return (
    <div
      id="resources"
      className="wrap"
      role="region"
      aria-labelledby="resources-title"
    >
      <h2 id="resources-title">Resources</h2>
      <div className="repository" data-open={open}>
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

        {open && count > 1 && (
          <div
            className="doc-controls"
            role="group"
            aria-label="Resource stack controls"
          >
            <button
              type="button"
              aria-label="Previous resource"
              onClick={() => step("prev")}
            >
              <ChevronLeft size={18} aria-hidden />
            </button>
            <output aria-live="polite" aria-atomic="true">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(count).padStart(2, "0")}
            </output>
            <button
              type="button"
              aria-label="Next resource"
              onClick={() => step("next")}
            >
              <ChevronRight size={18} aria-hidden />
            </button>
          </div>
        )}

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
          <div
            id="documents"
            inert={!open}
            role={count > 1 ? "group" : undefined}
            aria-roledescription={count > 1 ? "card stack" : undefined}
            aria-label="Available resources"
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipeStartY.current = null;
            }}
          >
            {count === 0 ? (
              <p className="doc-empty">No documents available yet.</p>
            ) : (
              <div className="doc-deck" data-count={count}>
                {documents.map((doc, index) => {
                  const pos = (index - active + count) % count;
                  const visualDepth = Math.min(pos, 4);
                  const isFront = pos === 0;
                  const num = String(index + 1).padStart(2, "0");
                  const isAnimating = cycling?.id === doc.id;
                  const motionClass = isAnimating
                    ? cycling.dir === "next"
                      ? " is-cycling-next"
                      : " is-cycling-prev"
                    : "";
                  const y = -visualDepth * STACK_Y_STEP;
                  const scale = Math.max(
                    0.82,
                    1 - visualDepth * STACK_SCALE_STEP,
                  );
                  const rotate =
                    count === 1
                      ? 0
                      : (STACK_ROTATIONS[visualDepth] ?? 0);
                  const opacity = isFront
                    ? 1
                    : Math.max(0.55, 1 - visualDepth * 0.11);

                  return (
                    <div
                      key={doc.id}
                      className={`doc-slot${isFront ? " is-front" : ""}${motionClass}`}
                      style={
                        {
                          "--stack-y": `${y}px`,
                          "--stack-scale": scale.toFixed(3),
                          "--stack-rot": `${rotate}deg`,
                          "--stack-opacity": opacity.toFixed(2),
                          zIndex: count - pos,
                        } as CSSProperties
                      }
                    >
                      <a
                        className="doc-card"
                        href={doc.url}
                        tabIndex={isFront ? 0 : -1}
                        aria-hidden={isFront ? undefined : true}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
