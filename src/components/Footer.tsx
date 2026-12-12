import Image from "next/image";
import Link from "next/link";
import { GARMENT_EASE_INCHES } from "@/lib/brand-fit";
import { FLAT_CHEST_EASE_INCHES } from "@/lib/reverse-size";

const linkClass =
  "w-fit text-sm text-ink underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const toolLinks = [
  { href: "/", label: "XXXXL Size Chart & Fit Finder" },
  { href: "/#conversion-chart", label: "Master XXXXL Size Chart" },
  { href: "/#brand-charts", label: "XXXXL Brand Comparison" },
  { href: "/how-to-measure", label: "How to Measure for XXXXL" },
];

const topBrands = [
  { href: "/brands/gildan", label: "Gildan XXXXL Size Chart" },
  { href: "/brands/carhartt", label: "Carhartt XXXXL Measurements" },
  { href: "/brands/nike", label: "Nike XXXXL Size Chart" },
  { href: "/brands/polo-ralph-lauren", label: "Polo Ralph Lauren 4XB/4XT" },
  { href: "/brands/lane-bryant", label: "Lane Bryant 4X" },
  { href: "/brands/torrid", label: "Torrid Size 4" },
  { href: "/brands/shein", label: "Shein XXXXL Sizing" },
  { href: "/brands/amazon-essentials", label: "Amazon Essentials XXXXL Size Chart" },
];

const companyLinks = [
  { href: "/about", label: "About XXXXL Sizes" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/disclaimer", label: "Sizing & Affiliate Disclaimer" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-slate-800/80 bg-[#080D19]">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="grid content-start gap-3">
          <Link
            href="/"
            className="flex w-fit items-center gap-2 rounded-md text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <Image
              src="/icon"
              alt=""
              width={28}
              height={28}
              unoptimized
              className="size-7 shrink-0 rounded-lg shadow-sm shadow-indigo-500/25"
            />
            <span className="text-sm font-semibold tracking-tight">XXXXL Sizes</span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-muted">
            Published XXXXL charts, compared before you order. Tags on the garment often read 4XL.
          </p>
        </div>

        <nav aria-label="Core tools" className="grid content-start gap-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Core tools</p>
          {toolLinks.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Top brand charts" className="grid content-start gap-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Top brand charts</p>
          {topBrands.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav aria-label="Company and legal" className="grid content-start gap-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Company</p>
          {companyLinks.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
          <a href="mailto:hello@4xlsizes.com" className={linkClass}>
            Contact: hello@4xlsizes.com
          </a>
        </nav>
      </div>
      <div className="mx-auto w-full max-w-5xl px-4 pb-8">
        <p className="max-w-3xl border-t border-line pt-4 text-xs leading-5 text-muted">
          Body charts are the person a size is cut for. Garment chest is pit-to-pit width times 2. The size finder
          doubles a flat chest and subtracts {FLAT_CHEST_EASE_INCHES} inches of ease. A body up to {GARMENT_EASE_INCHES}{" "}
          inches under a finished chest still fits. A dash means that number was not published.
        </p>
      </div>
    </footer>
  );
}
