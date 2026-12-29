import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Megaphone,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  createAnnouncement,
  deleteAnnouncement,
  getAnnouncements,
  updateAnnouncement,
} from "../../services/announcementService";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function AnnouncementsPage() {
  const [items, setItems] = useState([]);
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

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("published");
  const [publishAt, setPublishAt] = useState("");
  const [expiresAt, setExpiresAt] = useState("");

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

  const loadAnnouncements = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { items: list, pagination } = await getAnnouncements({
        page,
        limit: 10,
        search: searchQuery,
        status: statusFilter,
      });
      setItems(list);
      setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
    } catch (err) {
      setError(err.message || "Failed to load announcements");
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, statusFilter]);

  useEffect(() => {
    const t = window.setTimeout(loadAnnouncements, 200);
    return () => window.clearTimeout(t);
  }, [loadAnnouncements]);

  const openCreate = () => {
    setModalError("");
    setEditingItem(null);
    setTitle("");
    setDescription("");
    setStatus("published");
    setPublishAt("");
    setExpiresAt("");
    setFormOpen(true);
  };

  const openEdit = (item) => {
    setModalError("");
    setEditingItem(item);
    setTitle(item.title || "");
    setDescription(item.description || "");
    setStatus(item.status || "draft");
    setPublishAt(item.publishAt ? new Date(item.publishAt).toISOString().slice(0, 10) : "");
    setExpiresAt(item.expiresAt ? new Date(item.expiresAt).toISOString().slice(0, 10) : "");
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError("");
    setSubmitting(true);
    try {
      const payload = {
        title,
        description,
        status,
        targetAudience: "all_students",
        publishAt: publishAt || undefined,
        expiresAt: expiresAt || null,
      };
      if (editingItem) {
        await updateAnnouncement(editingItem.id || editingItem._id, payload);
        showToast("Announcement updated");
      } else {
        await createAnnouncement(payload);
        showToast("Announcement created");
      }
      setFormOpen(false);
      loadAnnouncements();
    } catch (err) {
      setModalError(err.message || "Failed to save announcement");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteAnnouncement(deleteTarget.id || deleteTarget._id);
      setDeleteTarget(null);
      showToast("Announcement deleted");
      loadAnnouncements();
    } catch (err) {
      setError(err.message || "Failed to delete announcement");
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
              placeholder="Search announcements..."
              className="w-52 bg-transparent text-[13px] focus:outline-none"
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
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadAnnouncements}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] px-3.5 text-[12.5px] font-semibold text-[#334e7b]"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus size={16} /> New Announcement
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
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center rounded-[16px] border border-[#e4ecf7] bg-white py-16">
          <Megaphone size={28} className="mb-2 text-[#2563eb]" />
          <p className="font-poppins text-[15px] font-bold text-[#0f254b]">
            No Announcements Found
          </p>
        </div>
      ) : (
        <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Announcement</th>
                  <th className="px-4 py-3.5">Audience</th>
                  <th className="px-4 py-3.5">Publish Date</th>
                  <th className="px-4 py-3.5">Expiry</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {items.map((item) => {
                  const id = item.id || item._id;
                  const menuOpen = openMenuId === id;
                  return (
                    <tr key={id} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3.5">
                        <p className="font-semibold text-[#0f254b]">{item.title}</p>
                        <p className="max-w-[320px] truncate text-[12px] text-[#64748b]">
                          {item.description}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px]">All Students</td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                        {formatDate(item.publishAt || item.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                        {formatDate(item.expiresAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold capitalize ${
                            item.status === "published"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.status}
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
                            <div className="absolute right-0 z-30 mt-1.5 w-[155px] rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-xl">
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  openEdit(item);
                                }}
                                className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                              >
                                <Pencil size={14} className="text-[#64748b]" /> Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setDeleteTarget(item);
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
          <div className="w-full max-w-[540px] rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
              <h2 className="font-poppins text-[18px] font-bold text-[#0f254b]">
                {editingItem ? "Edit Announcement" : "Create Announcement"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
              {modalError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
                  {modalError}
                </div>
              ) : null}

              <div>
                <label className="mb-1 block text-[12px] font-semibold">Title *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={200}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px]"
                />
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold">Description *</label>
                <textarea
                  rows={3}
                  required
                  minLength={2}
                  maxLength={5000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Publish Date</label>
                  <input
                    type="date"
                    value={publishAt}
                    onChange={(e) => setPublishAt(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Expiry Date</label>
                  <input
                    type="date"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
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
                  {editingItem ? "Save Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Announcement?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Delete <strong>{deleteTarget.title}</strong>?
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

export { AnnouncementsPage };
