import { useRef, useState } from "react";
import { foundingPawns, type FoundingPawnRecord } from "../data/chess";
import { lab } from "../data/site";
import { ChessPiece } from "./ChessPiece";
import { PortraitFrame } from "./PortraitFrame";
import "./gallery.css";

export function FoundingPawnGallery() {
  const [member, select] = useState<FoundingPawnRecord>();
  const details = useRef<HTMLDialogElement>(null);
  return (
    <section
      id="founders"
      className="pawn-gallery-section"
      aria-labelledby="founders-heading"
    >
      <div className="gallery-view">
        <div className="gallery-wall">
          <div className="pawn-head">
            <span className="eyebrow">{lab.name} · Foundation Row</span>
            <h2 id="founders-heading">The Eight Founding Representatives</h2>
            <p className="pawn-lead">
              Each pawn represents one founding member of A.S.T.R.Ā — together
              forming the foundation and collective strength of CIKS. Names and
              portraits pending confirmation.
            </p>
          </div>
          <ul className="pawn-track">
            {foundingPawns.map((person) => (
              <li key={person.id}>
                <div className="mount">
                  <span className="pawn-number" aria-hidden="true">
                    <ChessPiece type="pawn" />{" "}
                    {String(person.slot).padStart(2, "0")}
                  </span>
                  <PortraitFrame
                    src={person.portrait}
                    alt={person.portraitAlt}
                    objectPosition={person.objectPosition}
                    placeholder={person.placeholder}
                    className="is-pawn"
                  />
                  <div className="pawn-plaque">
                    <h3>
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={(event) => {
                          event.currentTarget.focus({ preventScroll: true });
                          select(person);
                          details.current?.showModal();
                        }}
                      >
                        {person.name}
                      </button>
                    </h3>
                    <p>{person.designation}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dialog ref={details} aria-labelledby="member-title">
        <form method="dialog">
          <button autoFocus>Close ×</button>
        </form>
        <small>{lab.name} · Foundation Row</small>
        <h2 id="member-title">{member?.name}</h2>
        <p>{member?.designation}</p>
        {member?.quote && <blockquote>{member.quote}</blockquote>}
        {member?.bio && <p>{member.bio}</p>}
        <p className="member-note">
          Each pawn represents one founding member of A.S.T.R.Ā — together
          forming the foundation and collective strength of CIKS. Names and
          portraits pending confirmation.
        </p>
      </dialog>
    </section>
  );
}
