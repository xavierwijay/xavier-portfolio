import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { Navigation } from "../components/Navigation";
import { Motion } from "../components/Motion";
import { site } from "../lib/content";
import "lenis/dist/lenis.css";
import "./globals.css";

export const viewport: Viewport = {
  viewportFit: "cover",
  width: "device-width",
  initialScale: 1,
};

const title = `${site.fullName} — Freelance ${site.role}`;
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.fullName}` },
  description: site.description,
  openGraph: {
    title,
    description: site.description,
    siteName: site.fullName,
    type: "website",
    images: ["/social.jpg"],
  },
  twitter: { card: "summary_large_image", images: ["/social.jpg"] },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navigation />
        {children}
        <Motion />
      </body>
    </html>
  );
}
