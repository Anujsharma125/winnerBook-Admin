import { Layers, Loader2, X } from "lucide-react";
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

function ExamCategoryDetailModal({
  isOpen,
  loading = false,
  category = null,
  onClose,
}) {
  if (!isOpen) return null;

  const imgUrl = resolveCategoryImageUrl(category?.image);
  const isActive = category?.status === "active";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Exam Category Details"
    >
      <div className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
          <h2 className="font-poppins text-[17.5px] font-bold text-[#0f254b]">
            Exam Category Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]"
          >
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-14 text-[#64748b]">
            <Loader2 size={26} className="mb-2 animate-spin text-[#2563eb]" />
            <p className="text-[13px]">Loading details...</p>
          </div>
        ) : category ? (
          <div className="space-y-4 p-6">
            <div className="flex items-start gap-4">
              {imgUrl ? (
                <img
                  src={imgUrl}
                  alt={category.name}
                  className="size-16 shrink-0 rounded-xl border border-[#dce5f2] object-cover"
                />
              ) : (
                <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-[#eef4ff] text-[#2563eb]">
                  <Layers size={24} />
                </div>
              )}
              <div className="min-w-0">
                <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
                  {category.name}
                </h3>
                <p className="mt-0.5 font-mono text-[12px] text-[#64748b]">
                  {category.slug}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                      isActive
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {category.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 rounded-xl border border-[#edf2fa] bg-[#f8faff] p-4 text-[13px]">
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">Priority</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {category.priority ?? 0}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">Created</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {formatDate(category.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">Updated</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {formatDate(category.updatedAt)}
                </p>
              </div>
            </div>

            <div>
              <p className="mb-1 text-[12px] font-semibold text-[#64748b]">
                Description
              </p>
              <p className="text-[13px] leading-relaxed text-[#334155]">
                {category.description || "No description provided."}
              </p>
            </div>

            <div className="flex justify-end border-t border-[#edf2fa] pt-3">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl bg-[#0f254b] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1e3a6d]"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { ExamCategoryDetailModal };
