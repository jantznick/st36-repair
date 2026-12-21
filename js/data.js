/* ST3620 content, plus the terms and supplies shared by every watch */

const PHASES = [
  { id: "prep",  name: "Preparation",   icon: "🧰" },
  { id: "dis",   name: "Disassembly",   icon: "🔧" },
  { id: "clean", name: "Clean & Inspect", icon: "🫧" },
  { id: "re",    name: "Reassembly",    icon: "⚙️" },
  { id: "reg",   name: "Regulation",    icon: "⏱️" }
];

/* ---------- Parts glossary ---------- */
const PARTS = {
  mainplate:     { name: "Main plate", group: "Frame", desc: "The base of the movement. Everything else is built on it. The dial sits on one side and the bridges on the other. It holds the lower jewels for most of the wheels." },
  mainbridge:    { name: "Main bridge (barrel & train bridge)", group: "Frame", desc: "The large decorated bridge on the back of this ST3620. It holds the upper pivots of the barrel and the gear train and carries the ratchet and crown wheels. (Some 6498 variants split it into a separate barrel bridge and train bridge.)" },
  balancecock:   { name: "Balance cock", group: "Frame", desc: "The engraved bridge that holds the balance wheel's upper pivot, through a shock-protected jewel. It also carries the regulator index (SLOW / FAST) and the hairspring stud." },
  palletbridge:  { name: "Pallet bridge (pallet cock)", group: "Frame", desc: "The small round plate that holds the pallet fork's upper pivot, giving the fork an axis to rock on." },

  barrel:        { name: "Barrel & mainspring", group: "Power", desc: "A toothed drum with the coiled mainspring inside: the watch's energy store. When the spring unwinds it turns the barrel, which drives the center wheel. A full wind runs the ST36 for about 40+ hours.", lube: "Barrel arbor: light oil. Mainspring: thin film of grease (new springs come pre-lubricated)." },
  ratchet:       { name: "Ratchet wheel", group: "Power", desc: "The large wheel on top of the barrel arbor. Winding turns it, which winds the mainspring. The click stops it from turning backwards.", note: "Its screw is a normal right-hand thread." },
  crownwheel:    { name: "Crown wheel", group: "Power", desc: "Takes the winding motion from the winding pinion (driven by the stem) and passes it to the ratchet wheel.", note: "On 6498-family movements its screw is usually LEFT-HAND threaded: turn clockwise to loosen." },
  click:         { name: "Click & click spring", group: "Power", desc: "A pawl that drops into the ratchet teeth so the mainspring can't unwind backwards through the crown. Holding it back lets the spring down under control." },

  centerwheel:   { name: "Center wheel (2nd wheel)", group: "Gear train", desc: "Driven by the barrel. It turns once per hour, and its long arbor comes through the center of the dial to carry the cannon pinion and minute hand." },
  thirdwheel:    { name: "Third wheel", group: "Gear train", desc: "An intermediate wheel that gears up speed between the center wheel and the fourth wheel." },
  fourthwheel:   { name: "Fourth wheel (seconds wheel)", group: "Gear train", desc: "Turns once per minute and carries the small-seconds hand." },
  escapewheel:   { name: "Escape wheel", group: "Escapement", desc: "The last wheel of the train, with specially shaped teeth. The pallet fork locks and releases it one tooth at a time, and each tooth gives an impulse back to the balance." },
  palletfork:    { name: "Pallet fork (lever)", group: "Escapement", desc: "The T-shaped lever with two red jewel stones (entry and exit pallets). It rocks between two banking pins, locking and releasing the escape wheel. Its fork end receives the balance's impulse jewel.", lube: "Pallet stones: a tiny amount of epilame-friendly escapement oil (e.g. Moebius 9415/941) on the escape-wheel teeth." },
  bankingpins:   { name: "Banking pins", group: "Escapement", desc: "Two stops that limit how far the pallet fork can swing." },

  balance:       { name: "Balance wheel", group: "Regulating organ", desc: "The oscillating wheel that keeps time. On the ST36 it swings back and forth 18,000 times per hour (2.5 Hz, 5 beats per second). Together with the hairspring it forms the watch's 'pendulum'." },
  hairspring:    { name: "Hairspring (balance spring)", group: "Regulating organ", desc: "The very fine spiral spring that brings the balance back to center on every swing. Its length and elasticity set the rate. It is the most delicate part of the watch: never touch it with tweezers." },
  impulsejewel:  { name: "Impulse jewel (roller jewel)", group: "Escapement", desc: "A small jewel pin on the balance's roller table. It flicks the pallet fork on each swing and receives the impulse back." },
  regulator:     { name: "Regulator index", group: "Regulating organ", desc: "The lever on the balance cock marked SLOW/FAST. Moving it changes the hairspring's effective length to fine-tune the rate." },
  shock:         { name: "Shock protection (Incabloc-type)", group: "Regulating organ", desc: "Spring-mounted cap and hole jewels for the balance pivots. They let the fine pivots move under a knock instead of snapping. A lyre spring holds each setting in place.", lube: "Cap jewels: one small drop of watch oil (e.g. Moebius 9010)." },

  cannonpinion:  { name: "Cannon pinion", group: "Motion works", desc: "A hollow pinion pressed onto the center wheel's arbor. It carries the minute hand and turns once per hour. It is held on by friction only, so it can slip when you set the time without dragging the gear train." },
  minutewheel:   { name: "Minute wheel", group: "Motion works", desc: "Driven by the cannon pinion. Its small pinion drives the hour wheel. Between them they give the 12:1 reduction." },
  hourwheel:     { name: "Hour wheel", group: "Motion works", desc: "Sits over the cannon pinion, turns once every 12 hours and carries the hour hand." },
  settingwheel:  { name: "Setting wheel (intermediate wheel)", group: "Keyless works", desc: "When the crown is pulled to set the time, it links the clutch to the minute wheel." },

  stem:          { name: "Stem & crown", group: "Keyless works", desc: "The input shaft. Pushed in, it winds. Pulled out, it sets the hands." },
  windingpinion: { name: "Winding pinion", group: "Keyless works", desc: "Turns with the stem in the winding position and drives the crown wheel." },
  clutch:        { name: "Clutch wheel (sliding pinion)", group: "Keyless works", desc: "Slides along the square part of the stem. Pushed in, it engages the winding pinion. Pulled out, it engages the setting wheel.", note: "It goes in one way round only. Note which way its ratchet teeth face." },
  settinglever:  { name: "Setting lever", group: "Keyless works", desc: "Follows the groove on the stem and moves the yoke when you pull the crown out. Its screw is also the stem release." },
  yoke:          { name: "Yoke", group: "Keyless works", desc: "Pushes the clutch wheel between the winding and setting positions." },
  springplate:   { name: "Setting lever spring / cover plate", group: "Keyless works", desc: "A spring-steel plate on the dial side that gives the stem positions their detent 'click' and holds the keyless parts down.", note: "Springs like this can launch themselves across the room. Cover them with rodico or a finger while you work." },

  jewels:        { name: "Jewels", group: "Frame", desc: "Synthetic ruby bearings for the pivots (17 in this movement). They cut friction and wear. They're the red dots you see on the bridges." }
};

