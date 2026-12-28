import type { DomainEntry } from "../data/domains";

type BookIndexProps = {
  domains: DomainEntry[];
  onSelect: (index: number) => void;
  buttonRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
};

function ManuscriptOrnament() {
  return (
    <div className="kb-index-ornament" aria-hidden="true">
      <svg viewBox="-54 -54 108 108" fill="none" stroke="currentColor">
        <circle r="48" strokeOpacity="0.45" />
        <circle r="18" strokeOpacity="0.6" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <path d="M0 -18 Q-8 -30 0 -44 Q8 -30 0 -18Z" strokeOpacity="0.55" />
          </g>
        ))}
        <circle r="5" fill="currentColor" fillOpacity="0.5" />
      </svg>
      <span>Eleven Knowledge Domains</span>
    </div>
  );
}

function IndexList({
  items,
  offset,
  onSelect,
  buttonRefs,
  pageLabel,
  roman,
  showOrnament,
}: {
  items: DomainEntry[];
  offset: number;
  onSelect: (index: number) => void;
  buttonRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
  pageLabel: string;
  roman: string;
  showOrnament?: boolean;
}) {
  return (
    <div className="kb-page kb-index-page">
      <div className="kb-page-head">
        <span className="kb-page-kicker">{pageLabel}</span>
        <span className="kb-page-ornament" aria-hidden="true" />
      </div>
      <ol className="kb-index-list" start={offset + 1}>
        {items.map((domain, i) => {
          const idx = offset + i;
          const num = String(idx + 1).padStart(2, "0");
          return (
            <li key={`${num}-${domain.name}`}>
              <button
                ref={(el) => {
                  buttonRefs.current[idx] = el;
                }}
                type="button"
                className="kb-index-entry"
                onClick={() => onSelect(idx)}
                aria-label={`Open chapter ${num}: ${domain.name} — ${domain.field}`}
              >
                <span className="kb-entry-num">{num}</span>
                <span className="kb-entry-body">
                  <span className="kb-entry-name">{domain.name}</span>
                  <span className="kb-entry-field">{domain.field}</span>
                </span>
                <span className="kb-entry-dots" aria-hidden="true" />
                <span className="kb-entry-page" aria-hidden="true">
                  {roman === "I" ? "i." : "ii."}
                  {num}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      {showOrnament && <ManuscriptOrnament />}
      <div className="kb-folio-foot" aria-hidden="true">
        <span>{roman}</span>
      </div>
    </div>
  );
}

/**
 * Real interactive Table of Contents for the unified CIKS Knowledge Book.
 * Official count: 11 domains (6 entries on left page, 5 entries + ornament on right page).
 */
export function BookIndex({ domains, onSelect, buttonRefs }: BookIndexProps) {
  const left = domains.slice(0, 6);
  const right = domains.slice(6, 11);

  return (
    <div
      className="kb-spread kb-spread-index"
      role="region"
      aria-label="Knowledge Book Index — 11 Indian Knowledge Domains"
    >
      <IndexList
        items={left}
        offset={0}
        onSelect={onSelect}
        buttonRefs={buttonRefs}
        pageLabel="Index · Chapters I – VI"
        roman="I"
      />
      <div className="kb-spine" aria-hidden="true" />
      <IndexList
        items={right}
        offset={6}
        onSelect={onSelect}
        buttonRefs={buttonRefs}
        pageLabel="Index · Chapters VII – XI"
        roman="II"
        showOrnament
      />
    </div>
  );
}
