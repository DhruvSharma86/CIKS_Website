// Local book coordinates. The binding runs along Z through (0, 0, 0).
export const boardWidth = 0.54;
export const halfDepth = 0.06;
export const paperWidth = 0.516;
export const paperLength = 0.688;
export const readingDistance = 4.8;
export function readingHeight(aspect: number) {
  return Math.max(1.07, 1.2 / aspect);
}

// The book and its DOM index share a scale when the camera looks straight down.
export function readingScale(w: number, h: number) {
  return Math.min(960, h / readingHeight(w / h));
}
