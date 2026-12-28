import { draft } from "../data/site";

export function VisionMission() {
  return (
    <section className="exhibit" aria-label="Vision and Mission">
      {(["vision", "mission"] as const).map((key) => (
        <article key={key}>
          <h2 className="capitalize">{key}</h2>
          <small>Draft for review</small>
          <p>{draft[key]}</p>
        </article>
      ))}
    </section>
  );
}
