function CompletedClassesTable({
  classes,
  onViewDetails
}) {
  return <section
    aria-label="Completed classes"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] sm:p-5"
  >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
            Completed Classes
          </h2>
          <span className="inline-flex items-center rounded-full bg-[#e8faef] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#15803d]">
            {classes.length}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th
    scope="col"
    className="rounded-l-[10px] py-3 pl-4 pr-3 font-semibold"
  >
                Class Title
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Instructor
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Date
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Duration
              </th>
              <th scope="col" className="px-3.5 py-3 text-center font-semibold">
                Total Students
              </th>
              <th
    scope="col"
    className="rounded-r-[10px] py-3 pl-3.5 pr-4 text-right font-semibold"
  >
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef2f8] bg-white">
            {classes.length === 0 ? <tr>
                <td
    colSpan={6}
    className="px-4 py-10 text-center text-[13.5px] font-medium text-[#64748b]"
  >
                  No completed classes match the selected filters.
                </td>
              </tr> : classes.map((item) => <tr
    key={item.id}
    onClick={() => onViewDetails?.(item)}
    className={`transition-colors duration-150 hover:bg-[#f7faff] ${onViewDetails ? "cursor-pointer" : ""}`}
  >
                  <td className="py-3.5 pl-4 pr-3 text-[13.5px] font-semibold text-[#0f254b]">
                    {item.title}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#1e355d]">
                    {item.instructor}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#475569]">
                    {item.date}
                  </td>
                  <td className="px-3.5 py-3.5 whitespace-nowrap text-[13px] font-medium text-[#475569]">
                    {item.durationMinutes} Minutes
                  </td>
                  <td className="px-3.5 py-3.5 text-center text-[13.5px] font-semibold text-[#0f254b] tabular-nums">
                    {item.studentsJoined}
                  </td>
                  <td className="py-3.5 pl-3.5 pr-4 text-right">
                    <span className="inline-flex min-w-[86px] items-center justify-center rounded-full bg-[#e8faef] px-3 py-1 text-[12px] font-semibold leading-none text-[#15803d] ring-1 ring-[#bbf7d0]/80">
                      {item.status}
                    </span>
                  </td>
                </tr>)}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  CompletedClassesTable
};
