import { useId } from "react";

interface GrowthChartProps {
  values: number[];
  labels: string[];
  formatValue: (value: number) => string;
}

const WIDTH = 640;
const HEIGHT = 260;
const PADDING = { top: 24, right: 16, bottom: 32, left: 16 };

function buildSmoothPath(points: { x: number; y: number }[]) {
  const first = points[0];

  if (!first) return "";

  let path = `M ${first.x} ${first.y}`;

  for (let index = 1; index < points.length; index++) {
    const previous = points[index - 1]!;
    const point = points[index]!;
    const midX = (previous.x + point.x) / 2;

    path += ` C ${midX} ${previous.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }

  return path;
}

export function GrowthChart({ values, labels, formatValue }: GrowthChartProps) {
  const gradientId = useId();
  const max = Math.max(...values, 1) * 1.15;
  const innerWidth = WIDTH - PADDING.left - PADDING.right;
  const innerHeight = HEIGHT - PADDING.top - PADDING.bottom;
  const step = values.length > 1 ? innerWidth / (values.length - 1) : innerWidth;

  const points = values.map((value, index) => ({
    x: PADDING.left + index * step,
    y: PADDING.top + innerHeight - (value / max) * innerHeight,
  }));

  const linePath = buildSmoothPath(points);
  const lastPoint = points[points.length - 1];
  const baseline = PADDING.top + innerHeight;
  const areaPath = lastPoint ? `${linePath} L ${lastPoint.x} ${baseline} L ${PADDING.left} ${baseline} Z` : "";
  const lastValue = values[values.length - 1] ?? 0;

  return (
    <div dir="ltr" className="relative">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-auto w-full overflow-visible" role="img" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" className="chart-stop-strong" />
            <stop offset="100%" className="chart-stop-soft" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((ratio) => (
          <line
            key={ratio}
            x1={PADDING.left}
            x2={WIDTH - PADDING.right}
            y1={PADDING.top + innerHeight * (1 - ratio)}
            y2={PADDING.top + innerHeight * (1 - ratio)}
            className="stroke-border"
            strokeDasharray="2 6"
          />
        ))}

        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path d={linePath} className="fill-none stroke-foreground" strokeWidth="2.25" strokeLinecap="round" />

        {lastPoint ? (
          <g>
            <circle cx={lastPoint.x} cy={lastPoint.y} r="9" className="fill-lavender" />
            <circle cx={lastPoint.x} cy={lastPoint.y} r="4.5" className="fill-foreground" />
          </g>
        ) : null}

        {labels.map((label, index) => (
          <text
            key={label}
            x={PADDING.left + index * step}
            y={HEIGHT - 8}
            textAnchor="middle"
            className="fill-muted-foreground text-[11px]"
          >
            {label}
          </text>
        ))}
      </svg>

      {lastPoint ? (
        <span
          className="absolute -translate-x-full -translate-y-full rounded-lg bg-foreground px-2.5 py-1 text-xs font-medium whitespace-nowrap text-background tabular-nums"
          style={{ left: `${(lastPoint.x / WIDTH) * 100}%`, top: `calc(${(lastPoint.y / HEIGHT) * 100}% - 12px)` }}
        >
          {formatValue(lastValue)}
        </span>
      ) : null}
    </div>
  );
}
