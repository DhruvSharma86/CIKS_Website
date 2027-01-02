import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Download, ExternalLink, ChevronDown } from "lucide-react";
import documents from "virtual:ciks-documents";
import chest from "../art/manuscript-chest-960.webp";
import small from "../art/manuscript-chest-480.webp";
import "./resources.css";
import { useDeck } from "../components/Deck";

export function Resources() {
  const [open, setOpen] = useState(false);
  const deck = useDeck(documents.length, true, "resource");
  const viewport = useRef<HTMLDivElement>(null);
  const advance = useEffectEvent(deck.move);
  useEffect(() => {
    if (!open || documents.length < 2) return;
    const area = viewport.current!;
    let last = -Infinity,
      steps = 0,
      started = 0,
      distance = 0,
      stepped = false;
    function wheel(event: WheelEvent) {
      if (!event.cancelable || event.ctrlKey || event.metaKey) return;
      const { deltaX, deltaY, timeStamp: now } = event;
      const vertical = Math.abs(deltaY) >= Math.abs(deltaX);
      const delta = vertical ? deltaY : deltaX;
      if (!delta) return;
      // Let a long description scroll to its edge before rotating the deck.
      const card = area.querySelector<HTMLAnchorElement>("a:not([inert])");
      if (
        vertical &&
        card &&
        (delta < 0
          ? card.scrollTop > 0
          : card.scrollTop + card.clientHeight < card.scrollHeight - 1)
      )
        return;
      if (now - last > 1500 || delta * distance < 0) steps = 0;
      if (now - last > 160 || delta * distance < 0) {
        started = now;
        distance = 0;
        stepped = false;
      }
      last = now;
      // One step per wheel burst. Sustained scrolling hands back to the page.
      if (now - started > 680 || (steps >= documents.length && !stepped))
        return;
      event.preventDefault();
      distance +=
        delta *
        (event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? area.clientHeight
            : 1);
      if (!stepped && Math.abs(distance) >= 32) {
        stepped = true;
        steps++;
        advance(Math.sign(distance));
      }
    }
    area.addEventListener("wheel", wheel, { passive: false });
    return () => area.removeEventListener("wheel", wheel);
  }, [open]);
  return (
    <div
      id="resources"
      className="wrap"
      role="region"
      aria-labelledby="resources-title"
    >
      <div className="resource-panel glass">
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
          {open && deck.controls}
          <div className="coffer">
            {["closed-art", "lid", "front", "base"].map((part) => (
              <div className={part} key={part} aria-hidden="true">
                <img
                  draggable={false}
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
            <div id="documents" ref={viewport} inert={!open}>
              <div
                {...deck.gestures}
                style={{ "--deck-size": documents.length } as CSSProperties}
              >
                {documents.length === 0 && <p>No documents available yet.</p>}
                {documents.map((doc, index) => (
                  <a
                    key={doc.id}
                    {...deck.layer(index)}
                    className="glass"
                    href={doc.url}
                    {...(doc.type === "PDF"
                      ? { download: doc.filename.split("/").pop() }
                      : { target: "_blank", rel: "noopener noreferrer" })}
                  >
                    <span>
                      <small>
                        {String(index + 1).padStart(2, "0")} · {doc.type}
                      </small>
                      <strong>{doc.title}</strong>
                      {doc.description && <span>{doc.description}</span>}
                      <small>
                        {doc.category} ·{" "}
                        {doc.type === "PDF"
                          ? "Download PDF"
                          : "Opens in new tab"}
                        {doc.size && ` · ${doc.size}`}
                        {doc.published && (
                          <time dateTime={doc.published}>
                            {" "}
                            · {doc.published}
                          </time>
                        )}
                      </small>
                    </span>
                    {doc.type === "PDF" ? (
                      <Download aria-hidden />
                    ) : (
                      <ExternalLink aria-hidden />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
