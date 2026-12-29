const STATUS_STYLES = {
  Success: "bg-[#e8faef] text-[#15803d] ring-1 ring-[#bbf7d0]/80",
  Failed: "bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]/85"
};
function OrderStatusBadge({
  status,
  className = ""
}) {
  return <span
    className={`inline-flex min-w-[74px] items-center justify-center rounded-full px-3 py-1 text-[12px] font-semibold leading-none ${STATUS_STYLES[status]} ${className}`}
  >
      {status}
    </span>;
}
export {
  OrderStatusBadge
};
