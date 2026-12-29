import { TOP_TEST_SERIES } from "../../data/dashboardData";
import { TestSeriesRow } from "./TestSeriesRow";
function TopTestSeries({
  title = "Top Performing Test Series",
  items = TOP_TEST_SERIES,
  viewAllLabel = "View All",
  onViewAllClick,
  onViewRowClick,
  onMoreRowClick,
  className = ""
}) {
  return <section
    aria-label={title}
    className={`flex flex-col rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] ${className}`}
  >
      <div className="mb-3.5 flex items-center justify-between gap-3">
        <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
          {title}
        </h2>

        <button
    type="button"
    onClick={onViewAllClick}
    className="cursor-pointer text-[12.5px] font-semibold text-[#2563eb] transition-colors hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
          {viewAllLabel}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[440px] border-collapse text-left">
          <thead>
            <tr className="bg-[#f4f7fc] text-[12px] font-semibold text-[#475569]">
              <th scope="col" className="rounded-l-[8px] py-2.5 pl-3 pr-3 font-semibold">
                Test Series
              </th>
              <th scope="col" className="px-3 py-2.5 text-center font-semibold">
                Attempts
              </th>
              <th scope="col" className="px-3 py-2.5 text-center font-semibold">
                Avg. Score
              </th>
              <th scope="col" className="rounded-r-[8px] py-2.5 pl-3 pr-3 text-right font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#eef2f8] bg-white">
            {items.map((item) => <TestSeriesRow
    key={item.id}
    item={item}
    onViewClick={onViewRowClick}
    onMoreClick={onMoreRowClick}
  />)}
          </tbody>
        </table>
      </div>
    </section>;
}
export {
  TopTestSeries
};
