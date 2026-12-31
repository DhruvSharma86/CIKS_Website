// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 678.0,
  mobileTravel: 705.0,
  about: 0.68,
  doors: [0.06, 0.28],
  enter: [0.18, 0.48],
  wall: [0.46, 0.66],
  vision: 0.74,
  approach: [0.91, 1.66],
  open: [1.72, 2.08],
  syllabus: 2.44,
  close: [2.82, 3.16],
  toBoard: [3.16, 4.04],
  leadership: 4.22,
  leaders: 4.46,
  leaderStep: 0.9,
  toWall: [9.31, 10.19],
  astra: 10.42,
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
