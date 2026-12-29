import { useState } from "react";
const MAX_STUDENTS = 1e3;
const Y_AXIS_LABELS = [1e3, 750, 500, 250, 0];
function StudentGrowthChart({
  data,
  title = "Student Growth",
  description = "New student registrations over time."
}) {
  const [hoveredMonth, setHoveredMonth] = useState(null);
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
          Registrations
        </span>
      </div>

      <div className="flex gap-3 pt-4">
        {
    /* Y-Axis Scale */
  }
        <div
    className="flex h-[200px] shrink-0 flex-col justify-between pb-6 text-right text-[10.5px] font-medium text-[#64748b] tabular-nums"
    aria-hidden="true"
  >
          {Y_AXIS_LABELS.map((tick) => <span key={tick}>{tick}</span>)}
        </div>

        {
    /* Bars + Gridlines */
  }
        <div className="relative flex-1">
          <div
    className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between"
    aria-hidden="true"
  >
            {Y_AXIS_LABELS.map((tick) => <div
    key={tick}
    className={`w-full border-t ${tick === 0 ? "border-[#dce5f2]" : "border-dashed border-[#eef2f8]"}`}
  />)}
          </div>

          <div
    className="relative flex h-[200px] items-end justify-between gap-1.5 pb-6 sm:gap-2.5"
    role="img"
    aria-label="Monthly student registrations bar chart"
  >
            {data.map((item) => {
    const heightPct = Math.min(
      100,
      Math.max(4, item.value / MAX_STUDENTS * 100)
    );
    const isActive = hoveredMonth === item.month;
    return <div
      key={item.month}
      className="group relative flex h-full flex-1 flex-col items-center justify-end"
    >
                  {isActive ? <div className="pointer-events-none absolute -top-8 z-10 rounded-md bg-[#0f254b] px-2 py-1 text-[11px] font-semibold whitespace-nowrap text-white shadow-md">
                      {item.month}: {item.value}
                    </div> : null}

                  <button
      type="button"
      aria-label={`${item.month}: ${item.value} new students`}
      onMouseEnter={() => setHoveredMonth(item.month)}
      onMouseLeave={() => setHoveredMonth(null)}
      onFocus={() => setHoveredMonth(item.month)}
      onBlur={() => setHoveredMonth(null)}
      style={{ height: `${heightPct}%` }}
      className="w-full max-w-[26px] cursor-pointer rounded-t-[6px] bg-[linear-gradient(180deg,#3b82f6_0%,#1d4ed8_100%)] transition-all duration-200 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
    />

                  <span
      className={`absolute -bottom-6 text-[10.5px] font-medium ${isActive ? "font-bold text-[#0f254b]" : "text-[#64748b]"}`}
    >
                    {item.month}
                  </span>
                </div>;
  })}
          </div>
        </div>
      </div>
    </section>;
}
export {
  StudentGrowthChart
};
