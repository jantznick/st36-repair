/* Everything outside the movement: case, crystal, dial, hands, crown and band. Shared by every watch. */
const OUTER_PARTS = [
  { name: "Case", what: "The metal body that holds everything. Its inside shape has to suit your movement and dial.", measure: "Width without the crown, and the dial size it takes.", buy: "Buy one sold for your exact movement. It often comes with the crystal, crown and case back." },
  { name: "Case back", what: "The cover underneath. It screws in, snaps on, or is held by small screws.", measure: "Its width, and how it's held on.", buy: "It has to match the case, so buy them together or find a donor watch." },
  { name: "Crystal", what: "The clear window over the dial. Acrylic scratches easily but polishes out. Mineral glass is harder. Sapphire is hardest to scratch, but can shatter.", measure: "Width in two or three places, to 0.1 mm or better. Also the edge thickness, and flat or domed.", buy: "Parts suppliers sell them by size. Replace the gasket at the same time." },
  { name: "Bezel", what: "The ring around the crystal. Some are part of the case, some snap on and some turn.", measure: "Inside and outside width.", buy: "Buy by case model. Turning bezels rarely swap between different cases." },
  { name: "Gaskets", what: "Rubber or plastic rings that keep out dust and water, at the crystal, crown and case back.", measure: "Inside width and thickness.", buy: "Cheap, and sold in sets. Fit new ones whenever you open an old watch." },
  { name: "Dial", what: "The face. Small pins on the back, called dial feet, hold it in place.", measure: "Width, foot positions, and where the date and small seconds sit.", buy: "Buy one made for your movement and crown position. Glue is a last resort." },
  { name: "Hands", what: "Each one presses onto its own post. The holes have to match the movement.", measure: "All three hole sizes, plus the length from hole to tip.", buy: "Buy a set sold for your movement number." },
  { name: "Crown & stem", what: "The crown screws onto the stem. The stem fits the movement, and the crown fits the case.", measure: "Stem thread, crown width, and the width of the tube in the case.", buy: "Buy the stem by movement number and the crown by case. Buy a spare stem, because you cut it to length." },
  { name: "Movement ring", what: "A plastic or metal ring that centers a small movement in a larger case.", measure: "The movement's width and the inside of the case.", buy: "Usually comes with the case. Some movements, like the NH35, have their own." },
  { name: "Band & spring bars", what: "Leather, rubber, fabric or metal. Sprung pins, called spring bars, hold it between the lugs.", measure: "Lug width: the gap between the lugs, in millimeters.", buy: "The easiest part to source. Match the lug width exactly." }
];
const OUTER_FIT = [
  ["Seagull ST3620", "Small seconds at 6 o'clock. Cases on sale take dials from about 34.5 to 39 mm, so buy the case and dial together.", "More than one size is sold for this family. Measure yours before you order."],
  ["Seiko NH35", "28.5 mm, about 0.4 mm thick, with a date window. Match the feet to your crown: at 3 o'clock they sit at about 8 and 38 minutes, at 3.8 about 12 and 42.", "1.50 mm hour, 0.90 mm minute, 0.20 mm seconds"],
  ["Seiko NH36", "The same as the NH35, but with a wider window for the day and date.", "The same as the NH35"],
  ["Gold skeleton “2004”", "Not published. The movement is 27 mm wide. Look for a case and dial ring sold for this exact movement.", "Not published. Measure yours."],
  ["Older or unknown watch", "Keep the original if you can. Otherwise measure the width and the feet positions.", "Measure all three posts on the movement."]
];
const OUTER_ORDER = [
  ["Movement", "Everything else has to fit it."],
  ["Case", "Choose one sold for that movement. Note the dial size and crown position."],
  ["Dial", "Match the movement, dial size and crown position."],
  ["Hands", "Match the hole sizes, then check the length against the dial."],
  ["Stem and crown", "Fit the stem once the movement is in the case, then cut it to length."],
  ["Band", "Match the lug width."]
];
const OUTER_SHOPS = [
  { name: "Esslinger", url: "https://www.esslinger.com/", use: "Crystals, gaskets, bands", why: "A US watch parts supplier with tools and measuring guides. Good for general repairs." },
  { name: "Cousins UK", url: "https://www.cousinsuk.com/", use: "Nearly everything", why: "A very large UK range, including crystals, crowns, stems and hands. Check shipping first." },
  { name: "namokiMODS", url: "https://www.namokimods.com/", use: "NH35 and NH36 builds", why: "Cases, dials, hands and crystals made to fit Seiko-type movements." },
  { name: "Long Island Watch", url: "https://longislandwatch.com/collections/watch-mod-parts", use: "NH35 and NH36 builds", why: "A US shop with a section of parts for modified Seiko-type watches." },
  { name: "Delugs", url: "https://delugs.com/pages/find-your-lug-width", use: "Bands", why: "Straps, plus a page that helps you work out your lug width." },
  { name: "eBay", url: "https://www.ebay.com/", use: "Old or odd parts", why: "Best for donor watches and discontinued parts. Search by movement number or case number." }
];
const OUTER_OLD = [
  "Look inside the case back for a case number. It's the best search term for a matching case, crystal or crown.",
  "A donor watch with a dead movement often costs less than a case, dial and hands bought separately.",
  "Keep the original dial and hands on an old watch, even if they're worn. Replacing them can lower its value.",
  "Watch for repainted dials sold as original. Uneven printing and misspelled words are common signs.",
  "Avoid parts with a brand logo unless they came from that brand. Many are fakes.",
  "Budget for the outside too. A cheap watch with a ruined case can cost more to finish than a better one."
];
