import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  MoreVertical,
  RefreshCw,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  getPurchaseDetails,
  getPurchaseRefunds,
  getPurchases,
  getPurchaseStats,
  getRefundDetails,
  getRefunds,
  getRefundStats,
  initiateRefund,
} from "../../services/purchaseService";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function OrdersPaymentsPage() {
  const [tab, setTab] = useState("purchases"); // 'purchases' | 'refunds'
  const [purchases, setPurchases] = useState([]);
  const [refunds, setRefunds] = useState([]);
  const [pStats, setPStats] = useState(null);
  const [rStats, setRStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openMenuId, setOpenMenuId] = useState(null);

  const [detailModal, setDetailModal] = useState(null);
  const [refundTarget, setRefundTarget] = useState(null);
  const [refundAmount, setRefundAmount] = useState("");
  const [refundReason, setRefundReason] = useState("Admin initiated refund");
  const [refunding, setRefunding] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [openMenuId]);

  const loadStats = useCallback(async () => {
    const [ps, rs] = await Promise.allSettled([getPurchaseStats(), getRefundStats()]);
    if (ps.status === "fulfilled") setPStats(ps.value);
    if (rs.status === "fulfilled") setRStats(rs.value);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (tab === "purchases") {
        const { items, pagination } = await getPurchases({
          page,
          limit: 10,
          search: searchQuery,
          paymentStatus: statusFilter,
        });
        setPurchases(items);
        setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      } else {
        const { items, pagination } = await getRefunds({
          page,
          limit: 10,
          refundStatus: statusFilter,
        });
        setRefunds(items);
        setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      }
    } catch (err) {
      setError(err.message || "Failed to load records");
    } finally {
      setLoading(false);
    }
  }, [tab, page, searchQuery, statusFilter]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    const t = window.setTimeout(loadData, 200);
    return () => window.clearTimeout(t);
  }, [loadData]);

  const handleViewPurchase = async (order) => {
    const orderId = order.orderId || order.id || order._id;
    try {
      const [details, history] = await Promise.allSettled([
        getPurchaseDetails(orderId),
        getPurchaseRefunds(orderId),
      ]);
      setDetailModal({
        title: `Order ${orderId}`,
        data: details.status === "fulfilled" ? details.value : order,
        refunds: history.status === "fulfilled" ? history.value : [],
      });
    } catch {
      setDetailModal({ title: `Order ${orderId}`, data: order, refunds: [] });
    }
  };

  const handleViewRefund = async (ref) => {
    const refundId = ref.refundId || ref.id || ref._id;
    try {
      const fresh = await getRefundDetails(refundId);
      setDetailModal({ title: `Refund ${refundId}`, data: fresh });
    } catch {
      setDetailModal({ title: `Refund ${refundId}`, data: ref });
    }
  };

  const handleInitiateRefund = async (e) => {
    e.preventDefault();
    if (!refundTarget) return;
    const orderId = refundTarget.orderId || refundTarget.id || refundTarget._id;
    setRefunding(true);
    setError("");
    try {
      await initiateRefund(orderId, {
        amount: refundAmount.trim() ? Number(refundAmount) : undefined,
        reason: refundReason,
      });
      setRefundTarget(null);
      setRefundAmount("");
      showToast("Refund initiated successfully");
      loadData();
      loadStats();
    } catch (err) {
      setError(err.message || "Refund initiation failed");
    } finally {
      setRefunding(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} /> {toast}
        </div>
      ) : null}

      {/* Stats */}
      <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-4 shadow-xs">
          <p className="text-[12px] font-semibold text-[#64748b]">Total Revenue</p>
          <p className="mt-1 font-poppins text-[22px] font-bold text-[#0f254b]">
            ₹{Number(pStats?.totalRevenue ?? 0).toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-4 shadow-xs">
          <p className="text-[12px] font-semibold text-[#64748b]">Paid Orders</p>
          <p className="mt-1 font-poppins text-[22px] font-bold text-emerald-600">
            {pStats?.paidOrders ?? pStats?.totalPurchases ?? 0}
          </p>
        </div>
        <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-4 shadow-xs">
          <p className="text-[12px] font-semibold text-[#64748b]">Total Refunds</p>
          <p className="mt-1 font-poppins text-[22px] font-bold text-amber-600">
            {rStats?.totalRefunds ?? 0}
          </p>
        </div>
        <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-4 shadow-xs">
          <p className="text-[12px] font-semibold text-[#64748b]">Refunded Amount</p>
          <p className="mt-1 font-poppins text-[22px] font-bold text-red-600">
            ₹{Number(rStats?.totalRefundedAmount ?? 0).toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Tabs & Filters */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#dce5f2] bg-white p-1">
          <button
            type="button"
            onClick={() => {
              setTab("purchases");
              setPage(1);
              setStatusFilter("all");
            }}
            className={`cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold ${
              tab === "purchases" ? "bg-[#2563eb] text-white" : "text-[#475569]"
            }`}
          >
            Orders &amp; Purchases
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("refunds");
              setPage(1);
              setStatusFilter("all");
            }}
            className={`cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold ${
              tab === "refunds" ? "bg-[#2563eb] text-white" : "text-[#475569]"
            }`}
          >
            Refunds
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {tab === "purchases" ? (
            <label className="flex h-10 items-center gap-2 rounded-xl border border-[#dce5f2] bg-white px-3">
              <Search size={15} className="text-[#7b8ca8]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setPage(1);
                  setSearchQuery(e.target.value);
                }}
                placeholder="Search order ID..."
                className="w-44 bg-transparent text-[13px] focus:outline-none"
              />
            </label>
          ) : null}

          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
            className="h-10 rounded-xl border border-[#dce5f2] bg-white px-3 text-[13px] font-semibold text-[#0f254b]"
          >
            <option value="all">All Status</option>
            {tab === "purchases" ? (
              <>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </>
            ) : (
              <>
                <option value="processed">Processed</option>
                <option value="processing">Processing</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </>
            )}
          </select>

          <button
            type="button"
            onClick={() => {
              loadData();
              loadStats();
            }}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold text-[#334e7b]"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
        </div>
      </div>

      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} /> <span>{error}</span>
        </div>
      ) : null}

      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16">
          <Loader2 size={28} className="animate-spin text-[#2563eb]" />
        </div>
      ) : tab === "purchases" ? (
        <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Order ID</th>
                  <th className="px-4 py-3.5">Student</th>
                  <th className="px-4 py-3.5">Test Series</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Payment</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {purchases.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-[#64748b]">
                      No orders found.
                    </td>
                  </tr>
                ) : (
                  purchases.map((p) => {
                    const id = p.orderId || p.id || p._id;
                    const menuOpen = openMenuId === id;
                    return (
                      <tr key={id} className="hover:bg-[#f8fbff]">
                        <td className="px-5 py-3.5 font-mono text-[12.5px] font-semibold text-[#0f254b]">
                          {p.orderId || id}
                        </td>
                        <td className="px-4 py-3.5">
                          {p.studentId?.name || p.student?.name || "—"}
                        </td>
                        <td className="px-4 py-3.5">
                          {p.testSeriesId?.name || p.testSeries?.name || "—"}
                        </td>
                        <td className="px-4 py-3.5 font-bold text-[#0f254b]">
                          ₹{p.finalAmount ?? p.payableAmount ?? p.amount ?? 0}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1d4ed8] capitalize">
                            {p.paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                          {formatDate(p.createdAt)}
                        </td>
                        <td className="relative px-5 py-3.5 text-right">
                          <div
                            className="relative inline-block"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => setOpenMenuId(menuOpen ? null : id)}
                              className="grid size-8 cursor-pointer place-items-center rounded-lg border border-[#e3eaf5] bg-white"
                            >
                              <MoreVertical size={16} />
                            </button>
                            {menuOpen ? (
                              <div className="absolute right-0 z-30 mt-1.5 w-[170px] rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-xl">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    handleViewPurchase(p);
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                                >
                                  <Eye size={14} className="text-[#64748b]" /> View Details
                                </button>
                                {p.paymentStatus === "paid" ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setOpenMenuId(null);
                                      setRefundTarget(p);
                                    }}
                                    className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-semibold text-amber-700 hover:bg-amber-50"
                                  >
                                    <RotateCcw size={14} /> Initiate Refund
                                  </button>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Refund ID</th>
                  <th className="px-4 py-3.5">Order ID</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {refunds.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-[#64748b]">
                      No refunds found.
                    </td>
                  </tr>
                ) : (
                  refunds.map((r) => (
                    <tr key={r.refundId || r._id} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3.5 font-mono text-[12.5px] font-semibold">
                        {r.refundId || r._id}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-[12.5px]">
                        {r.orderId || "—"}
                      </td>
                      <td className="px-4 py-3.5 font-bold">
                        ₹{r.totalRefundAmount ?? r.amount ?? 0}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11.5px] font-semibold text-amber-700 capitalize">
                          {r.refundStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                        {formatDate(r.createdAt)}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleViewRefund(r)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 text-[12px] font-semibold"
                        >
                          <Eye size={14} /> View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e4ecf7] bg-white px-4 py-3 text-[13px] text-[#475569]">
        <span>
          Page <strong>{page}</strong> of <strong>{totalPages}</strong>
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold disabled:opacity-50"
          >
            <ChevronLeft size={15} /> Prev
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold disabled:opacity-50"
          >
            Next <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* Details Modal */}
      {detailModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[560px] rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
                {detailModal.title}
              </h3>
              <button
                type="button"
                onClick={() => setDetailModal(null)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <pre className="max-h-80 overflow-auto rounded-xl bg-[#f8faff] p-4 text-[12px] text-[#0f254b]">
              {JSON.stringify(detailModal, null, 2)}
            </pre>
          </div>
        </div>
      ) : null}

      {/* Initiate Refund Modal */}
      {refundTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
                Initiate Refund
              </h3>
              <button
                type="button"
                onClick={() => setRefundTarget(null)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleInitiateRefund} className="space-y-4">
              <div>
                <label className="mb-1 block text-[12.5px] font-semibold">
                  Refund Amount (leave blank for full refund)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  placeholder="Optional partial amount"
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2 text-[13px]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[12.5px] font-semibold">Reason</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2 text-[13px]"
                />
              </div>
              <div className="flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setRefundTarget(null)}
                  className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={refunding}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-[13px] font-semibold text-white"
                >
                  {refunding ? <Loader2 size={14} className="animate-spin" /> : null}
                  Confirm Refund
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export { OrdersPaymentsPage };
