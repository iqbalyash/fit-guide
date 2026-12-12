export type RegionalMeasure = {
  label: string;
  min: number;
  max: number;
};

export type RegionalRow = {
  id: string;
  region: string;
  size: string;
  asian?: boolean;
  measures: RegionalMeasure[];
};

/** Body measurements, stored in inches. */
export const mens4xl: RegionalRow[] = [
  {
    id: "men-us",
    region: "US / Canada",
    size: "4XL / 4XLT",
    measures: [
      { label: "Chest", min: 56, max: 58 },
      { label: "Waist", min: 50, max: 52 },
      { label: "Neck", min: 19.5, max: 20 },
    ],
  },
  {
    id: "men-uk",
    region: "UK",
    size: "4XL",
    measures: [
      { label: "Chest", min: 54, max: 56 },
      { label: "Waist", min: 48, max: 50 },
      { label: "Neck", min: 19, max: 19.5 },
    ],
  },
  {
    id: "men-eu",
    region: "European EU",
    size: "66–68",
    measures: [
      { label: "Chest", min: 54, max: 56 },
      { label: "Waist", min: 48, max: 50 },
      { label: "Neck", min: 19.3, max: 19.7 },
    ],
  },
  {
    id: "men-asia",
    region: "Asian / Chinese",
    size: "4XL CN",
    asian: true,
    measures: [
      { label: "Chest", min: 44, max: 46 },
      { label: "Waist", min: 38, max: 40 },
      { label: "Neck", min: 17, max: 17.5 },
    ],
  },
];

export const womens4xl: RegionalRow[] = [
  {
    id: "women-us",
    region: "US Plus Size",
    size: "4X / 26W–28W",
    measures: [
      { label: "Bust", min: 52, max: 55 },
      { label: "Waist", min: 45, max: 48 },
      { label: "Hips", min: 54, max: 57 },
    ],
  },
  {
    id: "women-uk",
    region: "UK Plus Size",
    size: "UK 28–30",
    measures: [
      { label: "Bust", min: 52, max: 54 },
      { label: "Waist", min: 44, max: 47 },
      { label: "Hips", min: 54, max: 56 },
    ],
  },
  {
    id: "women-eu",
    region: "European EU",
    size: "EU 56–58",
    measures: [
      { label: "Bust", min: 51, max: 54 },
      { label: "Waist", min: 44, max: 47 },
      { label: "Hips", min: 53, max: 56 },
    ],
  },
  {
    id: "women-asia",
    region: "Asian / Chinese",
    size: "4XL CN",
    asian: true,
    measures: [
      { label: "Bust", min: 42, max: 44 },
      { label: "Waist", min: 35, max: 37 },
      { label: "Hips", min: 44, max: 46 },
    ],
  },
];
