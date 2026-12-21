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
