import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Plus,
  Radio,
  Search,
  Video,
  X
} from "lucide-react";
import { StatCard } from "../../components/StatCard";
import {
  INITIAL_COMPLETED_CLASSES,
  INITIAL_LIVE_CLASSES,
  INITIAL_UPCOMING_CLASSES,
  LIVE_CLASS_COURSES
} from "../../data/liveClassesData";
import { ClassDetailsModal } from "./components/ClassDetailsModal";
import { CompletedClassesTable } from "./components/CompletedClassesTable";
import { LiveClassCard } from "./components/LiveClassCard";
import { ScheduleClassModal } from "./components/ScheduleClassModal";
import { UpcomingClassesTable } from "./components/UpcomingClassesTable";
function formatIsoDate(isoDate) {
  const parsed = /* @__PURE__ */ new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(parsed);
}
function formatTime24To12(time24) {
  const [hoursStr, minutesStr] = time24.split(":");
  const hours = Number(hoursStr);
  if (!Number.isFinite(hours) || !minutesStr) return time24;
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${String(hour12).padStart(2, "0")}:${minutesStr} ${period}`;
}
function LiveClassesPage() {
  const [liveClasses] = useState(INITIAL_LIVE_CLASSES);
  const [upcomingClasses, setUpcomingClasses] = useState(
    INITIAL_UPCOMING_CLASSES
  );
  const [completedClasses] = useState(
    INITIAL_COMPLETED_CLASSES
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [detailsClass, setDetailsClass] = useState(null);
  const [deletingClass, setDeletingClass] = useState(
    null
  );
  const [notice, setNotice] = useState(null);
  const upcomingDelta = upcomingClasses.length - INITIAL_UPCOMING_CLASSES.length;
  const summaryStats = useMemo(
    () => [
      {
        id: "lc-stat-total",
        title: "Total Classes",
        value: String(48 + upcomingDelta),
        growth: "+6 this week",
        icon: Video,
        tone: "blue"
      },
      {
        id: "lc-stat-live",
        title: "Live Now",
        value: String(liveClasses.length),
        growth: "Active now",
        icon: Radio,
        tone: "green"
      },
      {
        id: "lc-stat-upcoming",
        title: "Upcoming Classes",
        value: String(8 + upcomingDelta),
        growth: "Scheduled",
        icon: CalendarClock,
        tone: "purple"
      },
      {
        id: "lc-stat-completed",
        title: "Completed Classes",
        value: "38",
        growth: "+12%",
        icon: CheckCircle2,
        tone: "amber"
      }
    ],
    [liveClasses.length, upcomingDelta]
  );
  const matchesFilters = (item) => {
    const q = searchQuery.trim().toLowerCase();
    if (courseFilter !== "All" && item.course !== courseFilter) {
      return false;
    }
    if (q && !item.title.toLowerCase().includes(q) && !item.instructor.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  };
  const filteredLive = useMemo(
    () => liveClasses.filter(matchesFilters),
    [liveClasses, searchQuery, courseFilter]
  );
  const filteredUpcoming = useMemo(
    () => upcomingClasses.filter(matchesFilters),
    [upcomingClasses, searchQuery, courseFilter]
  );
  const filteredCompleted = useMemo(
    () => completedClasses.filter(matchesFilters),
    [completedClasses, searchQuery, courseFilter]
  );
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4e3);
    return () => window.clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    if (!deletingClass) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDeletingClass(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [deletingClass]);
  const handleOpenCreateModal = () => {
    setEditingClass(null);
    setIsScheduleOpen(true);
  };
  const handleOpenEditModal = (item) => {
    setEditingClass(item);
    setIsScheduleOpen(true);
  };
  const handleCloseScheduleModal = () => {
    setIsScheduleOpen(false);
    setEditingClass(null);
  };
  const handleScheduleSubmit = (values) => {
    const formattedDate = formatIsoDate(values.isoDate);
    const formattedTime = formatTime24To12(values.time24);
    if (editingClass) {
      setUpcomingClasses(
        (prev) => prev.map(
          (item) => item.id === editingClass.id ? {
            ...item,
            title: values.title,
            course: values.course,
            instructor: values.instructor,
            isoDate: values.isoDate,
            date: formattedDate,
            time24: values.time24,
            startTime: formattedTime,
            durationMinutes: values.durationMinutes,
            description: values.description,
            meetingLink: values.meetingLink || void 0
          } : item
        )
      );
      setNotice(`Updated scheduled class "${values.title}".`);
    } else {
      const newClass = {
        id: `lc-up-${Date.now()}`,
        title: values.title,
        course: values.course,
        instructor: values.instructor,
        isoDate: values.isoDate,
        date: formattedDate,
        time24: values.time24,
        startTime: formattedTime,
        durationMinutes: values.durationMinutes,
        studentsJoined: 0,
        status: "Scheduled",
        description: values.description,
        meetingLink: values.meetingLink || void 0
      };
      setUpcomingClasses((prev) => [newClass, ...prev]);
      setNotice(`Scheduled "${values.title}" for ${formattedDate} at ${formattedTime}.`);
    }
    handleCloseScheduleModal();
  };
  const handleManageLiveClass = (item) => {
    setNotice(
      `Preview mode: Live classroom controls opened for "${item.title}" (${item.studentsJoined} students active).`
    );
  };
  const handleConfirmDelete = () => {
    if (!deletingClass) return;
    const target = deletingClass;
    setUpcomingClasses((prev) => prev.filter((item) => item.id !== target.id));
    setDeletingClass(null);
    setNotice(`Removed "${target.title}" from upcoming classes.`);
  };
  const showLive = statusFilter === "All" || statusFilter === "Live";
  const showUpcoming = statusFilter === "All" || statusFilter === "Upcoming";
  const showCompleted = statusFilter === "All" || statusFilter === "Completed";
  return <main
    className="flex-1 px-5 py-6 sm:px-7"
    aria-label="Live classes management"
  >
      {
    /* Page Header */
  }
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="font-poppins text-[22px] font-bold leading-tight tracking-[-0.4px] text-[#0f254b] sm:text-[25px]">
            Live Classes
          </h1>
          <p className="mt-1 text-[13px] font-normal leading-relaxed text-[#64748b]">
            Schedule, manage and monitor your online classes.
          </p>
        </div>

        <button
    type="button"
    onClick={handleOpenCreateModal}
    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[11px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] hover:shadow-[0_10px_22px_rgba(37,99,235,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
  >
          <Plus size={17} strokeWidth={2.4} aria-hidden="true" />
          <span>Schedule New Class</span>
        </button>
      </div>

      {
    /* Top 4 Statistics Cards */
  }
      <section aria-label="Live classes statistics" className="mb-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryStats.map((stat) => <StatCard key={stat.id} stat={stat} />)}
        </div>
      </section>

      {
    /* Filters and Search */
  }
      <section
    aria-label="Filter live classes"
    className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:flex-row lg:items-center"
  >
        <label className="flex h-[42px] w-full items-center gap-2.5 rounded-[11px] border border-[#dce5f2] bg-white px-3.5 shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition duration-200 focus-within:border-[#2563eb] focus-within:ring-3 focus-within:ring-[#2563eb]/15 lg:flex-1">
          <Search
    size={16}
    strokeWidth={2}
    className="shrink-0 text-[#7b8ca8]"
    aria-hidden="true"
  />
          <input
    type="search"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    placeholder="Search by class title or instructor..."
    aria-label="Search by class title or instructor"
    className="w-full min-w-0 bg-transparent text-[13px] text-[#0f254b] placeholder:text-[#7c8da8] focus:outline-none"
  />
          {searchQuery ? <button
    type="button"
    onClick={() => setSearchQuery("")}
    aria-label="Clear search"
    className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-[#7b8ca8] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
              <X size={14} strokeWidth={2.2} aria-hidden="true" />
            </button> : null}
        </label>

        <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
    aria-label="Filter by class status"
    className="h-[42px] w-full cursor-pointer rounded-[11px] border border-[#dce5f2] bg-white px-3.5 text-[13px] font-medium text-[#0f254b] shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15 lg:w-[165px]"
  >
          <option value="All">All Status</option>
          <option value="Live">Live</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
        </select>

        <select
    value={courseFilter}
    onChange={(e) => setCourseFilter(e.target.value)}
    aria-label="Filter by course"
    className="h-[42px] w-full cursor-pointer rounded-[11px] border border-[#dce5f2] bg-white px-3.5 text-[13px] font-medium text-[#0f254b] shadow-[0_2px_10px_rgba(15,37,75,0.04)] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15 sm:col-span-2 lg:w-[230px]"
  >
          <option value="All">All Courses</option>
          {LIVE_CLASS_COURSES.map((course) => <option key={course} value={course}>
              {course}
            </option>)}
        </select>
      </section>

      {
    /* Success / Info Toast Banner */
  }
      {notice ? <div
    role="status"
    className="mb-5 flex items-center justify-between gap-3 rounded-[12px] border border-[#bbf7d0] bg-[#e8faef] px-4 py-2.5 text-[13px] font-semibold text-[#15803d]"
  >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </span>
          <button
    type="button"
    onClick={() => setNotice(null)}
    aria-label="Dismiss notification"
    className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-[#d1fae5]"
  >
            <X size={14} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div> : null}

      <div className="space-y-6">
        {
    /* Live Now Section */
  }
        {showLive ? <section aria-label="Live now">
            <div className="mb-3.5 flex items-center gap-2.5">
              <span className="relative flex size-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ef4444] opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-[#dc2626]" />
              </span>
              <h2 className="font-poppins text-[18px] font-bold tracking-[-0.2px] text-[#0f254b]">
                Live Now
              </h2>
              <span className="inline-flex items-center rounded-full bg-[#fef2f2] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#dc2626] ring-1 ring-[#fecaca]">
                {filteredLive.length} Active
              </span>
            </div>

            {filteredLive.length === 0 ? <div className="rounded-[16px] border border-[#e4ecf7] bg-white px-5 py-8 text-center text-[13.5px] font-medium text-[#64748b]">
                No active live classes match the selected filters.
              </div> : <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {filteredLive.map((item) => <LiveClassCard
    key={item.id}
    liveClass={item}
    onManage={handleManageLiveClass}
    onViewDetails={setDetailsClass}
  />)}
              </div>}
          </section> : null}

        {
    /* Upcoming Classes Section */
  }
        {showUpcoming ? <UpcomingClassesTable
    classes={filteredUpcoming}
    onViewDetails={setDetailsClass}
    onEdit={handleOpenEditModal}
    onDelete={setDeletingClass}
  /> : null}

        {
    /* Completed Classes Section */
  }
        {showCompleted ? <CompletedClassesTable
    classes={filteredCompleted}
    onViewDetails={setDetailsClass}
  /> : null}
      </div>

      {
    /* Schedule / Edit Class Modal */
  }
      <ScheduleClassModal
    isOpen={isScheduleOpen}
    initialClass={editingClass}
    onClose={handleCloseScheduleModal}
    onSubmit={handleScheduleSubmit}
  />

      {
    /* Class Details Modal */
  }
      <ClassDetailsModal
    liveClass={detailsClass}
    onClose={() => setDetailsClass(null)}
  />

      {
    /* Delete Confirmation Dialog */
  }
      {deletingClass ? <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
    role="alertdialog"
    aria-modal="true"
    aria-labelledby="delete-lc-title"
    onClick={() => setDeletingClass(null)}
  >
          <div
    className="w-full max-w-[400px] rounded-[18px] border border-[#e4ecf7] bg-white p-6 shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
    onClick={(e) => e.stopPropagation()}
  >
            <div className="flex items-start gap-3.5">
              <span
    className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fef2f2] text-[#dc2626] ring-1 ring-[#fecaca]"
    aria-hidden="true"
  >
                <AlertTriangle size={20} strokeWidth={2.1} />
              </span>
              <div>
                <h2
    id="delete-lc-title"
    className="font-poppins text-[17px] font-bold text-[#0f254b]"
  >
                  Delete Scheduled Class?
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#64748b]">
                  Are you sure you want to remove{" "}
                  <span className="font-semibold text-[#0f254b]">
                    {deletingClass.title}
                  </span>
                  ? This will remove it from upcoming classes.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
    type="button"
    onClick={() => setDeletingClass(null)}
    className="cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-4 py-2 text-[13px] font-semibold text-[#475569] transition-colors hover:bg-[#f8faff] hover:text-[#0f254b]"
  >
                Cancel
              </button>
              <button
    type="button"
    onClick={handleConfirmDelete}
    className="cursor-pointer rounded-[10px] bg-[#ef4444] px-4 py-2 text-[13px] font-semibold text-white shadow-[0_6px_14px_rgba(239,68,68,0.25)] transition-colors hover:bg-[#dc2626]"
  >
                Delete
              </button>
            </div>
          </div>
        </div> : null}
    </main>;
}
export {
  LiveClassesPage
};
