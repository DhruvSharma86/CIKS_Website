import { UserRound, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Profile } from "../data/people";
export function Portrait({ person }: { person: Profile }) {
  const [failed, fail] = useState(false);
  return (
    <div className="portrait">
      {person.portrait && !failed ? (
        <img
          loading="lazy"
          alt={person.name}
          onError={() => fail(true)}
          src={import.meta.env.BASE_URL + person.portrait}
        />
      ) : (
        <UserRound aria-hidden strokeWidth={1} />
      )}
    </div>
  );
}
export function Profiles({ people }: { people: Profile[] }) {
  return (
    <ul className="profiles">
      {people.map((p) => (
        <li data-enter key={p.name}>
          <Portrait person={p} />
          <h3>{p.name}</h3>
          {[p.designation, p.department, p.program, p.bio].map(
            (v, i) => v && <p key={i}>{v}</p>,
          )}
          {p.link && (
            <a
              className="action"
              href={p.link}
              aria-label={"View profile of " + p.name}
            >
              View profile <ArrowUpRight />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
