// Local book coordinates. The binding runs along Z through (0, 0, 0).
export const boardWidth = 0.54;
export const halfDepth = 0.06;
export const paperWidth = 0.516;
export const paperLength = 0.688;
export const readingDistance = 4.8;
export function readingHeight(aspect: number) {
  return Math.max(0.915, 1.18 / aspect);
}
