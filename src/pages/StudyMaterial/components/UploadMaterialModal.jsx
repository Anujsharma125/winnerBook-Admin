import { useEffect, useState } from "react";
import { FileText, Upload, X } from "lucide-react";
function formatToday() {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(/* @__PURE__ */ new Date());
}
function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
function UploadMaterialModal({
  isOpen,
  initialMaterial,
  onClose,
  onSubmit
}) {
  const [form, setForm] = useState({
    title: "",
    type: "PDF",
    description: "",
    fileName: "",
    size: "",
    uploadedOn: formatToday()
  });
  const [errors, setErrors] = useState({});
  const [isDragging, setIsDragging] = useState(false);
  const isEditing = Boolean(initialMaterial);
  useEffect(() => {
    if (!isOpen) return;
    if (initialMaterial) {
      setForm({
        title: initialMaterial.title,
        type: initialMaterial.type,
        description: initialMaterial.description ?? "",
        fileName: initialMaterial.fileName ?? "",
        size: initialMaterial.size,
        uploadedOn: initialMaterial.uploadedOn
      });
    } else {
      setForm({
        title: "",
        type: "PDF",
        description: "",
        fileName: "",
        size: "",
        uploadedOn: formatToday()
      });
    }
    setErrors({});
    setIsDragging(false);
  }, [isOpen, initialMaterial]);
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
  const applySelectedFile = (file) => {
    if (!file) return;
    setForm((prev) => ({
      ...prev,
      fileName: file.name,
      size: formatFileSize(file.size)
    }));
    if (errors.file) {
      setErrors((prev) => ({ ...prev, file: void 0 }));
    }
  };
  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) {
      nextErrors.title = "Material title is required.";
    }
    if (!form.type) {
      nextErrors.type = "Category is required.";
    }
    if (!isEditing && !form.fileName.trim()) {
      nextErrors.file = "Please select a file to upload.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate() || !form.type) return;
    onSubmit({
      title: form.title.trim(),
      type: form.type,
      description: form.description.trim(),
      fileName: form.fileName.trim(),
      size: form.size || "2.4 MB",
      uploadedOn: form.uploadedOn.trim() || formatToday()
    });
  };
  return <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
    aria-labelledby="material-modal-title"
    onClick={onClose}
  >
      <div
    className="max-h-[90vh] w-full max-w-[510px] overflow-y-auto rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2
    id="material-modal-title"
    className="font-poppins text-[18px] font-bold tracking-[-0.2px] text-[#0f254b]"
  >
            {isEditing ? "Edit Study Material" : "Upload Study Material"}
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
    /* Material Title */
  }
          <div>
            <label
    htmlFor="material-title"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Material Title
            </label>
            <input
    id="material-title"
    type="text"
    value={form.title}
    onChange={(e) => {
      setForm((prev) => ({ ...prev, title: e.target.value }));
      if (errors.title)
        setErrors((prev) => ({ ...prev, title: void 0 }));
    }}
    placeholder="e.g. Indian Polity – Complete Notes"
    className={`h-[42px] w-full rounded-[10px] border bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:outline-none focus:ring-3 ${errors.title ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  />
            {errors.title ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {errors.title}
              </p> : null}
          </div>

          {
    /* Category & Uploaded Date */
  }
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
    htmlFor="material-category"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Category
              </label>
              <select
    id="material-category"
    value={form.type}
    onChange={(e) => {
      setForm((prev) => ({
        ...prev,
        type: e.target.value
      }));
      if (errors.type)
        setErrors((prev) => ({ ...prev, type: void 0 }));
    }}
    className={`h-[42px] w-full cursor-pointer rounded-[10px] border bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:outline-none focus:ring-3 ${errors.type ? "border-[#ef4444] focus:border-[#ef4444] focus:ring-[#ef4444]/15" : "border-[#dce5f2] focus:border-[#2563eb] focus:ring-[#2563eb]/15"}`}
  >
                <option value="">Select category</option>
                <option value="Notes">Notes</option>
                <option value="PDF">PDF</option>
                <option value="Book">Books</option>
                <option value="Other">Other</option>
              </select>
              {errors.type ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                  {errors.type}
                </p> : null}
            </div>

            <div>
              <label
    htmlFor="material-date"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
                Uploaded Date
              </label>
              <input
    id="material-date"
    type="text"
    value={form.uploadedOn}
    onChange={(e) => setForm((prev) => ({ ...prev, uploadedOn: e.target.value }))}
    placeholder="e.g. 12 Nov 2025"
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
            </div>
          </div>

          {
    /* Description */
  }
          <div>
            <label
    htmlFor="material-description"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Description <span className="font-normal text-[#64748b]">(optional)</span>
            </label>
            <textarea
    id="material-description"
    rows={2}
    value={form.description}
    onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
    placeholder="Brief notes about this resource..."
    className="w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          {
    /* Drag-and-Drop File Upload */
  }
          <div>
            <span className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]">
              File Upload
            </span>
            <label
    onDragOver={(e) => {
      e.preventDefault();
      setIsDragging(true);
    }}
    onDragLeave={() => setIsDragging(false)}
    onDrop={(e) => {
      e.preventDefault();
      setIsDragging(false);
      applySelectedFile(e.dataTransfer.files?.[0]);
    }}
    className={`flex cursor-pointer flex-col items-center justify-center rounded-[14px] border border-dashed px-4 py-6 text-center transition-colors ${isDragging ? "border-[#2563eb] bg-[#edf4ff]" : errors.file ? "border-[#ef4444] bg-[#fef7f7]" : "border-[#bfd6fb] bg-[#f7faff] hover:border-[#60a5fa] hover:bg-[#f0f6ff]"}`}
  >
              <span className="mb-2.5 grid size-10 place-items-center rounded-full bg-white text-[#2563eb] shadow-xs ring-1 ring-[#dbeafe]">
                <Upload size={18} strokeWidth={2.1} aria-hidden="true" />
              </span>
              <p className="text-[13.5px] font-semibold text-[#0f254b]">
                Drag and drop your file here
              </p>
              <p className="mt-0.5 text-[12.5px] font-medium text-[#2563eb]">
                or browse files
              </p>
              <p className="mt-2 text-[11px] font-medium text-[#64748b]">
                Accepted formats: PDF, DOC, DOCX
              </p>

              <input
    type="file"
    accept=".pdf,.doc,.docx"
    className="sr-only"
    onChange={(e) => applySelectedFile(e.target.files?.[0])}
  />
            </label>

            {form.fileName ? <div className="mt-2.5 flex items-center justify-between gap-2 rounded-[10px] border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[12.5px]">
                <span className="flex min-w-0 items-center gap-2 font-semibold text-[#0f254b]">
                  <FileText
    size={15}
    className="shrink-0 text-[#2563eb]"
    aria-hidden="true"
  />
                  <span className="truncate">{form.fileName}</span>
                </span>
                {form.size ? <span className="shrink-0 text-[11.5px] font-medium text-[#64748b]">
                    {form.size}
                  </span> : null}
              </div> : null}

            {errors.file ? <p className="mt-1 text-[12px] font-medium text-[#dc2626]">
                {errors.file}
              </p> : null}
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
              {isEditing ? "Save Changes" : "Upload Material"}
            </button>
          </div>
        </form>
      </div>
    </div>;
}
export {
  UploadMaterialModal
};
