/* Gold skeleton "2004" guide. No maker's manual was found, so this is the general guide adjusted to
 * what sellers list and what their photos show. Anything unconfirmed says so. */
function buildSkeleton2004(generic) {
  const VIEW = DIAGRAM("skeleton-2004", "What you can see from the dial side");
  const steps = generic.STEPS.filter((s) => s.id !== "d6").map((s) => Object.assign({}, s, { images: (s.images || []).slice() }));
  const step = (id, change) => Object.assign(steps.find((s) => s.id === id), change);
  const without = (o, keys) => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));

  step("p1", {
    title: "Check which version you have",
    summary: "“2004” is a name sellers use. More than one version may be sold under it, so compare yours before you start.",
    images: [VIEW, D.order],
    tools: ["Calipers", "Loupe or two-eye magnifier", "Phone camera"],
    actions: [
      "Measure the width without the crown and stem. Sellers list 27 mm.",
      "Measure the thickness. Sellers list 5.96 mm.",
      "Compare the dial side with the drawing: silver winding plate beside the stem, balance on the opposite side.",
      "Look for letters or numbers under the balance, on the bridges and under the rotor. Write down anything you find in the notes below.",
      "Take sharp photos of both sides, then add them below with “Add your photo”."
    ],
    cautions: ["Don't order parts by the name “2004” alone. Match the measurements and photos too."],
    learn: "<p>A <b>skeleton</b> movement has its plates cut away so you can see the wheels. That makes this a good one to learn from, because you can watch the power move from the mainspring to the balance.</p><p>Gold is only the colour. It doesn't mean the movement contains gold.</p>"
  });
  step("p4", {
    actions: [
      "Lay down a light-coloured mat and put on gloves. Fingerprints show badly on this finish.",
      "Set out a tray with a section for each stage.",
      "Plan to photograph the movement before and after every part you remove.",
      "Keep each part's screws beside it. Don't mix them, even if they look the same.",
      "Hold the movement by its edge. The cut-away plates have thin arms that can bend."
    ]
  });
  step("p5", {
    title: "Take out the stem, hands & dial",
    summary: "If you bought a bare movement, only the stem part of this step applies.",
    learn: "<p>The silver plate beside the stem covers the winding and setting parts. Look there first for whatever releases the stem.</p>"
  });
  step("p6", {
    summary: "The rotor and automatic bridge may cover the click, so you might need to do the next step first.",
    cautions: ["If you can't reach the click, remove the rotor and automatic bridge first. Leave the balance and pallet fork alone until the power is out."]
  });
  step("d1", {
    optional: false,
    summary: "The rotor covers much of the back. A screw in the middle holds it.",
    actions: [
      "Hold the rotor still and undo its center screw.",
      "Lift off the rotor and note how its silver center piece sits.",
      "Photograph the winding wheels and how they engage.",
      "Undo the automatic bridge's screws and lift it off, keeping its wheels with it if you can.",
      "Check again that the mainspring is fully let down."
    ]
  });
  step("d4", {
    cautions: [
      "Seller photos show two large screws near the stem on the back. One of them may be left-hand threaded, as crown wheel screws often are.",
      "If a screw won't move, stop. Try the other direction before you add force."
    ]
  });
  step("d7", {
    summary: "Take off the small wheels in the center of the dial side.",
    actions: [
      "Photograph the center. A small bridge sits over some of these wheels.",
      "Undo that bridge's screws and lift it off.",
      "Lift off the hour wheel, then the minute wheel.",
      "Pull the cannon pinion straight up. Feel how firmly it grips."
    ]
  });
  step("d8", {
    summary: "These sit under the silver plate beside the stem, on the dial side."
  });
  step("c1", {
    cautions: steps.find((s) => s.id === "c1").cautions.concat("The gold finish may be thin. Test one plate in a short cleaning cycle first, and never scrub or polish it.")
  });
  step("r6", {
    title: "Refit the motion works",
    lube: "A little grease (9504) on the cannon pinion and the minute wheel's post.",
    actions: [
      "Press the cannon pinion on, with the center wheel supported from below.",
      "Fit the minute wheel and hour wheel.",
      "Fit the small center bridge and its screws.",
      "Pull the crown out and turn it. Everything should move smoothly."
    ],
    parts: ["cannonpinion", "minutewheel", "hourwheel"]
  });
  step("r7", { optional: false, summary: "Test that it only winds one way before you fit the rotor." });
  step("r8", {
    actions: [
      "Let the movement run for 24 hours without the dial.",
      "Fit the dial and secure it.",
      "Fit the hour and minute hands at exactly 12, then the seconds hand.",
      "Turn the hands through 24 hours and check that nothing touches.",
      "Put the movement back in the case and refit the stem."
    ]
  });
  step("g1", {
    actions: [
      "Wind it fully and let it run for 10 to 30 minutes.",
      "Let the timegrapher detect the beat rate by itself. If it can't, try 21,600 vph first, then 28,800.",
      "Set the lift angle to 52°. The real figure isn't published, so treat the amplitude reading as a rough guide.",
      "Correct the beat error if the hairspring's outer end is on a movable arm. Aim for under 1 ms.",
      "Adjust the rate in tiny steps.",
      "Check it again after a full day of running. Write your results in the notes, so you can compare next time."
    ]
  });

  const calendar = ["dateplate", "datering", "datejumper", "datedriver"];
  const terms = generic.TERMS.filter((t) => !["quickset", "jumper", "hacking"].includes(t.id)).concat([
    { id: "skeleton", label: "Skeleton movement", match: "skeletons?( movements?)?", core: true, def: "A movement whose plates and bridges are cut away so you can see the working parts. It works the same way as a solid one." }
  ]);

  return Object.assign({}, generic, {
    id: "skeleton2004", name: "2004", fullName: "Gold skeleton “2004”", tagline: "Automatic · low-cost practice",
    PARTS: without(generic.PARTS, calendar), STEPS: steps, TERMS: terms,
    SPECS: [
      ["Type", "Automatic, center seconds, no date (from seller photos)"],
      ["Diameter", "27 mm (seller's figure)"],
      ["Height", "5.96 mm (seller's figure)"],
      ["Jewels", "17 (seller's figure)"],
      ["Maker", "Not confirmed. Sold unbranded, made in China"],
      ["Beat rate", "Not published. Measure yours: try 21,600 vph first"],
      ["Lift angle", "Not published. Use 52° as a starting point"],
      ["Power reserve", "Not published. Time yours from a full wind"],
      ["“Two time zones”", "Some listings say this, but their photos show nothing for a second time zone"],
      ["Typical price", "About $15–23 for a whole movement (December 2026)"]
    ],
    hero: {
      eyebrow: "Automatic · 17 jewels · 27 mm",
      ledes: [
        "An inexpensive Chinese automatic with cut-away plates, sold unbranded on eBay and AliExpress. You can see most of the wheels working, which makes it a great practice movement.",
        "No maker's manual turned up for it. This guide uses the general method, adjusted to what the photos show, so take your own photos at every step."
      ],
      img: VIEW.src, alt: "Simplified drawing of the dial side of the gold skeleton 2004"
    },
    family: { title: "Good to know", figures: [
      [VIEW.src, "The dial side", "Find these parts before you start.", false],
      [D.auto.src, "Automatic winding", "One common design. Yours may use different wheels.", false],
      [D.train.src, "The gear train", "Follow this path through the openings in the plate.", false]
    ] },
    flowRows: generic.flowRows,
    specsFig: [VIEW.src, "Gold skeleton “2004”", "Simplified drawing of the dial side. Not to scale.", false],
    specsNote: "Seller figures come from eBay listings checked in December 2026. Measure your own before ordering a case, dial, hands or stem."
  });
}
