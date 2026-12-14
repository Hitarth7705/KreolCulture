import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  CalendarDays,
  BookOpen,
  Sparkles,
} from "lucide-react";

import "../styles/StoryCard.css";

const categoryIcons = {
  Culture: "🌺",
  Food: "🍲",
  History: "🏛️",
  Music: "🎶",
  Language: "📖",
  Community: "🤝",
};

export default function StoryCard({ story, index = 0 }) {
  const publishedDate = story.publishedAt
    ? new Date(story.publishedAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <motion.article
      className="story-card"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.08, 0.4),
      }}
      layout
    >
      <Link
        to={`/stories/${encodeURIComponent(story.slug)}`}
        className="story-image-link"
        aria-label={`Read ${story.title}`}
      >
        <div
          className={`story-image-wrapper category-${
            story.category?.toLowerCase() || "general"
          }`}
        >
          {story.coverImage ? (
            <img
              src={story.coverImage}
              alt={story.title}
              className="story-image"
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <div className="story-image-placeholder">
              <span>
                {categoryIcons[story.category] || "📚"}
              </span>

              <small>KREOLCULTURE</small>
            </div>
          )}

          <span className="story-category">
            {story.category || "Story"}
          </span>

          {story.featured && (
            <span className="story-featured">
              <Sparkles size={13} />
              Featured
            </span>
          )}

          <div className="story-image-overlay">
            <ArrowUpRight size={24} />
          </div>
        </div>
      </Link>

      <div className="story-card-content">
        <div className="story-meta">
          {publishedDate && (
            <span>
              <CalendarDays size={14} />
              {publishedDate}
            </span>
          )}

          <span>
            <Clock3 size={14} />
            {story.readTime || 5} min read
          </span>
        </div>

        <Link
          to={`/stories/${encodeURIComponent(story.slug)}`}
        >
          <h2 className="story-card-title">
            {story.title}
          </h2>
        </Link>

        <p className="story-excerpt">
          {story.excerpt}
        </p>

        <div className="story-card-footer">
          <div className="story-author">
            <div className="story-author-avatar">
              <BookOpen size={16} />
            </div>

            <span>
              {story.author || "KreolCulture Editorial"}
            </span>
          </div>

          <Link
            to={`/stories/${encodeURIComponent(story.slug)}`}
            className="story-read-link"
          >
            Read
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}