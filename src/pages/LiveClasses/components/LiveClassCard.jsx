import { Clock, ExternalLink, Users } from "lucide-react";
function LiveClassCard({
  liveClass,
  onManage,
  onViewDetails
}) {
  return <article className="flex flex-col justify-between rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#cddbf0] hover:shadow-[0_6px_18px_rgba(15,37,75,0.08)]">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-[#eef5ff] px-3 py-1 text-[11.5px] font-semibold text-[#1d6ce0] ring-1 ring-[#bfdbfe]/80">
            {liveClass.course}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fef2f2] px-3 py-1 text-[11.5px] font-bold tracking-[0.4px] text-[#dc2626] ring-1 ring-[#fecaca]/90">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef4444] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#dc2626]" />
            </span>
            LIVE
          </span>
        </div>

        <h3 className="mt-3.5 font-poppins text-[17px] font-bold leading-snug text-[#0f254b]">
          {liveClass.title}
        </h3>
        <p className="mt-1 text-[13px] font-medium text-[#475569]">
          Instructor:{" "}
          <span className="font-semibold text-[#1e355d]">
            {liveClass.instructor}
          </span>
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-[12px] border border-[#eef2f8] bg-[#f8faff] px-3.5 py-2.5 text-[12.5px] font-medium text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-[#2563eb]" aria-hidden="true" />
            <span>
              {liveClass.startTime} · {liveClass.durationMinutes} Minutes
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} className="text-[#16a34a]" aria-hidden="true" />
            <span className="font-semibold text-[#0f254b] tabular-nums">
              {liveClass.studentsJoined} Students Joined
            </span>
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
    type="button"
    onClick={() => onManage(liveClass)}
    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.25)] transition-all hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
          <ExternalLink size={14} strokeWidth={2.2} aria-hidden="true" />
          <span>Manage Class</span>
        </button>

        <button
    type="button"
    onClick={() => onViewDetails(liveClass)}
    className="inline-flex flex-1 cursor-pointer items-center justify-center rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#1e355d] transition-colors hover:border-[#93c5fd] hover:bg-[#f4f8ff] hover:text-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
          View Details
        </button>
      </div>
    </article>;
}
export {
  LiveClassCard
};
