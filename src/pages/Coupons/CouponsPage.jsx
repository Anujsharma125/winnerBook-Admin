import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  TicketPercent,
  Trash2,
  X,
} from "lucide-react";
import {
  createCoupon,
  deleteCoupon,
  getCoupons,
  getCouponUsage,
  updateCoupon,
} from "../../services/couponService";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function CouponsPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [toast, setToast] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openMenuId, setOpenMenuId] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [usageModal, setUsageModal] = useState(null);

  // Form
  const [couponCode, setCouponCode] = useState("");
  const [description, setDescription] = useState("");
  const [discountType, setDiscountType] = useState("percentage");
  const [discountValue, setDiscountValue] = useState("10");
  const [maximumDiscountAmount, setMaximumDiscountAmount] = useState("");
  const [minimumPurchaseAmount, setMinimumPurchaseAmount] = useState("0");
  const [usageLimit, setUsageLimit] = useState("");
  const [usageLimitPerStudent, setUsageLimitPerStudent] = useState("1");
  const [expiryDate, setExpiryDate] = useState("");
  const [status, setStatus] = useState("active");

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

  const loadCoupons = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { items, pagination } = await getCoupons({
        page,
        limit: 10,
        search: searchQuery,
        status: statusFilter,
      });
      setCoupons(items);
      setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
    } catch (err) {
      setError(err.message || "Failed to load coupons");
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter]);

  useEffect(() => {
    const t = window.setTimeout(loadCoupons, 200);
    return () => window.clearTimeout(t);
  }, [loadCoupons]);

  const openCreate = () => {
    setModalError("");
    setEditingItem(null);
    setCouponCode("");
    setDescription("");
    setDiscountType("percentage");
    setDiscountValue("10");
    setMaximumDiscountAmount("");
    setMinimumPurchaseAmount("0");
    setUsageLimit("");
    setUsageLimitPerStudent("1");
    setExpiryDate("");
    setStatus("active");
    setFormOpen(true);
  };

  const openEdit = (c) => {
    setModalError("");
    setEditingItem(c);
    setCouponCode(c.couponCode || "");
    setDescription(c.description || "");
    setDiscountType(c.discountType || "percentage");
    setDiscountValue(String(c.discountValue ?? 10));
    setMaximumDiscountAmount(
      c.maximumDiscountAmount !== null && c.maximumDiscountAmount !== undefined
        ? String(c.maximumDiscountAmount)
        : ""
    );
    setMinimumPurchaseAmount(String(c.minimumPurchaseAmount ?? 0));
    setUsageLimit(c.usageLimit ? String(c.usageLimit) : "");
    setUsageLimitPerStudent(c.usageLimitPerStudent ? String(c.usageLimitPerStudent) : "");
    setExpiryDate(c.expiryDate ? new Date(c.expiryDate).toISOString().slice(0, 10) : "");
    setStatus(c.status || "active");
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError("");
    if (discountType === "percentage" && Number(discountValue) > 100) {
      setModalError("Percentage discount cannot exceed 100.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        couponCode,
        description,
        discountType,
        discountValue,
        maximumDiscountAmount,
        minimumPurchaseAmount,
        usageLimit,
        usageLimitPerStudent,
        expiryDate,
        status,
      };
      if (editingItem) {
        await updateCoupon(editingItem.id || editingItem._id, payload);
        showToast("Coupon updated");
      } else {
        await createCoupon(payload);
        showToast("Coupon created");
      }
      setFormOpen(false);
      loadCoupons();
    } catch (err) {
      setModalError(err.message || "Failed to save coupon");
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewUsage = async (c) => {
    try {
      const data = await getCouponUsage(c.id || c._id);
      setUsageModal({ code: c.couponCode, data });
    } catch (err) {
      setError(err.message || "Failed to fetch coupon usage");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteCoupon(deleteTarget.id || deleteTarget._id);
      setDeleteTarget(null);
      showToast("Coupon deleted");
      loadCoupons();
    } catch (err) {
      setError(err.message || "Failed to delete coupon");
      setDeleteTarget(null);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} /> {toast}
        </div>
      ) : null}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <label className="flex h-10 items-center gap-2 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3">
            <Search size={15} className="text-[#7b8ca8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setPage(1);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search coupon code..."
              className="w-48 bg-transparent text-[13px] focus:outline-none"
            />
          </label>
          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
            className="h-10 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 text-[13px] font-semibold"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadCoupons}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] px-3.5 text-[12.5px] font-semibold text-[#334e7b]"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus size={16} /> Create Coupon
          </button>
        </div>
      </div>

      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} /> <span>{error}</span>
        </div>
      ) : null}

      {loading ? (
        <div className="flex justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16">
          <Loader2 size={28} className="animate-spin text-[#2563eb]" />
        </div>
      ) : coupons.length === 0 ? (
        <div className="flex flex-col items-center rounded-[16px] border border-[#e4ecf7] bg-white py-16">
          <TicketPercent size={28} className="mb-2 text-[#2563eb]" />
          <p className="font-poppins text-[15px] font-bold text-[#0f254b]">
            No Coupons Found
          </p>
        </div>
      ) : (
        <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Code</th>
                  <th className="px-4 py-3.5">Discount</th>
                  <th className="px-4 py-3.5">Min Purchase</th>
                  <th className="px-4 py-3.5">Expiry</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {coupons.map((c) => {
                  const id = c.id || c._id;
                  const menuOpen = openMenuId === id;
                  return (
                    <tr key={id} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3.5 font-mono font-bold text-[#0f254b]">
                        {c.couponCode}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-[#1d4ed8]">
                        {c.discountType === "percentage"
                          ? `${c.discountValue}%`
                          : `₹${c.discountValue}`}
                      </td>
                      <td className="px-4 py-3.5">₹{c.minimumPurchaseAmount ?? 0}</td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                        {formatDate(c.expiryDate)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                            c.status === "active"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {c.status}
                        </span>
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
                            <div className="absolute right-0 z-30 mt-1.5 w-[165px] rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-xl">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  handleViewUsage(c);
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                              >
                                <BarChart2 size={14} className="text-[#2563eb]" /> Usage
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  openEdit(c);
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                              >
                                <Pencil size={14} className="text-[#64748b]" /> Edit
                              </button>
                              <div className="my-1 border-t border-[#edf2fa]" />
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setDeleteTarget(c);
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-semibold text-red-600 hover:bg-red-50"
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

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

      {formOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[560px] rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
              <h2 className="font-poppins text-[18px] font-bold text-[#0f254b]">
                {editingItem ? "Edit Coupon" : "Create Coupon"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="max-h-[80vh] space-y-4 overflow-y-auto px-6 py-5">
              {modalError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
                  {modalError}
                </div>
              ) : null}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Coupon Code *</label>
                  <input
                    type="text"
                    required
                    disabled={Boolean(editingItem)}
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="SAVE20"
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 font-mono text-[13px] disabled:opacity-60"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Discount Type</label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  >
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Value *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Max Discount</label>
                  <input
                    type="number"
                    min="0"
                    value={maximumDiscountAmount}
                    onChange={(e) => setMaximumDiscountAmount(e.target.value)}
                    placeholder="Optional"
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Min Purchase</label>
                  <input
                    type="number"
                    min="0"
                    value={minimumPurchaseAmount}
                    onChange={(e) => setMinimumPurchaseAmount(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Total Limit</label>
                  <input
                    type="number"
                    min="1"
                    value={usageLimit}
                    onChange={(e) => setUsageLimit(e.target.value)}
                    placeholder="Unlimited"
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Expiry Date *</label>
                  <input
                    type="date"
                    required
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                />
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[#edf2fa] pt-4">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2 text-[13px] font-semibold text-white"
                >
                  {submitting ? <Loader2 size={14} className="animate-spin" /> : null}
                  {editingItem ? "Save Changes" : "Create Coupon"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {usageModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[520px] rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
                {usageModal.code} — Usage History
              </h3>
              <button
                type="button"
                onClick={() => setUsageModal(null)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <pre className="max-h-72 overflow-auto rounded-xl bg-[#f8faff] p-4 text-[12px]">
              {JSON.stringify(usageModal.data, null, 2)}
            </pre>
          </div>
        </div>
      ) : null}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Coupon?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Delete coupon <strong>{deleteTarget.couponCode}</strong>?
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 text-[13px] font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export { CouponsPage };
