import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PaidInternship",
  description:
    "Find paid internship opportunities across Cambodia. Browse curated roles, save positions, and track your applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}