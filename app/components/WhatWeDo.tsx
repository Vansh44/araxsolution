"use client";

import React from "react";
import {
  ClipboardList,
  Wrench,
  FolderOpen,
  Zap,
  LucideIcon,
  Droplets,
  Sun,
  HardHat,
} from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  desc: string;
  points: string[];
}

interface Sector {
  icon: LucideIcon;
  label: string;
}

const services: Service[] = [
  {
    icon: ClipboardList,
    title: "Project Management & Coordination",
    desc: "End-to-end delivery for SCADA, control, and telemetry projects.",
    points: [
      "Planning, scheduling & progress tracking",
      "Risk, issue & change management",
      "Vendor & subcontractor coordination",
      "Stakeholder communication & reporting",
    ],
  },
  {
    icon: Wrench,
    title: "Maintenance & Operational Support",
    desc: "SCADA and control systems support keeping your operations running.",
    points: [
      "Maintenance coordination & field support",
      "Incident tracking & resolution",
      "Asset & performance reporting",
      "Power BI, Excel & SCADA dashboards",
    ],
  },
  {
    icon: FolderOpen,
    title: "Administrative & Document Control",
    desc: "Structured document governance and records management.",
    points: [
      "Document control & records management",
      "Compliance tracking & governance",
      "Invoice & timesheet administration",
      "Project documentation preparation",
    ],
  },
  {
    icon: Zap,
    title: "Automation & Process Improvement",
    desc: "Smarter workflows and system enhancements for lasting efficiency.",
    points: [
      "Workflow automation development",
      "Process optimisation & efficiency",
      "System enhancement coordination",
      "Integration & upgrade support",
    ],
  },
];

const sectors: Sector[] = [
  { icon: Droplets, label: "Water & Wastewater" },
  { icon: Sun, label: "Power & Renewable Energy" },
  { icon: HardHat, label: "Mining & Resources" },
];

export default function WhatWeDo() {
  return (
    <section
      id="what-we-do"
      style={{ padding: "5rem 3rem", background: "var(--navy)" }}
    >
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <Eyebrow>Our Services</Eyebrow>

        {/* Intro */}
        <div
          className="what-intro"
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: "4rem",
            alignItems: "end",
            marginBottom: "3.5rem",
          }}
        >
          <h2
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
              letterSpacing: "-0.01em",
              lineHeight: 1.2,
            }}
          >
            Services built around delivery pressure, technical accuracy, and
            clean coordination.
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.92rem",
              lineHeight: 1.75,
            }}
          >
            Our work spans project coordination, operational support, document
            control, and automation services to support business and compliance
            requirements across critical infrastructure sectors.
          </p>
        </div>

        {/* Service Cards */}
        <div
          className="service-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1rem",
            marginBottom: "2rem",
          }}
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <article
                key={service.title}
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "1.6rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  transition:
                    "border-color 0.22s, background 0.22s, transform 0.2s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--accent-border)";
                  el.style.background = "rgba(255,255,255,0.04)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "var(--border)";
                  el.style.background = "rgba(255,255,255,0.025)";
                  el.style.transform = "translateY(0)";
                }}
              >
                {/* Ghost number */}
                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    bottom: "-0.8rem",
                    right: "0.8rem",
                    fontFamily: "var(--font-display)",
                    fontSize: "5rem",
                    color: "rgba(255,255,255,0.022)",
                    lineHeight: 1,
                    userSelect: "none",
                    pointerEvents: "none",
                  }}
                >
                  0{index + 1}
                </span>

                {/* Icon */}
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "10px",
                    background: "rgba(0,200,160,0.1)",
                    border: "1px solid var(--accent-border)",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <IconComponent
                    size={20}
                    color="var(--accent)"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Text */}
                <div>
                  <p
                    style={{
                      color: "var(--accent)",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: "0.4rem",
                    }}
                  >
                    0{index + 1}
                  </p>
                  <h3
                    style={{
                      color: "var(--white)",
                      fontSize: "0.93rem",
                      fontWeight: 600,
                      lineHeight: 1.35,
                      marginBottom: "0.5rem",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.79rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {service.desc}
                  </p>
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: "var(--border)" }} />

                {/* Points */}
                <ul
                  style={{
                    listStyle: "none",
                    margin: 0,
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                  }}
                >
                  {service.points.map((pt) => (
                    <li
                      key={pt}
                      style={{
                        fontSize: "0.76rem",
                        color: "var(--text-primary)",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.5rem",
                        lineHeight: 1.45,
                      }}
                    >
                      <span
                        style={{
                          color: "var(--accent)",
                          fontSize: "0.6rem",
                          marginTop: "0.28rem",
                          flexShrink: 0,
                        }}
                      >
                        ▸
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Sectors */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.7rem",
            paddingTop: "0.5rem",
          }}
        >
          <span
            style={{
              fontSize: "0.72rem",
              color: "var(--text-faint)",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              marginRight: "0.3rem",
            }}
          >
            Sectors
          </span>
          {sectors.map((s) => {
            const SectorIcon = s.icon;
            return (
              <span
                key={s.label}
                style={{
                  border: "1px solid var(--border-hover)",
                  borderRadius: "999px",
                  color: "var(--text-primary)",
                  fontSize: "0.76rem",
                  padding: "0.4rem 0.9rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <SectorIcon
                  size={13}
                  color="var(--accent)"
                  strokeWidth={1.75}
                />
                {s.label}
              </span>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .service-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 760px) {
          .what-intro { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .service-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        color: "var(--accent)",
        fontSize: "0.68rem",
        fontWeight: 600,
        letterSpacing: "0.18em",
        marginBottom: "0.75rem",
        textTransform: "uppercase",
      }}
    >
      {children}
    </p>
  );
}