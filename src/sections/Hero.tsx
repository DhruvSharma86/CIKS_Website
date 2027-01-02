import { CourtyardLife } from "../components/CourtyardLife";
import { useEffect, useRef } from "react";
import { layers, reviewArt, heroAsset } from "../data/assets";
import { ArrowRight, UsersRound } from "lucide-react";
import { university, titleLines, motto } from "../data/site";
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
                  draggable={false}
                  className={name}
                  key={name}
                  alt=""
                  width="1800"
                  height="1600"
                  fetchPriority={name === "trunk" ? "high" : "auto"}
                  decoding="async"
                  srcSet={
                    file.endsWith(".webp")
                      ? heroAsset("small-" + file) +
                        " 820w, " +
                        heroAsset(file) +
                        " 1800w"
                      : undefined
                  }
                  sizes="(max-width:820px) min(100vw,540px), 55vw"
                  src={heroAsset(file)}
                />
              ),
          )
        )}
        <CourtyardLife />
      </div>
      <div className="copy">
        <span className="eyebrow">{university}</span>
        <h1>
          {titleLines[0]}
          <br />
          {titleLines[1]}
          <br />
          <em>{titleLines[2]}</em> <small>(CIKS)</small>
        </h1>
        <p>{motto}</p>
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
