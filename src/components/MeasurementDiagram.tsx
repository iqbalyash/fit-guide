import { SvgLabel } from "@/components/svg-label";

const mono = "var(--font-jetbrains), ui-monospace, monospace";

const flatLabels = [
  "1. Pit-to-Pit (× 2 = Chest)",
  "2. Collar to Hem (Length)",
  "3. Flat Waist (× 2)",
] as const;

const bodyLabels = [
  "1. Fullest Chest / Bust",
  "2. Natural Waist (Above Navel)",
  "3. Hips (Widest Point)",
] as const;

export function FlatGarmentSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 448"
      width={360}
      height={448}
      role="img"
      aria-label="Flat t-shirt measured pit-to-pit, collar to hem, and flat waist"
      className={className ?? "h-auto w-full"}
    >
      <SvgLabel
        title="Flat garment measurement diagram"
        desc="Flat t-shirt. A dashed line 1 inch below the armholes is labeled 1, pit-to-pit, multiplied by 2 equals chest. A vertical dashed line from the high point shoulder to the hem is labeled 2, collar to hem length. A dotted line across the midsection is labeled 3, flat waist, multiplied by 2."
      />
      <defs>
        <ArrowMarker id="flat-arrow" color="#4F46E5" />
      </defs>
      <TeeShirt />
      <line
        x1="100"
        y1="126"
        x2="260"
        y2="126"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="1.75"
        strokeDasharray="5 3.5"
        strokeLinecap="round"
        markerStart="url(#flat-arrow)"
        markerEnd="url(#flat-arrow)"
      />
      <line
        x1="210"
        y1="60"
        x2="210"
        y2="306"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="1.75"
        strokeDasharray="5 3.5"
        strokeLinecap="round"
        markerStart="url(#flat-arrow)"
        markerEnd="url(#flat-arrow)"
      />
      <line
        x1="108"
        y1="210"
        x2="252"
        y2="210"
        fill="none"
        stroke="#4F46E5"
        strokeWidth="1.35"
        strokeDasharray="1.2 3.4"
        strokeLinecap="round"
        opacity="0.8"
        markerStart="url(#flat-arrow)"
        markerEnd="url(#flat-arrow)"
      />
      <NumberBadge n={1} x={112} y={100} />
      <NumberBadge n={2} x={218} y={42} />
      <NumberBadge n={3} x={228} y={186} />
      <CalloutLegend items={flatLabels} y={332} />
    </svg>
  );
}

export function BodyTapeSVG({ className }: { className?: string }) {
  const tapes = [
    { cy: 172, rx: 52, ry: 11, color: "#4F46E5" },
    { cy: 218, rx: 42, ry: 9, color: "#4F46E5" },
    { cy: 286, rx: 64, ry: 11, color: "#334155" },
  ] as const;

  return (
    <svg
      viewBox="0 0 360 448"
      width={360}
      height={448}
      role="img"
      aria-label="Body tape measurements at the chest, natural waist, and hips"
      className={className ?? "h-auto w-full"}
    >
      <SvgLabel
        title="Body tape measurement diagram"
        desc="Standing torso. A tape around the fullest chest or bust is labeled 1. A tape at the narrowest point above the navel is labeled 2, natural waist. A tape around the widest hips is labeled 3."
      />
      {tapes.map((tape) => (
        <TapeArc key={tape.cy} cx={180} {...tape} side="back" />
      ))}
      <Torso />
      {tapes.map((tape) => (
        <TapeArc key={`front-${tape.cy}`} cx={180} {...tape} side="front" />
      ))}
      <circle cx="180" cy="240" r="2.4" fill="#334155" />
      <NumberBadge n={1} x={246} y={160} />
      <NumberBadge n={2} x={236} y={204} />
      <NumberBadge n={3} x={250} y={274} />
      <CalloutLegend items={bodyLabels} y={332} />
    </svg>
  );
}

function TeeShirt() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path
        fill="#FFFFFF"
        stroke="#0F172A"
        strokeWidth="1.75"
        fillRule="evenodd"
        d="M150 60 C150 44 210 44 210 60 L252 78 Q322 58 334 80 Q344 100 326 118 L292 128 L260 114 L260 306 L100 306 L100 114 L68 128 L34 118 Q16 100 26 80 Q38 58 108 78 Z M162 64 C162 80 198 80 198 64 C198 54 162 54 162 64 Z"
      />
      <path d="M200 66 L240 86" fill="none" stroke="#94A3B8" strokeWidth="1.25" />
      <path d="M160 66 L120 86" fill="none" stroke="#94A3B8" strokeWidth="1.25" />
    </g>
  );
}

function Torso() {
  const left: ReadonlyArray<readonly [number, number]> = [
    [169, 72],
    [148, 90],
    [124, 110],
    [110, 138],
    [104, 176],
    [106, 214],
    [116, 240],
    [130, 252],
    [140, 242],
    [134, 210],
    [126, 174],
    [138, 152],
    [146, 148],
    [134, 172],
    [142, 198],
    [150, 218],
    [140, 250],
    [124, 280],
    [122, 304],
    [136, 326],
  ];
  const right = left.map(([x, y]) => [360 - x, y] as const).reverse();
  return (
    <g fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round">
      <path d={smoothClosed([...left, ...right])} />
      <circle cx="180" cy="48" r="24" />
    </g>
  );
}

function smoothClosed(points: ReadonlyArray<readonly [number, number]>) {
  const count = points.length;
  let path = `M ${points[0][0]} ${points[0][1]}`;
  for (let index = 0; index < count; index += 1) {
    const p0 = points[(index - 1 + count) % count];
    const p1 = points[index];
    const p2 = points[(index + 1) % count];
    const p3 = points[(index + 2) % count];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    path += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0]} ${p2[1]}`;
  }
  return `${path} Z`;
}

function TapeArc({
  cx,
  cy,
  rx,
  ry,
  color,
  side,
}: {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  color: string;
  side: "back" | "front";
}) {
  const sweep = side === "front" ? 1 : 0;
  const d = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 ${sweep} ${cx + rx} ${cy}`;
  if (side === "back") {
    return (
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeDasharray="2.5 3"
        opacity="0.8"
      />
    );
  }
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#FFFFFF" strokeWidth="6.5" />
      <path d={d} stroke={color} strokeWidth="3" />
    </g>
  );
}

function ArrowMarker({ id, color }: { id: string; color: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 8 8"
      refX="7"
      refY="4"
      markerWidth="7"
      markerHeight="7"
      orient="auto-start-reverse"
      markerUnits="userSpaceOnUse"
    >
      <path d="M0 0.5 L7.5 4 L0 7.5 Z" fill={color} />
    </marker>
  );
}

function NumberBadge({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="16" height="16" rx="4" fill="#F59E0B" />
      <text
        x="8"
        y="12"
        textAnchor="middle"
        fill="#0F172A"
        fontSize="10"
        fontWeight="700"
        fontFamily={mono}
        className="font-mono"
      >
        {n}
      </text>
    </g>
  );
}

function CalloutLegend({ items, y }: { items: readonly string[]; y: number }) {
  return (
    <g>
      {items.map((item, index) => (
        <g key={item} transform={`translate(8 ${y + index * 34})`}>
          <rect width="344" height="28" rx="6" fill="#FFFBEB" stroke="#F59E0B" />
          <text x="10" y="18" fill="#0F172A" fontSize="11" fontFamily={mono} className="font-mono">
            {item}
          </text>
        </g>
      ))}
    </g>
  );
}
