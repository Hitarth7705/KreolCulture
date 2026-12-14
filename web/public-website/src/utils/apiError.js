export function getApiError(error) {
  if (error.code === "ECONNABORTED") {
    return "The request timed out. Please try again.";
  }

  if (!error.response) {
    return "Unable to connect to the server. Please check your connection.";
  }

  const status = error.response.status;

  switch (status) {
    case 400:
      return "Invalid request. Please try again.";

    case 401:
      return "Authentication is required.";

    case 403:
      return "You do not have permission to access this resource.";

    case 404:
      return "The requested resource could not be found.";

    case 429:
      return "Too many requests. Please try again later.";

    case 500:
    case 502:
    case 503:
      return "The server is temporarily unavailable.";

    default:
      return "Something went wrong. Please try again.";
  }
}