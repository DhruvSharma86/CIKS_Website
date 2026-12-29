// V7/V9 AI-assisted studies are for local review until rights and visual approval are recorded.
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

// Official brand marks preserved unchanged in public/assets/branding/.
// Both PU_Logo.webp (stacked) and pu_logo1.webp (horizontal) are preserved;
// pu_logo1.webp is used for the single-line light sticky header.
export const logos = {
  centre: "assets/branding/CIKS-512.webp",
  university: "assets/branding/pu_logo1.webp",
  astra: "assets/branding/ASTRA.webp",
};
