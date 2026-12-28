import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import type { DomainEntry } from "../data/domains";

type BookChapterProps = {
  domain: DomainEntry;
  index: number;
  total: number;
  onReturn: () => void;
  onNavigate: (nextIndex: number) => void;
};

/**
 * Individual chapter spread opened when a visitor selects a domain from the Index.
 * Manages focus cleanly on open so keyboard and screen-reader users land on the chapter title.
 */
export function BookChapter({
  domain,
  index,
  total,
  onReturn,
  onNavigate,
}: BookChapterProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const num = String(index + 1).padStart(2, "0");
  const prevIndex = index > 0 ? index - 1 : null;
  const nextIndex = index < total - 1 ? index + 1 : null;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [index]);

  return (
    <article
      className={`kb-spread kb-spread-chapter${domain.pending ? " is-pending" : ""}`}
      aria-labelledby={`kb-chapter-title-${num}`}
    >
      <div className="kb-page kb-chapter-left">
        <div className="kb-page-head">
          <span className="kb-page-kicker">Chapter {num}</span>
          <span className="kb-page-ornament" aria-hidden="true" />
        </div>
        <div className="kb-chapter-title-block">
          <span className="kb-chapter-numeral" aria-hidden="true">
            {num}
          </span>
          <h3
            ref={headingRef}
            id={`kb-chapter-title-${num}`}
            tabIndex={-1}
            className="kb-chapter-title"
          >
            {domain.name}
          </h3>
          <p className="kb-chapter-field">{domain.field}</p>
          {domain.pending && (
            <span className="kb-pending-badge">
              Reserved slot · Pending CIKS approval
            </span>
          )}
        </div>
        <div className="kb-folio-foot" aria-hidden="true">
          <span>Ch. {num}</span>
        </div>
      </div>

      <div className="kb-spine" aria-hidden="true" />

      <div className="kb-page kb-chapter-right">
        <div className="kb-page-head">
          <span className="kb-page-kicker">Overview</span>
          <span className="kb-page-ornament" aria-hidden="true" />
        </div>
        <div className="kb-chapter-content">
          <p className="kb-chapter-desc">{domain.description}</p>
          {!domain.pending && (
            <p className="kb-chapter-note">
              Reference summary supplied for review. Institutional academic
              approval remains pending.
            </p>
          )}
        </div>

        <nav
          className="kb-chapter-nav"
          aria-label="Knowledge Book chapter navigation"
        >
          <button
            type="button"
            className="kb-btn kb-btn-return"
            onClick={onReturn}
          >
            <BookOpen size={17} aria-hidden="true" />
            Return to Index
          </button>
          <div className="kb-prev-next">
            <button
              type="button"
              className="kb-btn"
              disabled={prevIndex === null}
              onClick={() => prevIndex !== null && onNavigate(prevIndex)}
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              className="kb-btn"
              disabled={nextIndex === null}
              onClick={() => nextIndex !== null && onNavigate(nextIndex)}
            >
              Next
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </nav>

        <div className="kb-folio-foot" aria-hidden="true">
          <span>
            {index + 1} / {total}
          </span>
        </div>
      </div>
    </article>
  );
}
