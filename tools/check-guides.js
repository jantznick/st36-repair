/* Checks every watch guide for mistakes. Run from anywhere: node tools/check-guides.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const exists = (file) => fs.existsSync(path.join(root, file));

// Load the same scripts as the page, in the same order, without the app itself.
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((f) => f !== "js/app.js");
const code = files.map((f) => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const { MOVEMENTS, PHASES } = vm.runInNewContext(`${code}\n;({ MOVEMENTS, PHASES })`);

let total = 0;
const seen = new Set();
for (const m of MOVEMENTS) {
  const problems = [];
  const bad = (text) => problems.push(text);
  if (seen.has(m.id)) bad(`the watch id "${m.id}" is used twice`);
  seen.add(m.id);
  if (JSON.stringify(m).includes("CHANGE ME")) bad("some CHANGE ME text is left in");

  const ids = new Set(), out = new Set(), back = new Set();
  for (const s of m.STEPS) {
    if (ids.has(s.id)) bad(`the step id "${s.id}" is used twice`);
    ids.add(s.id);
    for (const field of ["id", "phase", "title", "summary"]) if (!s[field]) bad(`step ${s.id || "?"} has no ${field}`);
    if (!(s.actions || []).length) bad(`step ${s.id} has no actions`);
    if (!PHASES.some((p) => p.id === s.phase)) bad(`step ${s.id} has an unknown phase "${s.phase}"`);
    for (const i of s.images || []) if (!exists(i.src)) bad(`step ${s.id}: picture not found, ${i.src}`);
    for (const p of s.parts || []) {
      if (!m.PARTS[p]) bad(`step ${s.id}: "${p}" isn't in PARTS`);
      if (s.phase === "dis") out.add(p);
      if (s.phase === "re") back.add(p);
    }
  }
  for (const p of out) if (!back.has(p)) bad(`"${p}" is removed but never refitted`);
  for (const p of back) if (!out.has(p)) bad(`"${p}" is refitted but never removed`);
  for (const [label, parts] of m.flowRows) for (const p of parts) if (!m.PARTS[p]) bad(`flowRows "${label}": "${p}" isn't in PARTS`);
  for (const t of m.TERMS) if (t.part && !m.PARTS[t.part]) bad(`term "${t.id}" links to a missing part, "${t.part}"`);
  for (const f of [...m.family.figures, m.flowFig, m.specsFig, [m.hero.img]]) if (!exists(f[0])) bad(`picture not found, ${f[0]}`);

  total += problems.length;
  console.log(`${problems.length ? "✗" : "✓"} ${m.fullName}: ${m.STEPS.length} steps, ${Object.keys(m.PARTS).length} parts`);
  problems.forEach((p) => console.log(`    ${p}`));
}
console.log(total ? `\n${total} problem${total > 1 ? "s" : ""} to fix.` : "\nNo problems found.");
process.exitCode = total ? 1 : 0;
