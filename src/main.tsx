import { startMotion } from "./motion";
import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-ext-600.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./style.css";
import { Header } from "./components/Header";
import { Hero } from "./sections/Hero";
import { Page, Footer } from "./sections/Page";
function App() {
  useEffect(startMotion, []);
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
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
