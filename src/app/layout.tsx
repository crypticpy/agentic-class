import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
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
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
