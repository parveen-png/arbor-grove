import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = "https://arborgrovetownhomes.com";
const ROOT = dirname(fileURLToPath(import.meta.url));
const PHONE_DISPLAY = "(416) 669-4755";
const PHONE_TEL = "+14166694755";
const EMAIL = "info@jatingill.com";

const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const plans = [
  {
    slug: "the-creekstone",
    name: "The Creekstone",
    collection: "21′ back to back",
    group: "b2b",
    width: "21′",
    sqft: "1,600",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A1 and A2",
    cardPrice: "From $711,000",
    priceDetail: "From $711,000 incl. HST after rebate",
    alt: "The Creekstone at Arbor Grove, elevations A1 and A2, artist’s concept",
    summary: "3 bedrooms, a den and an eat-in kitchen.",
    about: [
      "The Creekstone is one of the 21′ back to back towns at Arbor Grove by Royal Pine Homes in Castlemore, Brampton.",
      "It is 1,600 sq ft in elevations A1 and A2, as printed on Royal Pine’s floor plan, over 3 storeys, with 3 bedrooms, a den and an eat-in kitchen.",
      "Pricing starts from $711,000 incl. HST after rebate on Royal Pine Homes’ price lists dated November 24, 2026. That figure is approximate, for qualified buyers, and some lots carry a premium. The printed floor plan opens with VIP registration."
    ]
  },
  {
    slug: "the-creekstone-end",
    name: "The Creekstone (End)",
    collection: "21′ back to back",
    group: "b2b",
    width: "21′",
    sqft: "1,645",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A",
    cardPrice: "From $739,000",
    priceDetail: "From $739,000 incl. HST after rebate",
    alt: "The Creekstone (End) at Arbor Grove, elevation A, artist’s concept",
    summary: "An end unit with 3 bedrooms and a den.",
    about: [
      "The Creekstone (End) is an end unit in the 21′ back to back collection at Arbor Grove.",
      "It is 1,645 sq ft in elevation A, as printed, over 3 storeys, with 3 bedrooms and a den.",
      "Pricing starts from $739,000 incl. HST after rebate on the November 24, 2026 price lists. Net prices are approximate, for qualified buyers, and some lots are subject to a premium."
    ]
  },
  {
    slug: "the-brookside-end",
    name: "The Brookside (End)",
    collection: "21′ back to back",
    group: "b2b",
    width: "21′",
    sqft: "1,645",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A",
    cardPrice: "From $746,000",
    priceDetail: "From $746,000 incl. HST after rebate",
    alt: "The Brookside (End) at Arbor Grove, elevation A, artist’s concept",
    summary: "Living and dining rooms, with an optional den.",
    about: [
      "The Brookside (End) is one of the 21′ back to back towns at Arbor Grove.",
      "It is 1,645 sq ft in elevation A, over 3 storeys, with 3 bedrooms, a living and dining room, and an optional den.",
      "Pricing starts from $746,000 incl. HST after rebate on Royal Pine Homes’ price lists dated November 24, 2026. The amount is approximate, for qualified buyers. Some lots are subject to a premium."
    ]
  },
  {
    slug: "the-brookside-corner",
    name: "The Brookside (Corner)",
    collection: "21′ back to back",
    group: "b2b",
    width: "21′",
    sqft: "1,760",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A",
    cardPrice: "From $762,000",
    priceDetail: "From $762,000 incl. HST after rebate",
    alt: "The Brookside (Corner) at Arbor Grove, elevation A, front and side, artist’s concept",
    summary: "A corner plan with 3 bedrooms and an optional den.",
    about: [
      "The Brookside (Corner) is a corner home in the 21′ back to back collection.",
      "It is 1,760 sq ft in elevation A, over 3 storeys, with 3 bedrooms and an optional den.",
      "Pricing starts from $762,000 incl. HST after rebate. Figures are approximate, for qualified buyers, from the November 24, 2026 price lists, and some lots carry a premium."
    ]
  },
  {
    slug: "the-woodland-corner",
    name: "The Woodland (Corner)",
    collection: "21′ back to back",
    group: "b2b",
    width: "21′",
    sqft: "1,840",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A",
    cardPrice: "Ask for the price",
    priceDetail: "Confirmed with your sales representative",
    alt: "The Woodland (Corner) at Arbor Grove, elevation A, front and side, artist’s concept",
    summary: "The largest 21′ plan, with an optional den.",
    about: [
      "The Woodland (Corner) is the largest of the 21′ back to back towns at Arbor Grove.",
      "It is 1,840 sq ft in elevation A, over 3 storeys, with 3 bedrooms and an optional den.",
      "Royal Pine has not published a starting price for this plan on the public price summary. Your sales representative confirms it. The printed floor plan opens with VIP registration."
    ]
  },
  {
    slug: "the-meadowlands",
    name: "The Meadowlands",
    collection: "18′ dual front",
    group: "d18",
    width: "18′",
    sqft: "1,950",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A and B",
    cardPrice: "From $788,000",
    priceDetail: "From $788,000 incl. HST after rebate in the Ravine and Pond series, and $800,000 in the Park series",
    alt: "The Meadowlands at Arbor Grove, elevations A and B, artist’s concept",
    summary: "A dual-front town with windows on two street faces.",
    about: [
      "The Meadowlands is one of the 18′ dual front towns at Arbor Grove.",
      "It is 1,950 sq ft in elevations A and B, as printed, including 18 sq ft of open area for elevation A and 11 sq ft for elevation B. The home is 3 storeys with 3 bedrooms.",
      "Pricing starts from $788,000 incl. HST after rebate in the Ravine and Pond series and $800,000 in the Park series, on the November 24, 2026 price lists. Amounts are approximate, for qualified buyers. Some lots are subject to a premium."
    ]
  },
  {
    slug: "the-trailside",
    name: "The Trailside",
    collection: "18′ dual front",
    group: "d18",
    width: "18′",
    sqft: "1,975",
    beds: "3",
    bedsLabel: "3 bedrooms",
    storeys: "3",
    elevations: "A and B",
    cardPrice: "From $792,000",
    priceDetail: "From $792,000 incl. HST after rebate in the Ravine and Pond series, and $804,000 in the Park series",
    alt: "The Trailside at Arbor Grove, elevations A and B, artist’s concept",
    summary: "3 bedrooms, with an optional den on the main floor.",
    about: [
      "The Trailside is one of the 18′ dual front towns at Arbor Grove.",
      "It is 1,975 sq ft in elevations A and B, including 8 sq ft of open area, over 3 storeys, with 3 bedrooms and an optional main-floor den.",
      "Pricing starts from $792,000 incl. HST after rebate in the Ravine and Pond series and $804,000 in the Park series. Figures are approximate, for qualified buyers, and some lots carry a premium."
    ]
  },
  {
    slug: "the-valleygreen-end",
    name: "The Valleygreen (End)",
    collection: "24′ dual front",
    group: "d24",
    width: "24′",
    sqft: "2,075",
    beds: "3–4",
    bedsLabel: "3 bedrooms, optional 4th",
    storeys: "3",
    elevations: "A and B",
    cardPrice: "From $823,000",
    priceDetail: "From $823,000 incl. HST after rebate in the Ravine and Pond series, and $836,000 in the Park series",
    alt: "The Valleygreen (End) at Arbor Grove, elevations A and B, artist’s concept",
    summary: "An end unit with room for an optional fourth bedroom.",
    about: [
      "The Valleygreen (End) is one of the 24′ dual front towns at Arbor Grove.",
      "It is 2,075 sq ft in elevations A and B, including 8 sq ft of open area, over 3 storeys, with 3 bedrooms or 4 with the optional upper floor.",
      "Pricing starts from $823,000 incl. HST after rebate in the Ravine and Pond series and $836,000 in the Park series, from the November 24, 2026 price lists. Amounts are approximate, for qualified buyers. Some lots are subject to a premium."
    ]
  },
  {
    slug: "the-evergreen-corner",
    name: "The Evergreen (Corner)",
    collection: "24′ dual front",
    group: "d24",
    width: "24′",
    sqft: "2,150",
    beds: "3–4",
    bedsLabel: "3 bedrooms, optional 4th",
    storeys: "3",
    elevations: "A and B",
    cardPrice: "From $842,000",
    priceDetail: "From $842,000 incl. HST after rebate in the Ravine and Pond series, and $853,000 in the Park series",
    alt: "The Evergreen (Corner) at Arbor Grove, elevations A and B, artist’s concept",
    summary: "The largest plan at Arbor Grove.",
    about: [
      "The Evergreen (Corner) is the largest plan at Arbor Grove, a 24′ dual front corner town.",
      "It is 2,150 sq ft in elevations A and B, including 8 sq ft of open area, over 3 storeys, with 3 bedrooms or 4 with the optional upper floor.",
      "Pricing starts from $842,000 incl. HST after rebate in the Ravine and Pond series and $853,000 in the Park series. Figures are approximate, for qualified buyers, from the November 24, 2026 price lists. Some lots are subject to a premium."
    ]
  }
];

