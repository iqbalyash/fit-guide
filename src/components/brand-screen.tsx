import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FitBadge } from "@/components/fit-badge";
import { FitCheckBar } from "@/components/FitCheckBar";
import { GarmentDiagrams } from "@/components/GarmentDiagrams";
import { JsonLd } from "@/components/JsonLd";
import { SizeProgressionTable } from "@/components/size-progression-table";
import { StyleComparisonTable } from "@/components/style-comparison-table";
import {
  brandCategories,
  getBrand,
  brands,
  measurementKind,
  sizeLabelList,
  type Brand,
  type BrandCategory,
  type InchValue,
} from "@/data/brands";
import { formatChart } from "@/lib/brand-fit";
import { brandDescription, brandFaqs, brandJsonLd, brandTitle, shrinkAlert } from "@/lib/brand-copy";
import { ogSiteName, siteName, siteUrl } from "@/lib/site";

const rows: { key: keyof Pick<Brand, "chest" | "waist" | "hip" | "length" | "sleeve">; label: string }[] = [
  { key: "chest", label: "Chest" },
  { key: "waist", label: "Waist" },
  { key: "hip", label: "Hip" },
  { key: "length", label: "Length" },
  { key: "sleeve", label: "Sleeve" },
];

export function brandMetadata(slug: string): Metadata {
  const brand = getBrand(slug);
  if (!brand) return { title: "Brand not found" };
  const title = brandTitle(brand);
  const description = brandDescription(brand);
  const canonical = `${siteUrl}/brands/${slug}`;
  const socialTitle = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: socialTitle,
      description,
      url: canonical,
      siteName: ogSiteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}