/* ---------- Steps ---------- */
const STEPS = [
  /* ================= PREPARATION ================= */
  {
    id: "p1", phase: "prep",
    title: "Set up your bench",
    summary: "A clean, organised bench is half the job. Get your tools and tray ready before anything comes apart.",
    tools: ["Screwdrivers 1.0–1.6 mm", "Brass/anti-magnetic tweezers", "Movement holder", "Loupe or two-eye magnifier (3×–5×)", "Rodico", "Air blower", "Finger cots", "Covered parts tray", "Pegwood"],
    actions: [
      "Clear the bench and lay down a light-coloured mat (tiny parts show up best on it).",
      "Put on finger cots so skin oils don't get on the parts.",
      "Label the compartments of the parts tray in disassembly order. Use the Parts Tray panel in this guide as your map.",
      "Dress your screwdriver tips so they fill the screw slot exactly. Slipping drivers ruin screws and bridges.",
      "Take a reference photo of the whole movement. Use “Add your photo” below to keep it with this step."
    ],
    learn: "<p>Nearly every repair mistake comes from losing a part or slipping with a tool. Remember that the sizes are tiny: the ST3620 is only 36.6 mm across.</p>"
  },
  {
    id: "p2", phase: "prep",
    title: "Remove hands & dial (if cased)",
    summary: "Skip this step if you are starting with a bare movement already in a holder.",
    tools: ["Hand levers", "Dial protector (plastic sheet)", "Case knife / back opener"],
    actions: [
      "Open the case back and remove the stem: loosen the setting lever screw (next to the stem) about one turn, pull the stem out, then snug the screw back down.",
      "Remove the movement from the case.",
      "Put a dial protector over the dial and lift the hands straight up with hand levers. Remove seconds, then minutes, then hours.",
      "Loosen the dial-foot screws on the edge of the main plate and lift the dial off.",
      "Refit the stem so you can let down the mainspring in the next step."
    ],
    cautions: ["Never back the setting lever screw all the way out. If you do, the setting lever falls loose on the dial side."],
    parts: ["stem"]
  },
  {
    id: "p3", phase: "prep",
    title: "Let down the mainspring",
    summary: "Release all stored power BEFORE removing the balance or pallet fork.",
    tools: ["Pegwood or fine screwdriver"],
    actions: [
      "Wind the crown one click so the click lifts slightly.",
      "Hold the crown firmly, then gently push the click back away from the ratchet wheel teeth.",
      "Let the crown turn slowly backwards through your fingers until the mainspring is fully let down.",
      "Release the click."
    ],
    cautions: [
      "With the mainspring wound, removing the pallet fork lets the gear train spin out of control. That can strip teeth and break pivots."
    ],
    learn: "<p>The mainspring stores a surprising amount of energy. Controlled let-down is one of the first skills every watchmaker learns.</p>"
  },

  /* ================= DISASSEMBLY ================= */
  {
    id: "d1", phase: "dis",
    title: "Remove hour wheel & cannon pinion",
    summary: "Dial side up. Lift off the hour wheel, then the friction-fit cannon pinion.",
    images: [
      { src: "imgs/hour_cannon_removal_1.jpg", caption: "Dial side, motion works in place" },
      { src: "imgs/hour_cannon_removal_2.jpg", caption: "Hour wheel removed (shown at lower right)" },
      { src: "imgs/hour_cannon_removal_3.jpg", caption: "Cannon pinion removed (on the holder, lower right)" },
      { src: "imgs/cannon-hour-minute.jpg", caption: "Cross-section: how the motion works stack up", diagram: true }
    ],
    tools: ["Tweezers", "Cannon pinion remover or hand levers"],
    actions: [
      "Put the movement dial-side up in the holder.",
      "Lift the hour wheel straight up and off.",
      "Pull the cannon pinion straight up off the center arbor with a cannon pinion remover or hand levers. It is a tight friction fit.",
      "Lift out the minute wheel (the larger gear with a small pinion on top) and, if it's loose, the setting wheel."
    ],
    cautions: ["Pull the cannon pinion straight up. Any sideways force can bend the center arbor."],
    learn: `<p><b>How the hands are driven (the motion works):</b> The center wheel turns a central shaft once per hour. The <b>cannon pinion</b> is pressed onto that shaft by friction alone and carries the minute hand.</p>
<p>The cannon pinion drives the <b>minute wheel</b>, and the small pinion on top of that drives the <b>hour wheel</b>. The hour wheel carries the hour hand and turns 12× slower than the minute hand.</p>
<p><b>Why friction?</b> When you set the time, only the cannon pinion and hour wheel turn. They slip on the center shaft, so the gear train and escapement stay still. If setting the hands turned the train too, you'd be forcing the escapement and the mainspring every time you adjusted the watch.</p>`,
    parts: ["hourwheel", "cannonpinion", "minutewheel", "settingwheel"]
  },
  {
    id: "d2", phase: "dis",
    title: "Remove balance cock & balance",
    summary: "Turn the movement over. Take out the single balance cock screw and lift the cock off with the balance hanging from it.",
    images: [
      { src: "imgs/balance_bridge_removal_1.jpg", caption: "Movement side, balance in place" },
      { src: "imgs/balance_bridge_removal_2.jpg", caption: "Balance cock and balance removed, exposing the pallet bridge" },
      { src: "imgs/balance_bridge_removal_3.jpg", caption: "Balance cock with balance wheel, hairspring and regulator index" }
    ],
    tools: ["Screwdriver", "Tweezers"],
    actions: [
      "Turn the movement over in the holder, bridge side up.",
      "Undo the one balance cock screw.",
      "Lever the cock up gently at its slot (it sits on steady pins). Lift it straight up and slightly tilted so the balance comes out with it.",
      "Turn it upside down and set it in a covered compartment with the balance hanging free."
    ],
    cautions: [
      "Never grip the hairspring. Hold only the cock.",
      "If the balance catches, stop and wiggle gently. A bent hairspring is the most common beginner disaster."
    ],
    learn: `<p>The <b>balance wheel</b> and <b>hairspring</b> together are the watch's timekeeper: a tiny oscillator swinging 18,000 times per hour (2.5 Hz).</p>
<p>The <b>SLOW / FAST</b> lever on the cock is the regulator index. Moving it changes the working length of the hairspring.</p>
<p class="correction"><b>Don't mix them up:</b> the balance carries the <b>hairspring</b> (which sets the rate), not the mainspring. The mainspring lives in the barrel under the main bridge and only supplies power.</p>`,
    parts: ["balancecock", "balance", "hairspring", "regulator"]
  },
  {
    id: "d3", phase: "dis",
    title: "Remove pallet bridge & pallet fork",
    summary: "Unscrew the small round pallet bridge, then lift out the pallet fork.",
    images: [
      { src: "imgs/paletforkbridge_1.jpg", caption: "Pallet bridge and pallet fork removed" },
      { src: "imgs/paletforkbridge_2.jpg", caption: "Pallet bridge (left) and pallet fork with its two red pallet stones (right)" },
      { src: "imgs/escapeanimation1.gif", caption: "How the Swiss lever escapement works", diagram: true }
    ],
    tools: ["Screwdriver", "Fine tweezers"],
    actions: [
      "Check again that the mainspring is fully let down.",
      "Undo the pallet bridge screws and lift the bridge off.",
      "Lift the pallet fork out by its body. Don't grip the pallet stones.",
      "Store it somewhere it can't roll: a covered compartment or a dab of rodico."
    ],
    cautions: ["The pallet stones are set in shellac. Later, keep the fork out of alcohol-based cleaners."],
    learn: `<p>The <b>escapement</b> turns the mainspring's steady push into separate, countable ticks.</p>
<ol>
<li>The balance swings, and its <b>impulse jewel</b> strikes the fork and moves it off its banking pin. <span class="tag blue">blue arrow</span></li>
<li>The <b>entry pallet</b> unlocks an escape-wheel tooth. The tooth slides across the pallet's face and pushes the balance on its way. <span class="tag green">green arrow</span></li>
<li>The fork rocks over to the other banking pin, and the <b>exit pallet</b> locks the next tooth. <span class="tag red">red arrow</span></li>
<li>The same thing happens in mirror image on the return swing, and so on.</li>
</ol>
<p>The escape wheel can only advance one tooth per swing, so the gear train (and the hands) move in exact steps that the balance sets.</p>
<p class="correction"><b>Remember:</b> it is the <b>balance and hairspring</b> that oscillate and get counted. The mainspring only supplies the power.</p>`,
    parts: ["palletbridge", "palletfork"]
  },
  {
    id: "d4", phase: "dis",
    title: "Remove ratchet wheel, crown wheel & click",
    summary: "With the escapement out, take off the winding parts that sit on top of the main bridge.",
    images: [{ src: "imgs/st3620.jpg", caption: "Large ratchet wheel (center right) and smaller crown wheel (top right) on the main bridge" }],
    tools: ["Screwdriver", "Tweezers"],
    actions: [
      "Remove the ratchet wheel screw (normal thread, counter-clockwise) and lift off the ratchet wheel.",
      "Remove the crown wheel screw. On 6498-family movements this is usually LEFT-HAND thread, so turn it CLOCKWISE to loosen.",
      "Lift off the crown wheel and any core or washer under it. Note which way up each one goes.",
      "If the click and click spring are on the bridge, take them off with a finger over the spring."
    ],
    cautions: [
      "If the crown wheel screw won't move, you're almost certainly turning it the wrong way. Stop before you strip the slot.",
      "Keep the ratchet and crown wheel screws apart. They look alike but are threaded differently."
    ],
    parts: ["ratchet", "crownwheel", "click"]
  },
  {
    id: "d5", phase: "dis",
    title: "Remove the main bridge",
    summary: "Take out the bridge screws and lift the main bridge off to expose the barrel and gear train.",
    tools: ["Screwdriver", "Tweezers", "Card with holes to hold screws in position"],
    actions: [
      "Photograph the bridge and screw positions.",
      "Remove the bridge screws, placing each one in a matching hole on a card. Screw lengths can differ.",
      "Lift the bridge evenly at its prying slots. Watch that no wheel comes up stuck to it.",
      "Set it jewel side up in the tray."
    ],
    cautions: ["Lift evenly, never one corner at a time. Tilting can snap pivots that are still sitting in their jewels."],
    learn: "<p>On this decorated ST3620 the large chevron-patterned bridge covers both the barrel and the train, giving a ¾-plate look borrowed from the IWC 98-series. A plain 6498 often has separate barrel and train bridges, but the order of work is the same.</p>",
    parts: ["mainbridge"]
  },
  {
    id: "d6", phase: "dis",
    title: "Remove gear train & barrel",
    summary: "Lift out the wheels one by one, smallest and most delicate first.",
    tools: ["Tweezers"],
    actions: [
      "Escape wheel: lift it out by the rim.",
      "Fourth (seconds) wheel.",
      "Third wheel.",
      "Center wheel. With the cannon pinion off, it lifts out from the bridge side.",
      "Mainspring barrel.",
      "Look at the empty plate and the layout before moving on. This is the clearest view of the gear train you'll get."
    ],
    cautions: ["Hold wheels by the rim or the arbor, never by the pivots."],
    learn: `<p><b>Power flow:</b> barrel → center wheel (1 rev/hour) → third wheel → fourth wheel (1 rev/minute) → escape wheel → pallet fork → balance.</p>
<p>Each stage speeds the motion up and reduces the torque, so by the escape wheel only a tiny force is left. That's enough to keep the balance swinging but not enough to disturb its rhythm.</p>`,
    parts: ["escapewheel", "fourthwheel", "thirdwheel", "centerwheel", "barrel"]
  },
  {
    id: "d7", phase: "dis",
    title: "Remove keyless works & stem",
    summary: "Dial side up again. Take apart the winding and setting mechanism.",
    tools: ["Screwdriver", "Tweezers", "Rodico", "Finger cot"],
    actions: [
      "Turn the movement dial-side up.",
      "Hold the setting lever spring / cover plate down with a finger and remove its screws.",
      "Lift off the cover plate, then the yoke.",
      "Loosen the setting lever screw (from the bridge side) until the stem pulls free, then remove the setting lever.",
      "Slide out the stem and catch the clutch wheel and winding pinion as they come off it.",
      "Note the clutch orientation: its ratchet teeth face the winding pinion."
    ],
    cautions: ["Spring plates and yoke springs launch themselves. Cover them while you release them."],
    learn: "<p>The <b>keyless works</b> let the crown do two jobs. Pushed in, the clutch meshes with the winding pinion to wind the mainspring. Pulled out, the setting lever and yoke slide the clutch across to the setting wheel to turn the hands.</p>",
    parts: ["springplate", "yoke", "settinglever", "clutch", "windingpinion", "stem"]
  },
  {
    id: "d8", phase: "dis", optional: true,
    title: "Shock jewels & barrel (advanced, optional)",
    summary: "For a full service, take out the balance shock settings, and either service the mainspring or replace it.",
    tools: ["Shock-spring tool or fine tweezers", "Mainspring winder (if opening the barrel)"],
    actions: [
      "Balance shock settings (cock and main plate): rotate the lyre spring open, then lift out the cap jewel and hole jewel together. Keep the two sides apart.",
      "Barrel: pry off the lid at its notch. Replacing the whole mainspring is recommended over hand-winding an old one back in.",
      "If you do refit a spring, use a mainspring winder. Never wind it in with your fingers."
    ],
    cautions: ["A mainspring released by hand can cut skin and fly. Wear eye protection."]
  },

  /* ================= CLEAN & INSPECT ================= */
  {
    id: "c1", phase: "clean",
    title: "Clean the parts",
    summary: "Remove all the old oil and dirt before anything goes back together.",
    tools: ["Ultrasonic cleaner", "Plain dish soap", "Distilled water", "99% isopropyl alcohol", "Naphtha", "Lidded glass jars", "Fine mesh strainer", "Pegwood", "Air blower"],
    cautions: [
      "Naphtha and alcohol are flammable. Never put either one in the ultrasonic. Use them in small lidded jars, with good ventilation and no flames or sparks nearby.",
      "Keep the balance and pallet fork out of the ultrasonic and out of alcohol. Alcohol attacks the shellac that holds their jewels.",
      "Water rusts steel quickly. Go straight from the water rinse to the alcohol rinse, then dry at once."
    ],
    actions: [
      "Push sharpened pegwood through the jewel holes in the plate and bridges until it comes out clean.",
      "Run the plate, bridges, wheels and screws in the ultrasonic, in distilled water with a few drops of dish soap. Keep small parts in a fine mesh strainer.",
      "Rinse those parts well in fresh distilled water until no soap is left, then in 99% isopropyl alcohol.",
      "Dry them immediately with the blower, then leave them under a cover until the last of the alcohol has evaporated.",
      "Swish the pallet fork gently by hand in a small jar of naphtha, then let it air dry.",
      "Do the same with the balance, still attached to its cock. Make sure the hairspring coils don't stick together.",
      "Don't touch clean parts with bare fingers."
    ]
  },
  {
    id: "c2", phase: "clean",
    title: "Inspect for wear & damage",
    summary: "Under the loupe, check every part before reassembly.",
    tools: ["Loupe or stereo microscope, 5×–10×"],
    actions: [
      "Pivots: straight, polished and unworn, with no rust.",
      "Jewels: no chips or cracks. The holes are round, not oval.",
      "Teeth: none bent or missing, especially on the escape wheel.",
      "Hairspring: flat, coils evenly spaced and centered, none touching.",
      "Mainspring: no 'set' (stays tightly coiled at rest) and no cracks. Replace it if in doubt.",
      "Screws: slots are clean. Replace any chewed screws."
    ]
  },

  /* ================= REASSEMBLY ================= */
  {
    id: "r1", phase: "re",
    title: "Refit keyless works & stem",
    summary: "Dial side up. Rebuild the winding and setting mechanism first.",
    lube: "Grease (e.g. Moebius 9504 / 8300-type) lightly on: the stem where the clutch slides, setting lever and yoke contact points, and spring plate contact points.",
    actions: [
      "Fit the winding pinion and clutch wheel onto the stem (clutch teeth toward the winding pinion), then slide the stem in.",
      "Fit the setting lever into the stem groove and tighten the setting lever screw.",
      "Fit the yoke, then the setting lever spring / cover plate. Hold it down while you fit the screws.",
      "Test it: pull the crown out and push it in. You should feel two clean detent positions."
    ],
    parts: ["windingpinion", "clutch", "stem", "settinglever", "yoke", "springplate"]
  },
  {
    id: "r2", phase: "re",
    title: "Refit barrel & gear train",
    summary: "Bridge side up. Place the barrel and the wheels in their lower jewels.",
    lube: "Barrel arbor: light oil (e.g. Moebius 9010/HP1300) on the arbor pivots. Wheels themselves are NOT oiled. Their jewels are oiled after the bridge is on.",
    actions: [
      "Fit the barrel.",
      "Fit the center wheel.",
      "Fit the third wheel.",
      "Fit the fourth (seconds) wheel.",
      "Fit the escape wheel.",
      "Make sure each wheel sits upright with its lower pivot in its jewel."
    ],
    parts: ["barrel", "centerwheel", "thirdwheel", "fourthwheel", "escapewheel"]
  },
  {
    id: "r3", phase: "re",
    title: "Refit main bridge & check free running",
    summary: "The most finicky step: line up every upper pivot before tightening anything.",
    lube: "After the bridge is on: a small drop of oil (e.g. Moebius 9010) in each train jewel's oil sink on both sides (fill about ⅓–½ of the sink). Heavier oil (HP1300) suits the center and barrel.",
    actions: [
      "Lower the bridge so it rests lightly on the pivots. Don't press.",
      "Starting with the escape wheel, guide each upper pivot into its jewel with fine tweezers or pegwood until the bridge drops flat.",
      "Only then fit the screws, tightening them gradually and evenly.",
      "Free-running test: blow gently on the train or nudge a wheel. Everything should spin freely and coast to a stop.",
      "If anything binds, back the screws off and re-seat. Never force it."
    ],
    cautions: ["If you tighten screws while a pivot is off its jewel, it will break."],
    parts: ["mainbridge"]
  },
  {
    id: "r4", phase: "re",
    title: "Refit crown wheel, ratchet & click",
    summary: "Rebuild the winding train on top of the bridge.",
    lube: "Thin grease under the crown wheel and on its core. Grease on the click pivot and spring contact.",
    actions: [
      "Fit the click and click spring.",
      "Fit the crown wheel core and crown wheel, then its screw. LEFT-HAND thread, so turn COUNTER-CLOCKWISE to tighten.",
      "Fit the ratchet wheel and its screw (normal thread).",
      "Wind 2–3 clicks. The train should spin up and 'buzz' freely with no escapement fitted. Then let the power back down."
    ],
    parts: ["click", "crownwheel", "ratchet"]
  },
  {
    id: "r5", phase: "re",
    title: "Refit pallet fork & pallet bridge",
    summary: "Put the escapement back and check the fork snaps cleanly between its banking pins.",
    images: [{ src: "imgs/paletforkbridge_2.jpg", caption: "Pallet bridge and pallet fork" }],
    lube: "Escapement oil (e.g. Moebius 9415 or 941): a tiny amount on the exit pallet stone face, then let the train turn it over a few teeth. Leave the pallet fork pivots dry: oil there adds drag and lowers amplitude.",
    actions: [
      "Fit the pallet fork with the stones engaging the escape wheel.",
      "Fit the pallet bridge, making sure the upper pivot enters its jewel. Fit the screws.",
      "Wind 2–3 clicks of power.",
      "Flick test: push the fork across with pegwood. It should snap firmly to the opposite banking pin and stay there. Test both directions."
    ],
    cautions: ["Use too much escapement oil and it will spread across the plate. Less is more."],
    parts: ["palletfork", "palletbridge"]
  },
  {
    id: "r6", phase: "re",
    title: "Refit balance & balance cock",
    summary: "The moment of truth. Lower the balance in and watch it come to life.",
    images: [{ src: "imgs/balance_bridge_removal_3.jpg", caption: "Balance cock with balance" }],
    lube: "Shock jewels: one small drop of oil (e.g. Moebius 9010) on each cap jewel before refitting the settings.",
    actions: [
      "If you took the shock jewels out, oil and refit them.",
      "Hold the cock upside down with the balance hanging. Turn it over and lower it so the impulse jewel goes into the fork horns and the lower pivot finds its jewel.",
      "The balance should start swinging as soon as it's seated.",
      "Only now fit the balance cock screw, without forcing it.",
      "Check that the hairspring is flat and its coils breathe evenly."
    ],
    cautions: ["If it won't start, don't tighten the screw. The impulse jewel is probably outside the fork, or a pivot isn't in its jewel. Lift and try again."],
    parts: ["balancecock", "balance", "hairspring", "regulator"]
  },
  {
    id: "r7", phase: "re",
    title: "Refit motion works",
    summary: "Dial side up. Put back the cannon pinion, minute wheel, setting wheel and hour wheel.",
    images: [
      { src: "imgs/cannon-hour-minute.jpg", caption: "Motion works cross-section", diagram: true },
      { src: "imgs/hour_cannon_removal_1.jpg", caption: "Target: motion works in place" }
    ],
    lube: "Optional tiny amount of light grease inside the cannon pinion. Light oil on the minute wheel post.",
    actions: [
      "Press the cannon pinion onto the center arbor with a cannon pinion tool. Support the arbor underneath (staking set or the movement holder).",
      "Fit the setting wheel and minute wheel.",
      "Fit the hour wheel over the cannon pinion.",
      "Pull the crown to the setting position and turn it. The hands should move smoothly while the balance keeps running."
    ],
    parts: ["cannonpinion", "settingwheel", "minutewheel", "hourwheel"]
  },
  {
    id: "r8", phase: "re",
    title: "Refit dial & hands",
    summary: "Finish the dial side.",
    tools: ["Hand setting tool", "Dial protector"],
    actions: [
      "Fit the dial and tighten the dial-foot screws.",
      "Set the hour hand at 12, press it on, then fit the minute hand exactly at 12.",
      "Fit the seconds hand.",
      "Check clearances: the hands must not touch each other, the dial or the crystal at any position."
    ]
  },

  /* ================= REGULATION ================= */
  {
    id: "g1", phase: "reg",
    title: "Regulate on a timegrapher",
    summary: "Measure rate, amplitude and beat error, then fine-tune.",
    tools: ["Timegrapher (or a phone timegrapher app)", "Fine screwdriver"],
    actions: [
      "Fully wind and leave it 30 min to settle.",
      "Set the timegrapher to 18,000 vph and a lift angle of about 44° (the usual figure for the 6497/6498 family; check your machine's preset).",
      "Read amplitude dial-up. Healthy is roughly 250–300°. Low amplitude after a service usually points to a lubrication or bridge-seating problem.",
      "Beat error: aim for under 1 ms. Correcting it needs the hairspring collet turned (advanced) unless your cock has a movable stud carrier.",
      "Rate: nudge the regulator index toward SLOW or FAST in tiny moves until rate is within your target (e.g. ±10 s/day).",
      "Check several positions (dial up, dial down, crown down…)."
    ],
    parts: []
  }
];

