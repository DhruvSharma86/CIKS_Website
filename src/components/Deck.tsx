import {
  useRef,
  useState,
  useSyncExternalStore,
  type TouchEvent,
  type MouseEvent,
  type CSSProperties,
} from "react";
const compact = matchMedia(
  "(max-width: 768px), (max-width: 940px) and (max-height: 520px) and (orientation: landscape)",
);
function subscribe(refresh: () => void) {
  compact.addEventListener("change", refresh);
  return () => compact.removeEventListener("change", refresh);
}
export function useCompact() {
  return useSyncExternalStore(subscribe, () => compact.matches);
}
export function useDeck(count: number, enabled: boolean, label: string) {
  const [index, setIndex] = useState(0);
  const [outgoing, setOutgoing] = useState(-1);
  const start = useRef<{ x: number; y: number } | null>(null);
  const suppress = useRef(false);
  const active = enabled && count > 1;
  function move(delta: number) {
    setOutgoing(index);
    setIndex((i) => (i + delta + count) % count);
  }
  function layer(i: number) {
    if (!active) return {};
    const rank = (i - index + count) % count;
    return {
      inert: rank !== 0,
      "data-outgoing": outgoing === i || undefined,
      "data-rank": Math.min(rank, 3),
      style: {
        "--rank": Math.min(rank, 3),
        zIndex: count - rank,
      } as CSSProperties,
    };
  }
  const gestures = active
    ? {
        onTouchStart(e: TouchEvent) {
          const t = e.touches[0];
          suppress.current = false;
          start.current =
            e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        },
        onTouchEnd(e: TouchEvent) {
          if (!start.current) return;
          const t = e.changedTouches[0],
            dx = t.clientX - start.current.x,
            dy = t.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > 32 && Math.abs(dx) > 1.4 * Math.abs(dy)) {
            suppress.current = true;
            move(dx < 0 ? 1 : -1);
          }
        },
        onClickCapture(e: MouseEvent) {
          if (suppress.current && e.detail) {
            e.preventDefault();
            e.stopPropagation();
            suppress.current = false;
          }
        },
      }
    : {};
  const controls = active ? (
    <div className="deck-nav">
      <button
        type="button"
        className="glass"
        aria-label={"Previous " + label}
        onClick={() => move(-1)}
      >
        ←
      </button>
      <output aria-live="polite">
        {index + 1} / {count}
      </output>
      <button
        type="button"
        className="glass"
        aria-label={"Next " + label}
        onClick={() => move(1)}
      >
        →
      </button>
    </div>
  ) : null;
  return { layer, gestures, controls, move };
}
