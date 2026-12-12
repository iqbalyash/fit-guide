import Link from "next/link";
import { brands } from "@/data/brands";
import { GARMENT_EASE_INCHES } from "@/lib/brand-fit";
import { FLAT_CHEST_EASE_INCHES } from "@/lib/reverse-size";

const linkClass =
  "text-sm text-ink underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-8 sm:grid-cols-[11rem_1fr]">
        <nav aria-label="Guides" className="grid content-start gap-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Guide</p>
          <Link href="/how-to-measure" className={`w-fit font-medium ${linkClass}`}>
            How to measure
          </Link>
          <Link href="/about" className={`w-fit font-medium ${linkClass}`}>
            About
          </Link>
          <Link href="/disclaimer" className={`w-fit font-medium ${linkClass}`}>
            Disclaimer
          </Link>
          <Link href="/privacy-policy" className={`w-fit font-medium ${linkClass}`}>
            Privacy Policy
          </Link>
        </nav>
        <nav aria-label="Brand size charts">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Brand charts</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
            {brands.map((brand) => (
              <li key={brand.id}>
                <Link href={`/brands/${brand.id}`} className={linkClass}>
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-line pt-4 sm:col-span-2">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">Data methodology</p>
          <p className="mt-2 max-w-3xl text-xs leading-5 text-muted">
            Body charts are tape measurements of the person a size is cut for, compared with no extra ease.
            Garment charts are the finished shirt. Their chest is the pit-to-pit width multiplied by 2.
            The size finder turns a flat chest into a body size by doubling it and subtracting {FLAT_CHEST_EASE_INCHES}{" "}
            inches of ease. A flat waist is doubled, and no ease is removed. A body up to {GARMENT_EASE_INCHES} inches
            under a finished chest still fits that garment. A body larger than the finished chest does not. A dash
            means that number was not published.
          </p>
        </div>
      </div>
    </footer>
  );
}
