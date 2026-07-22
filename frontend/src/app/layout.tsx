import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Signal Dashboard",
  description: "Sidebar migration scaffold for the Signal admin template.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
