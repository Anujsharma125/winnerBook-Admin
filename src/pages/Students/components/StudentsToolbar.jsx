import { Plus, Search, X } from "lucide-react";
function StudentsToolbar({
  searchQuery,
  onSearchChange,
  onAddStudentClick,
  selectedCount = 0,
  totalCount = 0
}) {
  return <div className="mb-5 space-y-5">
      {
    /* Page Header */
  }
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-poppins text-[22px] font-bold leading-tight tracking-[-0.4px] text-[#0f254b] sm:text-[25px]">
            Students Management
          </h1>
          <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#64748b]">
            View, manage and track all registered students.
          </p>
        </div>

        <button
    type="button"
    onClick={onAddStudentClick}
    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] hover:shadow-[0_10px_22px_rgba(37,99,235,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
          <Plus size={17} strokeWidth={2.4} aria-hidden="true" />
          <span>Add Student</span>
        </button>
      </div>

      {
    /* Search Section */
  }
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex h-[44px] w-full items-center gap-2.5 rounded-[12px] border border-[#dce5f2] bg-white px-3.5 shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition duration-200 focus-within:border-[#2563eb] focus-within:ring-3 focus-within:ring-[#2563eb]/15 sm:w-[360px] md:w-[400px]">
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
    placeholder="Search by name, email or mobile..."
    aria-label="Search by name, email or mobile"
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

        {selectedCount > 0 ? <p className="text-[12.5px] font-medium text-[#475569]">
            <span className="font-semibold text-[#0f254b]">{selectedCount}</span>{" "}
            of {totalCount} selected
          </p> : null}
      </div>
    </div>;
}
export {
  StudentsToolbar
};
