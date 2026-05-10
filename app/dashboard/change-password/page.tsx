"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase/client";

export default function ChangePasswordPage() {
  const router = useRouter();
  const supabase = createClient();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e: React.FormEvent) => {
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

    // Update the password via Supabase Auth
    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (updateError) {
      setError(updateError.message);
      setLoading(false);
      return;
    }

    // Clear the must_change_password flag
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      await supabase
        .from("profiles")
        .update({ must_change_password: false })
        .eq("id", user.id);
    }

    // Force a full page reload to ensure the new Supabase cookies
    // are properly sent to the server on the next request.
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
        <h1 className="dash-login-title">Change Password</h1>
        <p className="dash-login-subtitle">
          Please enter a new password for your account.
        </p>

        <form className="dash-login-form" onSubmit={handleChangePassword}>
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
                Updating...
              </span>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
