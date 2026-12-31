import { useLayoutEffect, useRef, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

export function Overlay({
  label,
  opener,
  close,
  children,
}: {
  label: string;
  opener: HTMLElement;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const box = ref.current!;
    const y = scrollY;
    box.showModal();
    box.querySelector("button")?.focus({ preventScroll: true });
    return () => {
      box.close();
      opener.focus({ preventScroll: true });
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [opener]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="album-pages">
        <div className="album-toolbar">
          <button className="glass" type="button" onClick={close}>
            <ArrowLeft size={18} aria-hidden /> Back
          </button>
          <h3>{label}</h3>
        </div>
        {children}
      </div>
    </dialog>
  );
}
