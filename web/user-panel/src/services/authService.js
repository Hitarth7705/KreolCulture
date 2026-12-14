import api from "./api";

export const AUTH_ENABLED =
  import.meta.env.VITE_AUTH_ENABLED === "true";

const endpoints = {
  login: import.meta.env.VITE_AUTH_LOGIN_PATH,
  register: import.meta.env.VITE_AUTH_REGISTER_PATH,
  session: import.meta.env.VITE_AUTH_SESSION_PATH,
  logout: import.meta.env.VITE_AUTH_LOGOUT_PATH,
};

function getEndpoint(name) {
  if (!AUTH_ENABLED) {
    throw new Error(
      "Authentication integration is currently unavailable."
    );
  }

  const endpoint = endpoints[name];

  if (!endpoint) {
    throw new Error(
      `Authentication endpoint "${name}" is not configured.`
    );
  }

  return endpoint;
}

export async function loginUser(credentials) {
  const response = await api.post(
    getEndpoint("login"),
    credentials
  );

  return response.data;
}

export async function registerUser(values) {
  const response = await api.post(
    getEndpoint("register"),
    values
  );

  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get(
    getEndpoint("session")
  );

  return response.data;
}

export async function logoutUser() {
  const response = await api.post(
    getEndpoint("logout")
  );

  return response.data;
}