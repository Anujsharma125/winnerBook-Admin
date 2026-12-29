import { Eye, MoreHorizontal } from "lucide-react";
const THUMBNAIL_STYLES = {
  blue: "bg-[linear-gradient(135deg,#2563eb_0%,#1246a8_100%)] text-white ring-1 ring-[#1d4ed8]/25",
  amber: "bg-[linear-gradient(135deg,#fef08a_0%,#f59e0b_100%)] text-[#172554] ring-1 ring-[#f59e0b]/35",
  navy: "bg-[linear-gradient(135deg,#1e3a5f_0%,#0f254b_100%)] text-[#fbbf24] ring-1 ring-[#0f254b]/25"
};
const SCORE_BADGE_STYLES = {
  green: "bg-[#e8faef] text-[#15803d] ring-1 ring-[#bbf7d0]/80",
  amber: "bg-[#fff7e0] text-[#b45309] ring-1 ring-[#fde68a]/85"
};
function TestSeriesRow({
  item,
  onViewClick,
  onMoreClick
}) {
  return <tr className="transition-colors duration-150 hover:bg-[#f7faff]">
      <td className="py-3 pl-3 pr-3">
        <div className="flex items-center gap-3">
          <span
    className={`grid h-[30px] w-[44px] shrink-0 place-items-center rounded-[7px] text-[10px] font-extrabold tracking-[0.4px] shadow-xs ${THUMBNAIL_STYLES[item.thumbnailTone]}`}
    aria-hidden="true"
  >
            {item.thumbnailCode}
          </span>
          <span className="truncate text-[13px] font-semibold text-[#172b4d]">
            {item.title}
          </span>
        </div>
      </td>

      <td className="px-3 py-3 text-center text-[13px] font-semibold text-[#1e355d] tabular-nums">
        {item.attempts}
      </td>

      <td className="px-3 py-3 text-center">
        <span
    className={`inline-flex min-w-[46px] items-center justify-center rounded-full px-2.5 py-[3px] text-[12px] font-semibold leading-none tabular-nums ${SCORE_BADGE_STYLES[item.scoreTone]}`}
  >
          {item.avgScore}
        </span>
      </td>

      <td className="py-3 pl-3 pr-3">
        <div className="flex items-center justify-end gap-1">
          <button
    type="button"
    onClick={() => onViewClick?.(item)}
    aria-label={`View ${item.title}`}
    className="grid size-7 cursor-pointer place-items-center rounded-md text-[#3b5998] transition-colors hover:bg-[#eef4ff] hover:text-[#1d6ce0] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <Eye size={16} strokeWidth={1.9} aria-hidden="true" />
          </button>
          <button
    type="button"
    onClick={() => onMoreClick?.(item)}
    aria-label={`More actions for ${item.title}`}
    className="grid size-7 cursor-pointer place-items-center rounded-md text-[#3b5998] transition-colors hover:bg-[#eef4ff] hover:text-[#1d6ce0] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <MoreHorizontal size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>;
}
export {
  TestSeriesRow
};
