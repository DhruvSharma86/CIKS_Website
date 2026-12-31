// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 721.9,
  mobileTravel: 696,
  about: 0.68,
  doors: [0.04, 0.28],
  enter: [0.17, 0.47],
  wall: [0.45, 0.65],
  vision: 0.79,
  approach: [0.96, 1.77],
  open: [1.83, 2.21],
  syllabus: 2.6,
  close: [3.0, 3.37],
  toBoard: [3.37, 4.61],
  leadership: 4.84,
  leaders: 5.16,
  leaderStep: 0.92,
  toWall: [10.11, 11.12],
  astra: 11.37,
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
