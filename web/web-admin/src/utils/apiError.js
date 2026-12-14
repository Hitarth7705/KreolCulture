export function getApiError(error) {
  if (error.code === "ECONNABORTED") {
    return "Request timed out. Please try again.";
  }

  if (error.code === "ERR_NETWORK") {
    return "Unable to connect to the backend.";
  }

  const status = error.response?.status;

  switch (status) {
    case 400:
      return "Invalid request.";

    case 401:
      return "Authentication is required.";

    case 403:
      return "You do not have permission.";

    case 404:
      return "The requested resource was not found.";

    case 429:
      return "Too many requests. Try again later.";

    case 500:
      return "An internal server error occurred.";

    default:
      return error.message || "Something went wrong.";
  }
}