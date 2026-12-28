import { draft } from "../data/site";

export function Entrance() {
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
            <section className="exhibit" aria-label="Vision and Mission">
              {(["vision", "mission"] as const).map((key) => (
                <article key={key}>
                  <h2 className="capitalize">{key}</h2>
                  <small>Draft for review</small>
                  <p>{draft[key]}</p>
                </article>
              ))}
            </section>
            <div className="shade" aria-hidden="true" />
            <div className="inner-frame" aria-hidden="true">
              <i />
              <i />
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
        </div>
        <div className="colonnade" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="bay">
              <i />
              <i />
            </div>
          ))}
          <div className="inscription">Indian Knowledge Domains</div>
        </div>
        <div className="corner" aria-hidden="true" />
      </div>
      <div id="vision" aria-hidden="true" />
    </div>
  );
}

export function Arcade() {
  return (
    <div className="arcade" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
  );
}