export function BrandScreen({ slug }: { slug: string }) {
  const brand = getBrand(slug);
  if (!brand) notFound();

  const schema = brandJsonLd(brand);
  const faqs = brandFaqs(brand);
  const alert = shrinkAlert(brand);
  const categoryName = brandCategories.find((item) => item.id === brand.category)?.label ?? brand.category;
  const chartLabel = brand.chartType ?? (brand.basis === "body" ? "Body Measurement" : "Garment Measurement");
  const garmentChart = measurementKind(brand) === "Garment";
  const peers = similarBrands(brand);

  return (
    <>
      <JsonLd data={schema.faq} />
      <JsonLd data={schema.app} />
      <JsonLd data={breadcrumbSchema(brand, categoryName)} />
      <article className="grid gap-4 pb-28 md:pb-0">
        <header className="grid gap-2">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
              <li>
                <Link href="/" className={crumbLink}>
                  XXXXL Size Chart & Fit Finder
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#brand-charts" className={crumbLink}>
                  {categoryName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-ink">
                {brand.name} XXXXL Measurements
              </li>
            </ol>
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-ink">
              {brand.name} XXXXL Size Chart & Actual Measurements (4XL)
            </h1>
            <FitBadge fit={brand.fit} />
          </div>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            <span>
              {sizeLabelList(brand).join(" / ")} · {brand.product}
            </span>
            <span className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold tracking-tight text-ink">
              {chartLabel}
            </span>
            <Link href={garmentChart ? "/how-to-measure#flat-method-heading" : "/how-to-measure#body-method-heading"} className={crumbLink}>
              {garmentChart ? "How to take flat garment measurements ->" : "How to take body measurements ->"}
            </Link>
          </p>
          {brand.specialtyNote ? <p className="max-w-3xl text-sm leading-6 text-ink">{brand.specialtyNote}</p> : null}
          <p className="max-w-3xl text-sm leading-6 text-muted">
            Compare these specs against our{" "}
            <Link href="/#conversion-chart" className={crumbLink}>
              master XXXXL size chart
            </Link>{" "}
            or test your exact body measurements in the{" "}
            <Link href="/#reverse-size-finder" className={crumbLink}>
              XXXXL Reverse Size Finder
            </Link>
            .
          </p>
        </header>

        <FitCheckBar
          name={brand.name}
          basis={brand.basis}
          fit={brand.fit}
          chest={brand.chest}
          waist={brand.waist}
          stockUrl={brand.searchUrl}
        />

        <SizeProgressionTable
          rows={brand.sizeProgression}
          chestLabel={brand.category === "plus-size" || brand.id === "plussize-pk" ? "Bust" : "Chest"}
        />

        {brand.styleComparison && brand.styleComparison.length > 0 ? (
          <StyleComparisonTable rows={brand.styleComparison} />
        ) : null}

        <section aria-labelledby="popular-styles-heading" className="rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
          <h2 id="popular-styles-heading" className="scroll-mt-24 text-sm font-semibold tracking-tight text-ink">
            Popular {brand.name} Models & Style Notes
          </h2>
          <ul className="mt-3 grid gap-2">
            {brand.popularStyles.map((style) => (
              <li key={style} className="text-sm leading-6 text-slate-200">
                {style}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-6 text-muted">{brand.fabricAndShrinkage}</p>
        </section>

        <section aria-labelledby="fit-narrative-heading" className="rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
          <h2 id="fit-narrative-heading" className="scroll-mt-24 text-sm font-semibold tracking-tight text-ink">
            {brand.name} XXXXL (4XL) Fit & Cut Analysis
          </h2>
          <div className="mt-3 grid gap-3">
            {brand.fitNarrative.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 48)} className="text-sm leading-6 text-slate-300">
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <aside className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-3 sm:px-4">
          <h2 className="text-sm font-semibold tracking-tight text-ink">Fit and shrinkage</h2>
          <p className="mt-1 text-sm leading-6 text-ink">{alert}</p>
        </aside>

        <section aria-labelledby="published-measurements-heading" className="overflow-x-auto rounded-xl border border-line bg-card">
          <h2 id="published-measurements-heading" className="scroll-mt-24 px-3 pt-3 text-sm font-semibold tracking-tight text-ink sm:px-4">
            Published measurements
          </h2>
          <table className="mt-2 w-full border-collapse text-left">
            <caption className="sr-only">
              {brand.name} XXXXL measurements in inches and centimeters. The printed tag is {brand.sizeLabel}.
            </caption>
            <thead>
              <tr className="text-[11px] font-medium uppercase tracking-wide text-muted">
                <th scope="col" className="px-3 py-2 font-medium sm:px-4">
                  Measure
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium">
                  Inches
                </th>
                <th scope="col" className="px-3 py-2 text-right font-medium sm:px-4">
                  Centimeters
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.key} className="border-t border-line">
                  <th scope="row" className="px-3 py-2 text-left text-sm font-medium text-ink sm:px-4">
                    {row.label}
                  </th>
                  <td className="px-3 py-2 text-right">
                    <MeasureText value={brand[row.key]} unit="in" />
                  </td>
                  <td className="px-3 py-2 text-right sm:px-4">
                    <MeasureText value={brand[row.key]} unit="cm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <GarmentDiagrams brand={brand} />

        <section aria-labelledby="brand-faq-heading">
          <h2 id="brand-faq-heading" className="scroll-mt-24 text-sm font-semibold tracking-tight text-ink">
            Questions
          </h2>
          <dl className="mt-2 divide-y divide-line rounded-xl border border-line bg-card">
            {faqs.map((entry) => (
              <div key={entry.question} className="px-3 py-3 sm:px-4">
                <dt className="text-sm font-medium text-ink">{entry.question}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted">{entry.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="similar-brands-heading" className="grid gap-3">
          <h2 id="similar-brands-heading" className="scroll-mt-24 text-sm font-semibold tracking-tight text-ink">
            Compare Similar XXXXL Brands
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {peers.map((peer) => (
              <li key={peer.id}>
                <Link
                  href={`/brands/${peer.id}`}
                  className="grid h-full gap-2 rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06] transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold tracking-tight text-ink">{peer.name}</span>
                    <FitBadge fit={peer.fit} />
                  </span>
                  <span className="font-mono text-[13px] tabular-nums tracking-tight text-muted">
                    {peer.category === "plus-size" ? "Bust" : "Chest"} {formatChart(peer.chest, "in")}
                    {peer.chest == null ? "" : " in"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <footer className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-xs leading-5 text-muted">{brand.source}</p>
          <a
            href={brand.searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm font-semibold text-accent underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Shop {brand.name} XXXXL
          </a>
        </footer>
      </article>
    </>
  );
}

const crumbLink =
  "font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const similarPools: Record<BrandCategory, BrandCategory[]> = {
  "big-tall": ["big-tall", "basics"],
  "plus-size": ["plus-size"],
  basics: ["basics"],
  sportswear: ["sportswear"],
  "high-street": ["high-street", "fast-fashion"],
  "fast-fashion": ["fast-fashion", "high-street"],
  regional: ["regional", "fast-fashion"],
};

function similarBrands(brand: Brand): Brand[] {
  const picked: Brand[] = [];
  for (const category of similarPools[brand.category]) {
    for (const candidate of brands) {
      if (candidate.id === brand.id || candidate.category !== category) continue;
      if (picked.some((item) => item.id === candidate.id)) continue;
      picked.push(candidate);
      if (picked.length === 3) return picked;
    }
  }
  return picked;
}

function breadcrumbSchema(brand: Brand, categoryName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "XXXXL Size Chart & Fit Finder", item: siteUrl },
      { "@type": "ListItem", position: 2, name: categoryName, item: `${siteUrl}/#brand-charts` },
      {
        "@type": "ListItem",
        position: 3,
        name: `${brand.name} XXXXL Measurements`,
        item: `${siteUrl}/brands/${brand.id}`,
      },
    ],
  };
}

function MeasureText({ value, unit }: { value: InchValue | null; unit: "in" | "cm" }) {
  return (
    <span className="font-mono text-[13px] tabular-nums tracking-tight text-ink">{formatChart(value, unit)}</span>
  );
}
