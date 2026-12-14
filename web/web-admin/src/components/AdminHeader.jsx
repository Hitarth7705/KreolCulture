import {
  Menu,
  ShieldCheck,
} from "lucide-react";

import { useLocation } from "react-router-dom";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/stories": "Stories",
  "/categories": "Categories",
  "/users": "Users",
  "/moderation": "Moderation",
  "/reports": "Reports",
  "/settings": "Settings",
};

export default function AdminHeader({
  onMenuClick,
}) {
  const location = useLocation();

  const title =
    pageTitles[location.pathname] ||
    "Administration";

  return (
    <header className="admin-header">

      <div className="admin-header-left">

        <button
          type="button"
          className="admin-menu-button"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1>{title}</h1>

          <span>
            Administration / {title}
          </span>
        </div>

      </div>

      <div className="admin-header-right">

        <div className="admin-header-profile">

          <div className="admin-avatar">
            <ShieldCheck size={22} />
          </div>

          <div className="admin-profile-info">
            <strong>Admin Preview</strong>
            <span>Not authenticated</span>
          </div>

        </div>

      </div>

    </header>
  );
}