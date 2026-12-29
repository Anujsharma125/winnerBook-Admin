import { useEffect, useState } from "react";
import {
  ClipboardList,
  Eye,
  MoreVertical,
  Pencil,
  Trash2,
} from "lucide-react";
import { resolveSeriesAssetUrl } from "../../../services/testSeriesService";

function resolveCategoryName(item, categoriesMap) {
  if (typeof item.examCategory === "object" && item.examCategory?.name) {
    return item.examCategory.name;
  }
  if (typeof item.examCategory === "string" && categoriesMap[item.examCategory]) {
    return categoriesMap[item.examCategory];
  }
  return item.category || "—";
}

function TestSeriesTable({
  items,
  categoriesMap = {},
  onView,
  onEdit,
  onDelete,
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
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold tracking-[0.04em] text-[#64748b] uppercase">
              <th className="px-5 py-3.5">Test Series</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Price &amp; GST</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
            {items.map((item) => {
              const id = item._id || item.id;
              const imgUrl = resolveSeriesAssetUrl(item.image);
              const isActive = item.status === "active";
              const isFree = Number(item.price) === 0 || item.purchaseType === "free";
              const menuOpen = openMenuId === id;

              return (
                <tr key={id} className="transition hover:bg-[#f8fbff]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={item.name}
                          className="size-10 shrink-0 rounded-xl border border-[#e2eaf6] object-cover"
                        />
                      ) : (
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#e2eaf6] bg-[#eef4ff] text-[#2563eb]">
                          <ClipboardList size={18} />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0f254b]">
                          {item.name}
                        </p>
                        <p className="truncate font-mono text-[11.5px] text-[#64748b]">
                          {item.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="inline-flex rounded-full bg-[#eef4ff] px-2.5 py-1 text-[12px] font-semibold text-[#1d4ed8]">
                      {resolveCategoryName(item, categoriesMap)}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    {isFree ? (
                      <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[12px] font-bold text-emerald-700">
                        Free
                      </span>
                    ) : (
                      <div>
                        <span className="font-bold text-[#0f254b]">₹{item.price}</span>
                        {Number(item.gstPercentage) > 0 ? (
                          <span className="ml-1.5 text-[11.5px] text-[#64748b]">
                            (+{item.gstPercentage}% GST)
                          </span>
                        ) : null}
                      </div>
                    )}
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="inline-flex min-w-[28px] items-center justify-center rounded-lg bg-[#f1f5f9] px-2 py-0.5 text-[12px] font-bold text-[#334155]">
                      {item.priority ?? 0}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {isActive ? "Active" : "Inactive"}
                    </span>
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
                        aria-label={`Actions for ${item.name}`}
                        aria-expanded={menuOpen}
                        className="grid size-8 cursor-pointer place-items-center rounded-lg border border-[#e3eaf5] bg-white text-[#334e7b] transition hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb]"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {menuOpen ? (
                        <div className="absolute right-0 z-30 mt-1.5 w-[195px] overflow-hidden rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-[0_14px_34px_rgba(15,37,75,0.16)]">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onView(item);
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
                              onEdit(item);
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
                              onDelete(item);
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

export { TestSeriesTable };
