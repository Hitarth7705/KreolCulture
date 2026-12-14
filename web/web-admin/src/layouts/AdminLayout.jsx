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

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../styles/AdminLayout.css";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const location = useLocation();
  const reducedMotion = useReducedMotion();

  return (
    <div className="admin-layout">

      {sidebarOpen && (
        <button
          type="button"
          className="admin-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="admin-main">

        <AdminHeader
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="admin-content">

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
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : -8,
              }}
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