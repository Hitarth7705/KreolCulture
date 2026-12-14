import { Link } from "react-router-dom";

import {
  Construction,
  ArrowLeft,
} from "lucide-react";

import "../styles/Dashboard.css";

export default function ComingSoon({
  title = "Coming Soon",
}) {
  return (
    <div className="user-coming-soon">

      <Construction
        size={65}
        strokeWidth={1.3}
      />

      <h2>{title}</h2>

      <p>
        This module is currently under development.
        Its functionality will be integrated in
        the upcoming development steps.
      </p>

      <Link
        to="/dashboard"
        className="dashboard-primary-button"
      >
        <ArrowLeft size={17} />

        Back to Dashboard
      </Link>

    </div>
  );
}