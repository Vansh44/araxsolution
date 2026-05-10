"use client";

import React, { useState, useEffect } from "react";
import { createClient } from "@/app/lib/supabase/client";

interface Enquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  reason: string;
  status: string;
  created_at: string;
}

interface Stats {
  total: number;
  newCount: number;
  thisWeek: number;
  inProgress: number;
}

export default function DashboardHome() {
  const supabase = createClient();
  const [stats, setStats] = useState<Stats>({
    total: 0,
    newCount: 0,
    thisWeek: 0,
    inProgress: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      // Fetch all enquiries for stats
      const { data: enquiries, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Failed to load enquiries:", error);
        setLoading(false);
        return;
      }

      const all = (enquiries || []) as Enquiry[];
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

      setStats({
        total: all.length,
        newCount: all.filter((e) => e.status === "new").length,
        thisWeek: all.filter((e) => new Date(e.created_at) >= weekAgo).length,
        inProgress: all.filter((e) => e.status === "in_progress").length,
      });

      setRecentEnquiries(all.slice(0, 5));
      setLoading(false);
    }

    loadData();
  }, [supabase]);

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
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
      {/* Stats Grid */}
      <div className="dash-stats-grid">
        <div className="dash-stat-card">
          <span className="dash-stat-label">Total Enquiries</span>
          <span className="dash-stat-value">{stats.total}</span>
        </div>
        <div className="dash-stat-card">
          <span className="dash-stat-label">New</span>
          <span
            className="dash-stat-value"
            style={{ color: "var(--dash-accent)" }}
          >
            {stats.newCount}
          </span>
        </div>
        <div className="dash-stat-card">
          <span className="dash-stat-label">This Week</span>
          <span className="dash-stat-value">{stats.thisWeek}</span>
        </div>
        <div className="dash-stat-card">
          <span className="dash-stat-label">In Progress</span>
          <span
            className="dash-stat-value"
            style={{ color: "var(--dash-warning)" }}
          >
            {stats.inProgress}
          </span>
        </div>
      </div>

      {/* Recent Enquiries */}
      <div className="dash-card">
        <div className="dash-section-header">
          <h2 className="dash-section-title">Recent Enquiries</h2>
          <a
            href="/dashboard/enquiries"
            className="dash-btn dash-btn-secondary dash-btn-sm"
            style={{ textDecoration: "none" }}
          >
            View All →
          </a>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="dash-empty">
            <svg
              className="dash-empty-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <p className="dash-empty-title">No enquiries yet</p>
            <p className="dash-empty-desc">
              Enquiries submitted through the contact form will appear here.
            </p>
          </div>
        ) : (
          <div className="dash-table-wrapper">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Company</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentEnquiries.map((enq) => (
                  <tr
                    key={enq.id}
                    onClick={() =>
                      (window.location.href = "/dashboard/enquiries")
                    }
                  >
                    <td>{enq.name}</td>
                    <td>{enq.company}</td>
                    <td>{enq.reason}</td>
                    <td>{getStatusBadge(enq.status)}</td>
                    <td>{formatDate(enq.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
