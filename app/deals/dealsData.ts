export type Deal = {
  slug: string;
  name: string;
  retailer: string;
  retailerSlug: string
  original: number;
  sale: number;
  link: string;
  notes?: string;
  descriptionLong?: string;
  youtubeUrl?: string;
};

export const deals: Deal[] = [
  {
    slug: "shimano-stella-SW-C",
    name: "Shimano Stella SW C",
    retailer: "TackleDirect",
    retailerSlug: "tackledirect",
    original: 1100,
    sale: 850,
    link: "https://www.tackledirect.com/shimano-stella-sw-2019-spinning-reels.html",
    notes: "Unmatched power and durability",
    descriptionLong: "",
    youtubeUrl: "https://www.youtube.com/watch?v=EoT47qNUNsI",
    
  },
  {
  slug: "spro-aruku-shad-60",
  name: "SPRO Aruku Shad 60",
  retailer: "SPRO (Clearance)",
  retailerSlug: "spro",
  original: 11.99,
  sale: 4.99,
  link: "https://www.spro.com/products/aruku-shad-60",
  descriptionLong:
    "Clearance pricing on the SPRO Aruku Shad 60. This smaller profile lipless crankbait runs nose-down with strong vibration and internal rattles. Ideal for bass in pressured waters and cold conditions.",
  youtubeUrl: "https://www.youtube.com/watch?v=1TGGnasKh3M",
},
{
  slug: "spro-aruku-shad-65",
  name: "SPRO Aruku Shad 65",
  retailer: "SPRO (Clearance)",
  retailerSlug: "spro",
  original: 11.99,
  sale: 4.99,
  link: "https://www.spro.com/products/aruku-shad-65",
  descriptionLong:
    "The Aruku Shad 65 is a versatile mid-size lipless crankbait that excels in open water and around grass lines. Loud internal rattles help trigger reaction strikes.",
  youtubeUrl: "https://www.youtube.com/watch?v=1TGGnasKh3M",
},
{
  slug: "spro-aruku-shad-75",
  name: "SPRO Aruku Shad 75",
  retailer: "SPRO (Clearance)",
  retailerSlug: "spro",
  original: 11.99,
  sale: 4.99,
  link: "https://www.spro.com/products/aruku-shad-75",
  descriptionLong:
    "A classic 75mm lipless crankbait with aggressive vibration and Gamakatsu treble hooks. Great for covering water quickly and targeting active bass.",
  youtubeUrl: "https://www.youtube.com/watch?v=1TGGnasKh3M",
},
{
  slug: "spro-aruku-shad-85",
  name: "SPRO Aruku Shad 85",
  retailer: "SPRO (Clearance)",
  retailerSlug: "spro",
  original: 11.99,
  sale: 4.99,
  link: "https://www.spro.com/products/aruku-shad-85",
  descriptionLong:
    "The 85mm version offers a larger profile for targeting bigger bass, stripers, and aggressive predators. Strong vibration and realistic finishes make it a staple lipless bait.",
  youtubeUrl: "https://www.youtube.com/watch?v=1TGGnasKh3M",
},
{
  slug: "spro-aruku-shad-silent-75",
  name: "SPRO Aruku Shad Silent 75",
  retailer: "SPRO (Clearance)",
  retailerSlug: "spro",
  original: 11.99,
  sale: 4.99,
  link: "https://www.spro.com/products/aruku-shad-silent-75",
  descriptionLong:
    "The Silent 75 removes the internal rattles for a subtler presentation. Excellent in pressured waters or when fish are conditioned to loud lipless baits.",
  youtubeUrl: "https://www.youtube.com/watch?v=1TGGnasKh3M",
},
{
  slug: "stcroix-eyecon-spinning-retired",
  name: "St. Croix Eyecon Spinning (Retired Factory Web Special)",
  retailer: "St. Croix Rod Factory Store",
  retailerSlug: "st-croix",
  original: 140.00,
  sale: 100.00,
  link: "https://stcroixrodfactorystore.com/collections/web-specials/products/eyecon-spinning-retired?_pos=2&_fid=e708b1451&_ss=c",
  descriptionLong:
    "St. Croix Eyecon Spinning Rod on retired/web specials clearance — around $100 vs $140 retail. Technique-oriented spinning rod built on SCII carbon with Hybrid guideset, ideal for finesse and lighter freshwater techniques.",
  youtubeUrl: "https://www.youtube.com/watch?v=lzfAU0wQfG8",
},
{
  slug: "stcroix-premier-spinning-retired",
  name: "St. Croix Premier® Spinning Rod (Retired / Web Special)",
  retailer: "St. Croix Rod Factory Store",
  retailerSlug: "st-croix",
  original: 140.00,
  sale: 125.00,
  link: "https://stcroixrodfactorystore.com/collections/web-specials/products/premier-spinning?variant=43906640117990",
  descriptionLong:
    "Clearance / web special pricing on the St. Croix Premier® Spinning Rod — a versatile, American-made freshwater rod built on premium SCII graphite blanks with sensitive action and quality components. A great all-around spinning option for bass, walleye, trout and more.",
  youtubeUrl: "https://www.youtube.com/watch?v=cJAsuPaqfcs",
}

  
];
