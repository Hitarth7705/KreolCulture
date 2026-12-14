import { Link } from "react-router-dom";

import {
  BookOpen,
  CircleCheck,
  Users,
  Clock,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  Globe,
  RefreshCw,
} from "lucide-react";
import {
  getPublicStoryUrl,
} from "../config/appConfig";
import {
  motion,
  useReducedMotion,
} from "framer-motion";

import StatCard from "../components/StatCard";
import AdminState from "../components/AdminState";

import usePublishedStories from "../hooks/usePublishedStories";

import "../styles/Dashboard.css";

export default function Dashboard() {
  const reducedMotion = useReducedMotion();

  const {
    stories,
    total,
    loading,
    error,
    retry,
  } = usePublishedStories({
    limit: 5,
  });


  const statistics = [
    {
      title: "Total Stories",
      value: null,
      icon: BookOpen,
      color: "#dce8d8",
      description: "Requires admin API",
    },
    {
      title: "Published Stories",
      value: loading ? "..." : total,
      icon: CircleCheck,
      color: "#e0eadc",
      description: "Available on public website",
    },
    {
      title: "Registered Users",
      value: null,
      icon: Users,
      color: "#f5e3bd",
      description: "Requires user management API",
    },
    {
      title: "Pending Reviews",
      value: null,
      icon: Clock,
      color: "#efd2c5",
      description: "Requires moderation API",
    },
  ];

  return (
    <div className="admin-dashboard">

      {/* Welcome Banner */}

      <motion.section
        className="admin-welcome"
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 15 }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{ duration: 0.4 }}
      >

        <div className="admin-welcome-content">

          <span className="admin-eyebrow">
            <ShieldCheck size={17} />
            ADMINISTRATION CENTER
          </span>

          <h2>
            Welcome to KreolCulture Admin
          </h2>

          <p>
            Manage cultural content, preserve heritage
            and support our growing community.
          </p>

          <Link
            to="/stories"
            className="admin-gold-button"
          >
            Explore Stories
            <ArrowRight size={18} />
          </Link>

        </div>

        <div
          className="admin-welcome-art"
          aria-hidden="true"
        >
          <div className="admin-art-ring" />

          <Globe
            size={125}
            strokeWidth={0.8}
          />
        </div>

      </motion.section>

      <div className="admin-preview-notice">
        <ShieldCheck size={19} />

        <span>
          Development preview. Administrative
          authentication and write permissions
          are not connected.
        </span>
      </div>

      {/* Statistics */}

      <section className="admin-stat-grid">

        {statistics.map((item, index) => (
          <StatCard
            key={item.title}
            {...item}
            index={index}
          />
        ))}

      </section>

      {/* Recent Stories */}

      <section className="admin-panel">

        <div className="admin-panel-heading">

          <div>
            <h2>Published Story Highlights</h2>

            <p>
              Stories available through the public API.
            </p>
          </div>

          <div className="admin-panel-actions">

            <button
              type="button"
              className="admin-icon-button"
              onClick={retry}
              disabled={loading}
              aria-label="Refresh stories"
            >
              <RefreshCw
                size={18}
                className={
                  loading ? "admin-spinner" : ""
                }
              />
            </button>

            <Link
              to="/stories"
              className="admin-text-link"
            >
              View All
              <ArrowRight size={16} />
            </Link>

          </div>

        </div>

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
            message="No published stories available."
          />

        ) : (

          <div className="admin-recent-list">

            {stories.map((story) => (
              <article
                key={story._id || story.slug}
                className="admin-recent-story"
              >

                <div className="admin-story-thumbnail">

                  {story.coverImage ? (
                    <img
                      src={story.coverImage}
                      alt=""
                      loading="lazy"
                    />
                  ) : (
                    <BookOpen size={24} />
                  )}

                </div>

                <div className="admin-recent-info">
                  <h3>{story.title}</h3>

                  <p>
                    {story.category} · {story.author}
                  </p>
                </div>

                <span className="admin-published-status">
                  Published
                </span>

                <a
                  href={getPublicStoryUrl(story.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="admin-icon-button"
                  aria-label={`View ${story.title}`}
                >
                  <ArrowUpRight size={18} />
                </a>

              </article>
            ))}

          </div>

        )}

      </section>

    </div>
  );
}