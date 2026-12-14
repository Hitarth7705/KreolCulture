import { Link } from "react-router-dom";

import {
  ShieldAlert,
  ArrowLeft,
} from "lucide-react";

import { motion } from "framer-motion";

import "../styles/LoginRequired.css";

export default function AccessDenied({
  title = "Access Denied",
  message = "You do not have permission to access this feature.",
}) {
  return (
    <motion.section
      className="login-required"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="login-required-icon access-denied-icon">
        <ShieldAlert size={38} strokeWidth={1.5} />
      </div>

      <span className="login-required-label">
        RESTRICTED ACCESS
      </span>

      <h2>{title}</h2>

      <p>{message}</p>

      <Link
        to="/dashboard"
        className="login-required-primary"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>
    </motion.section>
  );
}