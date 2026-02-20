import Link from "next/link";
import { deals } from "../deals/dealsData";
import { retailerMap } from "./retailersData";

function prettySlug(slug: string) {
  const special: Record<string, string> = {
    spro: "SPRO",
    tackledirect: "TackleDirect",
    st: "St.",
    croix: "Croix",
  };

  return slug
    .split("-")
    .filter(Boolean)
    .map((w) => {
      const lower = w.toLowerCase();
      if (special[lower]) return special[lower];
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

export const metadata = {
  title: "Retailers | TackleFinders",
  description: "Browse fishing deals by retailer.",
};

export default function RetailersIndexPage() {
  // Count deals per retailerSlug
  const counts = new Map<string, number>();
  for (const d of deals) {
    counts.set(d.retailerSlug, (counts.get(d.retailerSlug) ?? 0) + 1);
  }

  // Sort retailers by deal count desc, then alphabetically
  const retailers = Array.from(counts.entries())
    .map(([slug, count]) => ({
      slug,
      count,
      name: retailerMap[slug]?.name ?? prettySlug(slug),
        description: retailerMap[slug]?.description ?? "Current deals from this retailer.",
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  return (
    <main>
      <h1 style={{ fontSize: 36, margin: "12px 0" }}>Retailers</h1>
      <p style={{ maxWidth: 750, lineHeight: 1.6, opacity: 0.85 }}>
        Browse deals by retailer. As we add more sources, this list will grow automatically.
      </p>

      <div style={{ display: "grid", gap: 14, marginTop: 22 }}>
        {retailers.map((r) => (
          <div
            key={r.slug}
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
              <div style={{ fontWeight: 800, fontSize: 18 }}>{r.name}</div>
              <div style={{ marginTop: 6, fontSize: 14, opacity: 0.8 }}>
                {r.description}
              </div>

              <div style={{ marginTop: 10 }}>
                <Link href={`/retailers/${r.slug}`}>View deals →</Link>
              </div>
            </div>

            <div style={{ textAlign: "right", minWidth: 120 }}>
              <div style={{ fontWeight: 800 }}>{r.count}</div>
              <div style={{ fontSize: 13, opacity: 0.7 }}>deal(s)</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}