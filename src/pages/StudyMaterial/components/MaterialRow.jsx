import {
  BookOpen,
  Download,
  File,
  FileText,
  Pencil,
  StickyNote,
  Trash2
} from "lucide-react";
import { MaterialTypeBadge } from "./MaterialTypeBadge";
const ICON_CONFIG = {
  PDF: {
    icon: FileText,
    boxClass: "bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]/80"
  },
  Book: {
    icon: BookOpen,
    boxClass: "bg-[#eef5ff] text-[#2563eb] ring-1 ring-[#bfdbfe]/80"
  },
  Notes: {
    icon: StickyNote,
    boxClass: "bg-[#fff7e0] text-[#d97706] ring-1 ring-[#fde68a]/80"
  },
  Other: {
    icon: File,
    boxClass: "bg-[#f4efff] text-[#7c3aed] ring-1 ring-[#ddd6fe]/80"
  }
};
function MaterialRow({
  material,
  onDownload,
  onEdit,
  onDelete
}) {
  const { icon: Icon, boxClass } = ICON_CONFIG[material.type];
  return <tr className="transition-colors duration-150 hover:bg-[#f7faff]">
      <td className="py-3.5 pl-4 pr-3 align-middle">
        <div className="flex items-center gap-3">
          <span
    className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${boxClass}`}
    aria-hidden="true"
  >
            <Icon size={18} strokeWidth={2} />
          </span>
          <span className="text-[13.5px] font-semibold leading-snug text-[#0f254b]">
            {material.title}
          </span>
        </div>
      </td>

      <td className="px-3.5 py-3.5 align-middle">
        <MaterialTypeBadge type={material.type} />
      </td>

      <td className="px-3.5 py-3.5 align-middle whitespace-nowrap text-[13px] font-medium text-[#475569] tabular-nums">
        {material.size}
      </td>

      <td className="px-3.5 py-3.5 align-middle whitespace-nowrap text-[13px] font-medium text-[#475569]">
        {material.uploadedOn}
      </td>

      <td className="py-3.5 pl-3.5 pr-4 align-middle">
        <div className="flex items-center justify-end gap-1.5">
          <button
    type="button"
    onClick={() => onDownload(material)}
    aria-label={`Download ${material.title}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#0284c7] transition-colors hover:bg-[#e0f2fe] hover:text-[#0369a1] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0284c7]"
  >
            <Download size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
    type="button"
    onClick={() => onEdit(material)}
    aria-label={`Edit ${material.title}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#2563eb] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
  >
            <Pencil size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
    type="button"
    onClick={() => onDelete(material)}
    aria-label={`Delete ${material.title}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#ef4444] transition-colors hover:bg-[#fef2f2] hover:text-[#dc2626] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#ef4444]"
  >
            <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </td>
    </tr>;
}
export {
  MaterialRow
};