const groups = [
  { id: "b2b", title: "21′ back to back townhomes", note: "Five designs, 1,600 to 1,840 sq ft, all 3 storeys." },
  { id: "d18", title: "18′ dual front townhomes", note: "Two designs, 1,950 to 1,975 sq ft. Printed sizes include a small open area." },
  { id: "d24", title: "24′ dual front townhomes", note: "Two designs, 2,075 to 2,150 sq ft, with an optional fourth bedroom." }
];

const gallery = [
  ["block-16-front.webp", 1600, 870, "Arbor Grove town block, front view, artist’s concept"],
  ["block-16-perspective.webp", 1600, 914, "Arbor Grove town block, perspective view, artist’s concept"],
  ["block-17-front.webp", 1600, 914, "Another Arbor Grove town block, front view, artist’s concept"],
  ["block-17-perspective.webp", 1600, 914, "Arbor Grove streetscape in perspective, artist’s concept"],
  ["block-20-front-a.webp", 1600, 914, "Arbor Grove town block frontage, artist’s concept"],
  ["block-20-front-b.webp", 1600, 914, "A second front view of an Arbor Grove town block, artist’s concept"]
];

const faqs = [
  ["Is Arbor Grove selling?", "Yes. Arbor Grove is now selling. Freehold towns start from $779,900, which is about $711,000 including HST after the rebate for a qualified buyer. Register for VIP access to open every floor plan and receive the full price list."],
  ["Are the floor plans available?", "Royal Pine has released nine floor plans, from The Creekstone at 1,600 sq ft to The Evergreen (Corner) at 2,150 sq ft. This site shows the elevation for each plan. The printed floor plan drawings open with free VIP registration."],
  ["Where is Arbor Grove?", "Arbor Grove is in Castlemore, Brampton, along the West Humber River. On the Phase 1 site plan, the first town blocks front Bendella Road, Bogart Place, Byron Gate and Bashford Street. The key map places the community near Gore Road and Castlemore Road. For commuting, buyers look at Highways 427, 410 and 407, and at Bramalea GO."],
  ["What types of homes are at Arbor Grove?", "Arbor Grove is a community of 3 storey freehold townhomes in nine plans. The 21′ back to back towns are The Creekstone (1,600 sq ft), The Creekstone (End) (1,645), The Brookside (End) (1,645), The Brookside (Corner) (1,760) and The Woodland (Corner) (1,840). The dual front towns are The Meadowlands (1,950) and The Trailside (1,975) at 18′, and The Valleygreen (End) (2,075) and The Evergreen (Corner) (2,150) at 24′. Every plan has 3 bedrooms. The Valleygreen (End) and The Evergreen (Corner) offer an optional fourth. Dual front sizes include 8 to 18 sq ft of open area, as printed by Royal Pine."],
  ["How much are Arbor Grove townhomes?", "On Royal Pine Homes’ price lists dated November 24, 2026, 21′ back to back towns start from $779,900 ($711,000 incl. HST after rebate), 18′ dual front towns from $866,900 ($788,000 incl. HST after rebate), and 24′ dual front towns from $906,900 ($823,000 incl. HST after rebate). Net prices are approximate, for qualified buyers. Some lots are subject to a premium. The deposit is $10,000 with the offer, then $10,000 at 60, 90, 120, 180, 220, 280 and 320 days, for $80,000 in total."],
  ["Are there incentives?", "Royal Pine Homes published a limited-time offer in October 2026, and it is subject to change. The offer listed $10,000 to spend at the décor centre (HST included), free assignments, an appliance package, a complete central air conditioning system, and 7½ inch laminate on the upper floor including the bedrooms. Your sales representative confirms what still applies when you buy."],
  ["When is completion?", "Arbor Grove has launched and is now selling. Completion is estimated for 2028."],
  ["Is there a monthly fee, HOA or POTL?", "Royal Pine describes the homes as freehold towns. Freehold generally means you own the home and the land under it. The builder has not published whether any part of Arbor Grove will carry a shared monthly fee, such as a POTL or common-elements fee, or what that fee would be. Confirm it in the builder’s documents before you sign."],
  ["What parking comes with the townhomes?", "Every Arbor Grove floor plan shows a garage on the ground floor, about 9′10″ by 20′ as printed. Driveway details for each home are confirmed by your sales representative."],
  ["Who is the builder?", "Arbor Grove is built by Royal Pine Homes. Royal Pine describes it as freehold towns by the river, surrounded by nature, and has released the floor plans, features and finishes, streetscape renderings, and price lists dated November 24, 2026."],
  ["Is the name Arbor Grove or Arbour Grove?", "The community’s name is Arbor Grove. Many people search for it as Arbour Grove. Both names refer to this Royal Pine Homes townhome community in Castlemore, Brampton."],
  ["How do I register?", "Use the VIP access form, or call the sales team at (416) 669-4755. Registration is how you open the printed floor plans and the full price list, and how you book a time to go through a home with the team."]
];

const sources = [
  ["Royal Pine Homes", "https://royalpinehomes.com/"],
  ["City of Brampton", "https://www.brampton.ca/"],
  ["Region of Peel", "https://www.peelregion.ca/"],
  ["Peel District School Board", "https://www.peelschools.org/"],
  ["Dufferin-Peel Catholic District School Board", "https://www.dpcdsb.org/"],
  ["William Osler Health System", "https://www.williamoslerhs.ca/"],
  ["Toronto and Region Conservation Authority", "https://trca.ca/"],
  ["GO Transit", "https://www.gotransit.com/"],
  ["Brampton Transit", "https://www.brampton.ca/EN/residents/transit/Pages/welcome.aspx"]
];

const nav = [
  ["Homes", "/homes/"],
  ["Floor plans", "/floor-plans/"],
  ["Pricing", "/pricing/"],
  ["Gallery", "/gallery/"],
  ["Location", "/location/"],
  ["FAQ", "/faq/"]
];

const disclaimer =
  "Prices, specifications and availability are subject to change without notice and are to be confirmed by the builder. E.&amp;O.E. Renderings and elevations are artist’s concepts. Presented by RE/MAX Your Community Realty Inc., Brokerage.";

