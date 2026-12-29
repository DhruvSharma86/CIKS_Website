// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 1215,
  mobileTravel: 1263,
  end: 19.13,
  about: 1.24,
  doors: [0.12, 0.55],
  enter: [0.36, 0.94],
  wall: [1.49, 1.96],
  vision: 2.25,
  leaveWall: [2.57, 2.96],
  approach: [2.67, 3.59],
  open: [3.69, 4.07],
  syllabus: 4.46,
  close: [4.86, 5.23],
  withdraw: [5.23, 6.04],
  toBoard: [6.04, 7.28],
  leadership: 7.51,
  leaders: 7.83,
  leaderStep: 0.92,
  toWall: [12.78, 13.79],
  astra: 14.04,
  traverse: [14.48, 19.07],
  subdivisions: 80,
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
