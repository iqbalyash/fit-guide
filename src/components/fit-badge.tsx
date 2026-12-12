import type { Fit } from "@/lib/sizes";

const badges: Record<Fit, { label: string; className: string }> = {
  "true-to-size": {
    label: "True to Size",
    className: "border border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
  },
  "runs-small": {
    label: "Runs Small",
    className: "border border-amber-500/30 bg-amber-500/15 text-amber-300",
  },
  "runs-large": {
    label: "Runs Large",
    className: "border border-sky-500/30 bg-sky-500/15 text-sky-300",
  },
  "asian-sizing": {
    label: "Asian Sizing",
    className: "border border-amber-500/30 bg-amber-500/15 text-amber-300",
  },
};

export function FitBadge({ fit }: { fit: Fit }) {
  const badge = badges[fit];

  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-tight shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${badge.className}`}
    >
      {badge.label}
    </span>
  );
}
