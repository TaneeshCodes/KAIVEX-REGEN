import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Kaivex — AI, Web & App Development",
  description:
    "Kaivex builds AI and machine learning products, web platforms, mobile apps, computer vision systems, and custom software.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#DCEAF5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body id="top">
        {children}
        <noscript>
          <style>{`
            [data-reveal] { opacity: 1 !important; transform: none !important; filter: none !important; }
            .nav-links { display: flex !important; }
            .mobile-nav-toggle { display: none !important; }
          `}</style>
        </noscript>
      </body>
    </html>
  );
}
