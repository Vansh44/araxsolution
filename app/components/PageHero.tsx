"use client";

import React from "react";

interface PageHeroProps {
  title: string;
  subtitle?: React.ReactNode;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section
      style={{
        padding: "10rem 3rem 5rem",
        background: "var(--navy)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden
        style={{
          background:
            "linear-gradient(120deg, rgba(0,184,156,0.06), transparent 34%), repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 112px)",
          inset: 0,
          pointerEvents: "none",
          position: "absolute",
        }}
      />
      <div style={{ maxWidth: 1080, margin: "0 auto", position: "relative" }}>
        <h1
          className="animate-fade-up delay-100"
          style={{
            color: "var(--white)",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.4rem, 4vw, 3.6rem)",
            letterSpacing: "-0.015em",
            lineHeight: 1.1,
            marginBottom: "1.2rem",
            maxWidth: 800,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="animate-fade-up delay-200"
            style={{
              color: "var(--text-muted)",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              maxWidth: 700,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
