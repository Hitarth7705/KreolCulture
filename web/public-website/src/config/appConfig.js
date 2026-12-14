function normalizeUrl(url) {
  return url.replace(/\/+$/, "");
}

export const APP_CONFIG = Object.freeze({
  name:
    import.meta.env.VITE_APP_NAME ||
    "KreolCulture",

  apiUrl: normalizeUrl(
    import.meta.env.VITE_API_URL ||
      "http://127.0.0.1:5000/api"
  ),

  publicWebsite: normalizeUrl(
    import.meta.env.VITE_PUBLIC_WEBSITE_URL ||
      "http://localhost:5173"
  ),

  userPanel: normalizeUrl(
    import.meta.env.VITE_USER_PANEL_URL ||
      "http://localhost:5174"
  ),

  adminPanel: normalizeUrl(
    import.meta.env.VITE_ADMIN_PANEL_URL ||
      "http://localhost:5175"
  ),

  isDevelopment: import.meta.env.DEV,
});

export const APP_LINKS = Object.freeze({
  home: APP_CONFIG.publicWebsite,

  stories: `${APP_CONFIG.publicWebsite}/stories`,

  login: `${APP_CONFIG.userPanel}/login`,

  register: `${APP_CONFIG.userPanel}/register`,

  dashboard: `${APP_CONFIG.userPanel}/dashboard`,

  profile: `${APP_CONFIG.userPanel}/profile`,

  writeStory: `${APP_CONFIG.userPanel}/write-story`,

  adminDashboard: `${APP_CONFIG.adminPanel}/dashboard`,
});

export function getPublicStoryUrl(slug) {
  return `${APP_LINKS.stories}/${encodeURIComponent(slug)}`;
}