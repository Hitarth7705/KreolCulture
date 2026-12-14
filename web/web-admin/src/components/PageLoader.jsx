import "../styles/PageLoader.css";

export default function PageLoader({
  message = "Loading your experience...",
}) {
  return (
    <div
      className="kc-page-loader"
      role="status"
      aria-live="polite"
    >
      <div className="kc-loader-animation">
        <div className="kc-loader-ring kc-ring-one" />

        <div className="kc-loader-ring kc-ring-two" />

        <div className="kc-loader-logo">
          K
        </div>
      </div>

      <h2>KreolCulture</h2>

      <p>{message}</p>

      <div className="kc-loader-dots">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}