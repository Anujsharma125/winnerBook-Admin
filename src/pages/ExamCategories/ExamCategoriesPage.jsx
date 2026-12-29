import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Filter,
  Layers,
  Loader2,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import {
  createExamCategory,
  deleteExamCategory,
  getExamCategories,
  getExamCategoryById,
  updateExamCategory,
  updateExamCategoryStatus,
} from "../../services/examCategoryService";
import { ExamCategoriesTable } from "./components/ExamCategoriesTable";
import { ExamCategoryDetailModal } from "./components/ExamCategoryDetailModal";
import { ExamCategoryFormModal } from "./components/ExamCategoryFormModal";

function ExamCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [toast, setToast] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);

  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState("create");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailCategory, setDetailCategory] = useState(null);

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

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const list = await getExamCategories();
      setCategories(list);
    } catch (err) {
      setError(err.message || "Failed to load exam categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return categories
      .filter((cat) => {
        if (statusFilter !== "all" && cat.status !== statusFilter) return false;
        if (!q) return true;
        return (
          (cat.name || "").toLowerCase().includes(q) ||
          (cat.slug || "").toLowerCase().includes(q) ||
          (cat.description || "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => Number(a.priority ?? 0) - Number(b.priority ?? 0));
  }, [categories, searchQuery, statusFilter]);

  const activeFilterCount = statusFilter !== "all" ? 1 : 0;

  const handleOpenCreate = () => {
    setModalError("");
    setFormMode("create");
    setSelectedCategory(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setModalError("");
    setFormMode("edit");
    setSelectedCategory(cat);
    setFormOpen(true);
  };

  const handleViewDetails = async (cat) => {
    const id = cat._id || cat.id;
    setDetailCategory(cat);
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const fresh = await getExamCategoryById(id);
      setDetailCategory(fresh);
    } catch {
      // Fallback to row category
    } finally {
      setDetailLoading(false);
    }
  };

  const handleFormSubmit = async (payload) => {
    setSubmitting(true);
    setModalError("");
    setError("");
    try {
      if (formMode === "edit" && selectedCategory) {
        const id = selectedCategory._id || selectedCategory.id;
        const updated = await updateExamCategory(id, payload);
        setCategories((prev) =>
          prev.map((item) =>
            (item._id || item.id) === id ? { ...item, ...updated } : item
          )
        );
        showToast("Exam category updated successfully");
      } else {
        const created = await createExamCategory(payload);
        setCategories((prev) => [created, ...prev]);
        showToast("Exam category created successfully");
      }
      setFormOpen(false);
    } catch (err) {
      setModalError(err.message || "Failed to save exam category");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (cat) => {
    const id = cat._id || cat.id;
    const nextStatus = cat.status === "active" ? "inactive" : "active";
    setTogglingId(id);
    setError("");
    try {
      const updated = await updateExamCategoryStatus(id, nextStatus);
      setCategories((prev) =>
        prev.map((item) =>
          (item._id || item.id) === id
            ? { ...item, ...updated, status: updated?.status || nextStatus }
            : item
        )
      );
      showToast(`Category marked as ${nextStatus}`);
    } catch (err) {
      setError(err.message || "Failed to update status");
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const id = deleteTarget._id || deleteTarget.id;
    setDeleting(true);
    setError("");
    try {
      await deleteExamCategory(id);
      setCategories((prev) => prev.filter((item) => (item._id || item.id) !== id));
      setDeleteTarget(null);
      showToast("Exam category deleted");
    } catch (err) {
      setError(err.message || "Failed to delete exam category");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
      {/* Toast Notification */}
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} />
          <span>{toast}</span>
        </div>
      ) : null}

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 focus-within:border-[#2563eb] focus-within:bg-white sm:w-[280px]">
            <Search size={15} className="shrink-0 text-[#7b8ca8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name or slug..."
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
              <div className="absolute left-0 z-30 mt-2 w-[240px] rounded-xl border border-[#dce5f2] bg-white p-4 shadow-[0_14px_34px_rgba(15,37,75,0.14)]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#0f254b] uppercase">
                    Filters
                  </span>
                  {activeFilterCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStatusFilter("all")}
                      className="cursor-pointer text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                    >
                      Reset
                    </button>
                  ) : null}
                </div>

                <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2.5 text-[13px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={fetchCategories}
            disabled={loading}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold text-[#334e7b] transition hover:bg-[#f8faff] disabled:opacity-60"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
          >
            <Plus size={16} strokeWidth={2.4} />
            Add Category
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

      {/* Content */}
      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-[#64748b]">
          <Loader2 size={28} className="mb-2 animate-spin text-[#2563eb]" />
          <p className="text-[13.5px] font-medium">Loading exam categories...</p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white px-4 py-16 text-center">
          <div className="mb-3 grid size-12 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb]">
            <Layers size={24} />
          </div>
          <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
            No Exam Categories Found
          </h3>
          <p className="mt-1 max-w-md text-[13px] text-[#64748b]">
            {categories.length === 0
              ? "Create your first exam category to organize test series."
              : "Try adjusting your search or filter."}
          </p>
          <button
            type="button"
            onClick={handleOpenCreate}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus size={15} />
            Create Category
          </button>
        </div>
      ) : (
        <ExamCategoriesTable
          categories={filteredCategories}
          togglingId={togglingId}
          onView={handleViewDetails}
          onEdit={handleOpenEdit}
          onDelete={(cat) => setDeleteTarget(cat)}
          onToggleStatus={handleToggleStatus}
        />
      )}

      {/* Create / Edit Modal */}
      <ExamCategoryFormModal
        isOpen={formOpen}
        mode={formMode}
        initialCategory={selectedCategory}
        submitting={submitting}
        apiError={modalError}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />

      {/* Detail Modal */}
      <ExamCategoryDetailModal
        isOpen={detailOpen}
        loading={detailLoading}
        category={detailCategory}
        onClose={() => setDetailOpen(false)}
      />

      {/* Delete Confirmation Modal */}
      {deleteTarget ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Delete Exam Category"
        >
          <div className="w-full max-w-[420px] rounded-2xl border border-[#dce5f2] bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Exam Category?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#0f254b]">{deleteTarget.name}</span>?
              This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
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

export { ExamCategoriesPage };
