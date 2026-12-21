/* Watch Workbench Guide — app logic
 * Plain JS, no dependencies, works offline from file://
 */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ================= Selected watch ================= */
  const WATCH_KEY = "st3620-guide-watch";
  let watchId = null;
  try { watchId = localStorage.getItem(WATCH_KEY); } catch (e) {}
  const WATCH = MOVEMENTS.find((m) => m.id === watchId) || MOVEMENTS[0];
  const { PARTS, STEPS, LUBE, SPECS, SCREWS, TERMS } = WATCH;

  /* ================= Icons ================= */
  const ICONS = {
    logo: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/><path d="M12 1.5v2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    flow: '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5.5" r="2.5"/><circle cx="19" cy="18.5" r="2.5"/><path d="M7.5 12h3.5l5.5-5.5M11 12l5.5 5.5"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>',
    toolbox: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18"/>',
    screw: '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8"/>',
    sparkle: '<path d="M12 3.5l1.8 5.2 5.2 1.8-5.2 1.8L12 17.5l-1.8-5.2L5 10.5l5.2-1.8z"/><path d="M18.5 16v4M16.5 18h4"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
    timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 2.5h5"/>',
    parts: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><circle cx="17" cy="17" r="3.5"/>',
    terms: '<path d="M4 4.5h11l5 5V20H4z"/><path d="M14.5 4.5V10H20M8 13h8M8 16.5h5"/>',
    drop: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>',
    ruler: '<rect x="2.5" y="7.5" width="19" height="9" rx="1.5"/><path d="M6.5 7.5v3M10.5 7.5v4.5M14.5 7.5v3M18.5 7.5v4.5"/>',
    tray: '<path d="M3 13.5h5l1.5 3h5l1.5-3h5"/><path d="M5.5 5h13l2.5 8.5V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.5z"/>',
    settings: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    camera: '<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.5l1.5-2.5h6L16.5 7H19a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"/><circle cx="12" cy="13" r="3.5"/>',
    alert: '<path d="M10.3 4.2L2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17.2v.1"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    note: '<path d="M5 3.5h10l4 4v13H5z"/><path d="M9 12h6M9 15.5h6"/>',
    tool: '<path d="M14.5 6.5a4 4 0 0 0 5 5l-8.5 8.5a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8v.1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',
    undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    chevron: '<path d="M9 6l6 6-6 6"/>'
  };
  const icon = (name, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;
  const hydrateIcons = (root = document) => $$("[data-icon]", root).forEach((el) => { el.outerHTML = icon(el.dataset.icon); });

  const PHASE_ICON = { prep: "toolbox", dis: "screw", clean: "sparkle", re: "gear", reg: "timer" };
  const PHASE_BLURB = {
    prep: "Set up the bench and make the movement safe to work on.",
    dis: "Take the movement apart in a safe order, learning each part as it comes out.",
    clean: "Clean every part and check it for wear before rebuilding.",
    re: "Rebuild in reverse order, oiling as you go.",
    reg: "Fine-tune timekeeping on a timegrapher."
  };

  /* ================= State ================= */
  // The first key holds the shared settings and the ST3620's progress. Every other watch keeps its progress under its own key.
  const KEY = "st3620-guide-v1";
  const progressKey = (id) => id === "st36" ? KEY : `st3620-guide-${id}`;
  const readStore = (k) => { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } };
  const progressOf = ({ done = {}, checks = {}, notes = {} }) => ({ done, checks, notes });
  const freshState = () => ({ done: {}, checks: {}, notes: {}, kit: {}, theme: "dark", big: false });
  let state = Object.assign(freshState(), readStore(KEY), progressOf(readStore(progressKey(WATCH.id))));
  const save = () => {
    try {
      const { kit, theme, big } = state;
      localStorage.setItem(KEY, JSON.stringify(Object.assign(readStore(KEY), { kit, theme, big })));
      const k = progressKey(WATCH.id);
      localStorage.setItem(k, JSON.stringify(Object.assign(readStore(k), progressOf(state))));
    } catch (e) {}
  };
  const openPhases = new Set();

  /* ================= Photos (IndexedDB) ================= */
  // ST3620 photos are stored under the plain step id. Other watches add a prefix.
  const PHOTO_PREFIX = WATCH.id === "st36" ? "" : WATCH.id + ":";
  const ownPhoto = (step) => PHOTO_PREFIX ? step.startsWith(PHOTO_PREFIX) : !step.includes(":");
  const DB = {
    db: null,
    open() {
      if (this.db) return Promise.resolve(this.db);
      return new Promise((res, rej) => {
        if (!window.indexedDB) return rej(new Error("IndexedDB unavailable"));
        const r = indexedDB.open("st3620-photos", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("photos", { keyPath: "id", autoIncrement: true }).createIndex("step", "step");
        r.onsuccess = () => { this.db = r.result; res(this.db); };
        r.onerror = () => rej(r.error);
      });
    },
    async list(step) {
      try {
        const db = await this.open();
        return await new Promise((res) => {
          const out = [];
          const req = db.transaction("photos").objectStore("photos").index("step").openCursor(IDBKeyRange.only(PHOTO_PREFIX + step));
          req.onsuccess = () => { const c = req.result; if (c) { out.push(c.value); c.continue(); } else res(out); };
          req.onerror = () => res([]);
        });
      } catch (e) { return []; }
    },
    async add(step, blob) {
      const db = await this.open();
      return new Promise((res, rej) => { const t = db.transaction("photos", "readwrite"); t.objectStore("photos").add({ step: PHOTO_PREFIX + step, blob, ts: Date.now() }); t.oncomplete = res; t.onerror = () => rej(t.error); });
    },
    async del(id) {
      const db = await this.open();
      return new Promise((res) => { const t = db.transaction("photos", "readwrite"); t.objectStore("photos").delete(id); t.oncomplete = res; });
    },
    async clear() {
      try { const db = await this.open(); return new Promise((res) => { const t = db.transaction("photos", "readwrite"); const req = t.objectStore("photos").openCursor(); req.onsuccess = () => { const c = req.result; if (!c) return; if (ownPhoto(c.value.step)) c.delete(); c.continue(); }; t.oncomplete = res; }); } catch (e) {}
    }
  };
  let objectUrls = [];
  const freeUrls = () => { objectUrls.forEach(URL.revokeObjectURL); objectUrls = []; };

  /* ================= Helpers ================= */
  const stepIndex = (id) => STEPS.findIndex((s) => s.id === id);
  const phaseOf = (id) => PHASES.find((p) => p.id === id);
  const stepsIn = (phase) => STEPS.filter((s) => s.phase === phase);
  const isDone = (id) => !!state.done[id];
  const checksDone = (s) => (state.checks[s.id] || []).filter(Boolean).length;
  const currentRoute = () => (location.hash.slice(1) || "overview").split("/");

  function partsOut() {
    const out = new Set();
    STEPS.forEach((s) => { if (s.phase === "dis" && isDone(s.id)) (s.parts || []).forEach((p) => out.add(p)); });
    STEPS.forEach((s) => { if (s.phase === "re" && isDone(s.id)) (s.parts || []).forEach((p) => out.delete(p)); });
    return out;
  }

  function stepStatus(s) {
    if (isDone(s.id)) return `<span class="status done">${icon("check")}Complete</span>`;
    const n = checksDone(s);
    if (n) return `<span class="status doing">In progress · ${n} of ${s.actions.length}</span>`;
    return `<span class="status todo">Not started</span>`;
  }

  /* ================= Toasts ================= */
  const toastHost = document.createElement("div");
  toastHost.className = "toasts"; toastHost.setAttribute("aria-live", "polite");
  document.body.appendChild(toastHost);
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.innerHTML = `${icon("check")}<span>${esc(msg)}</span>`;
    toastHost.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  /* ================= Modal + custom dialogs ================= */
  let modalResolve = null;
  let lastFocus = null;
  function openModal(html, { size = "", onOpen } = {}) {
    lastFocus = document.activeElement;
    const card = $("#modal .modal-card");
    card.className = "modal-card " + size;
    $("#modalBody").innerHTML = html;
    $("#modal").hidden = false;
    markTerms($("#modalBody"));
    if (onOpen) onOpen($("#modalBody"));
    const f = $("#modalBody [autofocus]") || $("#modalClose");
    f && f.focus();
  }
  function closeModal(value) {
    if ($("#modal").hidden) return;
    $("#modal").hidden = true;
    $("#modalBody").innerHTML = "";
    hideTermPop();
    if (modalResolve) { const r = modalResolve; modalResolve = null; r(value); }
    lastFocus && lastFocus.focus && lastFocus.focus();
  }

  /** Custom replacement for confirm()/alert(). Resolves with the clicked action's value (or false on dismiss). */
  function dialog({ title, message, tone = "info", iconName = "info", actions = [{ label: "OK", value: true, kind: "primary" }] }) {
    return new Promise((resolve) => {
      if (modalResolve) modalResolve(false);
      openModal(`
        <div class="dialog-icon ${tone}">${icon(iconName, "lg")}</div>
        <h2>${esc(title)}</h2>
        ${message ? `<p>${message}</p>` : ""}
        <div class="modal-actions">
          ${actions.map((a, i) => `<button class="btn btn-${a.kind || "secondary"}" data-dialog="${i}" ${a.autofocus ? "autofocus" : ""}>${esc(a.label)}</button>`).join("")}
        </div>`, {
        size: "sm",
        onOpen: (body) => $$("[data-dialog]", body).forEach((b) => b.addEventListener("click", () => closeModal(actions[+b.dataset.dialog].value)))
      });
      modalResolve = resolve;
    });
  }
  const confirmDialog = (opts) => dialog(Object.assign({
    tone: "danger", iconName: "alert",
    actions: [{ label: "Cancel", value: false, kind: "secondary", autofocus: true }, { label: opts.confirmLabel || "Confirm", value: true, kind: "danger-solid" }]
  }, opts));

  /* ================= Technical terms ================= */
  const TERM_BY_ID = Object.fromEntries(TERMS.map((t) => [t.id, t]));
  const TERM_RX = TERMS
    .map((t) => ({ t, rx: new RegExp(`\\b(?:${t.match})\\b`, "i") }))
    .sort((a, b) => b.t.match.length - a.t.match.length);
  const NO_TERMS = "h1,h2,h3,h4,button,a,kbd,textarea,input,label,.term,.eyebrow,.no-terms,.status,.term-pop,.viewer-caption,.flow-node,.lede-no";

  /** Wrap the first occurrence of each technical term inside `root` with an info marker. */
  function markTerms(root, { skip = [] } = {}) {
    if (!root) return;
    const used = new Set(skip);
    for (const { t, rx } of TERM_RX) {
      if (used.has(t.id)) continue;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (!n.nodeValue.trim() || (n.parentElement && n.parentElement.closest(NO_TERMS))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      let node;
      while ((node = walker.nextNode())) {
        const m = rx.exec(node.nodeValue);
        if (!m) continue;
        const mid = node.splitText(m.index);
        mid.splitText(m[0].length);
        const span = document.createElement("span");
        span.className = "term";
        span.textContent = mid.nodeValue;
        const b = document.createElement("button");
        b.type = "button"; b.className = "term-i"; b.dataset.term = t.id;
        b.setAttribute("aria-label", `What is “${t.label}”?`); b.setAttribute("aria-expanded", "false");
        b.textContent = "i";
        span.appendChild(b);
        mid.replaceWith(span);
        used.add(t.id);
        break;
      }
    }
  }

  const termPop = document.createElement("div");
  termPop.className = "term-pop"; termPop.hidden = true; termPop.setAttribute("role", "dialog");
  document.body.appendChild(termPop);
  let termAnchor = null;

  function showTermPop(btn) {
    const t = TERM_BY_ID[btn.dataset.term]; if (!t) return;
    if (termAnchor === btn && !termPop.hidden) return hideTermPop();
    hideTermPop();
    termAnchor = btn; btn.setAttribute("aria-expanded", "true");
    termPop.innerHTML = `
      <button class="btn btn-ghost icon-only tp-close" aria-label="Close definition">${icon("x", "sm")}</button>
      <div class="tp-label">${icon("info", "sm")} Watch term</div>
      <h4>${esc(t.label)}</h4>
      <p>${esc(t.def)}</p>
      <div class="tp-actions">
        ${t.part && PARTS[t.part] ? `<button class="btn btn-secondary btn-sm" data-open-part="${t.part}">${icon("parts", "sm")} Part details</button>` : ""}
        <a class="btn btn-ghost btn-sm" href="#terms">All terms</a>
      </div>`;
    termPop.style.zIndex = $("#modal").hidden ? 80 : 95;
    termPop.hidden = false;
    const r = btn.getBoundingClientRect();
    const w = termPop.offsetWidth, h = termPop.offsetHeight;
    let left = r.left + r.width / 2 - w / 2 + window.scrollX;
    left = Math.max(12 + window.scrollX, Math.min(left, window.scrollX + document.documentElement.clientWidth - w - 12));
    let top = r.bottom + 8 + window.scrollY;
    if (r.bottom + h + 16 > window.innerHeight && r.top - h - 8 > 0) top = r.top - h - 8 + window.scrollY;
    termPop.style.left = left + "px"; termPop.style.top = top + "px";
    $(".tp-close", termPop).onclick = hideTermPop;
  }
  function hideTermPop() {
    termPop.hidden = true;
    if (termAnchor) termAnchor.setAttribute("aria-expanded", "false");
    termAnchor = null;
  }

  /* ================= Chrome: sidebar, progress, tray ================= */
  function renderSidebar() {
    const [view, arg] = currentRoute();
    const cur = view === "step" ? STEPS[stepIndex(arg)] : null;
    if (cur) openPhases.add(cur.phase);

    const link = (route, ic, label) => `<a class="nav-link" href="#${route}" data-route="${route}">${icon(ic)}<span>${label}</span></a>`;
    let n = 0;
    const phases = PHASES.map((p) => {
      const ss = stepsIn(p.id);
      const d = ss.filter((s) => isDone(s.id)).length;
      const steps = ss.map((s) => {
        n++;
        return `<li><a class="step-link ${isDone(s.id) ? "done" : ""}" href="#step/${s.id}" data-route="step/${s.id}">
          <span class="step-dot">${isDone(s.id) ? icon("check") : n}</span>
          <span>${esc(s.title)}${s.optional ? '<span class="opt">optional</span>' : ""}</span></a></li>`;
      }).join("");
      return `<div class="phase ${openPhases.has(p.id) ? "open" : ""} ${d === ss.length ? "complete" : ""}" data-phase="${p.id}">
        <button class="phase-head" aria-expanded="${openPhases.has(p.id)}">${icon(PHASE_ICON[p.id])}<span class="name">${esc(p.name)}</span><span class="frac">${d}/${ss.length}</span>${icon("chevron", "sm chev")}</button>
        <div class="phase-bar"><div style="width:${(d / ss.length) * 100}%"></div></div>
        <ul class="phase-steps">${steps}</ul></div>`;
    }).join("");

    $("#sidebar").innerHTML = `
      <div><div class="nav-group-title">Learn</div>
        ${link("overview", "book", "Start here")}
        ${link("how", "flow", "How power flows")}
        ${link("escapement", "target", "The escapement")}
      </div>
      <div><div class="nav-group-title">Service steps</div>${phases}</div>
      <div><div class="nav-group-title">Reference</div>
        ${link("faults", "search", "Fault finding")}
        ${link("diagram", "list", "Using a parts diagram")}
        ${link("manuals", "note", "Parts & manuals")}
        ${link("supplies", "toolbox", "Tools & supplies")}
        ${link("terms", "terms", "Watch terms")}
        ${link("parts", "parts", "Parts glossary")}
        ${link("lube", "drop", "Lubrication chart")}
        ${link("specs", "ruler", "Specifications")}
      </div>
      <div><div class="nav-group-title">The whole watch</div>
        ${link("outside", "timer", "Case, dial, hands & band")}
      </div>`;
    markActive();
  }

  function markActive() {
    const r = location.hash.slice(1) || "overview";
    $$("#sidebar [data-route]").forEach((a) => {
      const on = a.dataset.route === r;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  function renderProgress() {
    const total = STEPS.length;
    const d = STEPS.filter((s) => isDone(s.id)).length;
    $("#progressFill").style.width = (d / total) * 100 + "%";
    $("#progressText").textContent = `${d} of ${total} steps`;
  }

  function renderTray() {
    const out = partsOut();
    const c = $("#trayCount");
    c.textContent = out.size; c.classList.toggle("has", out.size > 0);
    if (!out.size) {
      $("#trayBody").innerHTML = `<div class="empty" style="aspect-ratio:auto;border-radius:12px">
        <div class="card-icon">${icon("tray", "lg")}</div><h3>The tray is empty</h3>
        <p>When you complete a disassembly step, the parts you removed show up here. They leave again as you complete reassembly steps.</p></div>`;
      return;
    }
    const groups = {};
    out.forEach((id) => { const g = PARTS[id].group; (groups[g] = groups[g] || []).push(id); });
    $("#trayBody").innerHTML = `<p class="card-sub">${out.size} part${out.size > 1 ? "s" : ""} out of the movement. Click one to see what it does.</p>` +
      Object.keys(groups).map((g) => `<div class="tray-group"><h4>${esc(g)}</h4><div class="chips">${groups[g].map(partChip).join("")}</div></div>`).join("");
  }

  const refreshChrome = () => { renderSidebar(); renderProgress(); renderTray(); };
  const partChip = (id) => PARTS[id] ? `<button class="chip" data-part="${id}">${esc(PARTS[id].name)}${icon("info")}</button>` : "";

  /* ================= Views ================= */
  const views = {};

  views.overview = () => {
    const next = STEPS.find((s) => !isDone(s.id));
    const started = STEPS.some((s) => isDone(s.id) || checksDone(s));
    const phaseCards = PHASES.map((p) => {
      const ss = stepsIn(p.id); const d = ss.filter((s) => isDone(s.id)).length;
      const first = ss.find((s) => !isDone(s.id)) || ss[0];
      return `<a class="card phase-card" href="#step/${first.id}">
        <div class="card-head"><div class="card-icon ${d === ss.length ? "good" : "accent"}">${icon(PHASE_ICON[p.id])}</div><h3>${esc(p.name)}</h3></div>
        <p class="meta">${esc(PHASE_BLURB[p.id])}</p>
        <div class="bar"><div class="bar-fill" style="width:${(d / ss.length) * 100}%"></div></div>
        <span class="cta">${d === ss.length ? "Review" : d ? "Continue" : "Open"} · ${d}/${ss.length} done ${icon("arrowR", "sm")}</span></a>`;
    }).join("");
    const core = TERMS.filter((t) => t.core);
    const howto = [
      ["list", "Follow the steps", "The left menu runs from Preparation to Regulation. Each step shows pictures, what to do, what to watch out for, and why it matters."],
      ["check", "Tick off the checklist", "Click each action as you finish it. When every box is ticked, the step is marked complete automatically."],
      ["tray", "Keep an eye on the tray", "The <b>Parts tray</b> button at the top right lists every part currently out of the movement."],
      ["info", "Look up any term", "Words with a small <span class='term-i' style='cursor:default'>i</span> have a quick definition. Click it any time you're unsure."]
    ];
    return `<div class="page">
      <section class="hero">
        <div class="hero-text">
          <div class="eyebrow">${icon("logo")} ${esc(WATCH.hero.eyebrow)}</div>
          <h1>${esc(WATCH.fullName)}</h1>
          <p class="lede">${esc(WATCH.hero.ledes[0])}</p>
          <p class="lede" style="font-size:1rem">${esc(WATCH.hero.ledes[1])}</p>
          <div class="hero-actions">
            ${next ? `<a class="btn btn-primary btn-lg" href="#step/${next.id}">${started ? "Continue" : "Start"}: ${esc(next.title)} ${icon("arrowR")}</a>`
                   : `<span class="btn btn-success btn-lg">${icon("check")} All steps complete</span>`}
            <a class="btn btn-secondary btn-lg" href="#how">${icon("flow")} How a watch works</a>
          </div>
        </div>
        <div class="hero-img" data-zoom="${WATCH.hero.img}" data-cap="${esc(WATCH.hero.alt)}"><img src="${WATCH.hero.img}" alt="${esc(WATCH.hero.alt)}"></div>
      </section>

      <section class="section">
        <div class="section-head"><h2>How to use this guide</h2></div>
        <div class="grid grid-4">${howto.map(([ic, h, p]) => `<div class="card howto no-terms"><div class="card-icon accent">${icon(ic)}</div><h3>${h}</h3><p>${p}</p></div>`).join("")}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Know these words first</h2><p>${core.length} basics used throughout · <a href="#terms">all ${TERMS.length} terms</a></p></div>
        <div class="term-grid">${core.map(termCard).join("")}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Your progress</h2><p>${STEPS.filter((s) => isDone(s.id)).length} of ${STEPS.length} steps complete</p></div>
        <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${phaseCards}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>${esc(WATCH.family.title)}</h2></div>
        <div class="grid grid-3">
          ${WATCH.family.figures.map((f) => figure(...f)).join("")}
        </div>
      </section>

      <p class="footer-note">Watch servicing is at your own risk. Work slowly, and when something resists, stop and look again. Forcing a part is how pivots break.</p>
    </div>`;
  };

  const figure = (src, title, cap, photo) => `<figure class="card figure"><div class="img ${photo ? "photo" : ""}" data-zoom="${src}" data-cap="${esc(title)}"><img src="${src}" alt="${esc(title)}"></div><figcaption><b>${esc(title)}</b><span>${esc(cap)}</span></figcaption></figure>`;
  const termCard = (t) => `<div class="term-card no-terms"><h3>${esc(t.label)}</h3><p>${esc(t.def)}</p>${t.part && PARTS[t.part] ? `<button class="see" data-part="${t.part}">Part details →</button>` : ""}</div>`;

  views.how = () => {
    const node = (id) => `<button class="flow-node" data-flow="${id}"><b>${esc(PARTS[id].name.replace(/\s*\(.*\)/, ""))}</b><small>${esc(PARTS[id].group)}</small></button>`;
    const arrow = `<span class="flow-arrow">${icon("arrowR", "sm")}</span>`;
    const row = (label, ids, lead = "") => `<div><div class="flow-label">${label}</div><div class="flow-row" style="margin-top:8px">${lead}${ids.map(node).join(arrow)}</div></div>`;
    return `<div class="page">
      <header class="page-head">
        <div class="eyebrow">${icon("flow")} Learn</div>
        <h1>How power flows</h1>
        <p class="lede">Every mechanical watch has three jobs: <b>store power</b> (the mainspring), <b>divide it into hours, minutes and seconds</b> (the gear train), and <b>let it out at a steady rate</b> (the escapement and balance).</p>
      </header>
      <section class="card">
        <div class="card-head"><div class="card-icon accent">${icon("flow")}</div><h3>Follow the power</h3><span class="card-sub">Click any part to learn what it does</span></div>
        <div class="flow">
          ${WATCH.flowRows.map(([label, ids]) => row(label, ids)).join("")}
        </div>
        <div class="flow-detail" id="flowDetail"><span class="empty-hint">${icon("info")} Select a part above to see its role here.</span></div>
      </section>
      <div class="grid grid-2">
        <section class="card">
          <div class="card-head"><div class="card-icon">${icon("gear")}</div><h3>Speeds in plain terms</h3></div>
          <ul class="bullets prose">
            ${WATCH.speeds.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}
          </ul>
        </section>
        ${figure(...WATCH.flowFig)}
      </div>
    </div>`;
  };

  views.escapement = () => `<div class="page">
    <header class="page-head">
      <div class="eyebrow">${icon("target")} Learn</div>
      <h1>The escapement</h1>
      <p class="lede">The heart of the watch: it turns the mainspring's steady push into separate, evenly spaced ticks.</p>
    </header>
    <div class="grid grid-2">
      <div style="display:flex;flex-direction:column;gap:24px">${figure("imgs/escapeanimation1.gif", "Swiss lever escapement", "Watch the arrows: blue = unlocking, green = impulse, red = locking.", false)}
      ${figure(D.escape.src, "The parts, labeled", "The same parts, drawn still so you can find each one.", false)}</div>
      <section class="card"><div class="card-head"><div class="card-icon accent">${icon("bulb")}</div><h3>What's happening</h3></div>
        <div class="prose">${WATCH.escapementLearn}</div></section>
    </div>
    <section class="section">
      <div class="section-head"><h2>The parts involved</h2></div>
      <div class="parts-grid">${["escapewheel", "palletfork", "impulsejewel", "balance", "hairspring", "bankingpins"].map(partCard).join("")}</div>
    </section>
  </div>`;

  const partCard = (id) => {
    const p = PARTS[id];
    return `<button class="part-card" data-part="${id}" data-text="${esc((p.name + " " + p.desc + " " + p.group).toLowerCase())}">
      <span class="eyebrow" style="font-size:.7rem">${esc(p.group)}</span>
      <h3>${esc(p.name)}${partsOut().has(id) ? '<span class="out-tag">In tray</span>' : ""}</h3><p>${esc(p.desc)}</p></button>`;
  };

  views.parts = () => {
    const groups = {};
    Object.entries(PARTS).forEach(([id, p]) => { (groups[p.group] = groups[p.group] || []).push(id); });
    return `<div class="page">
      <header class="page-head">
        <div class="eyebrow">${icon("parts")} Reference</div>
        <h1>Parts glossary</h1>
        <p class="lede">Every part in the movement, grouped by what it does. Parts marked <span class="out-tag" style="font-size:.75rem;padding:1px 7px;border-radius:99px;background:var(--warn-soft);color:var(--warn);font-weight:700">In tray</span> are currently out of the movement.</p>
      </header>
      <div class="search-wrap">${icon("search")}<input class="search" id="search" placeholder="Search parts, e.g. pinion, spring, jewel" autocomplete="off"></div>
      <div id="list" style="display:flex;flex-direction:column;gap:32px">${Object.entries(groups).map(([g, ids]) => `
        <section class="section" data-group><h2>${esc(g)}</h2><div class="parts-grid">${ids.map(partCard).join("")}</div></section>`).join("")}</div>
      <div class="no-results" id="noResults" hidden>No parts match that search.</div>
    </div>`;
  };

  views.terms = () => {
    const sorted = [...TERMS].sort((a, b) => a.label.localeCompare(b.label));
    return `<div class="page">
      <header class="page-head">
        <div class="eyebrow">${icon("terms")} Reference</div>
        <h1>Watch terms</h1>
        <p class="lede">Plain-language definitions for every technical word in this guide. Throughout the guide, the first use of a term on each page has a small <span class="term-i" style="cursor:default">i</span> you can click for its definition.</p>
      </header>
      <div class="search-wrap">${icon("search")}<input class="search" id="search" placeholder="Search terms, e.g. pivot, amplitude" autocomplete="off"></div>
      <div class="term-grid" id="list">${sorted.map((t) => termCard(t).replace('class="term-card', `data-text="${esc((t.label + " " + t.def).toLowerCase())}" class="term-card`)).join("")}</div>
      <div class="no-results" id="noResults" hidden>No terms match that search.</div>
    </div>`;
  };

  views.lube = () => `<div class="page">
    <header class="page-head">
      <div class="eyebrow">${icon("drop")} Reference</div>
      <h1>Lubrication chart</h1>
      <p class="lede">Too little oil is better than too much. Oil goes on pivots (in their jewels) and sliding contact points, never on wheel teeth. The one exception is the escape wheel and pallet stones.</p>
    </header>
    <section class="card table-wrap"><table class="tbl"><thead><tr><th>Where</th><th>Type</th><th>Typical product</th></tr></thead>
      <tbody>${LUBE.map((r) => `<tr><td style="color:var(--text)">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></section>
    <div class="callout info"><b>About products</b>${esc(WATCH.lubeNote)} Never use household oils: they gum up and spread.</div>
  </div>`;

  views.faults = () => {
    const list = (items) => `<ul class="bullets prose">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    return `<div class="page">
      <header class="page-head">
        <div class="eyebrow">${icon("search")} Reference</div>
        <h1>Fault finding</h1>
        <p class="lede">Start with what the watch does, then check the likely causes in order. This works for most mechanical watches, whichever one you've selected.</p>
      </header>
      <div class="grid grid-2">
        ${figure(D.fault.src, "Find where the power stops", "Test from the mainspring to the hands. The first test that fails shows where to look.", false)}
        ${figure(D.traces.src, "Timegrapher traces", "What the dots tell you before you open the watch.", false)}
        ${figure(D.hair.src, "Hairsprings", "Look here first if it runs very fast or won't swing.", false)}
        ${figure(D.pivots.src, "Pivots", "Check both ends of every wheel, and the balance.", false)}
      </div>
      <section class="section">
        <div class="section-head"><h2>Test it in this order</h2></div>
        <p class="kit-note">Power flows from the mainspring to the hands. On the bench you test in a slightly different order, because some parts have to come off first.</p>
        <div class="grid grid-3">${BENCH_ORDER.map(([t, d], i) => `<section class="card"><div class="card-head"><h3>${i + 1}. ${esc(t)}</h3></div><p class="kit-note">${esc(d)}</p></section>`).join("")}</div>
        <div class="callout warn"><b>Before the fork comes out</b><span>Let the mainspring down fully, every time. With power on, the wheels spin fast enough to break their pivots.</span></div>
      </section>
      <section class="section">
        <div class="section-head"><h2>Tests and examples for each stage</h2></div>
        <p class="kit-note">Open the stage you're testing.</p>
        <div class="stage-list">${FAULT_STAGES.map((g, i) => `<details class="card stage" id="stage-${g.id}"${i ? "" : " open"}>
          <summary class="no-terms"><span class="stage-num">${i + 1}</span><span class="stage-title"><b>${esc(g.title)}</b><span>${esc(g.ask)}</span></span>${icon("chevron")}</summary>
          <div class="stage-body">
            <div class="callout info"><b>What healthy looks like</b><span>${esc(g.good)}</span></div>
            <div><h4>Try this</h4><ol class="stage-tests">${g.tests.map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div>
            <div><h4>What you might find</h4><div class="fault-list">${g.signs.map(([see, means, next]) => `<div class="fault-row"><b>${esc(see)}</b><div><span class="fault-label">Usually means</span>${esc(means)}</div><div><span class="fault-label">Next</span>${esc(next)}</div></div>`).join("")}</div></div>
            <div class="stage-example"><b>Example</b><span>${esc(g.example)}</span></div>
          </div></details>`).join("")}</div>
        <section class="card"><div class="card-head"><h3>Good habits</h3></div>${list(FAULT_HABITS)}</section>
      </section>
      <section class="section">
        <div class="section-head"><h2>What is it doing?</h2></div>
        <div class="search-wrap">${icon("search")}<input class="search" id="search" placeholder="Search symptoms, e.g. stops, fast, crown" autocomplete="off"></div>
        <div id="list" style="display:flex;flex-direction:column;gap:24px">${FAULTS.map((f) => `<section class="card fault" data-text="${esc([f.title, f.note || "", ...f.causes.flat()].join(" ").toLowerCase())}">
          <div class="card-head"><h3>${esc(f.title)}</h3></div>
          ${f.note ? `<p class="kit-note">${esc(f.note)}</p>` : ""}
          <div class="fault-list">${f.causes.map(([cause, check, fix]) => `<div class="fault-row"><b>${esc(cause)}</b><div><span class="fault-label">Check</span>${esc(check)}</div><div><span class="fault-label">Usual fix</span>${esc(fix)}</div></div>`).join("")}</div></section>`).join("")}</div>
        <div class="no-results" id="noResults" hidden>No symptoms match that search.</div>
      </section>
      <section class="section">
        <div class="section-head"><h2>Buying a broken watch</h2></div>
        <div class="grid grid-2">
          <section class="card"><div class="card-head"><div class="card-icon good">${icon("check")}</div><h3>Good signs</h3></div>${list(BUYING.good)}</section>
          <section class="card"><div class="card-head"><div class="card-icon warn">${icon("alert")}</div><h3>Best avoided at first</h3></div>${list(BUYING.avoid)}</section>
        </div>
        <div class="callout warn"><b>Old glowing dials</b><span>Glowing paint from before about 1970 may contain radium. Don't scrape, sand or brush it, and don't breathe in any dust. Avoid watches where the paint is flaking.</span></div>
      </section>
    </div>`;
  };

  views.manuals = () => {
    const list = (items) => `<ul class="bullets prose">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    return `<div class="page">
      <header class="page-head">
        <div class="eyebrow">${icon("note")} Reference</div>
        <h1>Parts &amp; manuals</h1>
        <p class="lede">How to find out what movement you have, get a manual for it and buy the right parts.</p>
      </header>
      <section class="section">
        <div class="section-head"><h2>Identify your movement</h2></div>
        <div class="grid grid-3">${LOOKUP_STEPS.map(([t, d], i) => `<section class="card"><div class="card-head"><h3>${i + 1}. ${esc(t)}</h3></div><p class="kit-note">${esc(d)}</p></section>`).join("")}</div>
      </section>
      <section class="section">
        <div class="section-head"><h2>Where to look</h2><p>These links open websites, so you need to be online</p></div>
        <div class="grid grid-3">${LOOKUP_SITES.map((x) => `<section class="card"><div class="card-head"><h3>${esc(x.name)}</h3></div>
          <div class="head-meta"><span class="status todo">${esc(x.use)}</span></div>
          <p class="kit-note">${esc(x.why)}</p><a class="kit-link" href="${x.url}" target="_blank" rel="noopener">Open ${esc(x.name)}</a></section>`).join("")}</div>
      </section>
      <section class="section">
        <div class="grid grid-2">
          <section class="card"><div class="card-head"><h3>Buying the right part</h3></div>${list(PART_TIPS)}</section>
          <section class="card"><div class="card-head"><h3>Low-cost unbranded movements</h3></div>${list(CHEAP_TIPS)}</section>
        </div>
      </section>
      <div class="callout info"><b>No manual?</b><span>That's common, and you can still service the watch. Pick “Any mechanical watch” from the menu at the top, take plenty of photos, and use <a href="#faults">Fault finding</a> to work out what's wrong. If you have an exploded drawing, see <a href="#diagram">Using a parts diagram</a>.</span></div>
      <div class="callout info"><b>Need a case, dial, hands or band?</b><span>See <a href="#outside">Case, dial, hands &amp; band</a>.</span></div>
    </div>`;
  };

  /* Small helpers for the reference pages */
  const refList = (items) => `<ul class="bullets prose">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const refTable = (heads, rows) => `<section class="card table-wrap"><table class="tbl stack"><thead><tr>${heads.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td data-head="${esc(heads[i])}"${i ? "" : ' style="color:var(--text)"'}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></section>`;
  const refCards = (rows, cols, numbered) => `<div class="grid grid-${cols}">${rows.map(([t, d], i) => `<section class="card"><div class="card-head"><h3>${numbered ? `${i + 1}. ` : ""}${esc(t)}</h3></div><p class="kit-note">${esc(d)}</p></section>`).join("")}</div>`;
  const refSection = (title, body, note) => `<section class="section"><div class="section-head"><h2>${esc(title)}</h2></div>${note ? `<p class="kit-note">${esc(note)}</p>` : ""}${body}</section>`;

  views.diagram = () => `<div class="page">
    <header class="page-head">
      <div class="eyebrow">${icon("list")} Reference</div>
      <h1>Using a parts diagram</h1>
      <p class="lede">No tutorial for your watch? An exploded drawing, or “blow-up”, is enough to work from. It shows what's there and how it stacks. This page adds what it leaves out: the order, the risks and the tests.</p>
    </header>
    ${refSection("1. Read the drawing", `${figure("imgs/gen-exploded.svg", "An example drawing", "Work from the outside in on each side. The main plate is in the middle.", false)}${refCards(DG_READ, 2)}`)}
    ${refSection("2. Use the part numbers", `<div class="num-grid">${DG_NUMBERS.map(([n, t]) => `<div><b>${n}</b><span>${esc(t)}</span></div>`).join("")}</div>
      <div class="callout info"><b>The screw trick</b><span>A screw is often “5” plus the number of the part it holds. So 5121 holds the balance cock (121), and 5415 holds the ratchet wheel (415).</span></div>`,
      "Many Swiss movements use the same number for the same job. Check it against the drawing, because Seiko, Citizen and many Chinese and older movements use their own numbers.")}
    ${refSection("3. Sort every part into a section", refTable(["Section", "Typical parts", "Side"], DG_SECTIONS), "Go down the parts list and put each part in a group. Look up anything you can't place before you start.")}
    ${refSection("4. Put the sections in order", `${figure(D.order.src, "The usual order", "Start with this, then adjust it to your drawing.", false)}${refCards(DG_QUESTIONS, 3)}`)}
    ${refSection("5. Mark the danger points", refTable(["Look for", "Why it matters"], DG_DANGERS), "Write these on your list before you pick up a screwdriver.")}
    <section class="section"><div class="grid grid-2">
      <section class="card"><div class="card-head"><h3>6. Make your photos the tutorial</h3></div>${refList(DG_PHOTOS)}</section>
      <section class="card"><div class="card-head"><h3>If a part won't lift</h3></div><p class="kit-note">Stop. There's usually a hidden screw, a hook, or a part above it that you missed. Go back to the drawing before you use any force.</p></section>
    </div></section>
    ${refSection("7. Test each section as you rebuild", refTable(["After refitting", "Test"], DG_TESTS), "If a test fails, the fault is most likely in the section you just fitted.")}
    <div class="callout info"><b>Keep track of it here</b><span>Pick “Any mechanical watch” from the menu at the top. Its steps follow this same order, and you can add your own photos and notes to each one.</span></div>
  </div>`;

  views.outside = () => `<div class="page">
    <header class="page-head">
      <div class="eyebrow">${icon("timer")} The whole watch</div>
      <h1>Case, dial, hands &amp; band</h1>
      <p class="lede">Everything outside the movement: what each part is, what to measure and where to buy it. For the inside, use the watch guides.</p>
    </header>
    <div class="grid grid-2 top">
      ${figure("imgs/whole-watch.svg", "Every part of a watch", "Click to enlarge.", false)}
      <div style="display:flex;flex-direction:column;gap:24px">${figure("imgs/whole-watch-measure.svg", "What to measure", "Calipers that read to 0.01 mm make this much easier.", false)}
        <div class="callout info"><b>Start with the movement</b><span>The case, dial, hands and stem all have to fit it. Find its number before you buy anything.</span></div></div>
    </div>
    ${refSection("Each part, and how to get the right one", `<div class="grid grid-2">${OUTER_PARTS.map((p) => `<section class="card"><div class="card-head"><h3>${esc(p.name)}</h3></div><p class="kit-note">${esc(p.what)}</p>
      <dl class="kit-notes"><div><dt>Measure</dt><dd>${esc(p.measure)}</dd></div><div><dt>Buy</dt><dd>${esc(p.buy)}</dd></div></dl></section>`).join("")}</div>`)}
    ${refSection("What fits your watch", refTable(["Movement", "Dial and case", "Hand hole sizes"], OUTER_FIT), "Checked in December 2026. Sellers make mistakes, so compare with your own measurements too.")}
    ${refSection("Building a watch? Choose in this order", refCards(OUTER_ORDER, 3, true))}
    ${refSection("Where to buy", `<div class="grid grid-3">${OUTER_SHOPS.map((x) => `<section class="card"><div class="card-head"><h3>${esc(x.name)}</h3></div>
      <div class="head-meta"><span class="status todo">${esc(x.use)}</span></div><p class="kit-note">${esc(x.why)}</p><a class="kit-link" href="${x.url}" target="_blank" rel="noopener">Open ${esc(x.name)}</a></section>`).join("")}</div>`, "These links open websites, so you need to be online.")}
    <section class="card"><div class="card-head"><h3>Older and broken watches</h3></div>${refList(OUTER_OLD)}</section>
    <div class="callout warn"><b>Water resistance</b><span>Once you've opened a watch, don't trust it near water until it has new gaskets and has passed a pressure test.</span></div>
    <div class="callout warn"><b>Old glowing dials and hands</b><span>Glowing paint from before about 1970 may contain radium. Don't scrape, sand or brush it, and don't breathe in any dust.</span></div>
  </div>`;

  const money = (n) => "$" + n.toFixed(2);
  views.supplies = () => {
    const kitCard = (g) => {
      const sum = g.items.reduce((a, x) => a + (x.price || 0), 0);
      return `<section class="card">
        <div class="card-head"><h3>${esc(g.title)}</h3>${sum ? `<span class="card-sub">${esc(g.shop)} · ${money(sum)}</span>` : ""}</div>
        <ul class="checklist">${g.items.map((x) => `<li><div class="check-item kit-item ${state.kit[x.id] ? "checked" : ""}" role="checkbox" tabindex="0" aria-checked="${!!state.kit[x.id]}" data-kit="${x.id}">
          <span class="check-box">${icon("check")}</span>
          <span class="kit-body"><span class="kit-name">${esc(x.name)}</span><span class="kit-why">${esc(x.why)}</span></span>
          ${x.price ? `<span class="kit-price">${money(x.price)}</span>` : ""}</div></li>`).join("")}</ul>
        ${g.items.filter((x) => x.url).map((x) => `<a class="kit-link" href="${x.url}" target="_blank" rel="noopener">View on ${esc(g.shop)}</a>`).join("")}
        ${g.notes ? `<dl class="kit-notes">${g.notes.map((n) => `<div><dt>${esc(n[0])}</dt><dd>${esc(n[1])}</dd></div>`).join("")}</dl>` : ""}
        ${g.tip ? `<p class="kit-why">${esc(g.tip)}</p>` : ""}</section>`;
    };
    const total = KIT.flatMap((g) => g.items).reduce((a, x) => a + (x.price || 0), 0);
    return `<div class="page">
      <header class="page-head">
        <div class="eyebrow">${icon("toolbox")} Reference</div>
        <h1>Tools &amp; supplies</h1>
        <p class="lede">A lean kit for cleaning and oiling your first movement. It covers every watch in this guide, and assumes you already have screwdrivers, tweezers, a movement holder and an ultrasonic cleaner.</p>
      </header>
      <section class="section">
        <div class="section-head"><h2>Starter kit</h2><p id="kitCount"></p></div>
        <div class="grid grid-2">${KIT.map(kitCard).join("")}</div>
        <p class="card-sub">The kit costs <b>${money(total)}</b> before shipping and tax. Prices on this page were checked in December 2026.</p>
      </section>
      <section class="section">
        <div class="section-head"><h2>Magnification for both eyes</h2></div>
        <p class="kit-note">A loupe covers one eye, so you lose most of your depth perception. These options use both eyes. Working distance is the gap between the lens and the watch, which is where your tools have to fit.</p>
        <div class="grid grid-3">${MAGNIFIERS.map((m) => `<section class="card"><div class="card-head"><h3>${esc(m.name)}</h3></div>
          <div class="head-meta">${m.pick ? `<span class="status doing">${esc(m.pick)}</span>` : ""}<span class="status todo">${esc(m.power)}</span><span class="status todo">${esc(m.price)}</span></div>
          <p class="kit-note">${esc(m.why)}</p></section>`).join("")}</div>
        <div class="callout info"><b>Before spending more</b>Digital microscopes with a single camera and screen show a flat picture, so they don't bring depth back. Look for “stereo” with two eyepieces.</div>
      </section>
      <section class="section">
        <div class="section-head"><h2>What can wait</h2></div>
        <section class="card table-wrap"><table class="tbl"><thead><tr><th>Item</th><th>Price</th><th>When you need it</th></tr></thead>
          <tbody>${BUY_LATER.map((r) => `<tr><td style="color:var(--text)">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></section>
      </section>
      <div class="callout warn"><b>Fire safety</b><span>Naphtha and alcohol are flammable. Never put either one in the ultrasonic. See <a href="#step/c1">Clean the parts</a> for the full process.</span></div>
    </div>`;
  };

  function wireSupplies() {
    const all = KIT.flatMap((g) => g.items);
    const count = () => { $("#kitCount").textContent = `${all.filter((x) => state.kit[x.id]).length} of ${all.length} ticked off`; };
    const toggle = (el) => {
      const id = el.dataset.kit;
      if (state.kit[id]) delete state.kit[id]; else state.kit[id] = true;
      el.classList.toggle("checked", !!state.kit[id]);
      el.setAttribute("aria-checked", !!state.kit[id]);
      save(); count();
    };
    $$("[data-kit]").forEach((el) => {
      el.addEventListener("click", (e) => { if (!e.target.closest(".term-i")) toggle(el); });
      el.addEventListener("keydown", (e) => { if (e.target === el && (e.key === " " || e.key === "Enter")) { e.preventDefault(); toggle(el); } });
    });
    count();
  }

  views.specs = () => `<div class="page">
    <header class="page-head">
      <div class="eyebrow">${icon("ruler")} Reference</div>
      <h1>Specifications</h1>
    </header>
    <div class="grid grid-2">
      <section class="card table-wrap"><table class="tbl"><tbody>${SPECS.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></section>
      ${figure(...WATCH.specsFig)}
    </div>
    ${SCREWS ? `<section class="section">
      <div class="section-head"><h2>Which screw goes where</h2></div>
      <section class="card table-wrap"><table class="tbl"><thead><tr><th>Holds</th><th>How many</th><th>Type</th></tr></thead>
        <tbody>${SCREWS.map((r) => `<tr><td style="color:var(--text)">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></section>
      <p class="card-sub">Screws of the same type are interchangeable. The rotor's screw stays in its bearing.</p>
    </section>` : ""}
    <p class="footer-note">${esc(WATCH.specsNote)}</p>
  </div>`;

  views.step = (id) => {
    const i = stepIndex(id);
    if (i < 0) return views.overview();
    const s = STEPS[i];
    const ph = phaseOf(s.phase);
    const inPhase = stepsIn(s.phase);
    const checks = state.checks[s.id] || [];
    const prev = STEPS[i - 1], next = STEPS[i + 1];
    const n = checksDone(s);
    const partsLabel = s.phase === "re" ? "Parts going back in" : s.phase === "dis" ? "Parts coming out" : "Parts involved";

    return `<div class="page">
      <header class="page-head">
        <div class="step-top">
          <div style="display:flex;flex-direction:column;gap:12px;min-width:0">
            <div class="eyebrow">${icon(PHASE_ICON[s.phase])} ${esc(ph.name)} <span class="sep">/</span> Step ${inPhase.indexOf(s) + 1} of ${inPhase.length}</div>
            <h1>${esc(s.title)}</h1>
          </div>
          <div class="step-top-nav">
            ${prev ? `<a class="btn btn-secondary icon-only" href="#step/${prev.id}" title="Previous: ${esc(prev.title)}" aria-label="Previous step">${icon("left")}</a>` : ""}
            ${next ? `<a class="btn btn-secondary icon-only" href="#step/${next.id}" title="Next: ${esc(next.title)}" aria-label="Next step">${icon("right")}</a>` : ""}
          </div>
        </div>
        <p class="lede">${esc(s.summary)}</p>
        <div class="head-meta" id="stepStatus">${stepStatus(s)}${s.optional ? '<span class="status todo">Optional</span>' : ""}</div>
      </header>

      <div class="work">
        <section class="card viewer" id="viewer" aria-label="Photos"></section>

        <div class="work-side">
          ${s.cautions && s.cautions.length ? `<section class="card warn tight">
            <div class="card-head"><div class="card-icon warn">${icon("alert")}</div><h3>Watch out</h3></div>
            <ul class="warn-list">${s.cautions.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></section>` : ""}

          <section class="card checklist-card">
            <div class="card-head"><div class="card-icon accent">${icon("list")}</div><h3>Checklist</h3></div>
            <div class="checklist-progress"><div class="bar"><div class="bar-fill" id="chkBar" style="width:${(n / s.actions.length) * 100}%"></div></div><span id="chkCount">${n} of ${s.actions.length}</span></div>
            <ul class="checklist" id="checklist">
              ${s.actions.map((a, k) => `<li><div class="check-item ${checks[k] ? "checked" : ""}" role="checkbox" tabindex="0" aria-checked="${!!checks[k]}" data-k="${k}">
                <span class="check-box">${icon("check")}</span><span class="check-text">${esc(a)}</span></div></li>`).join("")}
            </ul>
            <div class="checklist-foot" id="chkFoot"></div>
          </section>

          ${s.lube ? `<section class="card info tight">
            <div class="card-head"><div class="card-icon info">${icon("drop")}</div><h3>Lubrication</h3></div>
            <p class="lube-text">${esc(s.lube)}</p></section>` : ""}
        </div>
      </div>

      <div class="grid ${s.learn ? "grid-2" : ""}">
        ${s.learn ? `<section class="card"><div class="card-head"><div class="card-icon accent">${icon("bulb")}</div><h3>Understand it</h3></div><div class="prose">${s.learn}</div></section>` : ""}
        ${(s.tools || (s.parts || []).length) ? `<div style="display:flex;flex-direction:column;gap:24px">
          ${s.tools ? `<section class="card"><div class="card-head"><div class="card-icon">${icon("tool")}</div><h3>Tools you'll need</h3></div><div class="chips">${s.tools.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></section>` : ""}
          ${(s.parts || []).length ? `<section class="card"><div class="card-head"><div class="card-icon">${icon("parts")}</div><h3>${partsLabel}</h3><span class="card-sub">Click for details</span></div><div class="chips no-terms">${s.parts.map(partChip).join("")}</div></section>` : ""}
        </div>` : ""}
      </div>

      <section class="card">
        <div class="card-head"><div class="card-icon">${icon("note")}</div><h3>Your notes</h3><span class="saved" id="saved">Saved</span></div>
        <textarea class="notes" id="notes" aria-label="Notes for this step" placeholder="Screw counts, observations, anything to remember for reassembly. Saved automatically.">${esc(state.notes[s.id] || "")}</textarea>
      </section>

      <nav class="pager" aria-label="Step navigation">
        ${prev ? `<a href="#step/${prev.id}"><span>${icon("arrowL", "sm")} Previous step</span><b>${esc(prev.title)}</b></a>` : `<a href="#overview"><span>${icon("arrowL", "sm")} Back to</span><b>Start here</b></a>`}
        ${next ? `<a class="next" href="#step/${next.id}"><span>Next step ${icon("arrowR", "sm")}</span><b>${esc(next.title)}</b></a>` : ""}
      </nav>
    </div>`;
  };

  /* ================= Step wiring ================= */
  let gallery = [];
  let galIdx = 0;

  function renderChecklistFoot(s) {
    const i = stepIndex(s.id);
    const next = STEPS[i + 1];
    const foot = $("#chkFoot"); if (!foot) return;
    if (isDone(s.id)) {
      foot.innerHTML = `<div class="row">
          <button class="btn btn-secondary" id="undoBtn">${icon("undo")} Mark incomplete</button>
          ${next ? `<a class="btn btn-primary" href="#step/${next.id}">Next step ${icon("arrowR")}</a>` : `<a class="btn btn-primary" href="#overview">Finish ${icon("check")}</a>`}
        </div>`;
      $("#undoBtn").onclick = () => setDone(s.id, false);
    } else {
      foot.innerHTML = `<button class="btn btn-primary btn-lg btn-block" id="doneBtn">${icon("check")} Mark step complete</button>
        <p class="hint">Or tick every item above. Press <kbd>D</kbd> as a shortcut.</p>`;
      $("#doneBtn").onclick = () => setDone(s.id, true);
    }
    $("#stepStatus").innerHTML = stepStatus(s) + (s.optional ? '<span class="status todo">Optional</span>' : "");
  }

  async function wireStep(id) {
    const s = STEPS[stepIndex(id)];
    if (!s) return;
    renderChecklistFoot(s);

    const toggle = (el) => {
      const k = +el.dataset.k;
      const arr = state.checks[s.id] = state.checks[s.id] || [];
      arr[k] = !arr[k];
      el.classList.toggle("checked", !!arr[k]);
      el.setAttribute("aria-checked", !!arr[k]);
      const n = checksDone(s);
      $("#chkCount").textContent = `${n} of ${s.actions.length}`;
      $("#chkBar").style.width = (n / s.actions.length) * 100 + "%";
      save();
      if (n === s.actions.length && !isDone(s.id)) setDone(s.id, true, true);
      else renderChecklistFoot(s);
    };
    $("#checklist").addEventListener("click", (e) => {
      if (e.target.closest(".term-i")) return;
      const el = e.target.closest(".check-item"); if (el) toggle(el);
    });
    $("#checklist").addEventListener("keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && e.target.classList.contains("check-item")) { e.preventDefault(); toggle(e.target); }
    });

    let t;
    $("#notes").addEventListener("input", (e) => {
      clearTimeout(t);
      t = setTimeout(() => {
        state.notes[s.id] = e.target.value; save();
        const sv = $("#saved"); if (sv) { sv.classList.add("show"); setTimeout(() => sv.classList.remove("show"), 1200); }
      }, 350);
    });

    await loadGallery(s);
  }

  async function loadGallery(s, select = 0) {
    freeUrls();
    const mine = await DB.list(s.id);
    gallery = (s.images || []).map((im) => ({ src: im.src, caption: im.caption, diagram: im.diagram }))
      .concat(mine.map((m, k) => {
        const u = URL.createObjectURL(m.blob); objectUrls.push(u);
        return { src: u, caption: `Your photo ${k + 1} · added ${new Date(m.ts).toLocaleDateString()}`, mine: m.id };
      }));
    galIdx = Math.max(0, Math.min(select, gallery.length - 1));
    renderViewer(s);
  }

  function renderViewer(s) {
    const v = $("#viewer"); if (!v) return;
    const input = `<input type="file" accept="image/*" multiple hidden id="photoInput">`;
    if (!gallery.length) {
      v.innerHTML = `<div class="empty">
        <div class="card-icon">${icon("camera", "lg")}</div>
        <h3>No photo for this step yet</h3>
        <p>Photograph your own movement at this stage. It becomes your personal reference for reassembly.</p>
        <label class="btn btn-secondary" for="photoInput">${icon("plus")} Add a photo</label>${input}</div>`;
    } else {
      const g = gallery[galIdx];
      const many = gallery.length > 1;
      v.innerHTML = `
        <div class="viewer-stage ${g.diagram ? "diagram" : ""}" id="stage" title="Click to enlarge">
          <img src="${g.src}" alt="${esc(g.caption)}">
          ${many ? `<span class="viewer-count">${galIdx + 1} / ${gallery.length}</span>
            <button class="viewer-arrow prev" data-go="-1" aria-label="Previous photo">${icon("left")}</button>
            <button class="viewer-arrow next" data-go="1" aria-label="Next photo">${icon("right")}</button>` : ""}
          <span class="viewer-zoom">${icon("zoom", "sm")} Click to enlarge</span>
        </div>
        <div class="viewer-caption">${esc(g.caption)}</div>
        <div class="viewer-foot">
          <div class="viewer-foot-head">
            <span>${gallery.length} picture${many ? "s" : ""}</span>
            <div style="display:flex;gap:8px">
              ${g.mine ? `<button class="btn btn-ghost btn-sm" id="delPhoto">${icon("trash", "sm")} Delete this photo</button>` : ""}
              <label class="btn btn-secondary btn-sm" for="photoInput">${icon("plus", "sm")} Add your photo</label>${input}
            </div>
          </div>
          ${many ? `<div class="thumbs">${gallery.map((x, k) => `<button class="thumb ${x.diagram ? "diagram" : ""} ${k === galIdx ? "active" : ""}" data-k="${k}" aria-label="Show photo ${k + 1}"><img src="${x.src}" alt="">${x.mine ? '<span class="mine">YOURS</span>' : ""}</button>`).join("")}</div>` : ""}
        </div>`;
      $("#stage").onclick = (e) => {
        const go = e.target.closest("[data-go]");
        if (go) { e.stopPropagation(); galIdx = (galIdx + +go.dataset.go + gallery.length) % gallery.length; renderViewer(s); return; }
        openLightbox(gallery, galIdx);
      };
      $$(".thumb", v).forEach((b) => b.onclick = () => { galIdx = +b.dataset.k; renderViewer(s); });
      const del = $("#delPhoto");
      if (del) del.onclick = async () => {
        const ok = await confirmDialog({ title: "Delete this photo?", message: "It will be removed from this step permanently. This can't be undone.", confirmLabel: "Delete photo" });
        if (ok) { await DB.del(g.mine); await loadGallery(s, galIdx - 1); toast("Photo deleted"); }
      };
    }
    $("#photoInput").onchange = async (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      try {
        for (const f of files) await DB.add(s.id, f);
        toast(`Saved ${files.length} photo${files.length > 1 ? "s" : ""}`);
        await loadGallery(s, gallery.length);
      } catch (err) {
        dialog({ title: "Couldn't save the photo", message: "This browser isn't allowing local photo storage for files opened from disk. Try opening the guide in Chrome or Firefox.", tone: "danger", iconName: "alert" });
      }
    };
  }

  function setDone(id, val, auto) {
    if (val) state.done[id] = Date.now(); else delete state.done[id];
    save();
    refreshChrome();
    const s = STEPS[stepIndex(id)];
    if ($("#chkFoot")) renderChecklistFoot(s);
    if (val) {
      const ph = stepsIn(s.phase);
      if (ph.every((x) => isDone(x.id))) toast(`${phaseOf(s.phase).name} complete!`);
      else toast(auto ? "All items ticked: step complete" : "Step complete");
    }
  }

  /* ================= Router ================= */
  function route() {
    const [view, arg] = currentRoute();
    hideTermPop();
    closeSidebar();
    const main = $("#main");
    main.innerHTML = (views[view] || views.overview)(arg);
    renderSidebar();
    markTerms(main, { skip: view === "terms" ? TERMS.map((t) => t.id) : [] });
    window.scrollTo(0, 0);
    if (view === "step") wireStep(arg);
    if (view === "supplies") wireSupplies();
    if (view === "parts" || view === "terms" || view === "faults") {
      $("#search").addEventListener("input", (e) => {
        const q = e.target.value.trim().toLowerCase();
        let any = false;
        $$("#list [data-text]").forEach((c) => { const on = !q || c.dataset.text.includes(q); c.style.display = on ? "" : "none"; any = any || on; });
        $$("#list [data-group]").forEach((sec) => { sec.style.display = $$("[data-text]", sec).some((c) => c.style.display !== "none") ? "" : "none"; });
        $("#noResults").hidden = any;
      });
    }
    if (view === "how") {
      $$(".flow-node").forEach((b) => b.addEventListener("click", () => {
        $$(".flow-node").forEach((x) => x.classList.toggle("sel", x.dataset.flow === b.dataset.flow));
        const d = $("#flowDetail");
        d.innerHTML = partHTML(b.dataset.flow, true);
        markTerms(d, { skip: Object.keys(TERM_BY_ID).filter((k) => TERM_BY_ID[k].part === b.dataset.flow) });
      }));
    }
  }

  /* ================= Part details ================= */
  function partHTML(id, inline) {
    const p = PARTS[id];
    const used = STEPS.filter((s) => (s.parts || []).includes(id));
    return `<div class="modal-eyebrow">${esc(p.group)}</div>
      <h2>${esc(p.name)}</h2>
      <p style="color:var(--text-2)">${esc(p.desc)}</p>
      ${partsOut().has(id) ? `<div><span class="status doing">${icon("tray")} Currently in your parts tray</span></div>` : ""}
      ${p.note ? `<div class="callout warn"><b>Watch out</b>${esc(p.note)}</div>` : ""}
      ${p.lube ? `<div class="callout info"><b>Lubrication</b>${esc(p.lube)}</div>` : ""}
      ${used.length && !inline ? `<div><div class="pop-label" style="margin-bottom:8px">Appears in these steps</div><div class="step-links">${used.map((s) => `<a href="#step/${s.id}">${icon(PHASE_ICON[s.phase], "sm")} ${esc(s.title)}</a>`).join("")}</div></div>` : ""}`;
  }
  function openPart(id) {
    if (!PARTS[id]) return;
    hideTermPop();
    openModal(partHTML(id));
    // don't define the part's own term inside its own card
    $$("#modalBody .term-i").forEach((b) => { if (TERM_BY_ID[b.dataset.term].part === id) b.closest(".term").replaceWith(b.closest(".term").firstChild); });
  }

  /* ================= Lightbox ================= */
  const lb = { items: [], i: 0, scale: 1, x: 0, y: 0 };
  function openLightbox(items, i) { lb.items = items; lb.i = Math.max(0, i); $("#lightbox").hidden = false; showLb(); }
  function closeLightbox() { $("#lightbox").hidden = true; }
  function showLb() {
    const it = lb.items[lb.i];
    lb.scale = 1; lb.x = 0; lb.y = 0; applyLb();
    $("#lbImg").src = it.src; $("#lbCaption").textContent = it.caption || "";
    const many = lb.items.length > 1;
    $("#lbPrev").hidden = $("#lbNext").hidden = !many;
    $("#lbCounter").textContent = many ? `${lb.i + 1} of ${lb.items.length}` : "";
  }
  function applyLb() {
    $("#lbImg").style.transform = `translate(${lb.x}px, ${lb.y}px) scale(${lb.scale})`;
    $("#lbStage").classList.toggle("zoomed", lb.scale > 1);
  }
  function zoomAt(cx, cy, ns) {
    const r = $("#lbImg").getBoundingClientRect();
    const px = (cx - r.left) / lb.scale, py = (cy - r.top) / lb.scale;
    ns = Math.max(1, Math.min(6, ns));
    lb.x += px * (lb.scale - ns); lb.y += py * (lb.scale - ns); lb.scale = ns;
    if (lb.scale === 1) { lb.x = 0; lb.y = 0; }
    applyLb();
  }
  const lbStep = (d) => { lb.i = (lb.i + d + lb.items.length) % lb.items.length; showLb(); };
  (function wireLightbox() {
    const stage = $("#lbStage");
    let drag = null, moved = false;
    stage.addEventListener("wheel", (e) => { e.preventDefault(); zoomAt(e.clientX, e.clientY, lb.scale * (e.deltaY < 0 ? 1.2 : 1 / 1.2)); }, { passive: false });
    stage.addEventListener("mousedown", (e) => { if (e.target.id !== "lbImg") return; drag = { x: e.clientX, y: e.clientY, ox: lb.x, oy: lb.y }; moved = false; e.preventDefault(); });
    window.addEventListener("mousemove", (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (lb.scale > 1 && moved) { stage.classList.add("dragging"); lb.x = drag.ox + dx; lb.y = drag.oy + dy; applyLb(); }
    });
    window.addEventListener("mouseup", (e) => {
      if (!drag) return;
      stage.classList.remove("dragging");
      if (!moved) zoomAt(e.clientX, e.clientY, lb.scale > 1 ? 1 : 2.5);
      drag = null;
    });
    stage.addEventListener("click", (e) => { if (e.target === stage) closeLightbox(); });
    $("#lbClose").onclick = closeLightbox;
    $("#lbPrev").onclick = () => lbStep(-1);
    $("#lbNext").onclick = () => lbStep(1);
  })();

  /* ================= Panels: sidebar, tray, settings ================= */
  const scrim = $("#scrim");
  const syncScrim = () => { scrim.hidden = !($("#tray").classList.contains("open") || $("#sidebar").classList.contains("open")); };
  function toggleTray(open) {
    const tray = $("#tray");
    const o = open ?? !tray.classList.contains("open");
    tray.classList.toggle("open", o);
    tray.setAttribute("aria-hidden", !o);
    $("#trayBtn").setAttribute("aria-expanded", o);
    if (o) { closeSidebar(); closeSettings(); }
    syncScrim();
  }
  function closeSidebar() { $("#sidebar").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); syncScrim(); }
  function closeSettings() {
    [["#displayMenu", "#displayBtn"], ["#watchMenu", "#watchBtn"]].forEach(([m, b]) => { $(m).hidden = true; $(b).setAttribute("aria-expanded", "false"); });
  }

  /* Watch picker. Reloading on a switch rebuilds every page from the new watch's data. */
  document.title = `${WATCH.name} Workbench Guide`;
  $("#watchName").textContent = WATCH.name;
  function renderWatchMenu() {
    $("#watchMenu").innerHTML = `<div class="pop-label">Select a watch</div>` + MOVEMENTS.map((m) => {
      const done = m === WATCH ? state.done : progressOf(readStore(progressKey(m.id))).done;
      const n = m.STEPS.filter((s) => done[s.id]).length;
      return `<button class="watch-opt ${m === WATCH ? "on" : ""}" data-watch="${m.id}" ${m === WATCH ? 'aria-current="true"' : ""}>
        <span class="watch-opt-text"><b>${esc(m.fullName)}</b><span>${esc(m.tagline)}</span><span>${n} of ${m.STEPS.length} steps done</span></span>${m === WATCH ? icon("check") : ""}</button>`;
    }).join("") + `<p class="pop-help">Each watch keeps its own progress, notes and photos.</p>`;
  }
  $("#watchBtn").onclick = (e) => {
    e.stopPropagation();
    const open = $("#watchMenu").hidden;
    closeSettings(); hideTermPop();
    if (!open) return;
    renderWatchMenu();
    $("#watchMenu").hidden = false;
    $("#watchBtn").setAttribute("aria-expanded", "true");
  };
  $("#watchMenu").addEventListener("click", (e) => {
    e.stopPropagation();
    const b = e.target.closest("[data-watch]"); if (!b) return;
    if (b.dataset.watch === WATCH.id) return closeSettings();
    const notes = $("#notes"), [view, arg] = currentRoute();
    if (notes && view === "step") { state.notes[arg] = notes.value; save(); }
    try { localStorage.setItem(WATCH_KEY, b.dataset.watch); }
    catch (err) {
      closeSettings();
      dialog({ title: "Couldn't switch watches", message: "This browser isn't allowing the guide to save its settings. Try opening it in Chrome or Firefox.", tone: "danger", iconName: "alert" });
      return;
    }
    if (view === "step") history.replaceState(null, "", "#overview");
    location.reload();
  });

  $("#menuBtn").innerHTML = `${icon("menu")}<span class="btn-label">Menu</span>`;
  $(".brand-logo").innerHTML = icon("logo");
  hydrateIcons();

  $("#trayBtn").onclick = () => toggleTray();
  $("#trayClose").onclick = () => toggleTray(false);
  scrim.onclick = () => { toggleTray(false); closeSidebar(); };
  $("#menuBtn").onclick = () => {
    const o = !$("#sidebar").classList.contains("open");
    $("#sidebar").classList.toggle("open", o); $("#menuBtn").setAttribute("aria-expanded", o);
    if (o) toggleTray(false);
    syncScrim();
  };
  $("#displayBtn").onclick = (e) => {
    e.stopPropagation();
    const open = $("#displayMenu").hidden;
    closeSettings();
    $("#displayMenu").hidden = !open;
    $("#displayBtn").setAttribute("aria-expanded", open);
  };
  $("#displayMenu").addEventListener("click", (e) => e.stopPropagation());

  function applyPrefs() {
    document.documentElement.classList.toggle("light", state.theme === "light");
    document.documentElement.classList.toggle("big", !!state.big);
    $$("[data-theme]").forEach((b) => b.classList.toggle("on", b.dataset.theme === state.theme));
    $$("[data-size]").forEach((b) => b.classList.toggle("on", (b.dataset.size === "big") === !!state.big));
  }
  $$("[data-theme]").forEach((b) => b.onclick = () => { state.theme = b.dataset.theme; save(); applyPrefs(); });
  $$("[data-size]").forEach((b) => b.onclick = () => { state.big = b.dataset.size === "big"; save(); applyPrefs(); });

  $("#resetBtn").onclick = async () => {
    closeSettings();
    const ok = await confirmDialog({
      title: `Reset ${WATCH.name} progress?`,
      message: "This clears every completed step, checklist tick, note and photo for this watch. Your other watches, theme, text size and supplies list are kept. This can't be undone.",
      confirmLabel: "Reset this watch"
    });
    if (!ok) return;
    state = Object.assign(freshState(), { kit: state.kit, theme: state.theme, big: state.big });
    save(); await DB.clear(); refreshChrome(); route(); toast("Progress reset");
  };

  /* ================= Global events ================= */
  document.addEventListener("click", (e) => {
    const ti = e.target.closest(".term-i[data-term]");
    if (ti) { e.preventDefault(); e.stopPropagation(); showTermPop(ti); return; }
    if (!e.target.closest(".term-pop")) hideTermPop();
    closeSettings();

    const op = e.target.closest("[data-open-part]");
    if (op) { openPart(op.dataset.openPart); return; }
    const ph = e.target.closest(".phase-head");
    if (ph) {
      const id = ph.parentElement.dataset.phase;
      openPhases.has(id) ? openPhases.delete(id) : openPhases.add(id);
      ph.parentElement.classList.toggle("open", openPhases.has(id));
      ph.setAttribute("aria-expanded", openPhases.has(id));
      return;
    }
    const p = e.target.closest("[data-part]");
    if (p && !e.target.closest(".flow-node")) { openPart(p.dataset.part); return; }
    const z = e.target.closest("[data-zoom]");
    if (z) {
      const all = $$("#main [data-zoom]");
      const seen = []; const items = [];
      all.forEach((el) => { if (!seen.includes(el.dataset.zoom)) { seen.push(el.dataset.zoom); items.push({ src: el.dataset.zoom, caption: el.dataset.cap }); } });
      openLightbox(items, seen.indexOf(z.dataset.zoom));
      return;
    }
    if (e.target.closest("#modal a")) closeModal(false);
  });
  $("#modalClose").onclick = () => closeModal(false);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(false); });
  window.addEventListener("resize", hideTermPop);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!termPop.hidden) return hideTermPop();
      if (!$("#lightbox").hidden) return closeLightbox();
      if (!$("#modal").hidden) return closeModal(false);
      closeSettings(); toggleTray(false); closeSidebar();
      return;
    }
    if (e.target.matches("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (!$("#lightbox").hidden) {
      if (e.key === "ArrowLeft") lbStep(-1);
      if (e.key === "ArrowRight") lbStep(1);
      return;
    }
    if (!$("#modal").hidden) return;
    const [view, arg] = currentRoute();
    if (e.key === "t" || e.key === "T") toggleTray();
    if (view === "step") {
      const i = stepIndex(arg);
      if (e.key === "ArrowRight" && STEPS[i + 1]) location.hash = "step/" + STEPS[i + 1].id;
      if (e.key === "ArrowLeft") location.hash = STEPS[i - 1] ? "step/" + STEPS[i - 1].id : "overview";
      if (e.key === "d" || e.key === "D") setDone(arg, !isDone(arg));
    }
  });

  window.addEventListener("hashchange", route);

  applyPrefs();
  refreshChrome();
  route();
})();
