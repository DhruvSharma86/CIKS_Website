// Capability hints only. Screen width alone never opts a visitor out of motion.
const device = navigator as Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};
export const lightweight = Boolean(
  device.connection?.saveData ||
  (device.deviceMemory ?? 8) <= 2 ||
  (device.hardwareConcurrency ?? 8) <= 4,
);
document.documentElement.dataset.quality = lightweight ? "light" : "full";
