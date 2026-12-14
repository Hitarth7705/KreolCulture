import {
  LoaderCircle,
  AlertCircle,
  Inbox,
  RefreshCw,
} from "lucide-react";

export default function AdminState({
  type = "empty",
  message,
  onRetry,
}) {
  const Icon =
    type === "loading"
      ? LoaderCircle
      : type === "error"
        ? AlertCircle
        : Inbox;

  const defaultMessage =
    type === "loading"
      ? "Loading data..."
      : type === "error"
        ? "Unable to load data."
        : "No records found.";

  return (
    <div
      className={`admin-state admin-state-${type}`}
      role={type === "error" ? "alert" : "status"}
    >

      <Icon
        size={38}
        className={
          type === "loading"
            ? "admin-spinner"
            : ""
        }
      />

      <p>{message || defaultMessage}</p>

      {type === "error" && onRetry && (
        <button
          type="button"
          className="admin-primary-button"
          onClick={onRetry}
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      )}

    </div>
  );
}