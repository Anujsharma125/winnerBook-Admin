import { useState } from "react";
import { Camera, CheckCircle2 } from "lucide-react";
const DEFAULT_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
    <rect width="64" height="64" rx="32" fill="#E6EEF9"/>
    <circle cx="32" cy="60" r="22" fill="#1E3A5F"/>
    <path d="M25 41h14l-3 10h-8l-3-10Z" fill="#FFFFFF"/>
    <path d="M30.5 47h3l1 9h-5l1-9Z" fill="#2563EB"/>
    <rect x="27" y="34" width="10" height="9" rx="4" fill="#E3AA82"/>
    <ellipse cx="32" cy="26" rx="11.5" ry="13" fill="#F0BA93"/>
    <path d="M20.5 24c0-7.2 5.1-12.5 11.5-12.5 6.4 0 11.5 5 11.5 12.2-.8-3.8-3.4-5.7-7.2-6.2-3.4-.4-7.4.6-11.2 2.4-2.1 1-3.7 2.4-4.6 4.1Z" fill="#1F2937"/>
    <circle cx="27.5" cy="25.5" r="1.4" fill="#1F2937"/>
    <circle cx="36.5" cy="25.5" r="1.4" fill="#1F2937"/>
    <path d="M28.5 31.5c2 1.6 5 1.6 7 0" stroke="#9A5B3C" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`
)}`;
function ProfileSettings() {
  const [profile, setProfile] = useState({
    avatarUrl: DEFAULT_AVATAR,
    fullName: "Aman Sharma",
    email: "admin@topperbook.com",
    mobile: "9999999999",
    role: "Admin / Teacher"
  });
  const [error, setError] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);
  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setProfile((prev) => ({ ...prev, avatarUrl: reader.result }));
        setSavedNotice(false);
      }
    };
    reader.readAsDataURL(file);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!profile.fullName.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!/^\d{10}$/.test(profile.mobile.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setSavedNotice(true);
  };
  return <section
    aria-label="Profile settings"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <div className="border-b border-[#eef2f8] pb-4">
        <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
          Profile Settings
        </h2>
        <p className="mt-0.5 text-[12.5px] text-[#64748b]">
          Update your personal details and profile photo.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {
    /* Profile Photo */
  }
        <div className="flex flex-wrap items-center gap-4">
          <img
    src={profile.avatarUrl}
    alt={profile.fullName}
    className="size-[72px] shrink-0 rounded-full border-2 border-[#dbe6f6] bg-[#e6eef9] object-cover shadow-xs"
  />
          <div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2 text-[13px] font-semibold text-[#1e3a6d] transition-colors hover:border-[#93c5fd] hover:bg-[#eef4ff] hover:text-[#1d4ed8]">
              <Camera size={15} strokeWidth={2} aria-hidden="true" />
              <span>Change Photo</span>
              <input
    type="file"
    accept="image/*"
    onChange={handlePhotoChange}
    className="sr-only"
  />
            </label>
            <p className="mt-1.5 text-[11.5px] text-[#64748b]">
              JPG, PNG or WEBP recommended.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
    htmlFor="settings-full-name"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Full Name
            </label>
            <input
    id="settings-full-name"
    type="text"
    value={profile.fullName}
    onChange={(e) => {
      setProfile((prev) => ({ ...prev, fullName: e.target.value }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="settings-email"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Email
            </label>
            <input
    id="settings-email"
    type="email"
    value={profile.email}
    onChange={(e) => {
      setProfile((prev) => ({ ...prev, email: e.target.value }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="settings-mobile"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Mobile Number
            </label>
            <input
    id="settings-mobile"
    type="tel"
    inputMode="numeric"
    maxLength={10}
    value={profile.mobile}
    onChange={(e) => {
      const digitsOnly = e.target.value.replace(/\D/g, "");
      setProfile((prev) => ({ ...prev, mobile: digitsOnly }));
      setSavedNotice(false);
    }}
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white px-3.5 text-[13.5px] text-[#0f254b] tabular-nums transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
          </div>

          <div>
            <label
    htmlFor="settings-role"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
              Role
            </label>
            <input
    id="settings-role"
    type="text"
    value={profile.role}
    readOnly
    className="h-[42px] w-full cursor-not-allowed rounded-[10px] border border-[#e4ecf7] bg-[#f4f7fc] px-3.5 text-[13.5px] font-medium text-[#64748b] focus:outline-none"
  />
          </div>
        </div>

        {error ? <p className="text-[12.5px] font-medium text-[#dc2626]">{error}</p> : null}

        {savedNotice ? <p
    role="status"
    className="inline-flex items-center gap-2 rounded-[10px] border border-[#bbf7d0] bg-[#e8faef] px-3.5 py-2 text-[12.5px] font-semibold text-[#15803d]"
  >
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>Profile changes saved locally.</span>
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
  ProfileSettings
};