function write(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function ld(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function crumbsHtml(items) {
  if (!items.length) return "";
  const lis = [
    `<li><a href="/">Arbor Grove</a></li>`,
    ...items.map((item, index) =>
      index === items.length - 1
        ? `<li aria-current="page">${esc(item[0])}</li>`
        : `<li><a href="${item[1]}">${esc(item[0])}</a></li>`
    )
  ];
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${lis.join("")}</ol></nav>`;
}

function crumbLd(path, items) {
  const list = [{ name: "Arbor Grove", item: SITE + "/" }, ...items.map(([name, href]) => ({ name, item: SITE + href }))];
  return {
    "@type": "BreadcrumbList",
    "@id": SITE + path + "#breadcrumb",
    itemListElement: list.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item
    }))
  };
}

function layout({ title, description, path, body, crumbs = [], extraLd = [], robots = "index, follow", preload = "" }) {
  const url = SITE + path;
  const graph = [
    {
      "@type": "Organization",
      "@id": SITE + "/#builder",
      name: "Royal Pine Homes",
      url: "https://royalpinehomes.com/"
    },
    {
      "@type": "RealEstateAgent",
      "@id": SITE + "/#brokerage",
      name: "RE/MAX Your Community Realty Inc., Brokerage",
      telephone: PHONE_TEL,
      email: EMAIL,
      url: SITE + "/",
      areaServed: "Brampton"
    },
    {
      "@type": "WebPage",
      "@id": url + "#webpage",
      url,
      name: title,
      description,
      inLanguage: "en-CA",
      isPartOf: { "@id": SITE + "/#website" },
      about: { "@id": SITE + "/#listing" },
      publisher: { "@id": SITE + "/#brokerage" }
    },
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      url: SITE + "/",
      name: "Arbor Grove",
      inLanguage: "en-CA",
      publisher: { "@id": SITE + "/#brokerage" }
    },
    ...extraLd
  ];
  if (crumbs.length) graph.push(crumbLd(path, crumbs));

  const navLinks = nav
    .map(([label, href]) => {
      const current = path === href || (href !== "/" && path.startsWith(href));
      return `<li><a href="${href}"${current ? ' aria-current="page"' : ""}>${label}</a></li>`;
    })
    .join("");

  const footerCols = [
    ["Explore", [["The homes", "/homes/"], ["Floor plans", "/floor-plans/"], ["Pricing", "/pricing/"], ["Gallery", "/gallery/"], ["VIP access", "/register/"]]],
    ["The area", [["Location", "/location/"], ["Castlemore guide", "/castlemore/"], ["Schools", "/schools/"], ["Commute", "/commute/"], ["FAQ", "/faq/"]]],
    ["Also", [["Townhomes in Brampton", "/brampton-townhomes/"], ["The builder", "/builder/"], ["Privacy", "/privacy/"]]]
  ];

  return `<!doctype html>
<html lang="en-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en-CA" href="${url}">
  <link rel="alternate" hreflang="x-default" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_CA">
  <meta property="og:site_name" content="Arbor Grove">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/images/site/og.jpg">
  <meta property="og:image:alt" content="Arbor Grove townhomes, artist’s concept">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE}/images/site/og.jpg">
  <meta name="theme-color" content="#173228">
  <link rel="icon" href="/images/site/favicon.png" type="image/png">
  ${preload}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,560&family=Outfit:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/site.css">
  <script type="application/ld+json">${ld({ "@context": "https://schema.org", "@graph": graph })}</script>
</head>
<body>
  <a class="skip" href="#content">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="logo" href="/" aria-label="Arbor Grove home">
        <img src="/images/logos/mark-white.png" alt="" width="600" height="272">
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="site-nav" id="site-nav" aria-label="Primary">
        <ul>${navLinks}</ul>
        <a class="btn btn-cream" href="/register/">Get VIP access</a>
      </nav>
    </div>
  </header>
  <main id="content">
    ${body}
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <img src="/images/logos/mark-white.png" alt="Arbor Grove" width="600" height="272">
        <p>Freehold townhomes by Royal Pine Homes in Castlemore, Brampton.</p>
        <p><a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a><br><a href="mailto:${EMAIL}">${EMAIL}</a></p>
      </div>
      ${footerCols
        .map(
          ([heading, links]) => `<div>
            <h2>${heading}</h2>
            <ul>${links.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul>
          </div>`
        )
        .join("")}
    </div>
    <div class="wrap legal">
      <p>${disclaimer}</p>
      <p>RE/MAX Your Community Realty Inc., Brokerage. <a href="/privacy/">Privacy</a></p>
    </div>
  </footer>
  <div class="mobile-bar">
    <a class="btn btn-line" href="tel:${PHONE_TEL}">Call</a>
    <a class="btn btn-cream" href="/register/">VIP access</a>
  </div>
  <dialog class="lightbox" aria-label="Image preview">
    <div class="lightbox-card">
      <img alt="">
      <div class="lightbox-bar">
        <p></p>
        <button type="button" data-close>Close</button>
      </div>
    </div>
  </dialog>
  <script src="/js/site.js" defer></script>
</body>
</html>
`;
}

function planCard(plan) {
  return `<article class="plan-card" data-group="${plan.group}">
    <a class="plan-card-media" href="/floor-plans/${plan.slug}/">
      <img src="/images/models/${plan.slug}.webp" alt="${esc(plan.alt)}" width="800" height="400" loading="lazy">
    </a>
    <div class="plan-card-body">
      <p class="eyebrow">${esc(plan.collection)}</p>
      <h3><a href="/floor-plans/${plan.slug}/">${esc(plan.name)}</a></h3>
      <p class="plan-spec">${esc(plan.sqft)} sq ft · ${esc(plan.bedsLabel)} · 3 storeys</p>
      <p>${esc(plan.summary)}</p>
      <p class="plan-price">${esc(plan.cardPrice)} ${plan.cardPrice.startsWith("From") ? "<span>incl. HST after rebate</span>" : "<span>Ask the sales team</span>"}</p>
      <a class="text-link" href="/floor-plans/${plan.slug}/">View ${esc(plan.name)}</a>
    </div>
  </article>`;
}

function planGroups() {
  const anchors = { b2b: "back-to-back", d18: "dual-front" };
  return groups
    .map((group) => {
      const items = plans.filter((plan) => plan.group === group.id).map(planCard).join("");
      const id = anchors[group.id] ? ` id="${anchors[group.id]}"` : "";
      return `<section class="plan-group" data-group="${group.id}"><div class="group-label"${id}><h2>${group.title}</h2><p>${group.note}</p></div><div class="plan-grid">${items}</div></section>`;
    })
    .join("");
}

const listingLd = {
  "@type": "RealEstateListing",
  "@id": SITE + "/#listing",
  name: "Arbor Grove",
  url: SITE + "/",
  description:
    "Freehold townhomes by Royal Pine Homes in Castlemore, Brampton, along the West Humber River. Now selling from $779,900, with nine plans from 1,600 to 2,150 sq ft and completion estimated for 2028.",
  image: gallery.map(([file]) => SITE + "/images/gallery/" + file),
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brampton",
    addressRegion: "ON",
    addressCountry: "CA"
  },
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "779900",
    priceCurrency: "CAD",
    offerCount: 9,
    availability: "https://schema.org/PreOrder",
    url: SITE + "/pricing/"
  }
};

const residenceLd = {
  "@type": "Residence",
  "@id": SITE + "/#residence",
  name: "Arbor Grove",
  address: listingLd.address,
  floorSize: { "@type": "QuantitativeValue", minValue: 1600, maxValue: 2150, unitCode: "FTK", unitText: "sq ft" },
  numberOfRooms: { "@type": "QuantitativeValue", minValue: 3, maxValue: 4 },
  additionalProperty: { "@type": "PropertyValue", name: "Completion", value: "Estimated 2028" }
};

function pageHome() {
  const body = `
    <section class="hero">
      <img src="/images/gallery/block-16-front.webp" alt="Front view of an Arbor Grove townhome block in Castlemore, artist’s concept" width="1600" height="870" fetchpriority="high">
      <div class="hero-inner">
        <p class="eyebrow">Castlemore, Brampton · Now selling</p>
        <h1>Towns by the river, surrounded by nature.</h1>
        <p class="lede">Freehold townhomes by Royal Pine Homes, along the West Humber River. Nine plans, from 1,600 to 2,150 sq ft, priced from $779,900.</p>
        <div class="btn-row">
          <a class="btn btn-cream" href="/floor-plans/">View the floor plans</a>
          <a class="btn btn-line" href="/register/">Get VIP access</a>
        </div>
      </div>
    </section>
    <section class="stats" aria-label="Arbor Grove at a glance">
      <div><strong>From $779,900</strong><span>$711,000 incl. HST after rebate</span></div>
      <div><strong>9 floor plans</strong><span>3 and 4 bedroom towns</span></div>
      <div><strong>1,600–2,150</strong><span>square feet, 3 storeys</span></div>
      <div><strong>Est. 2028</strong><span>completion, now selling</span></div>
    </section>
    <section class="section">
      <div class="wrap split">
        <div>
          <p class="eyebrow">Arbor Grove</p>
          <h2>Freehold towns in Castlemore, by Royal Pine Homes.</h2>
          <p class="lede">Arbor Grove is a new community of freehold townhomes set along the West Humber River. Royal Pine’s line for it is simple: towns by the river, surrounded by nature.</p>
          <p>Nine plans are released, all 3 storeys. The 21′ back to back towns run from The Creekstone at 1,600 sq ft to The Woodland (Corner) at 1,840. The dual front towns are wider in living space: The Meadowlands and The Trailside at 18′, and The Valleygreen (End) and The Evergreen (Corner) at 24′, up to 2,150 sq ft.</p>
          <p>Phase 1 on the site plan faces Bendella Road and Bogart Place, with Byron Gate and Bashford Street, a park and two stormwater ponds. Further blocks are marked for later. Prices on this site come from Royal Pine Homes’ lists dated November 24, 2026.</p>
          <div class="btn-row">
            <a class="btn btn-forest" href="/homes/">Explore the homes</a>
            <a class="btn btn-line-dark" href="/pricing/">See pricing</a>
          </div>
        </div>
        <dl class="facts">
          <div><dt>Builder</dt><dd>Royal Pine Homes</dd></div>
          <div><dt>Setting</dt><dd>Castlemore, along the West Humber River</dd></div>
          <div><dt>Home type</dt><dd>Freehold townhomes, 3 storeys</dd></div>
          <div><dt>Deposit</dt><dd>$10,000 with the offer, then seven further payments, $80,000 in total</dd></div>
          <div><dt>Floor plans</dt><dd>Elevations are here. Printed plans open with <a href="/register/">VIP access</a>.</dd></div>
        </dl>
      </div>
    </section>
    <section class="quote-band">
      <div class="wrap">
        <figure>
          <blockquote>You’ll love living in Arbor Grove.</blockquote>
          <figcaption>Royal Pine Homes · Freehold towns by the river</figcaption>
        </figure>
      </div>
    </section>
    <section class="section">
      <div class="wrap-wide">
        <div class="section-head">
          <div>
            <p class="eyebrow">Two collections</p>
            <h2>Back to back, and dual front.</h2>
          </div>
          <p class="lede">Every home is a freehold town on three levels, with a garage on the ground floor. Corner and end plans add another face of windows.</p>
        </div>
        <div class="collection-grid">
          <a class="collection-card" href="/floor-plans/#back-to-back">
            <img src="/images/gallery/block-16-front.webp" alt="Back to back townhome block at Arbor Grove, artist’s concept" width="1600" height="870">
            <span><strong>21′ back to back</strong><em>Five plans · 1,600–1,840 sq ft · from $711,000 incl. HST after rebate</em></span>
          </a>
          <a class="collection-card" href="/floor-plans/#dual-front">
            <img src="/images/gallery/block-20-front-a.webp" alt="Dual front townhome streetscape at Arbor Grove, artist’s concept" width="1600" height="914">
            <span><strong>18′ and 24′ dual front</strong><em>Four plans · 1,950–2,150 sq ft · from $788,000 incl. HST after rebate</em></span>
          </a>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap-wide">
        <div class="section-head">
          <div>
            <p class="eyebrow">The nine plans</p>
            <h2>Find a plan, then open the drawing.</h2>
          </div>
          <p class="lede">Elevations below are artist’s concepts. Sizes are as printed by Royal Pine. <a href="/floor-plans/">Compare all nine</a>.</p>
        </div>
        ${planGroups()}
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Features and finishes</p>
            <h2>What Royal Pine has published.</h2>
          </div>
          <p class="lede">A short list from the builder’s features and finishes. The full schedule opens with VIP registration.</p>
        </div>
        <div class="feature-grid">
          <article class="feature"><b>2×6 exterior walls</b><p>Noted in Royal Pine’s standard features for Arbor Grove.</p></article>
          <article class="feature"><b>Quartz in the kitchen</b><p>Quartz kitchen countertops are part of the published finishes.</p></article>
          <article class="feature"><b>9′ ceilings</b><p>On the ground and main levels, as listed by the builder.</p></article>
          <article class="feature"><b>Oak staircase</b><p>A natural oak stair is included in the published features.</p></article>
          <article class="feature"><b>A garage on every plan</b><p>About 9′10″ by 20′, as printed on the floor plans. Driveway details are confirmed per home.</p></article>
          <article class="feature"><b>A limited-time offer</b><p>October 2026, and subject to change: décor credit, appliances, air conditioning and more. <a href="/pricing/">See the offer</a>.</p></article>
        </div>
      </div>
    </section>
    <section class="section band">
      <div class="wrap split">
        <div>
          <p class="eyebrow">Pricing</p>
          <h2>From $779,900, with a clear deposit path.</h2>
          <p class="lede">21′ towns from $779,900. 18′ dual front from $866,900. 24′ dual front from $906,900. The lower figures people quote, from $711,000, are the approximate price including HST after the rebate.</p>
          <div class="btn-row">
            <a class="btn btn-cream" href="/pricing/">Open the price list</a>
            <a class="btn btn-line" href="/register/">Request the full list</a>
          </div>
        </div>
        <div>
          <p>The deposit is $10,000 with the offer, then $10,000 at 60, 90, 120, 180, 220, 280 and 320 days. That is $80,000 in total. Completion is estimated for 2028. Some lots are subject to a premium, and every price should be confirmed by the builder before you rely on it.</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="wrap-wide">
        <div class="section-head">
          <div>
            <p class="eyebrow">Gallery</p>
            <h2>Picture the street, not just the plan.</h2>
          </div>
          <p class="lede">Royal Pine’s renderings show town-block streetscapes from the front and in perspective. They are artist’s concepts of the blocks, not of one model. <a href="/gallery/">Open the gallery</a>.</p>
        </div>
        <div class="gallery-grid">
          ${gallery
            .slice(0, 3)
            .map(
              ([file, w, h, alt]) =>
                `<a class="shot" href="/images/gallery/${file}" data-lightbox data-caption="${esc(alt)}"><img src="/images/gallery/${file}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy"></a>`
            )
            .join("")}
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap split">
        <figure class="site-figure">
          <a href="/images/site/site-plan.jpg" data-lightbox data-caption="Arbor Grove Phase 1 site plan">
            <img src="/images/site/site-plan.jpg" alt="Arbor Grove Phase 1 site plan, with town blocks on Bendella Road, Byron Gate and Bashford Street, a park and two stormwater ponds" width="1200" height="776">
          </a>
          <figcaption>Phase 1 site plan. Tap to enlarge. Layout is an artist’s concept and can change.</figcaption>
        </figure>
        <div>
          <p class="eyebrow">Castlemore</p>
          <h2>By the West Humber River.</h2>
          <p>The Phase 1 streets are Bendella Road, Bogart Place, Byron Gate and Bashford Street. The plan shows a park between the blocks and two stormwater ponds along the south edge, with more land held for future homes.</p>
          <p>The builder’s key map sits the community near Gore Road and Castlemore Road, by Gore Meadows Community Centre. No drive times have been published. Highways 427, 410 and 407, and Bramalea GO, are the routes buyers ask about.</p>
          <div class="btn-row">
            <a class="btn btn-forest" href="/location/">Location and site plan</a>
            <a class="btn btn-line-dark" href="/castlemore/">Castlemore guide</a>
          </div>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <div class="section-head">
          <div>
            <p class="eyebrow">Questions</p>
            <h2>Before you register.</h2>
          </div>
          <p class="lede">Short answers from what Royal Pine has published. The rest is in the <a href="/faq/">full FAQ</a>.</p>
        </div>
        ${faqs
          .slice(0, 4)
          .map(
            ([q, a]) =>
              `<details class="faq"><summary>${esc(q)}</summary><div class="faq-body"><p>${esc(a)}</p></div></details>`
          )
          .join("")}
      </div>
    </section>
    <section class="section band">
      <div class="wrap split">
        <div>
          <p class="eyebrow">VIP access</p>
          <h2>Open the plans and the full price list.</h2>
          <p class="lede">Register with the Arbor Grove sales team at RE/MAX Your Community Realty Inc., Brokerage. Bring the homes you want to talk through.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-cream" href="/register/">Get VIP access</a>
          <a class="btn btn-line" href="tel:${PHONE_TEL}">Call ${PHONE_DISPLAY}</a>
        </div>
      </div>
    </section>`;

  return layout({
    title: "Arbor Grove Brampton | Freehold Towns by Royal Pine Homes",
    description:
      "Arbor Grove by Royal Pine Homes is now selling: freehold towns by the West Humber River in Castlemore, Brampton, from $779,900. Nine plans, 1,600 to 2,150 sq ft.",
    path: "/",
    crumbs: [],
    preload: `<link rel="preload" as="image" href="/images/gallery/block-16-front.webp" fetchpriority="high">`,
    extraLd: [listingLd, residenceLd],
    body
  });
}

function pageHomes() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Homes", "/homes/"]])}
      <p class="eyebrow">The homes</p>
      <h1>Freehold townhomes at Arbor Grove.</h1>
      <p class="lede">Three-storey towns in two collections: 21′ back to back homes from 1,600 sq ft, and 18′ and 24′ dual front homes up to 2,150 sq ft. Pricing starts from $779,900.</p>
    </div></section>
    <section class="section">
      <div class="wrap prose">
        <p>Arbor Grove is made for buyers who want a freehold town in Castlemore rather than a condo apartment. Freehold generally means you own the home and the land under it. Royal Pine has not published whether any part of the community will also carry a shared monthly fee. That belongs in the builder’s documents, and it should be confirmed before you sign.</p>
        <h2>Back to back towns</h2>
        <p>Five plans share a 21′ back to back form: The Creekstone, The Creekstone (End), The Brookside (End), The Brookside (Corner) and The Woodland (Corner). Sizes run from 1,600 to 1,840 sq ft. End and corner homes pick up an extra exterior wall. Several plans include a den, and The Brookside (End) shows a living and dining room with an optional den.</p>
        <h2>Dual front towns</h2>
        <p>Four plans face the street on two sides. The Meadowlands (1,950 sq ft) and The Trailside (1,975 sq ft) are 18′. The Valleygreen (End) (2,075 sq ft) and The Evergreen (Corner) (2,150 sq ft) are 24′. Printed sizes for these plans include 8 to 18 sq ft of open area. The two 24′ plans can take an optional fourth bedroom on the upper floor. Every other plan is published as 3 bedrooms.</p>
        <p>Every floor plan shows a garage on the ground floor, about 9′10″ by 20′ as printed. Royal Pine’s published finishes include 2×6 exterior walls, quartz kitchen countertops, 9′ ceilings on the ground and main levels, and a natural oak staircase.</p>
        <p><a class="btn btn-forest" href="/floor-plans/">Compare the nine plans</a></p>
      </div>
    </section>`;
  return layout({
    title: "Arbor Grove Townhomes | Freehold Towns in Castlemore",
    description:
      "Arbor Grove freehold townhomes in Castlemore, Brampton: 21′ back to back and 18′ and 24′ dual front plans, 1,600 to 2,150 sq ft, by Royal Pine Homes.",
    path: "/homes/",
    crumbs: [["Homes", "/homes/"]],
    extraLd: [listingLd],
    body
  });
}

function pagePlans() {
  const itemList = {
    "@type": "ItemList",
    name: "Arbor Grove floor plans",
    itemListElement: plans.map((plan, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: plan.name,
      url: `${SITE}/floor-plans/${plan.slug}/`
    }))
  };
  const rows = plans
    .map(
      (plan) => `<tr>
        <td><a href="/floor-plans/${plan.slug}/">${esc(plan.name)}</a></td>
        <td>${esc(plan.collection)}</td>
        <td>${esc(plan.sqft)} sq ft</td>
        <td>${esc(plan.bedsLabel)}</td>
        <td>${esc(plan.elevations)}</td>
        <td>${esc(plan.priceDetail)}</td>
      </tr>`
    )
    .join("");
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Floor plans", "/floor-plans/"]])}
      <p class="eyebrow">Floor plans</p>
      <h1>Nine Arbor Grove floor plans.</h1>
      <p class="lede">All nine are 3 storey freehold towns by Royal Pine Homes. Elevations are on this page. The printed drawings open with VIP registration. Prices are from the November 24, 2026 lists.</p>
    </div></section>
    <section class="section">
      <div class="wrap-wide">
        <div class="filters" role="toolbar" aria-label="Filter floor plans">
          <button type="button" data-filter="all" aria-pressed="true">All nine</button>
          <button type="button" data-filter="b2b" aria-pressed="false">21′ back to back</button>
          <button type="button" data-filter="d18" aria-pressed="false">18′ dual front</button>
          <button type="button" data-filter="d24" aria-pressed="false">24′ dual front</button>
        </div>
        ${planGroups()}
        <h2 style="margin:48px 0 14px">Compare sizes and prices</h2>
        <div class="price-table-wrap">
          <table>
            <thead><tr><th>Plan</th><th>Collection</th><th>Size</th><th>Bedrooms</th><th>Elevations</th><th>From</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <p class="note">Dual front sizes include 8 to 18 sq ft of open area, as printed. Net prices are approximate, for qualified buyers. Some lots are subject to a premium. The Woodland (Corner) price is confirmed with the sales team.</p>
      </div>
    </section>`;
  return layout({
    title: "Arbor Grove Floor Plans | 9 Freehold Towns in Brampton",
    description:
      "All nine Arbor Grove floor plans: 21′ back to back and 18′ and 24′ dual front towns from 1,600 to 2,150 sq ft in Castlemore, Brampton. Prices from $711,000 incl. HST after rebate.",
    path: "/floor-plans/",
    crumbs: [["Floor plans", "/floor-plans/"]],
    extraLd: [itemList, listingLd],
    body
  });
}

function pagePlan(plan) {
  const related = plans.filter((item) => item.group === plan.group && item.slug !== plan.slug);
  const specs = [
    ["Home type", "Freehold townhome"],
    ["Collection", plan.collection],
    ["Size", plan.sqft + " sq ft"],
    ["Bedrooms", plan.bedsLabel],
    ["Storeys", "3"],
    ["Elevations", plan.elevations],
    ["Garage", "Ground floor, about 9′10″ × 20′ as printed"],
    ["Price", plan.priceDetail]
  ];
  const product = {
    "@type": "Product",
    name: plan.name + " at Arbor Grove",
    description: plan.about.join(" "),
    image: SITE + "/images/models/" + plan.slug + ".webp",
    brand: { "@id": SITE + "/#builder" },
    category: "Freehold townhome"
  };
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([
        ["Floor plans", "/floor-plans/"],
        [plan.name, `/floor-plans/${plan.slug}/`]
      ])}
      <p class="eyebrow">${esc(plan.collection)} · Artist’s concept</p>
      <h1>${esc(plan.name)}</h1>
      <p class="lede">${esc(plan.summary)} ${esc(plan.sqft)} sq ft in Castlemore, Brampton.</p>
    </div></section>
    <section class="section">
      <div class="wrap plan-hero">
        <figure class="plan-hero-media">
          <img src="/images/models/${plan.slug}.webp" alt="${esc(plan.alt)}" width="800" height="400">
          <figcaption class="caption">Elevation, artist’s concept. The dimensioned floor plan opens with VIP registration.</figcaption>
        </figure>
        <div>
          <dl class="spec-list">
            ${specs.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${esc(dd)}</dd></div>`).join("")}
          </dl>
          <div class="btn-row">
            <a class="btn btn-forest" href="/register/">Request this floor plan</a>
            <a class="btn btn-line-dark" href="/pricing/">All pricing</a>
          </div>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap prose">
        <h2>About ${esc(plan.name)}</h2>
        ${plan.about.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
        <p>Arbor Grove is now selling, with completion estimated for 2028. Prices, specifications and availability have to be confirmed by Royal Pine Homes.</p>
      </div>
    </section>
    ${
      related.length
        ? `<section class="section" style="padding-top:0"><div class="wrap-wide">
            <h2 style="margin-bottom:16px">Other ${esc(plan.collection)} plans</h2>
            <div class="plan-grid">${related.map(planCard).join("")}</div>
          </div></section>`
        : ""
    }`;
  return layout({
    title: `${plan.name} at Arbor Grove | ${plan.sqft} sq ft Townhome`,
    description: `${plan.name} is a ${plan.sqft} sq ft ${plan.collection} freehold town at Arbor Grove in Castlemore, Brampton. ${plan.priceDetail}.`,
    path: `/floor-plans/${plan.slug}/`,
    crumbs: [
      ["Floor plans", "/floor-plans/"],
      [plan.name, `/floor-plans/${plan.slug}/`]
    ],
    extraLd: [product],
    body
  });
}

function pagePricing() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Pricing", "/pricing/"]])}
      <p class="eyebrow">Price lists · November 24, 2026</p>
      <h1>Arbor Grove pricing.</h1>
      <p class="lede">Now selling from $779,900, about $711,000 including HST after the rebate. Collection prices below are the published starting points. Individual plans can sit higher, and some lots carry a premium.</p>
    </div></section>
    <section class="section">
      <div class="wrap">
        <div class="price-table-wrap">
          <table>
            <thead><tr><th>Collection</th><th>Plans</th><th>Size</th><th>List price from</th><th>Incl. HST after rebate</th></tr></thead>
            <tbody>
              <tr><td>21′ back to back</td><td>5</td><td>1,600–1,840 sq ft</td><td>$779,900</td><td>$711,000</td></tr>
              <tr><td>18′ dual front</td><td>2</td><td>1,950–1,975 sq ft</td><td>$866,900</td><td>$788,000</td></tr>
              <tr><td>24′ dual front</td><td>2</td><td>2,075–2,150 sq ft</td><td>$906,900</td><td>$823,000</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">Net prices are approximate, for qualified buyers. The Woodland (Corner) is confirmed individually with the sales team. See <a href="/floor-plans/">each plan</a> for the published starting price, including Ravine, Pond and Park series where Royal Pine has split them.</p>
        <h2 style="margin:42px 0 14px">Starting price by plan</h2>
        <div class="price-table-wrap">
          <table>
            <thead><tr><th>Plan</th><th>Size</th><th>Published from price</th></tr></thead>
            <tbody>
              ${plans.map((plan) => `<tr><td><a href="/floor-plans/${plan.slug}/">${esc(plan.name)}</a></td><td>${plan.sqft} sq ft</td><td>${esc(plan.priceDetail)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <h2 style="margin:42px 0 8px">Deposit</h2>
        <p>$10,000 with the offer, then $10,000 at each of the following days. Eight payments, $80,000 in total.</p>
        <ol class="steps">
          ${["With the offer", "60 days", "90 days", "120 days", "180 days", "220 days", "280 days", "320 days"]
            .map((when) => `<li><strong>$10,000</strong><span>${when}</span></li>`)
            .join("")}
        </ol>
        <h2 style="margin:42px 0 8px">Limited-time offer</h2>
        <div class="offer">
          <p>Royal Pine Homes published this offer in October 2026. It is the builder’s offer, and it is subject to change. Your sales representative confirms what applies on the day you buy.</p>
          <ul>
            <li>$10,000 to spend at the décor centre, HST included</li>
            <li>Free assignments</li>
            <li>An appliance package</li>
            <li>A complete central air conditioning system</li>
            <li>7½ inch laminate on the upper floor, including the bedrooms</li>
          </ul>
        </div>
        <p>Completion is estimated for 2028. Registered buyers receive the full price list. <a href="/register/">Ask for it here</a>, or call <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a>.</p>
      </div>
    </section>`;
  return layout({
    title: "Arbor Grove Prices | Towns from $779,900 in Brampton",
    description:
      "Arbor Grove price list: 21′ towns from $779,900, 18′ dual front from $866,900, 24′ dual front from $906,900. Deposit $80,000. Completion estimated 2028.",
    path: "/pricing/",
    crumbs: [["Pricing", "/pricing/"]],
    extraLd: [listingLd],
    body
  });
}

function pageGallery() {
  const shots = gallery
    .map(
      ([file, w, h, alt]) =>
        `<a class="shot" href="/images/gallery/${file}" data-lightbox data-caption="${esc(alt)}"><img src="/images/gallery/${file}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy"></a>`
    )
    .join("");
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Gallery", "/gallery/"]])}
      <p class="eyebrow">Renderings</p>
      <h1>Arbor Grove gallery.</h1>
      <p class="lede">Front views and perspective views of the town blocks, released by Royal Pine Homes. Every image is an artist’s concept of a streetscape, not a photo of one model.</p>
    </div></section>
    <section class="section"><div class="wrap-wide"><div class="gallery-grid mosaic">${shots}</div></div></section>`;
  return layout({
    title: "Arbor Grove Gallery | Townhome Renderings in Brampton",
    description:
      "Artist’s concepts of Arbor Grove townhome streetscapes in Castlemore, Brampton, by Royal Pine Homes. Front and perspective views of the town blocks.",
    path: "/gallery/",
    crumbs: [["Gallery", "/gallery/"]],
    body
  });
}

function pageLocation() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Location", "/location/"]])}
      <p class="eyebrow">Castlemore, Brampton</p>
      <h1>By the West Humber River.</h1>
      <p class="lede">Arbor Grove sits in Castlemore, along the West Humber River. Royal Pine describes the setting as freehold towns by the river, surrounded by nature.</p>
    </div></section>
    <section class="section">
      <div class="wrap split">
        <div>
          <div class="map-frame">
            <iframe title="Map of the Castlemore area of Brampton, near Gore Road and Castlemore Road" loading="lazy" referrerpolicy="no-referrer" src="https://www.openstreetmap.org/export/embed.html?bbox=-79.74%2C43.745%2C-79.66%2C43.795&amp;layer=mapnik&amp;marker=43.768%2C-79.708"></iframe>
          </div>
          <p class="caption">The pin marks the Castlemore area near Gore Road. It is not a surveyed corner of a lot. Phase 1 streets are on the site plan.</p>
        </div>
        <div class="prose">
          <h2>Phase 1 streets</h2>
          <p>Bendella Road, Bogart Place, Byron Gate and Bashford Street are the streets named on Royal Pine’s Phase 1 site plan. Blocks of 21′ back to back towns and 18′ and 24′ dual front towns line them. A park sits inside the plan, with two stormwater management ponds to the south. Land to the north and east is marked future residential.</p>
          <p>The key map on that plan places Arbor Grove near Gore Road and Castlemore Road, between McVean Road and The Gore Road, with Gore Meadows Community Centre nearby, north of Castlemore Road and south of Countryside Drive.</p>
          <p><a href="/commute/">Highways and GO</a> · <a href="/schools/">Schools</a> · <a href="/castlemore/">Castlemore guide</a></p>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:0">
      <div class="wrap">
        <figure class="site-figure">
          <a href="/images/site/site-plan.jpg" data-lightbox data-caption="Arbor Grove Phase 1 site plan">
            <img src="/images/site/site-plan.jpg" alt="Arbor Grove Phase 1 site plan showing blocks, the park, ponds, and a key map near Gore Road and Castlemore Road" width="1200" height="776">
          </a>
          <figcaption>Phase 1 site plan, November 2026. All plans are approximate and can change. E.&amp;O.E.</figcaption>
        </figure>
      </div>
    </section>`;
  return layout({
    title: "Arbor Grove Location | Castlemore by the West Humber",
    description:
      "Arbor Grove is in Castlemore, Brampton, along the West Humber River. Phase 1 streets include Bendella Road, Bogart Place, Byron Gate and Bashford Street.",
    path: "/location/",
    crumbs: [["Location", "/location/"]],
    extraLd: [residenceLd],
    body
  });
}

function pageCastlemore() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Castlemore", "/castlemore/"]])}
      <p class="eyebrow">Area guide</p>
      <h1>Castlemore, for Arbor Grove buyers.</h1>
      <p class="lede">Castlemore is the Brampton neighbourhood where Royal Pine is building Arbor Grove, along the West Humber River. This page stays with what is confirmed.</p>
    </div></section>
    <section class="section"><div class="wrap prose">
      <p>The setting is the reason the community is named the way it is. Royal Pine Homes describes Arbor Grove as freehold towns by the river, surrounded by nature. The Phase 1 site plan puts a park and two stormwater ponds inside the community, with the West Humber as the wider landscape.</p>
      <h2>Getting around</h2>
      <p>Drivers look at Highways 427, 410 and 407. Transit riders look at Bramalea GO and Brampton Transit. Nobody has published a drive time or a transit time from the site, so the useful next step is to map the trip from your own workplace. The <a href="/commute/">commute page</a> lists the routes and the official transit sites.</p>
      <h2>Schools, parks and care</h2>
      <p>School boundaries come from the Peel District School Board and the Dufferin-Peel Catholic District School Board, and they are confirmed against a future address, not against a community name. Parks and city services come from the City of Brampton and Peel Region. Trails and conservation land along the Humber are looked after by the Toronto and Region Conservation Authority. Hospital care in this part of the region is provided through William Osler Health System. Each of those sources is linked below, and again on the <a href="/schools/">schools</a> page.</p>
      <h2>The homes</h2>
      <p>Arbor Grove is now selling, from $779,900 ($711,000 incl. HST after rebate), with completion estimated for 2028. Nine floor plans are released. <a href="/register/">Register</a> to open the drawings and the full price list.</p>
      <h2>Official sources</h2>
      <ul>${sources.map(([name, href]) => `<li><a href="${href}" rel="noopener noreferrer">${esc(name)}</a></li>`).join("")}</ul>
    </div></section>`;
  return layout({
    title: "Castlemore Brampton | Area Guide for Arbor Grove",
    description:
      "A Castlemore, Brampton area guide for Arbor Grove buyers: the West Humber River setting, highways, Bramalea GO, and where to confirm schools and services.",
    path: "/castlemore/",
    crumbs: [["Castlemore", "/castlemore/"]],
    body
  });
}

