import { useEffect, useState } from "react";
import { FileText, ImagePlus, Loader2, Trash2, X } from "lucide-react";
import { resolveSeriesAssetUrl } from "../../../services/testSeriesService";

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function resolveCategoryId(examCategory) {
  if (!examCategory) return "";
  if (typeof examCategory === "string") return examCategory;
  return examCategory._id || examCategory.id || "";
}

function TestSeriesFormModal({
  isOpen,
  initialItem = null,
  categories = [],
  submitting = false,
  onClose,
  onSubmit,
}) {
  const isEditing = Boolean(initialItem);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [examCategory, setExamCategory] = useState("");
  const [purchaseType, setPurchaseType] = useState("paid");
  const [price, setPrice] = useState("499");
  const [gstPercentage, setGstPercentage] = useState("18");
  const [validityDays, setValidityDays] = useState("365");
  const [priority, setPriority] = useState("0");
  const [status, setStatus] = useState("active");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [questionPdfFile, setQuestionPdfFile] = useState(null);
  const [existingPdfName, setExistingPdfName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    if (initialItem) {
      const numericPrice = Number(initialItem.price ?? 0);
      const inferredType =
        initialItem.purchaseType || (numericPrice === 0 ? "free" : "paid");

      setName(initialItem.name || "");
      setSlug(initialItem.slug || "");
      setSlugManuallyEdited(true);
      setExamCategory(resolveCategoryId(initialItem.examCategory));
      setPurchaseType(inferredType);
      setPrice(String(numericPrice));
      setGstPercentage(String(initialItem.gstPercentage ?? 0));
      setValidityDays(
        initialItem.validityDays ? String(initialItem.validityDays) : ""
      );
      setPriority(String(initialItem.priority ?? 0));
      setStatus(initialItem.status || "active");
      setDescription(initialItem.description || "");
      setImageFile(null);
      setPreviewUrl(resolveSeriesAssetUrl(initialItem.image));
      setQuestionPdfFile(null);
      setExistingPdfName(
        initialItem.questionPdf ? String(initialItem.questionPdf).split("/").pop() : ""
      );
    } else {
      const firstCat = categories[0];
      setName("");
      setSlug("");
      setSlugManuallyEdited(false);
      setExamCategory(firstCat ? firstCat._id || firstCat.id : "");
      setPurchaseType("paid");
      setPrice("499");
      setGstPercentage("0");
      setValidityDays("");
      setPriority("0");
      setStatus("active");
      setDescription("");
      setImageFile(null);
      setPreviewUrl("");
      setQuestionPdfFile(null);
      setExistingPdfName("");
    }
    setError("");
  }, [isOpen, initialItem, categories]);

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

  const handlePurchaseTypeChange = (nextType) => {
    setPurchaseType(nextType);
    if (nextType === "free") {
      setPrice("0");
    } else if (Number(price) === 0) {
      setPrice("499");
    }
  };

  const handleImageChange = (e) => {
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
    const numericPrice = Number(price);
    const numericGst = Number(gstPercentage || 0);
    const numericPriority = Number(priority || 0);
    const numericValidity = validityDays.trim() ? Number(validityDays) : null;

    if (trimmedName.length < 2 || trimmedName.length > 160) {
      setError("Name must be between 2 and 160 characters.");
      return;
    }
    if (trimmedSlug && (trimmedSlug.length < 2 || trimmedSlug.length > 180)) {
      setError("Slug must be between 2 and 180 characters.");
      return;
    }
    if (!examCategory) {
      setError("Please select an Exam Category.");
      return;
    }
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setError("Price must be 0 or greater.");
      return;
    }
    if (purchaseType === "free" && numericPrice !== 0) {
      setError("Free test series must have price 0.");
      return;
    }
    if (purchaseType === "paid" && numericPrice <= 0) {
      setError("Paid test series must have price greater than 0.");
      return;
    }
    if (Number.isNaN(numericGst) || numericGst < 0 || numericGst > 100) {
      setError("GST percentage must be between 0 and 100.");
      return;
    }
    if (
      numericValidity !== null &&
      (!Number.isInteger(numericValidity) || numericValidity < 1)
    ) {
      setError("Validity days must be a whole number of at least 1.");
      return;
    }
    if (!Number.isInteger(numericPriority) || numericPriority < 0) {
      setError("Priority must be an integer 0 or greater.");
      return;
    }
    if (description.trim().length > 3000) {
      setError("Description cannot exceed 3000 characters.");
      return;
    }

    setError("");
    onSubmit({
      name: trimmedName,
      slug: trimmedSlug || undefined,
      description: description.trim(),
      examCategory,
      purchaseType,
      price: numericPrice,
      gstPercentage: numericGst,
      status,
      priority: numericPriority,
      validityDays: numericValidity,
      imageFile,
      questionPdfFile,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? "Edit Test Series" : "Create Test Series"}
    >
      <div className="w-full max-w-[660px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-[0_24px_60px_rgba(6,21,45,0.28)]">
        <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
          <div>
            <h2 className="font-poppins text-[18px] font-bold text-[#0f254b]">
              {isEditing ? "Edit Test Series" : "Create Test Series"}
            </h2>
            <p className="mt-0.5 text-[12px] text-[#64748b]">
              {isEditing
                ? "Update test series details, pricing, image, or question PDF"
                : "Add a new test series under an exam category"}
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

        <form onSubmit={handleSubmit} className="max-h-[82vh] space-y-4 overflow-y-auto px-6 py-5">
          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">
              {error}
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Test Series Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                minLength={2}
                maxLength={160}
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. SSC CGL Tier-1 Mock Pack"
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Slug (optional)
              </label>
              <input
                type="text"
                maxLength={180}
                value={slug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setSlug(e.target.value.toLowerCase());
                }}
                placeholder="ssc-cgl-tier-1-mock-pack"
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 font-mono text-[13px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Exam Category <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={examCategory}
                onChange={(e) => setExamCategory(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              >
                <option value="">Select category...</option>
                {categories.map((cat) => {
                  const id = cat._id || cat.id;
                  return (
                    <option key={id} value={id}>
                      {cat.name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Purchase Type
              </label>
              <select
                value={purchaseType}
                onChange={(e) => handlePurchaseTypeChange(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2.5 text-[13.5px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              >
                <option value="paid">Paid</option>
                <option value="free">Free</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Price (₹) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min={0}
                step="0.01"
                disabled={purchaseType === "free"}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                GST (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step="0.01"
                value={gstPercentage}
                onChange={(e) => setGstPercentage(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Priority
              </label>
              <input
                type="number"
                min={0}
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              Validity Days (optional)
            </label>
            <input
              type="number"
              min={1}
              value={validityDays}
              onChange={(e) => setValidityDays(e.target.value)}
              placeholder="Leave blank for lifetime / unlimited validity"
              className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              Description
            </label>
            <textarea
              rows={3}
              maxLength={3000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what tests and features are included..."
              className="w-full resize-none rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Cover Image Upload */}
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Cover Image
              </label>
              <div className="flex items-center gap-3">
                {previewUrl ? (
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-[#dce5f2]">
                    <img
                      src={previewUrl}
                      alt="Series preview"
                      className="size-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={handleClearImage}
                      className="absolute top-1 right-1 grid size-5 cursor-pointer place-items-center rounded-full bg-black/65 text-white hover:bg-red-600"
                    >
                      <Trash2 size={11} />
                    </button>
                  </div>
                ) : null}
                <label className="flex flex-1 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#bfd1ec] bg-[#f8faff] px-3 py-3 text-center transition hover:border-[#2563eb] hover:bg-[#eff5ff]">
                  <ImagePlus size={18} className="mb-1 text-[#2563eb]" />
                  <span className="max-w-[160px] truncate text-[12px] font-semibold text-[#0f254b]">
                    {imageFile ? imageFile.name : "Upload Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Question PDF Upload */}
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Question PDF
              </label>
              <label className="flex h-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#bfd1ec] bg-[#f8faff] px-3 py-3 text-center transition hover:border-[#2563eb] hover:bg-[#eff5ff]">
                <FileText size={18} className="mb-1 text-[#2563eb]" />
                <span className="max-w-[210px] truncate text-[12px] font-semibold text-[#0f254b]">
                  {questionPdfFile
                    ? questionPdfFile.name
                    : existingPdfName
                      ? `Current: ${existingPdfName}`
                      : "Upload Question PDF"}
                </span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(e) => setQuestionPdfFile(e.target.files?.[0] || null)}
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
              className="cursor-pointer rounded-xl border border-[#dce5f2] bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] hover:bg-[#f8faff]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-[#1d4ed8] disabled:opacity-60"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : null}
              {isEditing ? "Save Changes" : "Create Test Series"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { TestSeriesFormModal };
