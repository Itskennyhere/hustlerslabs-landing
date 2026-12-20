import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hustlers Labs. Members",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
