/* Generic guide: works for most mechanical watches, starting from "what's wrong with it?" */
const DIAGRAM = (file, caption) => ({ src: `imgs/${file}.svg`, caption, diagram: true });
const D = {
  order:   DIAGRAM("gen-order", "The usual order of work"),
  fault:   DIAGRAM("gen-fault", "Find where the power stops"),
  train:   DIAGRAM("gen-train", "The gear train, from mainspring to balance"),
  escape:  DIAGRAM("gen-escapement", "Parts of the escapement"),
  keyless: DIAGRAM("gen-keyless", "What the crown moves, pushed in and pulled out"),
  letdown: DIAGRAM("gen-letdown", "Letting down the mainspring"),
  oil:     DIAGRAM("gen-oil", "How much oil a jewel needs"),
  shock:   DIAGRAM("gen-shock", "Inside a shock-protected jewel"),
  traces:  DIAGRAM("gen-traces", "What timegrapher traces mean"),
  hair:    DIAGRAM("gen-hairspring", "Healthy and damaged hairsprings"),
  pivots:  DIAGRAM("gen-pivots", "Healthy and damaged pivots"),
  auto:    DIAGRAM("nh-autowind", "One common kind of automatic winding")
};

/* Add diagrams to the steps of a watch-specific guide. */
function addDiagrams(steps, map) {
  Object.entries(map).forEach(([id, list]) => {
    const s = steps.find((x) => x.id === id);
    if (s) s.images = (s.images || []).concat(list);
  });
}

