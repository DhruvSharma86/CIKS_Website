import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

export function Overlay({
  label,
  opener,
  close,
  children,
  animate,
}: {
  label: string;
  opener: HTMLElement;
  close: () => void;
  children: ReactNode;
  animate?: (
    dialog: HTMLDialogElement,
    source: HTMLElement,
  ) => { reverse: (done: () => void) => void; dispose: () => void };
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const animation = useRef<ReturnType<NonNullable<typeof animate>> | undefined>(
    undefined,
  );
  const closing = useRef(false);
  useLayoutEffect(() => {
    const box = ref.current!;
    const y = scrollY;
    box.showModal();
    box.querySelector("button")?.focus({ preventScroll: true });
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      animation.current = animate?.(box, opener);
    return () => {
      animation.current?.dispose();
      box.close();
      opener.focus({ preventScroll: true });
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [opener, animate]);
  function dismiss() {
    if (closing.current) return;
    closing.current = true;
    if (animation.current) animation.current.reverse(close);
    else close();
  }
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className={animate ? "chest-camera" : "album-pages"}>
        <div className="album-toolbar">
          <button type="button" onClick={dismiss}>
            <ArrowLeft size={18} aria-hidden /> Back
          </button>
          <h3>{label}</h3>
        </div>
        {children}
      </div>
    </dialog>
  );
}
