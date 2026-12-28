export type Profile = {
  name: string;
  portrait?: string;
  designation?: string;
  department?: string;
  program?: string;
  bio?: string;
  link?: string;
};

export type PortraitMode = "seated" | "framed" | "standing";

export type DirectorPortraitConfig = {
  /** Path relative to public/, e.g. "people/director.webp". Leave blank until approved. */
  src: string;
  /** Accessible alternative text for the approved Director photograph. */
  alt: string;
  /**
   * Presentation mode:
   * - "seated": transparent portrait positioned on the existing divan (accounts for foreground occlusion)
   * - "framed": official photograph in a heritage wooden/brass frame on the left wall
   * - "standing": transparent full-length portrait positioned near the bookshelf
   */
  mode: PortraitMode;
  /** CSS horizontal offset from left edge of the study room. */
  left: string;
  /** CSS vertical offset from bottom edge of the study room. */
  bottom: string;
  /** CSS width of the portrait layer. */
  width: string;
  /** Horizontal alignment inside its box ("left" | "center" | "right"). */
  align: "left" | "center" | "right";
  /** Optional foreground occlusion mask for seated mode so table/armrest stays in front. */
  occlusion: boolean;
};

export const director: Profile & { message?: string; quote?: string } = {
  name: "Name pending",
  designation: "Director, Centre for Indian Knowledge Systems",
  bio: "Biography pending approval.",
};

/**
 * Editable Director portrait placement configuration.
 * Keep src empty until an approved photograph is provided and recorded in docs/ASSET_REGISTER.md.
 */
export const directorPortrait: DirectorPortraitConfig = {
  src: "",
  alt: "Director, Centre for Indian Knowledge Systems",
  mode: "framed",
  left: "18%",
  bottom: "12%",
  width: "26%",
  align: "center",
  occlusion: true,
};

/** Faculty profiles awaiting institutional confirmation. Do not add fictional entries. */
export const faculty: Profile[] = [];

/** Staff profiles awaiting institutional confirmation. Do not add fictional entries. */
export const staff: Profile[] = [];

/** Twelve founding member slots for A.S.T.R.Ā (independent of the twelve knowledge domains). */
export const founders: Profile[] = [
  { name: "Founding Member 01", designation: "", portrait: "" },
  { name: "Founding Member 02", designation: "", portrait: "" },
  { name: "Founding Member 03", designation: "", portrait: "" },
  { name: "Founding Member 04", designation: "", portrait: "" },
  { name: "Founding Member 05", designation: "", portrait: "" },
  { name: "Founding Member 06", designation: "", portrait: "" },
  { name: "Founding Member 07", designation: "", portrait: "" },
  { name: "Founding Member 08", designation: "", portrait: "" },
  { name: "Founding Member 09", designation: "", portrait: "" },
  { name: "Founding Member 10", designation: "", portrait: "" },
  { name: "Founding Member 11", designation: "", portrait: "" },
  { name: "Founding Member 12", designation: "", portrait: "" },
];
