import { DASHBOARD_STATS } from "../../data/dashboardData";
import { StatCard } from "./StatCard";
function StatCardSection({
  stats = DASHBOARD_STATS,
  className = ""
}) {
  return <section
    aria-label="Dashboard statistics"
    className={`px-5 pb-6 sm:px-7 ${className}`}
  >
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-3 min-[1440px]:gap-3.5">
        {stats.map((stat) => <StatCard key={stat.id} stat={stat} />)}
      </div>
    </section>;
}
export {
  StatCardSection
};
