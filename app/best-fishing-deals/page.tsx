import Link from "next/link";
import { deals } from "../deals/dealsData";

function getPercentOff(original: number, sale: number) {
  return Math.round(((original - sale) / original) * 100);
}

export const metadata = {
  title: "Best Fishing Deals | TackleFinders",
  description:
    "Find the best fishing deals on rods, reels, lures, and gear. Updated regularly with top discounts.",
};

export default function BestFishingDealsPage() {
  // Sort by highest % off
  const sortedDeals = [...deals].sort(
    (a, b) =>
      getPercentOff(b.original, b.sale) -
      getPercentOff(a.original, a.sale)
  );

  const topDeals = sortedDeals.slice(0, 10);

  return (
    <main>
      <h1 style={{ fontSize: 36, margin: "12px 0" }}>
        Best Fishing Deals Right Now
      </h1>

      <p style={{ maxWidth: 700, lineHeight: 1.6, opacity: 0.85 }}>
        We track top discounts across rods, reels, lures, and fishing gear.
        Below are the strongest current deals sorted by highest savings.
      </p>

      <div style={{ display: "grid", gap: 14, marginTop: 24 }}>
        {topDeals.map((deal) => {
          const percent = getPercentOff(deal.original, deal.sale);

          return (
            <div
              key={deal.slug}
              style={{
                border: "1px solid #e5e5e5",
                borderRadius: 14,
                padding: 18,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontWeight: 800, fontSize: 18 }}>
                  {deal.name}
                </div>

                <div style={{ marginTop: 4, fontSize: 14, opacity: 0.8 }}>
                  {deal.retailer} • Save {percent}%
                </div>

                <div style={{ marginTop: 10, display: "flex", gap: 12 }}>
                  <Link href={`/deals/${deal.slug}`}>
                    Details →
                  </Link>

                  <a
                    href={deal.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Deal →
                  </a>
                </div>
              </div>

              <div style={{ textAlign: "right", minWidth: 120 }}>
                <div style={{ fontWeight: 800 }}>
                  ${deal.sale.toFixed(2)}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    opacity: 0.6,
                    textDecoration: "line-through",
                  }}
                >
                  ${deal.original.toFixed(2)}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}