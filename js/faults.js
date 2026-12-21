/* Fault finding: shared by every watch. */

/* Each cause: [likely cause, how to check, usual fix] */
const FAULTS = [
  { id: "nowind", title: "Winds forever and never gets tight", note: "Normal on an automatic, whose mainspring slips when full. A fault on a hand-wound watch.", causes: [
    ["Broken mainspring", "The crown turns with almost no resistance, and the ratchet wheel turns freely.", "Replace the mainspring, or the whole barrel."],
    ["Click not holding", "The ratchet wheel springs back when you let go of the crown.", "Clean or replace the click or its spring."],
    ["Worn winding parts", "The crown turns or grinds, but the ratchet wheel doesn't move.", "Check the winding pinion, clutch wheel and crown wheel teeth."]
  ] },
  { id: "tight", title: "Fully wound but won't run", note: "Sellers often call this “overwound”. Winding fully doesn't break a watch. Something further along is stopping it.", causes: [
    ["Dried oil and dirt", "Parts look intact, but the balance only swings weakly when you nudge the watch.", "Full clean and oil. This is the most common cause, and the best kind of watch to buy."],
    ["Damaged balance pivot", "The balance wobbles, leans or rubs.", "Replace the balance complete, usually from a donor movement."],
    ["Blocked gear train", "With the pallet fork out and a little power on, the wheels don't spin.", "Look for dirt, a bent tooth or a broken pivot on each wheel."],
    ["Escapement fault", "The wheels spin with the fork out, but the fork fails the flick test.", "Check the pallet stones, fork pivots and escape wheel teeth."]
  ] },
  { id: "stops", title: "Runs for a while, then stops", causes: [
    ["Dirt or old oil", "Amplitude is low, and drops further when you turn the watch on its side.", "Clean and oil."],
    ["Hands touching", "It stops at about the same time each day, or runs with the hands off.", "Straighten the hands so they clear each other, the dial and the crystal."],
    ["Damaged tooth", "It stops at regular intervals.", "Turn each wheel slowly under magnification and look for a bent or dirty tooth."],
    ["Tired mainspring", "It runs well when fully wound, but not for long.", "Replace the mainspring."]
  ] },
  { id: "balance", title: "Balance won't swing freely", causes: [
    ["Broken or bent balance pivot", "The balance wobbles or tilts. Test it gently with the watch both dial up and dial down.", "Replace the balance complete."],
    ["Tangled or bent hairspring", "The coils touch, bunch to one side or stand up out of flat.", "If oily, clean it. If bent, replace the balance complete until you've practiced on scrap ones."],
    ["Stop lever still touching", "The crown is pulled out on a watch with stop seconds.", "Push the crown in, then check the lever."],
    ["Cracked or dirty jewel", "The balance is stiff, but its pivots look good.", "Clean the shock settings and look for cracks."]
  ] },
  { id: "fast", title: "Runs very fast", note: "Think minutes per day rather than seconds.", causes: [
    ["Magnetized", "A compass needle moves when you bring the watch close.", "Use a demagnetizer. It's cheap and takes seconds, so try this first."],
    ["Hairspring coils sticking", "Two or more coils touch or look wet with oil.", "Clean the balance and hairspring in naphtha."],
    ["Bent hairspring", "The coils aren't evenly spaced around the center.", "Careful reshaping, or a replacement balance."],
    ["Regulator pushed too far", "The regulator arm sits at the far + or F end.", "Move it back toward the middle, then regulate."]
  ] },
  { id: "slow", title: "Runs slow or keeps poor time", causes: [
    ["Low amplitude", "A timegrapher shows well under 250° on a full wind.", "Clean and oil, then check the mainspring."],
    ["Needs regulating", "Amplitude and beat error are good, but the rate is off.", "Move the regulator in tiny steps."],
    ["Differs by position", "The rate changes a lot between dial up and crown down.", "Check the balance pivots, the hairspring and the shock jewels."]
  ] },
  { id: "hands", title: "Ticks, but the hands don't move", causes: [
    ["Loose cannon pinion", "The hands turn very easily when setting, but don't keep time.", "Tighten or replace the cannon pinion."],
    ["Loose hand", "One hand slips while the others work.", "Refit it, or close up its hole slightly."],
    ["Damaged motion works", "The hour and minute hands don't stay in step.", "Check the minute wheel and hour wheel teeth."]
  ] },
  { id: "crown", title: "Crown pulls out or won't set the time", causes: [
    ["Loose setting lever", "The stem slides right out.", "Tighten the setting lever screw, or refit the lever."],
    ["Broken setting spring", "The crown has no clear click between positions.", "Replace the yoke spring or cover plate."],
    ["Worn or broken stem", "The stem is snapped, rusty or rounded where the clutch slides.", "Replace the stem. They're usually cheap for common movements."]
  ] },
  { id: "auto", title: "Automatic won't stay wound", causes: [
    ["Not worn enough", "It runs for its full time after winding by hand.", "Nothing is broken. Wear it longer or wind it by hand."],
    ["Dirty or worn winding parts", "The rotor swings, but the ratchet wheel doesn't turn.", "Clean and check the reduction wheels and the pawl lever or reversing wheels."],
    ["Rotor rubbing or loose", "You hear scraping, or see marks on the case back.", "Tighten the rotor, or replace its bearing."],
    ["Mainspring slipping too early", "It runs short even after a full wind.", "Clean the barrel, apply fresh braking grease and fit a new mainspring."]
  ] },
  { id: "date", title: "Date sticks or changes at the wrong time", causes: [
    ["Hands fitted at the wrong time", "The date changes cleanly, but not near midnight.", "Refit the hands at 12 just as the date changes."],
    ["Date jumper out of place", "The date stops halfway in the window.", "Reseat the jumper between two teeth."],
    ["Damaged date wheel", "The date skips or doesn't move at all, often after setting it near midnight.", "Check the date driving wheel's finger and the ring's teeth."]
  ] },
  { id: "rust", title: "Rust or water marks", causes: [
    ["Light surface rust", "Only on screws or the outside of steel parts.", "Often fixable. Clean and replace the worst parts."],
    ["Rust on pivots or hairspring", "Brown, pitted or rough under magnification.", "Those parts need replacing. It usually costs less to find another movement."]
  ] }
];

