import type { Brand } from "@/data/brands";
import { formatBoth } from "@/lib/brand-fit";
import { siteName, siteUrl } from "@/lib/site";

function isCotton(shrinkage: string): boolean {
  return /cotton/i.test(shrinkage) && !/than cotton/i.test(shrinkage);
}

export function brandTitle(brand: Brand): string {
  return `${brand.name} XXXXL Size Chart (4XL): Exact Measurements in Inches & CM`;
}

export function brandDescription(brand: Brand): string {
  const lean =
    brand.fit === "runs-small" || brand.fit === "asian-sizing"
      ? "small"
      : brand.fit === "runs-large"
        ? "large"
        : "true to size";
  return `Check exact ${brand.name} XXXXL (4XL) chest, waist, and length measurements in inches and cm. See if ${brand.name} XXXXL clothing runs ${lean} before buying.`;
}

export function shrinkAlert(brand: Brand): string {
  if (brand.fit === "asian-sizing") {
    const chest = brand.chest
      ? ` Published chest is ${formatBoth(brand.chest)}.`
      : " No shared chest is published.";
    return `${brand.name} ${brand.sizeLabel} follows Asian sizing, which is smaller than a US XXXXL.${chest} ${brand.shrinkage}`;
  }
  if (brand.fit === "runs-small") {
    const chest = brand.chest ? ` Published chest is ${formatBoth(brand.chest)}.` : "";
    return `${brand.name} ${brand.sizeLabel} runs small against a US XXXXL.${chest} ${brand.shrinkage}`;
  }
  if (brand.fit === "runs-large") {
    const chest = brand.chest ? ` Published chest is ${formatBoth(brand.chest)}.` : "";
    return `${brand.name} ${brand.sizeLabel} runs large against a standard US XXXXL.${chest} ${brand.shrinkage}`;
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
  return brand.brandFaqs;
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
      name: `${siteName}: Will this ${brand.name} XXXXL fit me?`,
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
      description: brandDescription(brand),
    },
  };
}
