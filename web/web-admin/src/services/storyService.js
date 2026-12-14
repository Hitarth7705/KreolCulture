import api from "./api";

export async function getPublishedStories(
  params = {},
  signal
) {
  const response = await api.get("/stories", {
    params,
    signal,
  });

  return response.data;
}

export async function getStoryBySlug(
  slug,
  signal
) {
  const response = await api.get(
    `/stories/${encodeURIComponent(slug)}`,
    { signal }
  );

  return response.data;
}