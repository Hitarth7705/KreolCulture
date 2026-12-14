import { useState } from "react";

import {
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

export default function PasswordInput({
  id,
  label = "Password",
  value,
  onChange,
  error,
  placeholder = "Enter your password",
  autoComplete = "current-password",
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="auth-form-group">

      <label htmlFor={id}>
        {label}
      </label>

      <div
        className={`auth-input-wrapper ${
          error ? "auth-input-error" : ""
        }`}
      >
        <Lock size={19} />

        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : undefined
          }
          required
        />

        <button
          type="button"
          className="password-toggle"
          onClick={() => setVisible((old) => !old)}
          aria-label={
            visible
              ? "Hide password"
              : "Show password"
          }
          aria-pressed={visible}
        >
          {visible ? (
            <EyeOff size={19} />
          ) : (
            <Eye size={19} />
          )}
        </button>

      </div>

      {error && (
        <span
          id={`${id}-error`}
          className="auth-field-error"
        >
          {error}
        </span>
      )}

    </div>
  );
}