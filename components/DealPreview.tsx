import Link from "next/link";
import { deals } from "@/app/deals/dealsData";

function pctOff(original: number, sale: number) {
  return Math.round(((original - sale) / original) * 100);
}

export default function DealPreview() {
  return (
   <section id="deals" className="anchor-section">
      <h2 style={{ fontSize: 24, marginBottom: 12 }}>
        <Link href="/deals" className="section-link">
            Current deals →
        </Link>
        </h2>

      <div style={{ display: "grid", gap: 12 }}>
        {deals.slice(0, 3).map((d) => (
          <div
            key={d.slug}
            style={{
              border: "1px solid #e5e5e5",
              borderRadius: 14,
              padding: 16,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            {/* LEFT SIDE */}
            <div>
              <div style={{ fontWeight: 700 }}>{d.name}</div>

              <div style={{ opacity: 0.75, fontSize: 13 }}>
                <Link
                  href={`/retailers/${d.retailerSlug}`}
                  style={{ textDecoration: "none" }}
                >
                  {d.retailer}
                </Link>
              </div>

              {/* Links Row */}
              <div style={{ marginTop: 10, display: "flex", gap: 12 }}>
                <Link
                  href={`/deals/${d.slug}`}
                  style={{
                    textDecoration: "none",
                    fontWeight: 700,
                  }}
                >
                  Details →
                </Link>

                <a
                  href={d.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: "none",
                    opacity: 0.8,
                  }}
                >
                  View deal →
                </a>
              </div>
            </div>

            {/* RIGHT SIDE (PRICING) */}
            <div style={{ textAlign: "right", minWidth: 120 }}>
              <div style={{ fontWeight: 700 }}>
                ${d.sale.toFixed(2)}
              </div>

              <div
                style={{
                  fontSize: 13,
                  opacity: 0.65,
                  textDecoration: "line-through",
                }}
              >
                ${d.original.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
