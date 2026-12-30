// Apps that are live on the Mac App Store. Product pages and the home page read from here.
/** @type {Record<string, { url: string, price: string }>} */
// store: the button label. Mac-only apps use the default "Mac App Store"; apps on iPhone and iPad too say "App Store".
/** @type {Record<string, { url: string, price: string, store?: string }>} */
export const appStore = {
  fusionmd:     { url: "https://apps.apple.com/us/app/fusionmd/id6794668416", price: "Free 30-day trial · one-time purchase" },
  kitchencalc:  { url: "https://apps.apple.com/us/app/kitchencalc-cooking-converter/id6819032993", price: "US$4.99 · one-time purchase", store: "App Store" },
  morph:        { url: "https://apps.apple.com/us/app/morph-word-ladder/id6834546211", price: "Free daily puzzle · Full Game US$4.99 one-time purchase", store: "App Store" },
  kippu:        { url: "https://apps.apple.com/us/app/kippu-number-dominoes/id6840187973", price: "Free · Full Game US$4.99 one-time purchase", store: "App Store" },
  networknotes: { url: "https://apps.apple.com/us/app/network-notes-local-messaging/id6819061711", price: "Free" },
  panorama:     { url: "https://apps.apple.com/us/app/panorama-location-insights/id6819061396", price: "Free 10-day trial · Panorama Pro US$29.99 one-time purchase" },
};

export const products = [
  {
    id: "fusionmd",
    title: "FusionMD",
    icon: "/images/products/fusionmd/icon.png",
    description: "A native Mac document studio — Markdown editor, AI writing assistant, template engine, and professional publishing pipeline in one app. Exports to IDML for Affinity and InDesign, and now to braille in 40 languages.",
    active: true
  },
  {
    id: "polywrite",
    title: "PolyWrite",
    icon: "/images/products/polywrite/icon.png",
    description: "The writing app TextEdit should have been. Plain text, rich text, and Markdown in one native Mac editor — with an AI assistant, Apple Translation, 24 themes, and automatic spell check in every language you type.",
    active: true
  },
  {
    id: "ordina",
    title: "Ordina",
    icon: "/images/products/ordina/icon.png",
    description: "Index every file on every drive and search them all in under a second. Internal, external, network, cloud, and remote drives — one search box reaches everything.",
    active: true
  },
  {
    id: "checkthis",
    title: "CheckThis",
    icon: "/images/products/checkthis/icon.png",
    description: "Email phishing and fraud analysis for Apple Mail. A silent Mail extension color-codes your inbox, and one click delivers a full forensic verdict on any email.",
    active: true
  },
  {
    id: "accountcache",
    title: "AccountCache",
    icon: "/images/products/accountcache/icon.png",
    description: "Your complete account directory for Mac. One secure place for every service, subscription, and credential you manage — with smart reports, import from any password manager, and a one-time purchase.",
    active: true
  },
  {
    id: "superflyer",
    title: "SuperFlyer",
    icon: "/images/products/superflyer/icon.png",
    description: "Comics that move. Make comics, flyers and school projects with balloons, sound effects and comic looks, draw with Image Playground, and share a flip-book that plays on any phone. Free.",
    active: true
  },
  {
    id: "panorama",
    title: "Panorama",
    icon: "/images/products/panorama/icon.png",
    description: "Location intelligence for Mac. Search any city or address and get a full profile built from 35+ live data sources — demographics, health, safety, economy, climate, AI Verdict, city comparison, and an in-depth PDF report.",
    active: true
  },
  {
    id: "kitchencalc",
    title: "KitchenCalc",
    icon: "/images/products/kitchencalc/icon.png",
    description: "The native Mac kitchen converter for cooks and bakers. Convert volumes, weights, and ingredients by density. Substitute pan sizes with material-aware temperature notes. Scale recipes with AI-powered ingredient import.",
    active: true
  },
  {
    id: "morph",
    title: "Morph",
    icon: "/images/products/morph/icon.png",
    description: "A word ladder game in English, French, Spanish and German. Change one letter at a time to turn one word into another, in one language or across two. A free puzzle every day for Mac, iPhone and iPad.",
    active: true
  },
  {
    id: "drift",
    title: "Drift",
    icon: "/images/products/drift/icon.png",
    description: "A word association game. Get from one word to another through everyday links, like bread to cheese, with AI judging every move and a challenge if you disagree. In English, French, Spanish and German, with a free puzzle every day for Mac, iPhone and iPad.",
    active: true
  },
  {
    id: "kippu",
    title: "Kippu",
    icon: "/images/products/kippu/icon.png",
    description: "Falling number dominoes. Line up tiles that add up to ten and they clear. Named after the Japanese train ticket, whose four-digit number passengers turn into ten. Free to play on Mac, iPhone and iPad.",
    active: true
  },
  {
    id: "networknotes",
    title: "Network Notes",
    icon: "/images/products/networknotes/icon.png",
    description: "Free local-network messaging for Mac. Send notes, images, and links to anyone on your home network — no server, no internet, no account. Peer-to-peer encrypted. The spiritual successor to Adium.",
    active: true
  },
  // PolySpeak suite: held back from the site 2026-11-19 (Geoff: don't confuse App Review).
  // Its pages are in archive/polyspeak-suite/.
  //   {
  //     id: "polyspeak",
  //     title: "PolySpeak",
  //     icon: "/images/products/comingsoon/icon1.png",
  //     description: "Real performances, carried by AI voices — not flat AI reading. PolySpeak captures how someone actually performs a line and carries that performance through an AI voice, the same principle motion capture uses for CG characters. Five connected Mac apps: write, cast, capture, and produce.",
  //     active: true
  //   },
  // Coming-soon products — kept for reference, not rendered on site
  // {
  //   id: "atlas",
  //   title: "Atlas",
  //   icon: "/images/products/comingsoon/icon2.png",
  //   description: "A knowledge engine that helps you map, explore, and understand complex topics.",
  //   active: false
  // },
  // {
  //   id: "localintelligence",
  //   title: "Local Intelligence",
  //   icon: "/images/products/comingsoon/icon3.png",
  //   description: "A privacy-first personal AI that runs entirely on your device.",
  //   active: false
  // }
];
