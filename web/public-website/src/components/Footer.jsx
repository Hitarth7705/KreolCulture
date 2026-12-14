import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Heart,
  Globe,
} from "lucide-react";

import { APP_LINKS } from "../config/appConfig";

import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="kc-footer">

      <div className="kc-footer-container">

        <div className="kc-footer-grid">

          {/* Brand */}

          <div className="kc-footer-brand-section">

            <Link
              to="/"
              className="kc-footer-brand"
            >
              <div className="kc-footer-logo">
                K
              </div>

              <div>
                <h2>KreolCulture</h2>
                <span>
                  HERITAGE. PEOPLE. STORIES.
                </span>
              </div>
            </Link>

            <p>
              A platform dedicated to celebrating,
              preserving and sharing the richness
              of Creole culture and heritage.
            </p>

            <div className="kc-footer-message">
              <Globe size={17} />
              Connecting cultures and generations.
            </div>

          </div>

          {/* Explore */}

          <div className="kc-footer-column">

            <h3>Explore</h3>

            <Link to="/">Home</Link>

            <Link to="/stories">
              Cultural Stories
            </Link>

          </div>

          {/* Community */}

          <div className="kc-footer-column">

            <h3>Community</h3>

            <a href={APP_LINKS.login}>
              Member Login
            </a>

            <a href={APP_LINKS.register}>
              Create Account
            </a>

            <a href={APP_LINKS.dashboard}>
              Member Dashboard
            </a>

          </div>

          {/* Join Community */}

          <div className="kc-footer-column">

            <h3>Be Part of Our Story</h3>

            <p>
              Discover traditions, connect with
              people and celebrate our shared
              cultural heritage.
            </p>

            <a
              href={APP_LINKS.register}
              className="kc-footer-join"
            >
              Join Community
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

        <div className="kc-footer-bottom">

          <p>
            © {new Date().getFullYear()} KreolCulture.
            All rights reserved.
          </p>

          <span>
            Made with
            <Heart size={15} />
            for our culture.
          </span>

        </div>

      </div>

    </footer>
  );
}