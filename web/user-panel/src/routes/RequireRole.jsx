import { Outlet } from "react-router-dom";

import useAuth from "../hooks/useAuth";

import LoginRequired from "../components/LoginRequired";

import AccessDenied from "../components/AccessDenied";

export default function RequireRole({
  allowedRoles = [],
  children,
}) {
  const {
    user,
    loading,
    authEnabled,
    isAuthenticated,
  } = useAuth();

  if (loading) {
    return <p role="status">Checking permissions...</p>;
  }

  if (!authEnabled || !isAuthenticated) {
    return <LoginRequired />;
  }

  const userRole = user?.role;

  if (
    !userRole ||
    !allowedRoles.includes(userRole)
  ) {
    return (
      <AccessDenied
        title="Access Denied"
        message="Your account does not have permission to access this feature."
      />
    );
  }

  return children ?? <Outlet />;
}