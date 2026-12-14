import { useState } from "react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  UserRound,
  BookOpen,
  SquarePen,
  Bookmark,
  Settings,
  ExternalLink,
  X,
  LogOut,
  LogIn,
} from "lucide-react";

import { APP_LINKS } from "../config/appConfig";

import useAuth from "../hooks/useAuth";

import { getApiError } from "../utils/apiError";

// ========================================
// SIDEBAR NAVIGATION
// ========================================

const navigation = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Profile",
    path: "/profile",
    icon: UserRound,
  },
  {
    label: "My Stories",
    path: "/my-stories",
    icon: BookOpen,
  },
  {
    label: "Write Story",
    path: "/write-story",
    icon: SquarePen,
  },
  {
    label: "Saved Stories",
    path: "/saved-stories",
    icon: Bookmark,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];

// ========================================
// SIDEBAR COMPONENT
// ========================================

export default function Sidebar({
  isOpen,
  onClose,
}) {
  const navigate = useNavigate();

  const {
    logout,
    isAuthenticated,
  } = useAuth();

  const [loggingOut, setLoggingOut] =
    useState(false);

  const [logoutError, setLogoutError] =
    useState("");

  // ========================================
  // LOGOUT HANDLER
  // ========================================

  async function handleLogout() {
    if (loggingOut) return;

    try {
      setLoggingOut(true);
      setLogoutError("");

      await logout();

      onClose?.();

      navigate("/login", {
        replace: true,
      });

    } catch (error) {
      setLogoutError(getApiError(error));

    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <aside
      className={`user-sidebar ${
        isOpen ? "sidebar-open" : ""
      }`}
    >

      {/* ========================================
          BRAND
      ======================================== */}

      <div className="sidebar-brand">

        <div className="sidebar-logo">
          K
        </div>

        <div className="sidebar-brand-text">
          <h2>KreolCulture</h2>
          <span>MEMBER PANEL</span>
        </div>

        <button
          type="button"
          className="sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <X size={22} />
        </button>

      </div>

      {/* ========================================
          MAIN NAVIGATION
      ======================================== */}

      <div className="sidebar-navigation">

        <span className="sidebar-section-label">
          WORKSPACE
        </span>

        <nav aria-label="User navigation">

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${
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

      {/* ========================================
          SIDEBAR BOTTOM
      ======================================== */}

      <div className="sidebar-bottom">

        {/* Heritage Card */}

        <div className="sidebar-heritage">

          <BookOpen size={24} />

          <p>
            Every culture has a story.
          </p>

          <span>
            Preserve yours.
          </span>

        </div>

        {/* Explore Public Stories */}

        <a
          href={APP_LINKS.stories}
          className="sidebar-link"
          onClick={onClose}
        >
          <BookOpen size={19} />

          <span>Explore Stories</span>
        </a>

        {/* Public Website */}

        <a
          href={APP_LINKS.home}
          className="sidebar-link"
          onClick={onClose}
        >
          <ExternalLink size={19} />

          <span>Public Website</span>
        </a>

        {/* ========================================
            AUTHENTICATION
        ======================================== */}

        {isAuthenticated ? (

          <button
            type="button"
            className="sidebar-link sidebar-auth-button"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={19} />

            <span>
              {loggingOut
                ? "Signing out..."
                : "Logout"}
            </span>

          </button>

        ) : (

          <NavLink
            to="/login"
            className="sidebar-link"
            onClick={onClose}
          >
            <LogIn size={19} />

            <span>Sign In</span>
          </NavLink>

        )}

        {/* Logout Error */}

        {logoutError && (

          <p
            className="sidebar-auth-error"
            role="alert"
          >
            {logoutError}
          </p>

        )}

        {/* Version */}

        <div className="sidebar-version">
          KreolCulture · Development
        </div>

      </div>

    </aside>
  );
}