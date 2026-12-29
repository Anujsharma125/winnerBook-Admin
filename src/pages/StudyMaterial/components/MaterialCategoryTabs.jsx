const MATERIAL_TABS = [
  "All Material",
  "Notes",
  "PDFs",
  "Books",
  "Other"
];
function MaterialCategoryTabs({
  activeTab,
  onTabChange,
  className = ""
}) {
  return <div
    role="tablist"
    aria-label="Study material categories"
    className={`mb-5 flex flex-wrap items-center gap-2 ${className}`}
  >
      {MATERIAL_TABS.map((tab) => {
    const isActive = activeTab === tab;
    return <button
      key={tab}
      type="button"
      role="tab"
      aria-selected={isActive}
      onClick={() => onTabChange(tab)}
      className={`cursor-pointer rounded-[10px] px-4 py-2 text-[13px] font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${isActive ? "bg-[#2563eb] text-white shadow-[0_4px_12px_rgba(37,99,235,0.28)]" : "border border-[#e4ecf7] bg-white text-[#475569] hover:border-[#cbd9ee] hover:bg-[#f4f8ff] hover:text-[#0f254b]"}`}
    >
            {tab}
          </button>;
  })}
    </div>;
}
export {
  MaterialCategoryTabs
};
