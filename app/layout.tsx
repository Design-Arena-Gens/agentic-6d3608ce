import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CapCut Video Editor - Text Animations & Effects",
  description: "Professional video editing with animated text, transitions, and sound effects",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
