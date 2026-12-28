import { domains } from "../data/domains";
import { KnowledgeBook } from "../components/KnowledgeBook";

export function Domains() {
  return (
    <div className="corridor">
      <section id="domains" className="wrap">
        <div data-enter>
          <span className="eyebrow">
            Reference text · Pending approval · Chapters I – XII
          </span>
          <h2>Indian Knowledge Domains</h2>
          <p className="domains-lead">
            Select any chapter below to open it inside the CIKS Knowledge Book,
            or continue scrolling directly to Leadership.
          </p>
        </div>
        <KnowledgeBook domains={domains} />
      </section>
    </div>
  );
}
