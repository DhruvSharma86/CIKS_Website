import type { DomainEntry } from "../data/domains";

type BookIndexProps = {
  domains: DomainEntry[];
  onSelect: (index: number) => void;
  buttonRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
};

function IndexList({
  items,
  offset,
  onSelect,
  buttonRefs,
  pageLabel,
  roman,
}: {
  items: DomainEntry[];
  offset: number;
  onSelect: (index: number) => void;
  buttonRefs: React.MutableRefObject<Array<HTMLButtonElement | null>>;
  pageLabel: string;
  roman: string;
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
                className={`kb-index-entry${domain.pending ? " is-pending" : ""}`}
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
      <div className="kb-folio-foot" aria-hidden="true">
        <span>{roman}</span>
      </div>
    </div>
  );
}

/**
 * Default open-book Table of Contents for the CIKS Knowledge Book.
 * Desktop displays a two-page spread (6 chapters left, 6 chapters right).
 * Mobile stacks cleanly into a single readable list with full touch targets.
 */
export function BookIndex({ domains, onSelect, buttonRefs }: BookIndexProps) {
  const splitAt = Math.ceil(domains.length / 2);
  const left = domains.slice(0, splitAt);
  const right = domains.slice(splitAt);

  return (
    <div
      className="kb-spread kb-spread-index"
      role="region"
      aria-label="Knowledge Book Index"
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
        offset={splitAt}
        onSelect={onSelect}
        buttonRefs={buttonRefs}
        pageLabel="Index · Chapters VII – XII"
        roman="II"
      />
    </div>
  );
}
