import type { Metadata } from "next";
import Link from "next/link";
import { ogSiteName, siteUrl } from "@/lib/site";

const title = "About XXXXL Sizes: Our Sizing Methodology & Mission";
const description =
  "Learn how XXXXL Sizes verifies XXXXL body and garment measurements across 35+ brands to help shoppers avoid sizing traps and costly returns.";
const canonical = `${siteUrl}/about`;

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

const features = [
  {
    title: "Verified Brand Charts",
    body: "Each row is compiled from an official brand size guide. The set covers Big & Tall, Plus Size, blanks, and sportswear, and a blank cell means that measurement was not published.",
  },
  {
    title: "Body vs. Garment Clarity",
    body: "Body charts describe the person a size is cut for. Garment charts describe a shirt laid flat, with chest stored as the pit-to-pit width doubled. Every brand page says which one you are reading.",
  },
  {
    title: "Practical Fit Context",
    body: "Notes call out cotton shrinkage, the difference between a 4XB big cut and a 4XT tall cut, vanity plus scales that run large, and Asian XXXXL charts that measure closer to a US L or XL.",
  },
] as const;

const textLink =
  "font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const surface =
  "rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]";

export default function AboutPage() {
  return (
    <article className="relative mx-auto grid w-full max-w-3xl gap-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-8 h-64 bg-[radial-gradient(ellipse_80%_45%_at_50%_-10%,rgba(99,102,241,0.16),transparent)]"
      />

      <header className="relative grid gap-3">
        <h1 className="text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">
          About XXXXL Sizes (4xlsizes.com)
        </h1>
        <p className="text-sm leading-6 text-muted sm:text-base sm:leading-7">
          Taking the guesswork, wasted shipping costs, and sizing traps out of shopping for XXXXL clothing.
        </p>
      </header>

      <section aria-labelledby="why-heading" className="relative grid gap-3">
        <h2 id="why-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
          Why We Built XXXXL Sizes
        </h2>
        <div className="grid gap-3 text-sm leading-6 text-muted">
          <p>
            There is no single XXXXL size. A <Link href="/brands/gildan" className={textLink}>Gildan XXXXL</Link> workwear tee, a{" "}
            <Link href="/brands/nike" className={textLink}>Nike</Link> athletic cut, and a{" "}
            <Link href="/brands/shein" className={textLink}>Shein</Link> listing can share the same label and still
            differ by several inches in the chest.
          </p>
          <p>
            <Link href="/brands/dxl" className={textLink}>DXL</Link> and{" "}
            <Link href="/brands/carhartt" className={textLink}>Carhartt</Link> charts are often cut for a 56 to 60 inch
            body. <Link href="/brands/temu" className={textLink}>Temu</Link> and{" "}
            <Link href="/brands/aliexpress" className={textLink}>AliExpress XXXXL</Link> pieces, often tagged 4XL, measure 44 to 46
            inches, closer to a US L or XL. Shoppers pay for return shipping when those charts get mixed together.
          </p>
          <p>
            XXXXL Sizes puts the published numbers in one place, in inches and centimeters, so you can compare the chart
            to your own tape before you order.
          </p>
        </div>
      </section>

      <section aria-labelledby="method-heading" className="relative grid gap-4">
        <h2 id="method-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
          How Our Sizing Data Works
        </h2>
        <ul className="grid gap-3">
          {features.map((feature, index) => (
            <li
              key={feature.title}
              className={`${surface} p-4 transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)] sm:p-5`}
            >
              <p className="font-mono text-[11px] font-medium tracking-wide text-accent">0{index + 1}</p>
              <h3 className="mt-2 text-sm font-semibold tracking-tight text-ink">
                {feature.title === "Body vs. Garment Clarity" ? (
                  <Link href="/how-to-measure" className={textLink}>
                    {feature.title}
                  </Link>
                ) : (
                  feature.title
                )}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {feature.title === "Practical Fit Context" ? (
                  <>
                    Notes call out cotton shrinkage, the difference between a{" "}
                    <Link href="/brands/polo-ralph-lauren" className={textLink}>Polo Ralph Lauren</Link> 4XB big cut and
                    a 4XT tall cut, vanity plus scales that run large, and Asian XXXXL charts that measure closer to a US
                    L or XL.
                  </>
                ) : (
                  feature.body
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="speed-heading" className={`relative grid gap-3 p-4 sm:p-5 ${surface}`}>
        <h2 id="speed-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
          Built for Speed and Simplicity
        </h2>
        <p className="text-sm leading-6 text-muted">
          The charts, the inches and centimeters toggle, and the{" "}
          <Link href="/" className={textLink}>XXXXL Reverse Size Finder</Link> are on the page when it loads. There is no
          account, no third-party script, and no extra step between a measurement and a size.
        </p>
      </section>

      <section aria-labelledby="contact-heading" className="relative grid gap-4">
        <div className="grid gap-3">
          <h2 id="contact-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
            Have a Brand Request or Chart Correction?
          </h2>
          <p className="text-sm leading-6 text-muted">
            Send the brand, the size label, and a link to the chart. Corrections are checked against the published
            guide before a number changes.
          </p>
          <a
            href="mailto:hello@4xlsizes.com"
            className="w-fit text-sm font-semibold text-accent underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            hello@4xlsizes.com
          </a>
        </div>
        <Link
          href="/#reverse-size-finder"
          className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-gradient-to-b from-indigo-500 to-indigo-600 px-4 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(99,102,241,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 ease-glide hover:from-indigo-400 hover:to-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
        >
          Test your measurements in the XXXXL Fit Finder
        </Link>
      </section>
    </article>
  );
}
