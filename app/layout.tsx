import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import LayoutShell from "./components/LayoutShell";
import { site } from "./lib/site";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const description =
  "Australia-led project management, automation, SCADA, control systems, and technical support engagements. Structured delivery, scalable execution.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: `${site.name} - ${site.tagline}`,
    template: `%s | ${site.name}`,
  },

  description,

  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_AU",
    title: `${site.name} - ${site.tagline}`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1b2a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className={plexSans.variable}>
      <body>
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
