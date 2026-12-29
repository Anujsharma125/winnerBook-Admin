import { useState } from "react";
import { X } from "lucide-react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { AdminHeader } from "../components/AdminHeader";
import { AdminSidebar } from "../components/AdminSidebar";

const ADMIN_ROUTE_BY_NAV = {
  dashboard: "/admin",
  students: "/admin/students",
  "exam-categories": "/admin/exam-categories",
  "test-series": "/admin/test-series",
  tests: "/admin/tests",
  "question-bank": "/admin/question-bank",
  "orders-payments": "/admin/orders-payments",
  coupons: "/admin/coupons",
  referrals: "/admin/referrals",
  announcements: "/admin/announcements",
  settings: "/admin/settings",
};

const PAGE_META_BY_NAV = {
  dashboard: {
    title: "Dashboard Home",
    subtitle: "Overview of students, courses, test series, and revenue",
  },
  students: {
    title: "Students",
    subtitle: "Manage student enrollments, profiles, and status",
  },
  "exam-categories": {
    title: "Exam Categories",
    subtitle: "Create, edit, and organize exam categories",
  },
  courses: {
    title: "Courses",
    subtitle: "Create, edit, and publish video & batch courses",
  },
  "test-series": {
    title: "Test Series",
    subtitle: "Organize mock tests, pricing, and exam schedules",
  },
  tests: {
    title: "Tests & Attempts",
    subtitle: "Configure tests, view performance, and inspect student attempts",
  },
  "question-bank": {
    title: "Question Bank",
    subtitle: "Manage MCQs, difficulty levels, and subject tags",
  },
  "orders-payments": {
    title: "Orders & Refunds",
    subtitle: "Track purchases, transactions, and process refunds",
  },
  coupons: {
    title: "Coupons",
    subtitle: "Manage discount codes, validity, and usage limits",
  },
  referrals: {
    title: "Referrals & Wallet",
    subtitle: "Configure referral rewards and track wallet transactions",
  },
  announcements: {
    title: "Announcements",
    subtitle: "Publish platform announcements for students",
  },
  settings: {
    title: "Settings",
    subtitle: "Manage admin profile photo and password",
  },
};

function resolveActiveNavItem(pathname) {
  if (pathname.startsWith("/admin/students")) return "students";
  if (pathname.startsWith("/admin/exam-categories")) return "exam-categories";
  if (pathname.startsWith("/admin/test-series")) return "test-series";
  if (pathname.startsWith("/admin/tests")) return "tests";
  if (pathname.startsWith("/admin/question-bank")) return "question-bank";
  if (pathname.startsWith("/admin/orders-payments")) return "orders-payments";
  if (pathname.startsWith("/admin/coupons")) return "coupons";
  if (pathname.startsWith("/admin/referrals")) return "referrals";
  if (pathname.startsWith("/admin/announcements")) return "announcements";
  if (pathname.startsWith("/admin/settings")) return "settings";
  return "dashboard";
}

function resolvePageMeta(pathname, activeItem) {
  if (pathname === "/admin/test-series/new") {
    return {
      title: "Create Test Series",
      subtitle: "Add a new test series under an exam category",
    };
  }
  if (/^\/admin\/test-series\/[^/]+\/edit\/?$/.test(pathname)) {
    return {
      title: "Edit Test Series",
      subtitle: "Update test series details, pricing, image, or question PDF",
    };
  }
  if (/^\/admin\/test-series\/[^/]+\/?$/.test(pathname)) {
    return {
      title: "Test Series Details",
      subtitle: "View complete test series information and attached question PDF",
    };
  }
  return PAGE_META_BY_NAV[activeItem] ?? PAGE_META_BY_NAV.dashboard;
}

function AdminLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const activeItem = resolveActiveNavItem(location.pathname);
  const pageMeta = resolvePageMeta(location.pathname, activeItem);

  const handleSelectItem = (itemId) => {
    const targetRoute = ADMIN_ROUTE_BY_NAV[itemId];
    if (targetRoute) {
      navigate(targetRoute);
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-[#f4f7fc]">
      {/* Persistent Desktop Sidebar */}
      <div className="sticky top-0 hidden h-screen shrink-0 md:block">
        <AdminSidebar
          activeItem={activeItem}
          onSelectItem={handleSelectItem}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        />
      </div>

      {/* Mobile Drawer Sidebar */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-40 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#06152d]/55 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full">
            <AdminSidebar
              activeItem={activeItem}
              onSelectItem={handleSelectItem}
              className="h-full overflow-y-auto"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="ml-2 mt-3 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-white text-[#0f254b] shadow-md"
            >
              <X size={18} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      ) : null}

      {/* Main Content Area with Persistent Top Navbar */}
      <div className="flex min-w-0 flex-1 flex-col bg-[#f4f7fc]">
        <AdminHeader
          title={pageMeta.title}
          subtitle={pageMeta.subtitle}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onToggleDesktopSidebar={() => setSidebarCollapsed((prev) => !prev)}
        />

        <div className="flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export { AdminLayout };
