// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 816.5,
  mobileTravel: 848.9,
  about: 1.36,
  doors: [0.12, 0.55],
  enter: [0.36, 0.94],
  wall: [0.92, 1.3],
  vision: 1.47,
  approach: [1.64, 2.45],
  open: [2.51, 2.89],
  syllabus: 3.28,
  close: [3.68, 4.05],
  withdraw: [4.05, 4.86],
  toBoard: [4.86, 6.1],
  leadership: 6.33,
  leaders: 6.65,
  leaderStep: 0.92,
  toWall: [11.6, 12.61],
  astra: 12.86,
  pixelRatio: 1.65,
} as const;
// Directional scroll timing (seconds). Down is slower & scenic; up is brisk.
export const scrollTiming = {
  // Guided ScrollTrigger catch-up lag during manual scrolling
  downScrub: 0.36,
  downMobileScrub: 0.42,
  upScrub: 0.09,
  upMobileScrub: 0.12,
  navScrub: 0.08,
  // Anchor link click glide: min(max, base + sqrt(distance) / divisor)
  downBase: 0.55,
  downDivisor: 28,
  downMax: 3.8,
  downMobileDivisor: 24,
  downMobileMax: 4.4,
  upBase: 0.25,
  upDivisor: 68,
  upMax: 1.5,
  upMobileDivisor: 62,
  upMobileMax: 1.65,
} as const;
// Pixel coordinates in the original study.webp.
export const study = {
  width: 1672,
  height: 941,
  deskX: 670,
  deskY: 674,
  frameX: 1384,
  frameWidth: 344,
  frameHeight: 159,
  frames: [
    { id: "vision", title: "Vision", y: 215 },
    { id: "objectives", title: "Objectives", y: 403 },
    { id: "about", title: "About CIKS", y: 591 },
  ],
} as const;
export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