/* The order you can really test in. Power flows from the mainspring to the hands, but some parts have to come off first. */
const BENCH_ORDER = [
  ["Case closed", "Wind it, set the hands and listen. Use a compass and a timegrapher if you have them."],
  ["Case open, nothing removed", "Look for rust, loose screws and stray hairs. Watch the balance swing."],
  ["Hands and dial off", "Does it run now? If so, the hands or dial were stopping it."],
  ["Balance off", "Wind a few clicks and flick the pallet fork."],
  ["Power let down, fork off", "Add one click of power and watch the wheels spin."],
  ["Power let down again", "Feel each wheel, then take it apart and inspect every part."]
];

/* Tests for each stage. signs: [what you see, what it usually means, what to do next] */
const FAULT_STAGES = [
  { id: "mainspring", title: "Mainspring and winding", ask: "Is power going in, and staying in?",
    good: "The crown turns smoothly with a soft clicking. A hand-wound watch gets firmer, then stops. An automatic never stops, because its mainspring slips when full.",
    tests: [
      "Wind slowly, about 10 turns. Feel for grinding, skipping or no resistance at all.",
      "Watch the ratchet wheel as you wind. It should turn with the crown.",
      "Let go of the crown. The ratchet wheel should move back very slightly, then hold.",
      "Later, with the power let down and the barrel out, open it. The spring should be in one piece and hooked at both ends."
    ],
    signs: [
      ["The ratchet wheel turns forever with no resistance", "Broken mainspring, or its inner end has come off the hook. On an automatic, some slipping is normal.", "Open the barrel and look."],
      ["The ratchet wheel spins back when you let go", "The click or its spring isn't holding.", "Check for a missing spring, dirt or a worn tip."],
      ["The crown turns but the ratchet wheel doesn't", "Worn or missing winding parts.", "Check the crown wheel, winding pinion and clutch wheel."],
      ["Winding feels gritty", "Dirt, rust or no grease.", "Clean first, then look for worn teeth."]
    ],
    example: "A hand-wound watch winds forever and never ticks. The ratchet wheel turns freely, so the winding parts work. Inside the barrel, the spring is in two pieces. A new mainspring fixes it." },
  { id: "train", title: "Gear train", ask: "Do the wheels turn freely?",
    good: "With the fork out, one click of power spins the wheels smoothly. They slow gently, and the last wheel often turns back a little before it stops.",
    tests: [
      "Let the power down fully, then remove the pallet fork.",
      "Add one click of power. Watch the escape wheel, which spins fastest.",
      "Let the power down again. Lift the rim of each wheel gently with tweezers. Each should have a tiny amount of up and down play.",
      "Turn the wheels slowly with pegwood. Look for one spot where they always catch."
    ],
    signs: [
      ["Nothing moves", "A jam, a broken pivot, or no power from the barrel.", "Start at the barrel and find the last wheel that has power on it."],
      ["They spin, then stop suddenly", "Dirt or a bent tooth.", "Mark the wheels with a photo. Check the teeth that were touching when it stopped."],
      ["They turn slowly and stop without turning back", "Old, sticky oil or dirty jewels.", "Clean everything, then repeat the test before you replace any parts."],
      ["One wheel has no play", "The bridge isn't seated, or a pivot is bent.", "Loosen the bridge screws and see if the wheels free up. Never tighten a bridge to force it down."],
      ["One wheel leans", "A broken pivot, or one that's out of its jewel.", "Take it out and check both ends."]
    ],
    example: "The wheels stop dead at the same point each time. Under magnification, there's a fiber between two teeth of the third wheel. Cleaning fixes it, with no new parts." },
  { id: "escapement", title: "Escapement", ask: "Does power reach the pallet fork?",
    good: "With the balance off and a little power on, a light nudge makes the fork snap to the other side and stay there. It works the same in both directions.",
    tests: [
      "Remove the balance. Wind two or three clicks.",
      "Nudge the end of the fork with pegwood, just until it moves by itself. Repeat about 40 times, so every tooth of the escape wheel gets a turn.",
      "Look at both pallet stones under magnification. They should be clean, square and unchipped.",
      "Let the power down before you touch anything else."
    ],
    signs: [
      ["The fork is limp in both directions", "No power is reaching it.", "Go back to the gear train test."],
      ["It snaps one way but not the other", "A chipped, loose or dirty pallet stone.", "Compare the two stones side by side."],
      ["It fails at one point in every turn", "A damaged or dirty escape wheel tooth.", "Check each tooth tip."],
      ["It moves slowly instead of snapping", "Oil on the fork's pivots, or dirt.", "Clean it. The fork's pivots are normally left dry."]
    ],
    example: "The wheels spin well with the fork out. With it in, the fork snaps to the left but sticks on the right. One pallet stone is chipped, so the fork is replaced from a donor." },
  { id: "balance", title: "Balance", ask: "Does it swing freely and evenly?",
    good: "A gentle puff from a blower starts it. It swings level, with the hairspring opening and closing evenly, and settles slowly.",
    tests: [
      "Look from the side. The wheel should stay level and touch nothing.",
      "Look from above. The hairspring coils should be evenly spaced and not touching.",
      "Turn the watch dial up, dial down, then on its edge. The swing should be about the same dial up and dial down, and a little smaller on edge.",
      "With all power let down and the fork out, puff air on the balance. It should swing for a good while by itself. Compare it with a healthy watch if you have one."
    ],
    signs: [
      ["It wobbles or leans", "A broken or bent balance pivot.", "Check both pivots. The usual fix is a complete balance."],
      ["It's strong dial up but weak dial down, or the reverse", "The pivot or jewel carrying the weight in the weak position is worn or dirty.", "Clean the jewels at that end, then inspect that pivot."],
      ["It's weak in every position", "Old oil, a tired mainspring or a dirty gear train.", "Clean and oil the whole movement."],
      ["It swings freely alone, but stops with the fork in", "The problem is at the escapement.", "Check the fork, and the impulse jewel under the balance."],
      ["It races", "Magnetism, or hairspring coils sticking together.", "Demagnetize it first, then clean the hairspring."]
    ],
    example: "A watch runs dial down, but stops dial up. Every earlier test passes. The lower shock jewel is full of dried oil. After cleaning and oiling, it runs in both positions." },
  { id: "hands", title: "Hands and dial side", ask: "Is the time getting to the hands?",
    good: "The hands turn smoothly with light, even resistance when you set them. The minute hand goes around once while the hour hand moves one hour.",
    tests: [
      "Set the hands through a full 12 hours. Watch from the side for any that touch.",
      "Note the time, and check again an hour later while the watch is ticking.",
      "Listen near 12 on a watch with a date. Changing the date takes extra power, and can stop a weak watch.",
      "Take the hands off and let it run overnight. If it keeps going, the hands were the problem."
    ],
    signs: [
      ["It ticks, but the hands stay still or lose a lot of time", "A loose cannon pinion.", "Feel for very light resistance when setting. Tighten or replace it."],
      ["Setting the hands feels very stiff", "A dry or over-tight cannon pinion.", "Clean it and add a little grease. Don't force it."],
      ["It stops when two hands meet", "The hands touch each other.", "Level them, with a small gap between each."],
      ["It stops near midnight", "The date parts are sticking, or the mainspring is weak.", "Check the date wheels, then the balance swing on a full wind."],
      ["One hand slips and the other is fine", "That hand is loose on its post.", "Refit it, or close up its hole slightly."]
    ],
    example: "A watch looks healthy on a timegrapher but shows the wrong time. The hands turn with almost no resistance, so the cannon pinion is slipping. Tightening it fixes the watch." }
];

const FAULT_HABITS = [
  "Change one thing at a time, then test again. Otherwise you won't know what fixed it.",
  "Write down what you see before you clean. Cleaning can remove the evidence.",
  "Clean before you buy parts. Dirt and old oil can look like a broken part.",
  "Don't stop at the first fault. A watch that was dropped or got wet often has several.",
  "Compare with a working movement of the same kind. It shows you what normal looks and feels like."
];

const BUYING = {
  good: [
    "“Runs if shaken” or “runs then stops”. That's often just old oil.",
    "Clear photos of the movement, with every screw and bridge in place.",
    "A balance that sits level, with a neat, round hairspring.",
    "Common hand-wound movements. Parts and advice are easy to find.",
    "Two or three of the same movement in one lot, so one can supply parts."
  ],
  avoid: [
    "Rust or water stains, especially near the balance.",
    "Missing parts, chewed screws or “for parts” with no movement photo.",
    "Chronographs and very small ladies' watches. Both are much harder.",
    "Rare movements with no parts for sale.",
    "Expensive brands as a first repair. Fakes and costly mistakes are both common."
  ]
};
