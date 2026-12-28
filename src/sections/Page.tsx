import { reviewArt } from "../data/assets";
import { Entrance, Arcade } from "../components/Architecture";
import { ArrowUp } from "lucide-react";
import { centre, university, location, draft, contact } from "../data/site";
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
      {/* Continuous Entrance -> Vision & Mission -> Retreat -> Clean Ivory Unified 11-Domain Knowledge Book */}
      <Entrance />
      {/* Seamless handoff to Chessboard Leadership (King -> Rook) & 8 Founding A.S.T.R.Ā Pawns */}
      <Leadership />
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
