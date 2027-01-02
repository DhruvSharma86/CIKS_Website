import { students, studentVision } from "../data/students";
import { PortraitFrame } from "./PortraitFrame";
import "./gallery.css";

export function Students() {
  return (
    <section className="students" id="astra" aria-labelledby="students-title">
      <h2 id="students-title">A.S.T.R.Ā</h2>
      <p className="wall-vision">Vision · {studentVision}</p>
      <ol className="student-track">
        {students.map((person, i) => (
          <li key={i}>
            <div className="mount">
              <PortraitFrame
                className="is-student"
                src={person.portrait}
                alt={person.name}
                objectPosition={person.objectPosition}
                placeholder={String(i + 1).padStart(2, "0")}
              />
              <div className="student-plaque">
                <h3>{person.name}</h3>
                {person.designation && <p>{person.designation}</p>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
