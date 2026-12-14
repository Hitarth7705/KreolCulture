import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Layers,
  Users,
  ShieldCheck,
  ChartNoAxesCombined,
  Settings,
  ExternalLink,
  X,
} from "lucide-react";

import { APP_LINKS } from "../config/appConfig";

// ========================================
// Admin Navigation
// ========================================

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Stories",
    path: "/stories",
    icon: BookOpen,
  },
  {
    label: "Categories",
    path: "/categories",
    icon: Layers,
  },
  {
    label: "Users",
    path: "/users",
    icon: Users,
  },
  {
    label: "Moderation",
    path: "/moderation",
    icon: ShieldCheck,
  },
  {
    label: "Reports",
    path: "/reports",
    icon: ChartNoAxesCombined,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

// ========================================
// Admin Sidebar Component
// ========================================

export default function AdminSidebar({
  isOpen,
  onClose,
}) {
  return (
    <aside
      className={`admin-sidebar ${
        isOpen ? "sidebar-open" : ""
      }`}
    >
      {/* Brand Section */}

      <div className="admin-brand">
        <div className="admin-logo">K</div>

        <div className="admin-brand-text">
          <h2>KreolCulture</h2>
          <span>ADMINISTRATION</span>
        </div>

        <button
          type="button"
          className="admin-sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>
      </div>

      {/* Navigation Section */}

      <div className="admin-navigation">
        <span className="admin-nav-label">
          MANAGEMENT
        </span>

        <nav aria-label="Admin navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `admin-nav-link ${
                    isActive ? "active" : ""
                  }`
                }
              >
                <Icon size={20} />

                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Bottom Section */}

      <div className="admin-sidebar-bottom">

        {/* Administration Preview Card */}

        <div className="admin-security-card">
          <ShieldCheck size={27} />

          <h3>Administration Center</h3>

          <p>Local development preview</p>
        </div>

        {/* Public Website Link */}

        <a
          href={APP_LINKS.home}
          className="admin-nav-link"
          onClick={onClose}
        >
          <ExternalLink size={19} />

          <span>Public Website</span>
        </a>

        {/* Application Version */}

        <div className="admin-version">
          KreolCulture · Development
        </div>
      </div>
    </aside>
  );
}