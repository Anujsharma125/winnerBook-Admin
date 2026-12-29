import { QUICK_ACTIONS } from "../../data/dashboardData";
import { QuickActionCard } from "./QuickActionCard";
function QuickActions({
  title = "Quick Actions",
  actions = QUICK_ACTIONS,
  onActionClick,
  className = ""
}) {
  return <section
    aria-label={title}
    className={`w-full rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] ${className}`}
  >
      <h2 className="mb-4 font-poppins text-[17.5px] font-bold tracking-[-0.2px] text-[#0f254b]">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
        {actions.map((action) => <QuickActionCard
    key={action.id}
    action={action}
    onClick={onActionClick}
  />)}
      </div>
    </section>;
}
export {
  QuickActions
};
