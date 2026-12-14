import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Globe2,
  Heart,
  Users,
  Music,
  Utensils,
  Landmark,
  Languages,
  Sparkles,
  ChevronDown,
  Compass,
} from "lucide-react";
import StoryCard from "../components/StoryCard";
import StorySkeleton from "../components/StorySkeleton";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import AnimatedCounter from "../components/AnimatedCounter";
import { getStories } from "../services/storyService";
import { getApiError } from "../utils/apiError";
import { APP_LINKS } from "../config/appConfig";
import "../styles/Home.css";
// ========================================
// CULTURAL CATEGORIES
// ========================================
const categories = [
  {
    name: "Culture",
    icon: Globe2,
    number: "01",
    description:
      "Discover traditions, customs and cultural celebrations.",
    color: "#dce8d8",
  },
  {
    name: "Food",
    icon: Utensils,
    number: "02",
    description:
      "Explore authentic flavours and treasured family recipes.",
    color: "#f5e3bd",
  },
  {
    name: "History",
    icon: Landmark,
    number: "03",
    description:
      "Understand the past that continues to shape our identity.",
    color: "#e8d9c6",
  },
  {
    name: "Music",
    icon: Music,
    number: "04",
    description:
      "Experience the rhythms and sounds of Creole communities.",
    color: "#efd2c5",
  },
  {
    name: "Language",
    icon: Languages,
    number: "05",
    description:
      "Celebrate the languages that connect generations.",
    color: "#dce3ed",
  },
  {
    name: "Community",
    icon: Users,
    number: "06",
    description:
      "Meet the people keeping cultural heritage alive.",
    color: "#e1e8ce",
  },
];
// ========================================
// REUSABLE ANIMATION WRAPPER
// ========================================
function Reveal({
  children,
  className = "",
  delay = 0,
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 30 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        delay: reducedMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
// ========================================
// HOME PAGE
// ========================================
export default function Home() {
  const [featuredStories, setFeaturedStories] =
    useState([]);
  const [totalStories, setTotalStories] =
    useState(null);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");
  const [retryCount, setRetryCount] =
    useState(0);
  const reducedMotion = useReducedMotion();
  // ========================================
  // FETCH FEATURED STORIES
  // ========================================
  useEffect(() => {
    const controller = new AbortController();
    async function loadHomeData() {
      setLoading(true);
      setError("");
      try {
        const [featuredResponse, allResponse] =
          await Promise.all([
            getStories(
              {
                featured: "true",
                limit: 3,
              },
              controller.signal
            ),
            getStories(
              {
                limit: 1,
              },
              controller.signal
            ),
          ]);
        if (controller.signal.aborted) return;
        if (!Array.isArray(featuredResponse.stories)) {
          throw new Error("Invalid stories response");
        }
        setFeaturedStories(
          featuredResponse.stories
        );
        setTotalStories(
          allResponse.total ?? null
        );
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(getApiError(err));
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }
    loadHomeData();
    return () => controller.abort();
  }, [retryCount]);
  // ========================================
  // BROWSER TITLE
  // ========================================
  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      "KreolCulture — Heritage. People. Stories.";
    return () => {
      document.title = previousTitle;
    };
  }, []);
  return (
    <div className="kc-home">
      {/* ========================================
          HERO SECTION
      ======================================== */}
      <section className="kc-hero">
        <div className="kc-hero-pattern" />
        <div className="kc-hero-orbit kc-orbit-one" />
        <div className="kc-hero-orbit kc-orbit-two" />
        <div className="container kc-hero-grid">
          <motion.div
            className="kc-hero-content"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, x: -35 }
            }
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{ duration: 0.8 }}
          >
            <div className="kc-hero-eyebrow">
              <span className="kc-live-dot" />
              CELEBRATING OUR ROOTS
            </div>
            <h1>
              Our Culture.
              <br />
              Our People.
              <br />
              <span>Our Stories.</span>
            </h1>
            <p className="kc-hero-description">
              A digital home for Creole heritage.
              Discover the traditions, voices,
              flavours and stories that connect
              communities across generations.
            </p>
            <div className="kc-hero-actions">
              <Link
                to="/stories"
                className="kc-btn-gold"
              >
                Explore Stories
                <ArrowUpRight size={19} />
              </Link>
              <a
                href="#our-culture"
                className="kc-btn-light-outline"
              >
                Discover Our Culture
                <ChevronDown size={18} />
              </a>
              <a href={APP_LINKS.register} className="kc-btn-light-outline">
                Join Community
                <Users size={18} />
              </a>
            </div>
            <div className="kc-hero-caption">
              <Heart size={17} />
              Preserving heritage.
              Connecting generations.
            </div>
          </motion.div>
          {/* Hero Artwork */}
          <motion.div
            className="kc-hero-art"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.9 }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{ duration: 0.9 }}
          >
            <div className="kc-art-ring kc-ring-outer" />
            <div className="kc-art-ring kc-ring-inner" />
            <div className="kc-art-center">
              <span className="kc-art-small">
                EST. FOR CULTURE
              </span>
              <span className="kc-art-letter">
                K
              </span>
              <span className="kc-art-brand">
                KREOLCULTURE
              </span>
              <span className="kc-art-subtitle">
                Voices of Our Heritage
              </span>
            </div>
            <div className="kc-floating-card kc-float-one">
              <Globe2 size={28} />
              <span>Culture</span>
            </div>
            <div className="kc-floating-card kc-float-two">
              <Music size={28} />
              <span>Music</span>
            </div>
            <div className="kc-floating-card kc-float-three">
              <Utensils size={28} />
              <span>Food</span>
            </div>
            <div className="kc-floating-card kc-float-four">
              <BookOpen size={28} />
              <span>Stories</span>
            </div>
          </motion.div>
        </div>
        <a
          href="#kc-statistics"
          className="kc-scroll-indicator"
          aria-label="Scroll to discover"
        >
          <span>SCROLL TO DISCOVER</span>
          <ChevronDown size={20} />
        </a>
      </section>
      {/* ========================================
          STATISTICS
      ======================================== */}
      <section
        id="kc-statistics"
        className="kc-statistics"
      >
        <div className="container kc-stat-grid">
          <Reveal className="kc-stat-item">
            <BookOpen size={25} />
            <strong>
              {totalStories === null ? (
                "—"
              ) : (
                <AnimatedCounter
                  value={totalStories}
                />
              )}
            </strong>
            <span>Published Stories</span>
          </Reveal>
          <Reveal
            className="kc-stat-item"
            delay={0.1}
          >
            <Compass size={25} />
            <strong>
              <AnimatedCounter
                value={categories.length}
              />
            </strong>
            <span>Cultural Categories</span>
          </Reveal>
          <Reveal
            className="kc-stat-item"
            delay={0.2}
          >
            <Globe2 size={25} />
            <strong>Open</strong>
            <span>Public Story Access</span>
          </Reveal>
          <Reveal
            className="kc-stat-item"
            delay={0.3}
          >
            <Heart size={25} />
            <strong>
              <AnimatedCounter value={1} />
            </strong>
            <span>Shared Cultural Platform</span>
          </Reveal>
        </div>
      </section>
      {/* ========================================
          FEATURED STORIES
      ======================================== */}
      <section className="kc-featured-section">
        <div className="container">
          <Reveal className="kc-section-heading">
            <div>
              <span className="kc-section-label">
                <Sparkles size={15} />
                EDITOR'S SELECTION
              </span>
              <h2>
                Stories Worth
                <span> Discovering.</span>
              </h2>
              <p>
                Explore selected stories celebrating
                Creole culture, heritage and everyday life.
              </p>
            </div>
            <Link
              to="/stories"
              className="kc-text-link"
            >
              View All Stories
              <ArrowRight size={19} />
            </Link>
          </Reveal>
          {loading ? (
            <StorySkeleton count={3} />
          ) : error ? (
            <ErrorMessage
              title="Unable to load featured stories"
              message={error}
              onRetry={() =>
                setRetryCount((count) => count + 1)
              }
            />
          ) : featuredStories.length === 0 ? (
            <EmptyState
              title="No featured stories yet"
              message="Explore our complete story collection."
            />
          ) : (
            <div className="kc-featured-grid">
              {featuredStories.map((story, index) => (
                <StoryCard
                  key={story._id || story.slug}
                  story={story}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </section>
      {/* ========================================
          ABOUT CULTURE
      ======================================== */}
      <section
        id="our-culture"
        className="kc-about-section"
      >
        <div className="container kc-about-grid">
          <Reveal className="kc-about-art">
            <div className="kc-about-decoration" />
            <div className="kc-about-symbol">
              <Globe2
                size={95}
                strokeWidth={0.8}
              />
              <span>
                ROOTED IN HERITAGE
              </span>
            </div>
            <div className="kc-about-quote">
              <span>“</span>
              <p>
                Every story carries a piece
                of our heritage.
              </p>
            </div>
            <div className="kc-about-art-label">
              KREOLCULTURE
            </div>
          </Reveal>
          <Reveal
            className="kc-about-content"
            delay={0.15}
          >
            <span className="kc-section-label">
              <Globe2 size={15} />
              WHO WE ARE
            </span>
            <h2>
              Rooted in Heritage.
              <br />
              <span>Connected by Stories.</span>
            </h2>
            <p>
              Creole cultures reflect diverse histories,
              languages, traditions and communities.
              Their heritage continues to evolve through
              food, music, art and storytelling.
            </p>
            <p>
              KreolCulture creates a space to explore
              these cultural experiences, discover
              different perspectives and celebrate
              the people who keep traditions alive.
            </p>
            <div className="kc-about-values">
              <div>
                <Heart size={20} />
                Preserve Heritage
              </div>
              <div>
                <Users size={20} />
                Connect Communities
              </div>
              <div>
                <BookOpen size={20} />
                Share Knowledge
              </div>
            </div>
            <Link
              to="/stories"
              className="kc-btn-green"
            >
              Discover Our Stories
              <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
      {/* ========================================
          EXPLORE CATEGORIES
      ======================================== */}
      <section className="kc-categories-section">
        <div className="container">
          <Reveal className="kc-centered-heading">
            <span className="kc-section-label">
              <Compass size={15} />
              FIND YOUR INSPIRATION
            </span>
            <h2>
              Explore Our
              <span> Culture.</span>
            </h2>
            <p>
              Discover the many expressions of
              Creole heritage.
            </p>
          </Reveal>
          <div className="kc-category-grid">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Reveal
                  key={category.name}
                  delay={index * 0.07}
                  className="kc-category-wrapper"
                >
                  <Link
                    to={`/stories?category=${encodeURIComponent(
                      category.name
                    )}`}
                    className="kc-category-card"
                    style={{
                      "--category-color":
                        category.color,
                    }}
                  >
                    <span className="kc-category-number">
                      {category.number}
                    </span>
                    <div className="kc-category-icon">
                      <Icon
                        size={32}
                        strokeWidth={1.6}
                      />
                    </div>
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                    <div className="kc-category-bottom">
                      <span>Explore Category</span>
                      <ArrowUpRight size={20} />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      {/* ========================================
          COMMUNITY SECTION
      ======================================== */}
      <section className="kc-community-section">
        <div className="container">
          <Reveal className="kc-community-banner">
            <div className="kc-community-circle" />
            <div className="kc-community-content">
              <span className="kc-community-label">
                <Heart size={16} />
                CULTURE BRINGS US TOGETHER
              </span>
              <h2>
                Every Voice Matters.
                <br />
                Every Story Belongs.
              </h2>
              <p>
                Celebrate the diversity of Creole
                communities and discover stories
                that bring people closer together.
              </p>
              <div className="kc-community-actions">
                <a href={APP_LINKS.register} className="kc-btn-gold">
                  Join Our Community
                  <ArrowUpRight size={19} />
                </a>
                <Link to="/stories?category=Community" className="kc-btn-light-outline">
                  Explore Community Stories
                  <BookOpen size={18} />
                </Link>
                <a href={APP_LINKS.login} className="kc-btn-light-outline">
                  Sign In
                  <ArrowRight size={18} />
                </a>
              </div>
            </div>
            <div className="kc-community-art">
              <Users
                size={150}
                strokeWidth={0.8}
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
