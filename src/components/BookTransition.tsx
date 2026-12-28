import { logos } from "../data/assets";
import { domains } from "../data/domains";
import { centre, university } from "../data/site";
import { KnowledgeBook } from "./KnowledgeBook";
import "./book.css";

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
 * Single physical CIKS Knowledge Book on a clean warm ivory background.
 * Coordinate system:
 * - `.book` holds BOTH the real interactive `<KnowledgeBook>` page block AND the
 *   hinged `.front-cover-leaf` mounted on the central spine (right half `inset: 0 0 0 50%`,
 *   `transform-origin: left center`).
 * - Closed (`rotateY(0deg)`): front cover sits over the right page; `.book-real-index`
 *   left half is clipped out (`clip-path: inset(0 0 0 50%)`) so ZERO pages show outside the cover.
 * - Opening (`0 -> -180deg`): cover rotates naturally around the spine through 90deg.
 *   Right index page (07-11) is uncovered immediately; left index page (01-06) reveals only
 *   as the cover sweeps past -90deg onto the left side.
 * - Closing (`-180deg -> 0deg`): reverses the exact same hinge before the Chessboard transition.
 */
export function BookTransition() {
  return (
    <div className="book-stage" id="domains">
      <div className="book">
        {/* Physical page block — THE ONE real interactive 11-domain Knowledge Book */}
        <div className="book-real-index">
          <KnowledgeBook domains={domains} />
        </div>

        {/* Moving cast shadow sweeping across the right page as the hardcover lifts */}
        <div className="book-cover-shadow" aria-hidden="true" />

        {/* Hinged front cover rotating about the central spine (left edge of right half) */}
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
  );
}
