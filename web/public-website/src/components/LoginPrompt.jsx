import { useEffect, useRef } from "react";

import {
  X,
  LockKeyhole,
  LogIn,
  UserPlus,
  ArrowRight,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import { APP_LINKS } from "../config/appConfig";

import "../styles/LoginPrompt.css";

export default function LoginPrompt({
  isOpen,
  onClose,
  title = "Join Our Community",
  message = "Sign in to access this feature and become part of the KreolCulture community.",
}) {
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "Tab") {
        const elements =
          dialogRef.current?.querySelectorAll(
            'a[href], button:not([disabled])'
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="kc-login-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className="kc-login-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="kc-login-title"
            aria-describedby="kc-login-description"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.92, y: 20 }
            }
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: reducedMotion ? 1 : 0.95,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              className="kc-login-close"
              onClick={onClose}
              aria-label="Close login prompt"
            >
              <X size={21} />
            </button>

            <div className="kc-login-icon">
              <LockKeyhole
                size={36}
                strokeWidth={1.5}
              />
            </div>

            <span className="kc-login-label">
              MEMBERS ONLY
            </span>

            <h2 id="kc-login-title">{title}</h2>

            <p id="kc-login-description">
              {message}
            </p>

            <div className="kc-login-actions">
              <a
                href={APP_LINKS.login}
                className="kc-login-primary"
              >
                <LogIn size={18} />
                Sign In
                <ArrowRight size={17} />
              </a>

              <a
                href={APP_LINKS.register}
                className="kc-login-secondary"
              >
                <UserPlus size={18} />
                Create Account
              </a>
            </div>

            <button
              type="button"
              className="kc-login-continue"
              onClick={onClose}
            >
              Continue as Guest
            </button>

            <div className="kc-login-footer">
              Heritage. People. Stories.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}