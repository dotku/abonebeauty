import type { Metadata } from "next";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unicore University - Beauty Education & Training",
  description: "Learn from industry experts at Unicore University. Master beauty techniques, skincare science, and makeup artistry with our comprehensive courses and hands-on training programs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}