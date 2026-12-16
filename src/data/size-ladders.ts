import type { InchValue, SizeTier } from "@/data/brands";

const band = (min: number, max: number): InchValue => ({ min, max });

function ladder(
  highlight: string,
  rows: Array<
    [
      string,
      InchValue | null,
      InchValue | null,
      InchValue | null,
      InchValue | null,
      (InchValue | null)?,
      (InchValue | null)?,
    ]
  >,
): SizeTier[] {
  return rows.map(([label, chest, waist, hip, length, sleeve, shoulder]) => ({
    label,
    chestOrBustInches: chest,
    waistInches: waist,
    hipInches: hip,
    lengthInches: length,
    ...(sleeve !== undefined ? { sleeveLengthInches: sleeve } : {}),
    ...(shoulder !== undefined ? { shoulderWidthInches: shoulder } : {}),
    highlight: label === highlight,
  }));
}

/** Finished chest is flat width doubled. Length is the garment body length. */
const blankTee = ladder("4XL", [
  ["2XL", 52, null, null, 32],
  ["3XL", 56, null, null, 33],
  ["4XL", 60, null, null, 34],
  ["5XL", 64, null, null, 35],
]);

export const sizeLadders: Record<string, SizeTier[]> = {
  gildan: ladder("4XL", [
    ["2XL", 52, null, null, 32, 21.5, null],
    ["3XL", 56, null, null, 33, 22.375, null],
    ["4XL", 60, null, null, 34, 23.625, null],
    ["5XL", 64, null, null, 35, 25, null],
  ]),
  "bella-canvas": blankTee,
  carhartt: ladder("4XL", [
    ["2XL", 58, 46.5, null, 32.25],
    ["3XL", 62, 50.5, null, 33.25],
    ["4XL", 66, 54.5, null, 34.25],
    ["5XL", null, 58.5, null, null],
  ]),
  nike: ladder("4XL", [
    ["2XL", band(48.5, 53.5), band(43, 47.5), band(47, 50.5), null],
    ["3XL", band(53.5, 58), band(47.5, 52.5), band(50.5, 53.5), null],
    ["4XL", band(58, 63), band(52.5, 57), band(53.5, 58.5), null],
    ["5XL", null, null, null, null],
  ]),
  adidas: ladder("4XL Tall", [
    ["2XL", band(47, 51), band(42.5, 47), band(46, 49), null],
    ["3XL", band(51.5, 56), band(47.5, 52), band(49.5, 53), null],
    ["4XL Tall", band(56.5, 61), band(52.5, 57), band(53.5, 57), null],
    ["5XL", null, null, null, null],
  ]),
  champion: ladder("4XL", [
    ["2XL", band(49, 53), band(44, 48), band(48, 52), null],
    ["3XL", band(53, 57), band(48, 53), band(52, 55), null],
    ["4XL", band(57, 61), band(53, 57), band(55, 59), null],
    ["5XL", null, null, null, null],
  ]),
  hanes: ladder("4XL", [
    ["2XL", band(50, 52), band(45, 48), band(47, 49), null],
    ["3XL", band(54, 56), band(50, 53), band(51, 53), null],
    ["4XL", band(58, 60), band(55, 58), band(55, 57), null],
    ["5XL", band(62, 64), band(60, 63), band(59, 61), null],
  ]),
  "fruit-of-the-loom": ladder("4XL", [
    ["2XL", band(50, 52), band(44, 46), null, null],
    ["3XL", band(54, 56), band(48, 50), null, null],
    ["4XL", band(58, 60), band(52, 54), null, null],
    ["5XL", null, null, null, null],
  ]),
  "amazon-essentials": ladder("4X Big", [
    ["2X", band(50, 52), band(46, 48), null, null],
    ["3X", band(54, 56), band(50, 52), null, null],
    ["4X Big", band(58, 60), band(54, 56), null, null],
    ["5X", band(62, 64), band(58, 60), null, null],
  ]),
  asos: ladder("XXXL", [
    ["XL", null, null, null, null],
    ["XXL", band(44, 46), null, null, null],
    ["XXXL", band(46, 48), null, null, null],
    ["4XL", null, null, null, null],
  ]),
  shein: ladder("4XL", [
    ["2XL", band(44.5, 46.9), band(36.6, 39), band(48.4, 50.8), null],
    ["3XL", band(46.9, 48.8), band(39, 41.3), band(50.8, 53.1), null],
    ["4XL", band(49.2, 51.6), band(41.3, 43.7), band(53.1, 55.5), null],
    ["5XL", band(51.6, 53.9), band(43.7, 46), band(55.5, 57.9), null],
  ]),
  temu: ladder("4XL", [
    ["2XL", null, null, null, null],
    ["3XL", null, null, null, null],
    ["4XL", band(44, 46), band(38, 40), null, null],
    ["5XL", null, null, null, null],
  ]),
  aliexpress: ladder("4XL", [
    ["2XL", null, null, null, null],
    ["3XL", null, null, null, null],
    ["4XL", band(44, 46), band(38, 40), null, null],
    ["5XL", null, null, null, null],
  ]),
  "fashion-nova": ladder("XXXL", [
    ["XL", band(46, 48), band(38, 40), band(44, 47), null],
    ["XXL", band(50, 52), band(42, 44), band(47, 49), null],
    ["XXXL", band(54, 56), band(46, 48), band(49, 51), null],
    ["4XL", null, null, null, null],
  ]),
  boohooman: ladder("4XL", [
    ["2XL", 45, 38, 43, null],
    ["3XL", 47, 40, 45, null],
    ["4XL", 52, 42, 47, null],
    ["5XL", 55, 44, 49, null],
  ]),
  dickies: ladder("4XL", [
    ["2XL", band(50, 53), null, null, null],
    ["3XL", band(54, 57), null, null, null],
    ["4XL", band(58, 60), null, null, null],
    ["5XL", band(61, 63), null, null, null],
  ]),
  dxl: ladder("4XL / 4XLT", [
    ["2XL", band(50, 52), band(46, 48), null, null],
    ["3XL", band(54, 56), band(50, 52), null, null],
    ["4XL / 4XLT", band(58, 60), band(54, 56), null, null],
    ["5XL", band(62, 64), band(58, 60), null, null],
  ]),
  kingsize: ladder("4XL / 4XLT", [
    ["2XL", band(50, 52), band(44, 46), null, null],
    ["3XL", band(54, 56), band(48, 50), null, null],
    ["4XL / 4XLT", band(58, 60), band(52, 54), null, null],
    ["5XL", band(62, 64), band(56, 58), null, null],
  ]),
  "polo-ralph-lauren": ladder("4XB / 4XT", [
    ["2XB", band(50, 52), band(46, 48), null, null],
    ["3XB", band(54, 56), band(50, 52), null, null],
    ["4XB / 4XT", band(58, 60), band(54, 56), null, null],
    ["5XB", band(62, 64), band(58, 60), null, null],
  ]),
  "lane-bryant": ladder("4X", [
    ["2X", band(46, 48), band(40, 42), band(48.5, 50.5), null],
    ["3X", band(50, 52), band(44, 46), band(52.5, 54.5), null],
    ["4X", band(54, 56), band(48, 50), band(56.5, 58.5), null],
    ["5X", band(58, 60), band(52, 54), band(60.5, 62.5), null],
  ]),
  torrid: ladder("Size 4", [
    ["Size 2", band(46, 50), band(40, 44), band(50, 54), null],
    ["Size 3", band(50, 54), band(44, 48), band(54, 58), null],
    ["Size 4", band(56, 58), band(50, 52), band(60, 64), null],
    ["Size 5", band(60, 64), band(54, 58), band(66, 70), null],
  ]),
  "woman-within": ladder("4X", [
    ["2X", band(53, 55), band(47, 49), band(55, 57), null],
    ["3X", band(57, 59), band(51, 53), band(59, 61), null],
    ["4X", band(61, 63), band(55, 57), band(63, 65), null],
    ["5X", band(65, 67), band(59, 61), band(67, 69), null],
  ]),
  eloquii: ladder("4X", [
    ["2X", band(47, 51), band(41, 45), band(50, 54), null],
    ["3X", band(51, 55), band(45, 49), band(54, 58), null],
    ["4X", band(56, 61), band(50, 55), band(59, 64), null],
    ["5X", band(62, 69), band(56, 63), band(65, 73), null],
  ]),
  "comfort-colors": ladder("4XL", [
    ["2XL", 52, null, null, 31.63],
    ["3XL", 55.5, null, null, 32.5],
    ["4XL", 59.5, null, null, 33.5],
    ["5XL", null, null, null, null],
  ]),
  "next-level": ladder("4XL", [
    ["2XL", 52, null, null, 32],
    ["3XL", 56, null, null, 33],
    ["4XL", 60, null, null, 34],
    ["5XL", 64, null, null, 35],
  ]),
  "port-and-company": ladder("4XL / 4XLT", [
    ["2XL", 52, null, null, 32],
    ["3XL", 56, null, null, 33],
    ["4XL / 4XLT", 60, null, null, 34],
    ["5XL", 62, null, null, 34.5],
  ]),
  jerzees: ladder("4XL", [
    ["2XL", 52, null, null, 32],
    ["3XL", 56, null, null, 33],
    ["4XL", 60, null, null, 34],
    ["5XL", 64, null, null, 35],
  ]),
  columbia: ladder("4X / 4XLT", [
    ["2X", band(50, 52), band(43, 45), band(47.5, 49), null],
    ["3X", band(54, 56), band(47, 49), band(50.5, 52), null],
    ["4X / 4XLT", band(58, 60), band(51, 53), band(53.5, 56), null],
    ["5X", band(62, 64), band(55, 57), band(56.5, 58), null],
  ]),
  "under-armour": ladder("4XL", [
    ["2XL", band(48, 52), band(41, 45.5), null, null],
    ["3XL", band(52, 56), band(45.5, 50), null, null],
    ["4XL", band(56, 60), band(50, 54.5), null, null],
    ["5XL", band(60, 64), band(54.5, 59), null, null],
  ]),
  "the-north-face": ladder("4XL", [
    ["2XL", band(50, 52), band(45, 48), band(50.5, 52.5), null],
    ["3XL", band(54, 56), band(49, 52), band(54.5, 56.5), null],
    ["4XL", band(58, 60), band(53, 56), band(58.5, 60.5), null],
    ["5XL", band(62, 64), band(57, 60), band(62.5, 64.5), null],
  ]),
  levis: ladder("4XL / 4XLT", [
    ["2XL", band(47, 49), band(41, 43), band(47, 49), null],
    ["3XL", band(50, 52), band(44, 46), band(50, 52), null],
    ["4XL / 4XLT", band(54, 56), band(48, 50), band(54, 56), null],
    ["5XL", band(58, 60), band(52, 54), band(58, 60), null],
  ]),
  wrangler: ladder("4XL / 4XLT", [
    ["2XL", band(53, 55), band(46, 49), null, null],
    ["3XL", band(57, 59), band(50, 52), null, null],
    ["4XL / 4XLT", band(61, 63), band(53, 55), null, null],
    ["5XL", band(64, 66), band(56, 58), null, null],
  ]),
  "old-navy": ladder("XXXXL / 4X", [
    ["2X", band(51, 53), null, null, null],
    ["3X", band(55, 57), null, null, null],
    ["XXXXL / 4X", band(58, 60), null, null, null],
    ["5X", null, null, null, null],
  ]),
  target: ladder("4XL / 4X", [
    ["2XL", band(50, 52), band(45, 48), band(47, 49), null],
    ["3XL", band(54, 56), band(50, 53), band(50, 52), null],
    ["4XL / 4X", band(58, 60), band(55, 58), band(54, 56), null],
    ["5XL", band(62, 64), band(60, 63), band(58, 60), null],
  ]),
  "marks-and-spencer": ladder("4XL", [
    ["2XL", band(47, 49), null, null, null],
    ["3XL", band(50, 52), null, null, null],
    ["4XL", band(52, 54), null, null, null],
    ["5XL", band(56, 58), null, null, null],
  ]),
  hm: ladder("4XL", [
    ["2XL", band(46.5, 49.6), band(42.3, 45.9), null, null],
    ["3XL", band(49.6, 52.8), band(45.9, 49.4), null, null],
    ["4XL", band(54, 56), band(48, 50), null, null],
    ["5XL", null, null, null, null],
  ]),
  "plussize-pk": ladder("4X", [
    ["2X", null, null, null, null],
    ["3X", null, null, null, null],
    ["4X", band(61, 63), band(55, 57), band(63, 65), null],
    ["5X", null, null, null, null],
  ]),
  "south-asian-4xl": ladder("4XL / Tag 48/50", [
    ["Tag 42/44", null, null, null, null],
    ["Tag 46", null, null, null, null],
    ["4XL / Tag 48/50", band(50, 54.5), null, null, null],
    ["Tag 52", null, null, null, null],
  ]),
};
