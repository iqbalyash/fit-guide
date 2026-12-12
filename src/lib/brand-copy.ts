import type { Brand, InchValue } from "@/data/brands";
import { formatBoth } from "@/lib/brand-fit";
import { siteName, siteUrl } from "@/lib/site";
import type { Fit } from "@/lib/sizes";

function isCotton(shrinkage: string): boolean {
  return /cotton/i.test(shrinkage) && !/than cotton/i.test(shrinkage);
}

const fitLabel: Record<Fit, string> = {
  "true-to-size": "True to Size",
  "runs-small": "Runs Small",
  "runs-large": "Runs Large",
  "asian-sizing": "Asian Sizing",
};

const measureLabels = [
  ["chest", "Chest"],
  ["waist", "Waist"],
  ["hip", "Hip"],
  ["length", "Length"],
  ["sleeve", "Sleeve"],
] as const;

export function brandTitle(brand: Brand): string {
  return `${brand.name} 4XL Size Chart`;
}

export function brandDescription(brand: Brand): string {
  const published = measureLabels.flatMap(([key, label]) => {
    const value = brand[key];
    return value == null ? [] : [`${label.toLowerCase()} ${formatBoth(value)}`];
  });
  const measures =
    published.length > 0
      ? published.join(", ")
      : "chest, waist, hip, length, and sleeve are not published";
  const kind = brand.basis === "garment" ? "Finished garment" : "Body";
  const note = brand.specialtyNote ? ` ${brand.specialtyNote}` : "";
  return `${brand.name} 4XL size chart for the ${brand.product}. ${brand.sizeLabel}. ${kind} ${measures}. ${fitLabel[brand.fit]}.${note}`;
}

export function measurementAnswer(label: string, value: InchValue | null, basis: Brand["basis"]): string {
  if (value == null) return `${label} is not published for this size.`;
  const kind = basis === "garment" ? "Finished garment" : "Body";
  return `${kind} ${label.toLowerCase()} is ${formatBoth(value)}.`;
}

export function shrinkAlert(brand: Brand): string {
  if (brand.fit === "asian-sizing") {
    const chest = brand.chest
      ? ` Published chest is ${formatBoth(brand.chest)}.`
      : " No shared chest is published.";
    return `${brand.name} ${brand.sizeLabel} follows Asian sizing, which is smaller than a US 4XL.${chest} ${brand.shrinkage}`;
  }
  if (brand.fit === "runs-small") {
    const chest = brand.chest ? ` Published chest is ${formatBoth(brand.chest)}.` : "";
    return `${brand.name} ${brand.sizeLabel} runs small against a US 4XL.${chest} ${brand.shrinkage}`;
  }
  if (brand.fit === "runs-large") {
    const chest = brand.chest ? ` Published chest is ${formatBoth(brand.chest)}.` : "";
    return `${brand.name} ${brand.sizeLabel} runs large against a standard US 4XL.${chest} ${brand.shrinkage}`;
  }
  if (/100%\s*cotton/i.test(brand.shrinkage) && brand.length) {
    const note = brand.shrinkage.replace(/^100%\s*cotton\.\s*/i, "");
    return `100% cotton length shrinks on a hot dry. Published length is ${formatBoth(brand.length)}. ${note}`;
  }
  if (isCotton(brand.shrinkage) && brand.length) {
    return `Cotton length shrinks on a hot dry. Published length is ${formatBoth(brand.length)}. ${brand.shrinkage}`;
  }
  if (isCotton(brand.shrinkage)) {
    return `Cotton can shrink in length, and this chart does not publish a length. ${brand.shrinkage}`;
  }
  return `${brand.shrinkage} This chart is not a 100% cotton length-shrink or Chinese-sizing case.`;
}

export type FaqEntry = { question: string; answer: string };

export function brandFaqs(brand: Brand): FaqEntry[] {
  return [
    {
      question: `What is the ${brand.name} 4XL chest in inches and centimeters?`,
      answer: measurementAnswer("Chest", brand.chest, brand.basis),
    },
    {
      question: `What is the ${brand.name} 4XL waist in inches and centimeters?`,
      answer: measurementAnswer("Waist", brand.waist, brand.basis),
    },
    {
      question: `Does the ${brand.name} 4XL run small or use Chinese sizing?`,
      answer: `${fitLabel[brand.fit]}. The published row is ${brand.sizeLabel} for the ${brand.product}. ${brand.fit === "asian-sizing" ? "Asian 4XL charts are smaller than a US 4XL." : brand.fit === "runs-small" ? "It runs small against a US 4XL." : brand.fit === "runs-large" ? "It runs large against a standard US 4XL." : "It tracks a standard US 4XL body or garment chart."}`,
    },
    {
      question: `Will the ${brand.name} 4XL shrink in length?`,
      answer: shrinkAlert(brand),
    },
  ];
}

export function brandJsonLd(brand: Brand): { faq: unknown; app: unknown } {
  const faqs = brandFaqs(brand);
  return {
    faq: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: entry.answer,
        },
      })),
    },
    app: {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${siteName}: Will this ${brand.name} 4XL fit me?`,
      url: `${siteUrl}/brands/${brand.id}`,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      provider: {
        "@type": "Organization",
        name: siteName,
        url: siteUrl,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: `Check a chest and waist against the published ${brand.name} 4XL chart. ${brandDescription(brand)}`,
    },
  };
}
