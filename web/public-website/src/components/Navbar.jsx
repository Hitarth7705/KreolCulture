import { useState } from "react";

import {
  Link,
  NavLink,
} from "react-router-dom";

import {
  Menu,
  X,
  LogIn,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import { APP_LINKS } from "../config/appConfig";

import "../styles/Navbar.css";

const navigation = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Stories",
    path: "/stories",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const reducedMotion = useReducedMotion();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="kc-navbar">

      <div className="kc-navbar-container">

        {/* Brand */}

        <Link
          to="/"
          className="kc-navbar-brand"
          onClick={closeMenu}
        >
          <div className="kc-navbar-logo">
            K
          </div>

          <div className="kc-navbar-brand-text">
            <strong>KreolCulture</strong>

            <span>
              HERITAGE. PEOPLE. STORIES.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}

        <nav
          className="kc-desktop-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `kc-nav-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Authentication */}

        <div className="kc-navbar-actions">

          <a
            href={APP_LINKS.login}
            className="kc-login-button"
          >
            <LogIn size={17} />
            Login
          </a>

          <a
            href={APP_LINKS.register}
            className="kc-register-button"
          >
            Join Community
            <ArrowUpRight size={17} />
          </a>

        </div>

        {/* Mobile Toggle */}

        <button
          type="button"
          className="kc-menu-toggle"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="kc-mobile-menu"
        >
          {menuOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>

      </div>

      {/* Mobile Navigation */}

      <AnimatePresence>

        {menuOpen && (

          <motion.nav
            id="kc-mobile-menu"
            className="kc-mobile-navigation"
            aria-label="Mobile navigation"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, height: 0 }
            }
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
          >

            <div className="kc-mobile-content">

              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `kc-mobile-link ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="kc-mobile-actions">

                <a
                  href={APP_LINKS.login}
                  className="kc-login-button"
                >
                  <LogIn size={18} />
                  Login
                </a>

                <a
                  href={APP_LINKS.register}
                  className="kc-register-button"
                >
                  Join Community
                  <ArrowUpRight size={18} />
                </a>

              </div>

            </div>

          </motion.nav>

        )}

      </AnimatePresence>

    </header>
  );
}