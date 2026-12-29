import { useRef, useState } from "react";
import { students, studentVision, type Student } from "../data/students";
import { PortraitFrame } from "./PortraitFrame";
import "./gallery.css";

export function Students() {
  const [active, set] = useState<Student>();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section className="students" id="astra" aria-labelledby="students-title">
      <h2 id="students-title">A.S.T.R.Ā</h2>
      <div className="carriage">
        <div className="student-intro">
          <span className="eyebrow">Student representatives</span>
          <h3>Vision</h3>
          <p>{studentVision}</p>
        </div>
        <ol className="student-track">
          {students.map((person, i) => (
            <li key={i}>
              <div className="mount">
                <svg
                  className="cord"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M14 100L50 0 86 100"
                    fill="none"
                    stroke="#673616"
                    strokeWidth="5"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d="M14 100L50 0 86 100"
                    fill="none"
                    stroke="#deb074"
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                <PortraitFrame
                  className="is-student"
                  src={person.portrait}
                  alt={person.name}
                  objectPosition={person.objectPosition}
                  placeholder={String(i + 1).padStart(2, "0")}
                />
                <div className="student-plaque">
                  <h3>
                    <button
                      aria-haspopup="dialog"
                      onClick={(e) => {
                        e.currentTarget.focus({ preventScroll: true });
                        set(person);
                        dialog.current?.showModal();
                      }}
                    >
                      {person.name}
                    </button>
                  </h3>
                  {person.designation && <p>{person.designation}</p>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <dialog ref={dialog} aria-labelledby="student-name">
        <form method="dialog">
          <button autoFocus>Close ×</button>
        </form>
        <h2 id="student-name">{active?.name}</h2>
        <p>{active?.designation}</p>
        <p>{active?.bio ?? "Profile pending."}</p>
      </dialog>
    </section>
  );
}
