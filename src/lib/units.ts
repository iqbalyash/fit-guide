export type Unit = "in" | "cm";

export const CM_PER_INCH = 2.54;

/** Lengths are stored in inches and converted at render time. */
export function inchesToUnit(inches: number, unit: Unit): number {
  return unit === "cm" ? inches * CM_PER_INCH : inches;
}

export function unitToInches(value: number, unit: Unit): number {
  return unit === "cm" ? value / CM_PER_INCH : value;
}

export function formatLength(inches: number, unit: Unit): string {
  return inchesToUnit(inches, unit).toFixed(1);
}

export function parseLength(text: string): number | null {
  const trimmed = text.trim();
  if (trimmed === "" || trimmed === "." || !/^\d*\.?\d*$/.test(trimmed)) {
    return null;
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value < 0) return null;
  return value;
}
