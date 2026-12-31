import { useState } from "react";
import { Download, ExternalLink, ChevronDown } from "lucide-react";
import documents from "virtual:ciks-documents";
import chest from "../art/manuscript-chest-960.webp";
import small from "../art/manuscript-chest-480.webp";
import "./resources.css";
import { useDeck, useCompact } from "../components/Deck";
import { useResourceStack } from "./useResourceStack";

export function Resources() {
  const [open, setOpen] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const mobile = useCompact();
  const deck = useDeck(documents.length, mobile, "resource");
  const track = useResourceStack(
    open && !keyboard && !mobile,
    documents.length,
  );
  return (
    <div
      id="resources"
      ref={track}
      className="wrap resource-track"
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
            onClick={(e) => {
              if (!open) setKeyboard(e.detail === 0);
              if (open && track.current!.getBoundingClientRect().top < 0)
                track.current!.scrollIntoView({ behavior: "instant" });
              setOpen(!open);
            }}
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
              <div {...deck.gestures}>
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
