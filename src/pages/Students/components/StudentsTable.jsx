import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Eye,
  MoreVertical,
  Pencil,
  Power,
  User,
} from "lucide-react";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function StudentsTable({
  students,
  togglingId,
  onViewStudent,
  onEditStudent,
  onToggleActive,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("click", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("click", close);
      window.removeEventListener("keydown", onKey);
    };
  }, [openMenuId]);

  return (
    <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold tracking-[0.04em] text-[#64748b] uppercase">
              <th className="px-5 py-3.5">Student</th>
              <th className="px-4 py-3.5">Mobile</th>
              <th className="px-4 py-3.5">Verification</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Joined</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
            {students.map((student) => {
              const id = student._id || student.id;
              const isActive = student.isActive ?? student.status !== "Inactive";
              const menuOpen = openMenuId === id;

              return (
                <tr key={id} className="transition hover:bg-[#f8fbff]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#eef4ff] text-[#2563eb]">
                        <User size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#0f254b]">
                          {student.name}
                        </p>
                        <p className="truncate text-[12px] text-[#64748b]">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 font-medium text-[#334155]">
                    {student.countryCode || "+91"} {student.mobile}
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {student.isMobileVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          <CheckCircle2 size={11} /> Mobile
                        </span>
                      ) : null}
                      {student.isEmailVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                          <CheckCircle2 size={11} /> Email
                        </span>
                      ) : null}
                      {!student.isMobileVerified && !student.isEmailVerified ? (
                        <span className="text-[12px] text-[#64748b]">Unverified</span>
                      ) : null}
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                        isActive
                          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                          : "bg-slate-100 text-slate-600 ring-1 ring-slate-200"
                      }`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${
                          isActive ? "bg-emerald-500" : "bg-slate-400"
                        }`}
                      />
                      {isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                    {formatDate(student.createdAt || student.joinedOn)}
                  </td>

                  {/* 3-Dots Action Menu */}
                  <td className="relative px-5 py-3.5 text-right">
                    <div
                      className="relative inline-block text-left"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenMenuId(menuOpen ? null : id)}
                        aria-label={`Actions for ${student.name}`}
                        className="grid size-8 cursor-pointer place-items-center rounded-lg border border-[#e3eaf5] bg-white text-[#334e7b] transition hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#2563eb]"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {menuOpen ? (
                        <div className="absolute right-0 z-30 mt-1.5 w-[180px] overflow-hidden rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-[0_14px_34px_rgba(15,37,75,0.16)]">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onViewStudent(student);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
                          >
                            <Eye size={14} className="text-[#64748b]" />
                            View Details
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId(null);
                              onEditStudent(student);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
                          >
                            <Pencil size={14} className="text-[#64748b]" />
                            Edit Details
                          </button>

                          <div className="my-1 border-t border-[#edf2fa]" />

                          <button
                            type="button"
                            disabled={togglingId === id}
                            onClick={() => {
                              setOpenMenuId(null);
                              onToggleActive(student);
                            }}
                            className={`flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[12.5px] font-semibold disabled:opacity-50 ${
                              isActive
                                ? "text-amber-700 hover:bg-amber-50"
                                : "text-emerald-700 hover:bg-emerald-50"
                            }`}
                          >
                            <Power size={14} />
                            {isActive ? "Deactivate" : "Activate"}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export { StudentsTable };
