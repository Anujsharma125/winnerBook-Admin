const STATUS_STYLES = {
  Published: "bg-[#e8faef] text-[#15803d] ring-1 ring-[#bbf7d0]/80",
  Draft: "bg-[#fff7e0] text-[#b45309] ring-1 ring-[#fde68a]/85"
};
function TestSeriesStatusBadge({
  status,
  className = ""
}) {
  return <span
    className={`inline-flex min-w-[82px] items-center justify-center rounded-full px-3 py-1 text-[12px] font-semibold leading-none ${STATUS_STYLES[status]} ${className}`}
  >
      {status}
    </span>;
}
export {
  TestSeriesStatusBadge
};
