"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase/client";
import "./dashboard.css";

interface Profile {
  id: string;
  email: string;
  full_name: string;
  role: "superadmin" | "admin";
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Skip layout chrome for login, setup, change-password, and accept-invite pages
  const isAuthPage =
    pathname === "/dashboard/login" ||
    pathname === "/dashboard/setup" ||
    pathname === "/dashboard/change-password" ||
    pathname === "/dashboard/accept-invite" ||
    pathname === "/dashboard/forgot-password";

  useEffect(() => {
    if (isAuthPage) {
      return;
    }

    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/dashboard/login");
        return;
      }

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profileData) {
        setProfile(profileData as Profile);
      }
      setLoading(false);
    }

    loadProfile();
  }, [isAuthPage, router, supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/dashboard/login");
  };

  if (isAuthPage) {
    return <div className="dashboard-root">{children}</div>;
  }

  if (loading) {
    return (
      <div className="dashboard-root">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            width: "100%",
          }}
        >
          <div className="dash-spinner" style={{ width: 32, height: 32 }} />
        </div>
      </div>
    );
  }

  const navItems = [
    {
      label: "Overview",
      href: "/dashboard",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      label: "Enquiries",
      href: "/dashboard/enquiries",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
  ];

  if (profile?.role === "superadmin") {
    navItems.push({
      label: "User Management",
      href: "/dashboard/users",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    });
  }

  const getPageTitle = () => {
    if (pathname === "/dashboard") return "Overview";
    if (pathname === "/dashboard/enquiries") return "Enquiries";
    if (pathname === "/dashboard/users") return "User Management";
    return "Dashboard";
  };

  const initials = profile?.full_name
    ? profile.full_name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  return (
    <div className="dashboard-root">
      {/* Sidebar Overlay for mobile */}
      <div
        className={`dash-sidebar-overlay ${sidebarOpen ? "visible" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`dash-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="dash-sidebar-header">
          <div className="dash-sidebar-logo">AX</div>
          <div>
            <div className="dash-sidebar-title">ARAX</div>
            <div className="dash-sidebar-subtitle">Dashboard</div>
          </div>
        </div>

        <nav className="dash-sidebar-nav">
          <div className="dash-nav-section-label">Main</div>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`dash-nav-item ${pathname === item.href ? "active" : ""}`}
              onClick={() => setSidebarOpen(false)}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>

        <div className="dash-sidebar-footer">
          <div className="dash-user-info">
            <div className="dash-user-avatar">{initials}</div>
            <div className="dash-user-details">
              <div className="dash-user-name">
                {profile?.full_name || "User"}
              </div>
              <div className="dash-user-role">{profile?.role || ""}</div>
            </div>
          </div>
          <a
            href="/dashboard/change-password"
            className="dash-nav-item"
            style={{ marginTop: "1rem" }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: 18, height: 18 }}
            >
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Change Password
          </a>
          <button
            className="dash-nav-item"
            onClick={handleLogout}
            style={{ marginTop: "0.5rem", color: "var(--dash-danger)" }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ width: 18, height: 18 }}
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="dash-main">
        <header className="dash-topbar">
          <div
            style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          >
            <button
              className="dash-mobile-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle sidebar"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{ width: 20, height: 20 }}
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <h1 className="dash-topbar-title">{getPageTitle()}</h1>
          </div>
          <div className="dash-topbar-actions">
            <span
              className={`dash-badge ${profile?.role === "superadmin" ? "dash-badge-superadmin" : "dash-badge-admin"}`}
            >
              {profile?.role}
            </span>
          </div>
        </header>

        <div className="dash-content">{children}</div>
      </main>
    </div>
  );
}
