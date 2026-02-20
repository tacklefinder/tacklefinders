"use client";

import Link from "next/link";

export default function EmailCapture() {
  return (
    <section id="subscribe" className="anchor-section">
      <h2 style={{ fontSize: 22, marginTop: 0 }}><Link href="/subscribe" className="section-link">
        Get the newsletter →
        </Link>
        </h2>
      <p style={{ marginTop: 8, lineHeight: 1.6, maxWidth: 720 }}>
        Drop your email to get weekly fishing tackle deals and news.
      </p>

      {/* Replace this block with Beehiiv embed when ready */}
      <form
        onSubmit={(e) => e.preventDefault()}
        style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}
      >
        <input
          type="email"
          placeholder="you@example.com"
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #ccc",
            minWidth: 260,
          }}
        />
        <button
          type="button"
          disabled
          style={{
            padding: "10px 14px",
            borderRadius: 10,
            border: "1px solid #ccc",
            background: "#eee",
            color: "#999",
            cursor: "not-allowed",
          }}
        >
          Subscribe (Coming Soon)
        </button>
      </form>
    </section>
  );
}
