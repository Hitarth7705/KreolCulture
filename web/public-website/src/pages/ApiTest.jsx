import { useState } from "react";
import { CheckCircle2, Server } from "lucide-react";

import { checkHealth } from "../services/healthService";
import { getApiError } from "../utils/apiError";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function ApiTest() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function testConnection() {
    setStatus("loading");
    setError("");

    try {
      await checkHealth();

      setStatus("success");
    } catch (err) {
      setError(getApiError(err));
      setStatus("error");
    }
  }

  return (
    <section className="section">
      <div className="container">

        <span className="section-label">
          Development Tools
        </span>

        <h1 className="section-title">
          API Connection Test
        </h1>

        <p className="section-description">
          Verify connectivity with the KreolCulture backend.
        </p>

        {status !== "loading" && (
          <button
            className="btn-primary"
            onClick={testConnection}
            style={{ marginTop: "25px" }}
          >
            <Server size={18} />
            Test Backend Connection
          </button>
        )}

        {status === "loading" && (
          <Loader message="Connecting to backend..." />
        )}

        {status === "error" && (
          <ErrorMessage
            title="Connection Failed"
            message={error}
            onRetry={testConnection}
          />
        )}

        {status === "success" && (
          <div
            role="status"
            style={{
              marginTop: "30px",
              padding: "30px",
              borderRadius: "12px",
              background: "#e8f5e9",
              color: "#174d3b",
            }}
          >
            <CheckCircle2 size={35} />

            <h2 style={{ marginTop: "15px" }}>
              Connection Successful
            </h2>

            <p>
              The health endpoint responded successfully.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}