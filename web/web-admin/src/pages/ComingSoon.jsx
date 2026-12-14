import { Link } from "react-router-dom";

import {
  Construction,
  ArrowLeft,
} from "lucide-react";

export default function ComingSoon({
  title = "Coming Soon",
}) {
  return (
    <div className="admin-coming-soon">

      <Construction
        size={65}
        strokeWidth={1.3}
      />

      <h2>{title}</h2>

      <p>
        This administration module will be integrated
        after receiving the official feature
        requirements and authorized API endpoints.
      </p>

      <Link
        to="/dashboard"
        className="admin-primary-button"
      >
        <ArrowLeft size={17} />
        Back to Dashboard
      </Link>

    </div>
  );
}