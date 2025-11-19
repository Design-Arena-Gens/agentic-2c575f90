import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayyappa Swamy AI Lyrics",
  description:
    "Original Telugu AI devotional song lyrics for Lord Ayyappa, crafted to be copyright-free.",
  icons: {
    icon: "/ayyappa-icon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="te">
      <body>{children}</body>
    </html>
  );
}
