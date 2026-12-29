import { useEffect, useState } from "react";
import { X } from "lucide-react";
const EMPTY_STATE = {
  name: "",
  description: "",
  category: "",
  lessons: "",
  pdfs: "",
  status: "Draft"
};
const COURSE_CATEGORIES = ["SSC", "Railways", "UPSC", "Banking", "State Exams"];
function CourseFormModal({
  isOpen,
  initialCourse,
  onClose,
  onSubmit
}) {
  const [form, setForm] = useState(EMPTY_STATE);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialCourse);
  useEffect(() => {
    if (!isOpen) return;
    if (initialCourse) {
      setForm({
        name: initialCourse.name,
        description: initialCourse.description,
        category: initialCourse.category,
        lessons: String(initialCourse.lessons),
        pdfs: String(initialCourse.pdfs),
        status: initialCourse.status
      });
    } else {
      setForm(EMPTY_STATE);
    }
    setErrors({});
  }, [isOpen, initialCourse]);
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
    if (!form.name.trim()) {
      nextErrors.name = "Course name is required.";
    }
    if (!form.description.trim()) {
      nextErrors.description = "Course description is required.";
    }
    if (!form.category.trim()) {
      nextErrors.category = "Category is required.";
    }
    const lessonsNum = Number(form.lessons);
    if (!form.lessons.trim() || !Number.isInteger(lessonsNum) || lessonsNum < 1) {
      nextErrors.lessons = "Enter at least 1 lesson.";
    }
    const pdfsNum = Number(form.pdfs);
    if (!form.pdfs.trim() || !Number.isInteger(pdfsNum) || pdfsNum < 0) {
      nextErrors.pdfs = "Enter 0 or more PDFs.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      lessons: Number(form.lessons),
      pdfs: Number(form.pdfs),
      status: form.status
    });
  };
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="course-modal-title"
    onClick={onClose}
  >
      <div
    className="max-h-[90vh] w-full max-w-[500px] overflow-y-auto rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2
    id="course-modal-title"
    className="font-poppins text-[18px] font-bold tracking-[-0.2px] text-[#0f254b]"
  >
            {isEditing ? "Edit Course" : "Create Course"}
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
    /* Course Name */
  }
          <div>
            <label
    htmlFor="course-name"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Course Name
            </label>
            <input
    id="course-name"
    type="text"
    value={form.name}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, name: e.target.value }));
      if (errors.name) setErrors((prev) => ({ ...prev, name: void 0 }));
    }}
    placeholder="e.g. SSC CGL Complete Course"
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-3 ${errors.name ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
            {errors.name ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {errors.name}
              </p> : null}
          </div>

          {
    /* Course Description */
  }
          <div>
            <label
    htmlFor="course-description"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Course Description
            </label>
            <textarea
    id="course-description"
    rows={3}
    value={form.description}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, description: e.target.value }));
      if (errors.description)
        setErrors((prev) => ({ ...prev, description: void 0 }));
    }}
    placeholder="Describe what students will learn in this course..."
    className={`w-full rounded-[10px] border bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-3 ${errors.description ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
            {errors.description ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {errors.description}
              </p> : null}
          </div>

          {
    /* Category & Status */
  }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
    htmlFor="course-category"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Category
              </label>
              <select
    id="course-category"
    value={form.category}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, category: e.target.value }));
      if (errors.category)
        setErrors((prev) => ({ ...prev, category: void 0 }));
    }}
    className={`h-[42px] w-full cursor-pointer rounded-[10px] border bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:outline-none focus:ring-3 ${errors.category ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  >
                <option value="">Select category</option>
                {COURSE_CATEGORIES.map((category) => <option key={category} value={category}>
                    {category}
                  </option>)}
              </select>
              {errors.category ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.category}
                </p> : null}
            </div>

            <div>
              <label
    htmlFor="course-status"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Status
              </label>
              <select
    id="course-status"
    value={form.status}
    onChange={(e) => setForm((prev) => ({
      ...prev,
      status: e.target.value
    }))}
    className="h-[42px] w-full cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
              </select>
            </div>
          </div>

          {
    /* Lessons & PDFs */
  }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
    htmlFor="course-lessons"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Number of Lessons
              </label>
              <input
    id="course-lessons"
    type="number"
    min={1}
    value={form.lessons}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, lessons: e.target.value }));
      if (errors.lessons)
        setErrors((prev) => ({ ...prev, lessons: void 0 }));
    }}
    placeholder="e.g. 120"
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] tabular-nums transition focus:outline-none focus:ring-3 ${errors.lessons ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
              {errors.lessons ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.lessons}
                </p> : null}
            </div>

            <div>
              <label
    htmlFor="course-pdfs"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Number of PDFs
              </label>
              <input
    id="course-pdfs"
    type="number"
    min={0}
    value={form.pdfs}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, pdfs: e.target.value }));
      if (errors.pdfs)
        setErrors((prev) => ({ ...prev, pdfs: void 0 }));
    }}
    placeholder="e.g. 40"
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] tabular-nums transition focus:outline-none focus:ring-3 ${errors.pdfs ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
              {errors.pdfs ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.pdfs}
                </p> : null}
            </div>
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
              {isEditing ? "Save Changes" : "Create Course"}
            </button>
          </div>
        </form>
      </div>
    </div>;
}
export {
  CourseFormModal
};
