"use client";

import React, { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // The middleware sends signed-in users without a dashboard profile here
  // with ?error=no_access.
  const noAccess = useSyncExternalStore(
    () => () => {},
    () =>
      new URLSearchParams(window.location.search).get("error") === "no_access",
    () => false,
  );
  const shownError =
    error ||
    (noAccess
      ? "This account doesn't have dashboard access. Ask a Super Admin to invite you."
      : "");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    window.location.href = "/dashboard";
  };

  return (
    <div className="dash-login-page">
      <div className="dash-login-card">
        <div className="dash-login-logo">
          <div
            className="dash-sidebar-logo"
            style={{ width: 42, height: 42, fontSize: "1rem" }}
          >
            AX
          </div>
        </div>
        <h1 className="dash-login-title">Welcome Back</h1>
        <p className="dash-login-subtitle">
          Sign in to access the ARAX Dashboard
        </p>

        <form className="dash-login-form" onSubmit={handleLogin}>
          {shownError && <div className="dash-login-error">{shownError}</div>}

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="login-email">
              Email Address
            </label>
            <input
              id="login-email"
              className="dash-input"
              type="email"
              placeholder="you@araxsolution.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              autoComplete="email"
            />
          </div>

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              className="dash-input"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="dash-btn dash-btn-primary"
            disabled={loading}
            style={{ width: "100%", padding: "0.75rem", marginTop: "0.5rem" }}
          >
            {loading ? (
              <span
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <span
                  className="dash-spinner"
                  style={{ width: 16, height: 16 }}
                />
                Signing in...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <a
          href="/dashboard/forgot-password"
          className="dash-btn dash-btn-ghost"
          style={{
            width: "100%",
            textAlign: "center",
            textDecoration: "none",
            marginTop: "1rem",
          }}
        >
          Forgot Password?
        </a>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.75rem",
            color: "var(--dash-text-muted)",
            marginTop: "1.5rem",
          }}
        >
          Only authorized users can access this dashboard.
          <br />
          Contact your administrator for access.
        </p>
      </div>
    </div>
  );
}
