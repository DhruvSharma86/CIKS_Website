import { director, staff } from "../data/people";
import { Portrait, Profiles } from "../components/Profile";

export function Leadership() {
  return (
    <>
      <section id="leadership">
        <div className="study" aria-hidden="true" />
        <div className="director">
          <span className="eyebrow">{director.designation}</span>
          <h2>Guidance &amp; Leadership</h2>
          <div className="director-name">
            {director.portrait && <Portrait person={director} />}
            <div>
              <h3>{director.name}</h3>
              {!director.portrait && <p>Portrait awaiting approval</p>}
            </div>
          </div>
          <p>{director.bio}</p>
          <h3>Director’s message</h3>
          <p>{director.message ?? "Official message pending approval."}</p>
        </div>
      </section>
      <div className="lintel stone" aria-hidden="true" />
      <section className="wrap" id="staff">
        <h2 data-enter>Faculty &amp; Staff</h2>
        {staff.length ? (
          <Profiles people={staff} />
        ) : (
          <p>Faculty and staff profiles are awaiting confirmation.</p>
        )}
      </section>
    </>
  );
}
