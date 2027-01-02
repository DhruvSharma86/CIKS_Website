// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 650,
  mobileTravel: 640,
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
