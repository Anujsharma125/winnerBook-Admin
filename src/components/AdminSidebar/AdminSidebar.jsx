import { useState } from "react";
import {
  ClipboardCheck,
  ClipboardList,
  FileQuestion,
  Gift,
  Layers,
  LayoutDashboard,
  Megaphone,
  PanelLeftClose,
  PanelLeftOpen,
  Receipt,
  Settings,
  TicketPercent,
  Users,
} from "lucide-react";
import winnerBookLogo from "../../assets/winnerbook-logo.jpg";

const ADMIN_NAV_GROUPS = [
  {
    id: "overview",
    label: "Overview",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, route: "/admin" },
    ],
  },
  {
    id: "academics",
    label: "Academics & Content",
    items: [
      { id: "students", label: "Students", icon: Users, route: "/admin/students" },
      { id: "exam-categories", label: "Exam Categories", icon: Layers, route: "/admin/exam-categories" },
      { id: "test-series", label: "Test Series", icon: ClipboardList, route: "/admin/test-series" },
      { id: "tests", label: "Tests & Attempts", icon: ClipboardCheck, route: "/admin/tests" },
      { id: "question-bank", label: "Question Bank", icon: FileQuestion, route: "/admin/question-bank" },
    ],
  },
  {
    id: "commerce",
    label: "Commerce & Growth",
    items: [
      { id: "orders-payments", label: "Orders & Refunds", icon: Receipt, route: "/admin/orders-payments" },
      { id: "coupons", label: "Coupons", icon: TicketPercent, route: "/admin/coupons" },
      { id: "referrals", label: "Referrals & Wallet", icon: Gift, route: "/admin/referrals" },
      { id: "announcements", label: "Announcements", icon: Megaphone, route: "/admin/announcements" },
    ],
  },
  {
    id: "account",
    label: "Account",
    items: [
      { id: "settings", label: "Settings", icon: Settings, route: "/admin/settings" },
    ],
  },
];

const DEFAULT_ADMIN_NAV_ITEMS = ADMIN_NAV_GROUPS.flatMap((group) => group.items);

function TopperBookMark() {
  return (
    <div className="size-10 shrink-0 overflow-hidden rounded-xl bg-white p-0.5 shadow-[0_4px_12px_rgba(26,120,255,0.28)]">
      <img
        src={winnerBookLogo}
        alt="WinnerBook Logo"
        className="size-full rounded-[10px] object-contain"
      />
    </div>
  );
}

function AdminSidebar({
  activeItem,
  onSelectItem,
  navGroups = ADMIN_NAV_GROUPS,
  subtitle = "Admin / Teacher Panel",
  collapsed = false,
  onToggleCollapse,
  className = "",
}) {
  const [internalActive, setInternalActive] = useState("dashboard");
  const currentActive = activeItem ?? internalActive;

  const handleItemClick = (item) => {
    if (item.disabled) return;
    if (activeItem === void 0) {
      setInternalActive(item.id);
    }
    onSelectItem?.(item.id);
  };

  return (
    <aside
      aria-label="Admin sidebar navigation"
      className={`flex h-full shrink-0 flex-col justify-between border-r border-white/[0.08] bg-[linear-gradient(180deg,#08224e_0%,#06193b_58%,#04132e_100%)] text-white shadow-[4px_0_24px_rgba(4,16,40,0.18)] transition-[width] duration-200 ease-out select-none ${
        collapsed ? "w-[78px]" : "w-[258px]"
      } ${className}`}
    >
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Brand Header */}
        <div
          className={`flex items-center border-b border-white/[0.08] py-4 ${
            collapsed ? "justify-center px-3" : "justify-between px-4"
          }`}
        >
          <button
            type="button"
            onClick={() => handleItemClick({ id: "dashboard" })}
            className="flex min-w-0 cursor-pointer items-center gap-3 text-left"
            title="Go to Dashboard Home"
          >
            <TopperBookMark />
            {!collapsed && (
              <div className="min-w-0">
                <div className="font-poppins text-[20px] font-extrabold leading-none tracking-[-0.5px]">
                  <span className="text-white">Winner</span>
                  <span className="text-[#f59e0b]">Book</span>
                </div>
                <p className="mt-1 truncate text-[11px] font-medium tracking-[0.1px] text-[#9fb5d6]">
                  {subtitle}
                </p>
              </div>
            )}
          </button>

          {onToggleCollapse && !collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-[#9bb2d4] transition hover:bg-white/10 hover:text-white md:grid"
            >
              <PanelLeftClose size={17} />
            </button>
          )}
        </div>

        {/* Grouped Navigation Modules */}
        <nav className="flex-1 overflow-y-auto py-3" aria-label="Admin modules">
          <div className="flex flex-col gap-4">
            {navGroups.map((group) => (
              <div key={group.id}>
                {!collapsed ? (
                  <p className="px-5 pb-1.5 text-[10.5px] font-bold tracking-[0.08em] text-[#7c97be] uppercase">
                    {group.label}
                  </p>
                ) : (
                  <div className="mx-4 mb-1.5 h-px bg-white/10" aria-hidden="true" />
                )}
                <ul className="flex flex-col gap-0.5 px-2.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentActive === item.id;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          disabled={item.disabled}
                          onClick={() => handleItemClick(item)}
                          title={collapsed ? item.label : undefined}
                          aria-current={isActive ? "page" : void 0}
                          className={`group relative flex w-full items-center rounded-[10px] text-left text-[13.5px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#60a5fa] ${
                            collapsed ? "justify-center px-0 py-2.5" : "justify-between gap-3 px-3.5 py-2.5"
                          } ${
                            isActive
                              ? "bg-[linear-gradient(90deg,#1a6de3_0%,#2d87fa_100%)] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_4px_14px_rgba(20,98,220,0.35)]"
                              : "font-medium text-[#c4d3ea] hover:bg-white/[0.07] hover:text-white"
                          } ${item.disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"}`}
                        >
                          <span className={`flex min-w-0 items-center ${collapsed ? "justify-center" : "gap-3"}`}>
                            <Icon
                              size={18}
                              strokeWidth={isActive ? 2.1 : 1.85}
                              className={`shrink-0 transition-colors ${
                                isActive ? "text-white" : "text-[#9bb2d4] group-hover:text-white"
                              }`}
                              aria-hidden="true"
                            />
                            {!collapsed && <span className="truncate">{item.label}</span>}
                          </span>

                          {!collapsed && item.badge ? (
                            <span className="shrink-0 rounded-full bg-[#eef4ff] px-2 py-[2px] text-[10px] font-bold leading-tight text-[#0a234e]">
                              {item.badge}
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>
      </div>

      {/* Expand Toggle when Collapsed */}
      {collapsed && onToggleCollapse ? (
        <div className="border-t border-white/[0.06] px-3 py-3.5">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="mx-auto grid size-10 cursor-pointer place-items-center rounded-xl bg-white/[0.07] text-[#c4d3ea] transition hover:bg-white/15 hover:text-white"
          >
            <PanelLeftOpen size={18} />
          </button>
        </div>
      ) : null}
    </aside>
  );
}

export { AdminSidebar, ADMIN_NAV_GROUPS, DEFAULT_ADMIN_NAV_ITEMS };
