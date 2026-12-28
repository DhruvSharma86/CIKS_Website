import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { layers, fallingLeaf } from "../data/assets";
import { ArrowRight, UsersRound } from "lucide-react";
import { university } from "../data/site";
export function Hero() {
  const [paused, pause] = useState(false);
  return (
    <section className={paused ? "hero paused" : "hero"}>
      <div className="scene" aria-hidden="true">
        {Object.entries(layers).map(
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
        )}
        {[0, 1, 2].map((n) => (
          <img
            key={n}
            className={"leaf leaf" + n}
            src={import.meta.env.BASE_URL + "assets/hero/" + fallingLeaf}
            alt=""
          />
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
      <button
        type="button"
        className="motion"
        aria-label={paused ? "Play landscape motion" : "Pause landscape motion"}
        onClick={() => pause(!paused)}
      >
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </section>
  );
}
