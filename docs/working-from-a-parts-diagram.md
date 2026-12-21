# Working from a parts diagram

Many movements have no tutorial. Often all you can find is an exploded drawing (a "blow-up") and a parts list. That's enough to work from, because most mechanical watches share the same sections and come apart in a similar order.

The drawing tells you **what is there and how it stacks**. It usually doesn't tell you what is under tension, what is fragile or which screws are reversed. This page fills those gaps.

This guide is also in the app, under **Using a parts diagram**. The app's text is in `js/diagram-guide.js`, so update both if you change something.

![An example exploded drawing](../imgs/gen-exploded.svg)

## 1. Read the drawing

- **Parts float along a line.** Parts on the same line share one position. The part drawn furthest from the main plate usually comes off first.
- **There are two sides.** Parts on one side of the main plate are under the dial. Parts on the other side are under the case back. Work out which is which before you start.
- **Screws are drawn next to what they hold.** Count them, and note any that look different.
- **Small parts matter most.** Springs, clips and washers are easy to miss on a drawing and easy to lose on the bench. Circle every one.

### Part numbers can tell you what a part is

Many Swiss movements use the same numbers for the same jobs, even across different movements. These are common ones:

| Number | Part | Number | Part |
| --- | --- | --- | --- |
| 100 | Main plate | 415 | Ratchet wheel |
| 105 | Barrel bridge | 420 | Crown wheel |
| 110 | Train wheel bridge | 425 | Click |
| 121 | Balance cock | 430 | Click spring |
| 125 | Pallet bridge | 435 | Yoke |
| 180 | Barrel, complete | 443 | Setting lever |
| 210 | Third wheel | 445 | Setting lever spring |
| 260 | Minute wheel | 450 | Setting wheel |
| 401 | Winding stem | 705 | Escape wheel |
| 407 | Clutch wheel (sliding pinion) | 710 | Pallet fork |
| 410 | Winding pinion | 721 | Balance, complete |

**The screw trick:** a screw is often "5" plus the number of the part it holds. So 5121 holds the balance cock (121), and 5415 holds the ratchet wheel (415).

Treat this as a strong hint and check it against the drawing. Seiko, Citizen and many Chinese and older movements use their own numbers.

## 2. Sort every part into a section

Go down the parts list and put each part into one of these groups. Put anything you can't place in "Unknown" and look it up before you start.

| Section | Typical parts | Side |
| --- | --- | --- |
| Automatic winding | Rotor, reduction or reversing wheels, their bridge | Back |
| Balance | Balance, hairspring, balance cock, shock jewels | Back |
| Escapement | Pallet fork, pallet bridge, escape wheel | Back |
| Winding | Ratchet wheel, crown wheel, click, click spring | Back, usually |
| Power and gear train | Barrel, center, third and fourth wheels, bridges | Back |
| Calendar | Date ring, jumper, date wheels, cover plates | Dial |
| Motion works | Cannon pinion, minute wheel, hour wheel | Dial |
| Winding and setting parts | Stem, clutch wheel, yoke, setting lever, springs | Dial, usually |

## 3. Turn the sections into an order

Start with this order, then adjust it to your drawing:

1. Test the watch and take photos.
2. Remove the stem, hands and dial.
3. Remove the rotor and automatic parts, if it has them.
4. **Let down the mainspring.**
5. Remove the balance.
6. Remove the pallet fork.
7. Remove the ratchet wheel, crown wheel and click.
8. Remove the bridges, gear train and barrel.
9. Remove the calendar and motion works.
10. Remove the winding and setting parts.

Rebuild in roughly the reverse order.

Check your list against three questions:

- **Is anything in the way?** If the drawing shows part A on top of part B, A comes off first, whatever the list says. On the NH35, for example, the calendar comes off before anything else.
- **Is the mainspring down before the pallet fork comes out?** It must be. With power still on, the wheels spin fast enough to break their pivots.
- **Is the balance out before you work near it?** Take it out early. It's the easiest part to ruin.

## 4. Mark the danger points

Write these on your list before you pick up a screwdriver:

| Look for | Why it matters |
| --- | --- |
| Any spring | It can fly. Cover it with Rodico or a finger. |
| Crown wheel screw | It's often left-hand threaded, so it loosens clockwise. |
| A wheel with a long shaft through the center | It bends easily. Lift it straight up. |
| Printed date or day disks | Keep them out of all cleaning fluids. |
| Parts that look alike | Note which side faces up, and where each one goes. |
| Screws of different lengths | A long screw in a short hole can damage the part below. |

## 5. Make your photos the missing tutorial

For every part:

1. Take a photo **before** you touch it.
2. Undo its screws and remove it.
3. Take a photo of what was underneath.
4. Put the part and its screws in the next section of the tray.

Take the photos from the same angle, with the stem always pointing the same way. To rebuild, go through them backwards.

If a part doesn't lift freely, stop. There's usually a hidden screw, a hook, or a part above it that you missed. Go back to the drawing.

## 6. Test each section as you rebuild

| After refitting | Test |
| --- | --- |
| Winding and setting parts | The crown clicks between its positions |
| Gear train, before the pallet fork | One click of power: the wheels spin freely, then stop. Let the power down again. |
| Pallet fork | With a little power, nudge it. It snaps across and stays. |
| Balance | It starts by itself and swings evenly |
| Calendar | The date steps cleanly, one day at a time |

If a test fails, the fault is most likely in the section you just fitted. Fix it before going on.

## 7. When the drawing isn't enough

- **Look for a sibling.** Movements often come in families. A tutorial for a close relative may cover nearly everything.
- **Search a video by movement number**, then compare it with your drawing.
- **Buy a second movement to practice on.** For common ones it's cheap, and it doubles as a parts donor.
- **Ask on a repair forum**, with photos of both sides and the movement number.

The Parts & manuals page in the guide lists good places to look.

## Worksheet

Copy this before you start:

```text
Movement number:                Width (mm):
Beat rate:                      Lift angle:
Fault noticed before starting:

Order | Part or section | Number | Screws (how many, which) | Watch out for | Photo no.
1     |                 |        |                          |               |
2     |                 |        |                          |               |

Parts I couldn't identify:
Left-hand screws:
Springs that can fly:
```

Once the watch is working, your worksheet and photos are most of a new guide. See [Turning a manual into a guide](adding-a-watch.md).
