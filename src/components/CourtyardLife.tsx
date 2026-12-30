import {lightweight} from "../quality";
import { environment } from "../data/animation";
import type { CSSProperties } from "react";

// Fixed paths stay in the two narrow strips of ground beside the group.
const paths = [
  { x: 5, y: 10, ground: 82, colour: "#8c8839", delay: 0 },
  { x: 96, y: 6, ground: 76, colour: "#bb772b", delay: 0.48 },
  { x: 2, y: 7, ground: 76, colour: "#627037", delay: 0.25 },
  { x: 96.5, y: 11, ground: 84, colour: "#a29136", delay: 0.72 },
];

export function CourtyardLife() {
  return (
    <>
      {!lightweight && [0, 1, 2].map((i) => (
        <svg
          key={i}
          className={"bird bird" + i}
          viewBox="0 0 40 18"
          style={
            {
              "--flight": environment.birdSeconds - i * 0.35 + "s",
            } as CSSProperties
          }
        >
          <path d="M0 4 Q11 1 20 9 Q27 0 40 1 Q28 4 21 14 L18 14 Q13 7 0 4" />
        </svg>
      ))}
      {paths
        .slice(0, lightweight?1:environment.leaves)
        .map(({ x, y, ground, colour, delay }, i) => (
          <span
            key={x}
            className={
              "drift drift" +
              i +
              (i >= environment.mobileLeaves ? " desktop-leaf" : "")
            }
            style={
              {
                color: colour,
                "--x": x + "%",
                "--y": y + "%",
                "--ground": ground + "%",
                "--time": environment.fallSeconds - i * 0.09 + "s",
                "--delay": delay + "s",
              } as CSSProperties
            }
          >
            <svg className="leaf" viewBox="0 0 32 47">
              <path
                fill="currentColor"
                stroke="#574624"
                d={
                  i % 2
                    ? "M16 2C-4 9 -1 39 16 39C34 38 35 10 16 2Z"
                    : "M16 1C12 6 1 6 1 22C1 35 9 39 16 39C35 38 36 10 16 1Z"
                }
              />
              <path fill="#ffffff22" d="M16 3Q-10 23 16 38Z" />
              <path
                fill="none"
                stroke="#e5c580"
                strokeWidth="1.4"
                d="M16 5Q14 29 18 46M16 32Q9 28 5 22M16 26L26 16M15 20L7 13M16 34L26 26"
              />
            </svg>
          </span>
        ))}
    </>
  );
}
