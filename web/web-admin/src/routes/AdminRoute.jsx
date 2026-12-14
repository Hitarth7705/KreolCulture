import { Outlet } from "react-router-dom";

import {
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import { APP_LINKS } from "../config/appConfig";

// ========================================
// Admin Route Protection
// ========================================

export default function AdminRoute() {
  const isDevelopmentPreview =
    import.meta.env.DEV &&
    import.meta.env.VITE_ADMIN_PREVIEW === "true";

  // Allow local development preview only
  if (isDevelopmentPreview) {
    return <Outlet />;
  }

  // Restrict production access until
  // official authentication is integrated

  return (
    <div className="admin-access-restricted">

      <div className="admin-access-card">

        <div className="admin-access-icon">
          <ShieldCheck
            size={45}
            strokeWidth={1.5}
          />
        </div>

        <h1>Administration Access Restricted</h1>

        <p>
          The administration panel requires
          authorized access. Authentication
          integration is currently pending.
        </p>

        <a
          href={APP_LINKS.home}
          className="admin-primary-button"
        >
          <ArrowLeft size={18} />
          Return to Public Website
        </a>

      </div>

    </div>
  );
}