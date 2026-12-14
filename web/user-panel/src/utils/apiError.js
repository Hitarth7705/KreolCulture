export function getApiError(error) {
  if (error.code === "ECONNABORTED") {
    return "Request timed out. Please try again.";
  }

  if (error.code === "ERR_NETWORK") {
    return "Unable to connect to the server.";
  }

  const status = error.response?.status;

  const message = error.response?.data?.message;

  switch (status) {
    case 400:
      return message || "Please check your information.";

    case 401:
      return "Invalid credentials or expired session.";

    case 403:
      return "You do not have permission.";

    case 404:
      return "The requested service is unavailable.";

    case 409:
      return message || "This account already exists.";

    case 429:
      return "Too many requests. Please try again later.";

    case 500:
      return "Server error. Please try again later.";

    default:
      return error.message || "Something went wrong.";
  }
}