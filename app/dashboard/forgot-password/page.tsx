"use client";

import React, { useState } from "react";
import { createClient } from "@/app/lib/supabase/client";

export default function ForgotPasswordPage() {
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || window.location.origin;

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email,
      {
        redirectTo: `${siteUrl}/dashboard/change-password`,
      },
    );

    if (resetError) {
      setError(resetError.message);
      setLoading(false);
      return;
    }

    setSuccess(true);
    setLoading(false);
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
        <h1 className="dash-login-title">Reset Password</h1>
        <p className="dash-login-subtitle">
          Enter your email to receive a password reset link.
        </p>

        {success ? (
          <div style={{ textAlign: "center" }}>
            <div
              className="dash-login-error"
              style={{
                background: "var(--dash-success-dim)",
                color: "var(--dash-success)",
                borderColor: "rgba(34, 197, 94, 0.25)",
                marginBottom: "1.5rem",
              }}
            >
              Check your email for the password reset link!
            </div>
            <a
              href="/dashboard/login"
              className="dash-btn dash-btn-secondary"
              style={{ width: "100%", textDecoration: "none" }}
            >
              Back to Login
            </a>
          </div>
        ) : (
          <form className="dash-login-form" onSubmit={handleResetPassword}>
            {error && <div className="dash-login-error">{error}</div>}

            <div className="dash-input-group">
              <label className="dash-input-label" htmlFor="reset-email">
                Email Address
              </label>
              <input
                id="reset-email"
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

            <button
              type="submit"
              className="dash-btn dash-btn-primary"
              disabled={loading}
              style={{ width: "100%", padding: "0.75rem", marginTop: "0.5rem" }}
            >
              {loading ? (
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                  }}
                >
                  <span
                    className="dash-spinner"
                    style={{ width: 16, height: 16 }}
                  />
                  Sending...
                </span>
              ) : (
                "Send Reset Link"
              )}
            </button>

            <a
              href="/dashboard/login"
              className="dash-btn dash-btn-ghost"
              style={{
                width: "100%",
                textAlign: "center",
                textDecoration: "none",
                marginTop: "0.5rem",
              }}
            >
              Back to Login
            </a>
          </form>
        )}
      </div>
    </div>
  );
}
