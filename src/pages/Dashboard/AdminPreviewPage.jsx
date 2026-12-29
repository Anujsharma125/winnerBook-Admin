import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  ClipboardList,
  IndianRupee,
  Layers,
  Loader2,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getDashboardOverview,
  getRecentActivity,
  getRecentStudents,
  getStudentGrowth,
} from "../../services/dashboardService";
import { getPurchaseStats, getRefundStats } from "../../services/purchaseService";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatCurrency(amount) {
  const num = Number(amount || 0);
  return `₹${num.toLocaleString("en-IN")}`;
}

function AdminPreviewPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [overview, setOverview] = useState(null);
  const [purchaseStats, setPurchaseStats] = useState(null);
  const [refundStats, setRefundStats] = useState(null);
  const [recentStudents, setRecentStudents] = useState([]);
  const [activities, setActivities] = useState([]);
  const [growthPeriod, setGrowthPeriod] = useState("monthly");
  const [growthData, setGrowthData] = useState([]);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [ov, students, acts, growth, pStats, rStats] = await Promise.allSettled([
        getDashboardOverview(),
        getRecentStudents(5),
        getRecentActivity(8),
        getStudentGrowth(growthPeriod),
        getPurchaseStats(),
        getRefundStats(),
      ]);

      if (ov.status === "fulfilled") setOverview(ov.value);
      else setError(ov.reason?.message || "Failed to load dashboard overview");

      if (students.status === "fulfilled") setRecentStudents(students.value);
      if (acts.status === "fulfilled") setActivities(acts.value);
      if (growth.status === "fulfilled") setGrowthData(growth.value);
      if (pStats.status === "fulfilled") setPurchaseStats(pStats.value);
      if (rStats.status === "fulfilled") setRefundStats(rStats.value);
    } finally {
      setLoading(false);
    }
  }, [growthPeriod]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const maxGrowthCount = Math.max(
    1,
    ...growthData.map((g) => Number(g.count ?? g.students ?? g.total ?? 0))
  );

  const statCards = [
    {
      label: "Total Students",
      value: overview?.students?.total ?? "—",
      sub: overview?.students ? `${overview.students.active ?? 0} active` : "",
      icon: Users,
      tone: "bg-blue-50 text-blue-600",
    },
    {
      label: "Active Students",
      value: overview?.students?.active ?? "—",
      sub: overview?.students ? `${overview.students.registeredThisMonth ?? 0} this month` : "",
      icon: UserCheck,
      tone: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Exam Categories",
      value: overview?.examCategories?.total ?? "—",
      sub: overview?.examCategories ? `${overview.examCategories.active ?? 0} active` : "",
      icon: Layers,
      tone: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Test Series",
      value: overview?.testSeries?.total ?? "—",
      sub: overview?.testSeries ? `${overview.testSeries.active ?? 0} active` : "",
      icon: ClipboardList,
      tone: "bg-purple-50 text-purple-600",
    },
    {
      label: "Paid Purchases",
      value: purchaseStats?.paidOrders ?? purchaseStats?.totalPurchases ?? purchaseStats?.totalOrders ?? "—",
      sub: purchaseStats ? `${purchaseStats.pendingOrders ?? 0} pending` : "",
      icon: ShoppingBag,
      tone: "bg-cyan-50 text-cyan-600",
    },
    {
      label: "Total Revenue",
      value:
        purchaseStats?.totalRevenue !== undefined
          ? formatCurrency(purchaseStats.totalRevenue)
          : "—",
      sub:
        refundStats?.totalRefundedAmount !== undefined
          ? `Refunded: ${formatCurrency(refundStats.totalRefundedAmount)}`
          : "",
      icon: IndianRupee,
      tone: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1400px] flex-1 px-5 py-6 sm:px-7" aria-label="Admin dashboard home">
      {/* Hero Banner */}
      <section className="mb-6">
        <div className="flex flex-col justify-between gap-4 rounded-[18px] border border-[#dce7f7] bg-[linear-gradient(120deg,#08224e_0%,#113d82_60%,#1c5ec4_100%)] p-5 text-white shadow-[0_10px_28px_rgba(8,34,78,0.14)] sm:p-6 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#dbeafe]">
              <Sparkles size={13} className="text-[#fbbf24]" />
              WinnerBook Admin Overview
            </span>
            <h2 className="mt-2.5 font-poppins text-[21px] font-bold leading-snug tracking-[-0.3px] sm:text-[24px]">
              Welcome Back, Admin!
            </h2>
            <p className="mt-1 max-w-2xl text-[13px] text-[#cbdcf7]">
              Live platform metrics for students, exam categories, test series, purchases, and activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate("/admin/exam-categories")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#f59e0b] px-4 py-2.5 text-[13px] font-bold text-[#08224e] shadow-sm transition hover:bg-[#fbbf24]"
            >
              <Layers size={16} strokeWidth={2.2} />
              Exam Categories
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/test-series")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-[13px] font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
            >
              <ClipboardList size={16} />
              Test Series
            </button>
            <button
              type="button"
              onClick={() => navigate("/admin/students")}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/20 px-3.5 py-2.5 text-[13px] font-semibold text-[#dbeafe] transition hover:bg-white/10 hover:text-white"
            >
              <Users size={15} />
              Students
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              onClick={loadDashboard}
              disabled={loading}
              aria-label="Refresh dashboard"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-white/20 disabled:opacity-60"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            </button>
          </div>
        </div>
      </section>

      {error ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      {/* KPI Stat Cards */}
      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-[16px] border border-[#e4ecf7] bg-white p-4 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-[#64748b]">
                  {card.label}
                </span>
                <span className={`grid size-8 place-items-center rounded-xl ${card.tone}`}>
                  <Icon size={16} />
                </span>
              </div>
              <p className="mt-2 font-poppins text-[22px] font-bold text-[#0f254b]">
                {loading ? "..." : card.value}
              </p>
              {card.sub ? (
                <p className="mt-0.5 text-[11.5px] font-medium text-[#64748b]">
                  {card.sub}
                </p>
              ) : null}
            </div>
          );
        })}
      </section>

      {/* Student Growth Chart */}
      <section className="mb-6 rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-[#2563eb]" />
            <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
              Student Registration Growth
            </h3>
          </div>
          <div className="inline-flex rounded-xl border border-[#dce5f2] bg-[#f8faff] p-1">
            {["daily", "weekly", "monthly"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setGrowthPeriod(p)}
                className={`cursor-pointer rounded-lg px-3 py-1 text-[12px] font-semibold capitalize transition ${
                  growthPeriod === p
                    ? "bg-[#2563eb] text-white shadow-xs"
                    : "text-[#64748b] hover:text-[#0f254b]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex h-36 items-center justify-center text-[#64748b]">
            <Loader2 size={22} className="animate-spin text-[#2563eb]" />
          </div>
        ) : growthData.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-[#64748b]">
            No registration data available for this period.
          </p>
        ) : (
          <div className="flex h-44 items-end gap-2 overflow-x-auto pt-4">
            {growthData.map((point, idx) => {
              const count = Number(point.count ?? point.students ?? point.total ?? 0);
              const label = point.label || point.period || point._id || `#${idx + 1}`;
              const heightPct = Math.max(8, Math.round((count / maxGrowthCount) * 100));
              return (
                <div
                  key={label}
                  className="flex min-w-[44px] flex-1 flex-col items-center gap-1.5"
                >
                  <span className="text-[11px] font-bold text-[#0f254b]">{count}</span>
                  <div className="flex h-28 w-full max-w-[36px] items-end rounded-lg bg-[#eef4ff] p-1">
                    <div
                      className="w-full rounded-md bg-[linear-gradient(180deg,#2563eb_0%,#1d4ed8_100%)] transition-all"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="max-w-[70px] truncate text-[10.5px] font-medium text-[#64748b]">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recent Students & Recent Activity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
              Recent Students
            </h3>
            <button
              type="button"
              onClick={() => navigate("/admin/students")}
              className="cursor-pointer text-[12px] font-semibold text-[#2563eb] hover:underline"
            >
              View all
            </button>
          </div>
          {recentStudents.length === 0 ? (
            <p className="py-6 text-center text-[13px] text-[#64748b]">
              No recent students found.
            </p>
          ) : (
            <div className="divide-y divide-[#f1f5f9]">
              {recentStudents.map((stu) => (
                <div
                  key={stu._id || stu.id}
                  className="flex items-center justify-between gap-3 py-2.5 text-[13px]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#0f254b]">{stu.name}</p>
                    <p className="truncate text-[12px] text-[#64748b]">{stu.email}</p>
                  </div>
                  <span className="shrink-0 text-[11.5px] text-[#64748b]">
                    {formatDate(stu.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs">
          <div className="mb-4 flex items-center gap-2">
            <Activity size={17} className="text-[#2563eb]" />
            <h3 className="font-poppins text-[16px] font-bold text-[#0f254b]">
              Recent Platform Activity
            </h3>
          </div>
          {activities.length === 0 ? (
            <p className="py-6 text-center text-[13px] text-[#64748b]">
              No recent activity recorded.
            </p>
          ) : (
            <div className="divide-y divide-[#f1f5f9]">
              {activities.map((act, idx) => (
                <div
                  key={act._id || act.id || idx}
                  className="flex items-start justify-between gap-3 py-2.5 text-[13px]"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#0f254b]">
                      {act.description || act.message || act.action || "Activity"}
                    </p>
                    {act.entityType ? (
                      <span className="text-[11px] font-semibold text-[#64748b] uppercase">
                        {act.entityType}
                      </span>
                    ) : null}
                  </div>
                  <span className="shrink-0 text-[11.5px] text-[#64748b]">
                    {formatDate(act.createdAt)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export { AdminPreviewPage };
