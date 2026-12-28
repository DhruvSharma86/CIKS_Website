import { BookTransition } from "./BookTransition";
import { VisionMission } from "./VisionMission";

/**
 * Sticky scroll-driven entrance -> Vision & Mission chamber -> retreat -> CIKS Book Transition.
 * The hall, ceiling, floor, pillars and wall-mounted Vision/Mission boards share one rigid transform.
 */
export function VisionCamera() {
  return (
    <div className="passage">
      <div className="facade">
        <div className="hall-view">
          <div className="chamber">
            <div className="backwall" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="pavement" aria-hidden="true" />
            <VisionMission />
            <div className="shade" aria-hidden="true" />
            <div className="inner-frame" aria-hidden="true">
              <i />
              <i />
            </div>
          </div>
        </div>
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
        <div className="veranda" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="colonnade" aria-hidden="true" />
        <BookTransition />
      </div>
      <div id="vision" aria-hidden="true" />
    </div>
  );
}
