export type Fit = "true-to-size" | "runs-small" | "runs-large" | "asian-sizing";

export type SizeRow = {
  size: string;
  chest: number;
  waist: number;
  hip: number;
  inseam: number;
  fit: Fit;
};

/** Sample apparel chart. Every length is inches. */
export const sizeChart: SizeRow[] = [
  { size: "XS", chest: 32, waist: 25, hip: 34, inseam: 29, fit: "true-to-size" },
  { size: "S", chest: 34, waist: 27, hip: 36, inseam: 29.5, fit: "true-to-size" },
  { size: "M", chest: 36, waist: 29, hip: 38, inseam: 30, fit: "runs-small" },
  { size: "L", chest: 39, waist: 32, hip: 41, inseam: 30.5, fit: "asian-sizing" },
  { size: "XL", chest: 42, waist: 35, hip: 44, inseam: 31, fit: "runs-small" },
];

export function closestByChest(inches: number): SizeRow {
  return sizeChart.reduce((best, row) =>
    Math.abs(row.chest - inches) < Math.abs(best.chest - inches) ? row : best,
  );
}
