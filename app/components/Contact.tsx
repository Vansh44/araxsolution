"use client";

import React, { useState } from "react";

const contactItems = [
  {
    label: "Legal entity",
    value: "ARAX Holdings Pty Ltd ATF ARAX Solutions Trust",
  },
  { label: "ABN", value: "72 524 382 619" },
  {
    label: "Focus",
    value:
      "Project management, automation, SCADA, control, and telemetry support",
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Submission failed");

      setSubmitStatus("success");
      form.reset();
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      style={{ background: "var(--navy-mid)", padding: "5rem 3rem" }}
    >
      <div style={{ margin: "0 auto", maxWidth: 1080 }}>
        <div style={{ marginBottom: "4rem" }}>
          <Eyebrow>Contact Us</Eyebrow>
          <h2
            style={{
              color: "var(--white)",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.9rem, 3vw, 2.7rem)",
              marginBottom: "1rem",
            }}
          >
            Start with the project, system, or delivery challenge.
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.95rem",
              lineHeight: 1.75,
              maxWidth: 600,
            }}
          >
            Share what you are trying to deliver, where capability is stretched,
            and what needs clearer coordination. ARAX can help shape the right
            support model from there.
          </p>
        </div>

        <div
          className="contact-grid"
          style={{
            alignItems: "start",
            display: "grid",
            gap: "4rem",
            gridTemplateColumns: "1.2fr 0.8fr",
          }}
        >
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "2.5rem",
            }}
          >
            <div
              style={{
                display: "grid",
                gap: "1.5rem",
                gridTemplateColumns: "1fr 1fr",
                marginBottom: "1.5rem",
              }}
              className="form-row"
            >
              <Input label="Full Name *" name="name" required />
              <Input label="Work Email *" name="email" type="email" required />
            </div>

            <div
              style={{
                display: "grid",
                gap: "1.5rem",
                gridTemplateColumns: "1fr 1fr",
                marginBottom: "1.5rem",
              }}
              className="form-row"
            >
              <Input label="Company / Organisation *" name="company" required />
              <Input label="Job Title / Role *" name="jobTitle" required />
            </div>

            <div
              style={{
                display: "grid",
                gap: "1.5rem",
                gridTemplateColumns: "1fr 1fr",
                marginBottom: "1.5rem",
              }}
              className="form-row"
            >
              <Input label="Country / Region *" name="country" required />
              <Input label="Phone Number (Optional)" name="phone" type="tel" />
            </div>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid var(--border)",
                margin: "2rem 0",
              }}
            />

            <div style={{ marginBottom: "1.5rem" }}>
              <Select label="Reason for Contact *" name="reason" required>
                <option value="">Select a reason...</option>
                <option value="learn">Learn about ARAX</option>
                <option value="demo">Request a Demo</option>
                <option value="pricing">Pricing Inquiry</option>
                <option value="partnership">Partnership</option>
                <option value="technical">Technical Question</option>
                <option value="other">Other</option>
              </Select>
            </div>

            <div
              style={{
                display: "grid",
                gap: "1.5rem",
                gridTemplateColumns: "1fr 1fr",
                marginBottom: "1.5rem",
              }}
              className="form-row"
            >
              <Select label="Industry / Sector *" name="industry" required>
                <option value="">Select industry...</option>
                <option value="water">Water & Wastewater</option>
                <option value="electrical">Electrical</option>
                <option value="gas">Gas</option>
                <option value="mining">Mining</option>
                <option value="other">Other</option>
              </Select>
              <Select label="Number of Assets / Sites" name="assets">
                <option value="">Select size...</option>
                <option value="1-10">1–10</option>
                <option value="11-50">11–50</option>
                <option value="50+">50+</option>
              </Select>
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <Select label="Current Data Method" name="dataMethod">
                <option value="">Select method...</option>
                <option value="manual">Manual spreadsheets</option>
                <option value="scada">Existing SCADA software</option>
                <option value="other">Other</option>
              </Select>
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <label
                style={{
                  display: "block",
                  color: "var(--text-primary)",
                  fontSize: "0.85rem",
                  marginBottom: "0.5rem",
                }}
              >
                Message / Additional Details
              </label>
              <textarea
                name="message"
                rows={5}
                style={{
                  width: "100%",
                  background: "rgba(0,0,0,0.2)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  color: "var(--white)",
                  padding: "0.8rem",
                  fontSize: "0.9rem",
                  fontFamily: "inherit",
                  resize: "vertical",
                  outline: "none",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                width: "100%",
                background: "var(--accent)",
                border: "none",
                borderRadius: "4px",
                color: "var(--navy)",
                fontSize: "0.9rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                padding: "1rem",
                textTransform: "uppercase",
                cursor: isSubmitting ? "not-allowed" : "pointer",
                opacity: isSubmitting ? 0.7 : 1,
                transition: "opacity 0.2s",
              }}
            >
              {isSubmitting ? "Sending..." : "Submit Inquiry"}
            </button>

            {submitStatus === "success" && (
              <p
                style={{
                  color: "#22c55e",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  marginTop: "1rem",
                  textAlign: "center",
                }}
              >
                ✓ Thank you! Your inquiry has been received.
              </p>
            )}
            {submitStatus === "error" && (
              <p
                style={{
                  color: "#ef4444",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  marginTop: "1rem",
                  textAlign: "center",
                }}
              >
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>

          {/* Details Sidebar */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <div
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid var(--border)",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              {contactItems.map((item, index) => (
                <div
                  key={item.label}
                  style={{
                    borderTop: index === 0 ? "none" : "1px solid var(--border)",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <p
                    style={{
                      color: "var(--text-faint)",
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      marginBottom: "0.35rem",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.label}
                  </p>
                  <p
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "0.9rem",
                      lineHeight: 1.55,
                    }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <div
              style={{
                padding: "1rem 1.5rem",
                background: "var(--accent-dim)",
                border: "1px solid var(--accent-border)",
                borderRadius: "10px",
              }}
            >
              <p
                style={{
                  color: "var(--accent)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  marginBottom: "0.4rem",
                }}
              >
                Why Work Email?
              </p>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.8rem",
                  lineHeight: 1.5,
                }}
              >
                We ask for your professional email to ensure we route your
                inquiry to the right specialist immediately, saving time for
                everyone.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
        @media (max-width: 600px) {
          .form-row { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
      `}</style>
    </section>
  );
}

interface InputProps {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}

function Input({ label, name, type = "text", required = false }: InputProps) {
  return (
    <div>
      <label
        style={{
          display: "block",
          color: "var(--text-primary)",
          fontSize: "0.85rem",
          marginBottom: "0.5rem",
        }}
      >
        {label}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        style={{
          width: "100%",
          background: "rgba(0,0,0,0.2)",
          border: "1px solid var(--border)",
          borderRadius: "6px",
          color: "var(--white)",
          padding: "0.8rem",
          fontSize: "0.9rem",
          outline: "none",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
      />
    </div>
  );
}

interface SelectProps {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
}

function Select({ label, name, required = false, children }: SelectProps) {
  return (
    <div>
      <label
        style={{
          display: "block",
          color: "var(--text-primary)",
          fontSize: "0.85rem",
          marginBottom: "0.5rem",
        }}
      >
        {label}
      </label>
      <select
        name={name}
        required={required}
        style={{
          width: "100%",
          background: "rgba(0,0,0,0.2)",
          border: "1px solid var(--border)",
          borderRadius: "6px",
          color: "var(--white)",
          padding: "0.8rem",
          fontSize: "0.9rem",
          outline: "none",
          appearance: "none",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--accent)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
      >
        {children}
      </select>
    </div>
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
