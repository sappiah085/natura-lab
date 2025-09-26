import type React from "react";
import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natura Labs Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`font-sans `}>
        <Suspense fallback={<div>loading .... </div>}>{children}</Suspense>
      </body>
    </html>
  );
}
