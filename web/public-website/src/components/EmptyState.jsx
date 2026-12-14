import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";

import "../styles/EmptyState.css";

export default function EmptyState({
  title = "No stories found",
  message = "There are no stories available at the moment.",
  actionLabel,
  onAction,
}) {
  return (
    <motion.div
      className="empty-state"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="empty-state-icon">
        <BookOpen size={38} strokeWidth={1.5} />
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      {actionLabel && onAction && (
        <button
          type="button"
          className="btn-outline"
          onClick={onAction}
        >
          {actionLabel}
        </button>
      )}
    </motion.div>
  );
}