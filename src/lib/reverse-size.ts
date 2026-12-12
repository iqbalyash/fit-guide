export type Gender = "men" | "women";
export type MeasureMode = "body" | "flat";
export type FitName = "tight" | "regular" | "relaxed";

type Band = {
  us: string;
  uk: string;
  eu: string;
  chestMin: number;
  chestMax: number;
  waistMin: number;
  waistMax: number;
};

type AsianSize = {
  label: string;
  chest: number;
  waist: number;
};

export type SizeMatch = {
  us: string;
  uk: string;
  eu: string;
  asian: string;
  ease: number;
  fit: FitName;
  outsideAsian4xl: boolean;
};

/** Body inches. Flat chest becomes circumference, then loses 4 in of ease. */
export const FLAT_CHEST_EASE_INCHES = 4;

/**
 * Western bands follow the usual US / UK / EU offsets.
 * Asian labels are Chinese GB/T-style sizes. 4XL tops out at the last row.
 */
const womenBands: Band[] = [
  { us: "0", uk: "4", eu: "30", chestMin: 28.5, chestMax: 30, waistMin: 22, waistMax: 23.5 },
  { us: "2", uk: "6", eu: "32", chestMin: 30, chestMax: 31.5, waistMin: 23.5, waistMax: 25 },
  { us: "4", uk: "8", eu: "34", chestMin: 31.5, chestMax: 33, waistMin: 25, waistMax: 26.5 },
  { us: "6", uk: "10", eu: "36", chestMin: 33, chestMax: 34.5, waistMin: 26.5, waistMax: 28 },
  { us: "8", uk: "12", eu: "38", chestMin: 34.5, chestMax: 36, waistMin: 28, waistMax: 29.5 },
  { us: "10", uk: "14", eu: "40", chestMin: 36, chestMax: 37.5, waistMin: 29.5, waistMax: 31 },
  { us: "12", uk: "16", eu: "42", chestMin: 37.5, chestMax: 39, waistMin: 31, waistMax: 32.5 },
  { us: "14", uk: "18", eu: "44", chestMin: 39, chestMax: 41, waistMin: 32.5, waistMax: 34.5 },
  { us: "16", uk: "20", eu: "46", chestMin: 41, chestMax: 43, waistMin: 34.5, waistMax: 36.5 },
  { us: "18", uk: "22", eu: "48", chestMin: 43, chestMax: 45, waistMin: 36.5, waistMax: 38.5 },
  { us: "20", uk: "24", eu: "50", chestMin: 45, chestMax: 47, waistMin: 38.5, waistMax: 40.5 },
  { us: "22", uk: "26", eu: "52", chestMin: 47, chestMax: 49, waistMin: 40.5, waistMax: 42.5 },
  { us: "24", uk: "28", eu: "54", chestMin: 49, chestMax: 51, waistMin: 42.5, waistMax: 44.5 },
  { us: "26", uk: "30", eu: "56", chestMin: 51, chestMax: 53, waistMin: 44.5, waistMax: 46.5 },
  { us: "28", uk: "32", eu: "58", chestMin: 53, chestMax: 55.5, waistMin: 46.5, waistMax: 49 },
];

const menBands: Band[] = [
  { us: "32", uk: "32", eu: "42", chestMin: 31, chestMax: 33, waistMin: 26, waistMax: 28 },
  { us: "34", uk: "34", eu: "44", chestMin: 33, chestMax: 35, waistMin: 28, waistMax: 30 },
  { us: "36", uk: "36", eu: "46", chestMin: 35, chestMax: 37, waistMin: 30, waistMax: 32 },
  { us: "38", uk: "38", eu: "48", chestMin: 37, chestMax: 39, waistMin: 32, waistMax: 34 },
  { us: "40", uk: "40", eu: "50", chestMin: 39, chestMax: 41, waistMin: 34, waistMax: 36 },
  { us: "42", uk: "42", eu: "52", chestMin: 41, chestMax: 43, waistMin: 36, waistMax: 38 },
  { us: "44", uk: "44", eu: "54", chestMin: 43, chestMax: 45, waistMin: 38, waistMax: 40 },
  { us: "46", uk: "46", eu: "56", chestMin: 45, chestMax: 47, waistMin: 40, waistMax: 43 },
  { us: "48", uk: "48", eu: "58", chestMin: 47, chestMax: 49, waistMin: 43, waistMax: 46 },
  { us: "50", uk: "50", eu: "60", chestMin: 49, chestMax: 51, waistMin: 46, waistMax: 48.5 },
  { us: "52", uk: "52", eu: "62", chestMin: 51, chestMax: 53, waistMin: 48.5, waistMax: 51 },
  { us: "54", uk: "54", eu: "64", chestMin: 53, chestMax: 56, waistMin: 51, waistMax: 54 },
];