function pageSchools() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Schools", "/schools/"]])}
      <p class="eyebrow">Schools</p>
      <h1>Schools near Arbor Grove.</h1>
      <p class="lede">Royal Pine has not published a school list for Arbor Grove. Boundaries are set by the boards, and they should be checked against a future address.</p>
    </div></section>
    <section class="section"><div class="wrap prose">
      <p>Public school boundaries in Brampton are set by the Peel District School Board. Catholic school boundaries are set by the Dufferin-Peel Catholic District School Board. A community name is not a boundary. When a civic address exists, each board can confirm the designated schools.</p>
      <p>Until that address is confirmed, this page will not guess at school names or walking times. If you are buying for a particular school, ask the sales team to check the lot you are considering, and check the same address with the board yourself before you waive a condition.</p>
      <div class="link-grid">
        <a class="link-card" href="https://www.peelschools.org/" rel="noopener noreferrer"><strong>Peel District School Board</strong><span>Public elementary and secondary boundaries.</span></a>
        <a class="link-card" href="https://www.dpcdsb.org/" rel="noopener noreferrer"><strong>Dufferin-Peel Catholic</strong><span>Catholic elementary and secondary boundaries.</span></a>
        <a class="link-card" href="/castlemore/"><strong>Castlemore guide</strong><span>The river setting, highways and local services.</span></a>
      </div>
    </div></section>`;
  return layout({
    title: "Schools Near Arbor Grove | Castlemore, Brampton",
    description:
      "How to confirm schools for Arbor Grove in Castlemore, Brampton. Boundaries come from the Peel District School Board and the Dufferin-Peel Catholic District School Board.",
    path: "/schools/",
    crumbs: [["Schools", "/schools/"]],
    body
  });
}

function pageCommute() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Commute", "/commute/"]])}
      <p class="eyebrow">Getting there</p>
      <h1>Commuting from Arbor Grove.</h1>
      <p class="lede">Drivers look at Highways 427, 410 and 407. Transit riders look at Bramalea GO and Brampton Transit. No travel time from the site has been published.</p>
    </div></section>
    <section class="section"><div class="wrap prose">
      <p>Arbor Grove’s key map sits the community in east Brampton, near Gore Road and Castlemore Road. From that part of the city, Highway 427 is the north-south highway to the east, Highway 410 is to the west, and Highway 407 crosses above them. Which one is useful depends on where you work, and on the time of day. A published minute-count would go stale the week it was written, so this page does not invent one.</p>
      <p>Bramalea GO is the GO station buyers in this area ask about. Brampton Transit runs the local bus network. Plan a specific trip on those two sites, and the sales team can walk the route with you from the lot you are considering.</p>
      <div class="link-grid">
        <a class="link-card" href="https://www.gotransit.com/" rel="noopener noreferrer"><strong>GO Transit</strong><span>Bramalea GO schedules and fares.</span></a>
        <a class="link-card" href="https://www.brampton.ca/EN/residents/transit/Pages/welcome.aspx" rel="noopener noreferrer"><strong>Brampton Transit</strong><span>Local bus routes.</span></a>
        <a class="link-card" href="/location/"><strong>The location</strong><span>Site plan, streets and the river setting.</span></a>
      </div>
    </div></section>`;
  return layout({
    title: "Commute from Arbor Grove | Highways 427, 410, 407 and GO",
    description:
      "Commute notes for Arbor Grove in Castlemore, Brampton: Highways 427, 410 and 407, Bramalea GO and Brampton Transit. No site travel time has been published.",
    path: "/commute/",
    crumbs: [["Commute", "/commute/"]],
    body
  });
}

