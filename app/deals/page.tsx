import Footer from "../../components/Footer"
import Link from "next/link";
import { deals } from "@/app/deals/dealsData";

function pctOff(original: number, sale: number) {
  return Math.round(((original - sale) / original) * 100);
}

export default function DealsPage() {
  return (
    <main>
      <h1 style={{ fontSize: 34, margin: "10px 0 6px" }}>Deals</h1>
      <p style={{ marginTop: 0, opacity: 0.75 }}>
        More detail than the homepage.
      </p>

      <div style={{ display: "grid", gap: 12, marginTop: 18 }}>
        {deals.map((d) => (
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
            <div>
              <div style={{ fontWeight: 800 }}>{d.name}</div>
              <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>
                <Link
                  href={`/retailers/${d.retailerSlug}`}
                  style={{ textDecoration: "none" }}
                >
                  {d.retailer}
                </Link> • Save {pctOff(d.original, d.sale)}%
              </div>
              <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8 }}>
                {d.notes}
              </div>

              <div style={{ marginTop: 10, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link
                  href={`/deals/${d.slug}`}
                  style={{ textDecoration: "none", fontWeight: 700 }}
                >
                  View details →
                </Link>

                <a href={d.link} target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
                  Go to retailer →
                </a>
              </div>
            </div>

            <div style={{ textAlign: "right", minWidth: 130 }}>
              <div style={{ fontWeight: 800 }}>${d.sale.toFixed(2)}</div>
              <div style={{ fontSize: 13, opacity: 0.65, textDecoration: "line-through" }}>
                ${d.original.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <section>
        <Footer />
      </section>

    </main>
  );
}
