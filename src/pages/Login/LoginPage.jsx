import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import winnerBookLogo from "../../assets/winnerbook-logo.jpg";
import { useAuth } from "../../context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PLATFORM_HIGHLIGHTS = [
  "Manage Exam Categories & Priority Ordering",
  "Publish Test Series & Question PDFs",
  "Student Enrollments & Access Control",
];

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const fromPath = location.state?.from?.pathname || "/admin";

  const validate = () => {
    const errors = {};
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      errors.email = "Email is required";
    } else if (trimmedEmail.length > 254) {
      errors.email = "Email cannot exceed 254 characters";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address";
    }

    if (!password || password.length < 1) {
      errors.password = "Password is required";
    } else if (password.length > 72) {
      errors.password = "Password cannot exceed 72 characters";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGeneralError("");

    if (!validate()) return;

    setSubmitting(true);
    try {
      await login({
        email: email.trim().toLowerCase(),
        password,
      });
      navigate(fromPath, { replace: true });
    } catch (err) {
      if (Array.isArray(err.errors) && err.errors.length > 0) {
        const mapped = {};
        for (const item of err.errors) {
          if (item.field && item.message) {
            mapped[item.field] = item.message;
          }
        }
        setFieldErrors(mapped);
        setGeneralError(err.message || "Validation failed");
      } else {
        setGeneralError(err.message || "Unable to sign in. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen w-full grid-cols-1 lg:grid-cols-2">
      {/* Left Half: WinnerBook Brand & Logo Showcase */}
      <section
        aria-label="WinnerBook brand showcase"
        className="relative hidden flex-col justify-between overflow-hidden bg-[linear-gradient(155deg,#061a3d_0%,#0a2a61_52%,#14499e_100%)] p-10 text-white lg:flex xl:p-14"
      >
        {/* Ambient Decorative Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-80 rounded-full bg-[#38bdf8]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 size-96 rounded-full bg-[#f59e0b]/15 blur-3xl"
        />

        {/* Top Pill */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-semibold tracking-wide text-[#dbeafe] backdrop-blur-xs">
            <ShieldCheck size={15} className="text-[#f59e0b]" />
            WinnerBook Admin Portal
          </span>
        </div>

        {/* Center Logo Showcase */}
        <div className="relative z-10 mx-auto flex max-w-md flex-col items-center text-center">
          <div className="mb-7 rounded-[28px] bg-white p-5 shadow-[0_24px_60px_rgba(3,14,38,0.45)] ring-4 ring-white/15">
            <img
              src={winnerBookLogo}
              alt="WinnerBook Logo"
              className="size-44 object-contain xl:size-52"
            />
          </div>

          <h2 className="font-poppins text-[32px] font-extrabold tracking-[-0.6px] text-white xl:text-[36px]">
            Winner<span className="text-[#f59e0b]">Book</span>
          </h2>
          <p className="mt-2 text-[15px] font-medium text-[#cbdcf7]">
            Empowering Educators &amp; Competitive Exam Aspirants
          </p>

          <ul className="mt-8 w-full space-y-3 text-left">
            {PLATFORM_HIGHLIGHTS.map((text) => (
              <li
                key={text}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-[13.5px] font-medium text-[#e2ecfc]"
              >
                <CheckCircle2 size={16} className="shrink-0 text-[#f59e0b]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Copyright */}
        <p className="relative z-10 text-center text-[12px] text-[#9fb5d6]">
          © {new Date().getFullYear()} WinnerBook. All rights reserved.
        </p>
      </section>

      {/* Right Half: Login Form */}
      <section
        aria-label="Admin sign in form"
        className="flex min-h-screen flex-col items-center justify-center bg-[#f4f7fc] px-5 py-10 sm:px-10"
      >
        <div className="w-full max-w-[440px] rounded-[22px] border border-[#dce6f5] bg-white p-7 shadow-[0_18px_50px_rgba(8,34,78,0.08)] sm:p-9">
          {/* Mobile Brand Header */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="size-11 shrink-0 overflow-hidden rounded-xl border border-[#dce5f2] bg-white p-1 shadow-xs">
              <img
                src={winnerBookLogo}
                alt="WinnerBook Logo"
                className="size-full object-contain"
              />
            </div>
            <div>
              <div className="font-poppins text-[21px] font-extrabold leading-none tracking-[-0.4px]">
                <span className="text-[#0f254b]">Winner</span>
                <span className="text-[#f59e0b]">Book</span>
              </div>
              <p className="mt-0.5 text-[11.5px] font-medium text-[#64748b]">
                Admin Control Center
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h1 className="font-poppins text-[24px] font-bold tracking-[-0.4px] text-[#0f254b]">
              Welcome Back
            </h1>
            <p className="mt-1 text-[13.5px] text-[#64748b]">
              Sign in with your administrator account to continue.
            </p>
          </div>

          {generalError ? (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-[13px] font-medium text-red-700"
            >
              <AlertCircle size={17} className="mt-0.5 shrink-0" />
              <span>{generalError}</span>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]"
              >
                Email Address
              </label>
              <div
                className={`flex h-11 items-center gap-2.5 rounded-xl border bg-[#f8faff] px-3.5 transition focus-within:bg-white focus-within:ring-2 ${
                  fieldErrors.email
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-100"
                    : "border-[#dce5f2] focus-within:border-[#2563eb] focus-within:ring-[#2563eb]/15"
                }`}
              >
                <Mail size={16} className="shrink-0 text-[#7b8ca8]" />
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: "" }));
                    }
                  }}
                  placeholder="admin@winnerbook.in"
                  className="w-full bg-transparent text-[13.5px] text-[#0f254b] placeholder:text-[#8fa0ba] focus:outline-none"
                />
              </div>
              {fieldErrors.email ? (
                <p className="mt-1 text-[12px] font-medium text-red-600">
                  {fieldErrors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#1e355d]"
              >
                Password
              </label>
              <div
                className={`flex h-11 items-center gap-2.5 rounded-xl border bg-[#f8faff] px-3.5 transition focus-within:bg-white focus-within:ring-2 ${
                  fieldErrors.password
                    ? "border-red-400 focus-within:border-red-500 focus-within:ring-red-100"
                    : "border-[#dce5f2] focus-within:border-[#2563eb] focus-within:ring-[#2563eb]/15"
                }`}
              >
                <Lock size={16} className="shrink-0 text-[#7b8ca8]" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  maxLength={72}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) {
                      setFieldErrors((prev) => ({ ...prev, password: "" }));
                    }
                  }}
                  placeholder="Enter your password"
                  className="w-full bg-transparent text-[13.5px] text-[#0f254b] placeholder:text-[#8fa0ba] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="cursor-pointer text-[#7b8ca8] transition hover:text-[#0f254b]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password ? (
                <p className="mt-1 text-[12px] font-medium text-red-600">
                  {fieldErrors.password}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[linear-gradient(90deg,#1a6de3_0%,#2563eb_100%)] text-[14px] font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.28)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-65"
            >
              {submitting ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In to Admin Panel"
              )}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export { LoginPage };