function pageBuilder() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["The builder", "/builder/"]])}
      <p class="eyebrow">The builder</p>
      <h1>Built by Royal Pine Homes.</h1>
      <p class="lede">Royal Pine Homes is building Arbor Grove in Castlemore. Its line for the project is freehold towns by the river, surrounded by nature.</p>
    </div></section>
    <section class="section"><div class="wrap split">
      <div class="prose">
        <p>Royal Pine has released nine floor plans, a features and finishes schedule, streetscape renderings, the Phase 1 site plan, and price lists dated November 24, 2026. Starting prices run from $779,900, about $711,000 including HST after the rebate.</p>
        <p>Published standard features include 2×6 exterior walls, quartz kitchen countertops, 9′ ceilings on the ground and main levels, and a natural oak staircase. Every plan shows a garage. A limited-time offer from October 2026 adds a décor credit, appliances, central air and upper-floor laminate, subject to change.</p>
        <p>The company site is the place for Royal Pine’s own story. This page is about Arbor Grove only.</p>
        <p><a class="btn btn-forest" href="https://royalpinehomes.com/" rel="noopener noreferrer">Royal Pine Homes</a></p>
      </div>
      <div>
        <img src="/images/logos/royal-pine.png" alt="Royal Pine Homes" width="588" height="326">
        <p class="note">Arbor Grove is presented here by RE/MAX Your Community Realty Inc., Brokerage. Prices and specifications are confirmed by the builder.</p>
      </div>
    </div></section>`;
  return layout({
    title: "Royal Pine Homes | Builder of Arbor Grove Brampton",
    description:
      "Royal Pine Homes is the builder of Arbor Grove, freehold townhomes in Castlemore, Brampton, now selling from $779,900 with nine released floor plans.",
    path: "/builder/",
    crumbs: [["The builder", "/builder/"]],
    body
  });
}

function pageFaq() {
  const faqLd = {
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  };
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["FAQ", "/faq/"]])}
      <p class="eyebrow">FAQ</p>
      <h1>Questions buyers ask about Arbor Grove.</h1>
      <p class="lede">Prices, parking, fees, timing and how to register. Where Royal Pine has not published a detail, the answer says so.</p>
    </div></section>
    <section class="section"><div class="wrap">
      ${faqs
        .map(
          ([q, a]) =>
            `<details class="faq"><summary>${esc(q)}</summary><div class="faq-body"><p>${esc(a)}</p></div></details>`
        )
        .join("")}
      <p class="note">The answers quote Royal Pine’s released material, including price lists dated November 24, 2026, and the October 2026 offer. Confirm anything you intend to rely on with the builder.</p>
    </div></section>`;
  return layout({
    title: "Arbor Grove FAQ | Prices, Parking, Fees and Completion",
    description:
      "FAQ for Arbor Grove in Brampton: prices from $779,900, nine floor plans, parking, monthly fees, the deposit, incentives, and a 2028 completion estimate.",
    path: "/faq/",
    crumbs: [["FAQ", "/faq/"]],
    extraLd: [faqLd],
    body
  });
}

