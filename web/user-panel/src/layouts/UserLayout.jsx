import { useState } from "react";

import {
  Outlet,
  useLocation,
} from "react-router-dom";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import "../styles/UserLayout.css";

export default function UserLayout() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const location = useLocation();

  const reducedMotion = useReducedMotion();

  return (
    <div className="user-layout">

      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="user-main">

        <Header
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="user-content">

          <AnimatePresence mode="wait">

            <motion.div
              key={location.pathname}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 12 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -8 }
              }
              transition={{
                duration: reducedMotion ? 0 : 0.22,
              }}
            >
              <Outlet />
            </motion.div>

          </AnimatePresence>

        </main>

      </div>

    </div>
  );
}