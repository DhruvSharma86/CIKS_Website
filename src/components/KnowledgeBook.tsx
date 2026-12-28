import { useEffect, useRef, useState } from "react";
import { book } from "../data/animation";
import type { DomainEntry } from "../data/domains";
import { BookChapter } from "./BookChapter";
import { BookIndex } from "./BookIndex";
import { BookIntroSpread } from "./BookIntroSpread";
import { CurvedPageSheet } from "./CurvedPageSheet";
import "./knowledge-book.css";

export type BookSpreadView = "intro" | "index";

/**
 * Single persistent interactive CIKS Knowledge Book.
 * Holds:
 * - Introductory spread: Vision & Mission
 * - Index spread: EXACTLY 11 knowledge domains (6 left / 5 right)
 * - Chapter spreads: optional click-to-open domain details with reverse page turn
 *
 * When driven by scroll (`scrollSpread`), visitors can still freely click tabs or domains
 * at any point without locking document scroll.
 */
export function KnowledgeBook({
  domains,
  scrollSpread = "intro",
}: {
  domains: DomainEntry[];
  scrollSpread?: BookSpreadView;
}) {
  // null = follow scrollSpread ("intro" or "index"); string/number = explicit user choice
  const [userSpread, setUserSpread] = useState<BookSpreadView | null>(null);
  const [activeChapter, setActiveChapter] = useState<number | null>(null);
  const [turning, setTurning] = useState<"forward" | "back" | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastIndexRef = useRef<number | null>(null);
  const prevScrollSpread = useRef<BookSpreadView>(scrollSpread);
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  // When scroll position genuinely crosses between Vision/Mission and Index, sync view
  // (closing any manually opened chapter only if user scrolls back to Vision/Mission).
  useEffect(() => {
    if (prevScrollSpread.current !== scrollSpread) {
      prevScrollSpread.current = scrollSpread;
      setUserSpread(null);
      if (scrollSpread === "intro") {
        setActiveChapter(null);
      }
    }
  }, [scrollSpread]);

  useEffect(() => {
    return () => {
      if (swapTimerRef.current) window.clearTimeout(swapTimerRef.current);
      if (endTimerRef.current) window.clearTimeout(endTimerRef.current);
    };
  }, []);

  const currentSpread = userSpread ?? scrollSpread;

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const runTurn = (dir: "forward" | "back", applyState: () => void) => {
    if (turning) return;
    if (reducedMotion()) {
      applyState();
      return;
    }
    const totalMs = Math.round(book.pageTurnSeconds * 1000);
    setTurning(dir);
    swapTimerRef.current = window.setTimeout(applyState, Math.round(totalMs * 0.46));
    endTimerRef.current = window.setTimeout(() => setTurning(null), totalMs);
  };

  const handleSelectDomain = (idx: number) => {
    lastIndexRef.current = idx;
    runTurn("forward", () => {
      setUserSpread("index");
      setActiveChapter(idx);
    });
  };

  const handleReturnToIndex = () => {
    runTurn("back", () => {
      setActiveChapter(null);
      setUserSpread("index");
      if (lastIndexRef.current !== null) {
        const idx = lastIndexRef.current;
        requestAnimationFrame(() => buttonRefs.current[idx]?.focus());
      }
    });
  };

  const handleNavigateChapter = (nextIdx: number) => {
    const dir =
      activeChapter !== null && nextIdx < activeChapter ? "back" : "forward";
    lastIndexRef.current = nextIdx;
    runTurn(dir, () => setActiveChapter(nextIdx));
  };

  const handleSwitchSpread = (target: BookSpreadView) => {
    if (activeChapter === null && currentSpread === target) return;
    const dir = target === "intro" ? "back" : "forward";
    runTurn(dir, () => {
      setActiveChapter(null);
      setUserSpread(target);
    });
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

        {/* Unobtrusive top ribbon tabs so visitors can flip directly between Vision/Mission & Index */}
        <div className="kb-ribbon-tabs" role="tablist" aria-label="Knowledge Book sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeChapter === null && currentSpread === "intro"}
            className={`kb-tab${activeChapter === null && currentSpread === "intro" ? " is-active" : ""}`}
            onClick={() => handleSwitchSpread("intro")}
          >
            Vision &amp; Mission
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeChapter !== null || currentSpread === "index"}
            className={`kb-tab${activeChapter !== null || currentSpread === "index" ? " is-active" : ""}`}
            onClick={() => handleSwitchSpread("index")}
          >
            Index (11 Domains)
          </button>
        </div>

        {activeChapter !== null ? (
          <BookChapter
            domain={domains[activeChapter]}
            index={activeChapter}
            total={domains.length}
            onReturn={handleReturnToIndex}
            onNavigate={handleNavigateChapter}
          />
        ) : currentSpread === "intro" ? (
          <BookIntroSpread onOpenIndex={() => handleSwitchSpread("index")} />
        ) : (
          <BookIndex
            domains={domains}
            onSelect={handleSelectDomain}
            buttonRefs={buttonRefs}
          />
        )}

        {turning && <CurvedPageSheet dir={turning} mode="interactive" />}
      </div>
    </div>
  );
}
