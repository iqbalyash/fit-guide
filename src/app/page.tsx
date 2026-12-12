import type { Metadata } from "next";
import Link from "next/link";
import { BrandComparisonTable } from "@/components/BrandComparisonTable";
import { JsonLd } from "@/components/JsonLd";
import { RegionalSizeCharts } from "@/components/RegionalSizeCharts";
import { ReverseSizeFinder } from "@/components/ReverseSizeFinder";
import { SizeFaq } from "@/components/SizeFaq";
import { brands } from "@/data/brands";
import { homepageFaqs } from "@/lib/homepage-faq";
import { siteName, siteUrl } from "@/lib/site";

const title = `XXXXL Size (4XL) Chart & Fit Finder | ${siteName}`;
const description =
  "What is XXXXL size? Check exact 4XL chest, waist, and hip measurements in inches and cm, compare 35+ brand charts, and verify US vs. Asian 4XL fit fast.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homepageFaqs.map((entry) => ({
    "@type": "Question",
    name: entry.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: entry.answer,
    },
  })),
};

const fitRules = [
  {
    title: "Is XXXXL the Same as 4XL?",
    body: "Yes. XXXXL and 4XL are the same size tier. A women's 4X adds room through the bust and hips that a straight-cut unisex 4XL does not.",
  },
  {
    title: "Body vs. Flat Garment Measurements",
    body: "Body charts measure you. Flat charts measure a shirt laid flat. A 56 inch body chest needs about a 30 inch pit-to-pit width, or a 60 inch circumference, to leave 4 inches of ease.",
  },
  {
    title: "Beware the Asian 4XL Sizing Trap",
    body: "AliExpress, Temu, and non-Curve Shein 4XL pieces often measure 44–46 inches in the chest, about a US L or XL. A true US 4XL wearer usually needs an Asian 7XL or 8XL.",
  },
  {
    title: "Account for Shrinkage & Tall Cuts (4XLT)",
    body: "Choose 4XLT at 6 ft 1 in (185 cm) and taller for about 2 to 3 extra inches of length. A 100% cotton tee can shrink about 1.5 to 2 inches from collar to hem.",
  },
] as const;

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <div className="grid gap-10">
        <header className="relative grid gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -top-8 h-72 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(79,70,229,0.08),transparent)]"
          />
          <div className="relative max-w-3xl">
            <h1 className="text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">
              XXXXL Size (4XL) Measurements, Chart & Instant Fit Finder
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              XXXXL (4XL) is an extended apparel size that typically fits a 54 to 58 inch (137 to 147 cm) chest in US
              menswear and a 50 to 54 inch (127 to 137 cm) bust in US womenswear. Because sizing varies wildly between
              Western and Asian brands, enter your measurements below to find your exact 4XL match across global
              standards.
            </p>
          </div>
          <ReverseSizeFinder />
        </header>

        <RegionalSizeCharts />

        <section id="brand-comparison" aria-labelledby="brand-compare-heading" className="grid scroll-mt-24 gap-3">
          <div className="max-w-3xl">
            <h2 id="brand-compare-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
              Compare 4XL Measurements Across Popular Brands
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Two shirts labeled 4XL can differ by up to 12 inches in chest width depending on where they were made.
            </p>
          </div>
          <BrandComparisonTable />
        </section>

        <section aria-labelledby="buying-rules-heading" className="grid gap-3">
          <h2 id="buying-rules-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
            4 Things to Check Before Buying XXXXL Clothing
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {fitRules.map((rule) => (
              <li
                key={rule.title}
                className="rounded-xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_8px_30px_rgb(15,23,42,0.04)] ring-1 ring-inset ring-white transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-[0_12px_32px_rgba(79,70,229,0.08)]"
              >
                <h3 className="text-sm font-semibold tracking-tight text-ink">{rule.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{rule.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <SizeFaq />

        <SpecialtyLinks />
      </div>
    </>
  );
}

const specialtyGuides: { title: string; note: string; ids: string[] }[] = [
  {
    title: "4XLT Tall",
    note: "Extra sleeve and torso length, including Polo 4XT.",
    ids: ["dxl", "kingsize", "polo-ralph-lauren", "adidas", "port-and-company", "columbia", "levis", "wrangler"],
  },
  {
    title: "4XB Big",
    note: "Big body and sleeve cuts, including Polo 4XB.",
    ids: ["polo-ralph-lauren", "amazon-essentials"],
  },
  {
    title: "Women's 4X / 26W-28W",
    note: "US plus 4X, 26/28, and 30/32.",
    ids: ["lane-bryant", "eloquii", "woman-within", "old-navy", "target"],
  },
  {
    title: "Torrid Size 4",
    note: "Torrid Size 4 equals US 4X / 26.",
    ids: ["torrid"],
  },
  {
    title: "Asian 4XL",
    note: "Marketplace 4XL labels and South Asian tag 48-50.",
    ids: ["shein", "temu", "aliexpress", "south-asian-4xl", "plussize-pk", "asos", "fashion-nova", "boohooman"],
  },
  {
    title: "US 4XL charts",
    note: "Basics, workwear, outdoor, and high-street 4XL charts.",
    ids: [
      "gildan",
      "carhartt",
      "nike",
      "champion",
      "hanes",
      "fruit-of-the-loom",
      "dickies",
      "bella-canvas",
      "comfort-colors",
      "next-level",
      "jerzees",
      "under-armour",
      "the-north-face",
      "marks-and-spencer",
      "hm",
    ],
  },
];

function SpecialtyLinks() {
  return (
    <section aria-labelledby="specialty-charts-heading" className="grid gap-3">
      <div className="max-w-3xl">
        <h2 id="specialty-charts-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
          Browse 4XL Charts by Specialty
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Open a 4XLT, 4XB, plus-size 4X, Torrid Size 4, or Asian 4XL chart. Every brand page is linked below.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {specialtyGuides.map((guide) => {
          const linked = guide.ids.flatMap((id) => {
            const brand = brands.find((item) => item.id === id);
            return brand ? [brand] : [];
          });
          return (
            <li key={guide.title} className="rounded-xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_8px_30px_rgb(15,23,42,0.04)] ring-1 ring-inset ring-white transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-[0_12px_32px_rgba(79,70,229,0.08)]">
              <h3 className="text-sm font-semibold tracking-tight text-ink">{guide.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted">{guide.note}</p>
              <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-2">
                {linked.map((brand) => (
                  <li key={brand.id}>
                    <Link
                      href={`/brands/${brand.id}`}
                      className="text-sm font-medium text-ink underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      {brand.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
