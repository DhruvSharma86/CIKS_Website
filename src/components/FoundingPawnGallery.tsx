import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { chessScene, foundingPawns, type FoundingPawnRecord } from "../data/chess";
import { lab } from "../data/site";
import { ChessPiece } from "./ChessPiece";

gsap.registerPlugin(ScrollTrigger);

function PawnCard({ member }: { member: FoundingPawnRecord }) {
  const [failed, setFailed] = useState(false);
  const slot = String(member.slot).padStart(2, "0");

  return (
    <li className="pawn-card">
      <div className="pawn-figure" aria-hidden="true">
        <ChessPiece type="pawn" />
        <span className="pawn-slot">{slot}</span>
      </div>
      <div className="pawn-portrait-frame">
        {member.portrait && !failed ? (
          <img
            src={import.meta.env.BASE_URL + member.portrait}
            alt={member.name}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="pawn-placeholder">
            <ChessPiece type="pawn" />
          </div>
        )}
      </div>
      <div className="pawn-plaque">
        <h3>{member.name}</h3>
        <p>{member.designation}</p>
      </div>
    </li>
  );
}

/**
 * Horizontal camera journey along the row of EXACTLY EIGHT founding A.S.T.R.Ā pawns.
 * - Desktop (> 800px, motion allowed): native vertical scrolling drives smooth horizontal camera pan.
 * - Mobile or reduced motion: swipeable horizontal corridor with accessible Prev/Next buttons.
 * Emphasizes collective strength and foundational equality of all eight members.
 */
export function FoundingPawnGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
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
            start: () =>
              "top " +
              (parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue("--bar"),
              ) || 86),
            end: () => "+=" + Math.round(getOverflow() * 1.15),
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
  }, []);

  const step = (dir: -1 | 1) => {
    const vp = viewportRef.current;
    if (!vp) return;
    vp.scrollBy({
      left: dir * (chessScene.pawnCardWidth + chessScene.pawnGap),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="founders"
      className="pawn-gallery-section"
      aria-labelledby="founders-heading"
    >
      <div className="wrap pawn-head">
        <div>
          <span className="eyebrow">{lab.name} · Foundation Row</span>
          <h2 id="founders-heading">The Eight Founding Representatives</h2>
          <p className="pawn-lead">
            Each pawn represents one founding member of A.S.T.R.Ā — together
            forming the foundation and collective strength of CIKS. Names and
            portraits pending confirmation.
          </p>
        </div>
        <div className="pawn-controls" aria-label="Founding pawns navigation">
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => step(-1)}
            aria-label="Scroll founding members left"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="gallery-arrow"
            onClick={() => step(1)}
            aria-label="Scroll founding members right"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="pawn-viewport"
        tabIndex={0}
        role="region"
        aria-label="Eight founding A.S.T.R.Ā representatives"
      >
        <ul
          ref={trackRef}
          className="pawn-track"
          style={
            {
              "--pawn-gap": `${chessScene.pawnGap}px`,
              "--pawn-w": `${chessScene.pawnCardWidth}px`,
              "--pawn-w-mobile": `${chessScene.pawnMobileWidth}px`,
            } as React.CSSProperties
          }
        >
          {foundingPawns.map((member) => (
            <PawnCard key={member.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}
