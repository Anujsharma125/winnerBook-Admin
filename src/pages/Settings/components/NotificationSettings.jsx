import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
const NOTIFICATION_OPTIONS = [
  {
    key: "newStudentRegistration",
    title: "New Student Registration",
    description: "Get notified when a new student creates an account."
  },
  {
    key: "newCoursePurchase",
    title: "New Course Purchase",
    description: "Receive alerts whenever a student enrolls in a course."
  },
  {
    key: "paymentNotifications",
    title: "Payment Notifications",
    description: "Stay updated on successful and failed payment events."
  },
  {
    key: "newTestSeriesSubmission",
    title: "New Test Series Submission",
    description: "Notify when students complete mock tests or submissions."
  },
  {
    key: "systemUpdates",
    title: "System Updates",
    description: "Important platform announcements and maintenance updates."
  }
];
function NotificationSettings() {
  const [preferences, setPreferences] = useState({
    newStudentRegistration: true,
    newCoursePurchase: true,
    paymentNotifications: true,
    newTestSeriesSubmission: false,
    systemUpdates: true
  });
  const [savedNotice, setSavedNotice] = useState(false);
  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    setSavedNotice(false);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    setSavedNotice(true);
  };
  return <section
    aria-label="Notification settings"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <div className="border-b border-[#eef2f8] pb-4">
        <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
          Notification Settings
        </h2>
        <p className="mt-0.5 text-[12.5px] text-[#64748b]">
          Choose which admin activity alerts you want to receive.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-4">
        <ul className="divide-y divide-[#eef2f8]">
          {NOTIFICATION_OPTIONS.map((item) => {
    const enabled = preferences[item.key];
    return <li
      key={item.key}
      className="flex items-center justify-between gap-4 py-4"
    >
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-[#0f254b]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[#64748b]">
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span
      className={`hidden text-[11.5px] font-semibold sm:inline ${enabled ? "text-[#2563eb]" : "text-[#94a3b8]"}`}
    >
                    {enabled ? "Enabled" : "Disabled"}
                  </span>

                  <button
      type="button"
      role="switch"
      aria-checked={enabled}
      aria-label={item.title}
      onClick={() => handleToggle(item.key)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${enabled ? "bg-[#2563eb]" : "bg-[#cbd5e1]"}`}
    >
                    <span
      className={`inline-block size-5 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${enabled ? "translate-x-[22px]" : "translate-x-[2px]"}`}
    />
                  </button>
                </div>
              </li>;
  })}
        </ul>

        {savedNotice ? <p
    role="status"
    className="mt-3 inline-flex items-center gap-2 rounded-[10px] border border-[#bbf7d0] bg-[#e8faef] px-3.5 py-2 text-[12.5px] font-semibold text-[#15803d]"
  >
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>Notification preferences saved locally.</span>
          </p> : null}

        <div className="mt-4 flex justify-end border-t border-[#eef2f8] pt-4">
          <button
    type="submit"
    className="w-full cursor-pointer rounded-[10px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:w-auto"
  >
            Save Preferences
          </button>
        </div>
      </form>
    </section>;
}
export {
  NotificationSettings
};
