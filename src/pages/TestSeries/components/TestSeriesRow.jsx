import { Copy, Pencil, Trash2 } from "lucide-react";
import { TestSeriesStatusBadge } from "./TestSeriesStatusBadge";
const THUMBNAIL_STYLES = {
  blue: "bg-[linear-gradient(135deg,#2563eb_0%,#1246a8_100%)] text-white ring-1 ring-[#1d4ed8]/25",
  amber: "bg-[linear-gradient(135deg,#fef08a_0%,#f59e0b_100%)] text-[#172554] ring-1 ring-[#f59e0b]/35",
  navy: "bg-[linear-gradient(135deg,#1e3a5f_0%,#0f254b_100%)] text-[#fbbf24] ring-1 ring-[#0f254b]/25",
  green: "bg-[linear-gradient(135deg,#34d399_0%,#059669_100%)] text-white ring-1 ring-[#059669]/25",
  purple: "bg-[linear-gradient(135deg,#8b5cf6_0%,#6d28d9_100%)] text-white ring-1 ring-[#6d28d9]/25"
};
function TestSeriesRow({
  item,
  onEdit,
  onDuplicate,
  onDelete
}) {
  return <tr className="transition-colors duration-150 hover:bg-[#f7faff]">
      <td className="py-4 pl-4 pr-3 align-middle">
        <div className="flex items-center gap-3.5">
          <div
    className={`grid h-[40px] w-[66px] shrink-0 place-items-center rounded-[10px] px-1.5 text-center text-[10px] font-extrabold tracking-[0.3px] shadow-xs ${THUMBNAIL_STYLES[item.thumbnailTone]}`}
    aria-hidden="true"
  >
            <span className="truncate">{item.thumbnailCode}</span>
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold leading-snug text-[#0f254b]">
              {item.name}
            </p>
            <p className="mt-0.5 text-[11.5px] font-medium text-[#64748b]">
              {item.category}
            </p>
          </div>
        </div>
      </td>

      <td className="px-3.5 py-4 text-center align-middle text-[13.5px] font-semibold text-[#1e355d] tabular-nums">
        {item.tests}
      </td>

      <td className="px-3.5 py-4 text-center align-middle text-[13.5px] font-semibold text-[#1e355d] tabular-nums">
        {item.attempts.toLocaleString("en-US")}
      </td>

      <td className="px-3.5 py-4 text-center align-middle">
        <TestSeriesStatusBadge status={item.status} />
      </td>

      <td className="py-4 pl-3.5 pr-4 align-middle">
        <div className="flex items-center justify-end gap-1.5">
          <button
    type="button"
    onClick={() => onEdit(item)}
    aria-label={`Edit ${item.name}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#2563eb] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <Pencil size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
    type="button"
    onClick={() => onDuplicate(item)}
    aria-label={`Duplicate ${item.name}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#475569] transition-colors hover:bg-[#eef4ff] hover:text-[#1d6ce0] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <Copy size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
    type="button"
    onClick={() => onDelete(item)}
    aria-label={`Delete ${item.name}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#ef4444] transition-colors hover:bg-[#fef2f2] hover:text-[#dc2626] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#ef4444]"
  >
            <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>;
}
export {
  TestSeriesRow
};
