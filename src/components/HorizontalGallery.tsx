import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "../data/animation";
import type { Profile } from "../data/people";
import { Portrait } from "./Profile";
import "./gallery.css";

gsap.registerPlugin(ScrollTrigger);

type HorizontalGalleryProps = {
  id: string;
  eyebrow: string;
  title: string;
  people: Profile[];
  emptyMessage: string;
};

/**
 * Heritage corridor horizontal portrait gallery.
 * - Desktop (> 800px, motion allowed): pins ONLY when the portrait track overflows the viewport,
 *   translating smoothly along the wall via native vertical scroll.
 * - Mobile or reduced motion: native horizontally swipeable corridor with accessible Prev/Next buttons.
 */
export function HorizontalGallery({
  id,
  eyebrow,
  title,
  people,
  emptyMessage,
}: HorizontalGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!people.length) return;
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const media = gsap.matchMedia();
    media.add(
      "(min-width: 801px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getOverflow = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        if (getOverflow() <= 4) {
          gsap.set(track, { clearProps: "x" });
          return;
        }

        const tween = gsap.to(track, {
          x: () => -getOverflow(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: () => "top " + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bar")) || 86),
            end: () => "+=" + Math.round(getOverflow() * gallery.speed),
            pin: true,
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "x" });
        };
      },
    );

    return () => media.revert();
  }, [people]);

  const scrollByStep = (dir: -1 | 1) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollBy({
      left: dir * (gallery.cardWidth + gallery.cardGap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className="gallery-corridor"
      aria-labelledby={`${id}-heading`}
    >
      <div className="wrap gallery-head">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 id={`${id}-heading`}>{title}</h2>
        </div>
        {people.length > 0 && (
          <div className="gallery-controls" aria-label={`${title} controls`}>
            <button
              type="button"
              className="gallery-arrow"
              onClick={() => scrollByStep(-1)}
              aria-label={`Scroll ${title} left`}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gallery-arrow"
              onClick={() => scrollByStep(1)}
              aria-label={`Scroll ${title} right`}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {people.length === 0 ? (
        <div className="wrap gallery-empty">
          <p>{emptyMessage}</p>
        </div>
      ) : (
        <div
          ref={viewportRef}
          className="gallery-viewport"
          tabIndex={0}
          role="region"
          aria-label={`${title} portrait gallery`}
        >
          <ul
            ref={trackRef}
            className="gallery-track"
            style={
              {
                "--gallery-gap": `${gallery.cardGap}px`,
                "--gallery-card-w": `${gallery.cardWidth}px`,
                "--gallery-card-w-mobile": `${gallery.mobileCardWidth}px`,
              } as React.CSSProperties
            }
          >
            {people.map((person) => (
              <li key={person.name} className="gallery-frame">
                <Portrait person={person} />
                <div className="gallery-plaque">
                  <h3>{person.name}</h3>
                  {person.designation && <p>{person.designation}</p>}
                  {person.department && <small>{person.department}</small>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
