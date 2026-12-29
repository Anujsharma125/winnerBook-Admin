import { Eye } from "lucide-react";
import { OrderStatusBadge } from "./OrderStatusBadge";
function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
function OrderRow({ order, onViewOrder }) {
  return <tr className="transition-colors duration-150 hover:bg-[#f7faff]">
      <td className="py-3.5 pl-4 pr-3 align-middle whitespace-nowrap text-[13.5px] font-semibold text-[#0f254b] tabular-nums">
        {order.orderId}
      </td>

      <td className="px-3.5 py-3.5 align-middle">
        <div className="flex items-center gap-2.5">
          <span
    className="grid size-8 shrink-0 place-items-center rounded-full bg-[linear-gradient(145deg,#eef5ff_0%,#dceaff_100%)] text-[11px] font-bold text-[#1d6ce0] ring-1 ring-[#bfdbfe]/80"
    aria-hidden="true"
  >
            {getInitials(order.studentName)}
          </span>
          <span className="text-[13.5px] font-medium text-[#0f254b]">
            {order.studentName}
          </span>
        </div>
      </td>

      <td className="px-3.5 py-3.5 align-middle text-[13.5px] font-medium text-[#1e355d]">
        {order.courseOrSeries}
      </td>

      <td className="px-3.5 py-3.5 align-middle whitespace-nowrap text-[13.5px] font-bold text-[#0f254b] tabular-nums">
        {order.amount}
      </td>

      <td className="px-3.5 py-3.5 align-middle whitespace-nowrap text-[13px] font-medium text-[#475569]">
        {order.date}
      </td>

      <td className="px-3.5 py-3.5 text-center align-middle">
        <OrderStatusBadge status={order.status} />
      </td>

      <td className="py-3.5 pl-3.5 pr-4 align-middle text-right">
        <button
    type="button"
    onClick={() => onViewOrder(order)}
    aria-label={`View details for order ${order.orderId}`}
    className="inline-grid size-8 cursor-pointer place-items-center rounded-lg text-[#2563eb] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
          <Eye size={16} strokeWidth={2} aria-hidden="true" />
        </button>
      </td>
    </tr>;
}
export {
  OrderRow
};
