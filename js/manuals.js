/* Finding parts and manuals: shared by every watch. */
const LOOKUP_STEPS = [
  ["Find the number", "Look under the balance, on the bridges and under the rotor. Copy every letter, number and logo exactly."],
  ["Measure it", "Measure the width of the movement in millimeters, without the crown. It separates movements that look alike."],
  ["Search the number", "Try the maker and number together in Ranfft DB, then in EmmyWatch. Look for the beat rate, lift angle and any related movements."],
  ["Look for the manual", "Search for the number plus “technical guide”, “service sheet” or “PDF”. Try the Cousins document library too."],
  ["No number? Match the shape", "Compare the shape of the levers under the dial, not the bridges. Bridges are often restyled, but those levers usually stay the same."],
  ["Still stuck? Ask", "Post clear photos of both sides and the width on a repair forum. Say what you've already tried."]
];
const LOOKUP_SITES = [
  { name: "Ranfft DB", url: "https://ranfft.org/", use: "Identify a movement", why: "A large database of movements with specs, parts and which movements share them. Start here." },
  { name: "EmmyWatch", url: "https://www.emmywatch.com/", use: "Match parts", why: "Open its Database menu to see a movement's parts list and which other movements use the same part." },
  { name: "Cousins UK documents", url: "https://www.cousinsuk.com/document/department/watch-movements", use: "Manuals", why: "Service sheets and parts sheets as PDFs. It's a UK shop, so check shipping before you order parts." },
  { name: "Watch Repair Talk", url: "https://www.watchrepairtalk.com/", use: "Ask people", why: "A friendly forum with a beginners' section and many photo walkthroughs." },
  { name: "Caliber Corner", url: "https://calibercorner.com/", use: "Modern movements", why: "Short pages on modern movements, plus a forum for identifying unknown ones." },
  { name: "Pocket Watch Database", url: "https://pocketwatchdatabase.com/", use: "American pocket watches", why: "Look up American pocket watches by maker and serial number." }
];
const PART_TIPS = [
  "Buy a whole donor movement first. For low-cost movements it's often cheaper than one new part.",
  "Search by movement number, not by watch brand.",
  "Compare the photo with your part from both sides. Listings are often wrong.",
  "For a mainspring, match the height, thickness and length, and check how its outer end hooks on.",
  "For a stem, match the movement number and thread size. Buy two, since they need cutting to length.",
  "For hands, match all three hole sizes. For a dial, match the width and the position of its feet.",
  "Keep dead movements. Screws, springs and jewels from them will save you later."
];
const CHEAP_TIPS = [
  "Names like “2004” or “2813” may cover several versions. Two that look alike may not share parts.",
  "Individual parts are rarely sold. Buy two or three of the same movement from one seller at the same time.",
  "Run a new one for a day before you take it apart, so you know how it behaved to begin with.",
  "Expect dry, uneven or excess oil even on a new one. Cleaning and oiling may help a lot.",
  "Go gently on the screws. Some are soft, and their slots or tips can break.",
  "Treat jewel counts, “gold” and extra functions in listings as claims, not facts."
];
