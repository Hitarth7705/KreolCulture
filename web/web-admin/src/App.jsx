import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import AdminLayout from "./layouts/AdminLayout";

import AdminRoute from "./routes/AdminRoute";

import { lazy, Suspense } from "react";

import PageLoader from "./components/PageLoader";

const Dashboard = lazy(
  () => import("./pages/Dashboard")
);

const Stories = lazy(
  () => import("./pages/Stories")
);

const ComingSoon = lazy(
  () => import("./pages/ComingSoon")
);
export default function App() {
  return (
    <Suspense
  fallback={
    <PageLoader message="Preparing administration panel..." />
  }
>
    <Routes>

      <Route element={<AdminRoute />}>

        <Route element={<AdminLayout />}>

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
            path="/stories"
            element={<Stories />}
          />

          <Route
            path="/categories"
            element={
              <ComingSoon title="Category Management" />
            }
          />

          <Route
            path="/users"
            element={
              <ComingSoon title="User Management" />
            }
          />

          <Route
            path="/moderation"
            element={
              <ComingSoon title="Content Moderation" />
            }
          />

          <Route
            path="/reports"
            element={
              <ComingSoon title="Reports and Analytics" />
            }
          />

          <Route
            path="/settings"
            element={
              <ComingSoon title="Admin Settings" />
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