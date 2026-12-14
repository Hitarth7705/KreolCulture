import "../styles/Loader.css";

export default function Loader({
  message = "Loading...",
  fullPage = false,
}) {
  return (
    <div
      className={`loader-container ${
        fullPage ? "loader-full-page" : ""
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="loader-animation" aria-hidden="true">
        <div className="loader-ring ring-one" />
        <div className="loader-ring ring-two" />
        <div className="loader-ring ring-three" />

        <span className="loader-letter">K</span>
      </div>

      <p>{message}</p>
    </div>
  );
}