import { useEffect, useRef, useState } from "react";
import { book } from "../data/animation";
import type { DomainEntry } from "../data/domains";
import { BookChapter } from "./BookChapter";
import { BookIndex } from "./BookIndex";
import "./knowledge-book.css";

/**
 * Lightweight 4-segment curved paper leaf overlay.
 * Produces natural bending, highlight crest, and moving cast shadow
 * during interactive chapter & return-to-index page turns.
 */
function TurningLeaf({ dir }: { dir: "forward" | "back" }) {
  return (
    <div className={`kb-turn-layer is-${dir}`} aria-hidden="true">
      <div className="kb-turn-shadow" />
      <div className="kb-curl-leaf">
        <div className="kb-seg kb-seg-1">
          <div className="kb-seg kb-seg-2">
            <div className="kb-seg kb-seg-3">
              <div className="kb-seg kb-seg-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive CIKS Knowledge Book.
 * Defaults to the 11-domain Index spread. Interaction state is completely independent
 * of the scroll-driven cinematic timeline so visitors can scroll freely past.
 */
export function KnowledgeBook({ domains }: { domains: DomainEntry[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [turning, setTurning] = useState<"forward" | "back" | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastIndexRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const transitionTo = (target: number | null, dir: "forward" | "back") => {
    if (turning) return;
    if (reducedMotion()) {
      setActiveIndex(target);
      if (target === null && lastIndexRef.current !== null) {
        const idx = lastIndexRef.current;
        requestAnimationFrame(() => buttonRefs.current[idx]?.focus());
      }
      return;
    }

    const totalMs = Math.round(book.pageTurnSeconds * 1000);
    setTurning(dir);
    // Swap live HTML content right as the curved paper leaf crosses the spine (48%).
    swapTimerRef.current = window.setTimeout(() => {
      setActiveIndex(target);
      if (target === null && lastIndexRef.current !== null) {
        const idx = lastIndexRef.current;
        requestAnimationFrame(() => buttonRefs.current[idx]?.focus());
      }
    }, Math.round(totalMs * 0.48));
    endTimerRef.current = window.setTimeout(() => {
      setTurning(null);
    }, totalMs);
  };

  const handleSelect = (idx: number) => {
    lastIndexRef.current = idx;
    transitionTo(idx, "forward");
  };

  const handleReturn = () => {
    transitionTo(null, "back");
  };

  const handleNavigate = (nextIdx: number) => {
    const dir =
      activeIndex !== null && nextIdx < activeIndex ? "back" : "forward";
    lastIndexRef.current = nextIdx;
    transitionTo(nextIdx, dir);
  };

  return (
    <div
      className={`kb-wrapper${turning ? ` is-turning-${turning}` : ""}`}
      style={
        {
          "--kb-turn-ms": `${Math.round(book.pageTurnSeconds * 1000)}ms`,
        } as React.CSSProperties
      }
    >
      <div className="kb-shell">
        <div className="kb-pages-stack" aria-hidden="true" />
        {activeIndex === null ? (
          <BookIndex
            domains={domains}
            onSelect={handleSelect}
            buttonRefs={buttonRefs}
          />
        ) : (
          <BookChapter
            domain={domains[activeIndex]}
            index={activeIndex}
            total={domains.length}
            onReturn={handleReturn}
            onNavigate={handleNavigate}
          />
        )}
        {turning && <TurningLeaf dir={turning} />}
      </div>
    </div>
  );
}
