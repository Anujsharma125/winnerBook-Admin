const TYPE_STYLES = {
  PDF: "bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]/80",
  Book: "bg-[#eef5ff] text-[#1d6ce0] ring-1 ring-[#bfdbfe]/80",
  Notes: "bg-[#fff7e0] text-[#b45309] ring-1 ring-[#fde68a]/85",
  Other: "bg-[#f4efff] text-[#7c3aed] ring-1 ring-[#ddd6fe]/80"
};
function MaterialTypeBadge({
  type,
  className = ""
}) {
  return <span
    className={`inline-flex min-w-[64px] items-center justify-center rounded-full px-2.5 py-1 text-[12px] font-semibold leading-none ${TYPE_STYLES[type]} ${className}`}
  >
      {type}
    </span>;
}
export {
  MaterialTypeBadge
};
