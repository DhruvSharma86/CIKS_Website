// Centralized V12 animation settings.
// Route times are scroll coordinates on the continuous:
// Heritage Entrance -> Library -> Table Approach -> CIKS Book -> Vision/Mission -> Curved Turn -> 11-Domain Index -> Close.

export const library = {
  /** Sticky scroll travel in viewport heights (svh) for the continuous Library + Book journey. */
  travel: 430,
  mobileTravel: 260,
  scrub: 0.32,

  /** Physical reading-table book coordinates inside src/art/study.webp (1672x941). */
  tableAnchor: { x: 40, y: 71 },
  /** Library camera scale entering the room vs approaching the reading table. */
  enterScale: 1.0,
  tableZoomScale: 1.72,
  mobileTableZoomScale: 1.32,

  /** Scroll timeline coordinates (continuous 0 -> end). */
  establish: 0,
  approachDoors: 0.16,
  openDoorsStart: 0.24,
  openDoorsEnd: 0.56,
  enterLibraryEnd: 0.86, // Doors cleared, full Library room visible.
  approachTableEnd: 1.24, // Camera arrives overhead/angled at the reading table.
  coverHoldEnd: 1.42, // Closed burgundy CIKS hardcover settles cleanly in center.
  openCoverStart: 1.42, // Rigid hardcover swings 0 -> -180deg revealing Vision & Mission.
  openCoverEnd: 1.76,
  visionHoldStart: 1.76,
  visionAnchor: 1.9, // #vision nav anchor lands right inside Vision & Mission reading hold.
  visionHoldEnd: 2.12,
  turnToIndexStart: 2.12, // Flexible 8-segment curved paper sheet turns Vision/Mission -> Index.
  turnToIndexEnd: 2.52,
  indexHoldStart: 2.52,
  domainsAnchor: 2.66, // #domains nav anchor lands right inside interactive 11-domain Index hold.
  indexHoldEnd: 3.0,
  closeBookStart: 3.0, // Rigid cover closes cleanly back over the book (-180deg -> 0deg).
  closeBookEnd: 3.34,
  exitLibraryEnd: 3.56, // Camera pulls back subtly from closed book on table before Chessboard.
  end: 3.56,
};

// Keep legacy exports alias-compatible for any reference.
export const book = {
  pageTurnSeconds: 0.62,
  curlSegments: 8,
};

export const environment = {
  leaves: 4,
  mobileLeaves: 2,
  fallSeconds: 3.9,
  birdSeconds: 4,
};
