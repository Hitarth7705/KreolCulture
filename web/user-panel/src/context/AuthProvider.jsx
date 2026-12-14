import {
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

import AuthContext from "./AuthContext";

import {
  AUTH_ENABLED,
  loginUser,
  registerUser,
  getCurrentUser,
  logoutUser,
} from "../services/authService";

import { getApiError } from "../utils/apiError";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(
    AUTH_ENABLED
  );

  const [sessionError, setSessionError] =
    useState("");

  // Restore existing session
  useEffect(() => {
    if (!AUTH_ENABLED) return;

    let active = true;

    async function restoreSession() {
      try {
        const response = await getCurrentUser();

        if (active) {
          setUser(response.user || null);
        }
      } catch (error) {
        if (active) {
          setUser(null);

          if (error.response?.status !== 401) {
            setSessionError(getApiError(error));
          }
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  // Login
  const login = useCallback(async (credentials) => {
    await loginUser(credentials);

    const response = await getCurrentUser();

    if (!response.user) {
      throw new Error(
        "Unable to verify the authenticated session."
      );
    }

    setUser(response.user);
    setSessionError("");

    return response.user;
  }, []);

  // Registration
  const register = useCallback(async (values) => {
    return registerUser(values);
  }, []);

  // Logout
  const logout = useCallback(async () => {
    await logoutUser();

    setUser(null);
    setSessionError("");
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      sessionError,
      authEnabled: AUTH_ENABLED,
      isAuthenticated: Boolean(user),
      login,
      register,
      logout,
    }),
    [
      user,
      loading,
      sessionError,
      login,
      register,
      logout,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}