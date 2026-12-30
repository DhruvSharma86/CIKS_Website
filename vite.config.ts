import { publicDocuments } from "./resources";
import { eventAlbums } from "./eventAlbums";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwind(),
    eventAlbums(),
    publicDocuments(),
    // Let the HTML scanner request exactly one review hero before JS executes.
    mode === "review" && {
      name: "ciks-review-hero",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            "</head>",
            `
            <link rel="preload" as="image" fetchpriority="high" media="(max-width: 1024px)" href="/src/art/gurukul-820.webp">
            <link rel="preload" as="image" fetchpriority="high" media="(width > 1024px)" href="/src/art/gurukul.webp">
          </head>`,
          );
        },
      },
    },
  ],
  base: loadEnv(mode, ".").VITE_BASE || "/",
}));
