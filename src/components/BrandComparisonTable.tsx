"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition, type MouseEvent } from "react";
import { FitBadge } from "@/components/fit-badge";
import { useUnit } from "@/context/unit-context";
import {
  brandCategories,
  brands,
  measurementKind,
  sizeLabelList,
  type Brand,
  type BrandCategory,
  type InchValue,
} from "@/data/brands";

const compareLimit = 3;

const glossyActive =
  "bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-[0_2px_10px_rgba(99,102,241,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] hover:from-indigo-400 hover:to-indigo-600";

const stickyHead =
  "sticky top-16 z-30 border-b border-slate-700/80 bg-[#131C31]/95 text-slate-300 font-medium backdrop-blur-md";

const rowHover =
  "transition-all duration-200 ease-glide hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_16px_40px_rgba(99,102,241,0.16)]";

const metrics: { key: keyof Pick<Brand, "chest" | "waist" | "hip" | "length" | "sleeve">; label: string }[] =
  [
    { key: "chest", label: "Chest" },
    { key: "waist", label: "Waist" },
    { key: "hip", label: "Hip" },
    { key: "length", label: "Length" },
    { key: "sleeve", label: "Sleeve" },
  ];

function FormattedLength({ value }: { value: InchValue | null }) {
  const { format } = useUnit();
  if (value == null) {
    return <span className="font-mono text-[13px] text-muted">—</span>;
  }
  const text =
    typeof value === "number" ? format(value) : `${format(value.min)}–${format(value.max)}`;
  return (
    <span className="font-mono text-[13px] tabular-nums tracking-tight text-ink">{text}</span>
  );
}

