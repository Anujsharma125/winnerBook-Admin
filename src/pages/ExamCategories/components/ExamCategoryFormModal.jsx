import { useEffect, useState } from "react";
import { ImagePlus, Loader2, Trash2, X } from "lucide-react";
import { resolveCategoryImageUrl } from "../../../services/examCategoryService";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function ExamCategoryFormModal({
  isOpen,
  mode = "create",
  initialCategory = null,
  submitting = false,
  apiError = "",
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("active");
  const [priority, setPriority] = useState(0);
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    if (mode === "edit" && initialCategory) {
      setName(initialCategory.name || "");
      setSlug(initialCategory.slug || "");
      setSlugManuallyEdited(true);
      setDescription(initialCategory.description || "");
      setStatus(initialCategory.status || "active");
      setPriority(Number(initialCategory.priority ?? 0));
      setImageFile(null);
      setPreviewUrl(resolveCategoryImageUrl(initialCategory.image));
    } else {
      setName("");
      setSlug("");
      setSlugManuallyEdited(false);
      setDescription("");
      setStatus("active");
      setPriority(0);
      setImageFile(null);
      setPreviewUrl("");
    }
    setError("");
  }, [isOpen, mode, initialCategory]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  if (!isOpen) return null;

  const handleNameChange = (value) => {
    setName(value);
    if (!slugManuallyEdited) {
      setSlug(slugify(value));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleClearImage = () => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setImageFile(null);
    setPreviewUrl("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedSlug = slug.trim().toLowerCase();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setError("Category name must be between 2 and 100 characters.");
      return;
    }
    if (trimmedSlug.length < 2 || trimmedSlug.length > 120) {
      setError("Slug must be between 2 and 120 characters.");
      return;
    }
    if (description.trim().length > 1000) {
      setError("Description cannot exceed 1000 characters.");
      return;
    }
    const parsedPriority = Number(priority);
    if (Number.isNaN(parsedPriority) || parsedPriority < 0) {
      setError("Priority must be 0 or greater.");
      return;
    }

    setError("");
    onSubmit({
      name: trimmedName,
      slug: trimmedSlug,
      description: description.trim(),
      status,
      priority: parsedPriority,
      imageFile,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={mode === "edit" ? "Edit Exam Category" : "Create Exam Category"}
    >
      <div className="w-full max-w-[560px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-[0_24px_60px_rgba(6,21,45,0.28)]">
        <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
          <div>
            <h2 className="font-poppins text-[18px] font-bold text-[#0f254b]">
              {mode === "edit" ? "Edit Exam Category" : "Create Exam Category"}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#64748b]">
              {mode === "edit"
                ? "Update category details, priority, or image"
                : "Add a new exam category to organize courses & test series"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b] transition hover:bg-[#f1f5f9] hover:text-[#0f254b]"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[80vh] space-y-4 overflow-y-auto px-6 py-5">
          {error || apiError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">
              {error || apiError}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. SSC CGL"
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Slug <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={slug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setSlug(e.target.value.toLowerCase());
                }}
                placeholder="e.g. ssc-cgl"
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 font-mono text-[13px] text-[#0f254b] transition focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              Description
            </label>
            <textarea
              rows={3}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description about this exam category..."
              className="w-full resize-none rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:bg-white focus:outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Priority (0 = Highest)
              </label>
              <input
                type="number"
                min={0}
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              Category Image
            </label>
            <div className="flex items-center gap-4">
              {previewUrl ? (
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-[#dce5f2] bg-[#f8faff]">
                  <img
                    src={previewUrl}
                    alt="Category preview"
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleClearImage}
                    title="Remove selected image"
                    className="absolute top-1 right-1 grid size-6 cursor-pointer place-items-center rounded-full bg-black/65 text-white hover:bg-red-600"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ) : null}

              <label className="flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#bfd1ec] bg-[#f8faff] px-4 py-4 text-center transition hover:border-[#2563eb] hover:bg-[#eff5ff]">
                <ImagePlus size={20} className="mb-1 text-[#2563eb]" />
                <span className="text-[12.5px] font-semibold text-[#0f254b]">
                  {imageFile ? imageFile.name : "Click to upload category image"}
                </span>
                <span className="mt-0.5 text-[11px] text-[#64748b]">
                  PNG, JPG, WEBP supported
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-[#edf2fa] pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="cursor-pointer rounded-xl border border-[#dce5f2] bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] transition hover:bg-[#f8faff]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : null}
              {mode === "edit" ? "Save Changes" : "Create Category"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { ExamCategoryFormModal };
