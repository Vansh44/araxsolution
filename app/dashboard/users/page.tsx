"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/app/lib/supabase/client";

interface User {
  id: string;
  email: string;
  full_name: string;
  role: "superadmin" | "admin";
  created_at: string;
}

export default function UsersPage() {
  const supabase = createClient();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserRole, setCurrentUserRole] = useState<string>("");
  const [currentUserId, setCurrentUserId] = useState<string>("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCredentialsModal, setShowCredentialsModal] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  // Add user form state
  const [newEmail, setNewEmail] = useState("");
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState<"admin" | "superadmin">("admin");
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState("");

  // Credentials display (shown after successful creation)
  const [createdEmail, setCreatedEmail] = useState("");
  const [createdPassword, setCreatedPassword] = useState("");

  useEffect(() => {
    async function loadData() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      setCurrentUserId(user.id);

      const { data: profileData } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileData) {
        setCurrentUserRole(profileData.role);
      }

      // Fetch all profiles (superadmin only via RLS)
      const { data: usersData, error } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Failed to load users:", error);
      } else {
        setUsers(usersData || []);
      }

      setLoading(false);
    }

    loadData();
  }, [supabase]);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError("");
    setAddLoading(true);

    try {
      const res = await fetch("/api/dashboard/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: newEmail,
          full_name: newName,
          role: newRole,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        setAddError(result.error || "Failed to create user");
        setAddLoading(false);
        return;
      }

      // Add the new user to the list
      if (result.user) {
        setUsers((prev) => [
          ...prev,
          {
            id: result.user.id,
            email: newEmail,
            full_name: newName,
            role: newRole,
            created_at: new Date().toISOString(),
          },
        ]);
      }

      // Close add modal and show credentials
      setShowAddModal(false);
      setCreatedEmail(newEmail);
      setCreatedPassword(result.tempPassword || "");
      setShowCredentialsModal(true);

      // Reset form
      setNewEmail("");
      setNewName("");
      setNewRole("admin");
    } catch {
      setAddError("An unexpected error occurred");
    }

    setAddLoading(false);
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      const res = await fetch("/api/dashboard/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });

      if (!res.ok) {
        const result = await res.json();
        showToast(result.error || "Failed to delete user", "error");
        return;
      }

      setUsers((prev) => prev.filter((u) => u.id !== userId));
      setDeleteConfirm(null);
      showToast("User deleted", "success");
    } catch {
      showToast("Failed to delete user", "error");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast("Copied to clipboard", "success");
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div
        style={{ display: "flex", justifyContent: "center", padding: "4rem" }}
      >
        <div className="dash-spinner" style={{ width: 28, height: 28 }} />
      </div>
    );
  }

  // Access denied for non-superadmins
  if (currentUserRole !== "superadmin") {
    return (
      <div className="dash-access-denied">
        <svg
          className="dash-access-denied-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <h2
          style={{
            fontSize: "1.25rem",
            fontWeight: 600,
            color: "var(--dash-text)",
          }}
        >
          Access Denied
        </h2>
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--dash-text-muted)",
            maxWidth: 400,
          }}
        >
          Only Super Admins can manage users. Contact your administrator if you
          need access.
        </p>
        <a
          href="/dashboard"
          className="dash-btn dash-btn-secondary"
          style={{ textDecoration: "none", marginTop: "0.5rem" }}
        >
          ← Back to Dashboard
        </a>
      </div>
    );
  }

  return (
    <div>
      <div className="dash-section-header" style={{ marginBottom: "1.5rem" }}>
        <div>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--dash-text-muted)",
              marginTop: "0.25rem",
            }}
          >
            {users.length} user{users.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <button
          className="dash-btn dash-btn-primary"
          onClick={() => setShowAddModal(true)}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ width: 16, height: 16 }}
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Invite User
        </button>
      </div>

      <div className="dash-card" style={{ padding: 0 }}>
        <div className="dash-table-wrapper">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created</th>
                <th style={{ textAlign: "center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} style={{ cursor: "default" }}>
                  <td style={{ fontWeight: 500, color: "var(--dash-text)" }}>
                    {user.full_name || "—"}
                    {user.id === currentUserId && (
                      <span
                        style={{
                          fontSize: "0.65rem",
                          color: "var(--dash-accent)",
                          marginLeft: "0.5rem",
                          fontWeight: 600,
                        }}
                      >
                        (You)
                      </span>
                    )}
                  </td>
                  <td>{user.email}</td>
                  <td>
                    <span
                      className={`dash-badge ${user.role === "superadmin" ? "dash-badge-superadmin" : "dash-badge-admin"}`}
                    >
                      {user.role === "superadmin" ? "Super Admin" : "Admin"}
                    </span>
                  </td>
                  <td>{formatDate(user.created_at)}</td>
                  <td style={{ textAlign: "center" }}>
                    {user.id === currentUserId ? (
                      <span
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--dash-text-muted)",
                        }}
                      >
                        —
                      </span>
                    ) : (
                      <button
                        className="dash-btn dash-btn-ghost dash-btn-sm"
                        onClick={() => setDeleteConfirm(user.id)}
                        style={{ color: "var(--dash-danger)" }}
                        title="Delete user"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          style={{ width: 15, height: 15 }}
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite User Modal */}
      {showAddModal && (
        <div
          className="dash-modal-overlay"
          onClick={() => setShowAddModal(false)}
        >
          <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dash-modal-header">
              <h3 className="dash-modal-title">Invite New User</h3>
              <button
                className="dash-btn dash-btn-ghost"
                onClick={() => setShowAddModal(false)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ width: 18, height: 18 }}
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleAddUser}>
              <div className="dash-modal-body">
                {addError && (
                  <div
                    className="dash-login-error"
                    style={{ marginBottom: "1rem" }}
                  >
                    {addError}
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "1rem",
                  }}
                >
                  <div className="dash-input-group">
                    <label className="dash-input-label">Full Name</label>
                    <input
                      className="dash-input"
                      type="text"
                      placeholder="Full name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      required
                      autoFocus
                    />
                  </div>

                  <div className="dash-input-group">
                    <label className="dash-input-label">Email</label>
                    <input
                      className="dash-input"
                      type="email"
                      placeholder="user@araxsolution.com"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="dash-input-group">
                    <label className="dash-input-label">Role</label>
                    <select
                      className="dash-select"
                      value={newRole}
                      onChange={(e) =>
                        setNewRole(e.target.value as "admin" | "superadmin")
                      }
                    >
                      <option value="admin">Admin (View Only)</option>
                      <option value="superadmin">
                        Super Admin (Full Access)
                      </option>
                    </select>
                  </div>

                  <div
                    style={{
                      background: "var(--dash-accent-dim)",
                      border: "1px solid var(--dash-accent-border)",
                      borderRadius: "var(--dash-radius-sm)",
                      padding: "0.6rem 0.8rem",
                      fontSize: "0.75rem",
                      color: "var(--dash-text-secondary)",
                      lineHeight: 1.5,
                    }}
                  >
                    <strong style={{ color: "var(--dash-accent)" }}>
                      How it works:
                    </strong>{" "}
                    An invite email will be sent to this address with a temporary
                    password. On their first login, the user will be prompted to
                    set a new password.
                  </div>
                </div>
              </div>
              <div className="dash-modal-footer">
                <button
                  type="button"
                  className="dash-btn dash-btn-secondary"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="dash-btn dash-btn-primary"
                  disabled={addLoading}
                >
                  {addLoading ? (
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <span
                        className="dash-spinner"
                        style={{ width: 14, height: 14 }}
                      />
                      Sending Invite...
                    </span>
                  ) : (
                    "Send Invite"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Credentials Modal — shown after user creation */}
      {showCredentialsModal && (
        <div className="dash-modal-overlay">
          <div
            className="dash-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dash-modal-header">
              <h3 className="dash-modal-title">
                ✓ User Invited Successfully
              </h3>
            </div>
            <div className="dash-modal-body">
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--dash-text-secondary)",
                  lineHeight: 1.6,
                  marginBottom: "1.25rem",
                }}
              >
                An invite email has been sent. Below are the temporary login
                credentials. The user will be asked to change their password on
                first login.
              </p>

              <div
                style={{
                  background: "rgba(0,0,0,0.2)",
                  borderRadius: "var(--dash-radius-sm)",
                  padding: "1rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <div>
                  <div
                    className="dash-detail-label"
                    style={{ marginBottom: "0.2rem" }}
                  >
                    Email
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <code
                      style={{
                        color: "var(--dash-text)",
                        fontSize: "0.85rem",
                        flex: 1,
                      }}
                    >
                      {createdEmail}
                    </code>
                    <button
                      className="dash-btn dash-btn-ghost dash-btn-sm"
                      onClick={() => copyToClipboard(createdEmail)}
                      title="Copy"
                    >
                      📋
                    </button>
                  </div>
                </div>
                <div>
                  <div
                    className="dash-detail-label"
                    style={{ marginBottom: "0.2rem" }}
                  >
                    Temporary Password
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <code
                      style={{
                        color: "var(--dash-accent)",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        flex: 1,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {createdPassword}
                    </code>
                    <button
                      className="dash-btn dash-btn-ghost dash-btn-sm"
                      onClick={() => copyToClipboard(createdPassword)}
                      title="Copy"
                    >
                      📋
                    </button>
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "var(--dash-warning-dim)",
                  border: "1px solid rgba(245, 158, 11, 0.25)",
                  borderRadius: "var(--dash-radius-sm)",
                  padding: "0.6rem 0.8rem",
                  fontSize: "0.75rem",
                  color: "var(--dash-warning)",
                  lineHeight: 1.5,
                  marginTop: "1rem",
                }}
              >
                <strong>Important:</strong> Save or share these credentials now
                — the temporary password cannot be retrieved later.
              </div>
            </div>
            <div className="dash-modal-footer">
              <button
                className="dash-btn dash-btn-primary"
                onClick={() => {
                  setShowCredentialsModal(false);
                  setCreatedEmail("");
                  setCreatedPassword("");
                  showToast("User invited successfully", "success");
                }}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div
          className="dash-modal-overlay"
          onClick={() => setDeleteConfirm(null)}
        >
          <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dash-modal-header">
              <h3 className="dash-modal-title">Delete User</h3>
              <button
                className="dash-btn dash-btn-ghost"
                onClick={() => setDeleteConfirm(null)}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ width: 18, height: 18 }}
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <div className="dash-modal-body">
              <p
                style={{
                  fontSize: "0.9rem",
                  color: "var(--dash-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                Are you sure you want to delete this user? They will no longer
                be able to access the dashboard. This action cannot be undone.
              </p>
            </div>
            <div className="dash-modal-footer">
              <button
                className="dash-btn dash-btn-secondary"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button
                className="dash-btn dash-btn-danger"
                onClick={() => handleDeleteUser(deleteConfirm)}
              >
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`dash-toast ${toast.type === "success" ? "dash-toast-success" : "dash-toast-error"}`}
        >
          {toast.type === "success" ? "✓" : "✕"} {toast.message}
        </div>
      )}
    </div>
  );
}
