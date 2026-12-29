import { CalendarDays } from "lucide-react";
import { ANALYTICS_DATE_OPTIONS } from "../../../data/analyticsData";
function AnalyticsDateFilter({
  selectedRange,
  onRangeChange
}) {
  return <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-poppins text-[22px] font-bold leading-tight tracking-[-0.4px] text-[#0f254b] sm:text-[25px]">
          Reports &amp; Analytics
        </h1>
        <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#64748b]">
          Monitor platform performance, student growth and revenue.
        </p>
      </div>

      <label className="flex h-[42px] w-full shrink-0 items-center gap-2.5 rounded-[12px] border border-[#dce5f2] bg-white px-3.5 shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition duration-200 focus-within:border-[#2563eb] focus-within:ring-3 focus-within:ring-[#2563eb]/15 sm:w-auto">
        <CalendarDays
    size={16}
    strokeWidth={2}
    className="shrink-0 text-[#2563eb]"
    aria-hidden="true"
  />
        <select
    value={selectedRange}
    onChange={(e) => onRangeChange(e.target.value)}
    aria-label="Select analytics date range"
    className="w-full cursor-pointer bg-transparent text-[13px] font-semibold text-[#0f254b] focus:outline-none sm:w-auto"
  >
          {ANALYTICS_DATE_OPTIONS.map((option) => <option key={option} value={option}>
              {option}
            </option>)}
        </select>
      </label>
    </div>;
}
export {
  AnalyticsDateFilter
};
