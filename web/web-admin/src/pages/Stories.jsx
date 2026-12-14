import { useEffect, useState } from "react";

import {
  Search,
  BookOpen,
  Plus,
  Eye,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { getPublicStoryUrl } from "../config/appConfig";

import AdminState from "../components/AdminState";

import usePublishedStories from "../hooks/usePublishedStories";

import "../styles/Stories.css";

// ========================================
// Categories and Configuration
// ========================================

const categories = [
  "Culture",
  "Food",
  "History",
  "Music",
  "Language",
  "Community",
];

const PAGE_SIZE = 10;

// ========================================
// Format Published Date
// ========================================

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// ========================================
// Stories Management Component
// ========================================

export default function Stories() {
  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] =
    useState("");

  const [category, setCategory] = useState("");

  const [page, setPage] = useState(1);

  // ========================================
  // Debounced Search
  // ========================================

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  // ========================================
  // Fetch Published Stories
  // ========================================

  const {
    stories,
    total,
    totalPages,
    loading,
    error,
    retry,
  } = usePublishedStories({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch,
    category,
  });

  // ========================================
  // Category Filter
  // ========================================

  function handleCategory(event) {
    setCategory(event.target.value);
    setPage(1);
  }

  // ========================================
  // Clear Filters
  // ========================================

  function clearFilters() {
    setSearch("");
    setDebouncedSearch("");
    setCategory("");
    setPage(1);
  }

  return (
    <div className="admin-stories-page">

      {/* Page Heading */}

      <div className="stories-page-heading">

        <div>
          <span className="stories-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h2>Story Management</h2>

          <p>
            Browse and review published cultural stories.
          </p>
        </div>

        <button
          type="button"
          className="admin-primary-button"
          disabled
          title="Requires authorized admin API"
        >
          <Plus size={18} />
          Add Story
        </button>

      </div>

      {/* Administration Preview Notice */}

      <div className="admin-preview-notice">
        Published stories only. Creating, editing
        and deleting stories requires the mentor's
        authorized administration API.
      </div>

      {/* Main Stories Panel */}

      <section className="admin-panel">

        {/* Search and Filters */}

        <div className="stories-toolbar">

          <div className="stories-search">

            <Search size={19} />

            <input
              type="search"
              placeholder="Search stories..."
              value={search}
              aria-label="Search stories"
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}

          </div>

          {/* Category Filter */}

          <select
            className="stories-category-select"
            value={category}
            onChange={handleCategory}
            aria-label="Filter by category"
          >
            <option value="">
              All Categories
            </option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

          {/* Refresh Button */}

          <button
            type="button"
            className="admin-icon-button"
            onClick={retry}
            disabled={loading}
            aria-label="Refresh stories"
            title="Refresh stories"
          >
            <RefreshCw
              size={18}
              className={
                loading ? "admin-spinner" : ""
              }
            />
          </button>

          {/* Clear Filters Button */}

          {(search || category) && (
            <button
              type="button"
              className="stories-clear-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          )}

        </div>

        {/* Results Count */}

        <div
          className="stories-result-count"
          aria-live="polite"
        >
          {loading
            ? "Loading stories..."
            : error
              ? "Stories unavailable"
              : total !== null
                ? `${total} published stories found`
                : `${stories.length} stories displayed`}
        </div>

        {/* Story Table and API States */}

        {loading ? (

          <AdminState type="loading" />

        ) : error ? (

          <AdminState
            type="error"
            message={error}
            onRetry={retry}
          />

        ) : stories.length === 0 ? (

          <AdminState
            message="No stories match your filters."
          />

        ) : (

          <div
            className="stories-table-wrapper kc-table-scroll"
            role="region"
            aria-label="Published stories table"
            tabIndex={0}
          >

            <table>

              <thead>
                <tr>
                  <th scope="col">Story</th>
                  <th scope="col">Category</th>
                  <th scope="col">Author</th>
                  <th scope="col">Published Date</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>

              <tbody>

                {stories.map((story) => (
                  <tr key={story._id || story.slug}>

                    {/* Story Information */}

                    <td>
                      <div className="stories-table-title">

                        <div className="admin-story-thumbnail">

                          {story.coverImage ? (
                            <img
                              src={story.coverImage}
                              alt=""
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <BookOpen size={21} />
                          )}

                        </div>

                        <div>
                          <strong>{story.title}</strong>

                          {story.featured && (
                            <span className="stories-featured">
                              Featured
                            </span>
                          )}
                        </div>

                      </div>
                    </td>

                    {/* Story Category */}

                    <td>
                      <span className="stories-category-tag">
                        {story.category}
                      </span>
                    </td>

                    {/* Author */}

                    <td>
                      {story.author || "—"}
                    </td>

                    {/* Published Date */}

                    <td>
                      {formatDate(story.publishedAt)}
                    </td>

                    {/* Published Status */}

                    <td>
                      <span className="admin-published-status">
                        Published
                      </span>
                    </td>

                    {/* View Story Action */}

                    <td>

                      <a
                        href={getPublicStoryUrl(story.slug)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-icon-button"
                        aria-label={`View ${story.title}`}
                        title="View public story"
                      >
                        <Eye size={18} />
                      </a>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* Pagination */}

        {!loading && !error && totalPages > 1 && (

          <div className="stories-pagination">

            <span>
              Page {page} of {totalPages}
            </span>

            <div className="stories-pagination-buttons">

              {/* Previous Page */}

              <button
                type="button"
                className="admin-icon-button"
                disabled={page <= 1}
                onClick={() =>
                  setPage((previous) =>
                    Math.max(1, previous - 1)
                  )
                }
                aria-label="Previous page"
              >
                <ChevronLeft size={19} />
              </button>

              {/* Current Page */}

              <span
                className="stories-current-page"
                aria-current="page"
              >
                {page}
              </span>

              {/* Next Page */}

              <button
                type="button"
                className="admin-icon-button"
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((previous) =>
                    Math.min(totalPages, previous + 1)
                  )
                }
                aria-label="Next page"
              >
                <ChevronRight size={19} />
              </button>

            </div>

          </div>

        )}

      </section>

    </div>
  );
}
