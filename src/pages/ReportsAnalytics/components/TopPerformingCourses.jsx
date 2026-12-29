function TopPerformingCourses({
  courses,
  title = "Top Performing Courses"
}) {
  return <section
    aria-label={title}
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <div className="mb-4">
        <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
          {title}
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th
    scope="col"
    className="rounded-l-[10px] py-3 pl-4 pr-3 font-semibold"
  >
                Course Name
              </th>
              <th scope="col" className="px-3.5 py-3 text-center font-semibold">
                Enrollments
              </th>
              <th scope="col" className="px-3.5 py-3 text-center font-semibold">
                Revenue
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
            {courses.map((course) => <tr
    key={course.id}
    className="transition-colors duration-150 hover:bg-[#f7faff]"
  >
                <td className="py-3.5 pl-4 pr-3 text-[13.5px] font-semibold text-[#0f254b]">
                  {course.courseName}
                </td>
                <td className="px-3.5 py-3.5 text-center text-[13.5px] font-semibold text-[#1e355d] tabular-nums">
                  {course.enrollments}
                </td>
                <td className="px-3.5 py-3.5 text-center text-[13.5px] font-bold text-[#0f254b] tabular-nums">
                  {course.revenue}
                </td>
                <td className="py-3.5 pl-3.5 pr-4 text-right">
                  <span className="inline-flex min-w-[82px] items-center justify-center rounded-full bg-[#e8faef] px-3 py-1 text-[12px] font-semibold leading-none text-[#15803d] ring-1 ring-[#bbf7d0]/80">
                    {course.status}
                  </span>
                </td>
              </tr>)}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  TopPerformingCourses
};
