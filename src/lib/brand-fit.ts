import type { InchValue } from "@/data/brands";
import type { Fit } from "@/lib/sizes";
import { formatLength, type Unit } from "@/lib/units";

export type VerdictTone = "fits" | "tight" | "roomy" | "unknown";

/** Finished tees are compared with the same 4 in ease used for flat measurements. */
export const GARMENT_EASE_INCHES = 4;

type DimensionKind = "inside" | "over" | "under" | "empty" | "unpublished";

export function chartPrefill(value: InchValue | null): number | null {
  if (value == null) return null;
  return typeof value === "number" ? value : (value.min + value.max) / 2;
}

export function formatChart(value: InchValue | null, unit: Unit): string {
  if (value == null) return "—";
  if (typeof value === "number") return formatLength(value, unit);
  return `${formatLength(value.min, unit)}–${formatLength(value.max, unit)}`;
}

export function formatBoth(value: InchValue): string {
  return `${formatChart(value, "in")} in (${formatChart(value, "cm")} cm)`;
}

type CheckBrand = {
  basis: "body" | "garment";
  fit: Fit;
  chest: InchValue | null;
  waist: InchValue | null;
};

export function checkFit(
  brand: CheckBrand,
  chestInches: number | null,
  waistInches: number | null,
  unit: Unit,
): { tone: VerdictTone; text: string } {
  const chest = describe("chest", brand.chest, chestInches, brand.basis, unit);
  const waist = describe("waist", brand.waist, waistInches, brand.basis, unit);
  const known = [chest, waist].filter((item) => item.kind === "inside" || item.kind === "over" || item.kind === "under");

  let tone: VerdictTone = "unknown";
  let lead = "";
  if (known.some((item) => item.kind === "over")) {
    tone = "tight";
    lead = "No.";
  } else if (known.length > 0 && known.every((item) => item.kind === "under")) {
    tone = "roomy";
    lead = "Roomy.";
  } else if (known.some((item) => item.kind === "inside")) {
    tone = "fits";
    lead = "Yes.";
  }

  const sentences = [chest, waist].flatMap((item) => (item.text ? [item.text] : []));
  if (known.length === 0 && brand.chest == null && brand.waist == null) {
    sentences.unshift("This chart does not publish a chest or waist, so it cannot confirm a fit.");
  } else if (known.length === 0 && (chest.kind === "empty" || waist.kind === "empty")) {
    sentences.unshift("Enter your measurements to check this chart.");
  }

  if (brand.fit === "asian-sizing") {
    sentences.push("This chart is smaller than a US XXXXL.");
  } else if (brand.fit === "runs-small") {
    sentences.push("This size runs small against a US XXXXL.");
  } else if (brand.fit === "runs-large") {
    sentences.push("This size runs large against a standard US XXXXL.");
  }

  return { tone, text: [lead, ...sentences].filter(Boolean).join(" ") };
}

function describe(
  label: "chest" | "waist",
  spec: InchValue | null,
  userInches: number | null,
  basis: "body" | "garment",
  unit: Unit,
): { kind: DimensionKind; text: string } {
  if (spec == null) {
    return { kind: "unpublished", text: `${capitalize(label)} is not published.` };
  }
  if (userInches == null) {
    return { kind: "empty", text: `Enter a ${label} to check it.` };
  }

  const chart = `${formatChart(spec, unit)} ${unit}`;
  const yours = `${formatLength(userInches, unit)} ${unit}`;

  if (typeof spec === "number" && basis === "garment") {
    const ease = spec - userInches;
    if (ease < -0.05) {
      return { kind: "over", text: `Your ${label} (${yours}) is larger than the finished ${chart}.` };
    }
    if (ease > GARMENT_EASE_INCHES) {
      return { kind: "under", text: `Your ${label} (${yours}) is under the finished ${chart}.` };
    }
    if (ease < 0.5) {
      return { kind: "inside", text: `Your ${label} fills the finished ${chart}.` };
    }
    return {
      kind: "inside",
      text: `Your ${label} has ${formatLength(ease, unit)} ${unit} of room inside the finished ${chart}.`,
    };
  }

  if (typeof spec === "number") {
    const delta = userInches - spec;
    if (delta > 1) {
      return { kind: "over", text: `Your ${label} (${yours}) is larger than ${chart}.` };
    }
    if (delta < -2) {
      return { kind: "under", text: `Your ${label} (${yours}) is under ${chart}.` };
    }
    if (Math.abs(delta) < 0.05) {
      return { kind: "inside", text: `Your ${label} matches the published ${chart}.` };
    }
    return { kind: "inside", text: `Your ${label} (${yours}) is close to the published ${chart}.` };
  }

  if (userInches > spec.max + 0.05) {
    return { kind: "over", text: `Your ${label} (${yours}) is larger than ${chart}.` };
  }
  if (userInches < spec.min - 0.05) {
    return { kind: "under", text: `Your ${label} (${yours}) is under ${chart}.` };
  }
  return { kind: "inside", text: `Your ${label} (${yours}) is inside ${chart}.` };
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
