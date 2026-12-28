// Centralized V9 animation settings.
// Route times are scroll coordinates on the unified entrance -> room -> Knowledge Book timeline.
// Ambient and interactive durations are in seconds.

export const camera = {
  // Sticky scroll travel in viewport heights (svh) for Entrance -> Vision -> Unified Knowledge Book.
  travel: 340,
  mobileTravel: 220,
  scrub: 0.36,

  // Camera zoom factors relative to the full room (1.0 = full surrounding chamber).
  approach: 1.15,
  mobileApproach: 1.08,
  retreat: 1.0,
  bookFrameScale: 0.86,

  // Continuous Hermite timeline scroll coordinates.
  establish: 0,
  approachStart: 0.2,
  openDoors: 0.35,
  crossThreshold: 0.65,
  arriveRoom: 0.85,
  readStart: 0.96,
  vision: 1.08, // #vision anchor target inside stationary reading hold.
  retreatStart: 1.2, // Mandatory smooth retreat backwards from boards.
  retreatEnd: 1.42, // Full surrounding room revealed.
  frameBookStart: 1.42, // Transform retreated room into open illustrated manuscript.
  frameBookEnd: 1.56,
  closeBookStart: 1.58, // Close manuscript naturally around central spine.
  closeBookEnd: 1.8,
  coverHoldEnd: 1.94, // Briefly hold the closed CIKS cover.
  reopenBookStart: 1.94, // Reopen THE SAME physical book directly to the REAL interactive Index!
  reopenBookEnd: 2.16,
  readIndexHold: 2.34, // Hold on real interactive Index while user reads or scrolls onward.
  end: 2.34,

  rotation: 180,
};

export const book = {
  pageTurnSeconds: 0.52,
};

export const gallery = {
  speed: 1,
  cardGap: 36,
  cardWidth: 270,
  mobileCardWidth: 220,
};

export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
