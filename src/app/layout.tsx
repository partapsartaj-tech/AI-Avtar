import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-Avtar | Live AI Host",
  description: "Local-first AI VTuber and live-commerce control room.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
