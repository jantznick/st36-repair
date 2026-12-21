/* The watches this guide covers. To add one, add an entry with the same fields. */
const MOVEMENTS = [
  {
    id: "st36",
    name: "ST3620",
    fullName: "Seagull ST3620",
    tagline: "Hand-wound · best to learn on",
    PARTS, STEPS, LUBE, SPECS, TERMS,
    hero: {
      eyebrow: "Hand-wound · 17 jewels · 18,000 vph",
      ledes: [
        "A Chinese-made movement that is a part-for-part copy of the Swiss ETA/Unitas 6498, dressed up in the style of IWC's 98000-series. Big, sturdy and forgiving, it's the classic movement to learn watchmaking on.",
        "This guide takes you from a running watch to a pile of clean parts and back again, explaining what every part does along the way."
      ],
      img: "imgs/st3620.jpg", alt: "The Seagull ST3620, back of the movement"
    },
    family: {
      title: "The family tree",
      figures: [
        ["imgs/eta6498.png", "ETA Unitas 6498", "The Swiss original, in its plain finish.", false],
        ["imgs/st3620.jpg", "Seagull ST3620", "The same mechanics, with chevron decoration.", true],
        ["imgs/iwcreg.jpg", "IWC 98000-series", "IWC's development of the 6498, and the look the ST3620 copies.", false]
      ]
    },
    flowRows: [
      ["1 · Winding", ["stem", "windingpinion", "crownwheel", "ratchet"]],
      ["2 · Power & gear train", ["barrel", "centerwheel", "thirdwheel", "fourthwheel", "escapewheel"]],
      ["3 · Escapement & timekeeping", ["escapewheel", "palletfork", "balance", "hairspring"]],
      ["4 · Motion works (drives the hands, from the center wheel)", ["centerwheel", "cannonpinion", "minutewheel", "hourwheel"]]
    ],
    speeds: [
      ["Center wheel", "1 turn per hour. It carries the minute hand."],
      ["Fourth wheel", "1 turn per minute. It carries the small seconds hand."],
      ["Hour wheel", "1 turn per 12 hours, geared down 12:1 through the minute wheel."],
      ["Balance", "18,000 vph, which means 5 ticks every second."]
    ],
    flowFig: ["imgs/cannon-hour-minute.jpg", "Motion works, cross-section", "The cannon pinion grips the center shaft by friction only, so setting the hands doesn't drag the gear train around.", false],
    escapementLearn: STEPS.find((s) => s.id === "d3").learn,
    lubeNote: "These are common choices, listed as a guide. Any equivalent watch-grade lubricant works.",
    specsFig: ["imgs/st3620.jpg", "Seagull ST3620", "Back of the movement: ratchet wheel, crown wheel, and the balance cock with its SLOW/FAST regulator.", true],
    specsNote: "Values are typical for the 6498 family and approximate for Seagull variants."
  },
  buildNH3(false),
  buildNH3(true)
];
const GENERIC = buildGeneric(MOVEMENTS[1]);
MOVEMENTS.push(buildSkeleton2004(GENERIC), GENERIC);

/* Diagrams that apply to every watch, added to the matching steps. */
addDiagrams(STEPS, {
  p3: [D.letdown], d2: [D.hair], d3: [D.escape], d6: [D.train], d7: [D.keyless], d8: [D.shock],
  c2: [D.pivots, D.hair], r1: [D.keyless], r2: [D.train], r3: [D.oil], r5: [D.escape], r6: [D.shock], g1: [D.traces]
});
[MOVEMENTS[1], MOVEMENTS[2]].forEach((m) => addDiagrams(m.STEPS, {
  d7: [D.hair], d8: [D.escape], d11: [D.train], d13: [D.keyless], d14: [D.shock],
  c2: [D.pivots, D.hair], r1: [D.keyless], r3: [D.train], r5: [D.oil], r6: [D.escape], r7: [D.shock], g1: [D.traces]
}));
