import { Routes, Route, Link } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
//import StoryDetail from "./pages/StoryDetail";
//import Home from "./pages/Home";
//import StoryFeed from "./pages/StoryFeed";
//import ApiTest from "./pages/ApiTest";
import { lazy, Suspense } from "react";

import PageLoader from "./components/PageLoader";
const Home = lazy(() => import("./pages/Home"));

const StoryFeed = lazy(
  () => import("./pages/StoryFeed")
);

const StoryDetail = lazy(
  () => import("./pages/StoryDetail")
);
const ApiTest = lazy(
  () => import("./pages/ApiTest")
);
function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">
          404 — Page Not Found
        </h1>

        <Link to="/" className="btn-primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Suspense
  fallback={
    <PageLoader message="Discovering our heritage..." />
  }
>
    <Routes>
      <Route element={<PublicLayout />}>

        <Route path="/" element={<Home />} />

        <Route
          path="/stories"
          element={<StoryFeed />}
        />
      <Route
  path="stories/:slug"
  element={<StoryDetail />}
/>
        {import.meta.env.DEV && (
          <Route
            path="/api-test"
            element={<ApiTest />}
          />
        )}

        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
    </Suspense>
  );
}