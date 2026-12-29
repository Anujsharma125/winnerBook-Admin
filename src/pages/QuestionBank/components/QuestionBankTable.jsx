import { useEffect, useRef } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { DifficultyBadge } from "./DifficultyBadge";
function QuestionBankTable({
  questions,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onEditQuestion,
  onDeleteQuestion
}) {
  const selectAllRef = useRef(null);
  const visibleSelectedCount = questions.filter(
    (q) => selectedIds.includes(q.id)
  ).length;
  const allSelected = questions.length > 0 && visibleSelectedCount === questions.length;
  const someSelected = visibleSelectedCount > 0 && visibleSelectedCount < questions.length;
  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);
  return <section
    aria-label="Question bank table"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] sm:p-5"
  >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th scope="col" className="w-11 rounded-l-[10px] py-3 pl-3.5 pr-2">
                <input
    ref={selectAllRef}
    type="checkbox"
    checked={allSelected}
    onChange={onToggleSelectAll}
    disabled={questions.length === 0}
    aria-label="Select all questions"
    className="size-4 cursor-pointer rounded border-[#cbd5e1] accent-[#2563eb] disabled:cursor-not-allowed disabled:opacity-50"
  />
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Question
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Subject
              </th>
              <th scope="col" className="px-3.5 py-3 font-semibold">
                Type
              </th>
              <th scope="col" className="px-3.5 py-3 text-center font-semibold">
                Difficulty
              </th>
              <th
    scope="col"
    className="rounded-r-[10px] py-3 pl-3.5 pr-4 text-right font-semibold"
  >
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef2f8] bg-white">
            {questions.length === 0 ? <tr>
                <td
    colSpan={6}
    className="px-4 py-10 text-center text-[13.5px] font-medium text-[#64748b]"
  >
                  No questions match the selected filters.
                </td>
              </tr> : questions.map((item) => {
    const isSelected = selectedIds.includes(item.id);
    return <tr
      key={item.id}
      className={`transition-colors duration-150 ${isSelected ? "bg-[#f4f8ff]" : "hover:bg-[#f7faff]"}`}
    >
                    <td className="py-3.5 pl-3.5 pr-2 align-middle">
                      <input
      type="checkbox"
      checked={isSelected}
      onChange={() => onToggleSelect(item.id)}
      aria-label={`Select question ${item.question}`}
      className="size-4 cursor-pointer rounded border-[#cbd5e1] accent-[#2563eb]"
    />
                    </td>

                    <td className="px-3.5 py-3.5 align-middle">
                      <p className="text-[13.5px] font-semibold leading-snug text-[#0f254b]">
                        {item.question}
                      </p>
                    </td>

                    <td className="px-3.5 py-3.5 align-middle whitespace-nowrap text-[13px] font-medium text-[#475569]">
                      {item.subject}
                    </td>

                    <td className="px-3.5 py-3.5 align-middle whitespace-nowrap text-[13px] font-medium text-[#475569]">
                      {item.type}
                    </td>

                    <td className="px-3.5 py-3.5 text-center align-middle">
                      <DifficultyBadge difficulty={item.difficulty} />
                    </td>

                    <td className="py-3.5 pl-3.5 pr-4 align-middle">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
      type="button"
      onClick={() => onEditQuestion(item)}
      aria-label={`Edit question: ${item.question}`}
      className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#2563eb] transition-colors hover:bg-[#eef4ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563eb]"
    >
                          <Pencil size={16} strokeWidth={2} aria-hidden="true" />
                        </button>
                        <button
      type="button"
      onClick={() => onDeleteQuestion(item)}
      aria-label={`Delete question: ${item.question}`}
      className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#ef4444] transition-colors hover:bg-[#fef2f2] hover:text-[#dc2626] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#ef4444]"
    >
                          <Trash2 size={16} strokeWidth={2} aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>;
  })}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  QuestionBankTable
};
