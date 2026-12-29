import { useEffect, useState } from "react";
import { Eye, Layers, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { resolveCategoryImageUrl } from "../../../services/examCategoryService";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function ExamCategoriesTable({
  categories,
  togglingId,
  onView,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("click", close);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenuId]);

  return (
    <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold tracking-[0.04em] text-[#64748b] uppercase">
              <th className="px-5 py-3.5">Category</th>
              <th className="px-4 py-3.5">Slug</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Created</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
            {categories.map((cat) => {
              const id = cat._id || cat.id;
              const imgUrl = resolveCategoryImageUrl(cat.image);
              const isActive = cat.status === "active";
              const menuOpen = openMenuId === id;

              return (
                <tr key={id} className="transition hover:bg-[#f8fbff]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={cat.name}
                          className="size-10 shrink-0 rounded-xl border border-[#e2eaf6] bg-[#f8faff] object-cover"
                        />
                      ) : (
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#e2eaf6] bg-[#eef4ff] text-[#2563eb]">
                          <Layers size={18} />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0f254b]">
                          {cat.name}
                        </p>
                        {cat.description ? (
                          <p className="max-w-[260px] truncate text-[12px] text-[#64748b]">
                            {cat.description}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="rounded-md bg-[#f1f5f9] px-2 py-1 font-mono text-[12px] text-[#334155]">
                      {cat.slug}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="inline-flex min-w-[30px] items-center justify-center rounded-lg bg-[#eef4ff] px-2.5 py-1 text-[12px] font-bold text-[#1d4ed8]">
                      {cat.priority ?? 0}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      disabled={togglingId === id}
                      onClick={() => onToggleStatus(cat)}
                      title="Click to toggle status"
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold transition disabled:opacity-60 ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
                          : "bg-slate-100 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-200"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {isActive ? "Active" : "Inactive"}
                    </button>
                  </td>

                  <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                    {formatDate(cat.createdAt)}
                  </td>

                  {/* 3-Dots Action Menu */}
                  <td className="relative px-5 py-3.5 text-right">
                    <div
                      className="relative inline-block text-left"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenMenuId(menuOpen ? null : id)}
                        aria-label={`Actions for ${cat.name}`}
                        aria-expanded={menuOpen}
                        className="grid size-8 cursor-pointer place-items-center rounded-lg border border-[#e3eaf5] bg-white text-[#334e7b] transition hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb]"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {menuOpen ? (
                        <div className="absolute right-0 z-30 mt-1.5 w-[175px] overflow-hidden rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-[0_14px_34px_rgba(15,37,75,0.16)]">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onView(cat);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
                          >
                            <Eye size={14} className="text-[#64748b]" />
                            View Details
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onEdit(cat);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
                          >
                            <Pencil size={14} className="text-[#64748b]" />
                            Edit
                          </button>

                          <div className="my-1 border-t border-[#edf2fa]" />

                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onDelete(cat);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-semibold text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={14} />
                            Delete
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
  );
}

export { ExamCategoriesTable };
