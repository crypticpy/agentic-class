import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Getting Started with AI at Work | Practical Playbook & Starter Skills",
  description:
    "An anywhere-access practical playbook helping everyday knowledge workers move from basic chat prompting to structured AI projects: mini apps, dashboards, training packs, and event flyers.",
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
