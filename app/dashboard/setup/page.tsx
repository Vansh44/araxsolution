"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase/client";

export default function SetupPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [alreadySetup, setAlreadySetup] = useState(false);

  useEffect(() => {
    async function checkSetup() {
      // Ask the database whether any account exists yet. Counting profile
      // rows here doesn't work: visitors who aren't signed in can't see any.
      // If the check fails, treat setup as done rather than showing the form.
      const { data, error } = await supabase.rpc("setup_required");

      if (error || data !== true) {
        setAlreadySetup(true);
      }
      setChecking(false);
    }
    checkSetup();
  }, [supabase]);

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Create the user via Supabase Auth. The database makes the first
      // account a superadmin; the role is never taken from this request.
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setError("Failed to create user. Please try again.");
        setLoading(false);
        return;
      }

      // Sign in immediately
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(
          "Account created but sign-in failed. Go to login page to sign in.",
        );
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("An unexpected error occurred.");
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="dash-login-page">
        <div className="dash-spinner" style={{ width: 32, height: 32 }} />
      </div>
    );
  }

  if (alreadySetup) {
    return (
      <div className="dash-login-page">
        <div className="dash-login-card" style={{ textAlign: "center" }}>
          <div
            className="dash-sidebar-logo"
            style={{
              width: 48,
              height: 48,
              fontSize: "1.1rem",
              margin: "0 auto 1.5rem",
            }}
          >
            ✓
          </div>
          <h1 className="dash-login-title">Setup Complete</h1>
          <p className="dash-login-subtitle">
            The initial setup has already been completed. Use the login page to
            access the dashboard.
          </p>
          <a
            href="/dashboard/login"
            className="dash-btn dash-btn-primary"
            style={{
              display: "inline-flex",
              marginTop: "1rem",
              textDecoration: "none",
            }}
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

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
        <h1 className="dash-login-title">Initial Setup</h1>
        <p className="dash-login-subtitle">
          Create the first Super Admin account to get started.
        </p>

        <form className="dash-login-form" onSubmit={handleSetup}>
          {error && <div className="dash-login-error">{error}</div>}

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="setup-name">
              Full Name
            </label>
            <input
              id="setup-name"
              className="dash-input"
              type="text"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="setup-email">
              Email Address
            </label>
            <input
              id="setup-email"
              className="dash-input"
              type="email"
              placeholder="you@araxsolution.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="setup-password">
              Password
            </label>
            <input
              id="setup-password"
              className="dash-input"
              type="password"
              placeholder="Choose a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </div>

          <div
            style={{
              background: "var(--dash-accent-dim)",
              border: "1px solid var(--dash-accent-border)",
              borderRadius: "var(--dash-radius-sm)",
              padding: "0.65rem 0.85rem",
              fontSize: "0.78rem",
              color: "var(--dash-accent)",
            }}
          >
            This account will be created with <strong>Super Admin</strong>{" "}
            privileges — full control over enquiries and user management.
          </div>

          <button
            type="submit"
            className="dash-btn dash-btn-primary"
            disabled={loading}
            style={{ width: "100%", padding: "0.75rem", marginTop: "0.25rem" }}
          >
            {loading ? (
              <span
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <span
                  className="dash-spinner"
                  style={{ width: 16, height: 16 }}
                />
                Creating account...
              </span>
            ) : (
              "Create Super Admin Account"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
