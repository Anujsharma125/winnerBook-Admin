import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
function GeneralSettings() {
  const [settings, setSettings] = useState({
    platformName: "TopperBook",
    tagline: "Learn Today, Lead Tomorrow",
    supportEmail: "support@topperbook.com",
    contactNumber: "+91 9999999999",
    currency: "INR (\u20B9)",
    timeZone: "Asia/Kolkata"
  });
  const [error, setError] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!settings.platformName.trim()) {
      setError("Platform name is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.supportEmail.trim())) {
      setError("Please enter a valid support email.");
      return;
    }
    setError("");
    setSavedNotice(true);
  };
  return <section
    aria-label="General settings"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <div className="border-b border-[#eef2f8] pb-4">
        <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
          General Settings
        </h2>
        <p className="mt-0.5 text-[12.5px] text-[#64748b]">
          Configure platform branding, support contact, and regional defaults.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
    htmlFor="general-platform-name"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Platform Name
            </label>
            <input
    id="general-platform-name"
    type="text"
    value={settings.platformName}
    onChange={(e) => {
      setSettings((prev) => ({
        ...prev,
        platformName: e.target.value
      }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="general-tagline"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Platform Tagline
            </label>
            <input
    id="general-tagline"
    type="text"
    value={settings.tagline}
    onChange={(e) => {
      setSettings((prev) => ({ ...prev, tagline: e.target.value }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="general-support-email"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Support Email
            </label>
            <input
    id="general-support-email"
    type="email"
    value={settings.supportEmail}
    onChange={(e) => {
      setSettings((prev) => ({
        ...prev,
        supportEmail: e.target.value
      }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="general-contact-number"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Contact Number
            </label>
            <input
    id="general-contact-number"
    type="text"
    value={settings.contactNumber}
    onChange={(e) => {
      setSettings((prev) => ({
        ...prev,
        contactNumber: e.target.value
      }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] tabular-nums transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="general-currency"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Default Currency
            </label>
            <select
    id="general-currency"
    value={settings.currency}
    onChange={(e) => {
      setSettings((prev) => ({ ...prev, currency: e.target.value }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  >
              <option value="INR (₹)">INR (₹)</option>
              <option value="USD ($)">USD ($)</option>
            </select>
          </div>

          <div>
            <label
    htmlFor="general-timezone"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Time Zone
            </label>
            <select
    id="general-timezone"
    value={settings.timeZone}
    onChange={(e) => {
      setSettings((prev) => ({ ...prev, timeZone: e.target.value }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full cursor-pointer rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] font-medium text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  >
              <option value="Asia/Kolkata">Asia/Kolkata</option>
              <option value="UTC">UTC</option>
              <option value="Asia/Dubai">Asia/Dubai</option>
            </select>
          </div>
        </div>

        {error ? <p className="text-[12.5px] font-medium text-[#dc2626]">{error}</p> : null}

        {savedNotice ? <p
    role="status"
    className="inline-flex items-center gap-2 rounded-[10px] border border-[#bbf7d0] bg-[#e8faef] px-3.5 py-2 text-[12.5px] font-semibold text-[#15803d]"
  >
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>General settings saved locally.</span>
          </p> : null}

        <div className="flex justify-end border-t border-[#eef2f8] pt-4">
          <button
    type="submit"
    className="w-full cursor-pointer rounded-[10px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:w-auto"
  >
            Save Changes
          </button>
        </div>
      </form>
    </section>;
}
export {
  GeneralSettings
};
