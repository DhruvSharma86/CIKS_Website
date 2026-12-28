import { ArrowRight } from "lucide-react";
import { draft } from "../data/site";

function CornerMark({ pos }: { pos: string }) {
  return <span className={`kb-corner ${pos}`} aria-hidden="true" />;
}

/**
 * Introductory Vision & Mission spread inside the persistent CIKS Knowledge Book.
 * Relocated from the removed standalone Vision & Mission room.
 */
export function BookIntroSpread({ onOpenIndex }: { onOpenIndex: () => void }) {
  return (
    <div
      className="kb-spread kb-spread-intro"
      role="region"
      aria-label="Vision and Mission"
    >
      <div className="kb-page kb-intro-page">
        <CornerMark pos="tl" />
        <CornerMark pos="tr" />
        <CornerMark pos="bl" />
        <CornerMark pos="br" />
        <div className="kb-page-head">
          <span className="kb-page-kicker">Introduction · Vision</span>
          <span className="kb-page-ornament" aria-hidden="true" />
        </div>
        <div className="kb-intro-body">
          <span className="kb-intro-numeral" aria-hidden="true">
            I
          </span>
          <h3>Vision</h3>
          <p className="kb-intro-text">{draft.vision}</p>
          <span className="kb-draft-note">Draft for review</span>
        </div>
        <div className="kb-folio-foot" aria-hidden="true">
          <span>i</span>
        </div>
      </div>

      <div className="kb-spine" aria-hidden="true" />

      <div className="kb-page kb-intro-page">
        <CornerMark pos="tl" />
        <CornerMark pos="tr" />
        <CornerMark pos="bl" />
        <CornerMark pos="br" />
        <div className="kb-page-head">
          <span className="kb-page-kicker">Introduction · Mission</span>
          <span className="kb-page-ornament" aria-hidden="true" />
        </div>
        <div className="kb-intro-body">
          <span className="kb-intro-numeral" aria-hidden="true">
            II
          </span>
          <h3>Mission</h3>
          <p className="kb-intro-text">{draft.mission}</p>
          <span className="kb-draft-note">Draft for review</span>
          <button
            type="button"
            className="kb-btn kb-btn-index-jump"
            onClick={onOpenIndex}
          >
            Open Knowledge Index
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="kb-folio-foot" aria-hidden="true">
          <span>ii</span>
        </div>
      </div>
    </div>
  );
}
