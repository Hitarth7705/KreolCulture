import { AlertCircle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

import "../styles/ErrorMessage.css";

export default function ErrorMessage({
  title = "Something went wrong",
  message = "Please try again later.",
  onRetry,
}) {
  return (
    <motion.div
      className="error-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      role="alert"
    >
      <div className="error-icon">
        <AlertCircle size={34} />
      </div>

      <h2>{title}</h2>

      <p>{message}</p>

      {onRetry && (
        <button
          type="button"
          className="btn-primary"
          onClick={onRetry}
        >
          <RefreshCw size={17} />
          Try Again
        </button>
      )}
    </motion.div>
  );
}