const TONE_STYLES = {
  green: {
    iconBg: "bg-[linear-gradient(145deg,#edfcf3_0%,#dbf8e8_100%)]",
    iconColor: "text-[#16a34a]",
    iconRing: "ring-1 ring-[#bbf7d0]/75"
  },
  blue: {
    iconBg: "bg-[linear-gradient(145deg,#eef5ff_0%,#dfecff_100%)]",
    iconColor: "text-[#2563eb]",
    iconRing: "ring-1 ring-[#bfdbfe]/75"
  },
  purple: {
    iconBg: "bg-[linear-gradient(145deg,#f4efff_0%,#eae1ff_100%)]",
    iconColor: "text-[#7c3aed]",
    iconRing: "ring-1 ring-[#ddd6fe]/75"
  }
};
function ActivityItem({ activity, className = "" }) {
  const Icon = activity.icon;
  const toneStyle = TONE_STYLES[activity.tone];
  return <li
    className={`group -mx-2 flex items-center justify-between gap-3 rounded-[10px] px-2 py-3 transition-colors duration-150 hover:bg-[#f7faff] ${className}`}
  >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <span
    className={`grid size-[34px] shrink-0 place-items-center rounded-[10px] ${toneStyle.iconBg} ${toneStyle.iconColor} ${toneStyle.iconRing}`}
    aria-hidden="true"
  >
          <Icon size={16} strokeWidth={2.2} />
        </span>

        <p className="min-w-0 flex-1 text-[13px] font-medium leading-snug text-[#172b4d] sm:truncate">
          {activity.description}
        </p>
      </div>

      <span className="shrink-0 whitespace-nowrap text-[12px] font-normal text-[#64748b]">
        {activity.time}
      </span>
    </li>;
}
export {
  ActivityItem
};
