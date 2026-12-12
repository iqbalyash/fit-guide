import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FitBadge } from "@/components/fit-badge";
import { FitCheckBar } from "@/components/FitCheckBar";
import { GarmentDiagrams } from "@/components/GarmentDiagrams";
import { JsonLd } from "@/components/JsonLd";
import { getBrand, brands, measurementKind, sizeLabelList, type Brand, type InchValue } from "@/data/brands";
import { formatChart } from "@/lib/brand-fit";
import { brandDescription, brandFaqs, brandJsonLd, brandTitle, shrinkAlert } from "@/lib/brand-copy";
import { siteName, siteUrl } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const rows: { key: keyof Pick<Brand, "chest" | "waist" | "hip" | "length" | "sleeve">; label: string }[] = [
  { key: "chest", label: "Chest" },
  { key: "waist", label: "Waist" },
  { key: "hip", label: "Hip" },
  { key: "length", label: "Length" },
  { key: "sleeve", label: "Sleeve" },
];

export function generateStaticParams() {
  return brands.map((brand) => ({ slug: brand.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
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
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const schema = brandJsonLd(brand);
  const faqs = brandFaqs(brand);
  const alert = shrinkAlert(brand);

  return (
    <>
      <JsonLd data={schema.faq} />
      <JsonLd data={schema.app} />
      <article className="grid gap-4 pb-28 md:pb-0">
        <header className="grid gap-2">
          <Link
            href="/#brand-comparison"
            className="w-fit text-xs font-medium text-muted underline-offset-2 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            All brands
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-ink">{brand.name} 4XL size chart</h1>
            <FitBadge fit={brand.fit} />
          </div>
          <p className="text-sm text-muted">
            {sizeLabelList(brand).join(" / ")} · {measurementKind(brand)} · {brand.product}
          </p>
          {brand.specialtyNote ? <p className="max-w-3xl text-sm leading-6 text-ink">{brand.specialtyNote}</p> : null}
        </header>

        <FitCheckBar
          name={brand.name}
          basis={brand.basis}
          fit={brand.fit}
          chest={brand.chest}
          waist={brand.waist}
          stockUrl={brand.searchUrl}
        />

        <aside className="rounded-xl border border-warn bg-warn/15 px-3 py-3 sm:px-4">
          <h2 className="text-sm font-semibold tracking-tight text-ink">Fit and shrinkage</h2>
          <p className="mt-1 text-sm leading-6 text-ink">{alert}</p>
        </aside>

        <section aria-labelledby="published-measurements-heading" className="overflow-x-auto rounded-xl border border-line bg-card">
          <h2 id="published-measurements-heading" className="scroll-mt-24 px-3 pt-3 text-sm font-semibold tracking-tight text-ink sm:px-4">
            Published measurements
          </h2>
          <table className="mt-2 w-full border-collapse text-left">
            <caption className="sr-only">
              {brand.name} 4XL measurements in inches and centimeters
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

        <footer className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-xs leading-5 text-muted">{brand.source}</p>
          <a
            href={brand.searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-sm font-semibold text-accent underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Shop {brand.name} 4XL
          </a>
        </footer>
      </article>
    </>
  );
}

function MeasureText({ value, unit }: { value: InchValue | null; unit: "in" | "cm" }) {
  return (
    <span className="font-mono text-[13px] tabular-nums tracking-tight text-ink">{formatChart(value, unit)}</span>
  );
}
