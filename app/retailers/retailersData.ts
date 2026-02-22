export type RetailerMeta = {
  slug: string;
  name: string;
  description: string;
};

export const retailers: RetailerMeta[] = [
  {
    slug: "spro",
    name: "SPRO",
    description: "Closeouts and specials on SPRO tackle.",
  },
  {
    slug: "st-croix",
    name: "St. Croix Rod Factory Store",
    description: "Factory store web specials on St. Croix rods and gear.",
  },
  {
    slug: "tackledirect",
    name: "TackleDirect",
    description: "Deals and discounts from TackleDirect.",
  },
  {
    slug: "fishermans-source",
    name: "Fishermen’s Source",
    description: "Deals and discounts from Fishermen’s Source.",
  },
];

// Optional helper lookup map
export const retailerMap = Object.fromEntries(
  retailers.map((r) => [r.slug, r])
);