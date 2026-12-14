import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import {
  Search,
  X,
  BookOpen,
  Sparkles,
  SlidersHorizontal,
  Globe2,
} from "lucide-react";

import StoryCard from "../components/StoryCard";
import StorySkeleton from "../components/StorySkeleton";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";

import useDebounce from "../hooks/useDebounce";

import { getStories } from "../services/storyService";
import { getApiError } from "../utils/apiError";

import "../styles/StoryFeed.css";
import { useSearchParams } from "react-router-dom";
const categories = [
  "All",
  "Culture",
  "Food",
  "History",
  "Music",
  "Language",
  "Community",
];

const PAGE_SIZE = 6;

export default function StoryFeed() {
  // Read category from URL
  const [searchParams, setSearchParams] =
    useSearchParams();

  const requestedCategory =
    searchParams.get("category") || "All";

  const category = categories.includes(requestedCategory)
    ? requestedCategory
    : "All";

  // State declarations
  const [stories, setStories] = useState([]);

  const [search, setSearch] = useState("");

  const [featuredOnly, setFeaturedOnly] =
    useState(false);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [total, setTotal] = useState(0);

  const [retryCount, setRetryCount] = useState(0);

  const debouncedSearch = useDebounce(search, 400);

  // Reset pagination when URL category changes
  useEffect(() => {
    setPage(1);
  }, [category]);

  // Fetch stories from backend
  useEffect(() => {
    const controller = new AbortController();

    async function fetchStories() {
      setLoading(true);
      setError("");

      try {
        const response = await getStories(
          {
            search: debouncedSearch.trim(),
            category:
              category === "All"
                ? undefined
                : category,
            featured: featuredOnly
              ? "true"
              : undefined,
            page,
            limit: PAGE_SIZE,
          },
          controller.signal
        );

        if (controller.signal.aborted) {
          return;
        }

        if (!Array.isArray(response.stories)) {
          throw new Error(
            "Unexpected stories API response"
          );
        }

        setStories(response.stories);

        setTotal(response.total || 0);

        setTotalPages(
          Math.max(1, response.totalPages || 1)
        );
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          err.message === "Unexpected stories API response"
            ? "The server returned an unexpected response."
            : getApiError(err)
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStories();

    return () => controller.abort();
  }, [
    debouncedSearch,
    category,
    featuredOnly,
    page,
    retryCount,
  ]);

  function handleSearch(value) {
    setSearch(value);
    setPage(1);
  }

  function handleCategory(value) {
  setSearchParams((previous) => {
    const params = new URLSearchParams(previous);

    if (value === "All") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    return params;
  });

  setPage(1);
}

  function handleFeatured() {
    setFeaturedOnly((previous) => !previous);
    setPage(1);
  }

 function clearFilters() {
  setSearch("");
  setFeaturedOnly(false);
  setPage(1);

  setSearchParams((previous) => {
    const params = new URLSearchParams(previous);

    params.delete("category");

    return params;
  });
}

  function handlePageChange(newPage) {
    setPage(newPage);

    document
      .getElementById("stories-section")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  const hasFilters =
    search !== "" ||
    category !== "All" ||
    featuredOnly;

  return (
    <div className="story-feed-page">

      {/* Hero Section */}

      <section className="stories-hero">
        <div className="hero-decoration decoration-one" />
        <div className="hero-decoration decoration-two" />
        <div className="hero-decoration decoration-three" />

        <div className="container stories-hero-inner">

          <motion.div
            className="stories-hero-label"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Globe2 size={16} />
            VOICES OF OUR HERITAGE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
            }}
          >
            Every Culture
            <br />

            <span>Has a Story.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            Explore the voices, traditions, flavours
            and histories that make Creole culture
            extraordinary.
          </motion.p>

          <motion.div
            className="stories-hero-stat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <BookOpen size={17} />

            {loading || error
              ? "Discover our stories"
              : `${total} ${
                  total === 1 ? "story" : "stories"
                } to discover`}
          </motion.div>

        </div>
      </section>

      {/* Stories Section */}

      <section
        className="stories-section"
        id="stories-section"
      >
        <div className="container">

          {/* Section Heading */}

          <div className="stories-heading">

            <div>
              <span className="section-label">
                THE COLLECTION
              </span>

              <h2>Discover Our Stories</h2>

              <p>
                A collection of culture, history
                and community experiences.
              </p>
            </div>

            <button
              type="button"
              className={`featured-filter ${
                featuredOnly ? "selected" : ""
              }`}
              onClick={handleFeatured}
              aria-pressed={featuredOnly}
            >
              <Sparkles size={17} />
              Featured Stories
            </button>

          </div>

          {/* Search */}

          <div className="stories-search">
            <Search size={21} />

            <input
              type="search"
              placeholder="Search stories, culture, traditions..."
              aria-label="Search stories"
              value={search}
              onChange={(event) =>
                handleSearch(event.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={() => handleSearch("")}
                aria-label="Clear search"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Categories */}

          <div className="stories-filters">

            <div className="category-filter-list">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() =>
                    handleCategory(item)
                  }
                  className={`category-filter ${
                    category === item ? "active" : ""
                  }`}
                  aria-pressed={category === item}
                >
                  {item === "All"
                    ? "All Stories"
                    : item}
                </button>
              ))}
            </div>

            {hasFilters && (
              <button
                type="button"
                className="clear-filters"
                onClick={clearFilters}
              >
                <X size={15} />
                Clear filters
              </button>
            )}

          </div>

          {/* Result Count */}

          {!loading && !error && (
            <div
              className="stories-result-info"
              aria-live="polite"
            >
              <span>
                Showing {stories.length} of {total}
                {" "}stories
              </span>

              <span>
                <SlidersHorizontal size={15} />
                Featured & latest
              </span>
            </div>
          )}

          {/* Loading State */}

          {loading && (
            <StorySkeleton count={PAGE_SIZE} />
          )}

          {/* Error State */}

          {!loading && error && (
            <ErrorMessage
              title="Unable to load stories"
              message={error}
              onRetry={() =>
                setRetryCount(
                  (previous) => previous + 1
                )
              }
            />
          )}

          {/* Empty State */}

          {!loading &&
            !error &&
            stories.length === 0 && (
              <EmptyState
                title="No stories found"
                message={
                  hasFilters
                    ? "Try another search or category."
                    : "New stories will be available soon."
                }
                actionLabel={
                  hasFilters
                    ? "Clear Filters"
                    : undefined
                }
                onAction={clearFilters}
              />
            )}

          {/* Story Cards */}

          {!loading &&
            !error &&
            stories.length > 0 && (
              <>
                <div className="stories-grid">
                  {stories.map((story, index) => (
                    <StoryCard
                      key={story._id || story.slug}
                      story={story}
                      index={index}
                    />
                  ))}
                </div>

                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}

        </div>
      </section>

      {/* Bottom Banner */}

      <section className="stories-bottom-banner">
        <div className="container">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <BookOpen size={35} strokeWidth={1.5} />

            <h2>
              Keeping Our Stories Alive.
            </h2>

            <p>
              Preserving heritage, celebrating
              diversity and connecting generations.
            </p>
          </motion.div>

        </div>
      </section>

    </div>
  );
}