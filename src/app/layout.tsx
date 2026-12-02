import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Getting Started with AI at Work | AI Learning Portal & Starter Skills",
  description:
    "A zero-login AI at Work Learning Portal for staff, builders, and leaders: guided courses from Client to Director, 19 office workshops, governance guides, and a curated external Learning Hub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
