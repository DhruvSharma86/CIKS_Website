import { Resources } from "./Resources";
import { reviewArt } from "../data/assets";
import { LibraryStage } from "../components/LibraryStage";
import { Events, Contact } from "./Closing";
import { ArrowUp } from "lucide-react";
import { university } from "../data/site";

export function Page() {
  return (
    <>
      <div className="lintel stone" aria-hidden="true" />
      <LibraryStage />
      <Events />
      <Resources />
      <Contact />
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
