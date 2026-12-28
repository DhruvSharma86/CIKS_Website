// Native scroll route, in route units except for explicit seconds.
export const library = {
  travel: 540,
  mobileTravel: 500,
  end: 5,
  doors: [0.12, 0.55],
  enter: [0.36, 0.94],
  wall: [0.78, 1.16],
  vision: 1.45,
  leaveWall: [1.77, 2.16],
  approach: [1.87, 2.79],
  open: [2.89, 3.27],
  domains: 3.66,
  close: [4.06, 4.43],
  withdraw: [4.43, 5],
  chapterSeconds: 0.78,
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
    { id: "mission", title: "Mission", y: 439 },
  ],
} as const;
export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
