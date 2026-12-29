import { Eye, Pencil, Trash2 } from "lucide-react";
function UpcomingClassesTable({
  classes,
  onViewDetails,
  onEdit,
  onDelete
}) {
  return <section
    aria-label="Upcoming classes"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] sm:p-5"
  >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
            Upcoming Classes
          </h2>
          <span className="inline-flex items-center rounded-full bg-[#eef5ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1d6ce0]">
            {classes.length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th
    scope="col"
    className="rounded-l-[10px] py-3 pl-4 pr-3 font-semibold"
  >
                Class Title
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Course
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Instructor
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Date
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Time
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Duration
              </th>
              <th scope="col" className="px-3.5 py-3 text-center font-semibold">
                Status
              </th>
              <th
    scope="col"
    className="rounded-r-[10px] py-3 pl-3.5 pr-4 text-right font-semibold"
  >
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef2f8] bg-white">
            {classes.length === 0 ? <tr>
                <td
    colSpan={8}
    className="px-4 py-10 text-center text-[13.5px] font-medium text-[#64748b]"
  >
                  No upcoming classes match the selected filters.
                </td>
              </tr> : classes.map((item) => <tr
    key={item.id}
    className="transition-colors duration-150 hover:bg-[#f7faff]"
  >
                  <td className="py-3.5 pl-4 pr-3 text-[13.5px] font-semibold text-[#0f254b]">
                    {item.title}
                  </td>
                  <td className="px-3.5 py-3.5 text-[13px] font-medium text-[#475569]">
                    {item.course}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#1e355d]">
                    {item.instructor}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#475569]">
                    {item.date}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#475569]">
                    {item.startTime}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#475569]">
                    {item.durationMinutes} Minutes
                  </td>
                  <td className="px-3.5 py-3.5 text-center">
                    <span className="inline-flex min-w-[84px] items-center justify-center rounded-full bg-[#eef5ff] px-3 py-1 text-[12px] font-semibold leading-none text-[#1d6ce0] ring-1 ring-[#bfdbfe]/80">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3.5 pl-3.5 pr-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
    type="button"
    onClick={() => onViewDetails(item)}
    aria-label={`View details for ${item.title}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#475569] transition-colors hover:bg-[#eef4ff] hover:text-[#1d6ce0]"
  >
                        <Eye size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button
    type="button"
    onClick={() => onEdit(item)}
    aria-label={`Edit ${item.title}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#2563eb] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8]"
  >
                        <Pencil size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                      <button
    type="button"
    onClick={() => onDelete(item)}
    aria-label={`Delete ${item.title}`}
    className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#ef4444] transition-colors hover:bg-[#fef2f2] hover:text-[#dc2626]"
  >
                        <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>)}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  UpcomingClassesTable
};
