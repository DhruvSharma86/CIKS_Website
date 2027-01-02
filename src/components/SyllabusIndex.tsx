import { Paper } from "./Paper";
import { useState, useRef, useLayoutEffect, lazy, Suspense } from "react";
import chapters from "../data/syllabus/index.json";
import "./syllabus.css";
const ChapterText = lazy(() => import("./ChapterText"));
export function SyllabusIndex() {
  const [current, setCurrent] = useState(-1);
  const book = useRef<HTMLElement>(null);
  const focus = useRef<number | null>(null);
  const chapter = chapters[current];
  function choose(next: number) {
    focus.current = next < 0 || next >= chapters.length ? current : -1;
    book.current?.dispatchEvent(
      new CustomEvent("book-turn", { detail: next < current }),
    );
    setCurrent(next >= chapters.length ? -1 : next);
  }
  useLayoutEffect(() => {
    if (focus.current === null) return;
    const el =
      focus.current < 0
        ? book.current?.querySelector<HTMLElement>(".chapter-title-page")
        : book.current?.querySelectorAll<HTMLButtonElement>(
            ".index-links button",
          )[focus.current];
    el?.focus({ preventScroll: true });
    focus.current = null;
  }, [current]);
  const middle = Math.ceil(chapters.length / 2);
  return (
    <section
      ref={book}
      id="syllabus"
      className="book-index"
      aria-label="Syllabus"
    >
      {chapter ? (
        <div className="chapter-spread" key={chapter.id}>
          <div className="chapter-title-page" tabIndex={-1}>
            <span>Chapter {String(current + 1).padStart(2, "0")}</span>
            <h2>{chapter.title}</h2>
          </div>
          <Paper className="chapter-text">
            <Suspense fallback="Loading…">
              <ChapterText id={chapter.id} />
            </Suspense>
          </Paper>
          <div className="chapter-actions">
            <button onClick={() => choose(current - 1)}>
              Previous Chapter
            </button>
            <button onClick={() => choose(-1)}>Back to Index</button>
            <button onClick={() => choose(current + 1)}>Next Chapter</button>
          </div>
        </div>
      ) : (
        [0, middle].map((offset, side) => (
          <div key={side} className="index-page">
            <h2>{side ? "Index" : "Syllabus"}</h2>
            <Paper className="index-links">
              {chapters
                .slice(offset, offset + middle)
                .map(({ id, title }, i) => (
                  <button key={id} onClick={() => choose(offset + i)}>
                    <span>
                      {String(offset + i + 1).padStart(2, "0")}{" "}
                      <span aria-hidden="true">—</span>
                    </span>
                    <span className="chapter-title">{title}</span>
                  </button>
                ))}
            </Paper>
          </div>
        ))
      )}
    </section>
  );
}
