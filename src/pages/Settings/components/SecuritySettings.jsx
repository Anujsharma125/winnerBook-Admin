import { useState } from "react";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";
function SecuritySettings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [show, setShow] = useState({
    current: false,
    next: false,
    confirm: false
  });
  const [error, setError] = useState("");
  const [updatedNotice, setUpdatedNotice] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setUpdatedNotice(false);
    if (!currentPassword.trim()) {
      setError("Current password is required.");
      return;
    }
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }
    setError("");
    setUpdatedNotice(true);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };
  return <section
    aria-label="Security settings"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <div className="border-b border-[#eef2f8] pb-4">
        <h2 className="font-poppins text-[17px] font-bold tracking-[-0.2px] text-[#0f254b]">
          Security Settings
        </h2>
        <p className="mt-0.5 text-[12.5px] text-[#64748b]">
          Update your password to keep your admin account secure.
        </p>
      </div>

      <form
    onSubmit={handleSubmit}
    noValidate
    className="mt-6 max-w-[480px] space-y-4"
  >
        {
    /* Current Password */
  }
        <div>
          <label
    htmlFor="security-current-password"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
            Current Password
          </label>
          <div className="relative">
            <input
    id="security-current-password"
    type={show.current ? "text" : "password"}
    value={currentPassword}
    onChange={(e) => {
      setCurrentPassword(e.target.value);
      setUpdatedNotice(false);
    }}
    placeholder="Enter current password"
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white pr-10 pl-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
            <button
    type="button"
    onClick={() => setShow((prev) => ({ ...prev, current: !prev.current }))}
    aria-label={show.current ? "Hide current password" : "Show current password"}
    className="absolute top-1/2 right-2.5 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
              {show.current ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {
    /* New Password */
  }
        <div>
          <label
    htmlFor="security-new-password"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
            New Password
          </label>
          <div className="relative">
            <input
    id="security-new-password"
    type={show.next ? "text" : "password"}
    value={newPassword}
    onChange={(e) => {
      setNewPassword(e.target.value);
      setUpdatedNotice(false);
    }}
    placeholder="Enter new password"
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white pr-10 pl-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
            <button
    type="button"
    onClick={() => setShow((prev) => ({ ...prev, next: !prev.next }))}
    aria-label={show.next ? "Hide new password" : "Show new password"}
    className="absolute top-1/2 right-2.5 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
              {show.next ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {
    /* Confirm New Password */
  }
        <div>
          <label
    htmlFor="security-confirm-password"
    className="mb-1.5 block text-[13px] font-semibold text-[#1e355d]"
  >
            Confirm New Password
          </label>
          <div className="relative">
            <input
    id="security-confirm-password"
    type={show.confirm ? "text" : "password"}
    value={confirmPassword}
    onChange={(e) => {
      setConfirmPassword(e.target.value);
      setUpdatedNotice(false);
    }}
    placeholder="Re-enter new password"
    className="h-[42px] w-full rounded-[10px] border border-[#dce5f2] bg-white pr-10 pl-3.5 text-[13.5px] text-[#0f254b] placeholder:text-[#94a3b8] transition focus:border-[#2563eb] focus:outline-none focus:ring-3 focus:ring-[#2563eb]/15"
  />
            <button
    type="button"
    onClick={() => setShow((prev) => ({ ...prev, confirm: !prev.confirm }))}
    aria-label={show.confirm ? "Hide confirm password" : "Show confirm password"}
    className="absolute top-1/2 right-2.5 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-md text-[#64748b] hover:bg-[#f1f5f9] hover:text-[#0f254b]"
  >
              {show.confirm ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {error ? <p className="text-[12.5px] font-medium text-[#dc2626]">{error}</p> : null}

        {updatedNotice ? <p
    role="status"
    className="inline-flex items-center gap-2 rounded-[10px] border border-[#bbf7d0] bg-[#e8faef] px-3.5 py-2 text-[12.5px] font-semibold text-[#15803d]"
  >
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>Password validated and updated (demo preview).</span>
          </p> : null}

        <div className="border-t border-[#eef2f8] pt-4">
          <button
    type="submit"
    className="w-full cursor-pointer rounded-[10px] bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)] transition-all hover:bg-[linear-gradient(135deg,#1d6ce0_0%,#1e40af_100%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:w-auto"
  >
            Update Password
          </button>
        </div>
      </form>
    </section>;
}
export {
  SecuritySettings
};
