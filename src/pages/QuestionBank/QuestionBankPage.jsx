import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileQuestion,
  Filter,
  ImagePlus,
  Loader2,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { getApiOrigin } from "../../services/apiClient";
import {
  createQuestion,
  deleteQuestion,
  getQuestionById,
  getQuestions,
  updateQuestion,
} from "../../services/questionService";
import { getAllTestSeries } from "../../services/testSeriesService";
import { getTests } from "../../services/testService";

const DEFAULT_OPTIONS = [
  { optionKey: "A", text: "" },
  { optionKey: "B", text: "" },
  { optionKey: "C", text: "" },
  { optionKey: "D", text: "" },
];

function resolveQuestionImage(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${getApiOrigin()}${path.startsWith("/") ? path : `/${path}`}`;
}

function QuestionBankPage() {
  const [questions, setQuestions] = useState([]);
  const [seriesList, setSeriesList] = useState([]);
  const [testsList, setTestsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [toast, setToast] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [seriesFilter, setSeriesFilter] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);

  const [openMenuId, setOpenMenuId] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [detailItem, setDetailItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Form State
  const [testSeriesId, setTestSeriesId] = useState("");
  const [testId, setTestId] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("medium");
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [correctOptionKey, setCorrectOptionKey] = useState("A");
  const [explanation, setExplanation] = useState("");
  const [marks, setMarks] = useState("1");
  const [negativeMarks, setNegativeMarks] = useState("0");
  const [status, setStatus] = useState("active");
  const [imageFile, setImageFile] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, [openMenuId]);

  useEffect(() => {
    if (!filterOpen) return;
    const onOutside = (e) => {
      if (filterRef.current && !filterRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [filterOpen]);

  const loadRefs = useCallback(async () => {
    try {
      const [seriesRes, testsRes] = await Promise.all([
        getAllTestSeries({ limit: 100 }),
        getTests({ limit: 100 }),
      ]);
      setSeriesList(seriesRes.items || []);
      setTestsList(testsRes.items || []);
    } catch {
      // Non-fatal
    }
  }, []);

  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { items, pagination } = await getQuestions({
        page,
        limit: 10,
        search: searchQuery,
        testSeriesId: seriesFilter || undefined,
        difficulty: difficultyFilter,
        status: statusFilter,
      });
      setQuestions(items);
      setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      setTotalCount(Number(pagination?.total ?? items.length));
    } catch (err) {
      setError(err.message || "Failed to load questions");
    } finally {
      setLoading(false);
    }
  }, [page, searchQuery, seriesFilter, difficultyFilter, statusFilter]);

  useEffect(() => {
    loadRefs();
  }, [loadRefs]);

  useEffect(() => {
    const t = window.setTimeout(loadQuestions, 200);
    return () => window.clearTimeout(t);
  }, [loadQuestions]);

  const openCreateModal = () => {
    setModalError("");
    setEditingItem(null);
    setTestSeriesId(seriesList[0]?._id || seriesList[0]?.id || "");
    setTestId("");
    setQuestionText("");
    setSubject("");
    setTopic("");
    setDifficulty("medium");
    setOptions(DEFAULT_OPTIONS.map((o) => ({ ...o })));
    setCorrectOptionKey("A");
    setExplanation("");
    setMarks("1");
    setNegativeMarks("0");
    setStatus("active");
    setImageFile(null);
    setFormOpen(true);
  };

  const openEditModal = (q) => {
    setModalError("");
    setEditingItem(q);
    setTestSeriesId(
      typeof q.testSeriesId === "object"
        ? q.testSeriesId?._id || q.testSeriesId?.id || ""
        : q.testSeriesId || ""
    );
    setTestId(
      typeof q.testId === "object"
        ? q.testId?._id || q.testId?.id || ""
        : q.testId || ""
    );
    setQuestionText(q.questionText || "");
    setSubject(q.subject || "");
    setTopic(q.topic || "");
    setDifficulty(q.difficulty || "medium");
    setOptions(
      Array.isArray(q.options) && q.options.length >= 2
        ? q.options.map((o) => ({ optionKey: o.optionKey, text: o.text }))
        : DEFAULT_OPTIONS.map((o) => ({ ...o }))
    );
    setCorrectOptionKey(q.correctOptionKey || "A");
    setExplanation(q.explanation || "");
    setMarks(String(q.marks ?? 1));
    setNegativeMarks(String(q.negativeMarks ?? 0));
    setStatus(q.status || "active");
    setImageFile(null);
    setFormOpen(true);
  };

  const handleViewDetail = async (q) => {
    const id = q._id || q.id;
    setDetailItem(q);
    try {
      const fresh = await getQuestionById(id);
      setDetailItem(fresh);
    } catch {
      // Keep row item
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError("");

    if (!editingItem && !testSeriesId) {
      setModalError("Please select a Test Series.");
      return;
    }
    if (questionText.trim().length < 2) {
      setModalError("Question text must be at least 2 characters.");
      return;
    }
    if (!subject.trim()) {
      setModalError("Subject is required.");
      return;
    }
    const cleanOptions = options
      .map((o) => ({ optionKey: o.optionKey, text: o.text.trim() }))
      .filter((o) => o.text.length > 0);
    if (cleanOptions.length < 2) {
      setModalError("At least 2 options with text are required.");
      return;
    }
    if (!cleanOptions.some((o) => o.optionKey === correctOptionKey)) {
      setModalError("Correct option must have non-empty text.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        testSeriesId,
        testId: testId || null,
        questionText,
        subject,
        topic,
        difficulty,
        options: cleanOptions,
        correctOptionKey,
        explanation,
        marks: Number(marks || 1),
        negativeMarks: Number(negativeMarks || 0),
        status,
        imageFile,
      };
      if (editingItem) {
        await updateQuestion(editingItem._id || editingItem.id, payload);
        showToast("Question updated successfully");
      } else {
        await createQuestion(payload);
        showToast("Question created successfully");
      }
      setFormOpen(false);
      loadQuestions();
    } catch (err) {
      setModalError(err.message || "Failed to save question");
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteQuestion(deleteTarget._id || deleteTarget.id);
      setDeleteTarget(null);
      showToast("Question deleted");
      loadQuestions();
    } catch (err) {
      setError(err.message || "Failed to delete question");
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const activeFilterCount =
    (seriesFilter ? 1 : 0) +
    (difficultyFilter !== "all" ? 1 : 0) +
    (statusFilter !== "all" ? 1 : 0);

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} /> {toast}
        </div>
      ) : null}

      {/* Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 focus-within:border-[#2563eb] focus-within:bg-white sm:w-[260px]">
            <Search size={15} className="shrink-0 text-[#7b8ca8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setPage(1);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search question, subject..."
              className="w-full bg-transparent text-[13px] text-[#0f254b] focus:outline-none"
            />
          </label>

          <div ref={filterRef} className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((p) => !p)}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-[13px] font-semibold transition ${
                activeFilterCount > 0
                  ? "border-[#2563eb] bg-[#eff6ff] text-[#1d4ed8]"
                  : "border-[#dce5f2] bg-[#f8faff] text-[#0f254b] hover:bg-[#eef4ff]"
              }`}
            >
              <Filter size={14} />
              <span>Filter</span>
              {activeFilterCount > 0 ? (
                <span className="grid size-5 place-items-center rounded-full bg-[#2563eb] text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              ) : null}
            </button>

            {filterOpen ? (
              <div className="absolute left-0 z-30 mt-2 w-[270px] space-y-3 rounded-xl border border-[#dce5f2] bg-white p-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#0f254b] uppercase">Filters</span>
                  {activeFilterCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPage(1);
                        setSeriesFilter("");
                        setDifficultyFilter("all");
                        setStatusFilter("all");
                      }}
                      className="cursor-pointer text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                    >
                      Reset
                    </button>
                  ) : null}
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                    Test Series
                  </label>
                  <select
                    value={seriesFilter}
                    onChange={(e) => {
                      setPage(1);
                      setSeriesFilter(e.target.value);
                    }}
                    className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2.5 text-[12.5px] font-medium text-[#0f254b]"
                  >
                    <option value="">All Test Series</option>
                    {seriesList.map((s) => (
                      <option key={s._id || s.id} value={s._id || s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                      Difficulty
                    </label>
                    <select
                      value={difficultyFilter}
                      onChange={(e) => {
                        setPage(1);
                        setDifficultyFilter(e.target.value);
                      }}
                      className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2 text-[12.5px] font-medium"
                    >
                      <option value="all">All</option>
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                      Status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => {
                        setPage(1);
                        setStatusFilter(e.target.value);
                      }}
                      className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2 text-[12.5px] font-medium"
                    >
                      <option value="all">All</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadQuestions}
            disabled={loading}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold text-[#334e7b] hover:bg-[#f8faff]"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus size={16} />
            Add Question
          </button>
        </div>
      </div>

      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} /> <span>{error}</span>
        </div>
      ) : null}

      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-[#64748b]">
          <Loader2 size={28} className="mb-2 animate-spin text-[#2563eb]" />
          <p className="text-[13.5px]">Loading questions...</p>
        </div>
      ) : questions.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-center">
          <div className="mb-3 grid size-12 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb]">
            <FileQuestion size={24} />
          </div>
          <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
            No Questions Found
          </h3>
          <p className="mt-1 text-[13px] text-[#64748b]">
            Add a question or adjust your filters.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                    <th className="px-5 py-3.5">Question</th>
                    <th className="px-4 py-3.5">Subject / Topic</th>
                    <th className="px-4 py-3.5">Difficulty</th>
                    <th className="px-4 py-3.5">Marks</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                  {questions.map((q) => {
                    const id = q._id || q.id;
                    const menuOpen = openMenuId === id;
                    return (
                      <tr key={id} className="hover:bg-[#f8fbff]">
                        <td className="px-5 py-3.5">
                          <p className="max-w-[340px] truncate font-semibold text-[#0f254b]">
                            {q.questionText}
                          </p>
                          <span className="text-[11.5px] font-semibold text-emerald-700">
                            Ans: {q.correctOptionKey}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-[#0f254b]">{q.subject}</p>
                          {q.topic ? (
                            <p className="text-[12px] text-[#64748b]">{q.topic}</p>
                          ) : null}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold capitalize ${
                              q.difficulty === "easy"
                                ? "bg-emerald-50 text-emerald-700"
                                : q.difficulty === "hard"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {q.difficulty}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-[13px] font-semibold text-[#0f254b]">
                          +{q.marks} / -{q.negativeMarks ?? 0}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                              q.status === "active"
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {q.status}
                          </span>
                        </td>
                        <td className="relative px-5 py-3.5 text-right">
                          <div
                            className="relative inline-block"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => setOpenMenuId(menuOpen ? null : id)}
                              className="grid size-8 cursor-pointer place-items-center rounded-lg border border-[#e3eaf5] bg-white text-[#334e7b] hover:border-[#2563eb]"
                            >
                              <MoreVertical size={16} />
                            </button>
                            {menuOpen ? (
                              <div className="absolute right-0 z-30 mt-1.5 w-[165px] rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-xl">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    handleViewDetail(q);
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                                >
                                  <Eye size={14} className="text-[#64748b]" /> View Details
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    openEditModal(q);
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                                >
                                  <Pencil size={14} className="text-[#64748b]" /> Edit
                                </button>
                                <div className="my-1 border-t border-[#edf2fa]" />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    setDeleteTarget(q);
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-semibold text-red-600 hover:bg-red-50"
                                >
                                  <Trash2 size={14} /> Delete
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

          <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e4ecf7] bg-white px-4 py-3 text-[13px] text-[#475569]">
            <span>
              Page <strong>{page}</strong> of <strong>{totalPages}</strong> ({totalCount} total)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold disabled:opacity-50"
              >
                <ChevronLeft size={15} /> Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold disabled:opacity-50"
              >
                Next <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Create / Edit Question Modal */}
      {formOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
              <h2 className="font-poppins text-[18px] font-bold text-[#0f254b]">
                {editingItem ? "Edit Question" : "Add Question"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="max-h-[82vh] space-y-4 overflow-y-auto px-6 py-5">
              {modalError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">
                  {modalError}
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Test Series *
                  </label>
                  <select
                    required
                    disabled={Boolean(editingItem)}
                    value={testSeriesId}
                    onChange={(e) => setTestSeriesId(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2.5 text-[13px] disabled:opacity-60"
                  >
                    <option value="">Select Test Series...</option>
                    {seriesList.map((s) => (
                      <option key={s._id || s.id} value={s._id || s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Assign to Test (optional)
                  </label>
                  <select
                    value={testId}
                    onChange={(e) => setTestId(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2.5 text-[13px]"
                  >
                    <option value="">Unassigned (Series Pool)</option>
                    {testsList.map((t) => (
                      <option key={t._id || t.id} value={t._id || t.id}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                  Question Text *
                </label>
                <textarea
                  rows={3}
                  required
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px]"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Subject *
                  </label>
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Polity"
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Topic
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g. Fundamental Rights"
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[12.5px] font-semibold text-[#1e355d]">
                  Options &amp; Correct Answer *
                </label>
                {options.map((opt, idx) => (
                  <div key={opt.optionKey} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="correctOptionKey"
                      checked={correctOptionKey === opt.optionKey}
                      onChange={() => setCorrectOptionKey(opt.optionKey)}
                      className="size-4 accent-[#2563eb]"
                    />
                    <span className="w-6 font-bold text-[#0f254b]">{opt.optionKey}.</span>
                    <input
                      type="text"
                      value={opt.text}
                      onChange={(e) =>
                        setOptions((prev) =>
                          prev.map((o, i) =>
                            i === idx ? { ...o, text: e.target.value } : o
                          )
                        )
                      }
                      placeholder={`Option ${opt.optionKey}`}
                      className="flex-1 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                    />
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Marks
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    value={marks}
                    onChange={(e) => setMarks(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Negative Marks
                  </label>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    value={negativeMarks}
                    onChange={(e) => setNegativeMarks(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                  Explanation
                </label>
                <textarea
                  rows={2}
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2 text-[13px]"
                />
              </div>

              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#bfd1ec] bg-[#f8faff] px-4 py-2.5 text-[12.5px] font-semibold text-[#0f254b]">
                  <ImagePlus size={16} className="text-[#2563eb]" />
                  <span>{imageFile ? imageFile.name : "Attach Question Image (optional)"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[#edf2fa] pt-4">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2 text-[13px] font-semibold text-white disabled:opacity-60"
                >
                  {submitting ? <Loader2 size={14} className="animate-spin" /> : null}
                  {editingItem ? "Save Changes" : "Create Question"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Detail Modal */}
      {detailItem ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[560px] rounded-2xl border border-[#dce5f2] bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
                Question Details
              </h3>
              <button
                type="button"
                onClick={() => setDetailItem(null)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-3 text-[13px]">
              <p className="font-semibold text-[#0f254b]">{detailItem.questionText}</p>
              {detailItem.image ? (
                <img
                  src={resolveQuestionImage(detailItem.image)}
                  alt="Question"
                  className="max-h-48 rounded-xl border border-[#dce5f2] object-contain"
                />
              ) : null}
              <div className="space-y-1.5">
                {(detailItem.options || []).map((opt) => (
                  <div
                    key={opt.optionKey}
                    className={`rounded-lg border px-3 py-2 ${
                      opt.optionKey === detailItem.correctOptionKey
                        ? "border-emerald-300 bg-emerald-50 font-semibold text-emerald-800"
                        : "border-[#edf2fa] bg-[#f8faff]"
                    }`}
                  >
                    <strong>{opt.optionKey}.</strong> {opt.text}
                  </div>
                ))}
              </div>
              {detailItem.explanation ? (
                <p className="rounded-lg bg-[#f8faff] p-3 text-[#334155]">
                  <strong>Explanation:</strong> {detailItem.explanation}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {/* Delete Confirmation */}
      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Question?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Are you sure you want to delete this question?
            </p>
            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-[13px] font-semibold text-white"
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

export { QuestionBankPage };
