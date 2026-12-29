const TONE_STYLES = {
  blue: {
    cardBg: "bg-[linear-gradient(180deg,#f1f6ff_0%,#e7f0ff_100%)]",
    cardBorder: "border-[#dce8fd] hover:border-[#bfd6fb]",
    iconColor: "text-[#1d6ce0]"
  },
  purple: {
    cardBg: "bg-[linear-gradient(180deg,#f5f1ff_0%,#ece5ff_100%)]",
    cardBorder: "border-[#e4dafd] hover:border-[#cfc0fb]",
    iconColor: "text-[#7c3aed]"
  },
  green: {
    cardBg: "bg-[linear-gradient(180deg,#eefcf3_0%,#e2f7eb_100%)]",
    cardBorder: "border-[#d3f3e0] hover:border-[#b0e9c8]",
    iconColor: "text-[#16a34a]"
  },
  lavender: {
    cardBg: "bg-[linear-gradient(180deg,#f7f3ff_0%,#efe9fe_100%)]",
    cardBorder: "border-[#e7ddfc] hover:border-[#d4c4fa]",
    iconColor: "text-[#7c3aed]"
  },
  amber: {
    cardBg: "bg-[linear-gradient(180deg,#fffaeb_0%,#fef2d4_100%)]",
    cardBorder: "border-[#fbe9bc] hover:border-[#f6d78a]",
    iconColor: "text-[#d97706]"
  }
};
function QuickActionCard({
  action,
  onClick,
  className = ""
}) {
  const Icon = action.icon;
  const toneStyle = TONE_STYLES[action.tone];
  return <button
    type="button"
    onClick={() => onClick?.(action)}
    className={`group flex h-full min-h-[128px] w-full cursor-pointer flex-col items-center justify-center rounded-[15px] border px-4 py-5 text-center transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(15,37,75,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${toneStyle.cardBg} ${toneStyle.cardBorder} ${className}`}
  >
      <Icon
    size={32}
    strokeWidth={1.9}
    className={`shrink-0 transition-transform duration-200 group-hover:scale-105 ${toneStyle.iconColor}`}
    aria-hidden="true"
  />
      <span className="mt-3 text-[14px] font-semibold leading-snug text-[#162b4d]">
        {action.title}
      </span>
    </button>;
}
export {
  QuickActionCard
};
