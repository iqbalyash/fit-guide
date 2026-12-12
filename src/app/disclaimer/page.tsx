import type { Metadata } from "next";
import { FLAT_CHEST_EASE_INCHES } from "@/lib/reverse-size";
import { ogSiteName, siteUrl } from "@/lib/site";

const title = "Sizing & Affiliate Disclaimer | XXXXL Sizes (4XL)";
const description =
  "Read the sizing accuracy, trademark, and affiliate disclosure disclaimer for XXXXL Sizes (4xlsizes.com).";
const canonical = `${siteUrl}/disclaimer`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    url: canonical,
    siteName: ogSiteName,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const sections = [
  {
    title: "Sizing Variations & Manufacturing Tolerances",
    paragraphs: [
      "An XXXXL label is not one body. US workwear, athletic cuts, plus-size scales, and marketplace listings can share that label, often printed 4XL, and still differ by several inches.",
      "Even inside one brand, a finished garment can vary from the published chart. Dye lots, fabric, and the factory sewing the piece all move the measurement. Treat every chart here as a published reference, then check the size table on the product page before you buy.",
    ],
  },
  {
    title: "Estimator & Ease Allowance Calculations",
    paragraphs: [
      `The fit finder turns a flat chest into an estimated body chest by doubling the pit-to-pit width and subtracting ${FLAT_CHEST_EASE_INCHES} inches of ease. A flat waist is doubled, and no ease is removed.`,
      `On a finished garment chart, a body up to ${FLAT_CHEST_EASE_INCHES} inches under the published chest is treated as a fit. A body larger than that finished chest is treated as too tight. These are comparison rules for this site, not a tailor fitting and not a promise that a particular shirt will feel the same.`,
    ],
  },
  {
    title: "No Affiliation with Listed Brands",
    paragraphs: [
      "Brand names, logos, and size labels belong to their owners. XXXXL Sizes uses them only to identify whose published chart a row came from.",
      "Listing a brand does not mean that brand sponsors, endorses, or reviews this site. Charts are transcribed from public size guides and can be updated when a brand publishes a new table.",
    ],
  },
  {
    title: "Outbound Shopping & Affiliate Disclosure",
    paragraphs: [
      "Shop and search links leave XXXXL Sizes and open a pre-filtered XXXXL result, or the closest published tag such as 4XL, on a retailer or marketplace. The product you land on is sold by that store, not by this site.",
      "Some of those outbound links may be affiliate links. If you buy through one, XXXXL Sizes may earn a commission. That commission does not change the measurements on the chart, the fit verdict, or the price you pay.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "The charts, notes, and fit finder are information tools. They are not a warranty of fit, fabric, color, or availability. You are responsible for the order you place, including items a store marks non-returnable.",
      "To the fullest extent allowed by law, XXXXL Sizes is not liable for a purchase, a return cost, or a size that does not match what you expected after you relied on this site.",
    ],
  },
] as const;

export default function DisclaimerPage() {
  return (
    <article className="mx-auto grid w-full max-w-3xl gap-10 px-4 py-12">
      <header className="grid gap-3">
        <p className="w-fit rounded-full border border-slate-700/80 bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted">
          Last Updated: December 2026
        </p>
        <h1 className="text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">
          Sizing & Affiliate Disclaimer
        </h1>
      </header>

      <aside className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
        Apparel manufacturing tolerances typically vary by 0.5 to 1 inch. Verify the retailer product chart before
        you order a non-returnable item.
      </aside>

      <ol className="grid gap-8">
        {sections.map((section, index) => (
          <li key={section.title} className="grid gap-3">
            <h2 className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
              <span className="mr-2 font-mono text-[11px] font-medium tracking-wide text-accent">0{index + 1}</span>
              {section.title}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-6 text-muted">
                {paragraph}
              </p>
            ))}
          </li>
        ))}
      </ol>

      <p className="text-sm leading-6 text-muted">
        Questions about a chart or this disclaimer:{" "}
        <a
          href="mailto:hello@4xlsizes.com"
          className="font-semibold text-accent underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          hello@4xlsizes.com
        </a>
      </p>
    </article>
  );
}
