import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etoh Maxwell — Frontend Engineer (Fintech & Payment Systems)",
  description:
    "Frontend Engineer building reliable, mobile-first fintech interfaces with deterministic state machines, idempotent payment flows, and integer minor-unit ledgers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
