// One native scroll route. All times are in route units, not seconds.
export const library = {
  travel: 520,
  mobileTravel: 450,
  end: 5,
  doors: [0.12, 0.55],
  enter: [0.36, 0.94],
  approach: [0.62, 1.68],
  open: [1.83, 2.2],
  vision: 2.45,
  turn: [2.77, 3.22],
  domains: 3.56,
  close: [3.95, 4.4],
  withdraw: [4.4, 5],
  chapterSeconds: 0.78,
  subdivisions: 80,
  pixelRatio: 1.65,
} as const;
export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
