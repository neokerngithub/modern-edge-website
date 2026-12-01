export function countAtProgress(target: number, progress: number): number {
  const clamped = Math.min(1, Math.max(0, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  return Math.round(target * eased);
}

export function formatCount(value: number, digits = 1): string {
  return String(value).padStart(digits, "0");
}