/* ---------- Lubrication summary ---------- */
const LUBE = [
  ["Keyless works (stem, setting lever, yoke, clutch)", "Grease", "Moebius 9504 / 8300-type"],
  ["Barrel arbor", "Light / medium oil", "Moebius HP1300 or 9010"],
  ["Mainspring", "Thin grease film", "Pre-lubed on new springs"],
  ["Center & third wheel jewels", "Medium oil", "Moebius HP1300"],
  ["Fourth & escape wheel jewels", "Light oil", "Moebius 9010"],
  ["Pallet stones / escape teeth", "Escapement oil", "Moebius 9415 or 941"],
  ["Pallet fork pivots", "None: leave dry", "—"],
  ["Balance cap jewels", "Light oil", "Moebius 9010"],
  ["Crown wheel, click", "Grease", "Moebius 8300-type"],
  ["Cannon pinion", "Very light grease (optional)", "—"]
];

/* ---------- Specs ---------- */
const SPECS = [
  ["Caliber", "Seagull ST3620 (ST36 family)"],
  ["Based on", "ETA / Unitas 6498 (Swiss), mechanically identical"],
  ["Styling", "Modelled on the IWC 98000-series (as in the IWC Portuguese)"],
  ["Type", "Manual-wind, small seconds"],
  ["Diameter", "≈ 36.6 mm (16½ lignes)"],
  ["Height", "≈ 4.5 mm"],
  ["Jewels", "17"],
  ["Frequency", "18,000 vph (2.5 Hz), 5 beats/second"],
  ["Lift angle", "≈ 44° (common 6497/6498 value)"],
  ["Power reserve", "≈ 40+ hours"],
  ["Escapement", "Swiss lever"]
];

