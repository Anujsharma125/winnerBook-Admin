import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";
import {
  activateStudent,
  createStudent,
  deactivateStudent,
  getAllStudents,
  getStudentById,
  getStudentStats,
  updateStudentDetails,
} from "../../services/studentService";
import { StudentDetailModal } from "./components/StudentDetailModal";
import { StudentFormModal } from "./components/StudentFormModal";
import { StudentsTable } from "./components/StudentsTable";

function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalError, setModalError] = useState("");
  const [toast, setToast] = useState("");

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [filterOpen, setFilterOpen] = useState(false);
  const filterRef = useRef(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [togglingId, setTogglingId] = useState(null);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailStudent, setDetailStudent] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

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

  const loadStats = useCallback(async () => {
    try {
      const data = await getStudentStats();
      setStats(data);
    } catch {
      // Non-fatal if stats endpoint is unavailable
    }
  }, []);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { items, pagination } = await getAllStudents({
        page,
        limit,
        search: searchQuery,
        isActive:
          statusFilter === "active"
            ? true
            : statusFilter === "inactive"
              ? false
              : "all",
      });
      setStudents(items);
      setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      setTotalCount(Number(pagination?.total ?? items.length));
    } catch (err) {
      setError(err.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  }, [page, limit, searchQuery, statusFilter]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadStudents();
    }, 200);
    return () => window.clearTimeout(timer);
  }, [loadStudents]);

  const handleOpenAddModal = () => {
    setModalError("");
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (student) => {
    setModalError("");
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const handleViewStudent = async (student) => {
    const id = student._id || student.id;
    setDetailStudent(student);
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const fresh = await getStudentById(id);
      setDetailStudent(fresh);
    } catch {
      // Fallback to row student
    } finally {
      setDetailLoading(false);
    }
  };

  const handleFormSubmit = async (payload) => {
    setSubmitting(true);
    setModalError("");
    setError("");
    try {
      if (editingStudent) {
        const id = editingStudent._id || editingStudent.id;
        const updated = await updateStudentDetails(id, payload);
        setStudents((prev) =>
          prev.map((row) =>
            (row._id || row.id) === id ? { ...row, ...updated } : row
          )
        );
        showToast("Student updated successfully");
      } else {
        await createStudent(payload);
        showToast("Student created successfully");
        await loadStudents();
      }
      loadStats();
      setIsFormOpen(false);
      setEditingStudent(null);
    } catch (err) {
      setModalError(err.message || "Failed to save student");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleActive = async (student) => {
    const id = student._id || student.id;
    const currentlyActive = student.isActive ?? student.status !== "Inactive";
    setTogglingId(id);
    setError("");
    try {
      const updated = currentlyActive
        ? await deactivateStudent(id)
        : await activateStudent(id);

      setStudents((prev) =>
        prev.map((row) =>
          (row._id || row.id) === id
            ? {
                ...row,
                ...updated,
                isActive:
                  updated?.isActive !== undefined
                    ? updated.isActive
                    : !currentlyActive,
              }
            : row
        )
      );
      loadStats();
      showToast(currentlyActive ? "Student deactivated" : "Student activated");
    } catch (err) {
      setError(err.message || "Failed to update student status");
    } finally {
      setTogglingId(null);
    }
  };

  const activeFilterCount = statusFilter !== "all" ? 1 : 0;

  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-6 sm:px-7" aria-label="Students management">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} />
          <span>{toast}</span>
        </div>
      ) : null}

      {/* Stats Summary Bar (if returned by /stats) */}
      {stats ? (
        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-3.5 shadow-xs">
            <p className="text-[12px] font-semibold text-[#64748b]">Total Students</p>
            <p className="mt-1 font-poppins text-[22px] font-bold text-[#0f254b]">
              {stats.total ?? stats.totalStudents ?? totalCount}
            </p>
          </div>
          <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-3.5 shadow-xs">
            <p className="text-[12px] font-semibold text-[#64748b]">Active Students</p>
            <p className="mt-1 font-poppins text-[22px] font-bold text-emerald-600">
              {stats.active ?? stats.activeStudents ?? 0}
            </p>
          </div>
          <div className="rounded-[14px] border border-[#e4ecf7] bg-white px-5 py-3.5 shadow-xs">
            <p className="text-[12px] font-semibold text-[#64748b]">Inactive Students</p>
            <p className="mt-1 font-poppins text-[22px] font-bold text-slate-500">
              {stats.inactive ?? stats.inactiveStudents ?? 0}
            </p>
          </div>
        </div>
      ) : null}

      {/* Toolbar with Single Filter Button */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
        <div className="flex flex-1 flex-wrap items-center gap-2.5">
          <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 focus-within:border-[#2563eb] focus-within:bg-white sm:w-[280px]">
            <Search size={15} className="shrink-0 text-[#7b8ca8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setPage(1);
                setSearchQuery(e.target.value);
              }}
              placeholder="Search name, email or mobile..."
              className="w-full bg-transparent text-[13px] text-[#0f254b] placeholder:text-[#7c8da8] focus:outline-none"
            />
          </label>

          {/* Single Filter Button + Popover */}
          <div ref={filterRef} className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((prev) => !prev)}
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
              <div className="absolute left-0 z-30 mt-2 w-[240px] rounded-xl border border-[#dce5f2] bg-white p-4 shadow-[0_14px_34px_rgba(15,37,75,0.14)]">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#0f254b] uppercase">
                    Filters
                  </span>
                  {activeFilterCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPage(1);
                        setStatusFilter("all");
                      }}
                      className="cursor-pointer text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                    >
                      Reset
                    </button>
                  ) : null}
                </div>

                <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setPage(1);
                    setStatusFilter(e.target.value);
                  }}
                  className="h-9 w-full rounded-lg border border-[#dce5f2] bg-[#f8faff] px-2.5 text-[13px] font-medium text-[#0f254b] focus:border-[#2563eb] focus:outline-none"
                >
                  <option value="all">All Students</option>
                  <option value="active">Active Only</option>
                  <option value="inactive">Inactive Only</option>
                </select>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              loadStudents();
              loadStats();
            }}
            disabled={loading}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold text-[#334e7b] hover:bg-[#f8faff] disabled:opacity-60"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 text-[13px] font-semibold text-white shadow-sm hover:bg-[#1d4ed8]"
          >
            <Plus size={16} strokeWidth={2.4} />
            Add Student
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

      {/* Table / Loading / Empty */}
      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16 text-[#64748b]">
          <Loader2 size={28} className="mb-2 animate-spin text-[#2563eb]" />
          <p className="text-[13.5px] font-medium">Loading students...</p>
        </div>
      ) : students.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-[#e4ecf7] bg-white px-4 py-16 text-center">
          <div className="mb-3 grid size-12 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb]">
            <Users size={24} />
          </div>
          <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
            No Students Found
          </h3>
          <p className="mt-1 max-w-md text-[13px] text-[#64748b]">
            Add a new student or adjust your search and filter.
          </p>
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
          >
            <Plus size={15} />
            Add Student
          </button>
        </div>
      ) : (
        <>
          <StudentsTable
            students={students}
            togglingId={togglingId}
            onViewStudent={handleViewStudent}
            onEditStudent={handleOpenEditModal}
            onToggleActive={handleToggleActive}
          />

          {/* Pagination */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e4ecf7] bg-white px-4 py-3 text-[13px] text-[#475569]">
            <span>
              Showing page <strong className="text-[#0f254b]">{page}</strong> of{" "}
              <strong className="text-[#0f254b]">{totalPages}</strong> ({totalCount} total)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold text-[#0f254b] hover:bg-[#f8faff] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ChevronLeft size={15} />
                Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#dce5f2] px-3 py-1.5 font-semibold text-[#0f254b] hover:bg-[#f8faff] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Create / Edit Modal */}
      <StudentFormModal
        isOpen={isFormOpen}
        initialStudent={editingStudent}
        submitting={submitting}
        apiError={modalError}
        onClose={() => {
          setIsFormOpen(false);
          setEditingStudent(null);
        }}
        onSubmit={handleFormSubmit}
      />

      {/* Detail Modal */}
      <StudentDetailModal
        isOpen={detailOpen}
        loading={detailLoading}
        student={detailStudent}
        onClose={() => setDetailOpen(false)}
      />
    </main>
  );
}

export { StudentsPage };
