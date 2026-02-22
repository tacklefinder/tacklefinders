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
},
{
  slug: "spiderwire-stealth-blue-camo-1500yd",
  name: "Spiderwire Stealth Blue Camo Braided Line (1500 yd)",
  retailer: "Fishermen’s Source",
  retailerSlug: "fishermens-source",
  original: 129.95,
  sale: 49.99,
  link: "https://fishermenssource.com/products/spiderwire-stealth-blue-camo-braided-line-1500-yards",
  descriptionLong:
    "Spiderwire Stealth Blue Camo Braided Line (1500 yd) blends uniquely colored blue, white, and black sections to reduce visibility in open water. Made from Dyneema® for strength, smooth casting, and sensitivity. A great deal at ~$49.99 compared with typical list prices around $129.95.",
  youtubeUrl: "https://www.youtube.com/watch?v=g4UayZPOusg",
},
{
  slug: "spiderwire-durabraid-3000yd-moss-green",
  name: "Spiderwire DuraBraid 3000 Yds Moss Green",
  retailer: "Fishermen’s Source",
  retailerSlug: "fishermens-source",
  original: 289.99,
  sale: 119.00,
  link: "https://fishermenssource.com/products/spiderwire-durabraid-3000-yards-moss-green",
  descriptionLong:
    "The Spiderwire DuraBraid Braided Line in Moss Green (3000 yards) is engineered for maximum abrasion resistance, strength, and smooth casting performance. Featuring a tough PE braid construction that excels in heavy cover — docks, rocks, timber, and vegetation — this large-capacity spool is a great deal at ~$119 vs typical retail around $289.99.",
  youtubeUrl: "https://www.youtube.com/results?search_query=spiderwire+durabraid+review",
},
{
  slug: "spiderwire-durabraid-3000yd-moss-green",
  name: "Spiderwire DuraBraid 3000 Yds Moss Green",
  retailer: "Fishermen’s Source",
  retailerSlug: "fishermens-source",
  original: 289.99,
  sale: 119.00,
  link: "https://fishermenssource.com/products/spiderwire-durabraid-3000-yards-moss-green",
  descriptionLong:
    "The Spiderwire DuraBraid Braided Line in Moss Green (3000 yards) is engineered for maximum abrasion resistance, strength, and smooth casting performance. Featuring a tough PE braid construction that excels in heavy cover — docks, rocks, timber, and vegetation — this large-capacity spool is a great deal at ~$119 vs typical retail around $289.99.",
  youtubeUrl: "https://www.youtube.com/watch?v=g4UayZPOusg",
},
{
  slug: "penn-fth200lplh-fathom-lh-baitcast-reel",
  name: "PENN FTH200LPLH Fathom LH Low Profile Baitcast Reel",
  retailer: "Fishermen’s Source",
  retailerSlug: "fishermens-source",
  original: 299.95,
  sale: 199.99,
  link: "https://fishermenssource.com/products/penn-fth200lplh-fathom-lh-low-profile-baitcast-reel",
  descriptionLong:
    "The PENN Fathom LH Low Profile Baitcast Reel (FTH200LPLH) is built for saltwater performance with a full metal body, brass main gear, and corrosion-resistant design. Featuring a durable 7+1 bearing system, HT-100 drag system, and robust gear ratios, this left-hand low profile reel delivers smooth drag and casting reliability. A strong value at ~$199.99 versus typical ~$299.95 market prices.",
  youtubeUrl: "https://www.youtube.com/watch?v=EyXWW7umaEo",
}
  
];
