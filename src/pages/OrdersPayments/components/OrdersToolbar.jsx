import { Calendar, Search, X } from "lucide-react";
import { ORDER_DATE_RANGES } from "../../../data/ordersData";
function OrdersToolbar({
  searchQuery,
  dateRangeId,
  onSearchChange,
  onDateRangeChange
}) {
  return <div className="mb-5 space-y-5">
      {
    /* Page Header */
  }
      <div>
        <h1 className="font-poppins text-[22px] font-bold leading-tight tracking-[-0.4px] text-[#0f254b] sm:text-[25px]">
          Orders &amp; Payments
        </h1>
        <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#64748b]">
          View test series/course purchases and payment details.
        </p>
      </div>

      {
    /* Search & Date Range Toolbar */
  }
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <label className="flex h-[44px] w-full items-center gap-2.5 rounded-[12px] border border-[#dce5f2] bg-white px-3.5 shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition duration-200 focus-within:border-[#2563eb] focus-within:ring-3 focus-within:ring-[#2563eb]/15 md:max-w-[420px]">
          <Search
    size={16}
    strokeWidth={2}
    className="shrink-0 text-[#7b8ca8]"
    aria-hidden="true"
  />
          <input
    type="search"
    value={searchQuery}
    onChange={(e) => onSearchChange(e.target.value)}
    placeholder="Search by order ID, student or course..."
    aria-label="Search by order ID, student or course"
    className="w-full min-w-0 bg-transparent text-[13px] text-[#0f254b] placeholder:text-[#7c8da8] focus:outline-none"
  />
          {searchQuery ? <button
    type="button"
    onClick={() => onSearchChange("")}
    aria-label="Clear search"
    className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-[#7b8ca8] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
              <X size={14} strokeWidth={2.2} aria-hidden="true" />
            </button> : null}
        </label>

        {
    /* Date Range Selector */
  }
        <label className="flex h-[44px] w-full shrink-0 items-center gap-2.5 rounded-[12px] border border-[#dce5f2] bg-white px-3.5 shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition duration-200 focus-within:border-[#2563eb] focus-within:ring-3 focus-within:ring-[#2563eb]/15 md:w-auto">
          <Calendar
    size={16}
    strokeWidth={2}
    className="shrink-0 text-[#2563eb]"
    aria-hidden="true"
  />
          <select
    value={dateRangeId}
    onChange={(e) => onDateRangeChange(e.target.value)}
    aria-label="Filter orders by date range"
    className="w-full cursor-pointer bg-transparent text-[13px] font-medium text-[#0f254b] focus:outline-none md:w-auto"
  >
            {ORDER_DATE_RANGES.map((range) => <option key={range.id} value={range.id}>
                {range.label}
              </option>)}
          </select>
        </label>
      </div>
    </div>;
}
export {
  OrdersToolbar
};