/* ---------- Power flow (interactive diagram) ---------- */
const FLOW = {
  main: ["stem", "windingpinion", "crownwheel", "ratchet", "barrel", "centerwheel", "thirdwheel", "fourthwheel", "escapewheel", "palletfork", "balance"],
  branch: { from: "centerwheel", items: ["cannonpinion", "minutewheel", "hourwheel"] }
};

/* ---------- Technical terms (shown via ⓘ popovers) ----------
 * match: regex source (case-insensitive) used to find the term in text.
 * part:  optional PARTS id for a "see part details" link.
 * core:  shown in "Know these words first" on the overview.
 */
const TERMS = [
  { id: "movement", label: "Movement", match: "movements?", core: true, def: "The working mechanism of a watch. It is everything except the case, dial, hands and strap." },
  { id: "caliber", label: "Caliber", match: "calib(er|re)s?", def: "A specific movement design, identified by a maker's name or number, such as ST3620 or 6498." },
  { id: "eta6498", label: "ETA/Unitas 6498", match: "(ETA[ /]?)?(Unitas )?6498", def: "A classic Swiss hand-wound movement, first made by Unitas and now by ETA. The ST3620 copies it part for part, so 6498 service info applies to it." },
  { id: "plate", label: "Main plate", match: "main ?plate", part: "mainplate", core: true, def: "The base plate of the movement. Everything else is mounted on it. The dial goes on one side and the bridges on the other." },
  { id: "bridge", label: "Bridge", match: "bridges?", core: true, def: "A metal plate screwed down over wheels to hold their upper pivots. A small bridge supported at only one end is called a cock, such as the balance cock." },
  { id: "dialside", label: "Dial side", match: "dial[- ]side", core: true, def: "The face of the movement that sits under the dial. It holds the motion works and keyless works." },
  { id: "bridgeside", label: "Bridge side", match: "bridge[- ]side|movement side", core: true, def: "The back of the movement, where the bridges, balance and winding wheels are. You see it through a display case back." },
  { id: "arbor", label: "Arbor", match: "arbors?", core: true, def: "The axle or shaft that a wheel is fixed to." },
  { id: "pivot", label: "Pivot", match: "pivots?", core: true, def: "The very thin, polished end of an arbor. Each wheel has two, one at each end, and they turn inside jewels. Pivots are tiny and break easily if a wheel is forced or tilted." },
  { id: "jewel", label: "Jewel", match: "jewels?", core: true, part: "jewels", def: "A synthetic ruby bearing with a hole that a pivot turns in. Jewels cut friction and wear. They are the red dots you see on the bridges." },
  { id: "capjewel", label: "Cap jewel", match: "cap jewels?", def: "A flat jewel that sits on top of a hole jewel. The tip of the pivot rests against it. Used for the balance, where the drop of oil sits between the two jewels." },
  { id: "oilsink", label: "Oil sink", match: "oil sinks?", def: "The small cup-shaped dip around a jewel hole. It holds the drop of oil in place by capillary action." },
  { id: "wheel", label: "Wheel vs. pinion", match: "pinions?", core: true, def: "In watches a wheel is a large gear and a pinion is a small gear (its teeth are called leaves), usually cut straight into the arbor. Wheels drive pinions, which steps the speed up through the train." },
  { id: "mainspring", label: "Mainspring", match: "mainsprings?", part: "barrel", core: true, def: "The coiled spring inside the barrel that stores the watch's energy when you wind it. It is the watch's only power source." },
  { id: "barrel", label: "Barrel", match: "barrels?", part: "barrel", def: "The toothed drum that holds the mainspring. As the spring unwinds it turns the barrel, which drives the gear train." },
  { id: "train", label: "Gear train", match: "gear train|(?<!keyless )train(?! jewels)", core: true, def: "The chain of wheels that carries power from the barrel to the escapement: center, third, fourth and escape wheel. It also divides time into hours, minutes and seconds." },
  { id: "escapement", label: "Escapement", match: "escapements?", core: true, def: "The mechanism (escape wheel plus pallet fork) that lets the mainspring's power out one tick at a time and gives the balance a small push on each swing." },
  { id: "swisslever", label: "Swiss lever", match: "Swiss lever", def: "The standard escapement used in nearly all mechanical watches: an escape wheel, a pallet fork (lever) and an impulse jewel on the balance." },
  { id: "escapewheel", label: "Escape wheel", match: "escape[- ]wheels?", part: "escapewheel", def: "The last wheel of the gear train. Its specially shaped teeth are locked and released by the pallet fork." },
  { id: "palletfork", label: "Pallet fork", match: "pallet forks?|pallet lever", part: "palletfork", def: "The T-shaped lever that rocks back and forth, locking and releasing the escape wheel. The balance moves it, and it pushes the balance in return." },
  { id: "palletstones", label: "Pallet stones", match: "pallet stones?|(entry|exit) pallets?", def: "The two small red jewels on the pallet fork (entry and exit pallets) that touch the escape-wheel teeth." },
  { id: "banking", label: "Banking pins", match: "banking pins?", part: "bankingpins", def: "Two stops that limit how far the pallet fork can swing." },
  { id: "balance", label: "Balance (balance wheel)", match: "balance wheel|balance(?! cock| bridge)", part: "balance", core: true, def: "The wheel that swings back and forth at a steady rate, like a pendulum. It is the watch's timekeeper." },
  { id: "hairspring", label: "Hairspring", match: "hairsprings?|balance spring", part: "hairspring", core: true, def: "The very fine spiral spring on the balance that pulls it back on every swing. It sets how fast the balance swings. It is the most delicate part in the watch." },
  { id: "balancecock", label: "Balance cock", match: "balance cock|balance bridge", part: "balancecock", def: "The small bridge, held by one screw, that holds the balance's upper pivot and carries the regulator." },
  { id: "impulsejewel", label: "Impulse jewel", match: "impulse jewel|roller jewel", part: "impulsejewel", def: "A tiny jewel pin on the balance. It strikes the pallet fork on each swing and receives the push back." },
  { id: "oscillator", label: "Oscillator", match: "oscillators?|regulating organ", def: "The balance and hairspring together: the part that swings back and forth at a fixed rate and so keeps time." },
  { id: "regulator", label: "Regulator index", match: "regulator( index)?", part: "regulator", def: "The lever on the balance cock marked SLOW/FAST. Moving it changes the working length of the hairspring to fine-tune the rate." },
  { id: "stud", label: "Hairspring stud", match: "stud carrier|hairspring stud|\\bstud\\b", def: "The small block that anchors the outer end of the hairspring to the balance cock. On some movements it sits in a movable stud carrier, used to correct beat error." },
  { id: "collet", label: "Collet", match: "collet", def: "The tiny split ring that fixes the inner end of the hairspring to the balance staff (the balance's arbor)." },
  { id: "shock", label: "Shock protection", match: "shock (jewels?|settings?|protection|-protected)|shock-protected|incabloc", part: "shock", def: "Spring-mounted jewel settings for the balance pivots. In a knock the jewel moves instead of the delicate pivot snapping. Incabloc is the best-known brand." },
  { id: "lyre", label: "Lyre spring", match: "lyre springs?", def: "The small lyre-shaped spring clip that holds a shock-jewel setting in place. It swings open to release the jewels." },
  { id: "motionworks", label: "Motion works", match: "motion works", core: true, def: "The small gears under the dial that turn the hour and minute hands at the right 12:1 ratio: cannon pinion, minute wheel and hour wheel." },
  { id: "keyless", label: "Keyless works", match: "keyless works", def: "The parts under the dial that let the crown both wind the watch and set the hands: stem, winding pinion, clutch, setting lever and yoke." },
  { id: "cannon", label: "Cannon pinion", match: "cannon pinions?", part: "cannonpinion", def: "A hollow pinion pressed onto the center arbor by friction. It carries the minute hand." },
  { id: "crown", label: "Crown", match: "crown(?! wheel)", def: "The knurled knob outside the case. Turn it to wind the watch, or pull it out to set the time." },
  { id: "stem", label: "Stem", match: "stems?", part: "stem", def: "The rod that connects the crown to the keyless works inside the movement." },
  { id: "click", label: "Click", match: "click spring|the click", part: "click", def: "A spring-loaded pawl that drops into the ratchet wheel's teeth so the mainspring can't unwind backwards." },
  { id: "ratchet", label: "Ratchet wheel", match: "ratchet wheels?|ratchet", part: "ratchet", def: "The large wheel on top of the barrel arbor. Turning it winds the mainspring." },
  { id: "crownwheel", label: "Crown wheel", match: "crown wheels?", part: "crownwheel", def: "The wheel that passes winding motion from the stem to the ratchet wheel." },
  { id: "letdown", label: "Let down (the mainspring)", match: "let(ting)? (the (power|mainspring) )?down|let-down", core: true, def: "To release the mainspring's stored energy slowly and under control by holding the crown, lifting the click, and letting the crown turn back through your fingers." },
  { id: "lefthand", label: "Left-hand thread", match: "left-hand( thread(ed)?)?", def: "A screw that tightens counter-clockwise and loosens clockwise, the opposite of normal. Turning it the 'normal' way will strip it." },
  { id: "steadypins", label: "Steady pins", match: "steady pins?", def: "Small pins that position a bridge exactly on the plate. They hold the bridge snug, so it has to be eased off gently rather than pried at an angle." },
  { id: "dialfeet", label: "Dial feet", match: "dial[- ]feet|dial-foot", def: "Small pins on the back of the dial that fit into holes in the main plate. Tiny side screws in the plate clamp them." },
  { id: "shellac", label: "Shellac", match: "shellac", def: "A natural resin used to glue the pallet stones into the pallet fork. Alcohol dissolves it, so keep the fork out of alcohol-based cleaners." },
  { id: "epilame", label: "Epilame", match: "epilame", def: "An invisible coating that stops oil from creeping and spreading across a surface. It is often applied to pallet stones and escape wheels." },
  { id: "power", label: "Power reserve", match: "power reserve", def: "How long the watch runs on a full wind. For the ST3620 that's about 40+ hours." },
  { id: "vph", label: "vph (beat rate)", match: "\\d[\\d,]* ?vph|vph|\\d ?Hz|beats? per (hour|second)", core: true, def: "Vibrations (ticks) per hour. 18,000 vph = 5 ticks per second = 2.5 Hz. A full back-and-forth swing of the balance is two ticks." },
  { id: "rate", label: "Rate", match: "\\brate\\b", def: "How many seconds per day the watch gains (+) or loses (−)." },
  { id: "amplitude", label: "Amplitude", match: "amplitude", def: "How far the balance swings from its rest position, in degrees. A healthy, freshly serviced watch is around 250–300°. Low amplitude usually means friction, dirty oil or a weak mainspring." },
  { id: "beaterror", label: "Beat error", match: "beat error", def: "The difference in timing between the 'tick' and the 'tock', in milliseconds. 0 ms means the balance rests exactly centered. Under 1 ms is good." },
  { id: "liftangle", label: "Lift angle", match: "lift angle", def: "The angle the balance turns while the impulse jewel is touching the pallet fork. A timegrapher needs this number to calculate amplitude (about 44° for this movement)." },
  { id: "timegrapher", label: "Timegrapher", match: "timegraphers?", def: "An electronic tester with a microphone that listens to the ticks. It reports rate, amplitude and beat error." },
  { id: "flick", label: "Flick test", match: "flick test", def: "A check of the escapement: with a little power on, nudge the pallet fork with pegwood. Once it passes the middle it should snap the rest of the way to the opposite banking pin and stay there." },
  { id: "rodico", label: "Rodico", match: "rodico", def: "A soft, putty-like cleaning compound. Use it to lift dirt and fingerprints, pick up tiny parts, and hold parts or springs still." },
  { id: "pegwood", label: "Pegwood", match: "pegwood", def: "Sharpened sticks of soft wood. Use them to clean jewel holes and to push parts gently without scratching them." },
  { id: "loupe", label: "Loupe", match: "loupes?", def: "A magnifying eyeglass for one eye. 3×–5× suits general work and 10× suits inspection. For depth perception, use a two-eye magnifier instead (see Tools & supplies)." },
  { id: "fingercots", label: "Finger cots", match: "finger cots?", def: "Thin rubber covers for your fingertips that keep skin oils and sweat off the parts." },
  { id: "handlevers", label: "Hand levers", match: "hand levers", def: "A pair of small levers used together to lift the hands straight off without bending them." },
  { id: "ligne", label: "Ligne", match: "lignes?", def: "An old French unit for movement diameter. 1 ligne ≈ 2.256 mm, so 16½ lignes ≈ 36.6 mm." },
  { id: "donor", label: "Donor movement", match: "donors?( movements?)?", core: true, def: "A second movement of the same type, bought to supply parts. It's often cheaper than ordering parts one by one." },
  { id: "crystal", label: "Crystal", match: "crystals?", def: "The clear window over the dial. It's made of acrylic, mineral glass or sapphire." },
  { id: "bezel", label: "Bezel", match: "bezels?", def: "The ring around the crystal. It can be fixed, snapped on, or made to turn." },
  { id: "lugs", label: "Lugs and lug width", match: "lug width|lugs", def: "Lugs are the four arms on the case that hold the band. Lug width is the gap between a pair of them, in millimeters. The band has to match it." },
  { id: "springbar", label: "Spring bar", match: "spring bars?", def: "A thin sprung pin that holds the band between the lugs. Squeeze its end to release it." },
  { id: "gasket", label: "Gasket", match: "gaskets?", def: "A rubber or plastic ring that seals a joint against dust and water. It hardens with age." },
  { id: "smallseconds", label: "Small seconds", match: "small seconds", def: "A seconds hand on its own little dial, instead of in the center." }
];

