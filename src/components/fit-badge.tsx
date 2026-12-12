import type { Fit } from "@/lib/sizes";

const badges: Record<Fit, { label: string; className: string }> = {
  "true-to-size": {
    label: "True to Size",
    className: "border border-emerald-200/80 bg-emerald-50/90 text-emerald-700",
  },
  "runs-small": {
    label: "Runs Small",
    className: "border border-amber-200/80 bg-amber-50/90 text-amber-800",
  },
  "runs-large": {
    label: "Runs Large",
    className: "border border-indigo-200/80 bg-indigo-50/90 text-indigo-700",
  },
  "asian-sizing": {
    label: "Asian Sizing",
    className: "border border-amber-200/80 bg-amber-50/90 text-amber-800",
  },
};

export function FitBadge({ fit }: { fit: Fit }) {
  const badge = badges[fit];

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] ${badge.className}`}
    >
      {badge.label}
    </span>
  );
}
