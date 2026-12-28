import { useEffect, useRef } from "react";
import { layers, fallingLeaf, reviewArt } from "../data/assets";
import { ArrowRight, UsersRound } from "lucide-react";
import { university } from "../data/site";
export function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = scene.current!;
    const observer = new IntersectionObserver(([entry]) =>
      node.classList.toggle("away", !entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="hero">
      <div
        ref={scene}
        className="scene"
        role="img"
        aria-label={
          reviewArt
            ? "AI artwork for review. A guru teaches twelve students under a courtyard banyan."
            : "Banyan and courtyard"
        }
      >
        {reviewArt ? (
          <div className="architecture people">
            <div className="canopy" />
            <div className="foreground" />
          </div>
        ) : (
          Object.entries(layers).map(
            ([name, file]) =>
              file && (
                <img
                  className={name}
                  key={name}
                  alt=""
                  width="1800"
                  height="1600"
                  src={import.meta.env.BASE_URL + "assets/hero/" + file}
                />
              ),
          )
        )}
        {[0, 1, 2].map((i) => (
          <svg key={i} className={"bird bird" + i} viewBox="0 0 40 18">
            <path d="M0 4 Q12 2 20 10 Q26 1 40 0 Q28 4 20 15 Q13 7 0 4" />
          </svg>
        ))}
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className={"drift drift" + n}>
            <img
              className="leaf"
              src={import.meta.env.BASE_URL + "assets/hero/" + fallingLeaf}
              alt=""
            />
          </span>
        ))}
      </div>
      <div className="copy">
        <span className="eyebrow">{university}</span>
        <h1>
          Centre for
          <br />
          Indian Knowledge
          <br />
          <em>Systems</em>
        </h1>
        <p>Rooted in Wisdom. Shaping Tomorrow.</p>
        <div className="actions">
          <a className="action" href="#about">
            Explore CIKS <ArrowRight />
          </a>
          <a className="action" href="#leadership">
            <UsersRound /> Meet Our People
          </a>
        </div>
      </div>
    </section>
  );
}
