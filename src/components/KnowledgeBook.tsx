import { useRef, useState } from "react";
import { book } from "../data/animation";
import type { DomainEntry } from "../data/domains";
import { BookChapter } from "./BookChapter";
import { BookIndex } from "./BookIndex";
import "./knowledge-book.css";

/**
 * Interactive CIKS Knowledge Book.
 * Defaults to the Index spread. Interaction state is completely independent
 * of the scroll-driven cinematic timeline so visitors can scroll freely past.
 */
export function KnowledgeBook({ domains }: { domains: DomainEntry[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [turning, setTurning] = useState<"forward" | "back" | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastIndexRef = useRef<number | null>(null);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const transitionTo = (target: number | null, dir: "forward" | "back") => {
    if (reducedMotion()) {
      setActiveIndex(target);
      if (target === null && lastIndexRef.current !== null) {
        const idx = lastIndexRef.current;
        requestAnimationFrame(() => buttonRefs.current[idx]?.focus());
      }
      return;
    }
    setTurning(dir);
    window.setTimeout(() => {
      setActiveIndex(target);
      setTurning(null);
      if (target === null && lastIndexRef.current !== null) {
        const idx = lastIndexRef.current;
        requestAnimationFrame(() => buttonRefs.current[idx]?.focus());
      }
    }, Math.round(book.pageTurnSeconds * 500));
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
      </div>
    </div>
  );
}
