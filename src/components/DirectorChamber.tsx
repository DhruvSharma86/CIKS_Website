import { director, directorPortrait } from "../data/people";
import { university } from "../data/site";
import { DirectorPortrait } from "./DirectorPortrait";
import "./gallery.css";

/**
 * Approved Director's scholarly chamber.
 * Preserves the study room background, divan, bookshelves, window, lighting
 * and transparent right-side typography without adding an opaque panel.
 */
export function DirectorChamber() {
  const statement = director.quote ?? director.message;

  return (
    <section id="leadership" aria-labelledby="director-heading">
      <div className="study" aria-hidden="true" />
      <DirectorPortrait config={directorPortrait} />

      <div className="director">
        <span className="eyebrow">Under the Guidance of</span>
        <h2 id="director-heading" className="director-title">
          {director.name}
        </h2>
        <p className="director-role">
          {director.designation}
          <br />
          <span className="director-uni">{university}</span>
        </p>

        {!directorPortrait.src && (
          <p className="director-pending">Portrait awaiting approval</p>
        )}

        <blockquote className="director-quote">
          {statement ?? "Official message pending approval."}
        </blockquote>

        {director.bio && (
          <p className="director-bio">{director.bio}</p>
        )}
      </div>
    </section>
  );
}
