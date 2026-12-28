export const titleLines = ["Centre for", "Indian Knowledge", "Systems"];
export const centre = titleLines.join(" ");
export const motto = "Rooted in Wisdom. Shaping Tomorrow.";
export const university = "Parul University";
export const nav = {
  about: "About",
  vision: "Vision",
  domains: "Domains",
  leadership: "Leadership",
  astra: "A.S.T.R.Ā",
  founders: "Founders",
  contact: "Contact",
};
// Explicit anchor target map: A.S.T.R.Ā and Founders both target the 8-pawn experience (#founders).
export const navTargets: Partial<Record<keyof typeof nav, string>> = {
  astra: "founders",
};
export const location = "Vadodara, Gujarat, India";
// Draft editorial copy for institutional review.
export const draft = {
  intro:
    "At Parul University, the Centre for Indian Knowledge Systems brings India’s knowledge traditions into conversation with contemporary learning, inquiry and innovation.",
  vision:
    "To imagine a future where knowledge passed down through generations opens new ways of understanding our world.",
  mission:
    "To bring students and teachers together to read, question and experiment with ideas from Indian knowledge traditions.",
  lab: "A space for students to move between reading and making, exploring how a traditional idea might take shape as a contemporary prototype.",
};
export const lab = {
  name: "A.S.T.R.Ā",
  full: "Arts, Science, Tradition, Research and Aesthetics",
  tagline: "Decoding Ancient Indian Knowledge • Creating Modern Prototypes",
};
export const contact = "Institutional contact details pending.";
