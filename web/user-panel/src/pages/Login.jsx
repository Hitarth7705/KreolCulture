import { useState } from "react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  Mail,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
  Info,
} from "lucide-react";

import PasswordInput from "../components/PasswordInput";

import useAuth from "../hooks/useAuth";

import { validateLogin } from "../utils/validation";
import { getApiError } from "../utils/apiError";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    login,
    authEnabled,
    sessionError,
  } = useAuth();

  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const [serverError, setServerError] =
    useState("");

  const [submitting, setSubmitting] =
    useState(false);

  function updateField(field, value) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setServerError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (submitting) return;

    const validationErrors = validateLogin(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    if (!authEnabled) {
      setServerError(
        "The shared authentication service is not connected yet."
      );

      return;
    }

    try {
      setSubmitting(true);
      setServerError("");

      await login({
        email: values.email.trim(),
        password: values.password,
      });

      const from = location.state?.from;

      const destination =
        from?.pathname?.startsWith("/") &&
        !from.pathname.startsWith("//")
          ? `${from.pathname}${from.search || ""}`
          : "/dashboard";

      navigate(destination, {
        replace: true,
      });

    } catch (error) {
      setServerError(getApiError(error));

    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">

      <div className="auth-heading">

        <span className="auth-eyebrow">
          MEMBER ACCESS
        </span>

        <h2>Welcome Back.</h2>

        <p>
          Sign in to continue your cultural journey.
        </p>

      </div>

      {!authEnabled && (
        <div className="auth-info-message">
          <Info size={19} />

          <span>
            Development preview. Authentication
            integration is pending.
          </span>
        </div>
      )}

      {(serverError || sessionError) && (
        <div
          className="auth-error-message"
          role="alert"
        >
          <AlertCircle size={19} />

          <span>
            {serverError || sessionError}
          </span>
        </div>
      )}

      {location.state?.message && (
        <div className="auth-success-message">
          {location.state.message}
        </div>
      )}

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="auth-form-group">

          <label htmlFor="email">
            Email Address
          </label>

          <div
            className={`auth-input-wrapper ${
              errors.email ? "auth-input-error" : ""
            }`}
          >
            <Mail size={19} />

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={values.email}
              autoComplete="email"
              onChange={(event) =>
                updateField("email", event.target.value)
              }
              aria-invalid={Boolean(errors.email)}
              required
            />
          </div>

          {errors.email && (
            <span className="auth-field-error">
              {errors.email}
            </span>
          )}

        </div>

        <PasswordInput
          id="password"
          value={values.password}
          error={errors.password}
          onChange={(event) =>
            updateField("password", event.target.value)
          }
        />

        <button
          type="submit"
          className="auth-submit-button"
          disabled={submitting}
        >
          {submitting ? (
            <>
              <LoaderCircle
                size={20}
                className="auth-spinner"
              />
              Signing in...
            </>
          ) : (
            <>
              Sign In
              <ArrowRight size={19} />
            </>
          )}
        </button>

      </form>

      <div className="auth-switch-page">

        Don't have an account?

        <Link to="/register">
          Create Account
        </Link>

      </div>

      {!authEnabled && import.meta.env.DEV && (
        <Link
          to="/dashboard"
          className="auth-preview-link"
        >
          Open Development Dashboard
          <ArrowRight size={16} />
        </Link>
      )}

    </div>
  );
}
