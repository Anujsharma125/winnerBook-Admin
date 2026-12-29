import { RECENT_ACTIVITIES } from "../../data/dashboardData";
import { ActivityItem } from "./ActivityItem";
function RecentActivities({
  title = "Recent Activities",
  activities = RECENT_ACTIVITIES,
  viewAllLabel = "View All",
  onViewAllClick,
  className = ""
}) {
  return <section
    aria-label={title}
    className={`rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] ${className}`}
  >
      <div className="mb-3 flex items-center justify-between gap-3">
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

      <ul className="divide-y divide-[#eef2f8]">
        {activities.map((activity) => <ActivityItem key={activity.id} activity={activity} />)}
      </ul>
    </section>;
}
export {
  RecentActivities
};
