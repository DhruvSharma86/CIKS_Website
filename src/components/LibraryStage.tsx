import { useState } from "react";
import { logos } from "../data/assets";
import { domains } from "../data/domains";
import { centre, university } from "../data/site";
import { CurvedPageSheet } from "./CurvedPageSheet";
import { KnowledgeBook, type BookSpreadView } from "./KnowledgeBook";
import "./library.css";

function CoverEmblem() {
  return logos.centre ? (
    <img
      className="binding-logo"
      src={import.meta.env.BASE_URL + logos.centre}
      alt={centre}
    />
  ) : (
    <span className="binding-mark">CIKS</span>
  );
}

/**
 * V12 Continuous Cinematic Library Experience:
 * Heritage Entrance Doors -> Library (reusing approved study.webp, zero Director info)
 * -> Approach Reading Table -> Persistent Physical CIKS Knowledge Book
 * -> Rigid Hardcover Opens -> Vision & Mission Spread
 * -> Flexible 8-Segment Curved Paper Turn -> Real Interactive 11-Domain Index
 * -> Rigid Hardcover Closes -> Smooth Handoff to Chessboard.
 *
 * Zero duplicate books. Zero crossfade over a Vision room. Zero exposed left page.
 */
export function LibraryStage() {
  const [scrollSpread, setScrollSpread] = useState<BookSpreadView>("intro");

  // Callback attached to the DOM node so camera.ts can update the single book's
  // spread state cleanly ONLY when the scroll crosses the Vision <-> Index threshold.
  const stageRef = (el: HTMLDivElement | null) => {
    if (el) {
      (el as HTMLDivElement & { __setSpread?: (v: BookSpreadView) => void }).__setSpread =
        setScrollSpread;
    }
  };

  return (
    <div className="passage" ref={stageRef}>
      <div className="facade">
        {/* Physical Library interior revealed directly through the opening palace doors */}
        <div className="library-world" aria-hidden="true">
          <div className="library-art-layer" />
          <div className="library-lighting" />
        </div>

        {/* Soft warm dimming scrim that deepens around the open reading book without hiding the library mood */}
        <div className="library-vignette" aria-hidden="true" />

        {/* Carved heritage entrance doors opening on outer hinges */}
        <div className="exterior" aria-hidden="true">
          <div className="pavement" />
          <div className="hinges">
            <div className="left-door door">
              <i />
            </div>
            <div className="right-door door">
              <i />
            </div>
          </div>
          <div className="masonry" />
        </div>

        {/* Single persistent physical Knowledge Book resting on the library reading table */}
        <div className="book-stage">
          <div className="book">
            {/* Real interactive HTML book (Vision/Mission -> 11-Domain Index -> Chapters) */}
            <div className="book-real-index">
              <KnowledgeBook domains={domains} scrollSpread={scrollSpread} />
            </div>

            {/* Scroll-driven flexible 8-segment curved paper sheet for Vision/Mission <-> Index turn */}
            <div className="scroll-turn-wrapper" aria-hidden="true">
              <CurvedPageSheet dir="forward" mode="scroll" segments={8} />
            </div>

            {/* Moving cast shadow sweeping across the right page as the rigid cover lifts */}
            <div className="book-cover-shadow" aria-hidden="true" />

            {/* Rigid burgundy-leather front hardcover hinged at the central spine */}
            <div className="front-cover-leaf" aria-hidden="true">
              <div className="binding-face binding-front">
                <div className="binding-frame">
                  <CoverEmblem />
                  <span className="binding-mark">CIKS</span>
                  <span className="binding-title">{centre}</span>
                  <span className="binding-uni">{university}</span>
                </div>
              </div>
              <div className="binding-face binding-inside">
                <div className="binding-inside-border" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exact native scroll anchors inside the sticky timeline */}
      <div id="vision" aria-hidden="true" />
      <div id="domains" aria-hidden="true" />
    </div>
  );
}
