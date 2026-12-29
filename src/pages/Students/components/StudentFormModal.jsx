import { useEffect, useState } from "react";
import { Eye, EyeOff, Loader2, X } from "lucide-react";

const EMPTY_FORM = {
  name: "",
  email: "",
  countryCode: "+91",
  mobile: "",
  password: "",
  isActive: true,
  isMobileVerified: true,
  isEmailVerified: false,
};

function StudentFormModal({
  isOpen,
  initialStudent = null,
  submitting = false,
  apiError = "",
  onClose,
  onSubmit,
}) {
  const [values, setValues] = useState(EMPTY_FORM);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialStudent);

  useEffect(() => {
    if (!isOpen) return;
    if (initialStudent) {
      setValues({
        name: initialStudent.name || "",
        email: initialStudent.email || "",
        countryCode: initialStudent.countryCode || "+91",
        mobile: String(initialStudent.mobile || "").replace(/^\+91/, ""),
        password: "",
        isActive: initialStudent.isActive ?? initialStudent.status !== "Inactive",
        isMobileVerified: initialStudent.isMobileVerified ?? true,
        isEmailVerified: initialStudent.isEmailVerified ?? false,
      });
    } else {
      setValues(EMPTY_FORM);
    }
    setShowPassword(false);
    setErrors({});
  }, [isOpen, initialStudent]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !submitting) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, submitting, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors = {};
    const trimmedName = values.name.trim();
    const trimmedEmail = values.email.trim().toLowerCase();
    const trimmedMobile = values.mobile.trim().replace(/\D/g, "");

    if (trimmedName.length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    } else if (trimmedName.length > 100) {
      nextErrors.name = "Name cannot exceed 100 characters.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Email is required.";
    } else if (trimmedEmail.length > 254) {
      nextErrors.email = "Email is too long.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!trimmedMobile) {
      nextErrors.mobile = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(trimmedMobile)) {
      nextErrors.mobile =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }

    if (!isEditing) {
      if (!values.password || values.password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters.";
      } else if (values.password.length > 72) {
        nextErrors.password = "Password cannot exceed 72 characters.";
      }
    } else if (values.password && values.password.length > 0) {
      if (values.password.length < 8) {
        nextErrors.password = "Password must be at least 8 characters.";
      } else if (values.password.length > 72) {
        nextErrors.password = "Password cannot exceed 72 characters.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      countryCode: values.countryCode.trim() || "+91",
      mobile: values.mobile.trim().replace(/\D/g, ""),
      password: values.password || undefined,
      isActive: values.isActive,
      isMobileVerified: values.isMobileVerified,
      isEmailVerified: values.isEmailVerified,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091d40]/45 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      onClick={() => !submitting && onClose()}
    >
      <div
        className="w-full max-w-[520px] overflow-hidden rounded-[18px] border border-[#e4ecf7] bg-white shadow-[0_20px_50px_rgba(9,29,64,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#edf2fa] px-6 py-4">
          <h2
            id="student-modal-title"
            className="font-poppins text-[18px] font-bold tracking-[-0.2px] text-[#0f254b]"
          >
            {isEditing ? "Edit Student" : "Add New Student"}
          </h2>
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Close modal"
            className="grid size-8 cursor-pointer place-items-center rounded-full text-[#64748b] transition-colors hover:bg-[#f1f5f9] hover:text-[#0f254b]"
          >
            <X size={18} strokeWidth={2.1} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="max-h-[82vh] space-y-4 overflow-y-auto px-6 py-5">
          {apiError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[12.5px] font-medium text-red-700">
              {apiError}
            </div>
          ) : null}

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={100}
              value={values.name}
              onChange={(e) => {
                setValues((p) => ({ ...p, name: e.target.value }));
                if (errors.name) setErrors((p) => ({ ...p, name: "" }));
              }}
              placeholder="e.g. Rahul Kumar"
              className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
            {errors.name ? (
              <p className="mt-1 text-[12px] font-medium text-red-600">{errors.name}</p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              maxLength={254}
              value={values.email}
              onChange={(e) => {
                setValues((p) => ({ ...p, email: e.target.value }));
                if (errors.email) setErrors((p) => ({ ...p, email: "" }));
              }}
              placeholder="rahul@example.com"
              className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
            />
            {errors.email ? (
              <p className="mt-1 text-[12px] font-medium text-red-600">{errors.email}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Country Code
              </label>
              <input
                type="text"
                value={values.countryCode}
                onChange={(e) => setValues((p) => ({ ...p, countryCode: e.target.value }))}
                placeholder="+91"
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                maxLength={10}
                value={values.mobile}
                onChange={(e) => {
                  setValues((p) => ({ ...p, mobile: e.target.value.replace(/\D/g, "") }));
                  if (errors.mobile) setErrors((p) => ({ ...p, mobile: "" }));
                }}
                placeholder="9876543210"
                className="w-full rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 py-2.5 text-[13.5px] text-[#0f254b] focus:border-[#2563eb] focus:bg-white focus:outline-none"
              />
              {errors.mobile ? (
                <p className="mt-1 text-[12px] font-medium text-red-600">{errors.mobile}</p>
              ) : null}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]">
              {isEditing ? "New Password (optional)" : "Password"}{" "}
              {!isEditing ? <span className="text-red-500">*</span> : null}
            </label>
            <div className="flex items-center rounded-xl border border-[#dce5f2] bg-[#f8faff] px-3.5 focus-within:border-[#2563eb] focus-within:bg-white">
              <input
                type={showPassword ? "text" : "password"}
                maxLength={72}
                value={values.password}
                onChange={(e) => {
                  setValues((p) => ({ ...p, password: e.target.value }));
                  if (errors.password) setErrors((p) => ({ ...p, password: "" }));
                }}
                placeholder={isEditing ? "Leave blank to keep existing" : "Min 8 characters"}
                className="w-full bg-transparent py-2.5 text-[13.5px] text-[#0f254b] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="cursor-pointer text-[#64748b] hover:text-[#0f254b]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.password ? (
              <p className="mt-1 text-[12px] font-medium text-red-600">{errors.password}</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-[#edf2fa] bg-[#f8faff] p-3.5 sm:grid-cols-3">
            <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-[#0f254b]">
              <input
                type="checkbox"
                checked={values.isActive}
                onChange={(e) => setValues((p) => ({ ...p, isActive: e.target.checked }))}
                className="size-4 accent-[#2563eb]"
              />
              Active
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-[#0f254b]">
              <input
                type="checkbox"
                checked={values.isMobileVerified}
                onChange={(e) =>
                  setValues((p) => ({ ...p, isMobileVerified: e.target.checked }))
                }
                className="size-4 accent-[#2563eb]"
              />
              Mobile Verified
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-[12.5px] font-semibold text-[#0f254b]">
              <input
                type="checkbox"
                checked={values.isEmailVerified}
                onChange={(e) =>
                  setValues((p) => ({ ...p, isEmailVerified: e.target.checked }))
                }
                className="size-4 accent-[#2563eb]"
              />
              Email Verified
            </label>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#edf2fa] pt-4">
            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              className="cursor-pointer rounded-xl border border-[#dce5f2] px-4 py-2 text-[13px] font-semibold text-[#475569] hover:bg-[#f8faff]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-[#1d4ed8] disabled:opacity-60"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : null}
              {isEditing ? "Save Changes" : "Create Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export { StudentFormModal };
