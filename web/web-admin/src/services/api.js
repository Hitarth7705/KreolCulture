import axios from "axios";

import { APP_CONFIG } from "../config/appConfig";

const api = axios.create({
  baseURL: APP_CONFIG.apiUrl,

  timeout: 15000,

  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      APP_CONFIG.isDevelopment &&
      !axios.isCancel(error)
    ) {
      console.error("KreolCulture API Error:", {
        status: error.response?.status,
        message: error.message,
      });
    }

    return Promise.reject(error);
  }
);

export default api;