/* ---------- Tools & supplies (prices checked December 2026, before shipping and tax) ---------- */
const KIT = [
  { title: "Oiling kit", shop: "eBay", items: [
    { id: "oilkit", name: "The Watch Revival oiling kit, with barrel greases and pallet fork grease", price: 60, why: "Small vials of 9010, HP1300, 9504, 8200, 8217 and 9415, plus a Bergeon oiler, stand, Rodico and pegwood. You only use tiny drops, so small vials go a long way.", url: "https://www.ebay.com/itm/204899092680" }
  ], notes: [
    ["9010", "Thin oil for the balance jewels, escape wheel and fourth wheel."],
    ["HP1300", "Thick oil for the barrel arbor and center wheel."],
    ["9504", "Grease for the winding and setting parts."],
    ["9415", "Grease for the pallet stones."],
    ["8200", "Mainspring grease, for when you open the barrel."],
    ["8217", "Braking grease for the barrel wall of automatics such as the NH35. Don't use it on the hand-wound ST36."]
  ], tip: "With one oiler, clean the tip in Rodico each time you switch oils. The oils are repackaged from larger bottles, so label each vial and note the date." },
  { title: "Buy locally", items: [
    { id: "soap", name: "Plain dish soap", why: "A few drops in distilled water make a cheap ultrasonic cleaner. Choose one without added moisturizer, and rinse it off completely." },
    { id: "gloves", name: "Powder-free nitrile gloves", why: "Keep skin oil off clean parts. Drugstore finger cots also work." },
    { id: "ipa", name: "99% isopropyl alcohol", why: "Final rinse for metal parts. Weaker alcohol contains water, which can cause rust." },
    { id: "water", name: "Distilled water", why: "Mixes the cleaner and rinses it off without leaving minerals." },
    { id: "naphtha", name: "Naphtha, such as Ronsonol lighter fluid", why: "Hand cleaning for the balance and pallet fork." },
    { id: "jars", name: "Small glass jars with lids", why: "One each for naphtha, water and alcohol." },
    { id: "strainer", name: "Fine mesh tea strainer", why: "Stops small parts from getting lost in the ultrasonic." },
    { id: "blower", name: "Rubber bulb blower", why: "Dries parts and clears dust. Don't use canned air: it blows parts away." }
  ] }
];

const MAGNIFIERS = [
  { name: "OptiVISOR with #10 lens plate", power: "3.5× at 4 in", price: "$64.95", pick: "Start here", why: "A headband magnifier, and the closest two-eye match to a normal watchmaking loupe. Fits over glasses and leaves both hands free." },
  { name: "OptiVISOR with #5 lens plate", power: "2.5× at 8 in", price: "$59.00", why: "Lower power, but more room for tools and a more relaxed posture. Lens plates swap, so you can add one later." },
  { name: "Stereo microscope, such as the AmScope SE400-Z", power: "10× and 20× at 9 in", price: "$291.99", pick: "Best for oiling", why: "True depth at high power, with plenty of room for your hands. Use the 10× eyepieces for oiling, pivots and hairsprings." }
];

const BUY_LATER = [
  ["Full bottles of Moebius oil", "about $40 each", "When a small vial runs out or passes its date. Start with whichever one you use most."],
  ["Timegrapher (Weishi 1000)", "about $110–180", "Worth it once you regulate often. Start with a phone app, and treat its amplitude reading as approximate."]
];
