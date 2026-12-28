import { reviewArt, logos } from "../data/assets";
import { Entrance, Arcade } from "../components/Architecture";
import { ArrowRight, ArrowUp } from "lucide-react";
import {
  centre,
  university,
  location,
  draft,
  lab,
  contact,
} from "../data/site";
import { Leadership } from "./Leadership";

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
      <div className="lintel stone" aria-hidden="true" />
      <section id="about">
        <div className="wrap split">
          <Heading label="About CIKS" title="A Living Tradition of Knowledge" />
          <p data-enter>{draft.intro}</p>
        </div>
      </section>
      <div className="lintel timber" aria-hidden="true" />
      {/* Unified Entrance -> Vision & Mission -> Retreat -> Closing Cover -> Real Interactive 11-Domain Knowledge Book */}
      <Entrance />
      {/* Seamless handoff to the V9 Chessboard Leadership, 8 Founding Pawns, and Faculty/Staff Galleries */}
      <Leadership />
      <div className="lintel timber" aria-hidden="true" />
      <section id="astra">
        <div className="screen" aria-hidden="true" />
        <div className="wrap split">
          <div data-enter>
            <h2>
              {logos.astra ? (
                <img
                  src={import.meta.env.BASE_URL + logos.astra}
                  alt={lab.name}
                />
              ) : (
                lab.name
              )}
            </h2>
            <p>{lab.full}</p>
          </div>
          <div data-enter>
            <h3>A Student Collective &amp; Working Lab</h3>
            <p>{draft.lab}</p>
            <p>{lab.tagline}</p>
            <a className="action" href="#founders">
              Meet the eight founders <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <div className="lintel timber" aria-hidden="true" />
      <section id="contact">
        <Arcade />
        <div className="wrap split">
          <Heading label="Contact" title={centre} />
          <div data-enter>
            <h3>{university}</h3>
            <p>{location}</p>
            <p>{contact}</p>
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
        {reviewArt && <span>AI-assisted artwork awaiting approval</span>}
        <a className="action" href="#top">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}
