import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  BarChart2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  Loader2,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { getAllTestSeries } from "../../services/testSeriesService";
import {
  createTest,
  deleteTest,
  getAttemptDetails,
  getAttempts,
  getTestPerformance,
  getTests,
  updateTest,
} from "../../services/testService";

function TestsPage() {
  const [tab, setTab] = useState("tests"); // 'tests' | 'attempts'
  const [tests, setTests] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [seriesList, setSeriesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [toast, setToast] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [openMenuId, setOpenMenuId] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTest, setEditingTest] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [perfData, setPerfData] = useState(null);
  const [attemptDetail, setAttemptDetail] = useState(null);

  // Test Form State
  const [testSeriesId, setTestSeriesId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [durationMinutes, setDurationMinutes] = useState("60");
  const [totalMarks, setTotalMarks] = useState("100");
  const [passingMarks, setPassingMarks] = useState("35");
  const [totalQuestions, setTotalQuestions] = useState("50");
  const [marksPerQuestion, setMarksPerQuestion] = useState("2");
  const [negativeMarks, setNegativeMarks] = useState("0.5");
  const [status, setStatus] = useState("draft");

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

  const loadSeries = useCallback(async () => {
    try {
      const res = await getAllTestSeries({ limit: 100 });
      setSeriesList(res.items || []);
    } catch {
      // Non-fatal
    }
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (tab === "tests") {
        const { items, pagination } = await getTests({
          page,
          limit: 10,
          search: searchQuery,
          status: statusFilter,
        });
        setTests(items);
        setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      } else {
        const { items, pagination } = await getAttempts({
          page,
          limit: 10,
          status: statusFilter,
        });
        setAttempts(items);
        setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      }
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [tab, page, searchQuery, statusFilter]);

  useEffect(() => {
    loadSeries();
  }, [loadSeries]);

  useEffect(() => {
    const t = window.setTimeout(loadData, 200);
    return () => window.clearTimeout(t);
  }, [loadData]);

  const openCreateModal = () => {
    setModalError("");
    setEditingTest(null);
    setTestSeriesId(seriesList[0]?._id || seriesList[0]?.id || "");
    setTitle("");
    setDescription("");
    setDurationMinutes("60");
    setTotalMarks("100");
    setPassingMarks("35");
    setTotalQuestions("50");
    setMarksPerQuestion("2");
    setNegativeMarks("0.5");
    setStatus("draft");
    setFormOpen(true);
  };

  const openEditModal = (t) => {
    setModalError("");
    setEditingTest(t);
    setTestSeriesId(
      typeof t.testSeriesId === "object"
        ? t.testSeriesId?.id || t.testSeriesId?._id || ""
        : t.testSeriesId || ""
    );
    setTitle(t.title || "");
    setDescription(t.description || "");
    setDurationMinutes(String(t.durationMinutes ?? 60));
    setTotalMarks(String(t.totalMarks ?? 100));
    setPassingMarks(String(t.passingMarks ?? 35));
    setTotalQuestions(String(t.totalQuestions ?? 50));
    setMarksPerQuestion(String(t.marksPerQuestion ?? 1));
    setNegativeMarks(String(t.negativeMarks ?? 0));
    setStatus(t.status || "draft");
    setFormOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setModalError("");
    if (Number(passingMarks) > Number(totalMarks)) {
      setModalError("Passing marks cannot exceed total marks.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        testSeriesId,
        title,
        description,
        durationMinutes,
        totalMarks,
        passingMarks,
        totalQuestions,
        marksPerQuestion,
        negativeMarks,
        status,
      };
      if (editingTest) {
        await updateTest(editingTest.id || editingTest._id, payload);
        showToast("Test updated successfully");
      } else {
        await createTest(payload);
        showToast("Test created successfully");
      }
      setFormOpen(false);
      loadData();
    } catch (err) {
      setModalError(err.message || "Failed to save test");
    } finally {
      setSubmitting(false);
    }
  };

  const handleViewPerformance = async (t) => {
    try {
      const data = await getTestPerformance(t.id || t._id);
      setPerfData({ title: t.title, ...data });
    } catch (err) {
      setError(err.message || "Could not load test performance");
    }
  };

  const handleViewAttempt = async (a) => {
    try {
      const fresh = await getAttemptDetails(a.id || a._id);
      setAttemptDetail(fresh);
    } catch {
      setAttemptDetail(a);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteTest(deleteTarget.id || deleteTarget._id);
      setDeleteTarget(null);
      showToast("Test deleted");
      loadData();
    } catch (err) {
      setError(err.message || "Failed to delete test");
      setDeleteTarget(null);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} /> {toast}
        </div>
      ) : null}

      {/* Tabs */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#dce5f2] bg-white p-1">
          <button
            type="button"
            onClick={() => {
              setTab("tests");
              setPage(1);
              setStatusFilter("all");
            }}
            className={`cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold transition ${
              tab === "tests"
                ? "bg-[#2563eb] text-white"
                : "text-[#475569] hover:text-[#0f254b]"
            }`}
          >
            Tests Configuration
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("attempts");
              setPage(1);
              setStatusFilter("all");
            }}
            className={`cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold transition ${
              tab === "attempts"
                ? "bg-[#2563eb] text-white"
                : "text-[#475569] hover:text-[#0f254b]"
            }`}
          >
            Attempts &amp; Results
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {tab === "tests" ? (
            <label className="flex h-10 items-center gap-2 rounded-xl border border-[#dce5f2] bg-white px-3">
              <Search size={15} className="text-[#7b8ca8]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setPage(1);
                  setSearchQuery(e.target.value);
                }}
                placeholder="Search tests..."
                className="w-44 bg-transparent text-[13px] focus:outline-none"
              />
            </label>
          ) : null}

          <select
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
            className="h-10 rounded-xl border border-[#dce5f2] bg-white px-3 text-[13px] font-semibold text-[#0f254b]"
          >
            <option value="all">All Status</option>
            {tab === "tests" ? (
              <>
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </>
            ) : (
              <>
                <option value="in_progress">In Progress</option>
                <option value="submitted">Submitted</option>
                <option value="expired">Expired</option>
              </>
            )}
          </select>

          <button
            type="button"
            onClick={loadData}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold text-[#334e7b]"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
          </button>

          {tab === "tests" ? (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
            >
              <Plus size={16} /> Create Test
            </button>
          ) : null}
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
          <p className="text-[13.5px]">Loading...</p>
        </div>
      ) : tab === "tests" ? (
        tests.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-center">
            <ClipboardCheck size={28} className="mb-2 text-[#2563eb]" />
            <p className="font-poppins text-[15px] font-bold text-[#0f254b]">
              No Tests Found
            </p>
          </div>
        ) : (
          <div className="overflow-visible rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                    <th className="px-5 py-3.5">Test Title</th>
                    <th className="px-4 py-3.5">Series</th>
                    <th className="px-4 py-3.5">Duration / Qs</th>
                    <th className="px-4 py-3.5">Marks</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                  {tests.map((t) => {
                    const id = t.id || t._id;
                    const menuOpen = openMenuId === id;
                    return (
                      <tr key={id} className="hover:bg-[#f8fbff]">
                        <td className="px-5 py-3.5 font-semibold text-[#0f254b]">
                          {t.title}
                        </td>
                        <td className="px-4 py-3.5 text-[12.5px] text-[#475569]">
                          {typeof t.testSeriesId === "object"
                            ? t.testSeriesId?.name
                            : t.testSeriesId || "—"}
                        </td>
                        <td className="px-4 py-3.5 text-[12.5px]">
                          {t.durationMinutes} min • {t.totalQuestions} Qs
                        </td>
                        <td className="px-4 py-3.5 text-[12.5px] font-semibold">
                          {t.totalMarks} (Pass: {t.passingMarks})
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold capitalize ${
                              t.status === "active"
                                ? "bg-emerald-50 text-emerald-700"
                                : t.status === "draft"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {t.status}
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
                              className="grid size-8 cursor-pointer place-items-center rounded-lg border border-[#e3eaf5] bg-white"
                            >
                              <MoreVertical size={16} />
                            </button>
                            {menuOpen ? (
                              <div className="absolute right-0 z-30 mt-1.5 w-[180px] rounded-xl border border-[#dce5f2] bg-white py-1.5 shadow-xl">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    handleViewPerformance(t);
                                  }}
                                  className="flex w-full cursor-pointer items-center gap-2 px-3.5 py-2 text-left text-[12.5px] font-medium hover:bg-[#f4f8ff]"
                                >
                                  <BarChart2 size={14} className="text-[#2563eb]" /> Performance
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null);
                                    openEditModal(t);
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
                                    setDeleteTarget(t);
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
        )
      ) : attempts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-center">
          <p className="font-poppins text-[15px] font-bold text-[#0f254b]">
            No Test Attempts Found
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-4 py-3.5">Test</th>
                  <th className="px-4 py-3.5">Score</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {attempts.map((a) => {
                  const id = a.id || a._id;
                  return (
                    <tr key={id} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3.5 font-semibold text-[#0f254b]">
                        {a.studentId?.name || a.student?.name || a.studentId || "—"}
                      </td>
                      <td className="px-4 py-3.5 text-[13px]">
                        {a.testId?.title || a.test?.title || a.testId || "—"}
                      </td>
                      <td className="px-4 py-3.5 font-semibold">
                        {a.obtainedMarks ?? a.score ?? 0} / {a.totalMarks ?? "—"}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1d4ed8] capitalize">
                          {a.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleViewAttempt(a)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 text-[12px] font-semibold text-[#0f254b] hover:bg-[#f8faff]"
                        >
                          <Eye size={14} /> View
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-4 flex items-center justify-between rounded-xl border border-[#e4ecf7] bg-white px-4 py-3 text-[13px] text-[#475569]">
        <span>
          Page <strong>{page}</strong> of <strong>{totalPages}</strong>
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

      {/* Create / Edit Test Modal */}
      {formOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-[600px] overflow-hidden rounded-2xl border border-[#dce5f2] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
              <h2 className="font-poppins text-[18px] font-bold text-[#0f254b]">
                {editingTest ? "Edit Test" : "Create Test"}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="max-h-[80vh] space-y-4 overflow-y-auto px-6 py-5">
              {modalError ? (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
                  {modalError}
                </div>
              ) : null}

              <div>
                <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
                  Test Series *
                </label>
                <select
                  required
                  disabled={Boolean(editingTest)}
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
                  Test Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Duration (min)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Total Questions</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={totalQuestions}
                    onChange={(e) => setTotalQuestions(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  >
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Total Marks</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Passing Marks</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={passingMarks}
                    onChange={(e) => setPassingMarks(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Marks / Q</label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    value={marksPerQuestion}
                    onChange={(e) => setMarksPerQuestion(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[12px] font-semibold">Negative</label>
                  <input
                    type="number"
                    step="0.25"
                    min="0"
                    value={negativeMarks}
                    onChange={(e) => setNegativeMarks(e.target.value)}
                    className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[12px] font-semibold">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
                />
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2 text-[13px] font-semibold text-white"
                >
                  {submitting ? <Loader2 size={14} className="animate-spin" /> : null}
                  {editingTest ? "Save Changes" : "Create Test"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* Performance Modal */}
      {perfData ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[440px] rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
                {perfData.title} — Performance
              </h3>
              <button
                type="button"
                onClick={() => setPerfData(null)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <pre className="max-h-72 overflow-auto rounded-xl bg-[#f8faff] p-4 text-[12.5px] text-[#0f254b]">
              {JSON.stringify(perfData, null, 2)}
            </pre>
          </div>
        </div>
      ) : null}

      {/* Attempt Detail Modal */}
      {attemptDetail ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[540px] rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
                Attempt Details
              </h3>
              <button
                type="button"
                onClick={() => setAttemptDetail(null)}
                className="grid size-8 cursor-pointer place-items-center rounded-lg text-[#64748b]"
              >
                <X size={18} />
              </button>
            </div>
            <pre className="max-h-80 overflow-auto rounded-xl bg-[#f8faff] p-4 text-[12px] text-[#0f254b]">
              {JSON.stringify(attemptDetail, null, 2)}
            </pre>
          </div>
        </div>
      ) : null}

      {/* Delete Modal */}
      {deleteTarget ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#06152d]/55 p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-6 shadow-xl">
            <h3 className="font-poppins text-[17px] font-bold text-[#0f254b]">
              Delete Test?
            </h3>
            <p className="mt-2 text-[13px] text-[#475569]">
              Delete <strong>{deleteTarget.title}</strong>?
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
                onClick={handleDelete}
                className="cursor-pointer rounded-xl bg-red-600 px-4 py-2 text-[13px] font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export { TestsPage };
