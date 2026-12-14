import { useEffect, useState } from "react";

import {
  getPublishedStories,
} from "../services/storyService";

import {
  getApiError,
} from "../utils/apiError";

export default function usePublishedStories({
  page = 1,
  limit = 10,
  search = "",
  category = "",
} = {}) {
  const [stories, setStories] = useState([]);
  const [total, setTotal] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchStories() {
      try {
        setLoading(true);
        setError("");

        const response = await getPublishedStories(
          {
            page,
            limit,
            search: search || undefined,
            category: category || undefined,
          },
          controller.signal
        );

        if (controller.signal.aborted) return;

        if (!Array.isArray(response.stories)) {
          throw new Error("Invalid story response.");
        }

        setStories(response.stories);
        setTotal(response.total ?? null);
        setTotalPages(
          Math.max(1, response.totalPages || 1)
        );

      } catch (error) {
        if (controller.signal.aborted) return;

        setError(getApiError(error));
        setStories([]);
        setTotal(null);
        setTotalPages(1);

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchStories();

    return () => controller.abort();

  }, [
    page,
    limit,
    search,
    category,
    retryCount,
  ]);

  function retry() {
    setRetryCount((previous) => previous + 1);
  }

  return {
    stories,
    total,
    totalPages,
    loading,
    error,
    retry,
  };
}