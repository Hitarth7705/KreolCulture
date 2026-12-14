import {
  Menu,
  UserRound,
  LogIn,
} from "lucide-react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import useAuth from "../hooks/useAuth";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/profile": "My Profile",
  "/my-stories": "My Stories",
  "/write-story": "Write Story",
  "/saved-stories": "Saved Stories",
  "/settings": "Settings",
};

export default function Header({
  onMenuClick,
}) {
  const location = useLocation();

  const {
    user,
    isAuthenticated,
  } = useAuth();

  const title =
    pageTitles[location.pathname] ||
    "Member Panel";

  const displayName =
    user?.name ||
    user?.fullName ||
    user?.email ||
    "Member";

  return (
    <header className="user-header">

      <div className="header-left">

        <button
          type="button"
          className="header-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1>{title}</h1>

          <span>
            KreolCulture / {title}
          </span>
        </div>

      </div>

      <div className="header-right">

        {isAuthenticated ? (

          <Link
            to="/profile"
            className="header-profile"
          >
            <div className="header-avatar">
              {displayName
                .charAt(0)
                .toUpperCase()}
            </div>

            <div className="header-profile-info">
              <strong>{displayName}</strong>
              <span>Member</span>
            </div>
          </Link>

        ) : (

          <Link
            to="/login"
            className="header-profile"
          >
            <div className="header-avatar">
              <UserRound size={21} />
            </div>

            <div className="header-profile-info">
              <strong>Guest</strong>

              <span>
                <LogIn size={11} /> Sign In
              </span>
            </div>
          </Link>

        )}

      </div>

    </header>
  );
}