"use client";

import React, { useState, useEffect, useMemo } from "react";
import { createClient } from "@/app/lib/supabase/client";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  job_title: string;
  country: string;
  phone: string;
  reason: string;
  industry: string;
  assets: string;
  data_method: string;
  message: string;
  status: string;
  created_at: string;
}

interface Profile {
  role: "superadmin" | "admin";
}

const STATUS_OPTIONS = [
  { value: "new", label: "New" },
  { value: "in_progress", label: "In Progress" },
  { value: "resolved", label: "Resolved" },
  { value: "closed", label: "Closed" },
];

const REASON_OPTIONS = [
  { value: "", label: "All Reasons" },
  { value: "learn", label: "Learn about ARAX" },
  { value: "demo", label: "Request a Demo" },
  { value: "pricing", label: "Pricing Inquiry" },
  { value: "partnership", label: "Partnership" },
  { value: "technical", label: "Technical Question" },
  { value: "other", label: "Other" },
];

export default function EnquiriesPage() {
  const supabase = createClient();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [reasonFilter, setReasonFilter] = useState("");
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const isSuperAdmin = profile?.role === "superadmin";

  const filteredEnquiries = useMemo(() => {
    let filtered = [...enquiries];

    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          (e.name || "").toLowerCase().includes(q) ||
          (e.email || "").toLowerCase().includes(q) ||
          (e.company || "").toLowerCase().includes(q),
      );
    }

    if (statusFilter) {
      filtered = filtered.filter((e) => e.status === statusFilter);
    }

    if (reasonFilter) {
      filtered = filtered.filter((e) => e.reason === reasonFilter);
    }

    return filtered;
  }, [enquiries, search, statusFilter, reasonFilter]);

  useEffect(() => {
    async function loadData() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data: profileData } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (profileData) setProfile(profileData as Profile);

      const { data: enqData, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Failed to load enquiries:", error);
      } else {
        setEnquiries(enqData || []);
      }

      setLoading(false);
    }

    loadData();
  }, [supabase]);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    const { error } = await supabase
      .from("enquiries")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      showToast("Failed to update status", "error");
      return;
    }

    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e)),
    );

    if (selectedEnquiry?.id === id) {
      setSelectedEnquiry((prev) =>
        prev ? { ...prev, status: newStatus } : null,
      );
    }

    showToast("Status updated", "success");
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("enquiries").delete().eq("id", id);

    if (error) {
      showToast("Failed to delete enquiry", "error");
      return;
    }

    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    if (selectedEnquiry?.id === id) setSelectedEnquiry(null);
    setDeleteConfirm(null);
    showToast("Enquiry deleted", "success");
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusBadge = (status: string) => {
    const classMap: Record<string, string> = {
      new: "dash-badge-new",
      in_progress: "dash-badge-in-progress",
      resolved: "dash-badge-resolved",
      closed: "dash-badge-closed",
    };
    const labelMap: Record<string, string> = {
      new: "New",
      in_progress: "In Progress",
      resolved: "Resolved",
      closed: "Closed",
    };
    return (
      <span className={`dash-badge ${classMap[status] || "dash-badge-new"}`}>
        {labelMap[status] || status}
      </span>
    );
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

  return (
    <div>
      {/* Filters */}
      <div
        className="dash-card"
        style={{ marginBottom: "1.5rem", padding: "1rem 1.25rem" }}
      >
        <div className="dash-filters">
          <div className="dash-search" style={{ flex: 1, maxWidth: 320 }}>
            <svg
              className="dash-search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="dash-input"
              placeholder="Search by name, email, company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="dash-select"
            style={{ width: "auto", minWidth: 140 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <select
            className="dash-select"
            style={{ width: "auto", minWidth: 140 }}
            value={reasonFilter}
            onChange={(e) => setReasonFilter(e.target.value)}
          >
            {REASON_OPTIONS.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <span
            style={{
              fontSize: "0.78rem",
              color: "var(--dash-text-muted)",
              whiteSpace: "nowrap",
            }}
          >
            {filteredEnquiries.length} result
            {filteredEnquiries.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="dash-card" style={{ padding: 0 }}>
        {filteredEnquiries.length === 0 ? (
          <div className="dash-empty">
            <svg
              className="dash-empty-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <p className="dash-empty-title">No enquiries found</p>
            <p className="dash-empty-desc">
              {search || statusFilter || reasonFilter
                ? "Try adjusting your search or filters."
                : "Enquiries submitted through the contact form will appear here."}
            </p>
          </div>
        ) : (
          <div className="dash-table-wrapper">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Company</th>
                  <th>Reason</th>
                  <th>Industry</th>
                  <th>Status</th>
                  <th>Date</th>
                  {isSuperAdmin && (
                    <th style={{ textAlign: "center" }}>Actions</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filteredEnquiries.map((enq) => (
                  <tr key={enq.id} onClick={() => setSelectedEnquiry(enq)}>
                    <td>{enq.name}</td>
                    <td>{enq.email}</td>
                    <td>{enq.company}</td>
                    <td>{enq.reason}</td>
                    <td>{enq.industry}</td>
                    <td>{getStatusBadge(enq.status)}</td>
                    <td>{formatDate(enq.created_at)}</td>
                    {isSuperAdmin && (
                      <td
                        style={{ textAlign: "center" }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className="dash-btn dash-btn-ghost dash-btn-sm"
                          onClick={() => setDeleteConfirm(enq.id)}
                          title="Delete enquiry"
                          style={{ color: "var(--dash-danger)" }}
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
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Panel */}
      {selectedEnquiry && (
        <>
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.4)",
              zIndex: 149,
            }}
            onClick={() => setSelectedEnquiry(null)}
          />
          <div className="dash-detail-panel">
            <div className="dash-detail-header">
              <h3 style={{ fontSize: "1rem", fontWeight: 600 }}>
                Enquiry Details
              </h3>
              <button
                className="dash-btn dash-btn-ghost"
                onClick={() => setSelectedEnquiry(null)}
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
            <div className="dash-detail-body">
              <div className="dash-detail-field">
                <div className="dash-detail-label">Full Name</div>
                <div className="dash-detail-value">{selectedEnquiry.name}</div>
              </div>
              <div className="dash-detail-field">
                <div className="dash-detail-label">Email</div>
                <div className="dash-detail-value">
                  <a
                    href={`mailto:${selectedEnquiry.email}`}
                    style={{
                      color: "var(--dash-accent)",
                      textDecoration: "none",
                    }}
                  >
                    {selectedEnquiry.email}
                  </a>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Company</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.company || "—"}
                  </div>
                </div>
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Job Title</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.job_title || "—"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Country / Region</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.country || "—"}
                  </div>
                </div>
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Phone</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.phone || "—"}
                  </div>
                </div>
              </div>

              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid var(--dash-border)",
                  margin: "0.75rem 0 1.25rem",
                }}
              />

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Reason</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.reason || "—"}
                  </div>
                </div>
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Industry</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.industry || "—"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Assets / Sites</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.assets || "—"}
                  </div>
                </div>
                <div className="dash-detail-field">
                  <div className="dash-detail-label">Data Method</div>
                  <div className="dash-detail-value">
                    {selectedEnquiry.data_method || "—"}
                  </div>
                </div>
              </div>

              <div className="dash-detail-field">
                <div className="dash-detail-label">Message</div>
                <div
                  className="dash-detail-value"
                  style={{
                    background: "rgba(0,0,0,0.15)",
                    borderRadius: "var(--dash-radius-sm)",
                    padding: "0.75rem",
                    whiteSpace: "pre-wrap",
                    minHeight: 60,
                  }}
                >
                  {selectedEnquiry.message || "No message provided."}
                </div>
              </div>

              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid var(--dash-border)",
                  margin: "0.75rem 0 1.25rem",
                }}
              />

              <div className="dash-detail-field">
                <div className="dash-detail-label">Status</div>
                {isSuperAdmin ? (
                  <select
                    className="dash-select"
                    value={selectedEnquiry.status}
                    onChange={(e) =>
                      handleStatusChange(selectedEnquiry.id, e.target.value)
                    }
                    style={{ maxWidth: 200 }}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  getStatusBadge(selectedEnquiry.status)
                )}
              </div>

              <div className="dash-detail-field">
                <div className="dash-detail-label">Submitted</div>
                <div className="dash-detail-value">
                  {formatDate(selectedEnquiry.created_at)}
                </div>
              </div>

              {isSuperAdmin && (
                <div style={{ marginTop: "1.5rem" }}>
                  <button
                    className="dash-btn dash-btn-danger dash-btn-sm"
                    onClick={() => setDeleteConfirm(selectedEnquiry.id)}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      style={{ width: 14, height: 14 }}
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Delete Enquiry
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div
          className="dash-modal-overlay"
          onClick={() => setDeleteConfirm(null)}
        >
          <div className="dash-modal" onClick={(e) => e.stopPropagation()}>
            <div className="dash-modal-header">
              <h3 className="dash-modal-title">Delete Enquiry</h3>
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
                Are you sure you want to delete this enquiry? This action cannot
                be undone.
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
                onClick={() => handleDelete(deleteConfirm)}
              >
                Delete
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
