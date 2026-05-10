"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase/client";

export default function AcceptInvitePage() {
  const router = useRouter();
  const supabase = createClient();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(true);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    // Supabase redirects here with a hash fragment containing the access token
    // e.g., #access_token=...&refresh_token=...&type=invite
    async function handleInviteCallback() {
      // The Supabase client automatically picks up tokens from the URL hash
      const { data, error: sessionError } = await supabase.auth.getSession();

      if (sessionError) {
        setError(
          "Invalid or expired invite link. Please contact your administrator.",
        );
        setChecking(false);
        return;
      }

      if (data.session) {
        setSessionReady(true);
      } else {
        // No session yet — might still be processing the hash
        // Wait a moment and retry
        setTimeout(async () => {
          const { data: retryData } = await supabase.auth.getSession();
          if (retryData.session) {
            setSessionReady(true);
          } else {
            setError(
              "Invalid or expired invite link. Please contact your administrator.",
            );
          }
          setChecking(false);
        }, 1500);
        return;
      }

      setChecking(false);
    }

    handleInviteCallback();
  }, [supabase]);

  const handleSetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    // Clear must_change_password flag
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase
        .from("profiles")
        .update({ must_change_password: false })
        .eq("id", user.id);
    }

    router.push("/dashboard");
    router.refresh();
  };

  if (checking) {
    return (
      <div className="dash-login-page">
        <div style={{ textAlign: "center" }}>
          <div
            className="dash-spinner"
            style={{ width: 32, height: 32, margin: "0 auto 1rem" }}
          />
          <p style={{ color: "var(--dash-text-muted)", fontSize: "0.85rem" }}>
            Verifying your invite...
          </p>
        </div>
      </div>
    );
  }

  if (!sessionReady) {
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
              background: "var(--dash-danger)",
            }}
          >
            ✕
          </div>
          <h1 className="dash-login-title">Invalid Invite</h1>
          <p className="dash-login-subtitle">
            {error ||
              "This invite link is invalid or has expired. Please contact your administrator for a new invite."}
          </p>
          <a
            href="/dashboard/login"
            className="dash-btn dash-btn-secondary"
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
        <h1 className="dash-login-title">Welcome to ARAX</h1>
        <p className="dash-login-subtitle">
          Set your password to complete your account setup.
        </p>

        <form className="dash-login-form" onSubmit={handleSetPassword}>
          {error && <div className="dash-login-error">{error}</div>}

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="new-password">
              New Password
            </label>
            <input
              id="new-password"
              className="dash-input"
              type="password"
              placeholder="At least 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              autoFocus
              autoComplete="new-password"
            />
          </div>

          <div className="dash-input-group">
            <label className="dash-input-label" htmlFor="confirm-password">
              Confirm Password
            </label>
            <input
              id="confirm-password"
              className="dash-input"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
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
                Setting up...
              </span>
            ) : (
              "Set Password & Get Started"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
