/* Starter file for a new watch. See docs/adding-a-watch.md.
 * Copy it to js/, then change "NewWatch", every CHANGE ME and the examples below.
 * It starts from the general guide, so you only write what is different about your watch. */
function buildNewWatch(generic) {
  /* ---- Copy the general steps so your changes don't affect other watches ---- */
  const steps = generic.STEPS.map((s) => Object.assign({}, s, { images: (s.images || []).slice() }));
  const step = (id, change) => {
    const found = steps.find((s) => s.id === id);
    if (!found) throw new Error(`No step called ${id}`);
    return Object.assign(found, change);
  };
  const removeStep = (id) => steps.splice(steps.findIndex((s) => s.id === id), 1);
  const addStepAfter = (id, newStep) => steps.splice(steps.findIndex((s) => s.id === id) + 1, 0, newStep);

  /* ---- Parts: change, add or remove ---- */
  const parts = Object.assign({}, generic.PARTS, {
    // examplepart: { name: "Example part", group: "Power", desc: "What it does.", lube: "What to oil it with.", note: "What to be careful of." }
  });

  /* ---- Steps: change only what differs ---- */
  step("p1", {
    title: "Check your movement",
    summary: "CHANGE ME: how to be sure this guide matches your watch."
  });

  // No date on this watch? Remove the calendar step and its parts.
  // removeStep("d6");
  // step("r6", { parts: ["cannonpinion", "minutewheel", "hourwheel"] });
  // ["dateplate", "datering", "datejumper", "datedriver"].forEach((id) => delete parts[id]);

  // Hand-wound? Remove the automatic steps and parts, then take "rotor" and "autowind" out of flowRows below.
  // removeStep("d1"); removeStep("r7");
  // delete parts.rotor; delete parts.autowind;

  // Something extra? Add a step to both halves, so the part goes out and comes back.
  // addStepAfter("d4", { id: "dextra", phase: "dis", title: "Remove the example part", summary: "Why this comes off now.", actions: ["Do this.", "Then this."], cautions: ["Watch out for this."], parts: ["examplepart"] });
  // addStepAfter("r2", { id: "rextra", phase: "re", title: "Refit the example part", summary: "What to check.", lube: "What to oil.", actions: ["Do this."], parts: ["examplepart"] });

  return Object.assign({}, generic, {
    id: "newwatch",                    // CHANGE ME once. Changing it later hides saved progress.
    name: "New",                       // CHANGE ME: short, for the button. About 9 letters at most.
    fullName: "Maker and model",       // CHANGE ME
    tagline: "Automatic · date",       // CHANGE ME
    PARTS: parts,
    STEPS: steps,
    TERMS: generic.TERMS.filter((t) => !t.part || parts[t.part]),
    // LUBE: [["Where", "Type", "Product"]],   // Uncomment if your manual has its own oiling chart
    SPECS: [                           // CHANGE ME: write "Not published" rather than guessing
      ["Type", "Not checked"],
      ["Diameter", "Not checked"],
      ["Beat rate", "Not checked"],
      ["Lift angle", "Not checked"],
      ["Power reserve", "Not checked"]
    ],
    // SCREWS: [["What it holds", "2", "Short"]],
    hero: {
      eyebrow: "CHANGE ME · jewels · beat rate",
      ledes: ["CHANGE ME: what this movement is.", "CHANGE ME: what this guide is based on."],
      img: "imgs/gen-order.svg", alt: "The usual order of work"
    },
    flowRows: generic.flowRows,
    specsNote: "CHANGE ME: where these figures come from."
  });
}
