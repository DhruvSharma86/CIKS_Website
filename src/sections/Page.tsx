import { Entrance, Arcade } from "../components/Architecture";
import {
  ArrowRight,
  ArrowUp,
  BookOpen,
  Orbit,
  FlaskConical,
  Landmark,
  Palette,
  Leaf,
} from "lucide-react";
import {
  centre,
  university,
  location,
  draft,
  lab,
  domains,
} from "../data/site";
import { director, staff, founders } from "../data/people";
import { Portrait, Profiles } from "../components/Profile";
const icons = [Orbit, FlaskConical, BookOpen, Landmark, Palette, Leaf];
function Heading({ label, title }: { label: string; title: string }) {
  return (
    <div data-enter>
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
    </div>
  );
}
export function Page() {
  return (
    <>
      <section id="about">
        <div className="wrap split">
          <Heading label="About CIKS" title="A Living Tradition of Knowledge" />
          <p data-enter>{draft.intro}</p>
        </div>
      </section>
      <Entrance />
      <section id="vision" className="wrap split">
        {(["vision", "mission"] as const).map((key) => (
          <article data-enter key={key}>
            <h2 className="capitalize">{key}</h2>
            <small>Draft for review</small>
            <p>{draft[key]}</p>
          </article>
        ))}
      </section>
      <div className="corridor">
        <section className="wrap" id="domains">
          <Heading
            label="Illustrative themes"
            title="Indian Knowledge Domains"
          />
          <ul className="domains">
            {domains.map(([name, desc], i) => {
              const Icon = icons[i];
              return (
                <li data-enter key={name}>
                  <Icon size={34} strokeWidth={1.35} />
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
      <section id="heritage">
        <Arcade />
        <div className="wrap split">
          <Heading
            label="Vadodara, Gujarat"
            title="Where Knowledge Meets Heritage"
          />
          <p data-enter>{draft.heritage}</p>
        </div>
      </section>
      <section id="leadership">
        <div className="wrap split">
          <div data-enter>
            <Portrait person={director} />
            <p className="font-serif text-3xl">{director.name}</p>
            {director.designation}
          </div>
          <div>
            <Heading label="Director, CIKS" title="Guidance & Leadership" />
            <p>{director.bio}</p>
            <h3>Director’s message</h3>
            <p>{director.message ?? "Official message pending approval."}</p>
          </div>
        </div>
      </section>
      <section className="wrap" id="staff">
        <h2 data-enter>Faculty &amp; Staff</h2>
        {staff.length ? (
          <Profiles people={staff} />
        ) : (
          <p>Faculty and staff profiles are awaiting confirmation.</p>
        )}
      </section>
      <section id="astra">
        <div className="screen" aria-hidden="true" />
        <div className="wrap split">
          <div data-enter>
            <h2>{lab.name}</h2>
            <p>{lab.full}</p>
          </div>
          <div data-enter>
            <h3>A Student Collective &amp; Working Lab</h3>
            <p>{draft.lab}</p>
            <p>{lab.tagline}</p>
            <a className="action" href="#founders">
              Meet the founders <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section id="founders" className="text-center">
        <div className="wrap">
          <Heading label={lab.name} title="The Founding Twelve" />
          <p>Names and portraits pending confirmation.</p>
          <Profiles people={founders} />
        </div>
      </section>
      <section id="contact">
        <Arcade />
        <div className="wrap split">
          <Heading label="Contact" title={centre} />
          <div data-enter>
            <h3>{university}</h3>
            <p>{location}</p>
            <p>Institutional contact details pending.</p>
          </div>
        </div>
      </section>
    </>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <span>
          © {new Date().getFullYear()} {university}
        </span>
        <a className="action" href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
