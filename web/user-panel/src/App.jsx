import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import UserLayout from "./layouts/UserLayout";
import AuthLayout from "./layouts/AuthLayout";

import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";

import { lazy, Suspense } from "react";

import PageLoader from "./components/PageLoader";

const Login = lazy(
  () => import("./pages/Login")
);

const Register = lazy(
  () => import("./pages/Register")
);

const Dashboard = lazy(
  () => import("./pages/Dashboard")
);

const ComingSoon = lazy(
  () => import("./pages/ComingSoon")
);
export default function App() {
  return (
    <Suspense
  fallback={
    <PageLoader message="Preparing your workspace..." />
  }
>
    <Routes>

      {/* Authentication Routes */}

      <Route element={<GuestRoute />}>

        <Route element={<AuthLayout />}>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

        </Route>

      </Route>

      {/* Protected User Routes */}

      <Route element={<ProtectedRoute />}>

        <Route element={<UserLayout />}>

          <Route
            index
            element={
              <Navigate
                to="/dashboard"
                replace
              />
            }
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/profile"
            element={
              <ComingSoon title="My Profile" />
            }
          />

          <Route
            path="/my-stories"
            element={
              <ComingSoon title="My Stories" />
            }
          />

          <Route
            path="/write-story"
            element={
              <ComingSoon title="Write a Story" />
            }
          />

          <Route
            path="/saved-stories"
            element={
              <ComingSoon title="Saved Stories" />
            }
          />

          <Route
            path="/settings"
            element={
              <ComingSoon title="Settings" />
            }
          />

        </Route>

      </Route>

      <Route
        path="*"
        element={
          <Navigate
            to="/dashboard"
            replace
          />
        }
      />

    </Routes>
    </Suspense>
  );
}