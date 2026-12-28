// V7 studies are for local review until rights and visual approval are recorded.
export const reviewArt =
  import.meta.env.DEV || import.meta.env.MODE === "review";

// Approved replacements belong in public/assets/hero at the same aspect ratio.
// Back to front. All layers share the full frame and transparent registration.
export const heroAsset = (file: string) =>
  import.meta.env.BASE_URL + "assets/hero/" + file;
export const layers = {
  atmosphere: "sky.svg",
  architecture: "courtyard.webp",
  trunk: "banyan.webp",
  otla: "otla.svg",
  canopy: "canopy.webp",
  foreground: "garden.webp",
};

// Paths relative to public/. Leave blank to retain the text marks.
export const logos = { centre: "", university: "", astra: "" };
