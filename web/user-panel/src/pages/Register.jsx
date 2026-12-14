import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  UserRound,
  Mail,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
  Info,
} from "lucide-react";

import PasswordInput from "../components/PasswordInput";

import useAuth from "../hooks/useAuth";

import { validateRegister } from "../utils/validation";
import { getApiError } from "../utils/apiError";

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    authEnabled,
  } = useAuth();

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    const validationErrors =
      validateRegister(values);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length) {
      return;
    }

    if (!authEnabled) {
      setServerError(
        "Registration will be available after shared authentication integration."
      );

      return;
    }

    try {
      setSubmitting(true);
      setServerError("");

      await register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
      });

      navigate("/login", {
        replace: true,
        state: {
          message:
            "Registration submitted. Follow any account verification instructions before signing in.",
        },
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
          JOIN OUR COMMUNITY
        </span>

        <h2>Create Account.</h2>

        <p>
          Begin your journey with KreolCulture.
        </p>

      </div>

      {!authEnabled && (
        <div className="auth-info-message">
          <Info size={19} />

          <span>
            Development preview. Account registration
            is not connected yet.
          </span>
        </div>
      )}

      {serverError && (
        <div
          className="auth-error-message"
          role="alert"
        >
          <AlertCircle size={19} />
          <span>{serverError}</span>
        </div>
      )}

      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="auth-form-group">

          <label htmlFor="name">
            Full Name
          </label>

          <div
            className={`auth-input-wrapper ${
              errors.name ? "auth-input-error" : ""
            }`}
          >
            <UserRound size={19} />

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={values.name}
              autoComplete="name"
              onChange={(event) =>
                updateField("name", event.target.value)
              }
              required
            />
          </div>

          {errors.name && (
            <span className="auth-field-error">
              {errors.name}
            </span>
          )}

        </div>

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
          label="Password"
          value={values.password}
          error={errors.password}
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          onChange={(event) =>
            updateField("password", event.target.value)
          }
        />

        <PasswordInput
          id="confirmPassword"
          label="Confirm Password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          onChange={(event) =>
            updateField(
              "confirmPassword",
              event.target.value
            )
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
              Creating Account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight size={19} />
            </>
          )}
        </button>

      </form>

      <div className="auth-switch-page">

        Already have an account?

        <Link to="/login">
          Sign In
        </Link>

      </div>

    </div>
  );
}