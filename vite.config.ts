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
    // Start the responsive hero before the app bundle, except on chapter URLs.
    mode === "review" && {
      name: "ciks-review-hero",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return html.replace(
            "</head>",
            `
            <template id="hero-preload">
              <link rel="preload" as="image" fetchpriority="high" media="(max-width: 1024px)" href="/src/art/gurukul-820.webp">
              <link rel="preload" as="image" fetchpriority="high" media="(width > 1024px)" href="/src/art/gurukul.webp">
            </template>
            <script>
              if (!new URLSearchParams(location.search).has("chapter"))
                document.head.append(document.getElementById("hero-preload").content);
            </script>
          </head>`,
          );
        },
      },
    },
  ],
  base: loadEnv(mode, ".").VITE_BASE || "/",
}));
