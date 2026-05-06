import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
// import "./globals.css"; // Ensure you have your global styles imported
import {Inter} from "next/font/google";
// 1. Use the Metadata API instead of a <head> tag
export const metadata: Metadata = {
  title: "Kalyan NextJS Course",
  description: "Learn Next.js with Kalyan",
};

const inter= Inter({ subsets: ["latin"]
  ,weight: ["400", "500", "700"],
  display: "swap",
 });
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" data-yd-content-ready="true">
      {/* 2. Next.js handles the <head> for you via the metadata constant */}
      <body>
        <header style={{ padding: "1rem",backgroundColor: "#f0f0f0" }}>
          <h1 className={inter.className}>Header  Content</h1>
         

        </header>

        {/* 3. Wrap children in a <main> tag for better Accessibility (SEO) */}
        <main style={{ padding: "1rem", minHeight: "calc(100vh - 250px)" }}>
          {children}
        </main>

        <footer style={{ padding: "1rem" }}>
          <p>© 2026 My Footer</p>
        </footer>
      </body>
    </html>
  );
}