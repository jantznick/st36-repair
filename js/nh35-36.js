/* NH35 / NH36 guide content.
 * Order of work, screw counts, oiling points and specs follow the maker's technical guide for the NH3 series.
 * The NH36 is an NH35 with a day disk on top, so both are built from this one function.
 */
function buildNH3(is36) {
  const name = is36 ? "NH36" : "NH35";
  const cal = is36 ? "day and date" : "date";

  const PARTS = {
    mainplate:     { name: "Main plate", group: "Frame", desc: "The base of the movement. The calendar sits on the dial side. The gear train, winding parts and automatic winding sit on the bridge side." },
    bigbridge:     { name: "Barrel and train wheel bridge", group: "Frame", desc: "The large bridge that holds the upper pivots of the barrel, third, fourth and escape wheels. It also carries the crown wheels, the first reduction wheel and the pawl lever.", note: "Three long screws hold it. The balance cock uses the same long screw." },
    centerbridge:  { name: "Center wheel bridge", group: "Frame", desc: "A small bridge under the big one. It holds the center wheel in place and is fixed with one screw." },
    balancecock:   { name: "Balance cock", group: "Frame", desc: "The bridge that holds the balance's upper pivot. It carries the regulator and the stud support, and is held by one long screw." },
    palletbridge:  { name: "Pallet bridge", group: "Frame", desc: "The small bridge that holds the pallet fork's upper pivot. Two screws." },
    autobridge:    { name: "Automatic train bridge", group: "Frame", desc: "The curved bridge that holds the second reduction wheel. Two screws." },
    lowerplate:    { name: "Lower plate for the big bridge", group: "Frame", desc: "A small cover under the barrel and train wheel bridge. It keeps the crown wheels in place. One screw." },
    spacer:        { name: "Dial holding spacer", group: "Frame", desc: "The plastic ring around the movement. It centers the movement in the case, and the dial feet push into it.", note: "It is plastic. Keep it out of alcohol, naphtha and the ultrasonic." },
    jewels:        { name: "Jewels", group: "Frame", desc: "Synthetic ruby bearings for the pivots (24 in this movement). They cut friction and wear." },

    rotor:         { name: "Rotor (oscillating weight)", group: "Automatic winding", desc: "The half-moon weight on the back. It swings on a ball bearing as you move your wrist, and drives the first reduction wheel.", lube: "Ball bearing: a tiny drop of 9010.", note: "Its position matters when you refit it. See the refit step." },
    firstreduction:{ name: "First reduction wheel", group: "Automatic winding", desc: "Driven by the rotor. An off-center post underneath it pushes and pulls the pawl lever as it turns.", lube: "Off-center post and axle: a generous amount of grease (9504)." },
    pawllever:     { name: "Pawl lever (“magic lever”)", group: "Automatic winding", desc: "A thin V-shaped lever with two hooked arms that grip the second reduction wheel. One arm pulls while the other slides, so the wheel turns the same way whichever way the rotor swings.", note: "The arms are thin and springy. Don't spread or bend them." },
    reductionholder:{ name: "Reduction wheel holder", group: "Automatic winding", desc: "A tiny slotted clip under the big bridge. It slides onto the first reduction wheel's axle to hold it in.", note: "Very easy to lose. Slide it, don't pry it." },
    secondreduction:{ name: "Second reduction wheel", group: "Automatic winding", desc: "A fine-toothed wheel turned one way by the pawl lever. Its pinion turns the ratchet wheel, which winds the mainspring.", lube: "All around the fine teeth, plus the pinion and pivots: grease (9504)." },

    barrel:        { name: "Barrel & mainspring", group: "Power", desc: "The drum that holds the mainspring. A full wind runs the watch for more than 41 hours. The mainspring slips against the barrel wall when full, so an automatic can't be overwound.", lube: "Barrel arbor: HP1300. Barrel wall, only if you open it: braking grease (8217).", note: "The maker lists the barrel complete with its mainspring as one part. Swapping the whole barrel is easier than opening it." },
    ratchet:       { name: "Ratchet wheel", group: "Power", desc: "The large wheel on top of the barrel arbor. Both the crown and the rotor wind the mainspring through it.", note: "Its screw has a normal thread. Turning it clockwise winds the spring, and 8 turns is a full wind." },
    click:         { name: "Click", group: "Power", desc: "A long, thin spring strip. Its tip drops into the ratchet wheel's teeth so the mainspring can't unwind backwards.", note: "It is a flat strip that lies on the main plate under the big bridge. It can shift when the bridge comes off." },
    crownwheel:    { name: "Crown wheel & sliding wheel", group: "Power", desc: "Two small wheels in the big bridge that carry winding from the crown to the ratchet wheel. The sliding wheel moves out of the way when the rotor is winding, so the crown doesn't spin.", lube: "Teeth and posts: grease (9504)." },
    slidingspring: { name: "Sliding wheel spring", group: "Power", desc: "A small flat spring hooked into the big bridge. It pushes the sliding wheel into mesh.", note: "Two small hooks hold it. Release them from below, and cover it with rodico while you do." },

    centerwheel:   { name: "Center wheel (2nd wheel)", group: "Gear train", desc: "Driven by the barrel. It turns once per hour and carries the cannon pinion. It is hollow, so the seconds shaft can pass through the middle.", lube: "Both ends and the shaft: HP1300." },
    thirdwheel:    { name: "Third wheel", group: "Gear train", desc: "An intermediate wheel that gears up speed between the center wheel and the fourth wheel." },
    fourthwheel:   { name: "Fourth wheel (seconds wheel)", group: "Gear train", desc: "Turns once per minute. Its long shaft runs through the hollow center wheel to the dial side, where it carries the central seconds hand.", lube: "Upper pivot, and the grooves low on the long shaft: a tiny drop of 9010.", note: "The long shaft bends easily. Lift the wheel straight up." },
    escapewheel:   { name: "Escape wheel", group: "Escapement", desc: "The last wheel of the train. The pallet fork locks and releases it one tooth at a time, and each tooth gives a push back to the balance." },
    palletfork:    { name: "Pallet fork (lever)", group: "Escapement", desc: "The T-shaped lever with two red jewel stones. It rocks from side to side, locking and releasing the escape wheel.", lube: "Working faces of the two stones: a tiny amount of 9415 (the maker's chart uses 9010)." },
    bankingpins:   { name: "Banking stops", group: "Escapement", desc: "The two stops that limit how far the pallet fork can swing." },
    impulsejewel:  { name: "Impulse jewel (roller jewel)", group: "Escapement", desc: "A small jewel pin on the balance. It flicks the pallet fork on each swing and receives the push back." },

    balance:       { name: "Balance wheel", group: "Regulating organ", desc: "The swinging wheel that keeps time. In this movement it makes 21,600 swings per hour (3 Hz, 6 beats per second)." },
    hairspring:    { name: "Hairspring (balance spring)", group: "Regulating organ", desc: "The very fine spiral spring that brings the balance back on every swing. It is the most delicate part of the watch: never touch it with tweezers." },
    regulator:     { name: "Regulator", group: "Regulating organ", desc: "The arm on the balance cock that sets the rate. Move it toward + to make the watch run faster, or toward − to slow it down.", note: "The small block on its end is the regulator pin. It sets the gap around the hairspring, so leave it alone." },
    studsupport:   { name: "Stud support", group: "Regulating organ", desc: "The second arm on the balance cock. It holds the outer end of the hairspring. Moving it corrects beat error.", note: "It sits right beside the regulator arm. Check which one you're touching before you push." },
    shock:         { name: "Shock protection (Diashock)", group: "Regulating organ", desc: "Spring-mounted cap and hole jewels for the balance pivots. They let the fine pivots move under a knock instead of snapping.", lube: "Cap jewels: one small drop of 9010." },

    cannonpinion:  { name: "Cannon pinion", group: "Motion works", desc: "A hollow pinion pressed onto the center wheel's shaft. It carries the minute hand. It is held by friction, so it can slip when you set the time.", lube: "The two raised bands on the outside: a little grease (9504)." },
    minutewheel:   { name: "Minute wheel", group: "Motion works", desc: "Driven by the cannon pinion. Its small pinion drives the hour wheel.", lube: "Its post on the main plate: grease (9504)." },
    hourwheel:     { name: "Hour wheel", group: "Motion works", desc: "Sits over the cannon pinion, turns once every 12 hours and carries the hour hand. It also drives the calendar." },

    dateplate:     { name: "Date plate (maintaining plate)", group: "Calendar", desc: "The thin plate that holds the date ring down. Four short screws." },
    datering:      { name: "Date ring", group: "Calendar", desc: "The printed ring with the numbers 1 to 31. Teeth on its inner edge let it step once a day.", note: "The printing marks easily. Hold it by the edge, and keep it out of all cleaning fluids." },
    datejumper:    { name: "Date jumper", group: "Calendar", desc: "A flat spring that rests between the date ring's teeth, so each date stops exactly in the window.", lube: "Tip only: a tiny drop of 9010." },
    datedriver:    { name: "Date driving wheel", group: "Calendar", desc: `Turns once a day. Its finger pushes the ${is36 ? "date ring and day disk" : "date ring"} forward around midnight.` },
    intdate:       { name: "Intermediate date wheel", group: "Calendar", desc: "Carries motion from the hour wheel to the date driving wheel." },
    transguard:    { name: "Guard for the quick-set wheels", group: "Calendar", desc: "A small plate that holds the quick-set wheels down. Two screws, which are different from the date plate screws." },
    transwheels:   { name: "Quick-set wheels B, C and E", group: "Calendar", desc: `Three small wheels that carry motion from the crown to the ${cal} when the crown is at the first click.`, note: "They look alike. Lay them out in order as they come off." },
    corrector:     { name: "Corrector wheel", group: "Calendar", desc: "The star-shaped wheel at the end of the quick-set chain. It steps the date when you turn the crown." },
    transa:        { name: "Quick-set wheel A", group: "Calendar", desc: "The first wheel of the quick-set chain. It sits next to the clutch wheel on the bridge side of the movement." },

    stem:          { name: "Stem & crown", group: "Keyless works", desc: `The input shaft. Pushed in, it winds. At the first click it sets the ${cal}. At the second click it sets the time and stops the seconds hand.`, lube: "The parts that slide or turn: a little grease (9504)." },
    windingpinion: { name: "Winding pinion", group: "Keyless works", desc: "Turns with the stem in the winding position and drives the crown wheel.", lube: "Teeth that meet the clutch and crown wheel: a little grease (9504)." },
    clutch:        { name: "Clutch wheel", group: "Keyless works", desc: "Slides along the square part of the stem to link the crown to winding, the quick-set wheels or time setting.", lube: "Its groove: a tiny drop of 9010.", note: "It goes in one way round only. Photograph it before you take it out." },
    settinglever:  { name: "Setting lever", group: "Keyless works", desc: "Drops into the stem's groove and moves the yoke when you pull the crown. Pressing the small dimple on it releases the stem.", lube: "Its post and contact points: a little grease (9504)." },
    yoke:          { name: "Yoke", group: "Keyless works", desc: "Pushes the clutch wheel along the stem between its positions." },
    yokespring:    { name: "Yoke spring", group: "Keyless works", desc: "The plate that holds the keyless parts down and gives the crown positions their click. Two screws.", note: "It is under tension. Hold it down while you loosen the screws." },
    stoplever:     { name: "Balance stop lever (hacking lever)", group: "Keyless works", desc: "A long lever around the edge of the main plate. At the second crown click it touches the balance rim and stops it, so you can set the time to the second.", lube: "Where it rubs on the main plate and on the setting lever: a little grease (9504)." }
  };
  if (is36) Object.assign(PARTS, {
    daysnap:     { name: "Snap for the day disk", group: "Calendar", desc: "The small open ring clip that holds the day disk on.", note: "It flies when it lets go. Cover it with your finger or rodico." },
    daydisk:     { name: "Day disk", group: "Calendar", desc: "The printed disk with the days of the week. A star wheel under it steps it once a day.", note: "Hold it by the edge, and keep it out of all cleaning fluids." },
    daywheel:    { name: "Day corrector wheel", group: "Calendar", desc: "The small star-shaped wheel that steps the day when you turn the crown clockwise at the first click." }
  });

  const escapementLearn = STEPS.find((s) => s.id === "d3").learn.replaceAll("banking pin", "banking stop");
  const powerPath = "<p><b>Power flow:</b> barrel → center wheel (1 turn per hour) → third wheel → fourth wheel (1 turn per minute) → escape wheel → pallet fork → balance.</p>";
  const DAY = { src: "imgs/nh36-calendar.svg", caption: "Order of the dial-side parts (NH36)", diagram: true };
  const CAL = is36 ? DAY : { src: "imgs/nh35-calendar.svg", caption: "Order of the dial-side parts (NH35)", diagram: true };
  const AUTO = { src: "imgs/nh-autowind.svg", caption: "How the rotor winds the mainspring", diagram: true };
  const REG = { src: "imgs/nh-regulator.svg", caption: "The two arms on the balance cock", diagram: true };

  const steps = [
    {
      id: "p1", phase: "prep",
      title: "Set up your bench",
      summary: "This movement has far more small parts than an ST36. Good sorting matters most here.",
      tools: ["Screwdrivers 0.8–1.6 mm", "Anti-magnetic tweezers", "Movement holder (27–30 mm)", "Two-eye magnifier or loupe (3×–5×)", "Rodico", "Air blower", "Powder-free nitrile gloves", "Covered parts tray", "Pegwood"],
      actions: [
        "Clear the bench and lay down a light-coloured mat.",
        "Set aside two groups in the parts tray: one for the dial side and one for the bridge side.",
        "Plan where each set of screws will go. Five kinds of screw are used, and the Specifications page lists where each one belongs.",
        "Take a clear photo of each side before you start. Add them below with “Add your photo”."
      ],
      cautions: ["If this is your first movement, service the ST36 first. The calendar, the pawl lever and the smaller parts make this one harder."],
      learn: `<p>The ${name} is 27.4 mm across, against 36.6 mm for the ST36. It also adds automatic winding, a ${cal} display, and a stop-seconds lever.</p>`
    },
    {
      id: "p2", phase: "prep",
      title: "Take out the stem, hands & dial",
      summary: "Skip the parts of this step that don't apply if you have a bare movement.",
      tools: ["Case back opener", "Fine pointed tool", "Hand levers", "Dial protector"],
      actions: [
        "Open the case back and push the crown fully in.",
        "Find the small dimple on the setting lever, beside the stem. Press it gently and pull the stem straight out.",
        "Lift the movement out of the case, then slide the stem back in until it clicks. You'll need it for testing.",
        "Turn the hands to 12 o'clock. Protect the dial and lift off the seconds, minute and hour hands with hand levers.",
        "Ease the dial straight up. Its feet are pushed into the plastic spacer."
      ],
      cautions: [
        "Only release the stem with the crown pushed in. At the other positions, the keyless parts can slip out of place.",
        "Press the dimple lightly. It is a thin lever, not a button."
      ],
      parts: []
    },
    {
      id: "p3", phase: "prep",
      title: "Let the mainspring run down",
      summary: "This movement has no easy let-down from the outside, so let it run until it stops.",
      actions: [
        "Leave the watch still until it stops. From a full wind that takes more than 41 hours.",
        "Don't wind it or swing the rotor again. Either one puts power back in.",
        "Remember that a little tension stays in the spring. You'll release it once the ratchet wheel is in view."
      ],
      cautions: ["Don't touch the balance, pallet fork or big bridge until the last of the power is out."],
      learn: "<p>A stopped watch isn't fully unwound. It stops when the mainspring is too weak to keep the balance swinging, and some tension is still left at that point.</p>"
    }
  ];

  if (is36) steps.push({
    id: "dday", phase: "dis",
    title: "Remove the day disk",
    summary: "Dial side up. This is the only section the NH35 doesn't have.",
    images: [DAY],
    tools: ["Fine tweezers", "Rodico", "Pegwood"],
    actions: [
      "Put the movement dial side up in the holder.",
      "Cover the small ring clip in the center with rodico, then ease it off its groove.",
      "Lift the day disk straight up by its edge.",
      "Lift out the small day corrector wheel under it."
    ],
    cautions: ["The clip can fly across the room. Keep it covered until it's in the tray."],
    parts: ["daysnap", "daydisk", "daywheel"]
  });

  steps.push(
    {
      id: "d1", phase: "dis",
      title: "Remove the date plate, ring & jumper",
      summary: is36 ? "Take off the plate under the day disk to free the date ring." : "Dial side up. Take off the thin plate to free the date ring.",
      images: [CAL],
      tools: ["Screwdriver", "Tweezers", "Rodico"],
      actions: [
        "Check that all four date plate screws are the same, then remove them.",
        "Lift off the date plate. It has springy arms, so lift it evenly.",
        "Lift the date ring out by its edge.",
        "Lift off the date jumper and note how its tip pointed at the ring's teeth."
      ],
      cautions: ["Don't touch the printed face of the date ring. Fingerprints and scratches will show in the window."],
      parts: ["dateplate", "datering", "datejumper"]
    },
    {
      id: "d2", phase: "dis",
      title: "Remove the quick-set wheels",
      summary: `These small wheels let the crown change the ${cal}. Keep them in order.`,
      images: [CAL],
      tools: ["Fine screwdriver", "Fine tweezers", "Rodico"],
      actions: [
        "Photograph the wheels before you touch them.",
        "Lift off wheel E, which sits on top of the guard.",
        "Remove the two guard screws and lift off the guard. Keep these screws apart from the date plate screws.",
        "Lift out wheel C, then wheel B.",
        "Lift out the star-shaped corrector wheel."
      ],
      cautions: ["The wheels look alike and are very small. Lay them out in the order they came off."],
      learn: "<p>At the first crown click, the clutch turns wheel A on the other side of the plate. Motion then passes through <b>B, C and E</b> to the corrector wheel, which steps the date.</p>",
      parts: ["transguard", "transwheels", "corrector"]
    },
    {
      id: "d3", phase: "dis",
      title: "Remove the motion works & date drive",
      summary: "Clear the remaining gears from the dial side.",
      images: [CAL],
      tools: ["Tweezers", "Cannon pinion remover"],
      actions: [
        "Lift off the hour wheel.",
        "Lift off the minute wheel.",
        "Lift out the intermediate date wheel and the date driving wheel. Note which way up each one sits.",
        "Pull the cannon pinion straight up with a cannon pinion remover.",
        "Ease the plastic spacer off the movement."
      ],
      cautions: ["Pull the cannon pinion straight up. The seconds shaft runs through the middle and bends easily."],
      parts: ["hourwheel", "minutewheel", "intdate", "datedriver", "cannonpinion", "spacer"]
    },
    {
      id: "d4", phase: "dis",
      title: "Remove the rotor",
      summary: "Turn the movement over. One screw in the middle holds the rotor.",
      images: [{ src: "imgs/nh-back.svg", caption: "Bridge side with the rotor fitted (simplified)", diagram: true }],
      tools: ["Wide screwdriver", "Tweezers"],
      actions: [
        "Turn the movement bridge side up in the holder.",
        "Hold the rotor still with a finger and undo its center screw.",
        "Lift the rotor straight off."
      ],
      cautions: ["Use a driver that fills the slot. A slip here lands on the balance."],
      learn: "<p>The rotor swings as you move your wrist. Through two wheels and the pawl lever, it winds the mainspring in both directions.</p>",
      parts: ["rotor"]
    },
    {
      id: "d5", phase: "dis",
      title: "Remove the automatic bridge",
      summary: "Take off the curved bridge and the fine-toothed wheel under it.",
      images: [AUTO],
      tools: ["Screwdriver", "Fine tweezers", "Pegwood"],
      actions: [
        "Photograph how the two pawl lever arms grip the second reduction wheel.",
        "Remove the two automatic bridge screws and lift off the bridge.",
        "Lift out the second reduction wheel from between the pawl lever's arms."
      ],
      cautions: ["Don't bend the pawl lever's arms. They have to press lightly on the wheel for automatic winding to work."],
      learn: "<p>The <b>pawl lever</b> is often called the “magic lever”. The first reduction wheel pushes and pulls it. One hooked arm pulls the second wheel around while the other slides over the teeth, then they swap. The wheel only ever turns one way.</p>",
      parts: ["autobridge", "secondreduction"]
    },
    {
      id: "d6", phase: "dis",
      title: "Release the last power & remove the ratchet wheel",
      summary: "Let out the tension left in the mainspring before you go near the escapement.",
      tools: ["Screwdriver that fits the ratchet screw", "Pegwood"],
      actions: [
        "Find where the tip of the click meets the ratchet wheel's teeth.",
        "Put a well-fitting driver in the ratchet wheel screw and turn it very slightly clockwise. This takes the load off the click.",
        "Ease the click away from the teeth with pegwood.",
        "Let the driver turn back slowly in your fingers until there's no more pull, then release the click.",
        "Undo the ratchet wheel screw (normal thread) and lift off the wheel."
      ],
      cautions: [
        "Keep a firm hold on the driver the whole time. If it slips, the spring lets go at once.",
        "Don't loosen the ratchet screw while there is still tension."
      ],
      parts: ["ratchet"]
    },
    {
      id: "d7", phase: "dis",
      title: "Remove the balance",
      summary: "Undo one screw and lift off the balance cock with the balance hanging from it.",
      images: [REG],
      tools: ["Screwdriver", "Tweezers"],
      actions: [
        "Undo the balance cock screw. It is one of the four long screws.",
        "Lift the cock straight up with the balance hanging from it. Don't let the balance catch on the pallet fork.",
        "Turn it over and rest it in a covered compartment, with the balance on top."
      ],
      cautions: [
        "Never grip the hairspring. Hold only the cock.",
        "Don't push on the regulator or stud support as you lift. Moving them changes the rate and beat error."
      ],
      parts: ["balancecock", "balance", "hairspring", "regulator", "studsupport"]
    },
    {
      id: "d8", phase: "dis",
      title: "Remove the pallet bridge & fork",
      summary: "Two short screws, then the bridge, then the fork.",
      images: [{ src: "imgs/escapeanimation1.gif", caption: "How the Swiss lever escapement works", diagram: true }],
      tools: ["Screwdriver", "Fine tweezers"],
      actions: [
        "Nudge the pallet fork gently. If it snaps across by itself, there's still power in the spring, so go back and release it.",
        "Remove the two pallet bridge screws and lift off the bridge.",
        "Lift the pallet fork out by its body, without gripping the stones."
      ],
      cautions: ["The pallet stones are set in shellac. Keep the fork out of alcohol."],
      learn: escapementLearn,
      parts: ["palletbridge", "palletfork"]
    },
    {
      id: "d9", phase: "dis",
      title: "Lift the big bridge",
      summary: "The barrel and train wheel bridge comes off with several winding parts still attached.",
      tools: ["Screwdriver", "Tweezers", "Pegwood"],
      actions: [
        "Remove the three long bridge screws.",
        "Lift the bridge slowly and evenly. The first reduction wheel and pawl lever come up with it.",
        "Check under the bridge as it rises, in case a wheel sticks to it.",
        "Photograph the wheels and the long click strip before you move anything."
      ],
      cautions: ["Lift level. Tilting the bridge can snap pivots that are still in their jewels."],
      parts: ["bigbridge"]
    },
    {
      id: "d10", phase: "dis",
      title: "Strip the big bridge",
      summary: "On the bench, take off the winding parts that came up with the bridge.",
      images: [AUTO],
      tools: ["Fine tweezers", "Screwdriver", "Rodico"],
      actions: [
        "Turn the bridge over. Slide the tiny reduction wheel holder sideways until it comes off the axle.",
        "Lift the first reduction wheel and pawl lever out from the top side.",
        "Cover the sliding wheel spring with rodico, unhook it from below and lift it off.",
        "Remove the one screw from the lower plate and lift the plate off.",
        "Photograph the crown wheel and sliding wheel, then lift them out if they're loose."
      ],
      cautions: ["The holder and the spring are the two parts most often lost on this movement. Work inside a clear plastic bag if you're unsure."],
      parts: ["reductionholder", "firstreduction", "pawllever", "slidingspring", "lowerplate", "crownwheel"]
    },
    {
      id: "d11", phase: "dis",
      title: "Remove the fourth wheel, third wheel, click & barrel",
      summary: "Start with the fourth wheel, because its long shaft runs through the center.",
      tools: ["Tweezers"],
      actions: [
        "Lift the fourth wheel straight up until its long shaft clears the center wheel.",
        "Lift out the third wheel.",
        "Note how the long click strip lies, then lift it out.",
        "Lift out the barrel by its edge."
      ],
      cautions: ["Don't tilt the fourth wheel. A bent shaft makes the seconds hand wobble or stop the watch."],
      learn: powerPath,
      parts: ["fourthwheel", "thirdwheel", "click", "barrel"]
    },
    {
      id: "d12", phase: "dis",
      title: "Remove the center bridge, escape & center wheels",
      summary: "One screw holds the small bridge over the last two wheels.",
      tools: ["Screwdriver", "Tweezers"],
      actions: [
        "Remove the center wheel bridge screw and lift off the bridge.",
        "Lift out the escape wheel by its rim.",
        "Lift out the center wheel."
      ],
      parts: ["centerbridge", "escapewheel", "centerwheel"]
    },
    {
      id: "d13", phase: "dis",
      title: "Remove the keyless works & stop lever",
      summary: "On this movement the winding and setting parts are on the bridge side, not under the dial.",
      tools: ["Screwdriver", "Tweezers", "Rodico"],
      actions: [
        "Photograph the whole area. Several levers overlap here.",
        "Hold the yoke spring down with a finger and remove its two screws. Let the tension off slowly.",
        "Lift off the yoke, then the setting lever.",
        "Lift out the long balance stop lever.",
        "Slide out the stem. Then lift out the clutch wheel, winding pinion and quick-set wheel A, noting which way each one faces."
      ],
      cautions: ["The yoke spring is under tension. Keep it covered as the second screw comes out."],
      learn: `<p>The crown does three jobs here. Pushed in, it winds. At the <b>first click</b> it sets the ${cal}. At the <b>second click</b> it sets the time, and the stop lever holds the balance still.</p>`,
      parts: ["yokespring", "yoke", "settinglever", "stoplever", "stem", "clutch", "windingpinion", "transa"]
    },
    {
      id: "d14", phase: "dis", optional: true,
      title: "Shock jewels, cap jewels & barrel (advanced)",
      summary: "Needed for a complete service, but fine to leave for your second or third try.",
      tools: ["Fine tweezers", "Rodico", "Mainspring winder (if opening the barrel)"],
      actions: [
        "Balance shock settings: there is one in the balance cock and one on the dial side of the main plate. Release each spring, then lift out the cap jewel and hole jewel together.",
        "Train cap jewels: two more small springs on the big bridge hold flat cap jewels. Release them the same way.",
        "Keep each spring with its own jewels.",
        "Barrel: replace it complete, or open it only if you have a mainspring winder and braking grease."
      ],
      cautions: [
        "Shock springs are tiny and jump easily. Work under rodico or inside a clear bag.",
        "A mainspring released by hand can cut skin. Wear eye protection."
      ]
    },

    {
      id: "c1", phase: "clean",
      title: "Clean the parts",
      summary: "The same process as the ST36, with a few parts that must stay dry.",
      tools: ["Ultrasonic cleaner", "Plain dish soap", "Distilled water", "99% isopropyl alcohol", "Naphtha", "Lidded glass jars", "Fine mesh strainer", "Pegwood", "Air blower"],
      cautions: [
        `Keep the ${is36 ? "day disk, date ring" : "date ring"} and plastic spacer out of every cleaning fluid. Dust them with the blower only.`,
        "Naphtha and alcohol are flammable. Never put either one in the ultrasonic. Use small lidded jars with good ventilation, away from flames and sparks.",
        "Keep the balance and pallet fork out of the ultrasonic and out of alcohol. Alcohol attacks the shellac that holds their jewels.",
        "Don't soak the rotor or a closed barrel. Fluid gets trapped in the ball bearing and around the mainspring."
      ],
      actions: [
        "Push sharpened pegwood through the jewel holes until it comes out clean.",
        "Run the metal plates, bridges, wheels, levers and screws in the ultrasonic, in distilled water with a few drops of dish soap. Keep small parts in a fine mesh strainer.",
        "Rinse well in fresh distilled water until no soap is left, then rinse in 99% isopropyl alcohol.",
        "Dry everything at once with the blower. Water rusts steel quickly.",
        "Swish the pallet fork gently by hand in naphtha, then let it air dry.",
        "Do the same with the balance, still attached to its cock.",
        "Wipe the rotor and the outside of the barrel with a clean, barely damp swab of naphtha."
      ]
    },
    {
      id: "c2", phase: "clean",
      title: "Inspect for wear & damage",
      summary: "Check every part under magnification before you rebuild.",
      tools: ["Loupe or stereo microscope, 5×–10×"],
      actions: [
        "Pivots: straight, polished and free of rust.",
        "Fourth wheel: roll it gently and check that the long shaft is straight.",
        "Pawl lever: both hooked tips are sharp, and the arms aren't bent.",
        "Second reduction wheel: the fine teeth aren't worn or rounded.",
        "Hairspring: flat, evenly spaced, with no coils touching.",
        "Rotor: the bearing turns freely, without grinding or much wobble.",
        "Jewels and screws: no cracks and no chewed slots."
      ]
    },

    {
      id: "r1", phase: "re",
      title: "Refit the keyless works & stop lever",
      summary: "Bridge side up. This is the base layer, so check it works before you cover it.",
      lube: "Grease (9504) lightly on the stem, winding pinion teeth, setting lever contacts, and where the stop lever rubs on the plate. A tiny drop of 9010 in the clutch wheel's groove.",
      actions: [
        "Place quick-set wheel A, the winding pinion and the clutch wheel, using your photo for direction.",
        "Slide in the stem.",
        "Fit the balance stop lever along the edge of the plate.",
        "Fit the setting lever into the stem's groove, then the yoke into the clutch wheel's groove.",
        "Fit the yoke spring. Hold it down while you fit its two screws.",
        "Test it: the crown should have three clear positions, and the stop lever should move at the second click."
      ],
      parts: ["transa", "windingpinion", "clutch", "stem", "stoplever", "settinglever", "yoke", "yokespring"]
    },
    {
      id: "r2", phase: "re",
      title: "Refit the center & escape wheels",
      summary: "Fit the two wheels that sit under the small bridge.",
      lube: "HP1300 on the center wheel's bearing surfaces. 9010 in the lower jewels for the escape, third and fourth wheels.",
      actions: [
        "Fit the center wheel.",
        "Fit the escape wheel.",
        "Fit the center wheel bridge and its screw. The center wheel should turn freely."
      ],
      parts: ["centerwheel", "escapewheel", "centerbridge"]
    },
    {
      id: "r3", phase: "re",
      title: "Refit the barrel, click, third & fourth wheels",
      summary: "The fourth wheel goes in last, with its shaft through the center wheel.",
      lube: "HP1300 on both ends of the barrel arbor. A tiny drop of 9010 on the grooves low on the fourth wheel's long shaft.",
      actions: [
        "Fit the barrel.",
        "Lay the click strip in place, matching your photo.",
        "Fit the third wheel.",
        "Lower the fourth wheel straight down through the center wheel.",
        "Check that every wheel stands upright."
      ],
      parts: ["barrel", "click", "thirdwheel", "fourthwheel"]
    },
    {
      id: "r4", phase: "re",
      title: "Rebuild the big bridge",
      summary: "Refit the winding parts to the bridge on the bench, before it goes on the movement.",
      images: [AUTO],
      lube: "Grease (9504) on the crown wheel and sliding wheel posts and teeth. A generous amount of 9504 on the first reduction wheel's axle and off-center post. A small drop of 9010 on the two train cap jewels, if you took them out.",
      actions: [
        "Fit the crown wheel and sliding wheel, then the lower plate and its screw.",
        "Hook the sliding wheel spring into the bridge. Press both hooks down until they catch.",
        "Fit the pawl lever onto the post under the first reduction wheel, then lower both into the bridge from the top.",
        "Turn the bridge over and slide the holder onto the axle until it seats.",
        "Turn the first reduction wheel. The pawl lever's arms should move in and out."
      ],
      parts: ["crownwheel", "lowerplate", "slidingspring", "pawllever", "firstreduction", "reductionholder"]
    },
    {
      id: "r5", phase: "re",
      title: "Refit the big bridge",
      summary: "Line up every pivot before you tighten a screw.",
      lube: "Once the bridge is on: a small drop of 9010 in each upper train jewel.",
      actions: [
        "Lower the bridge gently onto the pivots. Don't press.",
        "Guide the escape, third and fourth wheel pivots into their jewels with pegwood until the bridge drops flat.",
        "Fit the three long screws a little at a time.",
        "Nudge the barrel or center wheel. The whole train should spin freely and coast to a stop.",
        "Check that the click still lies in its place."
      ],
      cautions: ["If you tighten the screws while a pivot is off its jewel, it will break."],
      parts: ["bigbridge"]
    },
    {
      id: "r6", phase: "re",
      title: "Refit the pallet fork & ratchet wheel",
      summary: "Fit the escapement, then add a little power to test it.",
      lube: "Pallet stones: a tiny amount of 9415 on the working faces. The maker's chart uses 9010 here, plus a small drop at the fork's upper jewel. Many watchmakers leave the fork's pivots dry to avoid drag.",
      actions: [
        "Fit the pallet fork with its stones against the escape wheel.",
        "Fit the pallet bridge. Check that the fork still moves freely, then tighten its two screws.",
        "Fit the ratchet wheel and its screw (normal thread), with the click in its teeth.",
        "Turn the ratchet wheel screw clockwise about half a turn to add a little power.",
        "Flick test: nudge the fork with pegwood. It should snap to the opposite stop and stay there. Test both directions."
      ],
      parts: ["palletfork", "palletbridge", "ratchet"]
    },
    {
      id: "r7", phase: "re",
      title: "Refit the balance",
      summary: "Lower the balance in and watch the movement start.",
      images: [REG],
      lube: "Shock jewels: one small drop of 9010 on each cap jewel before you refit the settings.",
      actions: [
        "Push the crown fully in, so the stop lever is clear of the balance.",
        "Turn the cock over with the balance hanging, and lower it so the impulse jewel enters the fork.",
        "Turn the cock gently until it drops onto its guide pins. The balance should start swinging.",
        "Fit the long screw. Stop if the balance slows or stops as you tighten.",
        "Check that the hairspring is flat and its coils open and close evenly."
      ],
      cautions: ["If it won't start, don't tighten the screw. Lift the cock and try again."],
      parts: ["balancecock", "balance", "hairspring", "regulator", "studsupport"]
    },
    {
      id: "r8", phase: "re",
      title: "Refit the automatic winding",
      summary: "Get the pawl lever around the wheel, then line up the rotor.",
      images: [AUTO],
      lube: "Grease (9504) around all the teeth of the second reduction wheel, and on its pinion and pivots. A tiny drop of 9010 in the rotor's ball bearing.",
      actions: [
        "Set the second reduction wheel between the pawl lever's two arms, so both hooked tips touch its teeth.",
        "Fit the automatic bridge and its two screws.",
        "Turn the first reduction wheel both ways. The second wheel should only ever turn one way.",
        "Turn the first reduction wheel until the hole in it points toward the balance cock's guide pin.",
        "Point the middle of the rotor's weight at the stem, lower it on, and tighten its screw.",
        "Swing the rotor gently. It should wind in both directions, without scraping."
      ],
      learn: "<p>The maker gives this alignment between the rotor and the first reduction wheel for assembly. The photo you took before removing the bridge is the best check for the pawl lever.</p>",
      parts: ["secondreduction", "autobridge", "rotor"]
    },
    {
      id: "r9", phase: "re",
      title: "Refit the motion works & date drive",
      summary: "Turn the movement dial side up and start on the calendar side.",
      images: [CAL],
      lube: "Grease (9504) on the cannon pinion's two raised bands and on the minute wheel's post.",
      actions: [
        "Fit the plastic spacer.",
        "Press the cannon pinion straight down onto the center wheel's shaft, with the shaft supported from below.",
        "Fit the date driving wheel and the intermediate date wheel, the same way up as before.",
        "Fit the minute wheel, then the hour wheel.",
        "Pull the crown to the second click and turn it. The hour wheel should turn smoothly."
      ],
      parts: ["spacer", "cannonpinion", "datedriver", "intdate", "minutewheel", "hourwheel"]
    },
    {
      id: "r10", phase: "re",
      title: "Refit the quick-set wheels",
      summary: "Rebuild the small wheel chain in reverse order.",
      images: [CAL],
      lube: "Grease (9504), very lightly, on the wheel posts.",
      actions: [
        "Fit the corrector wheel, then wheel B, then wheel C.",
        "Fit the guard and its two screws.",
        "Fit wheel E on top.",
        "Pull the crown to the first click and turn it. The small wheels should turn freely."
      ],
      parts: ["corrector", "transwheels", "transguard"]
    },
    {
      id: "r11", phase: "re",
      title: "Refit the date jumper, ring & plate",
      summary: "The jumper goes in before the ring, and its tip must sit between two teeth.",
      images: [CAL],
      lube: "A tiny drop of 9010 on the tip of the date jumper. Nothing on the date ring.",
      actions: [
        "Fit the date jumper.",
        "Lay the date ring in place, easing the jumper back so its tip sits between two teeth.",
        "Fit the date plate and its four screws.",
        "Pull the crown to the first click and turn it counter-clockwise. The date should step cleanly, one day at a time."
      ],
      cautions: ["If the date sticks, take the plate off and check the jumper. Don't force the crown."],
      parts: ["datejumper", "datering", "dateplate"]
    }
  );

  if (is36) steps.push({
    id: "rday", phase: "re",
    title: "Refit the day disk",
    summary: "The last calendar part, held by the small ring clip.",
    images: [DAY],
    actions: [
      "Fit the day corrector wheel.",
      "Lower the day disk into place by its edge.",
      "Press the ring clip into its groove, with your finger or rodico over it.",
      "Test it at the first crown click: counter-clockwise sets the date, clockwise sets the day."
    ],
    cautions: ["Check that the clip is fully in its groove. A loose clip will jam under the dial."],
    parts: ["daywheel", "daydisk", "daysnap"]
  });

  steps.push(
    {
      id: "r12", phase: "re",
      title: "Refit the dial & hands",
      summary: "Find midnight first, so the date changes at the right time.",
      tools: ["Hand setting tool", "Dial protector", "Flat, solid support"],
      actions: [
        "Press the dial's feet into the plastic spacer.",
        `At the second click, turn the crown until the date just changes. That point is midnight.`,
        "Fit the hour hand pointing exactly at 12, then the minute hand at 12.",
        "Support the movement from below and press on the seconds hand.",
        "Turn the hands through a full 24 hours. They must not touch each other or the dial.",
        "Release the stem, put the movement in the case and refit the stem with the crown pushed in."
      ],
      cautions: [`Don't use the quick-set between 9 pm and 4 am. The date drive is engaged then, and you can damage it.`]
    },
    {
      id: "g1", phase: "reg",
      title: "Regulate on a timegrapher",
      summary: "Correct the beat error first, then the rate.",
      images: [REG],
      tools: ["Timegrapher (or a phone timegrapher app)", "Pegwood or a fine plastic tool"],
      actions: [
        "Wind it fully: at least 55 turns of the crown.",
        "Wait 10 minutes, then measure within the hour.",
        "Set the timegrapher to 21,600 vph and a lift angle of 53°.",
        "Measure dial up, 9 o'clock up and 6 o'clock up. Let it settle for at least 20 seconds in each position.",
        "Beat error: move the stud support in tiny amounts. Aim for under 1 ms.",
        "Rate: move the regulator toward + to speed up, or − to slow down, in tiny amounts.",
        "Check the rate again. Moving the stud support changes it."
      ],
      cautions: [
        "The regulator and stud support sit side by side. Check which arm you're pushing.",
        "Don't turn the regulator pin, the small block on the end of the regulator arm."
      ],
      learn: "<p>The factory tolerance is wide: <b>−20 to +40 seconds per day</b>. With care, many can be set to run much closer than that.</p><p>Amplitude of about 250–300° dial up is good after a service. Many of these movements read a little lower, even when new.</p>",
      parts: []
    }
  );

  const lube = [
    ["Balance shock jewels (both sides)", "Light oil", "Moebius 9010"],
    ["Escape, third & fourth wheel jewels", "Light oil", "Moebius 9010"],
    ["Fourth wheel's long shaft (low grooves)", "Light oil, tiny drop", "Moebius 9010"],
    ["Pallet stones", "Escapement grease", "Moebius 9415 (maker: 9010)"],
    ["Pallet fork pivots", "Dry, or a trace at the upper jewel", "Maker: 9010"],
    ["Rotor ball bearing", "Light oil, tiny drop", "Moebius 9010"],
    ["Center wheel", "Medium oil", "HP1300 (maker: S-6)"],
    ["Barrel arbor", "Medium oil", "HP1300 (maker: S-6)"],
    ["First reduction wheel axle & post", "Grease, generous", "Moebius 9504 (maker: S-4)"],
    ["Second reduction wheel teeth & pivots", "Grease", "Moebius 9504 (maker: S-6)"],
    ["Crown wheel & sliding wheel", "Grease", "Moebius 9504 (maker: S-6)"],
    ["Stem, winding pinion, setting lever, stop lever", "Grease", "Moebius 9504 (maker: S-6)"],
    ["Clutch wheel groove", "Light oil", "Moebius 9010"],
    ["Cannon pinion bands, minute wheel post", "Grease", "Moebius 9504 (maker: S-6)"],
    ["Date jumper tip", "Light oil, tiny drop", "Moebius 9010"],
    ["Barrel wall (only if opened)", "Braking grease", "Moebius 8217"],
    ["Mainspring (only if opened)", "Thin grease film", "Moebius 8200"],
    [is36 ? "Date ring & day disk" : "Date ring", "None: leave dry", "—"]
  ];

  const specs = [
    ["Caliber", `${name}A (NH3 series)`],
    ["Made by", "Seiko Instruments (sold as TMI)"],
    ["Seiko sibling", is36 ? "4R36" : "4R35"],
    ["Type", `Automatic with hand winding, center seconds, ${cal}`],
    ["Stop seconds (hacking)", "Yes, at the second crown click"],
    ["Diameter", "27.4 mm (29.36 mm with the spacer)"],
    ["Height", "5.32 mm"],
    ["Jewels", "24"],
    ["Frequency", "21,600 vph (3 Hz), 6 beats/second"],
    ["Lift angle", "53°"],
    ["Power reserve", "More than 41 hours"],
    ["Full wind", "55 or more turns of the crown, or 8 turns of the ratchet screw"],
    ["Factory accuracy", "−20 to +40 seconds per day"],
    ["First crown click", is36 ? "Counter-clockwise sets the date, clockwise sets the day" : "Counter-clockwise sets the date"],
    ["Second crown click", "Sets the time"]
  ];

  const screws = [
    ["Date plate", "4", "Short"],
    ["Automatic bridge", "2", "Short"],
    ["Pallet bridge", "2", "Short"],
    ["Lower plate of the big bridge", "1", "Short"],
    ["Center wheel bridge", "1", "Short"],
    ["Quick-set wheel guard", "2", "Guard screw"],
    ["Yoke spring", "2", "Yoke spring screw"],
    ["Balance cock", "1", "Long"],
    ["Big bridge", "3", "Long"],
    ["Ratchet wheel", "1", "Wide head"]
  ];

  /* Shared terms, with the ones that differ on this movement replaced. */
  const drop = ["eta6498", "lefthand", "ligne", "lyre"];
  const change = {
    caliber: { def: `A specific movement design, identified by a maker's name or number, such as ${name} or ST3620.` },
    dialside: { def: "The face of the movement that sits under the dial. Here it holds the calendar and the motion works." },
    bridgeside: { def: "The back of the movement, where the rotor, bridges, balance and keyless works are. You see it through a display case back." },
    banking: { label: "Banking stops", match: "banking (pins?|stops?)", def: "Two stops that limit how far the pallet fork can swing." },
    balancecock: { def: "The bridge, held by one screw, that holds the balance's upper pivot and carries the regulator and stud support." },
    regulator: { def: "The arm on the balance cock that sets the rate. Move it toward + to speed the watch up, or toward − to slow it down." },
    stud: { label: "Stud support", match: "stud supports?|hairspring stud", part: "studsupport", def: "The arm on the balance cock that holds the outer end of the hairspring. Moving it corrects beat error." },
    shock: { match: "shock (jewels?|settings?|springs?|protection|-protected)|shock-protected|diashock", def: "Spring-mounted jewel settings for the balance pivots. In a knock the jewel moves instead of the delicate pivot snapping. Diashock is Seiko's version." },
    keyless: { def: `The parts that let the crown wind the watch, set the ${cal} and set the time. On this movement they are on the bridge side.` },
    crown: { def: `The knurled knob outside the case. Pushed in it winds, at the first click it sets the ${cal}, and at the second click it sets the time.` },
    click: { def: "A long spring strip whose tip drops into the ratchet wheel's teeth, so the mainspring can't unwind backwards." },
    crownwheel: { def: "The wheel that passes winding motion from the stem toward the ratchet wheel." },
    letdown: { def: "To release the mainspring's stored energy slowly and under control. On this movement you hold the ratchet wheel screw with a driver, ease the click away, and let the driver turn back slowly." },
    dialfeet: { match: "dial[- ]feet|dial-foot|dial's feet", def: "Small pins on the back of the dial. On this movement they push into the plastic dial spacer." },
    power: { def: `How long the watch runs on a full wind. For the ${name} that's more than 41 hours.` },
    vph: { def: "Vibrations (ticks) per hour. 21,600 vph = 6 ticks per second = 3 Hz. A full back-and-forth swing of the balance is two ticks." },
    liftangle: { def: "The angle the balance turns while the impulse jewel is touching the pallet fork. A timegrapher needs this number to calculate amplitude (53° for this movement)." }
  };
  const terms = TERMS.filter((t) => !drop.includes(t.id)).map((t) => Object.assign({}, t, change[t.id])).concat([
    { id: "rotor", label: "Rotor", match: "rotor", part: "rotor", core: true, def: "The half-moon weight on the back of an automatic watch. It swings as you move and winds the mainspring." },
    { id: "automatic", label: "Automatic winding", match: "automatic winding", core: true, def: "A system that winds the mainspring from the movement of your wrist. You can also wind this movement by hand." },
    { id: "pawllever", label: "Pawl lever (magic lever)", match: "pawl lever(?:'s)?|magic lever", part: "pawllever", core: true, def: "A thin V-shaped lever with two hooked arms. It turns the rotor's back-and-forth swing into one-way winding." },
    { id: "reduction", label: "Reduction wheels", match: "(first|second) reduction wheel(?:'s)?", part: "firstreduction", def: "The two wheels between the rotor and the ratchet wheel. They slow the motion down and make it stronger, so the light rotor can wind a stiff spring." },
    { id: "hacking", label: "Stop seconds (hacking)", match: "stop[- ]seconds|hacking|stop lever", part: "stoplever", def: "A feature that stops the seconds hand when you pull the crown out to set the time, so you can set the watch to the exact second." },
    { id: "quickset", label: "Quick-set", match: "quick-set", core: true, def: `A way to change the ${cal} from the crown's first click, without turning the hands through 24 hours. Don't use it between 9 pm and 4 am.` },
    { id: "jumper", label: "Date jumper", match: "date jumper|jumper", part: "datejumper", def: "A flat spring that rests between the date ring's teeth, so each date stops exactly in the window." },
    { id: "braking", label: "Braking grease", match: "braking grease", def: "A sticky grease for the inside wall of an automatic's barrel. It lets the mainspring grip until fully wound, then slip instead of breaking something." },
    { id: "seikogrease", label: "S-4 and S-6", match: "S-[46]", def: "The maker's own greases, named in its oiling chart. The products listed in this guide are common substitutes that hobbyists use." }
  ]);

  return {
    id: is36 ? "nh36" : "nh35",
    name,
    fullName: `Seiko ${name}`,
    tagline: is36 ? "Automatic · day and date" : "Automatic · date",
    PARTS, STEPS: steps, LUBE: lube, SPECS: specs, SCREWS: screws, TERMS: terms,
    hero: {
      eyebrow: "Automatic · 24 jewels · 21,600 vph",
      ledes: [
        `A tough, widely used Japanese automatic with ${is36 ? "a day and date display" : "a date display"}, hand winding and stop seconds. ${is36 ? "It is an NH35 with a day disk added on top." : "It is found in many Seiko-style watches and custom builds."}`,
        "This guide follows the maker's own order of work. It's a clear step up from the ST36, with a calendar, automatic winding and smaller parts."
      ],
      img: "imgs/nh-back.svg", alt: `Simplified drawing of the back of the ${name}, with its rotor`
    },
    family: {
      title: "Good to know",
      figures: [
        ["imgs/nh-autowind.svg", "Automatic winding", "The rotor winds the mainspring whichever way it swings.", false],
        [CAL.src, "The calendar side", "The parts under the dial, in the order they come off.", false],
        ["imgs/nh-regulator.svg", "Regulator and stud support", "Two arms side by side that do different jobs.", false]
      ]
    },
    flowRows: [
      ["1 · Winding by the rotor", ["rotor", "firstreduction", "pawllever", "secondreduction", "ratchet"]],
      ["2 · Winding by the crown", ["stem", "clutch", "windingpinion", "crownwheel", "ratchet"]],
      ["3 · Power & gear train", ["barrel", "centerwheel", "thirdwheel", "fourthwheel", "escapewheel"]],
      ["4 · Escapement & timekeeping", ["escapewheel", "palletfork", "balance", "hairspring"]],
      ["5 · Motion works (drives the hands, from the center wheel)", ["centerwheel", "cannonpinion", "minutewheel", "hourwheel"]],
      ["6 · Calendar (from the hour wheel)", ["hourwheel", "intdate", "datedriver", "datering"].concat(is36 ? ["daydisk"] : [])]
    ],
    speeds: [
      ["Center wheel", "1 turn per hour. It carries the minute hand."],
      ["Fourth wheel", "1 turn per minute. It carries the central seconds hand."],
      ["Hour wheel", "1 turn per 12 hours, geared down 12:1 through the minute wheel."],
      ["Date driving wheel", "1 turn per day. It moves the date on around midnight."],
      ["Balance", "21,600 vph, which means 6 ticks every second."]
    ],
    flowFig: ["imgs/nh-autowind.svg", "Automatic winding", "The pawl lever turns the rotor's back-and-forth swing into one-way winding.", false],
    escapementLearn,
    lubeNote: "The maker's chart uses 9010 plus two of its own greases, S-4 and S-6. The products shown are common hobbyist substitutes, chosen to match the oiling kit on the Tools & supplies page.",
    specsFig: ["imgs/nh-back.svg", `Seiko ${name}`, "Simplified drawing of the bridge side. Not to scale.", false],
    specsNote: "Figures are from the maker's technical guide for the NH3 series, except the jewel count and the Seiko sibling."
  };
}
