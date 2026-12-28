import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chessLeadership, chessScene } from "../data/chess";
import { BookToChessTransition } from "./BookToChessTransition";
import { LeadershipProfile } from "./LeadershipProfile";
import "./chess.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinated Chaturaṅga-inspired Chessboard Leadership Journey.
 * One continuous ScrollTrigger camera moves seamlessly across the physical chessboard:
 * Book beside board -> Full board -> King (Director) -> Queen -> Bishop -> Knight -> Rook -> Pawns row.
 * Reduced-motion and narrow screens display every leadership profile clearly in normal flow.
 */
export function ChessboardScene() {
  const wrapperRef = useRef<HTMLElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const profileRefs = useRef<Array<HTMLDivElement | null>>([]);
  const markerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const world = worldRef.current;
    const intro = introRef.current;
    if (!wrapper || !world || !intro) return;

    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 801px) and (min-height: 540px)",
      () => {
        wrapper.classList.add("chess-guided");
        const stage = wrapper.querySelector<HTMLElement>(".chess-stage")!;

        const setCamera = (x: number, y: number, scale: number) => {
          // Clamp pan to the maximum offset allowed by current zoom so edges stay covered.
          const maxShift = Math.max(0, ((scale - 1) / 2) * 100);
          const rawTx = (50 - x) * scale;
          const rawTy = (50 - y) * scale;
          const tx = Math.max(-maxShift, Math.min(maxShift, rawTx));
          const ty = Math.max(-maxShift, Math.min(maxShift, rawTy));
          return { xPercent: tx, yPercent: ty, scale };
        };

        const tl = gsap.timeline({
          defaults: { ease: "sine.inOut" },
          scrollTrigger: {
            trigger: wrapper,
            start: () =>
              "top " +
              (parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue("--bar"),
              ) || 86),
            end: () => "+=" + Math.max(400, wrapper.offsetHeight - stage.offsetHeight),
            scrub: chessScene.scrub,
          },
        });

        // Start framed on the closed Knowledge Book resting beside the chessboard
        gsap.set(world, setCamera(
          chessScene.bookOnTable.x,
          chessScene.bookOnTable.y,
          chessScene.bookOnTable.scale,
        ));
        gsap.set(intro, { opacity: 1 });
        profileRefs.current.forEach((el) => el && gsap.set(el, { opacity: 0, y: 18 }));

        // Retreat and rotate smoothly to establish the complete chessboard
        tl.to(world, { ...setCamera(chessScene.establish.x, chessScene.establish.y, chessScene.establish.scale), duration: 0.9 }, 0)
          .to(intro, { opacity: 0, y: -16, duration: 0.45 }, 0.5);

        // Sequential camera focus: King -> Queen -> Bishop -> Knight -> Rook
        let cursor = 0.95;
        const moveDur = 0.65;
        const holdDur = 0.72;
        chessLeadership.forEach((leader, idx) => {
          const panel = profileRefs.current[idx];
          const marker = markerRefs.current[idx];
          tl.to(world, {
            ...setCamera(leader.camera.x, leader.camera.y, leader.camera.scale),
            duration: moveDur,
          }, cursor);

          if (marker) {
            tl.to(marker, { scale: 1.25, opacity: 1, duration: 0.25 }, cursor + moveDur * 0.6)
              .to(marker, { scale: 1, opacity: 0.65, duration: 0.25 }, cursor + moveDur + holdDur);
          }

          if (panel) {
            tl.fromTo(
              panel,
              { opacity: 0, y: 18 },
              { opacity: 1, y: 0, duration: 0.35 },
              cursor + moveDur * 0.7,
            ).to(
              panel,
              { opacity: 0, y: -12, duration: 0.28 },
              cursor + moveDur + holdDur - 0.1,
            );
          }

          cursor += moveDur + holdDur;
        });

        // Slight retreat toward the founding pawns row to hand off cleanly to FoundingPawnGallery
        tl.to(world, {
          ...setCamera(
            chessScene.pawnsOverview.x,
            chessScene.pawnsOverview.y,
            chessScene.pawnsOverview.scale,
          ),
          duration: 0.7,
        }, cursor);

        return () => {
          wrapper.classList.remove("chess-guided");
          tl.scrollTrigger?.kill();
          tl.kill();
          gsap.set([world, intro], { clearProps: "all" });
          profileRefs.current.forEach((el) => el && gsap.set(el, { clearProps: "all" }));
          markerRefs.current.forEach((el) => el && gsap.set(el, { clearProps: "all" }));
        };
      },
    );

    return () => media.revert();
  }, []);

  return (
    <section
      ref={wrapperRef}
      id="leadership"
      className="chess-section"
      aria-labelledby="leadership-heading"
      style={
        {
          "--chess-travel": `${chessScene.travel}svh`,
        } as React.CSSProperties
      }
    >
      <div className="chess-stage">
        <div ref={worldRef} className="chess-world">
          <div className="chess-backdrop" aria-hidden="true" />
          <div className="chess-atmosphere" aria-hidden="true" />

          {/* Subtle anchor indicators matching physical piece coordinates on the board */}
          <div className="chess-markers" aria-hidden="true">
            {chessLeadership.map((leader, i) => (
              <button
                key={leader.piece}
                ref={(el) => {
                  markerRefs.current[i] = el;
                }}
                type="button"
                tabIndex={-1}
                className="chess-marker"
                style={{ left: `${leader.anchor.x}%`, top: `${leader.anchor.y}%` }}
              >
                <span className="chess-marker-ring" />
              </button>
            ))}
          </div>
        </div>

        <div ref={introRef} className="chess-intro-overlay">
          <BookToChessTransition />
        </div>

        {/* Reusable leadership profiles — animated individually in guided desktop mode, stacked in flow otherwise */}
        <div className="chess-profiles-layer">
          {chessLeadership.map((leader, i) => (
            <div
              key={leader.piece}
              ref={(el) => {
                profileRefs.current[i] = el;
              }}
              className="chess-profile-slot"
            >
              <LeadershipProfile leader={leader} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
