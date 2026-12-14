import {
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

import LoginRequired from "../components/LoginRequired";

import "../styles/ProtectedRoute.css";

export default function ProtectedRoute() {
  const location = useLocation();

  const {
    loading,
    authEnabled,
    isAuthenticated,
    sessionError,
  } = useAuth();

  // Development preview only
  if (!authEnabled && import.meta.env.DEV) {
    return <Outlet />;
  }

  // Authentication unavailable in production
  if (!authEnabled) {
    return (
      <div className="protected-route-state">

        <ShieldAlert size={48} />

        <h2>Authentication Unavailable</h2>

        <p>
          Member access is currently unavailable.
          Please try again later.
        </p>

      </div>
    );
  }

  // Checking existing session
  if (loading) {
    return (
      <div
        className="protected-route-state"
        role="status"
      >

        <LoaderCircle
          size={40}
          className="protected-route-spinner"
        />

        <h2>Verifying Session</h2>

        <p>
          Please wait while we verify your account.
        </p>

      </div>
    );
  }

  // Session verification error
  if (sessionError && !isAuthenticated) {
    return (
      <div className="protected-route-state">

        <ShieldAlert size={48} />

        <h2>Unable to Verify Session</h2>

        <p>
          Please check your connection and try again.
        </p>

        <button
          type="button"
          className="protected-retry-button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>

      </div>
    );
  }

  // Login required
  if (!isAuthenticated) {
    return (
      <div className="protected-route-container">

        <LoginRequired
          title="Login Required"
          message="Please sign in to access your KreolCulture member workspace."
          from={location}
        />

      </div>
    );
  }

  // Authenticated user
  return <Outlet />;
}