import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gift,
  Loader2,
  RefreshCw,
  Save,
  Wallet,
} from "lucide-react";
import {
  getReferrals,
  getReferralSettings,
  getReferralStats,
  getWalletTransactions,
  updateReferralSettings,
} from "../../services/referralService";

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? "—"
    : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function ReferralsPage() {
  const [tab, setTab] = useState("referrals"); // 'referrals' | 'transactions'
  const [stats, setStats] = useState(null);
  const [referrals, setReferrals] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  // Settings
  const [enabled, setEnabled] = useState(true);
  const [rewardAmount, setRewardAmount] = useState("50");
  const [minPurchaseAmount, setMinPurchaseAmount] = useState("100");
  const [savingSettings, setSavingSettings] = useState(false);

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(""), 3500);
  };

  const loadMeta = useCallback(async () => {
    const [st, cfg] = await Promise.allSettled([getReferralStats(), getReferralSettings()]);
    if (st.status === "fulfilled") setStats(st.value);
    if (cfg.status === "fulfilled" && cfg.value) {
      setEnabled(Boolean(cfg.value.enabled));
      setRewardAmount(String(cfg.value.rewardAmount ?? 0));
      setMinPurchaseAmount(String(cfg.value.minPurchaseAmount ?? 0));
    }
  }, []);

  const loadList = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (tab === "referrals") {
        const { items, pagination } = await getReferrals({ page, limit: 10 });
        setReferrals(items);
        setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      } else {
        const { items, pagination } = await getWalletTransactions({ page, limit: 10 });
        setTransactions(items);
        setTotalPages(Math.max(1, Number(pagination?.totalPages || 1)));
      }
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }, [tab, page]);

  useEffect(() => {
    loadMeta();
  }, [loadMeta]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setError("");
    try {
      await updateReferralSettings({ enabled, rewardAmount, minPurchaseAmount });
      showToast("Referral settings updated");
    } catch (err) {
      setError(err.message || "Failed to update settings");
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1400px] space-y-6 px-5 py-6 sm:px-7">
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-[13px] font-semibold text-white shadow-lg">
          <CheckCircle2 size={17} /> {toast}
        </div>
      ) : null}

      {error ? (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
          <AlertTriangle size={16} /> <span>{error}</span>
        </div>
      ) : null}

      {/* Stats + Settings */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <div className="rounded-[14px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
            <p className="text-[12px] font-semibold text-[#64748b]">Total Referrals</p>
            <p className="mt-1 font-poppins text-[22px] font-bold text-[#0f254b]">
              {stats?.totalReferrals ?? 0}
            </p>
          </div>
          <div className="rounded-[14px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
            <p className="text-[12px] font-semibold text-[#64748b]">Rewarded</p>
            <p className="mt-1 font-poppins text-[22px] font-bold text-emerald-600">
              {stats?.rewardedReferrals ?? 0}
            </p>
          </div>
          <div className="col-span-2 rounded-[14px] border border-[#e4ecf7] bg-white p-4 shadow-xs">
            <p className="text-[12px] font-semibold text-[#64748b]">Total Rewards Credited</p>
            <p className="mt-1 font-poppins text-[22px] font-bold text-[#2563eb]">
              ₹{Number(stats?.totalRewardCredited ?? stats?.totalRewardsAmount ?? 0).toLocaleString("en-IN")}
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSaveSettings}
          className="rounded-[16px] border border-[#e4ecf7] bg-white p-5 shadow-xs lg:col-span-7"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-poppins text-[16px] font-bold text-[#0f254b]">
              Referral Reward Configuration
            </h2>
            <label className="flex cursor-pointer items-center gap-2 text-[13px] font-semibold">
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => setEnabled(e.target.checked)}
                className="size-4 accent-[#2563eb]"
              />
              Enabled
            </label>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                Reward Amount (₹)
              </label>
              <input
                type="number"
                min="0"
                value={rewardAmount}
                onChange={(e) => setRewardAmount(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
              />
            </div>
            <div>
              <label className="mb-1 block text-[12px] font-semibold text-[#475569]">
                Min Purchase Amount (₹)
              </label>
              <input
                type="number"
                min="0"
                value={minPurchaseAmount}
                onChange={(e) => setMinPurchaseAmount(e.target.value)}
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3 py-2 text-[13px]"
              />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2563eb] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#1d4ed8]"
            >
              {savingSettings ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Save Settings
            </button>
          </div>
        </form>
      </div>

      {/* Tabs */}
      <div className="flex items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-[#dce5f2] bg-white p-1">
          <button
            type="button"
            onClick={() => {
              setTab("referrals");
              setPage(1);
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold ${
              tab === "referrals" ? "bg-[#2563eb] text-white" : "text-[#475569]"
            }`}
          >
            <Gift size={14} /> Referrals
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("transactions");
              setPage(1);
            }}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-4 py-2 text-[13px] font-semibold ${
              tab === "transactions" ? "bg-[#2563eb] text-white" : "text-[#475569]"
            }`}
          >
            <Wallet size={14} /> Wallet Transactions
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            loadMeta();
            loadList();
          }}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce5f2] bg-white px-3.5 text-[12.5px] font-semibold"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center rounded-[16px] border border-[#e4ecf7] bg-white py-16">
          <Loader2 size={28} className="animate-spin text-[#2563eb]" />
        </div>
      ) : tab === "referrals" ? (
        <div className="overflow-hidden rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Referrer</th>
                  <th className="px-4 py-3.5">Referred Student</th>
                  <th className="px-4 py-3.5">Reward</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {referrals.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-[#64748b]">
                      No referrals found.
                    </td>
                  </tr>
                ) : (
                  referrals.map((r) => (
                    <tr key={r._id || r.id} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3.5 font-semibold text-[#0f254b]">
                        {r.referrerId?.name || r.referrer?.name || "—"}
                      </td>
                      <td className="px-4 py-3.5">
                        {r.referredUserId?.name || r.referredStudent?.name || "—"}
                      </td>
                      <td className="px-4 py-3.5 font-bold">₹{r.rewardAmount ?? 0}</td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#1d4ed8] capitalize">
                          {r.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                        {formatDate(r.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[16px] border border-[#e4ecf7] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#edf2fa] bg-[#f8faff] text-[11.5px] font-bold text-[#64748b] uppercase">
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-4 py-3.5">Type</th>
                  <th className="px-4 py-3.5">Reference</th>
                  <th className="px-4 py-3.5">Amount</th>
                  <th className="px-4 py-3.5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9] text-[13.5px]">
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-[#64748b]">
                      No wallet transactions found.
                    </td>
                  </tr>
                ) : (
                  transactions.map((t) => (
                    <tr key={t._id || t.id} className="hover:bg-[#f8fbff]">
                      <td className="px-5 py-3.5 font-semibold text-[#0f254b]">
                        {t.studentId?.name || t.userId?.name || "—"}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold uppercase ${
                            t.transactionType === "credit"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {t.transactionType}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#475569]">
                        {t.referenceType}
                      </td>
                      <td className="px-4 py-3.5 font-bold">₹{t.amount ?? 0}</td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#64748b]">
                        {formatDate(t.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between rounded-xl border border-[#e4ecf7] bg-white px-4 py-3 text-[13px] text-[#475569]">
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
    </main>
  );
}

export { ReferralsPage };
