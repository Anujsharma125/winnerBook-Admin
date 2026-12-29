import { useEffect } from "react";
import { Calendar, Clock, MonitorPlay, Users, X } from "lucide-react";
const STATUS_BADGE = {
  LIVE: "bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]/90",
  Scheduled: "bg-[#eef5ff] text-[#1d6ce0] ring-1 ring-[#bfdbfe]/80",
  Completed: "bg-[#e8faef] text-[#15803d] ring-1 ring-[#bbf7d0]/80"
};
function ClassDetailsModal({
  liveClass,
  onClose
}) {
  useEffect(() => {
    if (!liveClass) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [liveClass, onClose]);
  if (!liveClass) return null;
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="class-details-title"
    onClick={onClose}
  >
      <div
    className="w-full max-w-[480px] rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-[#eef5ff] text-[#2563eb] ring-1 ring-[#bfdbfe]/80">
              <MonitorPlay size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <span
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[liveClass.status]}`}
  >
                {liveClass.status}
              </span>
              <h2
    id="class-details-title"
    className="mt-1.5 font-poppins text-[17px] font-bold leading-snug text-[#0f254b]"
  >
                {liveClass.title}
              </h2>
            </div>
          </div>

          <button
    type="button"
    onClick={onClose}
    aria-label="Close modal"
    className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
            <X size={18} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>

        <p className="mb-4 text-[13px] leading-relaxed text-[#475569]">
          {liveClass.description}
        </p>

        <dl className="divide-y divide-[#eef2f8] rounded-[14px] border border-[#e4ecf7] bg-[#f9fbff] px-4 py-1 text-[13px]">
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Course</dt>
            <dd className="text-right font-semibold text-[#0f254b]">
              {liveClass.course}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="font-medium text-[#64748b]">Instructor</dt>
            <dd className="text-right font-semibold text-[#1e355d]">
              {liveClass.instructor}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="inline-flex items-center gap-1.5 font-medium text-[#64748b]">
              <Calendar size={14} className="text-[#2563eb]" aria-hidden="true" />
              <span>Date &amp; Time</span>
            </dt>
            <dd className="text-right font-medium text-[#0f254b]">
              {liveClass.date} · {liveClass.startTime}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="inline-flex items-center gap-1.5 font-medium text-[#64748b]">
              <Clock size={14} className="text-[#2563eb]" aria-hidden="true" />
              <span>Duration</span>
            </dt>
            <dd className="text-right font-medium text-[#0f254b]">
              {liveClass.durationMinutes} Minutes
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-3">
            <dt className="inline-flex items-center gap-1.5 font-medium text-[#64748b]">
              <Users size={14} className="text-[#16a34a]" aria-hidden="true" />
              <span>Students Joined</span>
            </dt>
            <dd className="text-right font-semibold text-[#0f254b] tabular-nums">
              {liveClass.studentsJoined}
            </dd>
          </div>
          {liveClass.meetingLink ? <div className="flex flex-col gap-1 py-3">
              <dt className="font-medium text-[#64748b]">Meeting Link</dt>
              <dd className="truncate font-medium text-[#2563eb]">
                {liveClass.meetingLink}
              </dd>
            </div> : null}
        </dl>

        <div className="mt-5 flex justify-end">
          <button
    type="button"
    onClick={onClose}
    className="cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#f8faff] hover:text-[#0f254b]"
  >
            Close
          </button>
        </div>
      </div>
    </div>;
}
export {
  ClassDetailsModal
};
