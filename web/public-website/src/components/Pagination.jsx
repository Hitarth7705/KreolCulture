import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import "../styles/Pagination.css";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  ).filter(
    (page) =>
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= 2
  );

  return (
    <nav
      className="pagination"
      aria-label="Story pagination"
    >
      <button
        type="button"
        className="pagination-button"
        disabled={currentPage === 1}
        onClick={() =>
          onPageChange(currentPage - 1)
        }
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {pages.map((page, index) => (
        <span
          className="pagination-item"
          key={page}
        >
          {index > 0 &&
            page - pages[index - 1] > 1 && (
              <span className="pagination-dots">
                ...
              </span>
            )}

          <button
            type="button"
            className={`pagination-button ${
              currentPage === page ? "active" : ""
            }`}
            onClick={() => onPageChange(page)}
            aria-current={
              currentPage === page
                ? "page"
                : undefined
            }
          >
            {page}
          </button>
        </span>
      ))}

      <button
        type="button"
        className="pagination-button"
        disabled={currentPage === totalPages}
        onClick={() =>
          onPageChange(currentPage + 1)
        }
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
}