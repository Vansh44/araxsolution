import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://araxsolution.com"),

  title: {
    default:
      "ARAX Solutions Trust - Simplifying Complexity. Delivering Results.",
    template: "%s | ARAX Solutions Trust",
  },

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
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
