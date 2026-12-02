import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Getting Started with AI at Work | Plain-Language Playbook",
  description:
    "A free, zero-login AI playbook for staff, builders, and leaders: a 3-part Core Course, 19 office workshops, 52 reusable checklists, Advanced Workflows, a 10-module Lead & Govern playbook, and vetted university and lab courses.",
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
