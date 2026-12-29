import { MoreHorizontal, Pencil } from "lucide-react";
import { CourseStatusBadge } from "./CourseStatusBadge";
const THUMBNAIL_STYLES = {
  amber: "bg-[linear-gradient(135deg,#fef08a_0%,#f59e0b_100%)] text-[#172554] ring-1 ring-[#f59e0b]/35",
  blue: "bg-[linear-gradient(135deg,#2563eb_0%,#1246a8_100%)] text-white ring-1 ring-[#1d4ed8]/25",
  navy: "bg-[linear-gradient(135deg,#1e3a5f_0%,#0f254b_100%)] text-[#fbbf24] ring-1 ring-[#0f254b]/25",
  green: "bg-[linear-gradient(135deg,#34d399_0%,#059669_100%)] text-white ring-1 ring-[#059669]/25",
  purple: "bg-[linear-gradient(135deg,#8b5cf6_0%,#6d28d9_100%)] text-white ring-1 ring-[#6d28d9]/25"
};
function CourseRow({ course, onEdit, onMore }) {
  return <tr className="transition-colors duration-150 hover:bg-[#f7faff]">
      <td className="w-[100px] py-4 pl-4 pr-3 align-middle">
        <div
    className={`grid h-[42px] w-[76px] shrink-0 place-items-center rounded-[10px] px-1.5 text-center text-[10.5px] font-extrabold tracking-[0.3px] shadow-xs ${THUMBNAIL_STYLES[course.thumbnailTone]}`}
    aria-hidden="true"
  >
          <span className="truncate">{course.thumbnailCode}</span>
        </div>
      </td>

      <td className="px-3.5 py-4 align-middle">
        <div className="min-w-0">
          <p className="text-[14px] font-semibold leading-snug text-[#0f254b]">
            {course.name}
          </p>
          <p className="mt-0.5 text-[11.5px] font-medium text-[#64748b]">
            {course.category}
          </p>
        </div>
      </td>

      <td className="px-3.5 py-4 align-middle whitespace-nowrap text-[13px] font-medium text-[#64748b] tabular-nums">
        {course.lessons} Lessons · {course.pdfs} PDFs
      </td>

      <td className="px-3.5 py-4 text-center align-middle">
        <CourseStatusBadge status={course.status} />
      </td>

      <td className="py-4 pl-3.5 pr-4 align-middle">
        <div className="flex items-center justify-end gap-1.5">
          <button
    type="button"
    onClick={() => onEdit(course)}
    aria-label={`Edit ${course.name}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#2563eb] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <Pencil size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
    type="button"
    onClick={() => onMore?.(course)}
    aria-label={`More actions for ${course.name}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#475569] transition-colors hover:bg-[#eef4ff] hover:text-[#1d6ce0] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <MoreHorizontal size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>;
}
export {
  CourseRow
};
