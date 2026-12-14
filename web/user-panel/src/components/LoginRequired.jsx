import { Link } from "react-router-dom";

import {
  LockKeyhole,
  LogIn,
  UserPlus,
  ArrowLeft,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import { APP_LINKS } from "../config/appConfig";

import "../styles/LoginRequired.css";

export default function LoginRequired({
  title = "Login Required",
  message = "Please sign in to your account to access this feature.",
  from = null,
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.section
      className="login-required"
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: 15 }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.3,
      }}
    >

      <div className="login-required-icon">
        <LockKeyhole
          size={36}
          strokeWidth={1.5}
        />
      </div>

      <span className="login-required-label">
        MEMBERS ONLY
      </span>

      <h2>{title}</h2>

      <p>{message}</p>

      <div className="login-required-actions">

        <Link
          to="/login"
          state={{ from }}
          className="login-required-primary"
        >
          <LogIn size={18} />
          Sign In
        </Link>

        <Link
          to="/register"
          className="login-required-secondary"
        >
          <UserPlus size={18} />
          Create Account
        </Link>

      </div>

      <a
        href={APP_LINKS.stories}
        className="login-required-back"
      >
        <ArrowLeft size={16} />
        Continue Exploring Stories
      </a>

    </motion.section>
  );
}