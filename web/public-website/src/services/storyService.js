import api from "./api";

// Get all public stories
export async function getStories(params = {}, signal) {
  const response = await api.get("/stories", {
    params,
    signal,
  });

  return response.data;
}

// Get a single story by slug
export async function getStoryBySlug(slug, signal) {
  if (!slug) {
    throw new Error("Story slug is required.");
  }

  const response = await api.get(
    `/stories/${encodeURIComponent(slug)}`,
    { signal }
  );

  return response.data;
}