const womenAsian: AsianSize[] = [
  { label: "150/76A", chest: 30, waist: 23.5 },
  { label: "155/80A", chest: 31.5, waist: 25 },
  { label: "160/84A", chest: 33, waist: 26.5 },
  { label: "165/88A", chest: 34, waist: 28 },
  { label: "170/92A", chest: 35.5, waist: 29.5 },
  { label: "175/96A", chest: 37, waist: 30.5 },
  { label: "180/100A", chest: 38.5, waist: 32 },
  { label: "180/104A", chest: 40.5, waist: 33.5 },
  { label: "180/108A", chest: 42.5, waist: 35.5 },
  { label: "185/116A", chest: 45.5, waist: 38 },
];

const menAsian: AsianSize[] = [
  { label: "165/80A", chest: 29.75, waist: 25 },
  { label: "170/84A", chest: 32.25, waist: 27.5 },
  { label: "175/88A", chest: 35, waist: 30.5 },
  { label: "175/92A", chest: 37, waist: 33.5 },
  { label: "180/96A", chest: 40.25, waist: 37 },
  { label: "180/100A", chest: 43.75, waist: 41.25 },
  { label: "185/108A", chest: 47.25, waist: 44.75 },
  { label: "190/116A", chest: 50.5, waist: 48 },
];

/** Upper edge of a standard Asian 4XL chart, in body inches. */
const asian4xlMax = {
  women: { chest: 45.5, waist: 38 },
  men: { chest: 52, waist: 49.5 },
} as const;

export function toBodyInches(
  value: number | null,
  mode: MeasureMode,
  part: "chest" | "waist",
): number | null {
  if (value == null) return null;
  if (mode === "body") return value;
  const body = part === "chest" ? value * 2 - FLAT_CHEST_EASE_INCHES : value * 2;
  return body > 0 ? body : null;
}

export function placeholderInches(
  gender: Gender,
  mode: MeasureMode,
  part: "chest" | "waist",
): number {
  const body = gender === "men" ? { chest: 40, waist: 34 } : { chest: 35, waist: 28 };
  if (mode === "body") return body[part];
  return part === "chest" ? (body.chest + FLAT_CHEST_EASE_INCHES) / 2 : body.waist / 2;
}

function distance(value: number | null, target: number): number {
  return value == null ? 0 : Math.abs(value - target);
}

function nearest<T>(
  items: readonly T[],
  chest: number | null,
  waist: number | null,
  point: (item: T) => { chest: number; waist: number },
): T {
  let best = items[0];
  let bestScore = Number.POSITIVE_INFINITY;
  for (const item of items) {
    const target = point(item);
    const score = distance(chest, target.chest) + distance(waist, target.waist) * 0.55;
    if (score <= bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best;
}

function bandPoint(band: Band): { chest: number; waist: number } {
  return {
    chest: (band.chestMin + band.chestMax) / 2,
    waist: (band.waistMin + band.waistMax) / 2,
  };
}

function easeInBand(value: number, min: number, max: number): number {
  const span = max - min;
  if (span <= 0) return 0.5;
  const filled = (value - min) / span;
  return Math.min(1, Math.max(0, 1 - filled));
}

export function fitName(ease: number): FitName {
  if (ease < 1 / 3) return "tight";
  if (ease < 2 / 3) return "regular";
  return "relaxed";
}

export function exceedsAsian4xl(
  gender: Gender,
  chest: number | null,
  waist: number | null,
): boolean {
  const max = asian4xlMax[gender];
  return (chest != null && chest > max.chest) || (waist != null && waist > max.waist);
}

export function findSize(
  gender: Gender,
  chest: number | null,
  waist: number | null,
): SizeMatch | null {
  if (chest == null && waist == null) return null;

  const bands = gender === "men" ? menBands : womenBands;
  const asian = gender === "men" ? menAsian : womenAsian;
  const western = nearest(bands, chest, waist, bandPoint);
  const chinese = nearest(asian, chest, waist, (size) => size);

  const chestEase = chest == null ? null : easeInBand(chest, western.chestMin, western.chestMax);
  const waistEase = waist == null ? null : easeInBand(waist, western.waistMin, western.waistMax);
  const ease =
    chestEase == null
      ? (waistEase ?? 0.5)
      : waistEase == null
        ? chestEase
        : Math.min(chestEase, waistEase);

  return {
    us: western.us,
    uk: western.uk,
    eu: western.eu,
    asian: chinese.label,
    ease,
    fit: fitName(ease),
    outsideAsian4xl: exceedsAsian4xl(gender, chest, waist),
  };
}
