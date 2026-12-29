import { Bell, Globe, ShieldCheck, User } from "lucide-react";
const SETTINGS_NAV_ITEMS = [
  { id: "profile", label: "Profile Settings", icon: User },
  { id: "general", label: "General Settings", icon: Globe },
  { id: "notifications", label: "Notification Settings", icon: Bell },
  { id: "security", label: "Security Settings", icon: ShieldCheck }
];
function SettingsNavigation({
  activeTab,
  onTabChange
}) {
  return <nav
    aria-label="Settings sections"
    className="rounded-[16px] border border-[#e4ecf7] bg-white p-3 shadow-[0_1px_2px_rgba(15,37,75,0.04),0_8px_24px_rgba(15,37,75,0.05)]"
  >
      <ul className="flex flex-col gap-1">
        {SETTINGS_NAV_ITEMS.map((item) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    return <li key={item.id}>
              <button
      type="button"
      onClick={() => onTabChange(item.id)}
      aria-current={isActive ? "page" : void 0}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-[11px] px-3.5 py-2.5 text-left text-[13.5px] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${isActive ? "bg-[linear-gradient(135deg,#2563eb_0%,#1d4ed8_100%)] font-semibold text-white shadow-[0_6px_16px_rgba(37,99,235,0.25)]" : "font-medium text-[#475569] hover:bg-[#f4f8ff] hover:text-[#0f254b]"}`}
    >
                <Icon
      size={17}
      strokeWidth={isActive ? 2.1 : 1.9}
      className={isActive ? "text-white" : "text-[#64748b]"}
      aria-hidden="true"
    />
                <span>{item.label}</span>
              </button>
            </li>;
  })}
      </ul>
    </nav>;
}
export {
  SettingsNavigation
};
