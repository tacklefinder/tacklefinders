"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { deals } from "../dealsData";

export default function DealDetailPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  if (!slug) {
    return (
      <main>
        <p>Loading slug…</p>
        <Link href="/deals">← Back to deals</Link>
      </main>
    );
  }

  const deal = deals.find((d) => d.slug === slug);

  if (!deal) {
    return (
      <main>
        <h1>Deal not found</h1>
        <p>Requested slug: <b>{slug}</b></p>

        <p>Available slugs:</p>
        <ul>
          {deals.map((d) => (
            <li key={d.slug}>{d.slug}</li>
          ))}
        </ul>

        <Link href="/deals">← Back to deals</Link>
      </main>
    );
  }

  return (
    <main>
      <Link href="/deals" style={{ textDecoration: "none" }}>
        ← Back to deals
      </Link>

      <h1 style={{ fontSize: 34, margin: "12px 0 6px" }}>{deal.name}</h1>
      <p style={{ marginTop: 0, opacity: 0.75 }}>{deal.retailer}</p>

      <div
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: 14,
          padding: 16,
          marginTop: 16,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 800 }}>
          ${deal.sale.toFixed(2)}{" "}
          <span style={{ fontSize: 14, opacity: 0.65, textDecoration: "line-through" }}>
            ${deal.original.toFixed(2)}
          </span>
        </div>

        <a
          href={deal.link}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block",
            marginTop: 12,
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #111",
            textDecoration: "none",
            color: "#111",
            fontWeight: 700,
          }}
        >
          View at retailer →
        </a>
      </div>
      {deal.descriptionLong && (
        <section style={{ marginTop: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Full Details</h2>

          {deal.descriptionLong.split("\n\n").map((paragraph, index) => (
            <p
              key={index}
              style={{
                lineHeight: 1.7,
                marginBottom: 14,
                maxWidth: 700,
              }}
            >
              {paragraph}
            </p>
          ))}
        </section>
      )}
      {deal.youtubeUrl && (
        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 22, marginBottom: 12 }}>Video Review</h2>

          <div
            style={{
              position: "relative",
              paddingBottom: "56.25%", // 16:9
              height: 0,
              overflow: "hidden",
              borderRadius: 14,
            }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${
                deal.youtubeUrl.split("v=")[1]?.split("&")[0]
              }`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: 0,
              }}
            />
          </div>
        </section>
      )}
    </main>
  );
}
