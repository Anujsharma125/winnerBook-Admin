import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Filter,
  Loader2,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { getExamCategories } from "../../services/examCategoryService";
import {
  createTestSeries,
  deleteTestSeries,
  getAllTestSeries,
  getTestSeriesById,
  openTestSeriesQuestionPdf,
  updateTestSeries,
  updateTestSeriesStatus,
} from "../../services/testSeriesService";
import { TestSeriesDetailModal } from "./components/TestSeriesDetailModal";
import { TestSeriesFormModal } from "./components/TestSeriesFormModal";
import { TestSeriesTable } from "./components/TestSeriesTable";

function TestSeriesPage() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  // Query / Filters matching testSeriesQuerySchema
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [purchaseFilter, setPurchaseFilter] = useState("all");
  const [sortBy, setSortBy] = useState("priority");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);

  // Modals
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailItem, setDetailItem] = useState(null);

  const [deletingItem, setDeletingItem] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    if (!filterOpen) return;
    const onOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [filterOpen]);

  const activeFilterCount =
    (categoryFilter ? 1 : 0) +
    (statusFilter !== "all" ? 1 : 0) +
    (purchaseFilter !== "all" ? 1 : 0) +
    (sortBy !== "priority" ? 1 : 0);

  const resetFilters = () => {
    setPage(1);
    setCategoryFilter("");
    setStatusFilter("all");
    setPurchaseFilter("all");
    setSortBy("priority");
  };

  const categoriesMap = useMemo(() => {
    const map = {};
    for (const cat of categories) {
      map[cat._id || cat.id] = cat.name;
    }
    return map;
  }, [categories]);

  const loadCategories = useCallback(async () => {
    try {
      const list = await getExamCategories();
      setCategories(list);
    } catch {
      // Non-fatal
    }
  }, []);

  const loadTestSeries = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { items: list, pagination } = await getAllTestSeries({
        page,
        limit,
        search: searchQuery,
        examCategory: categoryFilter || undefined,
        status: statusFilter !== "all" ? statusFilter : undefined,
        purchaseType: purchaseFilter !== "all" ? purchaseFilter : undefined,
        sortBy,
        sortOrder: "asc",
      });
      setItems(list);
      setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      setTotalCount(Number(pagination?.total ?? list.length));
    } catch (err) {
      setError(err.message || "Failed to load test series");
    } finally {
      setLoading(false);
    }
  }, [page, limit, searchQuery, categoryFilter, statusFilter, purchaseFilter, sortBy]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadTestSeries();
    }, 200);
    return () => window.clearTimeout(timer);
  }, [loadTestSeries]);

  const handleOpenCreate = () => {
    setEditingItem(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setIsFormOpen(true);
  };

  const handleViewDetails = async (item) => {
    const id = item._id || item.id;
    setDetailItem(item);
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const fresh = await getTestSeriesById(id);
      setDetailItem(fresh);
    } catch {
      // Fallback to row item
    } finally {
      setDetailLoading(false);
    }
  };

  const handleOpenPdf = async (item) => {
    const id = item._id || item.id;
    try {
      await openTestSeriesQuestionPdf(id);
    } catch (err) {
      setError(err.message || "Could not open Question PDF");
    }
  };

  const handleFormSubmit = async (payload) => {
    setSubmitting(true);
    setError("");
    try {
      if (editingItem) {
        const id = editingItem._id || editingItem.id;
        const updated = await updateTestSeries(id, payload);
        setItems((prev) =>
          prev.map((row) =>
            (row._id || row.id) === id ? { ...row, ...updated } : row
          )
        );
        showToast("Test series updated successfully");
      } else {
        await createTestSeries(payload);
        showToast("Test series created successfully");
        await loadTestSeries();
      }
      setIsFormOpen(false);
      setEditingItem(null);
    } catch (err) {
      setError(err.message || "Failed to save test series");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (item) => {
    const id = item._id || item.id;
    const nextStatus = item.status === "active" ? "inactive" : "active";
    setTogglingId(id);
    setError("");
    try {
      const updated = await updateTestSeriesStatus(id, nextStatus);
      setItems((prev) =>
        prev.map((row) =>
          (row._id || row.id) === id
            ? { ...row, ...updated, status: updated?.status || nextStatus }
            : row
        )
      );
      showToast(`Test series marked as ${nextStatus}`);
    } catch (err) {
      setError(err.message || "Failed to update status");
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingItem) return;
    const id = deletingItem._id || deletingItem.id;
    setDeleting(true);
    setError("");
    try {
      await deleteTestSeries(id);
      setItems((prev) => prev.filter((row) => (row._id || row.id) !== id));
      setDeletingItem(null);
      showToast("Test series deleted");
    } catch (err) {
      setError(err.message || "Failed to delete test series");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7" aria-label="Test series management">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} />
          <span>{toast}</span>
        </div>
      ) : null}

      {/* Toolbar with Single Filter Button */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 focus-within:border-[#2563eb] focus-within:bg-white sm:w-[260px]">
            <Search size={15} className="shrink-0 text-[#7b8ca8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setPage(1);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search test series..."
              className="w-full bg-transparent text-[13px] text-[#0f254b] placeholder:text-[#7c8da8] focus:outline-none"
            />
          </label>

          {/* Single Filter Button + Popover */}
          <div ref={filterRef} className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-[13px] font-semibold transition ${
                activeFilterCount > 0
                  ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8]"
                  : "border-[#dce5f2] bg-[#f8faff] text-[#0f254b] hover:bg-[#eef4ff]"
              }`}
            >
              <Filter size={14} />
              <span>Filter</span>
              {activeFilterCount > 0 ? (
                <span className="grid size-5 place-items-center rounded-full bg-[#2563eb] text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              ) : null}
            </button>

            {filterOpen ? (
              <div className="absolute left-0 z-30 mt-2 w-[280px] space-y-3 rounded-xl border border-[#dce5f2] bg-white p-4 shadow-[0_14px_34px_rgba(15,37,75,0.14)]">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#0f254b] uppercase">
                    Filters
                  </span>
                  {activeFilterCount > 0 ? (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="cursor-pointer text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                    >
                      Reset all
                    </button>
                  ) : null}
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                    Exam Category
                  </label>
                  <select
                    value={categoryFilter}
                    onChange={(e) => {
                      setPage(1);
                      setCategoryFilter(e.target.value);
                    }}
                    className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2.5 text-[13px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:outline-none"
                  >
                    <option value="">All Categories</option>
                    {categories.map((cat) => {
                      const id = cat._id || cat.id;
                      return (
                        <option key={id} value={id}>
                          {cat.name}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                      Status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => {
                        setPage(1);
                        setStatusFilter(e.target.value);
                      }}
                      className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2 text-[12.5px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:outline-none"
                    >
                      <option value="all">All</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                      Type
                    </label>
                    <select
                      value={purchaseFilter}
                      onChange={(e) => {
                        setPage(1);
                        setPurchaseFilter(e.target.value);
                      }}
                      className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2 text-[12.5px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:outline-none"
                    >
                      <option value="all">All</option>
                      <option value="free">Free</option>
                      <option value="paid">Paid</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2.5 text-[13px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:outline-none"
                  >
                    <option value="priority">Priority</option>
                    <option value="name">Name</option>
                    <option value="price">Price</option>
                    <option value="createdAt">Created Date</option>
                  </select>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadTestSeries}
            disabled={loading}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold text-[#334e7b] hover:bg-[#f8faff] disabled:opacity-60"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white shadow-sm hover:bg-[#1d4ed8]"
          >
            <Plus size={16} strokeWidth={2.4} />
            Create Test Series
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      {/* Table / Loading / Empty */}
      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-[#64748b]">
          <Loader2 size={28} className="mb-2 animate-spin text-[#2563eb]" />
          <p className="text-[13.5px] font-medium">Loading test series...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white px-4 py-16 text-center">
          <div className="mb-3 grid size-12 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb]">
            <ClipboardList size={24} />
          </div>
          <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
            No Test Series Found
          </h3>
          <p className="mt-1 max-w-md text-[13px] text-[#64748b]">
            Create your first test series or adjust the active filters.
          </p>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus size={15} />
            Create Test Series
          </button>
        </div>
      ) : (
        <>
          <TestSeriesTable
            items={items}
            categoriesMap={categoriesMap}
            togglingId={togglingId}
            onView={handleViewDetails}
            onOpenPdf={handleOpenPdf}
            onEdit={handleOpenEdit}
            onToggleStatus={handleToggleStatus}
            onDelete={setDeletingItem}
          />

          {/* Pagination */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e4ecf7] bg-white px-4 py-3 text-[13px] text-[#475569]">
            <span>
              Showing page <strong className="text-[#0f254b]">{page}</strong> of{" "}
              <strong className="text-[#0f254b]">{totalPages}</strong> ({totalCount} total)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold text-[#0f254b] hover:bg-[#f8faff] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft size={15} />
                Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold text-[#0f254b] hover:bg-[#f8faff] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Create / Edit Modal */}
      <TestSeriesFormModal
        isOpen={isFormOpen}
        initialItem={editingItem}
        categories={categories}
        submitting={submitting}
        onClose={() => {
          setIsFormOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleFormSubmit}
      />

      {/* Detail Modal */}
      <TestSeriesDetailModal
        isOpen={detailOpen}
        loading={detailLoading}
        item={detailItem}
        onClose={() => setDetailOpen(false)}
        onOpenPdf={handleOpenPdf}
      />

      {/* Delete Confirmation Modal */}
      {deletingItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Delete test series confirmation"
        >
          <div className="w-full max-w-[420px] rounded-2xl border border-[#dce5f2] bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Test Series?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#0f254b]">{deletingItem.name}</span>?
              This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeletingItem(null)}
                className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold text-[#475569] hover:bg-[#f8faff]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 size={14} className="animate-spin" /> : null}
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export { TestSeriesPage };