export function BrandComparisonTable() {
  const { unit } = useUnit();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [filterQuery, setFilterQuery] = useState("");
  const [category, setCategory] = useState<"all" | BrandCategory>("all");
  const [filterCategory, setFilterCategory] = useState<"all" | BrandCategory>("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [, startTransition] = useTransition();

  const visible = useMemo(() => {
    const needle = filterQuery.trim().toLowerCase();
    return brands.filter((brand) => {
      const matchesCategory = filterCategory === "all" || brand.category === filterCategory;
      const labels = sizeLabelList(brand).join(" ").toLowerCase();
      const matchesQuery =
        needle.length === 0 ||
        brand.name.toLowerCase().includes(needle) ||
        brand.product.toLowerCase().includes(needle) ||
        labels.includes(needle);
      return matchesCategory && matchesQuery;
    });
  }, [filterCategory, filterQuery]);

  function onQuery(value: string) {
    setQuery(value);
    startTransition(() => setFilterQuery(value));
  }

  function onCategory(value: "all" | BrandCategory) {
    setCategory(value);
    startTransition(() => setFilterCategory(value));
  }

  function openBrand(event: MouseEvent<HTMLElement>, id: string) {
    const target = event.target as HTMLElement;
    if (target.closest("a, button, input, label")) return;
    router.push(`/brands/${id}`);
  }

  const selectedBrands = selected
    .map((id) => brands.find((brand) => brand.id === id))
    .filter((brand): brand is Brand => brand != null);
  const atLimit = selected.length >= compareLimit;

  function toggle(id: string) {
    setSelected((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (current.length >= compareLimit) return current;
      return [...current, id];
    });
  }

  return (
    <section className="rounded-xl border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)] ring-1 ring-inset ring-white/[0.06]">
      <div className="flex items-baseline justify-between gap-3 border-b border-line px-4 py-3">
        <p className="text-sm font-semibold tracking-tight">XXXXL brand comparison</p>
        <p className="font-mono text-[11px] uppercase tracking-wide text-muted">{unit}</p>
      </div>

      <div className="grid gap-3 p-3 sm:p-4">
        <div className="grid min-w-0 gap-2 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-center">
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            type="search"
            placeholder="Search brands"
            aria-label="Search brands"
            className="h-9 rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 text-sm text-slate-100 outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/25"
          />
          <div className="flex min-w-0 gap-1 overflow-x-auto" role="group" aria-label="Brand category">
            {brandCategories.map((option) => {
              const active = category === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategory(option.id)}
                    className={
                    active
                      ? `h-8 shrink-0 rounded-full px-3 text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ease-glide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${glossyActive}`
                      : "h-8 shrink-0 rounded-full border border-slate-700/80 bg-slate-800/80 px-3 text-[11px] font-semibold whitespace-nowrap text-slate-300 transition-colors duration-200 ease-glide hover:text-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-[11px] leading-4 text-muted">
          {selected.length} of {compareLimit} selected. Body rows are to-fit charts. Garment rows are
          finished measurements. A dash means that number is not published.
        </p>

        {selectedBrands.length > 0 ? (
          <div className="compare-drawer overflow-x-auto rounded-lg border border-slate-800/90 bg-[#111827]/90 shadow-[0_12px_36px_rgba(2,6,23,0.45)]">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <caption className="sr-only">Side-by-side comparison of selected brands</caption>
              <thead>
                <tr className="text-[11px] font-medium uppercase tracking-wide text-muted">
                  <th scope="col" className="px-3 py-2 font-medium">
                    Measure
                  </th>
                  {selectedBrands.map((brand) => (
                    <th key={brand.id} scope="col" className="px-3 py-2 font-medium">
                      <BrandLink
                        brand={brand}
                        className="block text-sm font-semibold tracking-tight text-ink normal-case underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      />
                      <button
                        type="button"
                        onClick={() => toggle(brand.id)}
                        className="mt-0.5 text-[11px] font-medium tracking-normal text-muted normal-case underline-offset-2 hover:text-ink hover:underline"
                      >
                        Remove
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-line">
                  <th scope="row" className="px-3 py-2 text-left text-xs font-medium text-muted">
                    Fit
                  </th>
                  {selectedBrands.map((brand) => (
                    <td key={brand.id} className="px-3 py-2">
                      <FitBadge fit={brand.fit} />
                    </td>
                  ))}
                </tr>
                {metrics.map((metric) => (
                  <tr key={metric.key} className="border-t border-line">
                    <th scope="row" className="px-3 py-2 text-left text-xs font-medium text-muted">
                      {metric.label}
                    </th>
                    {selectedBrands.map((brand) => (
                      <td key={brand.id} className="px-3 py-2 text-right sm:text-left">
                        <FormattedLength value={brand[metric.key]} />
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-line">
                  <th scope="row" className="px-3 py-2 text-left text-xs font-medium text-muted">
                    Shrink
                  </th>
                  {selectedBrands.map((brand) => (
                    <td key={brand.id} className="px-3 py-2 text-xs leading-5 text-muted">
                      {brand.shrinkage}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        ) : null}

        {visible.length === 0 ? (
          <p className="px-1 py-6 text-sm text-muted">No brands match that search.</p>
        ) : (
          <>
            <ul className="divide-y divide-line lg:hidden">
              {visible.map((brand) => (
                <li
                  key={brand.id}
                  className={`grid cursor-pointer gap-2 rounded-lg border border-transparent px-1 py-3 ${rowHover}`}
                  onClick={(event) => openBrand(event, brand.id)}
                >
                  <BrandHeading
                    brand={brand}
                    checked={selected.includes(brand.id)}
                    disabled={atLimit && !selected.includes(brand.id)}
                    onToggle={() => toggle(brand.id)}
                  />
                  <dl className="grid grid-cols-3 gap-2">
                    {metrics.map((metric) => (
                      <div key={metric.key}>
                        <dt className="text-[10px] font-medium uppercase tracking-wide text-muted">
                          {metric.label}
                        </dt>
                        <dd className="mt-0.5">
                          <FormattedLength value={brand[metric.key]} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-[11px] leading-4 text-muted">{brand.shrinkage}</p>
                  <ShopLink brand={brand} />
                </li>
              ))}
            </ul>

            <div className="hidden lg:block">
              <table className="w-full border-separate border-spacing-0 text-left">
                <caption className="sr-only">
                  XXXXL measurements by brand. Lengths use the unit selected in the header. Tags may read 4XL.
                </caption>
                <thead>
                  <tr className="text-[11px] font-medium uppercase tracking-wide text-muted">
                    <th scope="col" className={`px-2 py-2 ${stickyHead}`}>
                      <span className="sr-only">Compare</span>
                    </th>
                    <th scope="col" className={`px-3 py-2 ${stickyHead}`}>
                      Brand
                    </th>
                    <th scope="col" className={`px-3 py-2 ${stickyHead}`}>
                      Fit
                    </th>
                    {metrics.map((metric) => (
                      <th key={metric.key} scope="col" className={`px-3 py-2 text-right ${stickyHead}`}>
                        {metric.label}
                      </th>
                    ))}
                    <th scope="col" className={`px-3 py-2 ${stickyHead}`}>
                      Shop
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((brand) => {
                    const checked = selected.includes(brand.id);
                    return (
                      <tr
                        key={brand.id}
                        className="brand-row cursor-pointer"
                        onClick={(event) => openBrand(event, brand.id)}
                      >
                        <td className="px-2 py-2.5">
                          <CompareBox
                            brand={brand}
                            checked={checked}
                            disabled={atLimit && !checked}
                            onToggle={() => toggle(brand.id)}
                          />
                        </td>
                        <th scope="row" className="px-3 py-2.5 text-left">
                          <BrandIdentity brand={brand} />
                        </th>
                        <td className="px-3 py-2.5">
                          <FitBadge fit={brand.fit} />
                        </td>
                        {metrics.map((metric) => (
                          <td key={metric.key} className="px-3 py-2.5 text-right">
                            <FormattedLength value={brand[metric.key]} />
                          </td>
                        ))}
                        <td className="px-3 py-2.5">
                          <ShopLink brand={brand} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function BrandHeading({
  brand,
  checked,
  disabled,
  onToggle,
}: {
  brand: Brand;
  checked: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-2">
        <CompareBox brand={brand} checked={checked} disabled={disabled} onToggle={onToggle} />
        <BrandIdentity brand={brand} className="min-w-0" />
      </div>
      <FitBadge fit={brand.fit} />
    </div>
  );
}

function BrandIdentity({ brand, className }: { brand: Brand; className?: string }) {
  return (
    <span className={className ?? "block"}>
      <BrandLink brand={brand} />
      <span className="mt-1 flex flex-wrap gap-1">
        <span className="inline-flex items-center rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold tracking-tight text-slate-100 ring-1 ring-slate-700/80">
          {measurementKind(brand)}
        </span>
        <span className="inline-flex items-center rounded-full bg-slate-800/80 px-2 py-0.5 text-[10px] font-semibold tracking-tight text-slate-100 ring-1 ring-slate-700/80">
          {sizeLabelList(brand).join(" / ")}
        </span>
      </span>
      <span className="mt-0.5 block text-[11px] font-normal text-muted">{brand.product}</span>
    </span>
  );
}

function BrandLink({ brand, className }: { brand: Brand; className?: string }) {
  return (
    <Link
      href={`/brands/${brand.id}`}
      className={
        className ??
        "text-sm font-medium text-ink underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      }
    >
      {brand.name}
    </Link>
  );
}

function CompareBox({
  brand,
  checked,
  disabled,
  onToggle,
}: {
  brand: Brand;
  checked: boolean;
  disabled: boolean;
  onToggle: () => void;
}) {
  return (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={onToggle}
      aria-label={`Compare ${brand.name}`}
      className="mt-0.5 size-4 shrink-0 accent-accent disabled:opacity-40"
    />
  );
}

function ShopLink({ brand }: { brand: Brand }) {
  return (
    <a
      href={brand.searchUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[11px] font-semibold text-accent underline-offset-2 hover:underline"
    >
      XXXXL search
    </a>
  );
}
