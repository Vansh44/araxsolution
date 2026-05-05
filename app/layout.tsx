import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARAX Solutions Trust — Simplifying Complexity. Delivering Results.",
  description:
    "Australia-led project management, automation, SCADA, control systems, and technical support engagements. Structured delivery, scalable execution.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
