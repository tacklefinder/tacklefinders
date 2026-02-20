import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "TackleFinders",
  description: "Find the best fishing tackle deals—fast.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header
          style={{
            borderBottom: "1px solid #000000",
            padding: "14px 20px",
          }}
        >
          <div
            style={{
              maxWidth: 980,
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <Link href="/" style={{ textDecoration: "none", color: "#33a3ff", fontWeight: 800, fontSize: 40 }}>
              TackleFinders
            </Link>

            <nav style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <Link href="/best-fishing-deals" style={{ textDecoration: "none", color: "#000000", fontWeight: 800, }}>
                Best Deals
              </Link>
              <Link href="/deals" style={{ textDecoration: "none", color: "#000000", fontWeight: 800, }}>
                All Deals
              </Link>
              <Link href="/retailers" style={{ textDecoration: "none", color: "#000000", fontWeight: 800, }}>Retailers
              </Link>
              <a href="/subscribe" style={{ textDecoration: "none", color: "#000000", fontWeight: 800, }}>
                Newsletter
              </a>
            </nav>
          </div>
        </header>

        <div style={{ maxWidth: 980, margin: "0 auto", padding: "24px 20px 48px" }}>
          {children}
        </div>
      </body>
    </html>
  );
}
