"use client";
export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "9rem 3rem 6rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background radial glows */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 55% 60% at 65% 45%, rgba(0,184,156,0.06) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 15% 75%, rgba(22,36,52,0.6) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "5rem",
          alignItems: "center",
          position: "relative",
        }}
        className="hero-grid"
      >
        {/* Left */}
        <div>
          <p
            className="animate-fade-up delay-100"
            style={{
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1.4rem",
              display: "flex",
              alignItems: "center",
              gap: "0.7rem",
            }}
          >
            <span className="pulse-dot" />
            Australia-Led · Globally Capable
          </p>

          <h1
            className="animate-fade-up delay-200"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.6rem, 4.5vw, 4rem)",
              lineHeight: 1.08,
              color: "var(--white)",
              letterSpacing: "-0.015em",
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
              fontSize: "0.95rem",
              color: "var(--text-muted)",
              maxWidth: 420,
              marginBottom: "2.5rem",
              lineHeight: 1.8,
            }}
          >
            ARAX Solutions Trust operates a structured, Australia-led delivery
            model across project management, automation, SCADA, control systems,
            and technical support engagements.
          </p>

          <div
            className="animate-fade-up delay-400"
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a
              href="#model"
              style={{
                background: "var(--accent)",
                color: "var(--navy)",
                padding: "0.8rem 1.8rem",
                borderRadius: "3px",
                fontWeight: 600,
                fontSize: "0.85rem",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "opacity 0.2s, transform 0.15s",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "0.88";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "1";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(0)";
              }}
            >
              Our Delivery Model →
            </a>
            <a
              href="#challenges"
              style={{
                border: "1px solid var(--border-hover)",
                color: "var(--text-primary)",
                padding: "0.8rem 1.8rem",
                borderRadius: "3px",
                fontWeight: 500,
                fontSize: "0.85rem",
                textDecoration: "none",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--accent-border)";
                (e.currentTarget as HTMLElement).style.background =
                  "var(--accent-dim)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border-hover)";
                (e.currentTarget as HTMLElement).style.background =
                  "transparent";
              }}
            >
              See How We Help
            </a>
          </div>
        </div>

        {/* Right — stat grid */}
        <div
          className="animate-fade-up delay-300"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          {[
            {
              num: "100%",
              label: "Australia-led client engagement & governance",
              icon: "🇦🇺",
            },
            {
              num: "3+",
              label: "Flexible engagement models available",
              icon: "⚙",
            },
          ].map((s) => (
            <StatCard key={s.num} {...s} />
          ))}
          <div
            style={{
              gridColumn: "span 2",
              background: "var(--accent-dim)",
              border: "1px solid var(--accent-border)",
              borderRadius: "10px",
              padding: "1.6rem",
            }}
          >
            <div style={{ fontSize: "1.2rem", marginBottom: "0.6rem" }}>🎯</div>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.8rem",
                color: "var(--white)",
                lineHeight: 1,
                marginBottom: "0.4rem",
              }}
            >
              One{" "}
              <span style={{ color: "var(--accent)", fontStyle: "italic" }}>
                Model.
              </span>
            </div>
            <div
              style={{
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                lineHeight: 1.5,
              }}
            >
              Local accountability · Scalable execution · Consistent quality
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
      `}</style>
    </section>
  );
}

function StatCard({
  num,
  label,
  icon,
}: {
  num: string;
  label: string;
  icon: string;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "1.4rem",
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "var(--accent-border)";
        (e.currentTarget as HTMLElement).style.background = "var(--accent-dim)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLElement).style.background =
          "rgba(255,255,255,0.03)";
      }}
    >
      <div style={{ fontSize: "1.3rem", marginBottom: "0.7rem" }}>{icon}</div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "2.2rem",
          color: "var(--white)",
          lineHeight: 1,
          marginBottom: "0.35rem",
        }}
      >
        {num}
      </div>
      <div
        style={{
          fontSize: "0.77rem",
          color: "var(--text-muted)",
          lineHeight: 1.45,
        }}
      >
        {label}
      </div>
    </div>
  );
}
