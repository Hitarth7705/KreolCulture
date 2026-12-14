import { Link } from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  BookOpen,
  Bookmark,
  CircleCheck,
  SquarePen,
  UserRound,
  Compass,
  ArrowUpRight,
  ArrowRight,
  Clock,
  Sparkles,
  Globe,
} from "lucide-react";

import "../styles/Dashboard.css";

const statistics = [
  {
    label: "My Stories",
    value: "—",
    icon: BookOpen,
    color: "#dce8d8",
    description: "Your contributions",
  },
  {
    label: "Saved Stories",
    value: "—",
    icon: Bookmark,
    color: "#f5e3bd",
    description: "Your reading collection",
  },
  {
    label: "Published Stories",
    value: "—",
    icon: CircleCheck,
    color: "#efd2c5",
    description: "Published contributions",
  },
];

const actions = [
  {
    title: "Write a Story",
    description: "Share your cultural experiences.",
    icon: SquarePen,
    path: "/write-story",
    color: "#dce8d8",
  },
  {
    title: "Explore Culture",
    description: "Discover stories and traditions.",
    icon: Compass,
    external: true,
    color: "#f5e3bd",
  },
  {
    title: "Edit Profile",
    description: "Manage your personal information.",
    icon: UserRound,
    path: "/profile",
    color: "#dce3ed",
  },
  {
    title: "Saved Stories",
    description: "Revisit your favourite stories.",
    icon: Bookmark,
    path: "/saved-stories",
    color: "#efd2c5",
  },
];

export default function Dashboard() {
  const reducedMotion = useReducedMotion();

  const publicWebsite =
    import.meta.env.VITE_PUBLIC_WEBSITE_URL ||
    "http://localhost:5173";

  function renderActionContent(action) {
    const Icon = action.icon;

    return (
      <>
        <div
          className="dashboard-action-icon"
          style={{ background: action.color }}
        >
          <Icon size={25} />
        </div>

        <h3>{action.title}</h3>

        <p>{action.description}</p>

        <span className="dashboard-action-link">
          Explore
          <ArrowRight size={16} />
        </span>
      </>
    );
  }

  return (
    <div className="user-dashboard">

      {/* Welcome Banner */}

      <motion.section
        className="dashboard-welcome"
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 15 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >

        <div className="dashboard-welcome-content">

          <span className="dashboard-eyebrow">
            <Sparkles size={15} />

            YOUR CULTURAL JOURNEY
          </span>

          <h2>
            Welcome to KreolCulture!
          </h2>

          <p>
            Discover, preserve and share the
            stories that connect our communities.
          </p>

          <a
            href={`${publicWebsite}/stories`}
            className="dashboard-primary-button"
          >
            Explore Stories

            <ArrowUpRight size={18} />
          </a>

        </div>

        <div
          className="dashboard-welcome-art"
          aria-hidden="true"
        >
          <div className="dashboard-art-ring" />

          <Globe
            size={140}
            strokeWidth={0.8}
          />
        </div>

      </motion.section>

      {/* Development Status */}

      <div className="dashboard-preview-notice">
        Development preview — account features and
        personal statistics will be available after
        shared authentication integration.
      </div>

      {/* Statistics */}

      <section className="dashboard-stat-grid">

        {statistics.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              className="dashboard-stat-card"
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: reducedMotion ? 0 : index * 0.1,
              }}
            >

              <div
                className="dashboard-stat-icon"
                style={{ background: item.color }}
              >
                <Icon size={24} />
              </div>

              <span>{item.label}</span>

              <strong>{item.value}</strong>

              <p>{item.description}</p>

            </motion.div>
          );
        })}

      </section>

      {/* Quick Actions */}

      <section className="dashboard-section">

        <div className="dashboard-section-heading">
          <h2>Quick Actions</h2>

          <p>
            Continue exploring your cultural journey.
          </p>
        </div>

        <div className="dashboard-action-grid">

          {actions.map((action) =>
            action.external ? (
              <a
                key={action.title}
                href={`${publicWebsite}/stories`}
                className="dashboard-action-card"
              >
                {renderActionContent(action)}
              </a>
            ) : (
              <Link
                key={action.title}
                to={action.path}
                className="dashboard-action-card"
              >
                {renderActionContent(action)}
              </Link>
            )
          )}

        </div>

      </section>

      {/* Recent Activity */}

      <section className="dashboard-activity">

        <div className="dashboard-section-heading">
          <h2>Recent Activity</h2>

          <p>
            Your latest interactions with KreolCulture.
          </p>
        </div>

        <div className="dashboard-activity-empty">

          <div className="dashboard-empty-icon">
            <Clock size={30} />
          </div>

          <h3>Activity unavailable</h3>

          <p>
            Connect your account to view your
            personal activity.
          </p>

        </div>

      </section>

    </div>
  );
}