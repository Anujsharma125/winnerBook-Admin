import { useEffect, useRef, useState } from "react";
import {
  Bell,
  CheckCheck,
  ChevronDown,
  ClipboardList,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const DEFAULT_ADMIN_AVATAR = `data:image/svg+xml;utf8,${encodeURIComponent(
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

const INITIAL_NOTIFICATIONS = [
  {
    id: "n1",
    title: "New Student Enrollment",
    detail: "Riya Verma joined WinnerBook",
    time: "5m ago",
    unread: true,
    route: "/admin/students",
  },
  {
    id: "n2",
    title: "Test Series Updated",
    detail: "SSC CGL Tier-1 Mock Pack is active",
    time: "18m ago",
    unread: true,
    route: "/admin/test-series",
  },
];

function AdminHeader({
  title = "Dashboard",
  subtitle = "Platform overview & quick management",
  adminName,
  adminRole,
  avatarUrl,
  onOpenMobileMenu,
  onToggleDesktopSidebar,
  className = "",
}) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const resolvedAdminName = adminName || user?.name || "Admin";
  const resolvedAdminRole = adminRole || user?.email || "Administrator";

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const resolvedAvatar = avatarUrl || DEFAULT_ADMIN_AVATAR;
  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setProfileOpen(false);
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <header
      className={`sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[linear-gradient(90deg,#08224e_0%,#06193b_60%,#04132e_100%)] px-4 py-3 text-white shadow-[0_4px_20px_rgba(4,16,40,0.16)] sm:px-6 ${className}`}
    >
      {/* Left: Sidebar Toggle + Breadcrumb / Module Title */}
      <div className="flex min-w-0 items-center gap-3">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-white/15 bg-white/[0.08] text-white transition hover:bg-white/15 md:hidden"
          >
            <Menu size={18} strokeWidth={2} />
          </button>
        )}

        {onToggleDesktopSidebar && (
          <button
            type="button"
            onClick={onToggleDesktopSidebar}
            aria-label="Toggle sidebar"
            title="Toggle sidebar"
            className="hidden size-9 shrink-0 cursor-pointer place-items-center rounded-lg border border-white/15 bg-white/[0.08] text-[#c4d3ea] transition hover:bg-white/15 hover:text-white md:grid"
          >
            <PanelLeft size={17} strokeWidth={2} />
          </button>
        )}

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.02em] text-[#9fb5d6]">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="cursor-pointer transition hover:text-white"
            >
              Admin
            </button>
            <span>/</span>
            <span className="truncate text-[#f59e0b]">{title}</span>
          </div>
          <h1 className="truncate font-poppins text-[17px] font-bold leading-tight tracking-[-0.3px] text-white sm:text-[19px]">
            {title}
          </h1>
          <p className="hidden truncate text-[12px] text-[#9fb5d6] xl:block">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Right: Notifications & Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Notification Bell Popover */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications"}
            className="relative grid size-[38px] shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.08] text-white transition hover:bg-white/15"
          >
            <Bell size={17} strokeWidth={1.9} aria-hidden="true" />
            {unreadCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#f59e0b] px-1 text-[10px] font-bold leading-none text-[#08224e] ring-2 ring-[#06193b]">
                {unreadCount}
              </span>
            ) : null}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-[300px] overflow-hidden rounded-2xl border border-[#e3eaf5] bg-white text-[#0f254b] shadow-[0_16px_40px_rgba(15,37,75,0.2)]">
              <div className="flex items-center justify-between border-b border-[#edf2fa] px-4 py-3">
                <span className="font-poppins text-[13.5px] font-bold text-[#0f254b]">
                  Notifications
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11.5px] font-semibold text-[#2563eb] hover:underline"
                  >
                    <CheckCheck size={13} />
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-[#f1f5f9]">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      setNotifications((prev) =>
                        prev.map((item) =>
                          item.id === n.id ? { ...item, unread: false } : item
                        )
                      );
                      setNotifOpen(false);
                      navigate(n.route);
                    }}
                    className={`flex w-full cursor-pointer flex-col gap-0.5 px-4 py-3 text-left transition hover:bg-[#f8faff] ${
                      n.unread ? "bg-[#f4f8ff]" : "bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12.5px] font-semibold text-[#0f254b]">
                        {n.title}
                      </span>
                      <span className="text-[10.5px] text-[#64748b]">{n.time}</span>
                    </div>
                    <p className="text-[12px] text-[#475569]">{n.detail}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Admin Profile Dropdown */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            aria-label={`${resolvedAdminName}, ${resolvedAdminRole}`}
            className="flex shrink-0 cursor-pointer items-center gap-2 rounded-[12px] border border-white/15 bg-white/[0.08] py-1 pr-2.5 pl-1.5 transition hover:bg-white/15"
          >
            <img
              src={resolvedAvatar}
              alt={resolvedAdminName}
              className="size-8 shrink-0 rounded-full border border-white/25 bg-[#e6eef9] object-cover"
            />
            <div className="hidden text-left leading-tight md:block">
              <p className="text-[12.5px] font-bold text-white">{resolvedAdminName}</p>
              <p className="max-w-[140px] truncate text-[10.5px] font-medium text-[#9fb5d6]">{resolvedAdminRole}</p>
            </div>
            <ChevronDown size={14} strokeWidth={2} className="text-[#9fb5d6]" aria-hidden="true" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-[220px] overflow-hidden rounded-xl border border-[#e3eaf5] bg-white py-1.5 text-[#0f254b] shadow-[0_16px_40px_rgba(15,37,75,0.2)]">
              <div className="border-b border-[#edf2fa] px-3.5 py-2 md:hidden">
                <p className="text-[12.5px] font-bold text-[#0f254b]">{resolvedAdminName}</p>
                <p className="truncate text-[11px] text-[#64748b]">{resolvedAdminRole}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/admin");
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[13px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
              >
                <LayoutDashboard size={15} className="text-[#64748b]" />
                Dashboard Home
              </button>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/admin/exam-categories");
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[13px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
              >
                <Layers size={15} className="text-[#64748b]" />
                Exam Categories
              </button>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  navigate("/admin/test-series");
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[13px] font-medium text-[#0f254b] hover:bg-[#f4f8ff]"
              >
                <ClipboardList size={15} className="text-[#64748b]" />
                Test Series
              </button>
              <div className="my-1 border-t border-[#edf2fa]" />
              <button
                type="button"
                disabled={loggingOut}
                onClick={handleLogout}
                className="flex w-full cursor-pointer items-center gap-2.5 px-3.5 py-2 text-left text-[13px] font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
              >
                <LogOut size={15} />
                {loggingOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export { AdminHeader };
