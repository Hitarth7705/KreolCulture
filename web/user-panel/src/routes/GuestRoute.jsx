import {
  Navigate,
  Outlet,
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";

import useAuth from "../hooks/useAuth";

import "../styles/ProtectedRoute.css";

export default function GuestRoute() {
  const {
    loading,
    isAuthenticated,
  } = useAuth();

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

        <h2>Checking Session</h2>

        <p>Please wait...</p>

      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  return <Outlet />;
}