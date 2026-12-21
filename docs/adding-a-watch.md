# Turning a manual into a guide

This is how to go from a manual or a parts diagram to a new watch in the menu. You start from the general guide and change only what's different, so a first version can be short.

If all you have is a parts diagram, read [Working from a parts diagram](working-from-a-parts-diagram.md) first. It shows how to work out the order.

## 1. Collect your sources

Best first:

1. The maker's technical guide or service sheet
2. An exploded drawing with a parts list
3. A tutorial for the same movement, or a close relative
4. Your own photos from taking it apart
5. Seller listings, for size and price only

Keep a link to each one. If two sources disagree, trust the maker, then your own movement.

**Don't copy pictures or text** from manuals or websites into the repo. Facts such as sizes, screw counts and the order of work are fine to use. Explain them in your own words, and use your own photos or simple drawings.

## 2. Pull out the facts

| Find this in the manual | It goes in |
| --- | --- |
| Size, jewels, beat rate, lift angle, power reserve | `SPECS` |
| Order of disassembly | `STEPS` with phase `dis` |
| Order of assembly | `STEPS` with phase `re` |
| Part names and what they do | `PARTS` |
| Which screw goes where | `SCREWS` |
| Oiling chart | `LUBE`, and `lube` on each step |
| Warnings, and any "do not" notes | `cautions` on the matching step |
| Timing tolerances and test positions | The regulation step, `g1` |

If something isn't in your sources, write "Not published" or leave it out. Don't guess: a wrong oil or screw direction can break a part.

## 3. Group the manual into steps

Manuals often list one part per line. The NH35's has 58. That's too many steps to follow at the bench, so group them:

- One step is one section you can finish, photograph and check.
- Aim for 3 to 6 actions per step.
- Start a new step when you flip the movement, or reach something risky.

For example, these lines from the NH35 parts order became one step, "Remove the pallet bridge & fork":

| In the manual | In the guide |
| --- | --- |
| Pallet bridge screws, 2 | "Remove the two pallet bridge screws and lift off the bridge." |
| Pallet bridge | (same action) |
| Pallet fork | "Lift the pallet fork out by its body, without gripping the stones." |
| Not mentioned | Added: check that the power is out, and keep the fork out of alcohol. |

That last row matters most. Manuals are written for watchmakers, so they skip what beginners need. For each step, add:

- What to check first
- What can go wrong
- How to tell it worked

## 4. Create the file

Copy the starter file. This example adds a Miyota 8215:

```bash
cp templates/new-watch.js js/miyota-8215.js
```

In the new file, rename the function `buildNewWatch` to something like `buildMiyota8215`. Then work through every `CHANGE ME`.

Load it in `index.html`, after `generic.js` and before `movements.js`:

```html
<script src="js/miyota-8215.js"></script>
```

Add it to the menu in `js/movements.js`, by changing the line that starts with `MOVEMENTS.push`:

```js
MOVEMENTS.push(buildSkeleton2004(GENERIC), buildMiyota8215(GENERIC), GENERIC);
```

You don't need to change `js/app.js`. The menu, progress, parts tray and photos all work from this data.

## 5. Write the steps

A step looks like this. Only `id`, `phase`, `title`, `summary` and `actions` are required.

```js
{
  id: "d3",                       // Unique in this watch. Don't change it later.
  phase: "dis",                   // prep, dis, clean, re or reg
  title: "Remove the pallet fork",
  summary: "One sentence on what happens here.",
  tools: ["Screwdriver", "Fine tweezers"],
  actions: ["Do this.", "Then do this."],     // Each one becomes a checkbox
  cautions: ["What can go wrong."],
  lube: "What to oil, and with what.",
  learn: "<p>Why it matters. This field can use HTML.</p>",
  images: [{ src: "imgs/my-photo.jpg", caption: "What it shows" }],   // Add diagram: true for a drawing on white
  parts: ["palletbridge", "palletfork"],      // Ids from PARTS
  optional: true                  // Leave out unless the step can be skipped
}
```

**Parts drive the parts tray.** Finishing a `dis` step puts its parts in the tray. Finishing a `re` step takes them out. So every part you remove must be listed again in a reassembly step.

**Writing tips**

- Start each action with a verb: "Lift", "Undo", "Check".
- Put one job in each action.
- Name the exact part, not "it" or "the piece".
- Words in `TERMS` get an info button by themselves. If you use a new technical word, add it there.

**The general guide's step ids**

| Phase | Ids |
| --- | --- |
| Preparation | `p1` identify, `p2` test, `p3` look for damage, `p4` bench, `p5` stem, hands and dial, `p6` let down the mainspring |
| Disassembly | `d1` automatic winding, `d2` balance, `d3` pallet fork, `d4` ratchet wheel and click, `d5` bridges and wheels, `d6` calendar, `d7` motion works, `d8` winding and setting parts |
| Cleaning | `c1` clean, `c2` inspect |
| Reassembly | `r1` winding and setting parts, `r2` wheels and bridges, `r3` ratchet wheel and click, `r4` pallet fork, `r5` balance, `r6` motion works and calendar, `r7` automatic winding, `r8` dial and hands |
| Regulation | `g1` regulate |

If your movement comes apart in a very different order, write the whole list of steps yourself. `js/nh35-36.js` is an example of that. `js/skeleton-2004.js` is an example of changing the general guide.

## 6. Add pictures

Your own photos work best. Save them in `imgs/`, about 1600 pixels wide, with the stem pointing the same way in each one. Steps with no picture still work, and you can add photos in the browser at any time. Photos added that way stay in your browser, not in the repo.

## 7. Check it

```bash
node tools/check-guides.js
```

It finds missing pictures, unknown parts, parts that never go back in, and leftover `CHANGE ME` text. Then open `index.html` and:

- Pick your watch and click through every step.
- Make the window narrow, like a phone.
- Tick off a disassembly step and check the parts tray.
- Read it once as if you'd never seen the movement.

If you haven't tried the steps on a real movement, say so in `hero.ledes` or `specsNote`.

## 8. Publish it

```bash
git switch -c feat/miyota-8215
```

```bash
git add js imgs index.html
```

```bash
git commit -m "Add Miyota 8215 guide"
```

```bash
git push -u origin feat/miyota-8215
```

GitHub then offers a button to open the pull request.

## Or ask Claude to do it

Open this repo in Claude Code, attach the manual or diagram, and paste this:

```text
Add a guide for the [movement] to this repo. Follow docs/adding-a-watch.md.

Sources: [attached PDF, links or photos]
Use only facts from these sources. Where they don't say, write "Not published"
and list the gaps for me at the end. Don't copy their pictures or text.
Run tools/check-guides.js, then check every page at desktop and phone sizes.
Open a pull request, but don't merge it until I've read the steps.
```

Check these against the manual yourself before you rely on them: the order of work, screw directions, oils, and when the mainspring is let down.
