// Centralized V10 animation settings.
// Route times are scroll coordinates on the continuous Entrance -> Vision -> Clean Ivory Knowledge Book timeline.
// Ambient and interactive durations are in seconds.

export const camera = {
  // Sticky scroll travel in viewport heights (svh).
  travel: 360,
  mobileTravel: 220,
  scrub: 0.34,

  // Camera zoom factors relative to the full room (1.0 = full surrounding chamber).
  approach: 1.15,
  mobileApproach: 1.08,
  retreat: 1.0,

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
  fadeToIvoryStart: 1.42, // Smoothly leave heritage chamber for clean warm ivory book stage.
  fadeToIvoryEnd: 1.56,
  closedHoldEnd: 1.68, // Closed CIKS Knowledge Book held centered on clean ivory.
  openBookStart: 1.68, // Spine-hinged cover rotates 0deg -> -180deg revealing real Index.
  openBookEnd: 2.02,
  readIndexHold: 2.24, // Interactive reading hold on the real 11-domain Index.
  closeExitStart: 2.24, // Smoothly close book again before transitioning to Chessboard.
  closeExitEnd: 2.48,
  end: 2.52,
};

export const book = {
  pageTurnSeconds: 0.52,
};

export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
