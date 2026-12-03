"use client";

import React, { useState } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { site } from "../lib/site";

const contactItems = [
  { label: "Location", value: site.location },
  { label: "Legal entity", value: site.legal },
  { label: "ABN", value: site.abn },
];

const focusAreas = [
  "SCADA",
  "Project Management",
  "Automation",
  "Process Improvement",
  "Document Control",
  "Telemetry Support",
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
    <section id="contact" className="contact-page">
      <div className="container contact-layout">
        <div className="contact-head animate-fade-up">
          <p className="eyebrow">Contact Us</p>
          <h1 className="page-intro__title">
            Let&apos;s build something reliable together.
          </h1>
          <p className="lead">
            Share your goals, challenges, and coordination needs. ARAX can help
            find the right support.
          </p>
        </div>

        <form
          className="contact-form animate-fade-up delay-100"
          onSubmit={handleSubmit}
        >
          <h2 className="contact-form__title">
            Start with the project, system, or delivery challenge.
          </h2>

          <div className="form-row">
            <Input label="Full Name *" name="name" required />
            <Input label="Work Email *" name="email" type="email" required />
          </div>

          <div className="form-row">
            <Input label="Company / Organisation *" name="company" required />
            <Input label="Job Title / Role *" name="jobTitle" required />
          </div>

          <div className="form-row">
            <Input label="Country / Region *" name="country" required />
            <Input label="Phone Number (Optional)" name="phone" type="tel" />
          </div>

          <div className="form-row">
            <Select label="Reason for Contact *" name="reason" required>
              <option value="">Select a reason...</option>
              <option value="learn">Learn about ARAX</option>
              <option value="demo">Request a Demo</option>
              <option value="pricing">Pricing Inquiry</option>
              <option value="partnership">Partnership</option>
              <option value="technical">Technical Question</option>
              <option value="other">Other</option>
            </Select>
            <Select label="Industry / Sector *" name="industry" required>
              <option value="">Select industry...</option>
              <option value="Water & Wastewater">Water & Wastewater</option>
              <option value="Power & Renewable">Power & Renewable</option>
              <option value="Mining">Mining</option>
              <option value="other">Other</option>
            </Select>
          </div>

          <div className="form-row">
            <Select label="Number of Assets / Sites" name="assets">
              <option value="">Select size...</option>
              <option value="1-10">1–10</option>
              <option value="11-50">11–50</option>
              <option value="50+">50+</option>
            </Select>
            <Select label="Current Data Method" name="dataMethod">
              <option value="">Select method...</option>
              <option value="manual">Manual spreadsheets</option>
              <option value="scada">Existing SCADA software</option>
              <option value="other">Other</option>
            </Select>
          </div>

          <div className="form-block field">
            <label htmlFor="contact-message">
              Message / Additional Details
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={3}
              className="textarea"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn--primary"
          >
            {isSubmitting ? "Sending..." : "Submit Inquiry"}
            {!isSubmitting && <ArrowRight size={16} strokeWidth={2} />}
          </button>

          {submitStatus === "success" && (
            <p className="form-status form-status--success" role="status">
              ✓ Thank you! Your inquiry has been received.
            </p>
          )}
          {submitStatus === "error" && (
            <p className="form-status form-status--error" role="alert">
              Something went wrong. Please try again or email us directly.
            </p>
          )}
        </form>

        <aside className="contact-details animate-fade-up delay-200">
          <a
            className="contact-line contact-line--light"
            href={site.phone.href}
          >
            <Phone size={18} strokeWidth={1.6} />
            {site.phone.label}
          </a>
          <a
            className="contact-line contact-line--light"
            href={site.email.href}
          >
            <Mail size={18} strokeWidth={1.6} />
            {site.email.label}
          </a>

          <div className="info-list">
            {contactItems.map((item) => (
              <div key={item.label} className="info-row">
                <p className="info-row__label">{item.label}</p>
                <p className="info-row__value">{item.value}</p>
              </div>
            ))}
            <div className="info-row">
              <p className="info-row__label">Focus</p>
              <ul className="info-row__value focus-list">
                {focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
            <div className="info-row">
              <p className="info-row__label">Why Work Email?</p>
              <p className="info-row__value">
                Please provide your work email so we can connect you with the
                right specialist.
              </p>
            </div>
          </div>
        </aside>
      </div>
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
  const id = `contact-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        className="input"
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
  const id = `contact-${name}`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} name={name} required={required} className="select">
        {children}
      </select>
    </div>
  );
}
