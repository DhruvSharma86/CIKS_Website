import { domains } from "../data/domains";
export function Domains() {
  return (
    <div className="corridor">
      <section id="domains" className="wrap">
        <span className="eyebrow">Reference text · Pending approval</span>
        <h2>Indian Knowledge Domains</h2>
        <ol className="domains">
          {domains.map(({ name, field, description }, index) => (
            <li key={name}>
              <span className="folio-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{name}</h3>
              <strong>{field}</strong>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
