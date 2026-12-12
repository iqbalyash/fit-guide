"use client";

import Image from "next/image";
import Link from "next/link";
import { useTransition } from "react";
import { useUnit } from "@/context/unit-context";
import type { Unit } from "@/lib/units";

const links = [
  { href: "/#reverse-size-finder", label: "Size Finder" },
  { href: "/#brand-comparison", label: "Brand Charts" },
  { href: "/how-to-measure", label: "How to Measure" },
];

const units: { value: Unit; label: string }[] = [
  { value: "in", label: "IN" },
  { value: "cm", label: "CM" },
];

const glossy =
  "bg-gradient-to-b from-indigo-500 to-indigo-600 shadow-[0_1px_2px_rgba(15,23,42,0.2),inset_0_1px_0_rgba(255,255,255,0.25)]";

export function Navbar() {
  const { unit, setUnit } = useUnit();
  const [, startTransition] = useTransition();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 shadow-[0_1px_3px_rgba(15,23,42,0.03)] backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"
      />
      <div className="mx-auto grid h-16 w-full max-w-5xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 sm:gap-4 sm:px-4">
        <Link
          href="/"
          aria-label="Fit Guide"
          className="flex min-w-0 items-center gap-2 rounded-md text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Image
            src="/icon"
            alt=""
            width={28}
            height={28}
            priority
            unoptimized
            className="size-7 shrink-0 rounded-lg shadow-sm shadow-indigo-500/25"
          />
          <span className="hidden truncate text-sm font-semibold tracking-tight sm:inline">Fit Guide</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center justify-center gap-0.5 overflow-x-auto sm:gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 rounded-md px-1 py-1 text-[11px] font-medium whitespace-nowrap text-slate-600 transition-colors duration-200 ease-glide hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-2.5 sm:text-[13px]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div
          role="group"
          aria-label="Measurement unit"
          className="relative inline-grid h-8 min-w-[4.75rem] shrink-0 grid-cols-2 rounded-full border border-slate-200/80 bg-slate-100/80 p-0.5"
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full ${glossy} transition-transform duration-300 ease-glide ${
              unit === "cm" ? "translate-x-full" : "translate-x-0"
            }`}
          />
          {units.map((option) => {
            const active = unit === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => startTransition(() => setUnit(option.value))}
                className={
                  active
                    ? "relative z-10 h-7 rounded-full px-2 text-[11px] font-semibold tracking-wide text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    : "relative z-10 h-7 rounded-full px-2 text-[11px] font-semibold tracking-wide text-slate-500 transition-colors duration-200 ease-glide hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                }
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
