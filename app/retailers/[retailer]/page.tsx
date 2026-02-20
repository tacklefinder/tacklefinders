import Link from "next/link";
import { deals } from "../../deals/dealsData";
import type { Metadata } from "next";
import { retailerMap } from "../retailersData";

function prettySlug(slug: string) {
  return slug
    .split("-")
    .filter(Boolean)
    .map((word) => {
      // Preserve known brand formatting
      const special: Record<string, string> = {
        spro: "SPRO",
        daiwa: "Daiwa",
        shimano: "Shimano",
        st: "St.",
        croix: "Croix",
        tackeldirect: "TackleDirect",
      };

      const lower = word.toLowerCase();
      if (special[lower]) return special[lower];

      // Default: Capitalize first letter
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export async function generateMetadata(
  props: { params: Promise<{ retailer: string }> }
): Promise<Metadata> {
  const { retailer } = await props.params;
  const slug = retailer ?? "";

  const meta = retailerMap[slug];

  const title = meta
    ? `${meta.name} Deals | TackleFinders`
    : `Deals from ${prettySlug(slug)} | TackleFinders`;

  const description =
    meta?.description ?? "Current fishing deals from this retailer.";

  return { title, description };
}

export default async function RetailerPage(
  props: { params: Promise<{ retailer: string }> }
) {
  const { retailer } = await props.params;
  const retailerSlug = retailer;

  const retailerInfo =
    retailerMap[retailerSlug] ?? {
      name: prettySlug(retailerSlug),
      description: "Current deals from this retailer.",
    };

  const retailerDeals = deals.filter(
    (d) => d.retailerSlug === retailerSlug
  );

  return (
    <main>
      <h1 style={{ fontSize: 36, margin: "12px 0" }}>
        {retailerInfo.name} Deals
      </h1>

      <p style={{ maxWidth: 750, lineHeight: 1.6, opacity: 0.85 }}>
        {retailerInfo.description}
      </p>

      <div style={{ marginTop: 10, opacity: 0.75 }}>
        Showing <b>{retailerDeals.length}</b> deal(s)
      </div>

      <div style={{ display: "grid", gap: 14, marginTop: 22 }}>
        {retailerDeals.map((deal) => (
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
                {deal.retailer}
              </div>

              <div style={{ marginTop: 10, display: "flex", gap: 12 }}>
                <Link href={`/deals/${deal.slug}`}>Details →</Link>
                <a href={deal.link} target="_blank" rel="noreferrer">
                  View Deal →
                </a>
              </div>
            </div>

            <div style={{ textAlign: "right", minWidth: 120 }}>
              <div style={{ fontWeight: 800 }}>${deal.sale.toFixed(2)}</div>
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
        ))}
      </div>

      {retailerDeals.length === 0 && (
        <p style={{ marginTop: 18, opacity: 0.8 }}>
          No deals found for this retailer yet.
        </p>
      )}
    </main>
  );
}