import { useLayoutEffect, useRef } from "react";

export function useResourceStack(open: boolean, count: number) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!open || count < 2) return;
    const track = ref.current!;
    const chest = track.querySelector<HTMLElement>(".resource-panel")!;
    const cards = Array.from(
      track.querySelectorAll<HTMLAnchorElement>("#documents a"),
    );
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let step = 0,
      frame = 0,
      previous = -1;
    function paint() {
      frame = 0;
      if (!step) return;
      const top = track.getBoundingClientRect().top;
      const travel = chest.getBoundingClientRect().top - top;
      const remaining =
        document.documentElement.scrollHeight - innerHeight - scrollY;
      const available = Math.min(step * (count - 1), travel + remaining);
      const progress =
        (count - 1) * Math.min(1, Math.max(0, travel / Math.max(1, available)));
      if (progress === previous) return;
      previous = progress;
      cards.forEach((card, i) => {
        const offset = i - progress;
        const depth = Math.min(5, Math.max(0, -offset));
        const hidden = offset > 1 || offset < -5;
        if (card.hidden !== hidden) card.hidden = hidden;
        if (hidden) return;
        card.style.transform =
          "translateY(calc(" +
          Math.max(0, offset) * 145 +
          "% - " +
          depth * 11 +
          "px)) scale(" +
          (1 - depth * 0.035) +
          ")";
        const inactive = Math.round(progress) !== i;
        if (card.inert !== inactive) card.inert = inactive;
      });
    }
    function queue() {
      if (step && !frame) frame = requestAnimationFrame(paint);
    }
    function reset() {
      step = 0;
      previous = -1;
      track.removeAttribute("data-stack");
      track.style.removeProperty("--distance");
      for (const card of cards) {
        card.hidden = false;
        card.inert = false;
        card.style.removeProperty("transform");
      }
    }
    function measure() {
      reset();
      if (!motion.matches || innerHeight < 540) return;
      track.dataset.stack = "";
      const height = Math.max(...cards.map((c) => c.offsetHeight));
      track.style.setProperty("--card-height", height + "px");
      if (
        chest.offsetHeight + parseFloat(getComputedStyle(chest).top) >
        innerHeight - 12
      ) {
        reset();
        return;
      }
      step = Math.round(Math.max(height, innerHeight * 0.42));
      track.style.setProperty("--distance", step * (count - 1) + "px");
      paint();
    }
    const observer = new ResizeObserver(measure);
    let width = 0;
    const resize = new ResizeObserver(() => {
      if (track.clientWidth !== width) {
        width = track.clientWidth;
        measure();
      }
    });
    resize.observe(track);
    observer.observe(document.querySelector("header")!);
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", queue, { passive: true });
        queue();
      } else window.removeEventListener("scroll", queue);
    });
    visibility.observe(track);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    chest.addEventListener("transitionend", finish);
    function finish(e: TransitionEvent) {
      if (e.propertyName === "grid-template-rows") measure();
    }
    measure();
    return () => {
      observer.disconnect();
      resize.disconnect();
      visibility.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", measure);
      chest.removeEventListener("transitionend", finish);
      motion.removeEventListener("change", measure);
      reset();
    };
  }, [open, count]);
  return ref;
}
