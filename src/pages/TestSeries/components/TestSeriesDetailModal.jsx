import { useEffect, useState } from "react";
import { ExternalLink, FileText, Layers, Loader2, X } from "lucide-react";
import {
  fetchTestSeriesQuestionPdfUrl,
  resolveSeriesAssetUrl,
} from "../../../services/testSeriesService";

function TestSeriesDetailModal({
  isOpen,
  loading = false,
  item = null,
  onClose,
  onOpenPdf,
}) {
  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfNotFound, setPdfNotFound] = useState(false);
  const [pdfError, setPdfError] = useState("");

  const itemId = item?._id || item?.id;

  useEffect(() => {
    if (!isOpen || !itemId) {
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

    fetchTestSeriesQuestionPdfUrl(itemId)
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
  }, [isOpen, itemId]);

  if (!isOpen) return null;

  const imgUrl = resolveSeriesAssetUrl(item?.image);
  const categoryName =
    typeof item?.examCategory === "object"
      ? item.examCategory?.name
      : item?.examCategory || "—";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Test Series Details"
    >
      <div className="w-full max-w-[760px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
          <h2 className="font-poppins text-[17.5px] font-bold text-[#0f254b]">
            Test Series Details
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
            <p className="text-[13px]">Loading details...</p>
          </div>
        ) : item ? (
          <div className="max-h-[82vh] space-y-4 overflow-y-auto p-6">
            <div className="flex items-start gap-4">
              {imgUrl ? (
                <img
                  src={imgUrl}
                  alt={item.name}
                  className="size-16 shrink-0 rounded-xl border border-[#dce5f2] object-cover"
                />
              ) : (
                <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-[#eef4ff] text-[#2563eb]">
                  <Layers size={24} />
                </div>
              )}
              <div className="min-w-0">
                <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
                  {item.name}
                </h3>
                <p className="mt-0.5 font-mono text-[12px] text-[#64748b]">
                  {item.slug}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1d4ed8]">
                    {categoryName}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                      item.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#edf2fa] bg-[#f8faff] p-4 text-[13px] sm:grid-cols-4">
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">Price</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {Number(item.price) === 0 ? "Free" : `₹${item.price}`}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">GST</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {item.gstPercentage ?? 0}%
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">Priority</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {item.priority ?? 0}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#64748b]">Validity</p>
                <p className="mt-0.5 font-bold text-[#0f254b]">
                  {item.validityDays ? `${item.validityDays} days` : "Lifetime"}
                </p>
              </div>
            </div>

            {item.description ? (
              <div>
                <p className="mb-1 text-[12px] font-semibold text-[#64748b]">
                  Description
                </p>
                <p className="text-[13px] leading-relaxed text-[#334155]">
                  {item.description}
                </p>
              </div>
            ) : null}

            {/* Inline Question PDF Preview Section */}
            <div className="rounded-xl border border-[#e4ecf7] bg-[#f8faff] p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[13px] font-bold text-[#0f254b]">
                  <FileText size={16} className="text-[#2563eb]" />
                  <span>Attached Question PDF</span>
                </div>

                {pdfUrl ? (
                  <button
                    type="button"
                    onClick={() => onOpenPdf(item)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#dce5f2] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#1d4ed8] hover:bg-[#eef4ff]"
                  >
                    Open in New Tab
                    <ExternalLink size={12} />
                  </button>
                ) : null}
              </div>

              {pdfLoading ? (
                <div className="flex h-[260px] flex-col items-center justify-center rounded-lg border border-[#dce5f2] bg-white text-[#64748b]">
                  <Loader2 size={22} className="mb-2 animate-spin text-[#2563eb]" />
                  <p className="text-[12.5px]">Loading Question PDF preview...</p>
                </div>
              ) : pdfNotFound ? (
                <p className="text-[12.5px] text-[#64748b]">
                  No question PDF attached to this test series.
                </p>
              ) : pdfError ? (
                <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-[12.5px] text-red-700">
                  {pdfError}
                </div>
              ) : pdfUrl ? (
                <iframe
                  src={pdfUrl}
                  title={`${item.name} Question PDF`}
                  className="h-[360px] w-full rounded-lg border border-[#dce5f2] bg-white"
                />
              ) : null}
            </div>

            <div className="flex justify-end border-t border-[#edf2fa] pt-3">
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

export { TestSeriesDetailModal };
