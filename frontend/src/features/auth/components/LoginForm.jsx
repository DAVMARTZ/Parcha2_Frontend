import { useState } from "react";

const INITIAL_FORM = Object.freeze({
  email: "",
  password: "",
});

/**
 * Formulario presentacional de autenticación.
 *
 * Mantiene los campos controlados y delega la operación de Firebase a la página
 * contenedora mediante callbacks.
 */
export default function LoginForm({
  onEmailLogin,
  onGoogleLogin,
  isSubmitting,
}) {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = ({ target }) => {
    setForm((current) => ({
      ...current,
      [target.name]: target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onEmailLogin({
      email: form.email.trim(),
      password: form.password,
    });
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3 text-start">
        <label htmlFor="login-email" className="form-label">
          Correo electrónico
        </label>
        <div className="position-relative">
          <span
            className="material-symbols-outlined position-absolute"
            style={{
              left: "0.9rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--outline)",
            }}
          >
            mail
          </span>
          <input
            id="login-email"
            type="email"
            name="email"
            className="form-control ps-5"
            placeholder="correo@ejemplo.com"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="mb-4 text-start">
        <label htmlFor="login-password" className="form-label">
          Contraseña
        </label>
        <div className="position-relative">
          <span
            className="material-symbols-outlined position-absolute"
            style={{
              left: "0.9rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--outline)",
            }}
          >
            lock
          </span>
          <input
            id="login-password"
            type="password"
            name="password"
            className="form-control ps-5"
            placeholder="********"
            value={form.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
            disabled={isSubmitting}
          />
        </div>
      </div>

      <div className="d-grid gap-3">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Autenticando…" : "Ingresar con correo y contraseña"}
        </button>

        <div className="auth-card__divider" aria-hidden="true">
          o ingresar con
        </div>

        <button
          type="button"
          className="btn btn-google d-flex align-items-center justify-content-center gap-2"
          onClick={onGoogleLogin}
          disabled={isSubmitting}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.39a4.6 4.6 0 0 1-2 3.05v2.54h3.24c1.89-1.74 2.94-4.3 2.94-7.6Z" fill="#4285F4"/>
            <path d="M12 23c2.7 0 4.96-.9 6.61-2.44l-3.24-2.54c-.9.6-2.06.96-3.37.96-2.59 0-4.78-1.75-5.56-4.1H.52v2.66A11 11 0 0 0 12 23Z" fill="#34A853"/>
            <path d="M6.44 17.84A6.85 6.85 0 0 1 6.1 15.7V13.04H2.62A11 11 0 0 0 2 12c0-1.77.42-3.45 1.16-4.96l3.76 2.94A6.67 6.67 0 0 1 6.44 12c0 .58.07 1.14.18 1.68l-.18 4.16Z" fill="#FBBC05"/>
            <path d="M12 5.38c1.46 0 2.77.5 3.8 1.49l2.85-2.85A9.98 9.98 0 0 0 12 1 11 11 0 0 0 2.62 13.04l3.82-2.95A6.68 6.68 0 0 1 12 5.38Z" fill="#EA4335"/>
          </svg>
          Google
        </button>
      </div>
    </form>
  );
}