function pageTowns() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Townhomes in Brampton", "/brampton-townhomes/"]])}
      <p class="eyebrow">Brampton townhomes</p>
      <h1>New freehold townhomes for sale in Brampton.</h1>
      <p class="lede">Arbor Grove is Royal Pine Homes’ new townhome community in Castlemore, now selling from $779,900, with completion estimated for 2028.</p>
    </div></section>
    <section class="section"><div class="wrap prose">
      <p>If you are comparing townhomes for sale in Brampton, Arbor Grove is a pre-construction freehold community rather than a resale condo townhouse. You are buying from plans, with a deposit paid over time, and a closing estimated in 2028.</p>
      <p>There are nine plans, 1,600 to 2,150 sq ft, all 3 storeys. The 21′ back to back collection starts at $779,900 ($711,000 incl. HST after rebate). The 18′ dual front collection starts at $866,900 ($788,000). The 24′ dual front collection starts at $906,900 ($823,000). The deposit is $10,000 with the offer and $10,000 on seven later dates, $80,000 in total. Royal Pine released these price lists on November 24, 2026.</p>
      <p>The community is in Castlemore, along the West Humber River, with Phase 1 on Bendella Road, Bogart Place, Byron Gate and Bashford Street.</p>
      <div class="link-grid">
        <a class="link-card" href="/floor-plans/"><strong>Floor plans</strong><span>Nine designs, with sizes and starting prices.</span></a>
        <a class="link-card" href="/pricing/"><strong>Pricing</strong><span>Collections, deposits and the current offer.</span></a>
        <a class="link-card" href="/location/"><strong>Location</strong><span>Castlemore, the river and the site plan.</span></a>
      </div>
      <p><a class="btn btn-forest" href="/register/">Register for VIP access</a></p>
    </div></section>`;
  return layout({
    title: "Townhomes for Sale in Brampton | New Freehold Arbor Grove",
    description:
      "New freehold townhomes for sale in Brampton: Arbor Grove by Royal Pine Homes in Castlemore, from $779,900, 1,600 to 2,150 sq ft, completion estimated 2028.",
    path: "/brampton-townhomes/",
    crumbs: [["Townhomes in Brampton", "/brampton-townhomes/"]],
    extraLd: [listingLd],
    body
  });
}

function pageRegister() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["VIP access", "/register/"]])}
      <p class="eyebrow">VIP access</p>
      <h1>Open the floor plans and the price list.</h1>
      <p class="lede">Tell the Arbor Grove sales team which homes you want to see. The printed plans and the full price list are shared with registered buyers.</p>
    </div></section>
    <section class="section"><div class="wrap form-grid">
      <div class="prose">
        <p>This enquiry goes to RE/MAX Your Community Realty Inc., Brokerage, the team presenting Arbor Grove. Call <a href="tel:${PHONE_TEL}">${PHONE_DISPLAY}</a> or email <a href="mailto:${EMAIL}">${EMAIL}</a> if you would rather not use the form.</p>
        <p>Have a plan in mind? Mention The Creekstone, The Meadowlands, The Evergreen, or whichever design you want to start with. Prices currently start from $779,900.</p>
        <p>The form opens an email to the sales team. It does not store your details on this website.</p>
      </div>
      <form id="vip-form" novalidate>
        <label>Full name <input name="name" autocomplete="name" required></label>
        <label>Email <input name="email" type="email" autocomplete="email" required></label>
        <label>Phone <input name="phone" type="tel" autocomplete="tel" required></label>
        <label>Are you a real estate agent?
          <select name="agent">
            <option value="No">No</option>
            <option value="Yes">Yes</option>
          </select>
        </label>
        <label>What do you want to see? <textarea name="message" placeholder="A plan, a budget, or a question."></textarea></label>
        <div class="hp" aria-hidden="true">
          <label>Company <input name="company" tabindex="-1" autocomplete="off"></label>
        </div>
        <label class="check">
          <input type="checkbox" name="consent" value="yes" required>
          <span>I agree that RE/MAX Your Community Realty Inc., Brokerage may contact me by email, text and phone, including automated messages and calls, about Arbor Grove by Royal Pine Homes and my enquiry. I can withdraw consent at any time.</span>
        </label>
        <p class="form-error" hidden></p>
        <button class="btn btn-forest" type="submit">Email the sales team</button>
        <div class="form-success" hidden>
          <p><strong>Your enquiry is ready to send.</strong> If your email app did not open, copy the note below to <a href="mailto:${EMAIL}">${EMAIL}</a>, or call ${PHONE_DISPLAY}.</p>
          <pre data-summary style="white-space:pre-wrap;font:inherit"></pre>
        </div>
      </form>
    </div></section>`;
  return layout({
    title: "VIP Access | Arbor Grove Floor Plans and Prices",
    description:
      "Register for Arbor Grove VIP access. Open the nine Royal Pine Homes floor plans and the Brampton price list with the sales team at RE/MAX Your Community Realty.",
    path: "/register/",
    crumbs: [["VIP access", "/register/"]],
    body
  });
}

