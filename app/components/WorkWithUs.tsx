"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Plug,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  LucideIcon,
} from "lucide-react";

interface WhyItem {
  icon: LucideIcon;
  title: string;
  desc: string;
}

const whyArax: WhyItem[] = [
  {
    icon: MapPin,
    title: "Local Accountability",
    desc: "Australia-led engagement with clear ownership and decision-making at every stage.",
  },
  {
    icon: Plug,
    title: "Rapid Integration",
    desc: "We embed quickly into your environment with minimal onboarding overhead.",
  },
  {
    icon: BookOpen,
    title: "Built-In Knowledge Transfer",
    desc: "Structured documentation and handover built into every engagement from day one.",
  },
  {
    icon: ShieldCheck,
    title: "Safety, Compliance & Quality",
    desc: "A strong focus on standards, governance, and doing things right the first time.",
  },
];

export default function WorkWithUs() {
  return (
    <section
      id="work-with-us"
      style={{ background: "var(--navy-mid)", padding: "5rem 3rem" }}
    >
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <div
          className="work-content"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          {/* Left — Why ARAX */}
          <div>
            <Eyebrow>Why ARAX</Eyebrow>
            <h2
              style={{
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
                letterSpacing: "-0.01em",
                marginBottom: "0.75rem",
                lineHeight: 1.2,
              }}
            >
              Partnering for success.
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.88rem",
                lineHeight: 1.75,
                marginBottom: "2rem",
              }}
            >
              We integrate into your environment, take ownership of delivery,
              and leave your team stronger than we found it.
            </p>

            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {whyArax.map((item) => {
                const IconComponent = item.icon;
                return (
                  <li
                    key={item.title}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "9px",
                        background: "rgba(0,200,160,0.1)",
                        border: "1px solid var(--accent-border)",
                        display: "grid",
                        placeItems: "center",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    >
                      <IconComponent
                        size={17}
                        color="var(--accent)"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <p
                        style={{
                          color: "var(--white)",
                          fontSize: "0.88rem",
                          fontWeight: 600,
                          margin: "0 0 0.2rem",
                        }}
                      >
                        {item.title}
                      </p>
                      <p
                        style={{
                          color: "var(--text-muted)",
                          fontSize: "0.8rem",
                          lineHeight: 1.6,
                          margin: 0,
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right — CTA Card */}
          <div
            style={{
              background: "rgba(0,200,160,0.05)",
              border: "1px solid var(--accent-border)",
              borderRadius: "14px",
              padding: "3rem 2.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Decorative glow blob */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: "-60px",
                right: "-60px",
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: "rgba(0,200,160,0.06)",
                pointerEvents: "none",
              }}
            />

            <div>
              <h3
                style={{
                  color: "var(--white)",
                  fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                  fontFamily: "var(--font-display)",
                  marginBottom: "0.75rem",
                  lineHeight: 1.3,
                }}
              >
                Ready to streamline your delivery?
              </h3>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.86rem",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                Whether you need end-to-end project execution or flexible
                resourcing, we are ready to assist. Tell us about your project
                and we will be in touch within one business day.
              </p>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", background: "var(--accent-border)" }} />

            {/* Contact details */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              <p
                style={{
                  fontSize: "0.72rem",
                  color: "var(--text-faint)",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  margin: 0,
                }}
              >
                Reach us directly
              </p>
              <p style={{ fontSize: "0.83rem", color: "var(--text-primary)", margin: 0 }}>
                📞 0469 034 414
              </p>
              <p style={{ fontSize: "0.83rem", color: "var(--text-primary)", margin: 0 }}>
                ✉️ ashu@araxsolution.com
              </p>
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                background: "var(--accent)",
                borderRadius: "8px",
                color: "var(--navy)",
                fontSize: "0.85rem",
                fontWeight: 700,
                letterSpacing: "0.04em",
                padding: "0.95rem 2rem",
                textDecoration: "none",
                transition: "opacity 0.2s, transform 0.15s",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.opacity = "0.9";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
              }}
            >
              Tell us about your project
              <ArrowRight size={16} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .work-content { grid-template-columns: 1fr !important; gap: 3rem !important; }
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