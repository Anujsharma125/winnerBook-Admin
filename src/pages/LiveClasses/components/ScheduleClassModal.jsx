import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  LIVE_CLASS_COURSES,
  LIVE_CLASS_INSTRUCTORS
} from "../../../data/liveClassesData";
const EMPTY_FORM = {
  title: "",
  course: "",
  instructor: "",
  isoDate: "",
  time24: "",
  durationMinutes: "60",
  description: "",
  meetingLink: ""
};
function ScheduleClassModal({
  isOpen,
  initialClass,
  onClose,
  onSubmit
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialClass);
  useEffect(() => {
    if (!isOpen) return;
    if (initialClass) {
      setForm({
        title: initialClass.title,
        course: initialClass.course,
        instructor: initialClass.instructor,
        isoDate: initialClass.isoDate,
        time24: initialClass.time24,
        durationMinutes: String(initialClass.durationMinutes),
        description: initialClass.description,
        meetingLink: initialClass.meetingLink ?? ""
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [isOpen, initialClass]);
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = "Class title is required.";
    }
    if (!form.course) {
      nextErrors.course = "Please select a course.";
    }
    if (!form.instructor) {
      nextErrors.instructor = "Please select an instructor.";
    }
    if (!form.isoDate || Number.isNaN(Date.parse(form.isoDate))) {
      nextErrors.isoDate = "Valid class date is required.";
    }
    if (!/^\d{2}:\d{2}$/.test(form.time24)) {
      nextErrors.time24 = "Valid start time is required.";
    }
    const duration = Number(form.durationMinutes);
    if (!form.durationMinutes.trim() || !Number.isFinite(duration) || duration <= 0) {
      nextErrors.durationMinutes = "Duration must be greater than zero.";
    }
    if (!form.description.trim()) {
      nextErrors.description = "Class description is required.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: form.title.trim(),
      course: form.course,
      instructor: form.instructor,
      isoDate: form.isoDate,
      time24: form.time24,
      durationMinutes: Math.round(Number(form.durationMinutes)),
      description: form.description.trim(),
      meetingLink: form.meetingLink.trim()
    });
  };
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="schedule-class-title"
    onClick={onClose}
  >
      <div
    className="max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2
    id="schedule-class-title"
    className="font-poppins text-[18px] font-bold tracking-[-0.2px] text-[#0f254b]"
  >
            {isEditing ? "Edit Scheduled Class" : "Schedule New Class"}
          </h2>

          <button
    type="button"
    onClick={onClose}
    aria-label="Close modal"
    className="grid size-8 cursor-pointer place-items-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
            <X size={18} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {
    /* Class Title */
  }
          <div>
            <label
    htmlFor="lc-title"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Class Title
            </label>
            <input
    id="lc-title"
    type="text"
    value={form.title}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, title: e.target.value }));
      if (errors.title) setErrors((prev) => ({ ...prev, title: void 0 }));
    }}
    placeholder="e.g. SSC CGL Mathematics – Trigonometry"
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-3 ${errors.title ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
            {errors.title ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {errors.title}
              </p> : null}
          </div>

          {
    /* Course & Instructor */
  }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
    htmlFor="lc-course"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Select Course
              </label>
              <select
    id="lc-course"
    value={form.course}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, course: e.target.value }));
      if (errors.course)
        setErrors((prev) => ({ ...prev, course: void 0 }));
    }}
    className={`h-[42px] w-full cursor-pointer rounded-[10px] border bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:outline-none focus:ring-3 ${errors.course ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  >
                <option value="">Select course</option>
                {LIVE_CLASS_COURSES.map((course) => <option key={course} value={course}>
                    {course}
                  </option>)}
              </select>
              {errors.course ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.course}
                </p> : null}
            </div>

            <div>
              <label
    htmlFor="lc-instructor"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Select Instructor
              </label>
              <select
    id="lc-instructor"
    value={form.instructor}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, instructor: e.target.value }));
      if (errors.instructor)
        setErrors((prev) => ({ ...prev, instructor: void 0 }));
    }}
    className={`h-[42px] w-full cursor-pointer rounded-[10px] border bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:outline-none focus:ring-3 ${errors.instructor ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  >
                <option value="">Select instructor</option>
                {LIVE_CLASS_INSTRUCTORS.map((inst) => <option key={inst} value={inst}>
                    {inst}
                  </option>)}
              </select>
              {errors.instructor ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.instructor}
                </p> : null}
            </div>
          </div>

          {
    /* Date, Start Time, Duration */
  }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label
    htmlFor="lc-date"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Class Date
              </label>
              <input
    id="lc-date"
    type="date"
    value={form.isoDate}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, isoDate: e.target.value }));
      if (errors.isoDate)
        setErrors((prev) => ({ ...prev, isoDate: void 0 }));
    }}
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3 text-[13px] text-[#0f254b] transition focus:outline-none focus:ring-3 ${errors.isoDate ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
              {errors.isoDate ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.isoDate}
                </p> : null}
            </div>

            <div>
              <label
    htmlFor="lc-time"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Start Time
              </label>
              <input
    id="lc-time"
    type="time"
    value={form.time24}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, time24: e.target.value }));
      if (errors.time24)
        setErrors((prev) => ({ ...prev, time24: void 0 }));
    }}
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3 text-[13px] text-[#0f254b] transition focus:outline-none focus:ring-3 ${errors.time24 ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
              {errors.time24 ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.time24}
                </p> : null}
            </div>

            <div>
              <label
    htmlFor="lc-duration"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Duration (min)
              </label>
              <input
    id="lc-duration"
    type="number"
    min={1}
    value={form.durationMinutes}
    onChange={(e) => {
      setForm((prev) => ({
        ...prev,
        durationMinutes: e.target.value
      }));
      if (errors.durationMinutes)
        setErrors((prev) => ({ ...prev, durationMinutes: void 0 }));
    }}
    placeholder="60"
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3.5 text-[13.5px] text-[#0f254b] tabular-nums transition focus:outline-none focus:ring-3 ${errors.durationMinutes ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
              {errors.durationMinutes ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.durationMinutes}
                </p> : null}
            </div>
          </div>

          {
    /* Class Description */
  }
          <div>
            <label
    htmlFor="lc-description"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Class Description
            </label>
            <textarea
    id="lc-description"
    rows={3}
    value={form.description}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, description: e.target.value }));
      if (errors.description)
        setErrors((prev) => ({ ...prev, description: void 0 }));
    }}
    placeholder="Topics and agenda covered in this session..."
    className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-3 ${errors.description ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
            {errors.description ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {errors.description}
              </p> : null}
          </div>

          {
    /* Meeting Link (optional) */
  }
          <div>
            <label
    htmlFor="lc-link"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Meeting Link <span className="font-normal text-[#64748b]">(optional)</span>
            </label>
            <input
    id="lc-link"
    type="url"
    value={form.meetingLink}
    onChange={(e) => setForm((prev) => ({ ...prev, meetingLink: e.target.value }))}
    placeholder="https://meet.topperbook.local/session-link"
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          {
    /* Actions */
  }
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
    type="button"
    onClick={onClose}
    className="cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#f8faff] hover:text-[#0f254b]"
  >
              Cancel
            </button>
            <button
    type="submit"
    className="cursor-pointer rounded-[10px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
              {isEditing ? "Save Changes" : "Schedule Class"}
            </button>
          </div>
        </form>
      </div>
    </div>;
}
export {
  ScheduleClassModal
};
