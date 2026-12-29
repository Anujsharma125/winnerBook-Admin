import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ExternalLink,
  Eye,
  FileText,
  ImagePlus,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getExamCategories } from "../../services/examCategoryService";
import {
  createTestSeries,
  getTestSeriesById,
  openTestSeriesQuestionPdf,
  resolveSeriesAssetUrl,
  updateTestSeries,
} from "../../services/testSeriesService";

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

function TestSeriesFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const location = useLocation();
  const initialStateItem = location.state?.item || null;

  const [categories, setCategories] = useState([]);
  const [loadingPage, setLoadingPage] = useState(isEditing && !initialStateItem);
  const [loadError, setLoadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Form fields
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [examCategory, setExamCategory] = useState("");
  const [purchaseType, setPurchaseType] = useState("paid");
  const [price, setPrice] = useState("499");
  const [gstPercentage, setGstPercentage] = useState("0");
  const [validityDays, setValidityDays] = useState("");
  const [priority, setPriority] = useState("0");
  const [status, setStatus] = useState("active");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [questionPdfFile, setQuestionPdfFile] = useState(null);
  const [existingPdfName, setExistingPdfName] = useState("");
  const [hasExistingPdf, setHasExistingPdf] = useState(false);

  const hydrateFromItem = (item) => {
    const numericPrice = Number(item.price ?? 0);
    const inferredType =
      item.purchaseType || (numericPrice === 0 ? "free" : "paid");

    setName(item.name || "");
    setSlug(item.slug || "");
    setSlugManuallyEdited(true);
    setExamCategory(resolveCategoryId(item.examCategory));
    setPurchaseType(inferredType);
    setPrice(String(numericPrice));
    setGstPercentage(String(item.gstPercentage ?? 0));
    setValidityDays(item.validityDays ? String(item.validityDays) : "");
    setPriority(String(item.priority ?? 0));
    setStatus(item.status || "active");
    setDescription(item.description || "");
    setImageFile(null);
    setPreviewUrl(resolveSeriesAssetUrl(item.image));
    setQuestionPdfFile(null);
    const pdfName = item.questionPdf
      ? String(item.questionPdf).split("/").pop()
      : "";
    setExistingPdfName(pdfName);
    setHasExistingPdf(Boolean(item.questionPdf));
  };

  useEffect(() => {
    let cancelled = false;
    getExamCategories()
      .then((list) => {
        if (cancelled) return;
        setCategories(list);
        if (!isEditing && list.length > 0) {
          setExamCategory((prev) => prev || list[0]._id || list[0].id || "");
        }
      })
      .catch(() => {
        // Non-fatal
      });
    return () => {
      cancelled = true;
    };
  }, [isEditing]);

  useEffect(() => {
    if (!isEditing) {
      setLoadingPage(false);
      setLoadError("");
      setName("");
      setSlug("");
      setSlugManuallyEdited(false);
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
      setHasExistingPdf(false);
      setError("");
      return;
    }

    let cancelled = false;
    if (initialStateItem) {
      hydrateFromItem(initialStateItem);
      setLoadingPage(false);
    } else {
      setLoadingPage(true);
    }
    setLoadError("");

    getTestSeriesById(id)
      .then((fresh) => {
        if (cancelled) return;
        hydrateFromItem(fresh);
      })
      .catch((err) => {
        if (cancelled) return;
        if (!initialStateItem) {
          setLoadError(err.message || "Failed to load test series details.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoadingPage(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id, isEditing, initialStateItem]);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const finalPriceSummary = useMemo(() => {
    const base = Number(price || 0);
    const gst = Number(gstPercentage || 0);
    if (purchaseType === "free" || Number.isNaN(base) || base <= 0) {
      return { isFree: true, base: 0, gstAmount: 0, total: 0 };
    }
    const gstAmount = (base * (Number.isNaN(gst) ? 0 : gst)) / 100;
    return {
      isFree: false,
      base,
      gstAmount,
      total: base + gstAmount,
    };
  }, [price, gstPercentage, purchaseType]);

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

  const handleOpenExistingPdf = async () => {
    if (!id) return;
    try {
      await openTestSeriesQuestionPdf(id);
    } catch (err) {
      setError(err.message || "Could not open Question PDF");
    }
  };

  const handleSubmit = async (e) => {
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

    const payload = {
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
    };

    setSubmitting(true);
    setError("");
    try {
      if (isEditing) {
        const updated = await updateTestSeries(id, payload);
        navigate(`/admin/test-series/${id}`, {
          replace: true,
          state: { item: updated, toast: "Test series updated successfully" },
        });
      } else {
        await createTestSeries(payload);
        navigate("/admin/test-series", {
          replace: true,
          state: { toast: "Test series created successfully" },
        });
      }
    } catch (err) {
      setError(err.message || "Failed to save test series");
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingPage) {
    return (
      <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-20 text-[#64748b]">
          <Loader2 size={28} className="mb-2 animate-spin text-[#2563eb]" />
          <p className="text-[13.5px] font-medium">Loading test series...</p>
        </div>
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
        <button
          type="button"
          onClick={() => navigate("/admin/test-series")}
          className="mb-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#0f254b] hover:bg-[#f8faff]"
        >
          <ArrowLeft size={15} />
          Back to Test Series
        </button>
        <div className="flex items-center gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-[13.5px] text-red-700">
          <AlertTriangle size={18} className="shrink-0" />
          <span>{loadError}</span>
        </div>
      </main>
    );
  }

  return (
    <main
      className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7"
      aria-label={isEditing ? "Edit test series" : "Create test series"}
    >
      {/* Top Action Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              navigate(isEditing ? `/admin/test-series/${id}` : "/admin/test-series")
            }
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[13px] font-semibold text-[#0f254b] shadow-2xs transition hover:bg-[#f8faff]"
          >
            <ArrowLeft size={15} />
            Back
          </button>
          <div>
            <h2 className="font-poppins text-[19px] font-bold text-[#0f254b]">
              {isEditing ? "Edit Test Series" : "Create New Test Series"}
            </h2>
            <p className="text-[12.5px] text-[#64748b]">
              {isEditing
                ? "Update details, pricing, cover image, or attached question PDF"
                : "Fill in the details below to add a new test series"}
            </p>
          </div>
        </div>

        {isEditing ? (
          <button
            type="button"
            onClick={() => navigate(`/admin/test-series/${id}`)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-4 text-[13px] font-semibold text-[#1d4ed8] transition hover:bg-[#eff6ff]"
          >
            <Eye size={15} />
            View Details
          </button>
        ) : null}
      </div>

      {/* Error Banner */}
      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
          <AlertTriangle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left Main Column */}
        <div className="space-y-5 lg:col-span-2">
          {/* Basic Information Card */}
          <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs sm:p-6">
            <h3 className="mb-4 font-poppins text-[15px] font-bold text-[#0f254b]">
              Basic Information
            </h3>

            <div className="space-y-4">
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
                      const catId = cat._id || cat.id;
                      return (
                        <option key={catId} value={catId}>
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

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-[12.5px] font-semibold text-[#1e355d]">
                    Description
                  </label>
                  <span className="text-[11px] text-[#64748b]">
                    {description.length}/3000
                  </span>
                </div>
                <textarea
                  rows={5}
                  maxLength={3000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what tests, subjects, and features are included in this test series..."
                  className="w-full resize-y rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Pricing & Configuration Card */}
          <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs sm:p-6">
            <h3 className="mb-4 font-poppins text-[15px] font-bold text-[#0f254b]">
              Pricing &amp; Configuration
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

            <div className="mt-4 max-w-sm">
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
          </section>
        </div>

        {/* Right Sidebar Column */}
        <div className="space-y-5">
          {/* Cover Image Card */}
          <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs">
            <h3 className="mb-3 font-poppins text-[15px] font-bold text-[#0f254b]">
              Cover Image
            </h3>

            {previewUrl ? (
              <div className="relative mb-3 overflow-hidden rounded-xl border border-[#dce5f2] bg-[#f8faff]">
                <img
                  src={previewUrl}
                  alt="Test series cover preview"
                  className="h-44 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={handleClearImage}
                  aria-label="Remove cover image"
                  className="absolute top-2 right-2 grid size-8 cursor-pointer place-items-center rounded-lg bg-black/65 text-white transition hover:bg-red-600"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ) : null}

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#bfd1ec] bg-[#f8faff] px-4 py-5 text-center transition hover:border-[#2563eb] hover:bg-[#eff5ff]">
              <ImagePlus size={22} className="mb-1.5 text-[#2563eb]" />
              <span className="max-w-full truncate text-[12.5px] font-semibold text-[#0f254b]">
                {imageFile
                  ? imageFile.name
                  : previewUrl
                    ? "Change Cover Image"
                    : "Upload Cover Image"}
              </span>
              <span className="mt-0.5 text-[11px] text-[#64748b]">
                PNG, JPG, or WEBP
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </section>

          {/* Question PDF Card */}
          <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-poppins text-[15px] font-bold text-[#0f254b]">
                Question PDF
              </h3>
              {isEditing && hasExistingPdf && !questionPdfFile ? (
                <button
                  type="button"
                  onClick={handleOpenExistingPdf}
                  className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#2563eb] hover:underline"
                >
                  View
                  <ExternalLink size={12} />
                </button>
              ) : null}
            </div>

            <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#bfd1ec] bg-[#f8faff] px-4 py-5 text-center transition hover:border-[#2563eb] hover:bg-[#eff5ff]">
              <FileText size={22} className="mb-1.5 text-[#2563eb]" />
              <span className="max-w-full truncate text-[12.5px] font-semibold text-[#0f254b]">
                {questionPdfFile
                  ? questionPdfFile.name
                  : existingPdfName
                    ? `Current: ${existingPdfName}`
                    : "Upload Question PDF"}
              </span>
              <span className="mt-0.5 text-[11px] text-[#64748b]">
                PDF document only
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                onChange={(e) => setQuestionPdfFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>

            {questionPdfFile ? (
              <button
                type="button"
                onClick={() => setQuestionPdfFile(null)}
                className="mt-2.5 w-full cursor-pointer rounded-lg border border-[#dce5f2] py-1.5 text-[12px] font-semibold text-[#475569] hover:bg-[#f8faff]"
              >
                Clear selected PDF
              </button>
            ) : null}
          </section>

          {/* Summary & Actions Card */}
          <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs">
            <h3 className="mb-3 font-poppins text-[15px] font-bold text-[#0f254b]">
              Summary
            </h3>

            <div className="space-y-2 rounded-xl border border-[#edf2fa] bg-[#f8faff] p-3.5 text-[13px]">
              <div className="flex items-center justify-between">
                <span className="text-[#64748b]">Base Price</span>
                <span className="font-semibold text-[#0f254b]">
                  {finalPriceSummary.isFree
                    ? "Free"
                    : `₹${finalPriceSummary.base.toFixed(2)}`}
                </span>
              </div>
              {!finalPriceSummary.isFree ? (
                <>
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748b]">GST ({gstPercentage || 0}%)</span>
                    <span className="font-semibold text-[#0f254b]">
                      ₹{finalPriceSummary.gstAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-[#e2eaf6] pt-2">
                    <span className="font-bold text-[#0f254b]">Final Price</span>
                    <span className="font-bold text-[#2563eb]">
                      ₹{finalPriceSummary.total.toFixed(2)}
                    </span>
                  </div>
                </>
              ) : null}
              <div className="flex items-center justify-between border-t border-[#e2eaf6] pt-2">
                <span className="text-[#64748b]">Validity</span>
                <span className="font-semibold text-[#0f254b]">
                  {validityDays.trim() ? `${validityDays} days` : "Lifetime"}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 text-[13.5px] font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8] disabled:opacity-60"
              >
                {submitting ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Save size={16} />
                )}
                {isEditing ? "Save Changes" : "Create Test Series"}
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  navigate(
                    isEditing ? `/admin/test-series/${id}` : "/admin/test-series"
                  )
                }
                className="h-10 w-full cursor-pointer rounded-xl border border-[#dce5f2] bg-white px-4 text-[13px] font-semibold text-[#475569] transition hover:bg-[#f8faff]"
              >
                Cancel
              </button>
            </div>
          </section>
        </div>
      </form>
    </main>
  );
}

export { TestSeriesFormPage };