function pagePrivacy() {
  const body = `
    <section class="page-hero"><div class="wrap">
      ${crumbsHtml([["Privacy", "/privacy/"]])}
      <h1>Privacy</h1>
      <p class="lede">How an enquiry about Arbor Grove is handled on this site.</p>
    </div></section>
    <section class="section"><div class="wrap prose">
      <p>Arbor Grove is presented by RE/MAX Your Community Realty Inc., Brokerage. The homes are built by Royal Pine Homes.</p>
      <p>The VIP form on this website does not save your details to a database. Choosing “Email the sales team” opens an email to ${EMAIL} in your own mail app. If you send that email, or if you call ${PHONE_DISPLAY}, you are contacting the brokerage.</p>
      <p>If you agree on the form, the brokerage may contact you by email, text and phone, including automated messages and calls, about Arbor Grove and your enquiry. You can withdraw that consent at any time by telling the brokerage, or by emailing ${EMAIL}.</p>
      <p>This page is a plain description of the form. It is not the brokerage’s full privacy policy. Ask the sales team if you need that document.</p>
    </div></section>`;
  return layout({
    title: "Privacy | Arbor Grove Brampton",
    description: "How VIP enquiries about Arbor Grove are sent to RE/MAX Your Community Realty Inc., Brokerage.",
    path: "/privacy/",
    crumbs: [["Privacy", "/privacy/"]],
    body
  });
}

