/* Working from a parts diagram: shared by every watch. The same advice, for reading on GitHub, is in docs/working-from-a-parts-diagram.md. */
const DG_READ = [
  ["Follow the lines", "Parts drawn along the same line share one position. The one furthest from the main plate usually comes off first."],
  ["Find the two sides", "Parts on one side of the main plate sit under the dial. The rest sit under the case back. Mark which is which."],
  ["Match the screws", "Each screw is drawn near what it holds. Count them, and note any that look different."],
  ["Circle the small parts", "Springs, clips and washers are easy to miss on the drawing and easy to lose on the bench."]
];
const DG_NUMBERS = [
  ["100", "Main plate"], ["105", "Barrel bridge"], ["110", "Train wheel bridge"], ["121", "Balance cock"], ["125", "Pallet bridge"], ["180", "Barrel, complete"],
  ["210", "Third wheel"], ["260", "Minute wheel"], ["401", "Winding stem"], ["407", "Clutch wheel"], ["410", "Winding pinion"], ["415", "Ratchet wheel"],
  ["420", "Crown wheel"], ["425", "Click"], ["430", "Click spring"], ["435", "Yoke"], ["443", "Setting lever"], ["445", "Setting lever spring"],
  ["450", "Setting wheel"], ["705", "Escape wheel"], ["710", "Pallet fork"], ["721", "Balance, complete"]
];
const DG_SECTIONS = [
  ["Automatic winding", "Rotor, reduction or reversing wheels, their bridge", "Back"],
  ["Balance", "Balance, hairspring, balance cock, shock jewels", "Back"],
  ["Escapement", "Pallet fork, pallet bridge, escape wheel", "Back"],
  ["Winding", "Ratchet wheel, crown wheel, click, click spring", "Back, usually"],
  ["Power and gear train", "Barrel, center, third and fourth wheels, bridges", "Back"],
  ["Calendar", "Date ring, date jumper, date wheels, cover plates", "Dial"],
  ["Motion works", "Cannon pinion, minute wheel, hour wheel", "Dial"],
  ["Winding and setting parts", "Stem, clutch wheel, yoke, setting lever, springs", "Dial, usually"]
];
const DG_QUESTIONS = [
  ["Is anything in the way?", "If part A sits on top of part B, A comes off first, whatever the usual order says. On an NH35, the calendar comes off before anything else."],
  ["Is the mainspring down before the pallet fork comes out?", "It must be. With power still on, the wheels spin fast enough to break their pivots."],
  ["Is the balance out before you work near it?", "Take it out early. It's the easiest part to ruin."]
];
const DG_DANGERS = [
  ["Any spring", "It can fly. Cover it with Rodico or a finger."],
  ["Crown wheel screw", "It's often left-hand threaded, so it loosens clockwise."],
  ["A long shaft through the center", "It bends easily. Lift the wheel straight up."],
  ["Printed date or day disks", "Keep them out of all cleaning fluids."],
  ["Parts that look alike", "Note which side faces up, and where each one goes."],
  ["Screws of different lengths", "A long screw in a short hole can damage the part below."]
];
const DG_PHOTOS = [
  "Take a photo before you touch the part.",
  "Undo its screws and lift it off.",
  "Take a photo of what was underneath.",
  "Put the part and its screws in the next section of the tray.",
  "Keep the stem pointing the same way in every photo. To rebuild, go through them backwards."
];
const DG_TESTS = [
  ["Winding and setting parts", "The crown clicks between its positions."],
  ["Gear train, before the pallet fork", "One click of power: the wheels spin freely, then stop. Let the power down again."],
  ["Pallet fork", "With a little power, nudge it. It snaps across and stays."],
  ["Balance", "It starts by itself and swings evenly."],
  ["Calendar", "The date steps cleanly, one day at a time."]
];