function buildGeneric(nh) {
  const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, o[k]]));
  const parts = Object.assign({}, PARTS, {
    mainbridge:   { name: "Barrel & train bridges", group: "Frame", desc: "The bridges that hold the upper pivots of the barrel and gear train. Some watches have one large bridge, and others have two or three smaller ones." },
    balancecock:  { name: "Balance cock", group: "Frame", desc: "The bridge that holds the balance's upper pivot. It usually carries the regulator and the hairspring's outer end." },
    barrel:       Object.assign({}, PARTS.barrel, { desc: "A toothed drum with the coiled mainspring inside: the watch's energy store. Most watches run for 36 to 80 hours on a full wind." }),
    crownwheel:   { name: "Crown wheel", group: "Power", desc: "Passes winding motion from the stem to the ratchet wheel.", note: "Its screw is often LEFT-HAND threaded. If it won't move, try turning it clockwise. Three slots or lines on the screw head are a common warning sign." },
    fourthwheel:  { name: "Fourth wheel (seconds wheel)", group: "Gear train", desc: "Turns once per minute on most watches, and usually carries the seconds hand." },
    balance:      { name: "Balance wheel", group: "Regulating organ", desc: "The swinging wheel that keeps time. Most watches make between 18,000 and 28,800 swings per hour." },
    regulator:    { name: "Regulator", group: "Regulating organ", desc: "The arm on the balance cock that sets the rate. It is marked + and −, F and S, or A and R. Some watches have no regulator and use small weights on the balance instead." },
    shock:        { name: "Shock protection", group: "Regulating organ", desc: "Spring-mounted cap and hole jewels for the balance pivots. Many watches from before the 1950s don't have it, so their balance pivots break more easily.", lube: "Cap jewels: one small drop of light oil (9010)." },
    settinglever: { name: "Setting lever", group: "Keyless works", desc: "Follows the groove on the stem and moves the yoke when you pull the crown. A small screw or push button on it releases the stem." },
    jewels:       { name: "Jewels", group: "Frame", desc: "Synthetic ruby bearings for the pivots. A basic hand-wound watch usually has 15 to 17, and an automatic usually has more." },
    rotor:        { name: "Rotor (automatics)", group: "Automatic winding", desc: "The half-moon weight on the back of an automatic. It swings as you move your wrist and winds the mainspring." },
    autowind:     { name: "Automatic winding parts", group: "Automatic winding", desc: "The wheels between the rotor and the ratchet wheel. They use a pawl lever or reversing wheels to turn the rotor's swing into one-way winding." }
  }, pick(nh.PARTS, ["datering", "datejumper"]), {
    dateplate:    { name: "Calendar plates", group: "Calendar", desc: "The thin plates under the dial that hold the date ring and its small wheels down." },
    datedriver:   { name: "Date wheels", group: "Calendar", desc: "The small wheels that push the date forward around midnight, and let you set it from the crown on watches with a quick-set." }
  });

  const maybe = "Skip this step if your watch doesn't have one.";
  const steps = [
    {
      id: "p1", phase: "prep", title: "Identify the movement",
      summary: "Knowing the movement lets you find its parts, lift angle and service guide.",
      images: [D.order],
      tools: ["Case back opener", "Loupe or two-eye magnifier", "Phone camera"],
      actions: [
        "Open the case back. Take sharp photos before you touch anything.",
        "Look for a number or logo on the main plate, often under the balance or near its edge.",
        "On an automatic, look on the rotor and the bridge beneath it.",
        "Search for that number to find its beat rate, lift angle, jewel count and service guide.",
        "Check that a donor movement or spare parts are for sale before you spend much time on it.",
        "Write what you find in the notes below."
      ],
      cautions: ["Old glowing dials and hands may contain radium, mostly on watches from before about 1970. Don't scrape, sand or brush the glowing paint, and don't breathe in any dust. If the paint is flaking, leave that watch alone."],
      learn: "<p>The name on the dial often isn't the maker of the movement. Many brands share the same movement, so one donor can fit several different watches.</p>"
    },
    {
      id: "p2", phase: "prep", title: "Test it before you take it apart",
      summary: "Ten minutes of testing tells you where to look later.",
      images: [D.fault, D.traces],
      tools: ["Compass", "Timegrapher (or a phone timegrapher app)"],
      actions: [
        "Wind the crown gently. Note whether it feels smooth, gritty, loose or already tight.",
        "Watch and listen: does it run, run briefly, or not start at all?",
        "Pull the crown out and turn it. Check that both hands move and the crown clicks into each position.",
        "Hold a compass beside the watch. If the needle moves, the watch may be magnetized.",
        "If it runs, measure rate, amplitude and beat error.",
        "Find the symptom on the Fault finding page and write down the likely causes."
      ],
      learn: '<p>Write the symptoms down before you clean anything. Cleaning can fix a fault without telling you what it was. Open <a href="#faults">Fault finding</a> to compare what you see.</p>'
    },
    {
      id: "p3", phase: "prep", title: "Look for damage inside",
      summary: "Check the parts you can see before you remove any of them.",
      images: [D.hair, D.pivots],
      tools: ["Loupe or stereo microscope", "Air blower"],
      actions: [
        "Look for rust, water marks, loose screws and missing parts.",
        "Check that the balance sits level and swings when you give the watch a gentle twist.",
        "Look at the hairspring from above and from the side. It should be round, flat and evenly spaced.",
        "Watch the pallet fork as the balance swings. It should snap from side to side.",
        "Decide whether it's worth repairing, or better kept as a parts donor."
      ],
      cautions: ["Don't poke the balance or hairspring with a tool. A puff from the blower is enough to move it."]
    },
    {
      id: "p4", phase: "prep", title: "Set up your bench",
      summary: "You won't have a guide made for this exact watch, so your photos become the guide.",
      tools: ["Screwdrivers 0.8–1.6 mm", "Anti-magnetic tweezers", "Movement holder", "Rodico", "Powder-free nitrile gloves", "Covered parts tray", "Pegwood"],
      actions: [
        "Lay down a light-coloured mat and put on gloves.",
        "Set out a tray with a section for each stage.",
        "Plan to photograph the movement before and after every part you remove.",
        "Keep each part's screws beside it. Don't mix them, even if they look the same."
      ]
    },
    {
      id: "p5", phase: "prep", title: "Take out the movement, hands & dial",
      summary: "Release the stem, lift the movement out and protect the hands and dial.",
      tools: ["Fine screwdriver", "Hand levers", "Dial protector"],
      actions: [
        "Look next to the stem for a small screw or a push button.",
        "Screw type: loosen it one or two turns only. Button type: press it gently.",
        "Pull the stem straight out, then lift the movement from the case.",
        "Slide the stem back in, so you can still wind and test the movement.",
        "Cover the dial with thin plastic and lift the hands straight up with hand levers.",
        "Find how the dial is held: side screws, small clips or a push fit. Release it and lift it straight up."
      ],
      cautions: ["Don't remove the stem release screw completely. The setting lever may drop out of place on the other side."]
    },
    {
      id: "p6", phase: "prep", title: "Let down the mainspring",
      summary: "Always do this before you remove the balance or pallet fork.",
      images: [D.letdown],
      tools: ["Pegwood", "Screwdriver"],
      actions: [
        "Find the click: the small part that drops into the ratchet wheel's teeth.",
        "Hold the crown firmly. If the crown can't hold the power, use a driver in the ratchet wheel's screw.",
        "Turn it very slightly in the winding direction to free the click.",
        "Hold the click back with pegwood and let the crown or driver turn back slowly.",
        "Repeat until there's no more pull."
      ],
      cautions: ["If you can't find the click, look for a small hole in the bridge that gives access to it. On many automatics, you have to remove the rotor and its bridge first."]
    },
    {
      id: "d1", phase: "dis", optional: true, title: "Remove the automatic winding",
      summary: `For automatics only. ${maybe}`,
      images: [D.auto],
      tools: ["Screwdriver", "Tweezers"],
      actions: [
        "Find how the rotor is held: a center screw, a clip or a sliding lock.",
        "Lift off the rotor.",
        "Photograph the winding wheels and how they engage.",
        "Remove the automatic bridge as one unit if you can. On many watches it lifts off with its wheels inside.",
        "Check again that the mainspring is fully let down."
      ],
      parts: ["rotor", "autowind"]
    },
    {
      id: "d2", phase: "dis", title: "Remove the balance",
      summary: "The most delicate part comes out early, so it can't be damaged.",
      images: [D.hair],
      tools: ["Screwdriver", "Tweezers"],
      actions: [
        "Undo the balance cock screw.",
        "Lift the cock at its slot, straight up, with the balance hanging from it.",
        "If it catches, stop and turn it gently until the balance comes free of the pallet fork.",
        "Rest it upside down in a covered compartment.",
        "Check both balance pivots under magnification while it's out."
      ],
      cautions: ["Hold only the cock. Never grip the hairspring."],
      parts: ["balancecock", "balance", "hairspring", "regulator"]
    },
    {
      id: "d3", phase: "dis", title: "Test & remove the pallet fork",
      summary: "The fork tells you whether power is getting this far.",
      images: [D.escape, D.fault],
      tools: ["Pegwood", "Screwdriver", "Fine tweezers"],
      actions: [
        "Add two or three clicks of power. Nudge the fork: it should snap across and stay there.",
        "Let the power down completely again.",
        "Remove the pallet bridge and lift the fork out by its body.",
        "Add one click of power. The wheels should spin freely, then stop.",
        "If they don't spin, the fault is in the gear train or the barrel. Note it down."
      ],
      cautions: [
        "Never remove the fork with power on. The wheels will spin fast enough to break pivots.",
        "One click is enough for the free-spin test."
      ],
      learn: STEPS.find((s) => s.id === "d3").learn,
      parts: ["palletbridge", "palletfork"]
    },
    {
      id: "d4", phase: "dis", title: "Remove the ratchet wheel, crown wheel & click",
      summary: "Take off the winding parts on top of the bridges.",
      images: [D.letdown],
      tools: ["Screwdriver", "Tweezers", "Rodico"],
      actions: [
        "Undo the ratchet wheel screw and lift off the wheel.",
        "Undo the crown wheel screw. It is often left-hand threaded, so try clockwise if it resists.",
        "Cover the click spring, then lift off the click and its spring.",
        "Note which way up each part goes."
      ],
      cautions: ["If a screw won't move, stop. Check its direction before you add force."],
      parts: ["ratchet", "crownwheel", "click"]
    },
    {
      id: "d5", phase: "dis", title: "Remove the bridges, wheels & barrel",
      summary: "Lift the bridges level, then take out the gear train.",
      images: [D.train],
      tools: ["Screwdriver", "Tweezers"],
      actions: [
        "Photograph the bridges, then remove their screws and keep each set together.",
        "Lift each bridge at its slot, a little on each side. Never pry one corner.",
        "Photograph the wheels before you move them. Note which wheel overlaps which.",
        "Lift the wheels out by their rims, top layer first.",
        "Lift out the barrel."
      ],
      cautions: ["Some watches carry the seconds hand on a long shaft or a tiny spring. Look for both before you lift anything in the center."],
      parts: ["mainbridge", "escapewheel", "fourthwheel", "thirdwheel", "centerwheel", "barrel"]
    },
    {
      id: "d6", phase: "dis", optional: true, title: "Remove the calendar",
      summary: `For watches with a date or day. ${maybe}`,
      images: [DIAGRAM("nh35-calendar", "Example: calendar parts on an NH35")],
      tools: ["Fine screwdriver", "Fine tweezers", "Rodico"],
      actions: [
        "Turn the movement dial side up and photograph it.",
        "Remove the plates over the date ring. Watch for small springs underneath.",
        "Cover the date jumper with rodico, then lift it and its spring away.",
        "Lift the date ring out by its edge.",
        "Lay out the small date wheels in the order they come off."
      ],
      cautions: ["Keep printed date and day disks out of every cleaning fluid."],
      parts: ["dateplate", "datejumper", "datering", "datedriver"]
    },
    {
      id: "d7", phase: "dis", title: "Remove the motion works",
      summary: "Take off the small wheels that drive the hands.",
      images: [{ src: "imgs/cannon-hour-minute.jpg", caption: "Motion works cross-section", diagram: true }],
      tools: ["Tweezers", "Cannon pinion remover"],
      actions: [
        "Lift off the hour wheel, then the minute wheel.",
        "Pull the cannon pinion straight up. Feel how firmly it grips.",
        "If it slides off with almost no effort, it's too loose. That makes the hands stop or lag."
      ],
      cautions: ["Some movements hold the cannon pinion differently, or have a seconds shaft through the middle. If it won't move with gentle force, look it up first."],
      parts: ["hourwheel", "minutewheel", "cannonpinion"]
    },
    {
      id: "d8", phase: "dis", title: "Remove the keyless works",
      summary: "The winding and setting parts, usually under the dial.",
      images: [D.keyless],
      tools: ["Screwdriver", "Tweezers", "Rodico"],
      actions: [
        "Photograph the area with the crown pushed in, then pulled out.",
        "Hold the cover plate or spring down and remove its screws.",
        "Lift off the plate, the yoke and its spring, then the setting lever.",
        "Slide out the stem and catch the clutch wheel and winding pinion.",
        "Lift out the setting wheel."
      ],
      cautions: ["Yoke springs are the part most likely to fly away. Keep rodico or a finger over them."],
      parts: ["springplate", "yoke", "settinglever", "stem", "clutch", "windingpinion", "settingwheel"]
    },

    Object.assign({}, STEPS.find((s) => s.id === "c1"), {
      cautions: STEPS.find((s) => s.id === "c1").cautions.concat("Keep dials, hands, printed date disks, plastic parts, rotors with bearings and closed barrels out of cleaning fluids.")
    }),
    {
      id: "c2", phase: "clean", title: "Inspect the parts & confirm the fault",
      summary: "Clean parts show damage clearly. Match what you find to the symptoms you wrote down.",
      images: [D.pivots, D.hair],
      tools: ["Loupe or stereo microscope, 5×–10×"],
      actions: [
        "Pivots: check both ends of every wheel for bends, grooves, rust or breaks.",
        "Teeth: turn each wheel slowly and look for bent, worn or missing teeth.",
        "Jewels: look for cracks, and for holes that are oval instead of round.",
        "Pallet stones: check that both are tight, clean and not chipped.",
        "Hairspring: flat, round, evenly spaced, with no coils touching.",
        "Mainspring: check for a full wind that feels weak, or a broken end.",
        "Write down the part that failed. Order it, or take it from a donor movement."
      ],
      learn: '<p>If nothing looks broken, old oil and dirt were probably the fault. That\'s the most common result. Compare with <a href="#faults">Fault finding</a> if you\'re unsure.</p>'
    },

    {
      id: "r1", phase: "re", title: "Refit the keyless works",
      summary: "Start with the winding and setting parts, while they're easy to reach.",
      images: [D.keyless],
      lube: "Grease (9504) lightly on the stem, setting lever, yoke and spring contact points.",
      actions: [
        "Fit the setting wheel, winding pinion, clutch wheel and stem.",
        "Fit the setting lever into the stem's groove.",
        "Fit the yoke and its spring, then the cover plate.",
        "Test it: the crown should click clearly between its positions."
      ],
      parts: ["settingwheel", "windingpinion", "clutch", "stem", "settinglever", "yoke", "springplate"]
    },
    {
      id: "r2", phase: "re", title: "Refit the barrel, wheels & bridges",
      summary: "Work from your photos, bottom layer first.",
      images: [D.train, D.oil],
      lube: "HP1300 on the barrel arbor and center wheel. 9010 on the faster wheels. Oil the jewels, never the teeth.",
      actions: [
        "Fit the barrel and wheels in the reverse of the order they came out.",
        "Check that every wheel stands upright in its lower jewel.",
        "Lower the bridge on and guide each pivot into its jewel. Don't press.",
        "Tighten the screws a little at a time, checking that the wheels still turn.",
        "Nudge the barrel or first wheel. The whole train should spin and coast to a stop."
      ],
      cautions: ["If the bridge doesn't sit flat by itself, a pivot is out of place. Tightening the screws will break it."],
      parts: ["barrel", "centerwheel", "thirdwheel", "fourthwheel", "escapewheel", "mainbridge"]
    },
    {
      id: "r3", phase: "re", title: "Refit the click, crown wheel & ratchet wheel",
      summary: "Now you can put power into the watch again.",
      images: [D.letdown],
      lube: "A little grease (9504) under the crown wheel and on the click's pivot.",
      actions: [
        "Fit the click and its spring.",
        "Fit the crown wheel. Tighten its screw in the direction you noted earlier.",
        "Fit the ratchet wheel and its screw.",
        "Add one click of power. The train should spin freely, then stop.",
        "Let the power down again."
      ],
      parts: ["click", "crownwheel", "ratchet"]
    },
    {
      id: "r4", phase: "re", title: "Refit the pallet fork",
      summary: "The flick test tells you whether the escapement is healthy.",
      images: [D.escape],
      lube: "A tiny amount of 9415 on the working faces of the pallet stones. Leave the fork's pivots dry.",
      actions: [
        "Fit the fork with its stones against the escape wheel.",
        "Fit the pallet bridge. Check that the fork moves freely before you tighten it.",
        "Add two or three clicks of power.",
        "Flick test: nudge the fork. It should snap to the opposite side and stay there. Test both directions."
      ],
      parts: ["palletfork", "palletbridge"]
    },
    {
      id: "r5", phase: "re", title: "Refit the balance",
      summary: "If everything before this passed its test, the watch should start.",
      images: [D.shock, D.hair],
      lube: "One small drop of 9010 on each balance cap jewel, if you took them out.",
      actions: [
        "Turn the cock over with the balance hanging from it.",
        "Lower it so the impulse jewel enters the fork and the lower pivot finds its jewel.",
        "Turn the cock gently until it drops onto its pins. The balance should start swinging.",
        "Fit the screw. Stop if the balance slows as you tighten."
      ],
      cautions: ["If it won't start, lift the cock and try again. Don't tighten the screw to make it fit."],
      parts: ["balancecock", "balance", "hairspring", "regulator"]
    },
    {
      id: "r6", phase: "re", title: "Refit the motion works & calendar",
      summary: "Rebuild the dial side from your photos.",
      images: [{ src: "imgs/cannon-hour-minute.jpg", caption: "Motion works cross-section", diagram: true }],
      lube: "A little grease (9504) on the cannon pinion and the minute wheel's post. A trace of 9010 on the date jumper's tip.",
      actions: [
        "Press the cannon pinion on, with the center wheel supported from below.",
        "Fit the minute wheel and hour wheel.",
        "If it has a date: fit the date wheels, ring, jumper and plates.",
        "Turn the hands' wheels with the crown. Everything should move smoothly, and the date should step cleanly."
      ],
      parts: ["cannonpinion", "minutewheel", "hourwheel", "datedriver", "datering", "datejumper", "dateplate"]
    },
    {
      id: "r7", phase: "re", optional: true, title: "Refit the automatic winding",
      summary: `For automatics only. ${maybe}`,
      images: [D.auto],
      actions: [
        "Refit the automatic bridge and its wheels.",
        "Turn the first wheel by hand. The ratchet wheel should only move in the winding direction.",
        "Fit the rotor and swing it. It should be quiet and not touch anything."
      ],
      parts: ["autowind", "rotor"]
    },
    {
      id: "r8", phase: "re", title: "Refit the dial & hands",
      summary: "Let the movement run for a day first. It's much easier to fix now.",
      tools: ["Hand setting tool", "Dial protector"],
      actions: [
        "Let the movement run for 24 hours without the dial.",
        "Fit the dial and secure it.",
        "If it has a date, turn the crown until the date just changes. That point is midnight.",
        "Fit the hour and minute hands at exactly 12, then the seconds hand.",
        "Turn the hands through 24 hours and check that nothing touches.",
        "Put the movement back in the case and refit the stem."
      ]
    },
    {
      id: "g1", phase: "reg", title: "Regulate & check the repair",
      summary: "Confirm that the original fault is gone, then fine-tune.",
      images: [D.traces],
      tools: ["Timegrapher (or a phone timegrapher app)"],
      actions: [
        "Wind it fully and let it run for 10 to 30 minutes.",
        "Set the beat rate and lift angle for your movement. If you can't find the lift angle, use 52°.",
        "Check amplitude first. About 250–300° dial up is healthy after a service.",
        "Correct the beat error if the movement has a movable stud. Aim for under 1 ms.",
        "Adjust the rate in tiny steps.",
        "Compare with the symptoms you wrote down at the start.",
        "Check it again after a full day of running."
      ],
      learn: "<p>A wrong lift angle only changes the amplitude reading. The rate and beat error are still correct.</p>"
    }
  ];

  const change = {
    caliber: { def: "A specific movement design, identified by a maker's name or number. Search for it to find parts and service guides." },
    keyless: { def: "The parts that let the crown both wind the watch and set the hands. They're usually under the dial, but some movements have them on the back." },
    regulator: { def: "The arm on the balance cock that sets the rate. Move it toward +, F or A for faster, or toward −, S or R for slower." },
    shock: { match: "shock (jewels?|settings?|protection|-protected)|shock-protected|incabloc|diashock" },
    letdown: { def: "To release the mainspring's stored energy slowly and under control. You hold the crown or the ratchet wheel screw, lift the click, and let it turn back through your fingers." },
    dialfeet: { def: "Small pins on the back of the dial that fit into the movement. Side screws, clips or a push fit hold them." },
    power: { def: "How long the watch runs on a full wind. Most watches manage 36 to 80 hours." },
    vph: { def: "Vibrations (ticks) per hour. Common rates are 18,000, 21,600 and 28,800 vph, which are 5, 6 and 8 ticks per second." },
    liftangle: { def: "The angle the balance turns while the impulse jewel is touching the pallet fork. A timegrapher needs it to calculate amplitude. Look it up for your movement, or use 52° if you can't find it." }
  };
  const extra = ["rotor", "automatic", "pawllever", "hacking", "quickset", "jumper", "braking"];
  const terms = TERMS.filter((t) => !["eta6498", "ligne"].includes(t.id)).map((t) => Object.assign({}, t, change[t.id]))
    .concat(nh.TERMS.filter((t) => extra.includes(t.id)).map((t) => Object.assign({}, t, parts[t.part] ? null : { part: undefined }, t.id === "quickset" ? { def: "A way to change the date from the crown without turning the hands through 24 hours. Avoid using it late in the evening or overnight, when the date wheels are engaged." } : null)))
    .concat([
      { id: "donor", label: "Donor movement", match: "donors?( movements?)?", core: true, def: "A second movement of the same type, bought to supply parts. It's often cheaper than ordering parts one by one." },
      { id: "magnetized", label: "Magnetized", match: "magneti[sz]ed", core: true, def: "When steel parts, mainly the hairspring, hold a magnetic charge. The coils pull together and the watch usually runs fast. A demagnetizer fixes it in seconds." }
    ]);

  return {
    id: "generic", name: "Any watch", fullName: "Any mechanical watch", tagline: "General method · for broken watches",
    PARTS: parts, STEPS: steps, TERMS: terms,
    LUBE: [
      ["Balance cap jewels", "Light oil", "Moebius 9010"],
      ["Escape, fourth & third wheel jewels", "Light oil", "Moebius 9010"],
      ["Center wheel jewels", "Medium oil", "Moebius HP1300"],
      ["Barrel arbor", "Medium oil", "Moebius HP1300"],
      ["Pallet stones", "Escapement grease", "Moebius 9415"],
      ["Pallet fork pivots", "None: leave dry", "—"],
      ["Winding and setting parts", "Grease", "Moebius 9504"],
      ["Cannon pinion & minute wheel post", "Grease, very light", "Moebius 9504"],
      ["Mainspring (if opened)", "Thin grease film", "Moebius 8200"],
      ["Barrel wall (automatics only)", "Braking grease", "Moebius 8217"],
      ["Wheel teeth, dials, date disks", "None: leave dry", "—"]
    ],
    SPECS: [
      ["Where to find yours", "Search for the number stamped on the movement"],
      ["Older hand-wound watches", "Often 18,000 vph (5 beats/second)"],
      ["Many everyday automatics", "21,600 vph (6 beats/second)"],
      ["Many modern Swiss-type watches", "28,800 vph (8 beats/second)"],
      ["Lift angle", "Usually 44–55°. Use 52° if you can't find it"],
      ["Healthy amplitude, dial up", "About 250–300° on a full wind"],
      ["Low amplitude", "Under about 220° on a full wind: look for a cause"],
      ["Beat error", "Under 1 ms is good"],
      ["Power reserve", "Usually 36–80 hours"]
    ],
    hero: {
      eyebrow: "General method · hand-wound & automatic",
      ledes: [
        "Bought a broken watch and don't have a guide for it? Most mechanical watches share the same basic parts and come apart in roughly the same order.",
        "This guide starts with working out what's wrong, then takes you through repair with a test at each stage. Details differ between movements, so take photos and look yours up as well."
      ],
      img: "imgs/gen-fault.svg", alt: "Five places to test, from mainspring to hands"
    },
    family: { title: "Pictures to keep handy", figures: [
      [D.train.src, "The gear train", "How power gets from the mainspring to the balance.", false],
      [D.hair.src, "Hairsprings", "What a good one looks like, and three common faults.", false],
      [D.traces.src, "Timegrapher traces", "Read these before and after a repair.", false]
    ] },
    flowRows: [
      ["1 · Winding by the crown", ["stem", "windingpinion", "crownwheel", "ratchet"]],
      ["2 · Winding by the rotor (automatics)", ["rotor", "autowind", "ratchet"]],
      ["3 · Power & gear train", ["barrel", "centerwheel", "thirdwheel", "fourthwheel", "escapewheel"]],
      ["4 · Escapement & timekeeping", ["escapewheel", "palletfork", "balance", "hairspring"]],
      ["5 · Motion works (drives the hands)", ["centerwheel", "cannonpinion", "minutewheel", "hourwheel"]]
    ],
    speeds: [
      ["Center wheel", "1 turn per hour on most watches."],
      ["Fourth wheel", "1 turn per minute on most watches."],
      ["Hour wheel", "1 turn per 12 hours."],
      ["Balance", "5 to 8 ticks per second on most watches."]
    ],
    flowFig: [D.train.src, "The gear train", "Each wheel turns faster than the one before it, with less force.", false],
    escapementLearn: STEPS.find((s) => s.id === "d3").learn,
    lubeNote: "This chart suits most watches. Use the maker's own chart if you can find it.",
    specsFig: [D.traces.src, "Timegrapher traces", "What common traces mean.", false],
    specsNote: "These are typical ranges, not values for one movement."
  };
}
