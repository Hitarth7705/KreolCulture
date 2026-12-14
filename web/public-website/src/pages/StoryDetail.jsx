import { useEffect, useState } from "react";

import {
  Link,
  useParams,
} from "react-router-dom";

import { motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CalendarDays,
  Clock3,
  BookOpen,
  Tag,
  ChevronRight,
  Sparkles,
  Bookmark,
} from "lucide-react";

import ReadingProgress from "../components/ReadingProgress";
import ShareStory from "../components/ShareStory";
import StoryCard from "../components/StoryCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

import LoginPrompt from "../components/LoginPrompt";

import useLoginPrompt from "../hooks/useLoginPrompt";
import {
  getStoryBySlug,
  getStories,
} from "../services/storyService";

import { getApiError } from "../utils/apiError";

import "../styles/StoryDetail.css";

const categoryIcons = {
  Culture: "🌺",
  Food: "🍲",
  History: "🏛️",
  Music: "🎶",
  Language: "📖",
  Community: "🤝",
};

export default function StoryDetail() {
  const { slug } = useParams();

  const [story, setStory] = useState(null);
  const [relatedStories, setRelatedStories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [retryCount, setRetryCount] = useState(0);
  const [imageError, setImageError] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Login prompt
  const {
    isOpen,
    prompt,
    openLoginPrompt,
    closeLoginPrompt,
  } = useLoginPrompt();

  // Fetch complete story
  useEffect(() => {
    const controller = new AbortController();

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    async function fetchStory() {
      setLoading(true);
      setError("");
      setNotFound(false);
      setStory(null);
      setRelatedStories([]);
      setImageError(false);

      try {
        const response = await getStoryBySlug(
          slug,
          controller.signal
        );

        if (controller.signal.aborted) return;

        if (!response.story) {
          throw new Error("Invalid story response");
        }

        setStory(response.story);

      } catch (err) {
        if (controller.signal.aborted) return;

        if (err.response?.status === 404) {
          setNotFound(true);
        } else {
          setError(getApiError(err));
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStory();

    return () => controller.abort();

  }, [slug, retryCount]);

  // Fetch related stories

  useEffect(() => {
    if (!story?.slug) return;

    const controller = new AbortController();

    async function fetchRelatedStories() {
      try {
        const response = await getStories(
          {
            category: story.category,
            limit: 4,
          },
          controller.signal
        );

        if (controller.signal.aborted) return;

        let related = (response.stories || [])
          .filter((item) => item.slug !== story.slug);

        // Fill remaining slots with other stories

        if (related.length < 3) {
          const fallback = await getStories(
            { limit: 6 },
            controller.signal
          );

          if (controller.signal.aborted) return;

          const additional = (fallback.stories || [])
            .filter(
              (item) =>
                item.slug !== story.slug &&
                !related.some(
                  (existing) =>
                    existing.slug === item.slug
                )
            );

          related = [...related, ...additional];
        }

        setRelatedStories(related.slice(0, 3));

      } catch (err) {
        if (!controller.signal.aborted) {
          console.error(
            "Related stories error:",
            err.message
          );
        }
      }
    }

    fetchRelatedStories();

    return () => controller.abort();

  }, [story]);

  // Update browser tab title

  useEffect(() => {
    if (!story) return;

    const previousTitle = document.title;

    document.title = `${story.title} | KreolCulture`;

    return () => {
      document.title = previousTitle;
    };
  }, [story]);

  // Scroll to top button visibility

  useEffect(() => {
    function handleScroll() {
      setShowScrollTop(window.scrollY > 600);
    }

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    handleScroll();

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // Save story action
  function handleSaveStory() {
    openLoginPrompt({
      title: "Save Your Favourite Stories",
      message:
        "Sign in to save stories and build your personal collection of Creole heritage.",
    });
  }

  // Loading state

  if (loading) {
    return (
      <div className="story-detail-loading">
        <Loader
          message="Loading your story..."
          fullPage
        />
      </div>
    );
  }

  // Story not found

  if (notFound) {
    return (
      <section className="story-not-found">
        <div className="container">
          <BookOpen size={65} strokeWidth={1.2} />

          <span>404 — STORY NOT FOUND</span>

          <h1>This story could not be found.</h1>

          <p>
            The story may have been removed,
            unpublished or the link may be incorrect.
          </p>

          <Link
            to="/stories"
            className="btn-primary"
          >
            <ArrowLeft size={18} />
            Explore Stories
          </Link>
        </div>
      </section>
    );
  }

  // API error state

  if (error || !story) {
    return (
      <section className="story-detail-error">
        <div className="container">

          <ErrorMessage
            title="Unable to load story"
            message={
              error || "Something went wrong."
            }
            onRetry={() =>
              setRetryCount((previous) => previous + 1)
            }
          />

          <Link
            to="/stories"
            className="detail-back-link"
          >
            <ArrowLeft size={17} />
            Back to Stories
          </Link>

        </div>
      </section>
    );
  }

  const publishedDate = story.publishedAt
    ? new Date(story.publishedAt).toLocaleDateString(
        "en-GB",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "";

  const paragraphs = String(story.content || "")
    .split(/\n\s*\n/)
    .filter((paragraph) => paragraph.trim());

  const author =
    story.author || "KreolCulture Editorial";

  return (
    <div className="story-detail-page">
      <LoginPrompt
        isOpen={isOpen}
        onClose={closeLoginPrompt}
        title={prompt.title}
        message={prompt.message}
      />

      <ReadingProgress />

      {/* Breadcrumb Navigation */}

      <div className="detail-breadcrumb-section">
        <div className="container">

          <nav
            className="detail-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link to="/">Home</Link>

            <ChevronRight size={14} />

            <Link to="/stories">Stories</Link>

            <ChevronRight size={14} />

            <span aria-current="page">
              {story.title}
            </span>
          </nav>

        </div>
      </div>

      {/* Article Header */}

      <section className="detail-hero">
        <div className="container">

          <motion.div
            className="detail-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            <div className="detail-category-row">

              <span className="detail-category">
                {story.category}
              </span>

              {story.featured && (
                <span className="detail-featured">
                  <Sparkles size={15} />
                  Featured Story
                </span>
              )}

            </div>

            <h1>{story.title}</h1>

            <p className="detail-excerpt">
              {story.excerpt}
            </p>

            <div className="detail-author-meta">

              <div className="detail-author-avatar">
                {author.charAt(0).toUpperCase()}
              </div>

              <div className="detail-author-info">
                <strong>{author}</strong>
                <span>Story Contributor</span>
              </div>

              <div className="detail-meta-divider" />

              {publishedDate && (
                <span className="detail-meta-item">
                  <CalendarDays size={17} />
                  {publishedDate}
                </span>
              )}

              <span className="detail-meta-item">
                <Clock3 size={17} />
                {story.readTime || 5} min read
              </span>

            </div>

          </motion.div>

        </div>
      </section>

      {/* Cover Image */}

      <section className="detail-cover-section">
        <div className="container">

          <motion.div
            className={`detail-cover category-${
              story.category?.toLowerCase() || "general"
            }`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >

            {story.coverImage && !imageError ? (
              <img
                src={story.coverImage}
                alt={story.title}
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="detail-cover-placeholder">

                <div className="cover-circle circle-one" />
                <div className="cover-circle circle-two" />

                <span className="detail-cover-icon">
                  {categoryIcons[story.category] || "📚"}
                </span>

                <span className="detail-cover-brand">
                  KREOLCULTURE
                </span>

                <span className="detail-cover-subtitle">
                  Voices of Our Heritage
                </span>

              </div>
            )}

          </motion.div>

        </div>
      </section>

      {/* Article Content */}

      <section className="detail-content-section">

        <div className="article-container">

          <div className="detail-story-actions">
            <ShareStory title={story.title} />
            <button
              type="button"
              className="detail-save-button"
              onClick={handleSaveStory}
            >
              <Bookmark size={19} />
              Save Story
            </button>
          </div>

          <div className="article-divider" />

          <motion.article
            className="article-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >

            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "article-first-paragraph"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}

          </motion.article>

          {/* Tags */}

          {story.tags?.length > 0 && (
            <div className="article-tags">

              <div className="article-tags-label">
                <Tag size={17} />
                Topics
              </div>

              <div className="article-tag-list">

                {story.tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="article-tag"
                  >
                    #{tag}
                  </span>
                ))}

              </div>

            </div>
          )}

          <div className="article-divider" />

          {/* Author Information */}

          <motion.div
            className="article-author-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <div className="article-author-large">
              {author.charAt(0).toUpperCase()}
            </div>

            <div>
              <span className="article-written-by">
                WRITTEN BY
              </span>

              <h3>{author}</h3>

              <p>
                Sharing stories and perspectives
                that celebrate Creole heritage.
              </p>
            </div>

          </motion.div>

          <Link
            to="/stories"
            className="detail-back-link"
          >
            <ArrowLeft size={18} />
            Back to All Stories
          </Link>

        </div>

      </section>

      {/* Related Stories */}

      {relatedStories.length > 0 && (
        <section className="related-stories-section">

          <div className="container">

            <div className="related-stories-heading">

              <div>
                <span className="section-label">
                  KEEP EXPLORING
                </span>

                <h2>More Stories for You</h2>

                <p>
                  Continue discovering our culture
                  and heritage.
                </p>
              </div>

              <Link
                to="/stories"
                className="related-view-all"
              >
                View All Stories
                <ArrowRight size={17} />
              </Link>

            </div>

            <div className="related-stories-grid">

              {relatedStories.map((item, index) => (
                <StoryCard
                  key={item._id || item.slug}
                  story={item}
                  index={index}
                />
              ))}

            </div>

          </div>

        </section>
      )}

      {/* Scroll to Top */}

      {showScrollTop && (
        <motion.button
          type="button"
          className="story-scroll-top"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.9 }}
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
          aria-label="Scroll to top"
        >
          <ArrowUp size={22} />
        </motion.button>
      )}

    </div>
  );
}
