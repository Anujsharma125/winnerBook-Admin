import { CheckCircle2, Loader2, Mail, Phone, User, X, XCircle } from "lucide-react";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StudentDetailModal({ isOpen, loading = false, student = null, onClose }) {
  if (!isOpen) return null;

  const isActive = student?.isActive ?? student?.status !== "Inactive";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Student Details"
    >
      <div className="w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
          <h2 className="font-poppins text-[17.5px] font-bold text-[#0f254b]">
            Student Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]"
          >
            <X size={18} />
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-14 text-[#64748b]">
            <Loader2 size={26} className="mb-2 animate-spin text-[#2563eb]" />
            <p className="text-[13px]">Loading student details...</p>
          </div>
        ) : student ? (
          <div className="space-y-4 p-6">
            <div className="flex items-center gap-3.5">
              <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb]">
                <User size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-poppins text-[16px] font-bold text-[#0f254b]">
                  {student.name}
                </h3>
                <span
                  className={`mt-1 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 rounded-xl border border-[#edf2fa] bg-[#f8faff] p-4 text-[13px]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[#64748b]">
                  <Mail size={14} /> Email
                </span>
                <span className="font-semibold text-[#0f254b]">{student.email}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[#64748b]">
                  <Phone size={14} /> Mobile
                </span>
                <span className="font-semibold text-[#0f254b]">
                  {student.countryCode || "+91"} {student.mobile}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#64748b]">Mobile Verified</span>
                {student.isMobileVerified ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                    <CheckCircle2 size={14} /> Yes
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                    <XCircle size={14} /> No
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#64748b]">Email Verified</span>
                {student.isEmailVerified ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                    <CheckCircle2 size={14} /> Yes
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                    <XCircle size={14} /> No
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#64748b]">Joined On</span>
                <span className="font-semibold text-[#0f254b]">
                  {formatDate(student.createdAt || student.joinedOn)}
                </span>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl bg-[#0f254b] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1e3a6d]"
              >
                Close
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export { StudentDetailModal };
