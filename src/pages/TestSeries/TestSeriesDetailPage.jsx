import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  Loader2,
  Pencil,
  Power,
  Trash2,
} from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  deleteTestSeries,
  fetchTestSeriesQuestionPdfUrl,
  getTestSeriesById,
  openTestSeriesQuestionPdf,
  resolveSeriesAssetUrl,
  updateTestSeriesStatus,
} from "../../services/testSeriesService";

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function TestSeriesDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialStateItem = location.state?.item || null;

  const [item, setItem] = useState(initialStateItem);
  const [loading, setLoading] = useState(!initialStateItem);
  const [error, setError] = useState("");
  const [toast, setToast] = useState(location.state?.toast || "");

  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfNotFound, setPdfNotFound] = useState(false);
  const [pdfError, setPdfError] = useState("");

  const [toggling, setToggling] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    if (location.state?.toast) {
      const timer = window.setTimeout(() => setToast(""), 3500);
      navigate(location.pathname, {
        replace: true,
        state: initialStateItem ? { item: initialStateItem } : null,
      });
      return () => window.clearTimeout(timer);
    }
  }, [location.state?.toast, location.pathname, navigate, initialStateItem]);

  const loadItem = useCallback(async () => {
    if (!id) return;
    if (!initialStateItem) {
      setLoading(true);
    }
    setError("");
    try {
      const fresh = await getTestSeriesById(id);
      setItem(fresh);
    } catch (err) {
      if (!initialStateItem) {
        setError(err.message || "Failed to load test series details.");
      }
    } finally {
      setLoading(false);
    }
  }, [id, initialStateItem]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  useEffect(() => {
    if (!id) {
      setPdfUrl("");
      setPdfError("");
      setPdfNotFound(false);
      setPdfLoading(false);
      return;
    }

    let cancelled = false;
    let createdUrl = "";

    setPdfLoading(true);
    setPdfError("");
    setPdfNotFound(false);

    fetchTestSeriesQuestionPdfUrl(id)
      .then((blobUrl) => {
        if (cancelled) {
          URL.revokeObjectURL(blobUrl);
          return;
        }
        createdUrl = blobUrl;
        setPdfUrl(blobUrl);
      })
      .catch((err) => {
        if (cancelled) return;
        if (err.status === 404) {
          setPdfNotFound(true);
        } else {
          setPdfError(err.message || "Could not load Question PDF preview");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setPdfLoading(false);
        }
      });

    return () => {
      cancelled = true;
      if (createdUrl) {
        URL.revokeObjectURL(createdUrl);
      }
    };
  }, [id]);

  const handleOpenPdf = async () => {
    try {
      await openTestSeriesQuestionPdf(id);
    } catch (err) {
      setError(err.message || "Could not open Question PDF");
    }
  };

  const handleToggleStatus = async () => {
    if (!item) return;
    const nextStatus = item.status === "active" ? "inactive" : "active";
    setToggling(true);
    setError("");
    try {
      const updated = await updateTestSeriesStatus(id, nextStatus);
      setItem((prev) => ({
        ...prev,
        ...updated,
        status: updated?.status || nextStatus,
      }));
      showToast(`Test series marked as ${nextStatus}`);
    } catch (err) {
      setError(err.message || "Failed to update status");
    } finally {
      setToggling(false);
    }
  };

  const handleConfirmDelete = async () => {
    setDeleting(true);
    setError("");
    try {
      await deleteTestSeries(id);
      navigate("/admin/test-series", {
        replace: true,
        state: { toast: "Test series deleted" },
      });
    } catch (err) {
      setError(err.message || "Failed to delete test series");
      setDeleteModalOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-20 text-[#64748b]">
          <Loader2 size={28} className="mb-2 animate-spin text-[#2563eb]" />
          <p className="text-[13.5px] font-medium">Loading test series details...</p>
        </div>
      </main>
    );
  }

  if (!item && error) {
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
          <span>{error}</span>
        </div>
      </main>
    );
  }

  if (!item) return null;

  const imgUrl = resolveSeriesAssetUrl(item.image);
  const categoryName =
    typeof item.examCategory === "object"
      ? item.examCategory?.name
      : item.examCategory || "—";
  const isActive = item.status === "active";
  const isFree = Number(item.price) === 0 || item.purchaseType === "free";
  const gstPct = Number(item.gstPercentage ?? 0);
  const basePrice = Number(item.price ?? 0);
  const finalPrice = isFree ? 0 : basePrice + (basePrice * gstPct) / 100;

  return (
    <main
      className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7"
      aria-label="Test series details"
    >
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} />
          <span>{toast}</span>
        </div>
      ) : null}

      {/* Top Action Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/admin/test-series")}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[13px] font-semibold text-[#0f254b] shadow-2xs transition hover:bg-[#f8faff]"
        >
          <ArrowLeft size={15} />
          Back to Test Series
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={toggling}
            onClick={handleToggleStatus}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[13px] font-semibold text-[#334e7b] transition hover:bg-[#f8faff] disabled:opacity-60"
          >
            {toggling ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Power size={14} />
            )}
            {isActive ? "Mark Inactive" : "Mark Active"}
          </button>

          <button
            type="button"
            onClick={() =>
              navigate(`/admin/test-series/${id}/edit`, { state: { item } })
            }
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#1d4ed8]"
          >
            <Pencil size={14} />
            Edit Test Series
          </button>

          <button
            type="button"
            onClick={() => setDeleteModalOpen(true)}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3.5 text-[13px] font-semibold text-red-600 transition hover:bg-red-100"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
      </div>

      {/* Error Banner */}
      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="space-y-5">
        {/* Hero Overview Card */}
        <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            {imgUrl ? (
              <img
                src={imgUrl}
                alt={item.name}
                className="h-28 w-28 shrink-0 rounded-2xl border border-[#dce5f2] object-cover sm:h-32 sm:w-32"
              />
            ) : (
              <div className="grid h-28 w-28 shrink-0 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb] sm:h-32 sm:w-32">
                <Layers size={36} />
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-[12px] font-semibold text-[#1d4ed8]">
                  {categoryName}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold ${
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
                <span
                  className={`rounded-full px-3 py-1 text-[12px] font-semibold ${
                    isFree
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {isFree ? "Free" : "Paid"}
                </span>
              </div>

              <h2 className="mt-2.5 font-poppins text-[22px] font-bold text-[#0f254b]">
                {item.name}
              </h2>
              <p className="mt-0.5 font-mono text-[12.5px] text-[#64748b]">
                {item.slug}
              </p>

              {(item.createdAt || item.updatedAt) ? (
                <div className="mt-3 flex flex-wrap items-center gap-4 text-[12px] text-[#64748b]">
                  {item.createdAt ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} />
                      Created: {formatDate(item.createdAt)}
                    </span>
                  ) : null}
                  {item.updatedAt ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} />
                      Updated: {formatDate(item.updatedAt)}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-[#edf2fa] bg-[#f8faff] p-4 sm:grid-cols-4 lg:grid-cols-5">
            <div>
              <p className="text-[11.5px] font-semibold text-[#64748b]">Base Price</p>
              <p className="mt-0.5 text-[16px] font-bold text-[#0f254b]">
                {isFree ? "Free" : `₹${basePrice}`}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold text-[#64748b]">GST</p>
              <p className="mt-0.5 text-[16px] font-bold text-[#0f254b]">
                {gstPct}%
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold text-[#64748b]">Final Price</p>
              <p className="mt-0.5 text-[16px] font-bold text-[#2563eb]">
                {isFree ? "Free" : `₹${finalPrice.toFixed(2)}`}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold text-[#64748b]">Priority</p>
              <p className="mt-0.5 text-[16px] font-bold text-[#0f254b]">
                {item.priority ?? 0}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-semibold text-[#64748b]">Validity</p>
              <p className="mt-0.5 text-[16px] font-bold text-[#0f254b]">
                {item.validityDays ? `${item.validityDays} days` : "Lifetime"}
              </p>
            </div>
          </div>
        </section>

        {/* Description Card */}
        <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs sm:p-6">
          <h3 className="mb-2.5 font-poppins text-[15px] font-bold text-[#0f254b]">
            Description
          </h3>
          {item.description ? (
            <p className="whitespace-pre-line text-[13.5px] leading-relaxed text-[#334155]">
              {item.description}
            </p>
          ) : (
            <p className="text-[13px] italic text-[#64748b]">
              No description provided for this test series.
            </p>
          )}
        </section>

        {/* Attached Question PDF Card */}
        <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-[#2563eb]" />
              <h3 className="font-poppins text-[15px] font-bold text-[#0f254b]">
                Attached Question PDF
              </h3>
            </div>

            {pdfUrl ? (
              <button
                type="button"
                onClick={handleOpenPdf}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#dce5f2] bg-[#f8faff] px-3 py-1.5 text-[12.5px] font-semibold text-[#1d4ed8] transition hover:bg-[#eef4ff]"
              >
                Open in New Tab
                <ExternalLink size={13} />
              </button>
            ) : null}
          </div>

          {pdfLoading ? (
            <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-[#dce5f2] bg-[#f8faff] text-[#64748b]">
              <Loader2 size={24} className="mb-2 animate-spin text-[#2563eb]" />
              <p className="text-[13px]">Loading Question PDF preview...</p>
            </div>
          ) : pdfNotFound ? (
            <div className="rounded-xl border border-dashed border-[#dce5f2] bg-[#f8faff] px-4 py-10 text-center text-[13px] text-[#64748b]">
              No question PDF attached to this test series.
            </div>
          ) : pdfError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
              {pdfError}
            </div>
          ) : pdfUrl ? (
            <iframe
              src={pdfUrl}
              title={`${item.name} Question PDF`}
              className="h-[620px] w-full rounded-xl border border-[#dce5f2] bg-white"
            />
          ) : null}
        </section>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Delete test series confirmation"
        >
          <div className="w-full max-w-[420px] rounded-2xl border border-[#dce5f2] bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Test Series?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#0f254b]">{item.name}</span>?
              This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteModalOpen(false)}
                className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold text-[#475569] hover:bg-[#f8faff]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-[13px] font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting ? <Loader2 size={14} className="animate-spin" /> : null}
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export { TestSeriesDetailPage };
