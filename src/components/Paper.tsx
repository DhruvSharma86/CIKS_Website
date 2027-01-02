import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

// One CSS column per leaf. Static reading mode remains in normal flow.
function stride(el: HTMLElement) {
  return (
    el.getBoundingClientRect().width +
    (parseFloat(getComputedStyle(el).columnGap) || 0)
  );
}
export function Paper({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [count, setCount] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current!;
    function measure() {
      if (!el.clientWidth) return;
      const step = stride(el);
      const total =
        1 + Math.max(0, Math.round((el.scrollWidth - el.clientWidth) / step));
      const current = Math.min(page, total - 1);
      setCount(total);
      setPage(current);
      el.scrollLeft = current * step;
    }
    const resize = new ResizeObserver(measure),
      changes = new MutationObserver(measure);
    resize.observe(el);
    changes.observe(el, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    el.addEventListener("load", measure, true);
    document.fonts.addEventListener("loadingdone", measure);
    measure();
    return () => {
      resize.disconnect();
      changes.disconnect();
      el.removeEventListener("load", measure, true);
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [page]);
  function turn(delta: number) {
    ref.current?.dispatchEvent(
      new CustomEvent("book-turn", { bubbles: true, detail: delta < 0 }),
    );
    setPage(page + delta);
  }
  return (
    <div className="paper">
      <div
        ref={ref}
        className={className}
        onFocus={(event) => {
          const el = event.currentTarget;
          const offset =
            event.target.getBoundingClientRect().left -
            el.getBoundingClientRect().left +
            el.scrollLeft;
          if (el.clientWidth)
            setPage(Math.max(0, Math.round(offset / stride(el))));
        }}
      >
        {children}
      </div>
      {count > 1 && (
        <div className="paper-nav">
          <button
            aria-label="Previous page"
            disabled={!page}
            onClick={() => turn(-1)}
          >
            ‹
          </button>
          <output aria-live="polite">
            {page + 1} / {count}
          </output>
          <button
            aria-label="Next page"
            disabled={page === count - 1}
            onClick={() => turn(1)}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}
