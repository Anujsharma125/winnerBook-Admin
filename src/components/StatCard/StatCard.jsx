import { ArrowUp } from "lucide-react";
const TONE_STYLES = {
  blue: {
    iconBg: "bg-[linear-gradient(145deg,#eef5ff_0%,#dceaff_100%)]",
    iconColor: "text-[#2563eb]",
    iconRing: "ring-1 ring-[#bfdbfe]/75"
  },
  green: {
    iconBg: "bg-[linear-gradient(145deg,#edfcf3_0%,#d4f7e4_100%)]",
    iconColor: "text-[#16a34a]",
    iconRing: "ring-1 ring-[#bbf7d0]/85"
  },
  purple: {
    iconBg: "bg-[linear-gradient(145deg,#f4efff_0%,#e7dcff_100%)]",
    iconColor: "text-[#7c3aed]",
    iconRing: "ring-1 ring-[#ddd6fe]/85"
  },
  amber: {
    iconBg: "bg-[linear-gradient(145deg,#fff9e6_0%,#fef0c3_100%)]",
    iconColor: "text-[#d97706]",
    iconRing: "ring-1 ring-[#fde68a]/85"
  }
};
function StatCard({ stat, className = "" }) {
  const Icon = stat.icon;
  const toneStyle = TONE_STYLES[stat.tone];
  return <article
    className={`group flex h-full min-w-0 items-center gap-3 rounded-[16px] border border-[#e4ecf7] bg-white px-3.5 py-[18px] shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] transition-all duration-250 ease-out hover:-translate-y-[2.5px] hover:border-[#cddbf0] hover:shadow-[0_4px_10px_rgba(15,37,75,0.06),0_14px_30px_rgba(15,37,75,0.09)] min-[1440px]:px-4 ${className}`}
  >
      <div
    className={`grid size-[52px] shrink-0 place-items-center rounded-[14px] ${toneStyle.iconBg} ${toneStyle.iconColor} ${toneStyle.iconRing}`}
    aria-hidden="true"
  >
        <Icon size={26} strokeWidth={1.9} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium leading-snug text-[#475569] sm:text-[13.5px]">
          {stat.title}
        </p>

        <p className="mt-1 whitespace-nowrap text-[24px] font-bold leading-[1.15] tracking-[-0.035em] text-[#0f254b] tabular-nums min-[1420px]:text-[27px]">
          {stat.value}
        </p>

        <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#eaf9f0] px-2 py-[3px] text-[12px] font-semibold leading-none text-[#15803d] ring-1 ring-[#bbf7d0]/75">
          <ArrowUp size={12} strokeWidth={2.5} aria-hidden="true" />
          <span>{stat.growth}</span>
        </div>
      </div>
    </article>;
}
export {
  StatCard
};
