import { Header } from "../components/Header";
import chapters from "../data/syllabus/index.json";
import documents from "virtual:ciks-documents";
import "./chapter.css";

type Content = {
  paragraphs: string[];
  images?: { file: string; alt: string }[];
  pdfs?: string[];
  references?: { label: string; url: string }[];
};

const content = import.meta.glob<Content>("../data/syllabus/chapters/*.json", {
  import: "default",
});

export async function chapterPage(id: string) {
  const index = chapters.findIndex((chapter) => chapter.id === id);
  const chapter = chapters[index];
  const load = chapter && content["../data/syllabus/chapters/" + id + ".json"];
  const body = load ? await load().catch(() => null) : null;
  const title = chapter?.title ?? "Chapter unavailable";
  document.title = title + " | CIKS Syllabus";
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header reading />
      <main id="main" className="chapter-room">
        <article className="chapter-page">
          <span className="eyebrow">
            Syllabus{" "}
            {chapter && " · Chapter " + String(index + 1).padStart(2, "0")}
          </span>
          <h1>{title}</h1>
          {body ? (
            <>
              {body.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
              {body.images?.map(({ file, alt }) => (
                <img
                  key={file}
                  loading="lazy"
                  decoding="async"
                  alt={alt}
                  src={import.meta.env.BASE_URL + "images/syllabus/" + file}
                />
              ))}
              {body.pdfs?.map((file) => {
                const pdf = documents.find(
                  (doc) => doc.type === "PDF" && doc.filename === file,
                );
                return (
                  pdf && (
                    <a
                      key={file}
                      download={file.split("/").pop()}
                      href={pdf.url}
                    >
                      Download {pdf.title} (PDF)
                    </a>
                  )
                );
              })}
              {body.references?.map(
                ({ label, url }) =>
                  /^https:\/\//i.test(url) && (
                    <a key={url} href={url}>
                      {label} ↗
                    </a>
                  ),
              )}
            </>
          ) : (
            <p>
              This chapter is unavailable. Please return to the syllabus index.
            </p>
          )}
          <div
            className="chapter-actions"
            role="navigation"
            aria-label="Chapter navigation"
          >
            {previous ? (
              <a
                rel="prev"
                href={"?chapter=" + encodeURIComponent(previous.id)}
              >
                Previous Chapter
              </a>
            ) : (
              <button disabled>Previous Chapter</button>
            )}
            <a href="./#syllabus">Back to Index</a>
            {chapter && next ? (
              <a rel="next" href={"?chapter=" + encodeURIComponent(next.id)}>
                Next Chapter
              </a>
            ) : (
              <button disabled>Next Chapter</button>
            )}
          </div>
        </article>
      </main>
    </>
  );
}
