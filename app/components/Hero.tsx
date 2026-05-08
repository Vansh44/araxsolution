"use client";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        alignItems: "center",
        display: "flex",
        minHeight: "100vh",
        overflow: "hidden",
        padding: "9rem 3rem 6rem",
        position: "relative",
      }}
    >
      <div
        aria-hidden
        style={{
          background:
            "linear-gradient(120deg, rgba(0,184,156,0.08), transparent 34%), repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 112px)",
          inset: 0,
          pointerEvents: "none",
          position: "absolute",
        }}
      />

      <div
        className="hero-grid"
        style={{
          alignItems: "center",
          display: "grid",
          gap: "5rem",
          gridTemplateColumns: "1fr 1fr",
          margin: "0 auto",
          maxWidth: 1080,
          position: "relative",
          width: "100%",
        }}
      >
        <div>
          <p
            className="animate-fade-up delay-100"
            style={{
              alignItems: "center",
              color: "var(--accent)",
              display: "flex",
              fontSize: "0.7rem",
              fontWeight: 600,
              gap: "0.7rem",
              letterSpacing: "0.2em",
              marginBottom: "1.4rem",
              textTransform: "uppercase",
            }}
          >
            <span className="pulse-dot" />
            Australian-Based · SCADA · Control · Telemetry
          </p>

          <h1
            className="animate-fade-up delay-200"
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 4.5vw, 4rem)",
              letterSpacing: "-0.015em",
              lineHeight: 1.08,
              marginBottom: "1.6rem",
            }}
          >
            Simplifying
            <br />
            <em style={{ color: "var(--accent)", fontStyle: "italic" }}>
              Complexity.
            </em>
            <br />
            Delivering Results.
          </h1>

          <p
            className="animate-fade-up delay-300"
            style={{
              color: "var(--text-muted)",
              fontSize: "0.95rem",
              lineHeight: 1.8,
              marginBottom: "2.5rem",
              maxWidth: 420,
            }}
          >
            ARAX Solutions Trust helps clients simplify complex project,
            automation, SCADA, control, and telemetry environments with
            practical coordination, technical support, and reliable delivery.
          </p>

          <div
            className="animate-fade-up delay-400"
            style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}
          >
            <HeroButton href="/pages/what-we-do" primary>
              What We Do →
            </HeroButton>
            <HeroButton href="/pages/who-we-are">Who We Are</HeroButton>
          </div>
        </div>

        <div
          className="animate-fade-up delay-300"
          style={{
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "1fr 1fr",
          }}
        >
          <StatCard
            icon="AU"
            label="Australian-based service provider"
            num="100%"
          />
          <StatCard
            icon="IN"
            label="Water, wastewater, power, and mining sectors"
            num="4"
          />
          <div
            style={{
              background: "var(--accent-dim)",
              border: "1px solid var(--accent-border)",
              borderRadius: "10px",
              gridColumn: "span 2",
              padding: "1.6rem",
            }}
          >
            <div
              style={{
                color: "var(--accent)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                marginBottom: "0.6rem",
              }}
            >
              FOCUS
            </div>
            <div
              style={{
                color: "var(--white)",
                fontFamily: "var(--font-display)",
                fontSize: "1.8rem",
                lineHeight: 1,
                marginBottom: "0.4rem",
              }}
            >
              Simplifying{" "}
              <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
                Complexity.
              </span>
            </div>
            <div
              style={{
                color: "var(--text-muted)",
                fontSize: "0.78rem",
                lineHeight: 1.5,
              }}
            >
              Project clarity · Operational continuity · High-quality results
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}

function HeroButton({
  children,
  href,
  primary = false,
}: {
  children: React.ReactNode;
  href: string;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      style={{
        background: primary ? "var(--accent)" : "transparent",
        border: primary ? "none" : "1px solid var(--border-hover)",
        borderRadius: "3px",
        color: primary ? "var(--navy)" : "var(--text-primary)",
        fontSize: "0.85rem",
        fontWeight: primary ? 600 : 500,
        letterSpacing: "0.04em",
        padding: "0.8rem 1.8rem",
        textDecoration: "none",
      }}
    >
      {children}
    </a>
  );
}

function StatCard({
  icon,
  label,
  num,
}: {
  icon: string;
  label: string;
  num: string;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "1.4rem",
      }}
    >
      <div
        style={{
          color: "var(--accent)",
          fontSize: "0.72rem",
          fontWeight: 700,
          letterSpacing: "0.14em",
          marginBottom: "0.7rem",
        }}
      >
        {icon}
      </div>
      <div
        style={{
          color: "var(--white)",
          fontFamily: "var(--font-display)",
          fontSize: "1.65rem",
          lineHeight: 1,
          marginBottom: "0.5rem",
        }}
      >
        {num}
      </div>
      <p
        style={{
          color: "var(--text-muted)",
          fontSize: "0.78rem",
          lineHeight: 1.5,
        }}
      >
        {label}
      </p>
    </div>
  );
}
