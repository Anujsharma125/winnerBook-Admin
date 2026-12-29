import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ImagePlus,
  KeyRound,
  Loader2,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { getApiOrigin } from "../../services/apiClient";
import {
  changeAdminPassword,
  uploadAdminProfileImage,
} from "../../services/authService";

function resolveProfileImage(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${getApiOrigin()}${path.startsWith("/") ? path : `/${path}`}`;
}

function SettingsPage() {
  const { user } = useAuth();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwSaving, setPwSaving] = useState(false);
  const [pwError, setPwError] = useState("");
  const [pwSuccess, setPwSuccess] = useState("");

  const [imgUploading, setImgUploading] = useState(false);
  const [imgError, setImgError] = useState("");
  const [imgSuccess, setImgSuccess] = useState("");
  const [previewUrl, setPreviewUrl] = useState(() =>
    resolveProfileImage(user?.profileImage)
  );

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImgUploading(true);
    setImgError("");
    setImgSuccess("");
    try {
      const res = await uploadAdminProfileImage(file);
      const uploadedUrl = resolveProfileImage(res?.data?.profileImage);
      if (uploadedUrl) setPreviewUrl(uploadedUrl);
      setImgSuccess("Profile image updated successfully.");
    } catch (err) {
      setImgError(err.message || "Failed to upload profile image");
    } finally {
      setImgUploading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPwError("");
    setPwSuccess("");

    if (!currentPassword) {
      setPwError("Current password is required.");
      return;
    }
    if (newPassword.length < 8 || newPassword.length > 72) {
      setPwError("New password must be between 8 and 72 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError("New password and confirm password do not match.");
      return;
    }

    setPwSaving(true);
    try {
      await changeAdminPassword({ currentPassword, newPassword });
      setPwSuccess("Password changed successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPwError(err.message || "Failed to change password");
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1000px] space-y-6 px-5 py-6 sm:px-7">
      {/* Admin Profile Card */}
      <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center gap-2">
          <User size={18} className="text-[#2563eb]" />
          <h2 className="font-poppins text-[17px] font-bold text-[#0f254b]">
            Admin Profile
          </h2>
        </div>

        {imgError ? (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
            <AlertTriangle size={15} /> {imgError}
          </div>
        ) : null}
        {imgSuccess ? (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[12.5px] text-emerald-700">
            <CheckCircle2 size={15} /> {imgSuccess}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-5">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={user?.name || "Admin"}
              className="size-20 rounded-2xl border border-[#dce5f2] object-cover"
            />
          ) : (
            <div className="grid size-20 place-items-center rounded-2xl bg-[#eef4ff] text-[#2563eb]">
              <User size={30} />
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-1">
            <p className="font-poppins text-[16px] font-bold text-[#0f254b]">
              {user?.name || "Admin"}
            </p>
            <p className="text-[13px] text-[#64748b]">{user?.email}</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
              <ShieldCheck size={12} /> {user?.role || "admin"}
            </span>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#dce5f2] bg-[#f8faff] px-4 py-2.5 text-[13px] font-semibold text-[#0f254b] transition hover:border-[#2563eb] hover:bg-[#eff6ff]">
            {imgUploading ? (
              <Loader2 size={15} className="animate-spin text-[#2563eb]" />
            ) : (
              <ImagePlus size={15} className="text-[#2563eb]" />
            )}
            <span>{imgUploading ? "Uploading..." : "Update Photo"}</span>
            <input
              type="file"
              accept="image/*"
              disabled={imgUploading}
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>
      </section>

      {/* Change Password Card */}
      <section className="rounded-[16px] border border-[#e4ecf7] bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center gap-2">
          <KeyRound size={18} className="text-[#2563eb]" />
          <h2 className="font-poppins text-[17px] font-bold text-[#0f254b]">
            Change Password
          </h2>
        </div>

        {pwError ? (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] text-red-700">
            <AlertTriangle size={15} /> {pwError}
          </div>
        ) : null}
        {pwSuccess ? (
          <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[12.5px] text-emerald-700">
            <CheckCircle2 size={15} /> {pwSuccess}
          </div>
        ) : null}

        <form onSubmit={handlePasswordSubmit} className="max-w-md space-y-4">
          <div>
            <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
              New Password (min 8 chars)
            </label>
            <input
              type="password"
              required
              minLength={8}
              maxLength={72}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[12.5px] font-semibold text-[#1e355d]">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={8}
              maxLength={72}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={pwSaving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#1d4ed8] disabled:opacity-60"
          >
            {pwSaving ? <Loader2 size={15} className="animate-spin" /> : null}
            Update Password
          </button>
        </form>
      </section>
    </main>
  );
}

export { SettingsPage };
