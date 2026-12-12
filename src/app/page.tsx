import type { Metadata } from "next";
import Link from "next/link";
import { BrandComparisonTable } from "@/components/BrandComparisonTable";
import { JsonLd } from "@/components/JsonLd";
import { RegionalSizeCharts } from "@/components/RegionalSizeCharts";
import { ReverseSizeFinder } from "@/components/ReverseSizeFinder";
import { SizeFaq } from "@/components/SizeFaq";
import { brands, type Brand, type BrandCategory } from "@/data/brands";
import { homepageFaqs } from "@/lib/homepage-faq";
import { ogSiteName, siteUrl } from "@/lib/site";

const title = "XXXXL Size Chart & Fit Finder: Exact Measurements in Inches & CM";
const description =
  "What is XXXXL size? Check exact XXXXL chest, waist, and hip measurements in inches and cm, compare 35+ brand charts, and verify US vs. Asian XXXXL fit fast.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: ogSiteName,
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

const inlineLink =
  "font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const ruleCard =
  "rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06] transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)]";

const directoryColumns: { title: string; categories: BrandCategory[] }[] = [
  { title: "Big & Tall Specialists", categories: ["big-tall"] },
  { title: "Women's Plus Size", categories: ["plus-size"] },
  { title: "Basics & Wholesale Blanks", categories: ["basics"] },
  { title: "Sportswear & Outdoor", categories: ["sportswear"] },
  { title: "High Street & Global Marketplaces", categories: ["high-street", "fast-fashion", "regional"] },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <div className="grid gap-10">
        <header className="relative grid gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-4 -top-8 h-72 bg-[radial-gradient(ellipse_80%_45%_at_50%_-10%,rgba(99,102,241,0.16),transparent)]"
          />
          <div className="relative max-w-3xl">
            <h1 className="text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">
              XXXXL Size Measurements, Chart & Instant Fit Finder (4XL)
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              XXXXL size (also labeled 4XL) is an extended apparel tier that typically fits a 54 to 58 inch (137 to 147
              cm) chest in US menswear and a 50 to 54 inch (127 to 137 cm) bust in US womenswear. Because XXXXL
              dimensions vary wildly between Western and Asian brands, enter your measurements below to check your exact
              XXXXL match across global standards.
            </p>
          </div>
          <ReverseSizeFinder />
        </header>

        <RegionalSizeCharts />

        <section id="brand-charts" aria-labelledby="brand-compare-heading" className="grid scroll-mt-24 gap-3">
          <div id="brand-comparison" className="max-w-3xl scroll-mt-24">
            <h2 id="brand-compare-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
              Compare XXXXL Measurements Across 35+ Popular Brands
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Two shirts sold as XXXXL can differ by up to 12 inches in chest width depending on where they were made.
              The tag on both may still read 4XL.
            </p>
          </div>
          <BrandComparisonTable />
        </section>

        <section aria-labelledby="buying-rules-heading" className="grid gap-3">
          <h2 id="buying-rules-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
            4 Things to Check Before Buying XXXXL Clothing
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            <li className={ruleCard}>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Is XXXXL the Same as 4XL?</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Yes. XXXXL size and 4XL are the same tier. XXXXL is the name shoppers search, and brands print 4XL or
                4X on the tag. A women&apos;s 4X adds room through the bust and hips that a straight-cut unisex XXXXL
                does not.
              </p>
            </li>
            <li className={ruleCard}>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Body vs. Flat Garment Measurements</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Body charts measure you. Flat charts use the{" "}
                <Link href="/how-to-measure" className={inlineLink}>
                  flat garment method
                </Link>{" "}
                on a shirt laid flat. An XXXXL body chest of 56 inches needs about a 30 inch pit-to-pit width, or a 60
                inch circumference, to leave 4 inches of ease.
              </p>
            </li>
            <li className={ruleCard}>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Beware the Asian XXXXL Sizing Trap</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Non-Curve <Link href="/brands/shein" className={inlineLink}>Shein XXXXL</Link>,{" "}
                <Link href="/brands/temu" className={inlineLink}>Temu XXXXL</Link>, and{" "}
                <Link href="/brands/aliexpress" className={inlineLink}>AliExpress XXXXL</Link> pieces are often tagged
                4XL and measure 44–46 inches in the chest, about a US L or XL. A true US XXXXL wearer usually needs an
                Asian 7XL or 8XL.
              </p>
            </li>
            <li className={ruleCard}>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Account for Shrinkage & Tall Cuts (4XLT)</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Choose a 4XLT at 6 ft 1 in (185 cm) and taller for about 2 to 3 extra inches of length. A 100% cotton{" "}
                <Link href="/brands/gildan" className={inlineLink}>Gildan XXXXL</Link> or{" "}
                <Link href="/brands/hanes" className={inlineLink}>Hanes XXXXL</Link> tee can shrink about 1.5 to 2
                inches from collar to hem.
              </p>
            </li>
          </ul>
        </section>

        <SizeFaq />

        <SpecialtyLinks />
        <BrandDirectory />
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
    title: "Asian XXXXL",
    note: "Marketplace XXXXL labels, often tagged 4XL, and South Asian tag 48-50.",
    ids: ["shein", "temu", "aliexpress", "south-asian-4xl", "plussize-pk", "asos", "fashion-nova", "boohooman"],
  },
  {
    title: "US XXXXL charts",
    note: "Basics, workwear, outdoor, and high-street charts. Tags usually read 4XL.",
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

function directoryAnchor(brand: Brand): string {
  if (brand.sizeLabel === "4XL") return `${brand.name} XXXXL Size Chart`;
  return `${brand.name} ${brand.sizeLabel.replace(/\s*\/\s*/g, "/")}`;
}

function BrandDirectory() {
  return (
    <section aria-labelledby="all-charts-heading" className="grid gap-4">
      <div className="max-w-3xl">
        <h2 id="all-charts-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
          Browse All XXXXL Brand Size Charts
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Every brand chart on this site, grouped by how the size is cut.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {directoryColumns.map((column) => {
          const listed = brands.filter((brand) => column.categories.includes(brand.category));
          return (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="text-sm font-semibold tracking-tight text-ink">{column.title}</h3>
              <ul className="mt-2 grid gap-1.5">
                {listed.map((brand) => (
                  <li key={brand.id}>
                    <Link href={`/brands/${brand.id}`} className={`text-sm ${inlineLink}`}>
                      {directoryAnchor(brand)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </div>
    </section>
  );
}

function SpecialtyLinks() {
  return (
    <section aria-labelledby="specialty-charts-heading" className="grid gap-3">
      <div className="max-w-3xl">
        <h2 id="specialty-charts-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
          Browse XXXXL Charts by Specialty
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Open a 4XLT, 4XB, plus-size 4X, Torrid Size 4, or Asian XXXXL chart. Every brand page is linked below.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {specialtyGuides.map((guide) => {
          const linked = guide.ids.flatMap((id) => {
            const brand = brands.find((item) => item.id === id);
            return brand ? [brand] : [];
          });
          return (
            <li key={guide.title} className="rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06] transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)]">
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
