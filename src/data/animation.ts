// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 845.1,
  mobileTravel: 878.6,
  about: 1.24,
  doors: [0.12, 0.55],
  enter: [0.36, 0.94],
  wall: [1.37, 1.75],
  vision: 1.92,
  approach: [2.09, 2.9],
  open: [2.96, 3.34],
  syllabus: 3.73,
  close: [4.13, 4.5],
  withdraw: [4.5, 5.31],
  toBoard: [5.31, 6.55],
  leadership: 6.78,
  leaders: 7.1,
  leaderStep: 0.92,
  toWall: [12.05, 13.06],
  astra: 13.31,
  subdivisions: 80,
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
    { id: "vision", title: "Vision", y: 237 },
    { id: "objectives", title: "Objectives", y: 439 },
  ],
} as const;
export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