function page404() {
  const body = `
    <section class="page-hero"><div class="wrap">
      <p class="eyebrow">404</p>
      <h1>That page is not on the site.</h1>
      <p class="lede">The homes, prices and location are still here.</p>
      <div class="btn-row">
        <a class="btn btn-forest" href="/">Back to Arbor Grove</a>
        <a class="btn btn-line-dark" href="/floor-plans/">Floor plans</a>
      </div>
    </div></section>`;
  return layout({
    title: "Page not found | Arbor Grove",
    description: "This page is not part of the Arbor Grove website.",
    path: "/404.html",
    robots: "noindex, follow",
    body
  });
}

const pages = [
  ["index.html", pageHome()],
  ["homes/index.html", pageHomes()],
  ["floor-plans/index.html", pagePlans()],
  ...plans.map((plan) => [`floor-plans/${plan.slug}/index.html`, pagePlan(plan)]),
  ["pricing/index.html", pagePricing()],
  ["gallery/index.html", pageGallery()],
  ["location/index.html", pageLocation()],
  ["castlemore/index.html", pageCastlemore()],
  ["schools/index.html", pageSchools()],
  ["commute/index.html", pageCommute()],
  ["builder/index.html", pageBuilder()],
  ["faq/index.html", pageFaq()],
  ["brampton-townhomes/index.html", pageTowns()],
  ["register/index.html", pageRegister()],
  ["privacy/index.html", pagePrivacy()],
  ["404.html", page404()]
];

for (const [rel, html] of pages) write(rel, html);

const urls = [
  ["/", "1.0"],
  ["/homes/", "0.8"],
  ["/floor-plans/", "0.9"],
  ...plans.map((plan) => [`/floor-plans/${plan.slug}/`, "0.8"]),
  ["/pricing/", "0.9"],
  ["/gallery/", "0.7"],
  ["/location/", "0.8"],
  ["/castlemore/", "0.7"],
  ["/schools/", "0.6"],
  ["/commute/", "0.6"],
  ["/builder/", "0.6"],
  ["/faq/", "0.8"],
  ["/brampton-townhomes/", "0.7"],
  ["/register/", "0.7"],
  ["/privacy/", "0.3"]
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ([path, priority]) => `  <url>
    <loc>${SITE}${path}</loc>
    <lastmod>2026-11-27</lastmod>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
writeFileSync(join(ROOT, "sitemap.xml"), sitemap);
writeFileSync(
  join(ROOT, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`
);

console.log(`Wrote ${pages.length} pages`);
