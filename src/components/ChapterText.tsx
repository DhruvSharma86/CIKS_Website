import { useEffect, useState } from "react";
import documents from "virtual:ciks-documents";
type Content = {
  paragraphs: string[];
  images?: { file: string; alt: string }[];
  pdfs?: string[];
  references?: { label: string; url: string }[];
};

const content = import.meta.glob<Content>("../data/syllabus/chapters/*.json", {
  import: "default",
});

export default function ChapterText({ id }: { id: string }) {
  const [body, setBody] = useState<Content | null>();
  useEffect(() => {
    let live = true;
    const load = content["../data/syllabus/chapters/" + id + ".json"];
    (load ? load() : Promise.resolve(null))
      .catch(() => null)
      .then((value) => {
        if (live) setBody(value);
      });
    return () => {
      live = false;
    };
  }, [id]);
  if (body === undefined) return <p>Loading…</p>;
  return body ? (
    <>
      {body.paragraphs.map((text, i) => (
        <p key={i}>{text}</p>
      ))}
      {body.images?.map(({ file, alt }) => (
        <img
          draggable={false}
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
            <a key={file} download={file.split("/").pop()} href={pdf.url}>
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
    <p>Chapter unavailable.</p>
  );
}
