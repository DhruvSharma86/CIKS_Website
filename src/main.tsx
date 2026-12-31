import { heroAsset, layers } from "./data/assets";
import { startContentProtection } from "./contentProtection";
import { startMotion } from "./motion";
import { StrictMode, useEffect, useLayoutEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-ext-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./style.css";
import "./journey.css";
import "./palace.css";
import "./content-protection.css";
import { Header } from "./components/Header";
import { Hero } from "./sections/Hero";
import { Page, Footer } from "./sections/Page";
for (const [token, file] of Object.entries({
  courtyard: layers.architecture,
  boughs: layers.canopy,
  gardenBed: layers.foreground,
}))
  document.documentElement.style.setProperty(
    "--" + token,
    "url(" + heroAsset(file) + ")",
  );
function Site({ children }: { children: ReactNode }) {
  useEffect(startContentProtection, []);
  return children;
}
function App() {
  useLayoutEffect(startMotion, []);
  // The browser may resolve a URL fragment before the SPA creates its target.
  useLayoutEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const align = () => target.scrollIntoView({ behavior: "instant" });
    align();
    const initial = scrollY;
    let disposed = false;
    void document.fonts.ready.then(() => {
      if (!disposed && scrollY === initial) align();
    });
    return () => {
      disposed = true;
    };
  }, []);

  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Page />
      </main>
      <Footer />
    </div>
  );
}
async function mount() {
  const id = new URLSearchParams(location.search).get("chapter");
  let page: ReactNode;
  if (id !== null) {
    const { chapterPage } = await import("./sections/Chapter");
    page = await chapterPage(id);
  } else {
    // Keep uncleared artwork out of the production dependency graph.
    if (import.meta.env.DEV || import.meta.env.MODE === "review")
      await import("./art/review.css");
    page = <App />;
  }
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Site>{page}</Site>
    </StrictMode>,
  );
}
void mount();
