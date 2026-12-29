const DIFFICULTY_STYLES = {
  Easy: "bg-[#e8faef] text-[#15803d] ring-1 ring-[#bbf7d0]/80",
  Medium: "bg-[#fff7e0] text-[#b45309] ring-1 ring-[#fde68a]/85",
  Hard: "bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]/85"
};
function DifficultyBadge({
  difficulty,
  className = ""
}) {
  return <span
    className={`inline-flex min-w-[74px] items-center justify-center rounded-full px-3 py-1 text-[12px] font-semibold leading-none ${DIFFICULTY_STYLES[difficulty]} ${className}`}
  >
      {difficulty}
    </span>;
}
export {
  DifficultyBadge
};
