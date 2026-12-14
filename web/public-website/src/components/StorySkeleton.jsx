import "../styles/StorySkeleton.css";

export default function StorySkeleton({ count = 6 }) {
  return (
    <div
      className="skeleton-grid"
      role="status"
      aria-label="Loading stories"
    >
      {Array.from({ length: count }, (_, index) => (
        <div
          className="skeleton-card"
          key={index}
          aria-hidden="true"
        >
          <div className="skeleton skeleton-image" />

          <div className="skeleton-content">
            <div className="skeleton skeleton-category" />

            <div className="skeleton skeleton-title" />

            <div className="skeleton skeleton-line" />

            <div className="skeleton skeleton-line short" />

            <div className="skeleton skeleton-button" />
          </div>
        </div>
      ))}
    </div>
  );
}