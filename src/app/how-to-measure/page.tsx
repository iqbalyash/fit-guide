import type { Metadata } from "next";
import Link from "next/link";
import { BodyTapeSVG, FlatGarmentSVG } from "@/components/MeasurementDiagram";
import { FLAT_CHEST_EASE_INCHES } from "@/lib/reverse-size";
import { ogSiteName, siteName, siteUrl } from "@/lib/site";

const title = "How to Measure for XXXXL Clothing: Flat Garment vs. Body Tape";
const description =
  "Learn how to measure a flat shirt (pit-to-pit x 2) or take accurate body measurements for XXXXL clothing. Avoid sizing mistakes with step-by-step diagrams.";
const canonical = `${siteUrl}/how-to-measure`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title: `${title} | ${siteName}`,
    description,
    url: canonical,
    siteName: ogSiteName,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteName}`,
    description,
  },
};

const flatSteps = [
  "Close buttons, snaps, or the zipper. Lay the shirt face up on a hard, flat surface and spread the sleeves.",
  "Smooth wrinkles from the center outward. Do not stretch the knit or pull the side seams.",
  "Keep the tape straight across, or straight down for length. Do not follow a curved seam or a dipped hem.",
];

const bodySteps = [
  "Use a soft tailor's tape. A stiff metal tape will not wrap the body and will read too large.",
  "Wear light, close-fitting clothing, or measure against the skin. A sweatshirt adds inches that are not you.",
  "Stand straight with feet together, shoulders relaxed, and arms a few inches away from your sides. Breathe normally.",
  "Keep the tape level and snug all the way around. It should not pinch, sag, or twist.",
];

const textLink =
  "font-medium text-ink underline decoration-slate-600 underline-offset-2 hover:decoration-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const comparison = [
  {
    aspect: "What you measure",
    flat: "A finished shirt laid flat: pit-to-pit width, collar-to-hem length, and flat waist width.",
    body: "Your body: fullest chest or bust, natural waist, and hips.",
  },
  {
    aspect: "Ease allowance",
    flat: `Double the pit-to-pit width, then subtract ${FLAT_CHEST_EASE_INCHES} inches (10 cm) to estimate body chest. Double the flat waist and do not subtract ease.`,
    body: "None. The tape is your body size. A finished shirt is usually cut 3 to 5 inches larger than the body chest.",
  },
  {
    aspect: "Best used for",
    flat: "Charts marked as garment or finished-shirt measurements, and a shirt you already own.",
    body: "Charts marked as body measurements, and Body mode in the size finder.",
  },
  {
    aspect: "Common mistake",
    flat: "Reading a flat width as the full circumference, or comparing that width directly to a body chest.",
    body: "Measuring the pants waistband, or pulling the tape until it pinches.",
  },
] as const;

export default function HowToMeasurePage() {
  return (
    <article className="grid gap-8">
      <header className="max-w-3xl">
        <h1 className="text-xl font-semibold tracking-tight text-balance text-ink sm:text-2xl">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">
          Every brand chart on this site states whether its numbers are garment measurements or body measurements.
          Garment measurements describe a finished shirt. Body measurements describe the person that size is cut for.
          Measure the same way the chart was made. An XXXXL label, often printed 4XL, can be several inches off when
          those two methods get mixed. A <Link href="/brands/gildan" className={textLink}>Gildan XXXXL</Link> tee, a{" "}
          <Link href="/brands/carhartt" className={textLink}>Carhartt XXXXL</Link> work shirt, and a{" "}
          <Link href="/brands/polo-ralph-lauren" className={textLink}>Polo Ralph Lauren</Link> 4XB/4XT each publish a
          different chart.
        </p>
      </header>

      <div className="grid items-stretch gap-4 lg:grid-cols-2">
        <section aria-labelledby="flat-method-heading" className="grid content-start gap-4 rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06] transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)] sm:p-5">
          <div>
            <h2 id="flat-method-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
              Method 1: Flat Garment Method
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Use this when a chart says garment, finished shirt, or flat measurements.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-canvas px-2 py-3">
            <FlatGarmentSVG />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-ink">Before you measure</h3>
            <ol className="mt-2 grid list-decimal gap-1.5 pl-5 text-sm leading-6 text-muted marker:font-medium marker:text-ink">
              {flatSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="grid gap-3">
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Pit-to-Pit Width (× 2)</h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                Find the bottom of each armhole. Measure about 1 inch (2.5 cm) below that seam, straight across from
                the left side seam to the right. That flat width is not your chest yet. Multiply it by 2. A 30 inch
                pit-to-pit width is a 60 inch chest circumference.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Collar-to-Hem Length</h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                Start at the high point shoulder, where the collar meets the shoulder seam. Measure straight down to
                the bottom hem. Do not angle out to the side seam. A standard US XXXXL tee for men is often about 33 to
                34 inches here, and length still varies by brand.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Flat Waist Width</h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                Measure straight across the narrowest part of the shirt body, then multiply by 2. On a tee that is
                often through the midsection. On a shaped shirt, use the waist seam. Do not subtract ease from the
                waist.
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-indigo-400/30 bg-indigo-500/10 p-3">
            <p className="text-sm font-semibold tracking-tight text-ink">How Our Calculator Uses Flat Measurements</p>
            <p className="mt-1 text-sm leading-6 text-muted">
              When you select Flat Shirt Measurements in the{" "}
              <Link href="/#reverse-size-finder" className={textLink}>XXXXL Reverse Size Finder</Link>, we automatically
              double your pit-to-pit width and subtract {FLAT_CHEST_EASE_INCHES} inches (10 cm) of ease allowance to
              estimate your actual body chest size. Flat waist measurements are doubled without subtracting ease.
              Compare that result with the{" "}
              <Link href="/#conversion-chart" className={textLink}>master XXXXL conversion chart</Link>.
            </p>
          </div>
        </section>

        <section aria-labelledby="body-method-heading" className="grid content-start gap-4 rounded-xl border border-slate-800/90 bg-[#111827]/90 p-4 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06] transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)] sm:p-5">
          <div>
            <h2 id="body-method-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-ink">
              Method 2: Body Tape Method
            </h2>
            <p className="mt-1 text-sm leading-6 text-muted">
              Use this when a chart says body measurements, or when you are measuring yourself for the size finder.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-canvas px-2 py-3">
            <BodyTapeSVG />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-ink">Before you measure</h3>
            <ol className="mt-2 grid list-decimal gap-1.5 pl-5 text-sm leading-6 text-muted marker:font-medium marker:text-ink">
              {bodySteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="grid gap-3">
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Fullest Chest / Bust</h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                Wrap the tape under the arms, across the shoulder blades, and over the fullest part of the chest or
                bust. Keep it level. Do not flex or take a deep breath. For US menswear, an XXXXL body chest is often
                about 54 to 58 inches. A US XXXXL bust, often tagged 4X, is often about 50 to 54 inches.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Natural Waist (Above Navel)</h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                Wrap the tape at the narrowest part of the torso. That point is 1–2 inches above the belly button, and
                it sits higher than a pant waistband. Breathe out normally. Do not suck in, and do not measure where
                your jeans fasten.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-ink">Hips</h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                Stand with your feet together. Wrap the tape around the widest point of the hips and seat, and keep it
                parallel to the floor. Plus-size charts and womenswear charts use this number alongside bust and waist.
              </p>
            </div>
          </div>
        </section>
      </div>

      <section aria-labelledby="compare-methods-heading" className="grid gap-3">
        <h2 id="compare-methods-heading" className="scroll-mt-24 text-base font-semibold tracking-tight text-balance text-ink">
          Quick Comparison: Flat Garment vs. Body Tape Method
        </h2>
        <div className="overflow-hidden rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
          <ul className="divide-y divide-line md:hidden">
            {comparison.map((row) => (
              <li key={row.aspect} className="grid gap-2 px-4 py-3">
                <p className="text-sm font-medium text-ink">{row.aspect}</p>
                <dl className="grid gap-2">
                  <div>
                    <dt className="text-[10px] font-medium uppercase tracking-wide text-muted">Flat garment</dt>
                    <dd className="mt-0.5 text-sm leading-6 text-muted">{row.flat}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-medium uppercase tracking-wide text-muted">Body tape</dt>
                    <dd className="mt-0.5 text-sm leading-6 text-muted">{row.body}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Flat garment method compared with the body tape method across what you measure, ease, best use, and
                common mistakes.
              </caption>
              <thead>
                <tr className="text-[11px] font-medium uppercase tracking-wide text-muted">
                  <th scope="col" className="px-4 py-2 font-medium">
                    <span className="sr-only">Comparison</span>
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Flat garment
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Body tape
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.aspect} className="border-t border-line">
                    <th scope="row" className="w-36 px-4 py-3 text-left align-top text-sm font-medium text-ink">
                      {row.aspect}
                    </th>
                    <td className="px-3 py-3 align-top text-sm leading-6 text-muted">{row.flat}</td>
                    <td className="px-3 py-3 align-top text-sm leading-6 text-muted">{row.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="grid justify-items-start gap-3">
        <p className="max-w-2xl text-sm leading-6 text-muted">
          Enter the chest and waist you just measured to see the US, UK, EU, and Asian XXXXL fit.
        </p>
        <Link
          href="/#reverse-size-finder"
          className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-gradient-to-b from-indigo-500 to-indigo-600 px-4 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(99,102,241,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] transition-all duration-200 ease-glide hover:from-indigo-400 hover:to-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto"
        >
          Test Your Measurements in the XXXXL Fit Finder -&gt;
        </Link>
      </div>
    </article>
  );
}
