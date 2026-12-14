import {
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Globe,
  Music,
  BookOpen,
  Heart,
  ArrowLeft,
} from "lucide-react";

import "../styles/Auth.css";
import { APP_LINKS } from "../config/appConfig";
export default function AuthLayout() {
  const location = useLocation();

  const reducedMotion = useReducedMotion();


  return (
    <div className="auth-layout">

      <aside className="auth-brand-panel">

        <div className="auth-background-pattern" />

        <div className="auth-brand">

          <div className="auth-brand-logo">
            K
          </div>

          <div>
            <h2>KreolCulture</h2>
            <span>HERITAGE. PEOPLE. STORIES.</span>
          </div>

        </div>

        <div className="auth-brand-content">

          <div className="auth-art">

            <div className="auth-art-ring ring-one" />
            <div className="auth-art-ring ring-two" />

            <div className="auth-art-center">
              K
            </div>

            <div className="auth-float auth-float-one">
              <Globe size={25} />
            </div>

            <div className="auth-float auth-float-two">
              <Music size={25} />
            </div>

            <div className="auth-float auth-float-three">
              <BookOpen size={25} />
            </div>

            <div className="auth-float auth-float-four">
              <Heart size={25} />
            </div>

          </div>

          <h1>
            Our Heritage.
            <br />
            <span>Your Story.</span>
          </h1>

          <p>
            Become part of a community celebrating
            Creole culture, traditions and stories
            across generations.
          </p>

        </div>

        <div className="auth-brand-footer">
          Preserving heritage. Connecting generations.
        </div>

      </aside>

      <main className="auth-form-panel">

        <a
  href={APP_LINKS.home}
  className="auth-back-link"
>
  <ArrowLeft size={17} />
  Back to Website
</a>

        <motion.div
          key={location.pathname}
          className="auth-form-container"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
          }}
        >
          <Outlet />
        </motion.div>

        <div className="auth-form-footer">
          © {new Date().getFullYear()} KreolCulture.
          All rights reserved.
        </div>

      </main>

    </div>
  );
}