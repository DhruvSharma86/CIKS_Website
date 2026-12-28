// Centralized V8 animation settings.
// Route times are scroll coordinates on the single entrance -> room -> book timeline.
// Ambient and interactive durations are in seconds.

export const camera = {
  // Sticky scroll travel in viewport heights (svh).
  travel: 310,
  mobileTravel: 220,
  scrub: 0.36,

  // Camera zoom factors relative to the full room (1.0 = full surrounding chamber).
  // Approaching closer to the boards uses > 1.0, then retreats smoothly back to 1.0.
  approach: 1.15,
  mobileApproach: 1.08,
  retreat: 1.0,
  bookFrameScale: 0.86, // Scale when framed inside the open book spread.

  // Continuous Hermite timeline scroll coordinates.
  establish: 0,
  approachStart: 0.2,
  openDoors: 0.35,
  crossThreshold: 0.65,
  arriveRoom: 0.85,
  readStart: 0.96, // Settled at comfortable reading distance.
  vision: 1.08, // #vision anchor target inside reading interval.
  retreatStart: 1.2, // Mandatory smooth retreat backwards from boards.
  retreatEnd: 1.42, // Full surrounding room revealed.
  frameBookStart: 1.42, // Reveal room inside open book spread with spine & edges.
  frameBookEnd: 1.56,
  closeBookStart: 1.58, // Close book naturally around spine.
  closeBookEnd: 1.8,
  coverHoldEnd: 1.94, // Briefly hold the closed CIKS cover.
  reopenBookStart: 1.94, // Reopen book to reveal Index preview.
  reopenBookEnd: 2.14,
  end: 2.2,

  rotation: 180, // Degrees for full book cover close/reopen.
};

export const book = {
  pageTurnSeconds: 0.52,
};

export const gallery = {
  // Horizontal scroll travel multiplier (1.0 = exact overflow distance in px).
  speed: 1,
  cardGap: 36, // px between framed portraits.
  cardWidth: 270, // px desktop portrait frame width.
  mobileCardWidth: 220,
};

export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
