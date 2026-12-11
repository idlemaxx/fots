import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fots.idlemaxx.world"),
  title: "FOTS",
  description: "The Forest of the Scavenger. The story, the pages and the machines.",
  applicationName: "FOTS",
  alternates: { canonical: "/" },
  openGraph: {
    title: "FOTS",
    description: "The Forest of the Scavenger. The story, the pages and the machines.",
    url: "https://fots.idlemaxx.world",
    siteName: "FOTS",
    type: "website",
    images: [{ url: "/story/forest.jpg" }],
  },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
