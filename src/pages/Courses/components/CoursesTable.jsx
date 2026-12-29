import { CourseRow } from "./CourseRow";
function CoursesTable({
  courses,
  onEditCourse,
  onMoreCourseAction
}) {
  return <section
    aria-label="Courses table"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] sm:p-5"
  >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th
    scope="col"
    className="rounded-l-[10px] py-3 pl-4 pr-3 font-semibold"
  >
                Course Thumbnail
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Course Name
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Course Content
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
            {courses.length === 0 ? <tr>
                <td
    colSpan={5}
    className="px-4 py-10 text-center text-[13.5px] font-medium text-[#64748b]"
  >
                  No courses found matching your search.
                </td>
              </tr> : courses.map((course) => <CourseRow
    key={course.id}
    course={course}
    onEdit={onEditCourse}
    onMore={onMoreCourseAction}
  />)}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  CoursesTable
};
