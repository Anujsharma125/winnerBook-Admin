import { useEffect } from "react";
import { Receipt, X } from "lucide-react";
import { OrderStatusBadge } from "./OrderStatusBadge";
function OrderDetailModal({ order, onClose }) {
  useEffect(() => {
    if (!order) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [order, onClose]);
  if (!order) return null;
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="order-detail-title"
    onClick={onClose}
  >
      <div
    className="w-full max-w-[440px] rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-[10px] bg-[#eef5ff] text-[#2563eb] ring-1 ring-[#bfdbfe]/80">
              <Receipt size={18} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h2
    id="order-detail-title"
    className="font-poppins text-[17px] font-bold text-[#0f254b]"
  >
                Order {order.orderId}
              </h2>
              <p className="text-[12px] text-[#64748b]">{order.date}</p>
            </div>
          </div>

          <button
    type="button"
    onClick={onClose}
    aria-label="Close modal"
    className="grid size-8 cursor-pointer place-items-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
            <X size={18} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>

        <dl className="divide-y divide-[#eef2f8] rounded-[14px] border border-[#e4ecf7] bg-[#f9fbff] px-4 py-1 text-[13px]">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Student</dt>
            <dd className="text-right font-semibold text-[#0f254b]">
              {order.studentName}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Email</dt>
            <dd className="text-right font-medium text-[#1e355d]">
              {order.studentEmail}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Course / Test Series</dt>
            <dd className="text-right font-semibold text-[#0f254b]">
              {order.courseOrSeries}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Payment Method</dt>
            <dd className="text-right font-medium text-[#1e355d]">
              {order.paymentMethod}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Amount</dt>
            <dd className="text-right font-bold text-[#0f254b] tabular-nums">
              {order.amount}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Status</dt>
            <dd>
              <OrderStatusBadge status={order.status} />
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex justify-end">
          <button
    type="button"
    onClick={onClose}
    className="cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#f8faff] hover:text-[#0f254b]"
  >
            Close
          </button>
        </div>
      </div>
    </div>;
}
export {
  OrderDetailModal
};
