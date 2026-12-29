import { useState } from "react";
const CHART_WIDTH = 640;
const CHART_HEIGHT = 240;
const PAD_LEFT = 48;
const PAD_RIGHT = 20;
const PAD_TOP = 18;
const PAD_BOTTOM = 32;
const MAX_VALUE = 8e4;
const Y_TICKS = [0, 2e4, 4e4, 6e4, 8e4];
function buildSmoothPath(points) {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}
function RevenueChart({
  data,
  title = "Revenue Overview",
  description = "Revenue performance over time."
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const plotWidth = CHART_WIDTH - PAD_LEFT - PAD_RIGHT;
  const plotHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;
  const coordinates = data.map((point, index) => {
    const xRatio = data.length > 1 ? index / (data.length - 1) : 0.5;
    const yRatio = Math.min(1, Math.max(0, point.value / MAX_VALUE));
    return {
      ...point,
      x: PAD_LEFT + xRatio * plotWidth,
      y: PAD_TOP + (1 - yRatio) * plotHeight
    };
  });
  const linePath = buildSmoothPath(coordinates);
  const areaPath = coordinates.length > 0 ? `${linePath} L ${coordinates[coordinates.length - 1].x.toFixed(2)} ${(PAD_TOP + plotHeight).toFixed(2)} L ${coordinates[0].x.toFixed(2)} ${(PAD_TOP + plotHeight).toFixed(2)} Z` : "";
  const activePoint = hoveredIndex !== null ? coordinates[hoveredIndex] ?? null : null;
  return <section
    aria-label={title}
    className="flex flex-col rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
            {title}
          </h2>
          <p className="mt-0.5 text-[12.5px] font-normal text-[#64748b]">
            {description}
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eef5ff] px-2.5 py-1 text-[11.5px] font-semibold text-[#1d6ce0]">
          <span className="size-2 rounded-full bg-[#2563eb]" aria-hidden="true" />
          Revenue (₹)
        </span>
      </div>

      <div className="relative w-full">
        {activePoint ? <div
    className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-[#0f254b] px-2.5 py-1.5 text-[11.5px] font-semibold whitespace-nowrap text-white shadow-md"
    style={{
      left: `${Math.min(88, Math.max(12, activePoint.x / CHART_WIDTH * 100))}%`,
      top: `${Math.max(10, activePoint.y / CHART_HEIGHT * 100 - 4)}%`
    }}
  >
            {activePoint.month}: ₹{activePoint.value.toLocaleString("en-IN")}
          </div> : null}

        <svg
    viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
    className="h-auto w-full overflow-visible"
    role="img"
    aria-label="Monthly revenue line chart"
  >
          <defs>
            <linearGradient id="revenue-area-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {
    /* Horizontal Gridlines & Y-Axis Labels */
  }
          {Y_TICKS.map((tick) => {
    const y = PAD_TOP + (1 - tick / MAX_VALUE) * plotHeight;
    const label = tick === 0 ? "\u20B90" : `\u20B9${tick / 1e3}k`;
    return <g key={tick}>
                <line
      x1={PAD_LEFT}
      y1={y}
      x2={CHART_WIDTH - PAD_RIGHT}
      y2={y}
      stroke="#e9eff8"
      strokeDasharray={tick === 0 ? void 0 : "4 4"}
      strokeWidth="1"
    />
                <text
      x={PAD_LEFT - 10}
      y={y + 4}
      textAnchor="end"
      className="fill-[#64748b] text-[10.5px] font-medium"
    >
                  {label}
                </text>
              </g>;
  })}

          {
    /* Area Fill */
  }
          {areaPath ? <path d={areaPath} fill="url(#revenue-area-grad)" /> : null}

          {
    /* Smooth Line */
  }
          {linePath ? <path
    d={linePath}
    fill="none"
    stroke="#2563eb"
    strokeWidth="2.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  /> : null}

          {
    /* X-Axis Labels & Interactive Points */
  }
          {coordinates.map((point, index) => {
    const isActive = hoveredIndex === index;
    return <g key={point.month}>
                <text
      x={point.x}
      y={CHART_HEIGHT - 8}
      textAnchor="middle"
      className={`text-[10.5px] font-medium ${isActive ? "fill-[#0f254b] font-bold" : "fill-[#64748b]"}`}
    >
                  {point.month}
                </text>

                <circle
      cx={point.x}
      cy={point.y}
      r={isActive ? 5.5 : 3.5}
      fill={isActive ? "#1d4ed8" : "#ffffff"}
      stroke="#2563eb"
      strokeWidth={isActive ? 2.5 : 2}
      className="transition-all duration-150"
    />

                <circle
      cx={point.x}
      cy={point.y}
      r={14}
      fill="transparent"
      className="cursor-pointer"
      tabIndex={0}
      aria-label={`${point.month} revenue \u20B9${point.value.toLocaleString("en-IN")}`}
      onMouseEnter={() => setHoveredIndex(index)}
      onMouseLeave={() => setHoveredIndex(null)}
      onFocus={() => setHoveredIndex(index)}
      onBlur={() => setHoveredIndex(null)}
    />
              </g>;
  })}
        </svg>
      </div>
    </section>;
}
export {
  RevenueChart
};
