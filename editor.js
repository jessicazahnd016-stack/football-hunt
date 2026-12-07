/* Content editor for museum staff (opens at #editor).
   Edits a hunt file, the museum objects file, or a translation of either. Works entirely in the browser:
   changes are kept on this device until you download the file and put it on the web server. */
(function () {
  "use strict";

  const TYPES = {
    choice: "Multiple choice", text: "Find the answer (typed)", order: "Put in order", estimate: "Estimate a number", story: "Decisions in a story",
    spot: "Spot the difference / tap the picture", scan: "Find and scan an object", photo: "Photo", photohunt: "Photo bingo", physical: "Mini game (outside the app)",
    reaction: "Reaction game (in the app)", design: "Design studio (kit)", draw: "Free sketch", huddle: "Team huddle", write: "Write"
  };
  const F = (k, label, t, extra) => Object.assign({ k, label, t }, extra || {});
  const OPEN = [F("checklist", "Team checklist before submitting (one item per line)", "lines", { tr: 1 }), F("label", "Question for the written answer", "line", { tr: 1 }),
    F("minWords", "Minimum number of words", "num"), F("button", "Button text (optional)", "line", { tr: 1 })];
  const TASK_FIELDS = {
    choice: [F("options", "Answers", "options")],
    text: [F("label", "Label above the answer box", "line", { tr: 1 }), F("accept", "Accepted answers, one per line (capitals and accents are ignored)", "lines", { tr: 1 }), F("inputmode", "Keyboard", "select", { opts: ["text", "numeric"] })],
    order: [F("label", "Instruction above the list", "line", { tr: 1 }), F("items", "Items in the CORRECT order, one per line (the app shuffles them)", "lines", { tr: 1, keepCount: 1 })],
    estimate: [F("label", "What to estimate", "line", { tr: 1 }), F("unit", "Unit", "line", { tr: 1 }), F("answer", "Correct answer", "num"), F("tolerance", "Accepted margin (±)", "num"),
      F("min", "Slider minimum", "num"), F("max", "Slider maximum", "num"), F("step", "Step", "num"), F("start", "Starting value", "num")],
    story: [F("nodes", "Story", "story")],
    spot: [F("images", "Pictures. Two: original first, changed second. One: students compare it with the real object", "images"), F("labels", "Picture captions, one per line", "lines", { tr: 1 }),
      F("spots", "Differences: tap the last picture to add one", "spots"), F("need", "How many must be found (empty = all)", "num")],
    scan: [F("object", "Object to find", "object")],
    photo: OPEN.concat([F("reveal.image", "Answer picture (optional): shows the correct object after the photo", "image"), F("reveal.text", "Answer text", "area", { tr: 1 }), F("reveal.retry", "Clue if they found the wrong object", "line", { tr: 1 })]),
    photohunt: [F("items", "Bingo squares, one per line", "lines", { tr: 1, keepCount: 1 }), F("need", "Photos needed", "num")].concat(OPEN),
    physical: [F("counter", "Counter name (optional)", "line", { tr: 1 }), F("target", "Counter target (optional)", "num"), F("seconds", "Timer in seconds (optional)", "num"),
      F("record", "Results the team fills in, one per line", "lines", { tr: 1, keepCount: 1 }), F("staffCheck", "Museum staff must confirm with the staff code", "bool")].concat(OPEN),
    reaction: [F("rounds", "Rounds", "num")],
    design: [F("template", "Template", "select", { opts: ["kit"] })].concat(OPEN),
    draw: OPEN,
    huddle: [F("minSeconds", "Minimum discussion time in seconds", "num"), F("prompts", "Discussion prompts, one per line", "lines", { tr: 1 })].concat(OPEN),
    write: OPEN
  };
  const TEMPLATES = {
    choice: { type: "choice", options: [{ text: "The right answer", correct: true }, { text: "A tempting wrong answer", feedback: "A nudge that makes them look again" }, { text: "Another wrong answer", feedback: "Another nudge" }] },
    text: { type: "text", label: "Your answer", accept: ["answer"] },
    order: { type: "order", items: ["Oldest", "Middle", "Newest"] },
    estimate: { type: "estimate", label: "Your estimate", unit: "", min: 0, max: 100, step: 1, start: 50, answer: 40, tolerance: 5 },
    story: { type: "story", start: "start", nodes: { start: { text: "Describe the situation. What do they decide?", choices: [{ text: "A good decision", next: "win" }, { text: "A tempting but wrong decision", next: "oops" }] }, oops: { end: "retry", text: "Explain why this doesn't work." }, win: { end: "win", text: "Explain why this works." } } },
    spot: { type: "spot", images: ["media/kit-a.svg", "media/kit-b.svg"], labels: ["Original", "Tap the differences"], spots: [] },
    scan: { type: "scan", object: "" },
    photo: { type: "photo", checklist: ["No other visitors' faces are in the photo"], label: "Why did you choose this object?", minWords: 6 },
    photohunt: { type: "photohunt", items: ["Something old", "Something made of leather", "Something signed", "Something made by fans"], need: 3, checklist: ["No other visitors' faces are in the photos"], label: "Which photo surprised you most, and why?", minWords: 6 },
    physical: { type: "physical", target: 10, checklist: ["Everyone in the team had a turn"] },
    reaction: { type: "reaction", rounds: 5 },
    design: { type: "design", template: "kit", checklist: ["We used our design rules"], label: "Which rules did you use?", minWords: 6 },
    draw: { type: "draw", checklist: ["Everyone added something"], label: "What did you draw?", minWords: 5 },
    huddle: { type: "huddle", minSeconds: 90, prompts: ["A question to discuss", "Another question"], label: "What did your team agree on?", minWords: 12 },
    write: { type: "write", label: "Your answer", minWords: 10 }
  };
  const MISSION_TEMPLATES = {
    Scout: { title: "Scout's pick", zone: "Wherever you are", challenge: "You're the Scout. In 3 minutes, find the object that you think says the most about this theme. Stand next to it while a teammate takes your photo.", task: { type: "photo", checklist: ["The Scout is in the photo, next to the object"], label: "Why this object? Point to one detail.", minWords: 8 } },
    Analyst: { title: "Analyst's evidence", zone: "Wherever you are", challenge: "You're the Analyst. Find a label with a fact that surprised you. Photograph the label and explain how the object proves the fact.", task: { type: "photo", checklist: ["The label can be read in the photo"], label: "What's the fact, and how does the object prove it?", minWords: 10 } },
    Captain: { title: "Captain's call", zone: "Wherever you are", challenge: "You're the Captain. Ask every teammate which object so far was the most important. Listen to everyone, then make the final decision and explain it to the team.", task: { type: "write", checklist: ["I asked every teammate", "I explained my decision"], label: "Our most important object, and why (the Captain's decision)", minWords: 10 } },
    Reporter: { title: "Reporter's headline", zone: "Wherever you are", challenge: "You're the Reporter. Write a newspaper headline and one sentence about the most surprising thing your team has found so far. Read it out to your team.", task: { type: "write", label: "Headline and sentence", minWords: 10 } }
  };
  const NON_TEXT = new Set(["type", "follows", "pin", "only", "src", "image", "images", "object", "codes", "builtin", "template", "start", "next", "end", "inputmode", "accent",
    "staffCode", "staff", "sequential", "routes", "missionEvery", "role", "poster", "correct", "x", "y", "r", "need", "answer", "tolerance", "min", "max", "step", "minWords",
    "minSeconds", "seconds", "target", "rounds", "staffCheck", "levels", "zoom", "scale"]);

  let C, root;
  const E = { lang: "en", file: null, doc: null, base: null, objs: {}, objBase: {}, sel: "settings", status: "", confirmDel: false, saveTimer: 0 };

  /* ---------- helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const get = (o, path) => path.split(".").reduce((a, k) => (a == null ? undefined : a[k]), o);
  function set(o, path, v) {
    const ks = path.split("."); let cur = o;
    ks.slice(0, -1).forEach((k) => { if (!cur[k] || typeof cur[k] !== "object") cur[k] = {}; cur = cur[k]; });
    const last = ks[ks.length - 1];
    if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) delete cur[last]; else cur[last] = v;
  }
  const translating = () => E.lang !== C.config.defaultLanguage;
  const isObjects = () => E.file === "objects";
  const langLabel = (c) => (C.config.languages.find((l) => l.code === c) || { label: c }).label;
  const defLabel = () => langLabel(C.config.defaultLanguage);
  function textOnly(v, key) {
    if (typeof v === "string") return NON_TEXT.has(key) ? undefined : v;
    if (Array.isArray(v)) { if (NON_TEXT.has(key)) return undefined; const a = v.map((x) => textOnly(x)); return a.some((x) => x !== undefined) ? a.map((x) => (x === undefined ? {} : x)) : undefined; }
    if (v && typeof v === "object") {
      const o = {};
      for (const k of Object.keys(v)) {
        if (k === "id" && typeof v.id === "string") { o.id = v.id; continue; }
        if (k === "_staffNote" || NON_TEXT.has(k)) continue;
        const r = textOnly(v[k], k); if (r !== undefined) o[k] = r;
      }
      return Object.keys(o).some((k) => k !== "id") ? o : undefined;
    }
    return undefined;
  }
  const workKey = () => "museum-hunt:edit:" + E.lang + ":" + E.file;
  function changed() {
    clearTimeout(E.saveTimer);
    E.saveTimer = setTimeout(() => { C.store.set(workKey(), JSON.stringify(isObjects() ? E.objs : E.doc)); const s = root.querySelector("#ed-saved"); if (s) s.textContent = "Changes kept on this device."; refreshIssues(); }, 400);
  }
  const items = () => (E.doc ? E.doc.stations : []);
  const missions = () => (E.doc ? (E.doc.missions = E.doc.missions || []) : []);
  function current() {
    const m = /^([sm]):(\d+)$/.exec(E.sel); if (!m) return null;
    return (m[1] === "s" ? items() : missions())[+m[2]] || null;
  }
  function baseOf(item) {
    if (!E.base || !item) return null;
    return (E.base.stations || []).find((x) => x.id === item.id) || (E.base.missions || []).find((x) => x.id === item.id) || null;
  }
  function nextId(prefix) { const all = items().concat(missions()).map((x) => x.id); let n = 1; while (all.includes(prefix + n)) n++; return prefix + n; }

  /* ---------- loading ---------- */
  async function loadFile(file, lang, sel) {
    E.file = file; E.lang = lang; E.sel = "settings"; E.status = ""; E.confirmDel = false;
    C.store.set("museum-hunt:editor-last", JSON.stringify({ file, lang }));
    const work = C.store.get(workKey());
    if (file === "objects") {
      E.objBase = clone(C.baseObjects);
      const tr = translating() ? await C.tryJSON("hunts/" + lang + "/objects.json") : null;
      E.objs = work ? JSON.parse(work) : clone(tr ? C.merge(E.objBase, tr) : E.objBase);
      E.doc = null; E.base = null;
      E.sel = Object.keys(E.objs)[0] ? "o:" + Object.keys(E.objs)[0] : "settings";
    } else {
      const entry = C.huntIndex.find((x) => x.id === file);
      const base = entry ? clone(entry.h) : null;
      E.base = translating() ? base : null;
      if (work) E.doc = JSON.parse(work);
      else if (!base) E.doc = newHunt(file);
      else if (translating()) E.doc = clone(C.mergeHunt(base, await C.tryJSON("hunts/" + lang + "/" + file + ".json")));
      else E.doc = base;
      E.objs = clone(C.baseObjects);
    }
    if (work) E.status = "Restored the unsaved changes you made on this device.";
    if (sel) E.sel = sel;
    if (E.sel !== "settings" && !E.sel.startsWith("o:") && !current()) E.sel = "settings";
    render();
  }
  function newHunt(id) {
    return {
      id, title: "New hunt", subtitle: "One line that describes the theme", accent: "#F5C400", duration: "60–75 min",
      intro: "What the hunt is about, in two or three sentences.", bigQuestion: "The big question teams answer at the end.", staffCode: "WHISTLE", routes: 3, missionEvery: 3,
      stations: [{ id: "s1", title: "First challenge", zone: "Where in the museum", challenge: "The problem to solve.", task: clone(TEMPLATES.choice), hints: ["A first hint"], explain: "What students learn after solving it." }],
      missions: ["Scout", "Analyst", "Captain", "Reporter"].map((r, i) => Object.assign({ id: "m" + (i + 1), role: r }, clone(MISSION_TEMPLATES[r])))
    };
  }

  /* ---------- validation ---------- */
  function validate() {
    const out = []; if (isObjects()) return out;
    const d = E.doc, all = d.stations.concat(d.missions || []), ids = {};
    const add = (s, msg) => out.push({ sel: s, msg });
    all.forEach((s, idx) => {
      const sel = (idx < d.stations.length ? "s:" + idx : "m:" + (idx - d.stations.length));
      const name = '"' + (s.title || s.id) + '"';
      if (ids[s.id]) add(sel, name + ": the id " + s.id + " is used twice."); ids[s.id] = 1;
      if (!s.title) add(sel, (s.id) + ": missing title.");
      if (!s.challenge) add(sel, name + ": missing challenge text.");
      const tk = s.task || {};
      if (!TYPES[tk.type]) { add(sel, name + ": unknown task type."); return; }
      if (tk.type === "choice") { if ((tk.options || []).length < 2) add(sel, name + ": needs at least 2 answers."); if (!(tk.options || []).some((o) => o.correct)) add(sel, name + ": no answer is marked as correct."); }
      if (tk.type === "text" && !(tk.accept || []).length) add(sel, name + ": add at least one accepted answer.");
      if (tk.type === "order" && (tk.items || []).length < 2) add(sel, name + ": needs at least 2 items.");
      if (tk.type === "estimate") {
        if ([tk.min, tk.max, tk.answer, tk.tolerance].some((v) => typeof v !== "number")) add(sel, name + ": fill in minimum, maximum, answer and margin.");
        else if (tk.answer < tk.min || tk.answer > tk.max) add(sel, name + ": the answer is outside the slider range.");
      }
      if (tk.type === "story") {
        const nodes = tk.nodes || {};
        if (!nodes[tk.start || "start"]) add(sel, name + ": the first step doesn't exist.");
        if (!Object.values(nodes).some((n) => n.end === "win")) add(sel, name + ": the story needs at least one winning ending.");
        Object.entries(nodes).forEach(([k, n]) => {
          if (!n.end && !(n.choices || []).length) add(sel, name + ": step " + k + " has no choices.");
          (n.choices || []).forEach((c) => { if (!nodes[c.next]) add(sel, name + ": a choice in step " + k + " leads to a missing step."); });
        });
      }
      if (tk.type === "spot") { if (!(tk.images || []).length) add(sel, name + ": add a picture."); if (!(tk.spots || []).length) add(sel, name + ": add at least one difference."); }
      if (tk.type === "scan" && !(E.objs[tk.object] || C.baseObjects[tk.object])) add(sel, name + ": choose an object that exists in the objects file.");
      if (tk.type === "photohunt" && (tk.need || 0) > (tk.items || []).length) add(sel, name + ": more photos needed than squares.");
      if (tk.type === "huddle" && !tk.minSeconds) add(sel, name + ": set a discussion time.");
      if (s.follows && idx < d.stations.length) { const prev = d.stations[idx - 1]; if (!prev || prev.id !== s.follows) add(sel, name + ": “keep after” only works when it comes directly after that challenge in the list."); }
      if (translating()) {
        const b = baseOf(s); if (!b) { add(sel, name + ": this challenge isn't in the " + defLabel() + " file, so the translation will be ignored."); return; }
        [["options", "answers"], ["items", "items"], ["spots", "differences"], ["record", "results"]].forEach(([k, label]) => {
          const a = (tk[k] || []).length, c = ((b.task || {})[k] || []).length;
          if (a !== c) add(sel, name + ": the translation has " + a + " " + label + " but the " + defLabel() + " version has " + c + ". Keep the same number, in the same order.");
        });
      }
    });
    return out;
  }
  function refreshIssues() { const n = validate().length, b = root.querySelector("#ed-issues"); if (b) { b.textContent = n ? n + " problem" + (n > 1 ? "s" : "") : "No problems"; b.className = "chip " + (n ? "bad" : "ok"); } }

  /* ---------- rendering ---------- */
  function render() {
    const files = C.huntIndex.map((x) => [x.id, x.h.title]);
    if (E.file && E.file !== "objects" && !files.some((f) => f[0] === E.file)) files.push([E.file, (E.doc && E.doc.title) || E.file]);
    const nIssues = validate().length;
    root.innerHTML =
      '<div class="ed">' +
      '<div class="ed-top stack-sm"><div class="row between"><h1>Content editor</h1><button class="btn ghost" data-ed="close">Back to teachers\' page</button></div>' +
      '<p class="small muted">Edit challenges, answers, pictures, personal missions and translations. Changes stay on this device until you download the file and put it on the web server. Use “Test on this device” to try them first.</p>' +
      '<div class="ed-toolbar">' +
      '<label class="stack-sm"><span class="label">File</span><select id="ed-file">' + files.map(([id, title]) => '<option value="' + esc(id) + '"' + (id === E.file ? " selected" : "") + ">Hunt: " + esc(title) + "</option>").join("") +
      '<option value="objects"' + (isObjects() ? " selected" : "") + '>Museum objects (QR labels)</option><option value="__new">+ New hunt…</option></select></label>' +
      '<label class="stack-sm"><span class="label">Language</span><select id="ed-lang">' + C.config.languages.map((l) => '<option value="' + esc(l.code) + '"' + (l.code === E.lang ? " selected" : "") + ">" + esc(l.label) + (l.code === C.config.defaultLanguage ? " (main)" : " (translation)") + "</option>").join("") + "</select></label>" +
      '<div class="row">' + (isObjects() ? "" : '<button class="btn primary" data-ed="test">Test on this device</button>') +
      '<button class="btn ghost" data-ed="download">Download file</button><button class="btn ghost" data-ed="copy">Copy file</button>' +
      '<label class="btn ghost">Import file<input type="file" accept=".json,application/json" id="ed-import" hidden></label>' +
      '<button class="btn ghost" data-ed="revert">Discard my changes</button></div></div>' +
      '<div class="row small"><span id="ed-issues" class="chip ' + (nIssues ? "bad" : "ok") + '">' + (nIssues ? nIssues + " problem" + (nIssues > 1 ? "s" : "") : "No problems") + '</span><span class="muted">' + esc(savePathText()) + '</span><span class="muted" id="ed-saved">' + esc(E.status) + "</span></div>" +
      (translating() ? '<div class="draftbar">Translation mode: you only see the texts. The answers, pictures and order come from the ' + esc(defLabel()) + " file. The " + esc(defLabel()) + " text is shown under each field.</div>" : "") +
      (E.newHunt ? newHuntForm() : "") +
      "</div>" +
      '<div class="ed-body"><nav class="ed-nav" aria-label="Contents">' + navHTML() + '</nav><section class="ed-form stack" id="ed-form">' + formHTML() + "</section></div></div>";
  }
  function savePathText() {
    if (isObjects()) return "Save as: hunts/" + (translating() ? E.lang + "/" : "") + "objects.json";
    const listed = C.huntIndex.some((x) => x.id === E.doc.id);
    return "Save as: hunts/" + (translating() ? E.lang + "/" : "") + E.doc.id + ".json" + (listed ? "" : ', and add "' + E.doc.id + '" to the list in hunts/index.json');
  }
  function newHuntForm() {
    return '<form class="card stack-sm" id="ed-newform"><b>New hunt</b><label class="stack-sm"><span class="label">Short id for the link (lowercase letters, numbers, hyphens)</span><input type="text" id="ed-newid" pattern="[a-z0-9-]+" required placeholder="women-in-football"></label>' +
      '<div class="row"><button class="btn primary" type="submit">Create</button><button class="btn ghost" type="button" data-ed="cancelnew">Cancel</button></div></form>';
  }
  function navHTML() {
    if (isObjects()) {
      return '<div class="stack-sm">' + Object.keys(E.objs).map((code) => '<button class="ed-item' + (E.sel === "o:" + code ? " on" : "") + '" data-ed="sel" data-sel="o:' + esc(code) + '"><b>' + esc(code) + "</b> " + esc(E.objs[code].title || "") + "</button>").join("") +
        (translating() ? "" : '<form class="row" id="ed-addobj"><input type="text" id="ed-objcode" placeholder="New code, e.g. B70" required style="flex:1;min-width:0"><button class="btn ghost" type="submit">Add</button></form>') + "</div>";
    }
    const issuesBySel = {}; validate().forEach((i) => (issuesBySel[i.sel] = (issuesBySel[i.sel] || 0) + 1));
    const row = (s, sel, n, extra) => '<button class="ed-item' + (E.sel === sel ? " on" : "") + '" data-ed="sel" data-sel="' + sel + '"><span class="n">' + n + "</span><span><b>" + esc(s.title || s.id) + "</b><br><span class=\"small muted\">" + esc(extra) + "</span></span>" + (issuesBySel[sel] ? '<span class="chip bad">' + issuesBySel[sel] + "</span>" : "") + "</button>";
    return '<button class="ed-item' + (E.sel === "settings" ? " on" : "") + '" data-ed="sel" data-sel="settings"><b>Hunt settings</b></button>' +
      '<div class="label">Challenges</div>' + items().map((s, i) => row(s, "s:" + i, i + 1, TYPES[(s.task || {}).type] || "?")).join("") +
      (translating() ? "" : '<label class="stack-sm"><span class="small muted">Add a challenge</span><select id="ed-addtype"><option value="">Choose a format…</option>' + Object.entries(TYPES).map(([k, v]) => '<option value="' + k + '">' + esc(v) + "</option>").join("") + "</select></label>") +
      '<div class="label">Personal missions</div><p class="small muted">One mission after every ' + (E.doc.missionEvery ?? 3) + " challenges, for whoever has that role at that moment.</p>" +
      missions().map((s, i) => row(s, "m:" + i, "★", (s.role || "?") + " · " + (TYPES[(s.task || {}).type] || "?"))).join("") +
      (translating() ? "" : '<label class="stack-sm"><span class="small muted">Add a mission for</span><select id="ed-addmission"><option value="">Choose a role…</option>' + C.roles.map((r) => '<option value="' + r + '">' + r + "</option>").join("") + "</select></label>");
  }
  function refHTML(v) {
    if (!translating() || v == null || v === "") return "";
    const txt = Array.isArray(v) ? v.join(" / ") : typeof v === "object" ? Object.values(v).join(" / ") : v;
    return '<div class="ref"><b>' + esc(defLabel()) + ":</b> " + esc(txt) + "</div>";
  }
  function field(f, obj, ref, scope) {
    if (translating() && !f.tr && !["ltext", "options", "story", "spots"].includes(f.t)) return "";
    const v = get(obj, f.k), rv = ref ? get(ref, f.k) : undefined;
    const attrs = ' data-scope="' + scope + '" data-path="' + esc(f.k) + '" data-kind="' + f.t + '"';
    const lab = '<span class="label">' + esc(f.label) + "</span>";
    switch (f.t) {
      case "line": return '<label class="stack-sm">' + lab + '<input type="text"' + attrs + ' value="' + esc(v ?? "") + '">' + refHTML(rv) + "</label>";
      case "area": return '<label class="stack-sm">' + lab + "<textarea" + attrs + ">" + esc(v ?? "") + "</textarea>" + refHTML(rv) + "</label>";
      case "lines": return '<label class="stack-sm">' + lab + '<textarea rows="4"' + attrs + ">" + esc(v == null ? "" : [].concat(v).join("\n")) + "</textarea>" + refHTML(rv) + (translating() && f.keepCount ? '<span class="small muted">Keep the same number of lines, in the same order.</span>' : "") + "</label>";
      case "num": return '<label class="stack-sm">' + lab + '<input type="number" step="any"' + attrs + ' value="' + esc(v ?? "") + '"></label>';
      case "bool": return '<label class="ed-check"><input type="checkbox"' + attrs + (v ? " checked" : "") + "> " + esc(f.label) + "</label>";
      case "color": return '<label class="stack-sm">' + lab + '<input type="color"' + attrs + ' value="' + esc(v || "#F5C400") + '"></label>';
      case "select": return '<label class="stack-sm">' + lab + "<select" + attrs + ">" + f.opts.map((o) => '<option value="' + esc(o) + '"' + (o === String(v ?? f.opts[0]) ? " selected" : "") + ">" + esc(f.optLabels ? f.optLabels[o] : o || "(none)") + "</option>").join("") + "</select></label>";
      case "object": return '<label class="stack-sm">' + lab + "<select" + attrs + '><option value="">Choose…</option>' + Object.entries(E.objs).map(([c, o]) => '<option value="' + esc(c) + '"' + (c === v ? " selected" : "") + ">" + esc(c + " · " + (o.title || "")) + "</option>").join("") + '</select><span class="small muted">Objects and their QR labels are edited in the “Museum objects” file.</span></label>';
      case "image": return '<div class="stack-sm">' + lab + '<div class="ed-image">' + (v ? '<img src="' + esc(v) + '" alt="">' : "") + '<div class="stack-sm" style="flex:1;min-width:0"><input type="text"' + attrs + ' value="' + esc(v && v.startsWith("data:") ? "(uploaded picture)" : v ?? "") + '" placeholder="media/picture.jpg"' + (v && v.startsWith("data:") ? " readonly" : "") + '>' +
        '<div class="row"><label class="btn ghost small">Upload picture<input type="file" accept="image/*" hidden data-upload="' + scope + "|" + esc(f.k) + '"></label>' + (v ? '<button class="linkbtn" data-ed="clearimg" data-scope="' + scope + '" data-path="' + esc(f.k) + '">Remove</button>' : "") + "</div></div></div></div>";
      case "images": return '<div class="stack-sm">' + lab + [].concat(v || []).map((src, i) => '<div class="ed-image"><img src="' + esc(src) + '" alt=""><div class="row"><span class="small muted">' + esc(src.startsWith("data:") ? "Uploaded picture " + (i + 1) : src) + '</span><button class="linkbtn" data-ed="delimg" data-i="' + i + '">Remove</button></div></div>').join("") +
        '<label class="btn ghost small">Add a picture<input type="file" accept="image/*" hidden data-upload="' + scope + "|" + esc(f.k) + '|add"></label></div>';
      case "ltext": return ltextHTML(f, obj, ref, scope);
      case "options": return optionsHTML(obj, ref);
      case "story": return storyHTML(obj, ref);
      case "spots": return spotsHTML(obj, ref);
    }
    return "";
  }
  // Text that can differ per age group: a string, or { default, younger, middle, older }.
  function ltextHTML(f, obj, ref, scope) {
    const v = get(obj, f.k), rv = ref ? get(ref, f.k) : undefined;
    const isObj = v && typeof v === "object";
    const val = (lv) => (isObj ? v[lv] ?? "" : lv === "default" ? v ?? "" : "");
    const rval = (lv) => (rv && typeof rv === "object" ? rv[lv] : lv === "default" ? rv : undefined);
    const levels = C.levels || [];
    const anyLevel = isObj && levels.some((l) => v[l.id]);
    return '<div class="stack-sm" data-ltext="' + esc(f.k) + '" data-scope="' + scope + '"><label class="stack-sm"><span class="label">' + esc(f.label) + '</span><textarea data-lvl="default">' + esc(val("default")) + "</textarea>" + refHTML(rval("default")) + "</label>" +
      "<details" + (anyLevel ? " open" : "") + '><summary class="small">Different text for an age group (optional)</summary><div class="stack-sm">' +
      levels.map((l) => '<label class="stack-sm"><span class="small muted">' + esc(l.label) + '</span><textarea rows="2" data-lvl="' + esc(l.id) + '">' + esc(val(l.id)) + "</textarea>" + refHTML(rval(l.id)) + "</label>").join("") + "</div></details></div>";
  }
  function optionsHTML(tk, ref) {
    const ro = (ref && ref.options) || [];
    return '<div class="stack-sm"><span class="label">Answers' + (translating() ? "" : ": tick the correct one. The feedback appears when a team picks a wrong answer, so use it to nudge their thinking.") + "</span>" +
      (tk.options || []).map((o, i) => '<div class="ed-row card">' +
        (translating() ? "" : '<label class="ed-check"><input type="checkbox" data-scope="opt" data-i="' + i + '" data-field="correct"' + (o.correct ? " checked" : "") + "> Correct</label>") +
        '<label class="stack-sm" style="flex:1;min-width:0"><span class="small muted">Answer ' + "ABCDEFGH"[i] + '</span><input type="text" data-scope="opt" data-i="' + i + '" data-field="text" value="' + esc(o.text) + '">' + refHTML((ro[i] || {}).text) + "</label>" +
        (o.correct ? "" : '<label class="stack-sm" style="flex:1 1 100%;min-width:0"><span class="small muted">Feedback for this wrong answer</span><input type="text" data-scope="opt" data-i="' + i + '" data-field="feedback" value="' + esc(o.feedback || "") + '">' + refHTML((ro[i] || {}).feedback) + "</label>") +
        (translating() ? "" : '<button class="linkbtn" data-ed="delopt" data-i="' + i + '">Remove</button>') + "</div>").join("") +
      (translating() ? "" : '<button class="btn ghost" data-ed="addopt">Add an answer</button>') + "</div>";
  }
  function storyHTML(tk, ref) {
    const nodes = tk.nodes || {}, ids = Object.keys(nodes), rn = (ref && ref.nodes) || {};
    return '<div class="stack-sm"><span class="label">Story steps</span>' +
      (translating() ? "" : '<p class="small muted">Each step has a text and choices. A choice leads to another step. Mark endings as “wins” (unlocks the next challenge) or “dead end” (the team goes back one step). Dead ends cost points, so explain why the choice didn\'t work.</p>' +
        '<label class="stack-sm"><span class="small muted">First step</span><select data-scope="task" data-path="start" data-kind="select">' + ids.map((k) => "<option" + (k === (tk.start || "start") ? " selected" : "") + ">" + esc(k) + "</option>").join("") + "</select></label>") +
      ids.map((k) => {
        const n = nodes[k], r = rn[k] || {};
        return '<div class="card stack-sm ed-node' + (n.end ? " end-" + n.end : "") + '"><div class="row between"><b>Step: ' + esc(k) + "</b>" +
          (translating() ? "" : '<span class="row"><select data-scope="node" data-node="' + esc(k) + '" data-field="end"><option value="">Choice step</option><option value="win"' + (n.end === "win" ? " selected" : "") + '>Ending: win</option><option value="retry"' + (n.end === "retry" ? " selected" : "") + '>Ending: dead end</option></select><button class="linkbtn" data-ed="delnode" data-node="' + esc(k) + '">Remove</button></span>') + "</div>" +
          '<textarea data-scope="node" data-node="' + esc(k) + '" data-field="text">' + esc(n.text || "") + "</textarea>" + refHTML(r.text) +
          (n.end ? "" : (n.choices || []).map((c, i) => '<div class="ed-row"><input type="text" style="flex:1 1 200px;min-width:0" data-scope="choice" data-node="' + esc(k) + '" data-i="' + i + '" data-field="text" value="' + esc(c.text) + '">' +
            (translating() ? refHTML(((r.choices || [])[i] || {}).text) : '<label class="small">leads to <select data-scope="choice" data-node="' + esc(k) + '" data-i="' + i + '" data-field="next">' + ids.map((o) => "<option" + (o === c.next ? " selected" : "") + ">" + esc(o) + "</option>").join("") + '</select></label><button class="linkbtn" data-ed="delchoice" data-node="' + esc(k) + '" data-i="' + i + '">Remove</button>') + "</div>").join("") +
            (translating() ? "" : '<button class="btn ghost small" data-ed="addchoice" data-node="' + esc(k) + '">Add a choice</button>')) + "</div>";
      }).join("") +
      (translating() ? "" : '<form class="row" id="ed-addnode"><input type="text" id="ed-nodeid" placeholder="New step name, e.g. monitor" required pattern="[A-Za-z0-9_-]+" style="flex:1;min-width:0"><button class="btn ghost" type="submit">Add a step</button></form>') + "</div>";
  }
  function spotsHTML(tk, ref) {
    const imgs = tk.images || [], img = imgs[imgs.length - 1], rs = (ref && ref.spots) || [];
    return '<div class="stack-sm"><span class="label">Differences</span>' +
      (img && !translating() ? '<p class="small muted">Tap the picture where a difference is. Then adjust the size and write what changed.</p><div class="ed-spotpick" data-ed="pickspot">' +
        '<img src="' + esc(img) + '" alt="" draggable="false">' + (tk.spots || []).map((s, i) => '<span class="spotmark" style="left:' + s.x + "%;top:" + s.y + "%;width:" + s.r * 2 + '%"><i>' + (i + 1) + "</i></span>").join("") + "</div>" : "") +
      (tk.spots || []).map((s, i) => '<div class="ed-row card"><b>' + (i + 1) + "</b>" +
        (translating() ? "" : '<label class="small">Size <input type="number" step="0.5" min="2" max="30" style="width:5em" data-scope="spot" data-i="' + i + '" data-field="r" value="' + s.r + '"></label>') +
        '<label class="stack-sm" style="flex:1;min-width:0"><span class="small muted">What changed</span><input type="text" data-scope="spot" data-i="' + i + '" data-field="label" value="' + esc(s.label || "") + '">' + refHTML((rs[i] || {}).label) + "</label>" +
        (translating() ? "" : '<button class="linkbtn" data-ed="delspot" data-i="' + i + '">Remove</button>') + "</div>").join("") + "</div>";
  }
  function formHTML() {
    if (E.newHunt) return "";
    if (isObjects()) {
      const code = E.sel.startsWith("o:") ? E.sel.slice(2) : null, o = code && E.objs[code];
      if (!o) return '<p class="muted">Add an object on the left.</p>';
      const ref = translating() ? E.objBase[code] : null;
      return "<h2>Object " + esc(code) + "</h2>" +
        '<p class="small muted">Print its QR label from the teachers\' page and put it next to the object. Scanning it opens this information card.</p>' +
        [F("title", "Title", "line", { tr: 1 }), F("date", "Date", "line", { tr: 1 }), F("text", "Information text", "area", { tr: 1 }), F("image", "Picture", "image"), F("alt", "Picture description (for screen readers)", "line", { tr: 1 }), F("tts", "Text read aloud (optional)", "area", { tr: 1 })]
          .map((f) => field(f, o, ref, "obj")).join("") +
        (translating() ? "" : (E.confirmDel ? '<div class="row"><button class="btn primary" data-ed="delobjyes">Yes, remove ' + esc(code) + '</button><button class="btn ghost" data-ed="nodel">Cancel</button></div>' : '<button class="btn ghost" data-ed="delobj">Remove this object</button>'));
    }
    if (E.sel === "settings") {
      const d = E.doc;
      return "<h2>Hunt settings</h2>" +
        [F("title", "Title", "line", { tr: 1 }), F("subtitle", "Subtitle", "line", { tr: 1 }), F("duration", "Duration shown to students", "line", { tr: 1 }),
          F("intro", "Introduction", "ltext"), F("bigQuestion", "Big question for the final presentation", "ltext"),
          F("accent", "Colour", "color"), F("routes", "Number of groups (each starts at a different challenge)", "num"),
          F("missionEvery", "Personal mission after every … challenges (0 = no missions)", "num"), F("staffCode", "Staff code (to unlock a challenge for a stuck team)", "line"),
          F("sequential", "Unlock every challenge at once (for demos)", "select", { opts: ["", "false"], optLabels: { "": "No, one after the other", false: "Yes, all at once" } }),
          F("staff", "Visible to", "select", { opts: ["", "true"], optLabels: { "": "Students and staff", true: "Staff only (hidden from the start screen)" } })]
          .map((f) => field(f, d, E.base, "doc")).join("") +
        (translating() ? "" : '<p class="small muted">Hunt id: <b>' + esc(d.id) + "</b>. The link to this hunt ends in #" + esc(d.id) + ".</p>");
    }
    const s = current(); if (!s) return "";
    const ref = baseOf(s), isM = E.sel.startsWith("m:"), tk = s.task || (s.task = clone(TEMPLATES.choice));
    const list = isM ? missions() : items(), idx = +E.sel.split(":")[1];
    const others = items().filter((x) => x !== s);
    let h = '<div class="row between"><h2>' + (isM ? "Mission" : "Challenge " + (idx + 1)) + "</h2>" +
      (translating() ? "" : '<div class="row"><button class="btn ghost small" data-ed="up"' + (idx === 0 ? " disabled" : "") + '>Move up</button><button class="btn ghost small" data-ed="down"' + (idx === list.length - 1 ? " disabled" : "") + '>Move down</button><button class="btn ghost small" data-ed="dup">Duplicate</button>' +
        (E.confirmDel ? '<button class="btn primary small" data-ed="delyes">Yes, remove it</button><button class="btn ghost small" data-ed="nodel">Cancel</button>' : '<button class="btn ghost small" data-ed="del">Remove</button>') + "</div>") + "</div>";
    if (isM && !translating()) h += field(F("role", "Who gets this mission", "select", { opts: C.roles }), s, ref, "st") + '<p class="small muted">Write the mission to the person directly (“You’re the Scout…”). The app shows their name above it. You can also use {name} in the text.</p>';
    h += [F("title", "Title", "line", { tr: 1 }), F("zone", "Where in the museum", "line", { tr: 1 }), F("challenge", "Challenge text", "ltext"), F("think", "“Before you answer” nudge (optional)", "ltext")].map((f) => field(f, s, ref, "st")).join("");
    if (!translating()) h += '<label class="stack-sm"><span class="label">Format</span><select id="ed-type">' + Object.entries(TYPES).map(([k, v]) => '<option value="' + k + '"' + (k === tk.type ? " selected" : "") + ">" + esc(v) + "</option>").join("") + '</select><span class="small muted">Changing the format replaces the answer fields below with an example.</span></label>';
    h += '<div class="card stack ed-task"><b>' + esc(TYPES[tk.type] || tk.type) + "</b>" + (TASK_FIELDS[tk.type] || []).map((f) => field(f, tk, ref && ref.task, "task")).join("") + "</div>";
    h += [F("hints", "Hints, one per line (each costs points)", "lines", { tr: 1 }), F("explain", "“Did you know?” after solving: the learning content", "ltext"), F("note", "Reporter's notebook question (optional)", "ltext")].map((f) => field(f, s, ref, "st")).join("");
    h += mediaHTML(s, ref);
    if (!translating()) {
      h += '<details class="card"><summary><b>Advanced</b>: routes, age groups, notes</summary><div class="stack" style="margin-top:12px">' +
        (isM ? "" : field(F("follows", "Keep directly after another challenge (in every group's route)", "select", { opts: [""].concat(others.map((x) => x.id)), optLabels: Object.assign({ "": "(no)" }, Object.fromEntries(others.map((x) => [x.id, x.id + " · " + x.title]))) }), s, ref, "st") +
          field(F("pin", "Fixed position for every group", "select", { opts: ["", "first", "last"], optLabels: { "": "(none)", first: "Always first", last: "Always last" } }), s, ref, "st")) +
        '<div class="stack-sm"><span class="label">Only for these age groups (none ticked = everyone)</span><div class="row">' + (C.levels || []).map((l) => '<label class="ed-check"><input type="checkbox" data-ed-only="' + esc(l.id) + '"' + ((s.only || []).includes(l.id) ? " checked" : "") + "> " + esc(l.label) + "</label>").join("") + "</div></div>" +
        '<label class="stack-sm"><span class="label">Age-group changes to the answers (advanced, JSON)</span><textarea id="ed-variants" rows="4" placeholder=\'{ "younger": { "task": { … } } }\'>' + esc(s.variants ? JSON.stringify(s.variants, null, 2) : "") + '</textarea><span class="small muted" id="ed-varmsg">Replaces fields for one age group. Leave empty if not needed.</span></label>' +
        field(F("_staffNote", "Note for staff (not shown to students)", "area"), s, ref, "st") +
        '<p class="small muted">Id: ' + esc(s.id) + "</p></div></details>";
    }
    return h;
  }
  function mediaHTML(s, ref) {
    const m = s.media || {}, type = m.type || "", rm = ref && ref.media;
    let h = '<div class="card stack"><b>Picture, audio or video (optional)</b>';
    if (!translating()) h += '<select id="ed-mediatype"><option value=""' + (!type ? " selected" : "") + ">None</option><option value=\"image\"" + (type === "image" ? " selected" : "") + '>Picture</option><option value="audio"' + (type === "audio" ? " selected" : "") + '>Audio</option><option value="video"' + (type === "video" ? " selected" : "") + ">Video</option></select>";
    if (type === "image") h += [F("src", "Picture", "image"), F("alt", "Picture description (for screen readers)", "line", { tr: 1 }), F("caption", "Caption", "line", { tr: 1 }), F("zoom.x", "Zoom in on: horizontal position in % (optional)", "num"), F("zoom.y", "Zoom in on: vertical position in %", "num"), F("zoom.scale", "Zoom factor, e.g. 4", "num")].map((f) => field(f, m, rm, "media")).join("");
    if (type === "audio") h += [F("title", "Title", "line", { tr: 1 }), F("src", "Recording file (optional), e.g. media/curator.mp3", "line"), F("tts", "Text the phone reads aloud (used when there is no recording)", "area", { tr: 1 }), F("transcript", "Transcript (optional, if different from the text above)", "area", { tr: 1 }), F("lang", "Voice language, e.g. en-GB, de-CH, fr-CH", "line", { tr: 1 })].map((f) => field(f, m, rm, "media")).join("");
    if (type === "video") h += [F("builtin", "Built-in clip", "select", { opts: ["", "goalline"], optLabels: { "": "(none: use a video file)", goalline: "Goal-line replay" } }), F("src", "Video file, e.g. media/clip.mp4", "line"), F("poster", "Still picture shown before playing", "image")].map((f) => field(f, m, rm, "media")).join("");
    return h + "</div>";
  }

  /* ---------- events ---------- */
  function scopeObj(scope) {
    if (scope === "doc") return E.doc;
    if (scope === "obj") return E.objs[E.sel.slice(2)];
    const s = current(); if (!s) return null;
    if (scope === "st") return s;
    if (scope === "task") return s.task;
    if (scope === "media") return (s.media = s.media || {});
    return null;
  }
  function readValue(el) {
    const k = el.dataset.kind;
    if (k === "lines") return el.value.split("\n").map((x) => x.trim()).filter(Boolean);
    if (k === "num") return el.value === "" ? undefined : Number(el.value);
    if (k === "bool") return el.checked || undefined;
    if (k === "select" && el.dataset.path === "sequential") return el.value === "false" ? false : undefined;
    if (k === "select" && el.dataset.path === "staff") return el.value === "true" ? true : undefined;
    if (k === "image" && el.readOnly) return undefined;
    return el.value;
  }
  function onInput(e) {
    const el = e.target, s = current();
    if (el.closest("[data-ltext]")) {
      const box = el.closest("[data-ltext]"), obj = scopeObj(box.dataset.scope), vals = {};
      box.querySelectorAll("textarea[data-lvl]").forEach((ta) => { if (ta.value.trim()) vals[ta.dataset.lvl] = ta.value; });
      const keys = Object.keys(vals);
      set(obj, box.dataset.ltext, !keys.length ? undefined : keys.length === 1 && vals.default ? vals.default : vals);
      if (box.dataset.ltext === "title") updateNav(); changed(); return;
    }
    const sc = el.dataset.scope;
    if (sc === "opt") { const o = s.task.options[+el.dataset.i]; if (el.dataset.field === "correct") { o.correct = el.checked || undefined; if (!o.correct) delete o.correct; else delete o.feedback; rerenderForm(); } else o[el.dataset.field] = el.value; changed(); return; }
    if (sc === "node") { const n = s.task.nodes[el.dataset.node]; if (el.dataset.field === "end") { if (el.value) { n.end = el.value; delete n.choices; } else { delete n.end; n.choices = n.choices || []; } rerenderForm(); } else n.text = el.value; changed(); return; }
    if (sc === "choice") { s.task.nodes[el.dataset.node].choices[+el.dataset.i][el.dataset.field] = el.value; changed(); return; }
    if (sc === "spot") { const sp = s.task.spots[+el.dataset.i]; sp[el.dataset.field] = el.dataset.field === "label" ? el.value : Number(el.value); if (el.dataset.field === "r") rerenderSoon(); changed(); return; }
    if (el.dataset.edOnly !== undefined) { const only = new Set(s.only || []); el.checked ? only.add(el.dataset.edOnly) : only.delete(el.dataset.edOnly); if (only.size) s.only = [...only]; else delete s.only; changed(); return; }
    if (el.id === "ed-variants") {
      const msg = root.querySelector("#ed-varmsg");
      if (!el.value.trim()) { delete s.variants; msg.textContent = "Leave empty if not needed."; changed(); return; }
      try { s.variants = JSON.parse(el.value); msg.textContent = "OK."; changed(); } catch (err) { msg.textContent = "Not valid JSON yet: " + err.message; }
      return;
    }
    if (!el.dataset.path) return;
    const obj = scopeObj(sc); if (!obj) return;
    set(obj, el.dataset.path, readValue(el));
    if (el.dataset.path === "title" || el.dataset.path === "role") updateNav();
    if (["builtin", "missionEvery"].includes(el.dataset.path)) rerenderSoon();
    if (sc === "media" && !Object.keys(obj).length) delete s.media;
    changed();
  }
  let rerenderT = 0;
  const rerenderSoon = () => { clearTimeout(rerenderT); rerenderT = setTimeout(render, 500); };
  function rerenderForm() { const y = window.scrollY; root.querySelector("#ed-form").innerHTML = formHTML(); updateNav(); window.scrollTo(0, y); }
  function updateNav() { const n = root.querySelector(".ed-nav"); if (n) n.innerHTML = navHTML(); refreshIssues(); }

  async function onChange(e) {
    const el = e.target;
    if (el.id === "ed-file") { if (el.value === "__new") { E.newHunt = true; render(); return; } E.newHunt = false; await loadFile(el.value, E.lang); return; }
    if (el.id === "ed-lang") { await loadFile(E.file === "__new" ? C.huntIndex[0].id : E.file, el.value); return; }
    if (el.id === "ed-addtype" && el.value) {
      const s = { id: nextId("s"), title: "New challenge", zone: "", challenge: "", task: clone(TEMPLATES[el.value]), hints: [], explain: "" };
      const at = E.sel.startsWith("s:") ? +E.sel.slice(2) + 1 : items().length;
      items().splice(at, 0, s); E.sel = "s:" + at; changed(); render(); return;
    }
    if (el.id === "ed-addmission" && el.value) {
      missions().push(Object.assign({ id: nextId("m"), role: el.value }, clone(MISSION_TEMPLATES[el.value])));
      E.sel = "m:" + (missions().length - 1); changed(); render(); return;
    }
    if (el.id === "ed-type") { const s = current(); s.task = clone(TEMPLATES[el.value]); changed(); rerenderForm(); return; }
    if (el.id === "ed-mediatype") {
      const s = current();
      if (!el.value) delete s.media; else s.media = el.value === "audio" ? { type: "audio", tts: "" } : el.value === "video" ? { type: "video", builtin: "" } : { type: "image", src: "" };
      changed(); rerenderForm(); return;
    }
    if (el.dataset.upload) {
      const [scope, path, mode] = el.dataset.upload.split("|"), f = el.files && el.files[0]; if (!f) return;
      let url; try { url = await C.shrink(f, 1200); } catch (err) { alertMsg("That picture couldn't be read."); return; }
      const obj = scopeObj(scope);
      if (mode === "add") set(obj, path, [].concat(get(obj, path) || [], url)); else set(obj, path, url);
      changed(); rerenderForm();
      alertMsg("Picture added to the file. For many or large pictures, put them in the media folder on the web server instead and type their path.");
      return;
    }
    if (el.id === "ed-import") {
      const f = el.files && el.files[0]; if (!f) return;
      try {
        const data = JSON.parse(await f.text());
        if (data.stations) {
          if (translating()) { const base = C.huntIndex.find((x) => x.id === (data.id || E.file)); E.file = data.id || E.file; E.base = base ? clone(base.h) : null; E.doc = E.base ? clone(C.mergeHunt(E.base, data)) : data; }
          else { E.file = data.id || E.file; E.doc = data; }
        } else { E.file = "objects"; E.objs = translating() ? C.merge(E.objBase, data) : data; }
        E.sel = isObjects() ? "o:" + (Object.keys(E.objs)[0] || "") : "settings"; E.status = "Imported " + f.name + ".";
        changed(); render();
      } catch (err) { alertMsg("That file isn't a valid hunt or objects file: " + err.message); }
    }
  }
  function alertMsg(msg) { E.status = msg; const s = root.querySelector("#ed-saved"); if (s) s.textContent = msg; }

  function fileText() {
    let data = isObjects() ? E.objs : E.doc;
    if (translating()) data = textOnly(data) || {};
    return JSON.stringify(data, null, 2) + "\n";
  }
  function fileName() { return isObjects() ? "objects.json" : E.doc.id + ".json"; }

  function onClick(e) {
    const b = e.target.closest("[data-ed]"); if (!b || b.disabled) return;
    const act = b.dataset.ed, s = current(), list = E.sel.startsWith("m:") ? missions() : items(), idx = +E.sel.split(":")[1];
    switch (act) {
      case "close": C.close(); break;
      case "sel": E.sel = b.dataset.sel; C.store.set("museum-hunt:editor-last", JSON.stringify({ file: E.file, lang: E.lang, sel: E.sel })); E.confirmDel = false; render(); root.querySelector("#ed-form").scrollIntoView({ block: "start" }); break;
      case "cancelnew": E.newHunt = false; render(); break;
      case "test": {
        const problems = validate();
        C.store.set(C.DRAFT(E.doc.id, E.lang), JSON.stringify(E.doc));
        if (JSON.stringify(E.objs) !== JSON.stringify(C.baseObjects)) C.store.set(C.DRAFT_OBJ(E.lang), JSON.stringify(E.objs));
        C.store.del("museum-hunt-test:" + E.doc.id);
        if (problems.length) E.status = "Testing with " + problems.length + " problem(s): some challenges may not work.";
        C.test(E.doc.id, E.lang); break;
      }
      case "download": {
        const blob = new Blob([fileText()], { type: "application/json" }), url = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
        alertMsg("Downloaded " + fileName() + ". " + savePathText() + ". If nothing downloaded, use “Copy file” instead.");
        break;
      }
      case "copy": {
        const txt = fileText();
        const fallback = () => { const box = document.createElement("textarea"); box.value = txt; box.rows = 12; box.className = "ed-copybox"; root.querySelector(".ed-top").appendChild(box); box.select(); alertMsg("Select all the text in the box and copy it."); };
        try { navigator.clipboard.writeText(txt).then(() => alertMsg("Copied. Paste it into a text editor and save it. " + savePathText() + "."), fallback); } catch (err) { fallback(); }
        break;
      }
      case "revert": C.store.del(workKey()); loadFile(E.file, E.lang); break;
      case "up": case "down": { const j = act === "up" ? idx - 1 : idx + 1; [list[idx], list[j]] = [list[j], list[idx]]; E.sel = E.sel[0] + ":" + j; changed(); render(); break; }
      case "dup": { const c = clone(s); c.id = nextId(E.sel[0] === "m" ? "m" : "s"); c.title = s.title + " (copy)"; list.splice(idx + 1, 0, c); E.sel = E.sel[0] + ":" + (idx + 1); changed(); render(); break; }
      case "del": E.confirmDel = true; rerenderForm(); break;
      case "nodel": E.confirmDel = false; rerenderForm(); break;
      case "delyes": list.splice(idx, 1); E.sel = list.length ? E.sel[0] + ":" + Math.max(0, idx - 1) : "settings"; E.confirmDel = false; changed(); render(); break;
      case "addopt": s.task.options.push({ text: "", feedback: "" }); changed(); rerenderForm(); break;
      case "delopt": s.task.options.splice(+b.dataset.i, 1); changed(); rerenderForm(); break;
      case "addchoice": { const n = s.task.nodes[b.dataset.node]; n.choices = n.choices || []; n.choices.push({ text: "", next: Object.keys(s.task.nodes)[0] }); changed(); rerenderForm(); break; }
      case "delchoice": s.task.nodes[b.dataset.node].choices.splice(+b.dataset.i, 1); changed(); rerenderForm(); break;
      case "delnode": delete s.task.nodes[b.dataset.node]; changed(); rerenderForm(); break;
      case "delspot": s.task.spots.splice(+b.dataset.i, 1); changed(); rerenderForm(); break;
      case "delimg": s.task.images.splice(+b.dataset.i, 1); changed(); rerenderForm(); break;
      case "clearimg": set(scopeObj(b.dataset.scope), b.dataset.path, undefined); changed(); rerenderForm(); break;
      case "pickspot": {
        if (e.target.closest(".spotmark")) break;
        const r = b.getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * 1000) / 10, y = Math.round((e.clientY - r.top) / r.height * 1000) / 10;
        s.task.spots = s.task.spots || []; s.task.spots.push({ x, y, r: 6, label: "" }); changed(); rerenderForm(); break;
      }
      case "delobj": E.confirmDel = true; rerenderForm(); break;
      case "delobjyes": delete E.objs[E.sel.slice(2)]; E.sel = "o:" + (Object.keys(E.objs)[0] || ""); E.confirmDel = false; changed(); render(); break;
    }
  }
  function onSubmit(e) {
    const f = e.target; e.preventDefault();
    if (f.id === "ed-newform") {
      const id = root.querySelector("#ed-newid").value.trim().toLowerCase();
      if (!/^[a-z0-9-]+$/.test(id)) return;
      E.newHunt = false; E.file = id; E.lang = C.config.defaultLanguage; E.base = null; E.doc = newHunt(id); E.sel = "settings"; E.status = "New hunt created. It's kept on this device until you download it.";
      C.store.set("museum-hunt:editor-last", JSON.stringify({ file: id, lang: E.lang }));
      changed(); render(); return;
    }
    if (f.id === "ed-addnode") {
      const id = root.querySelector("#ed-nodeid").value.trim(), s = current();
      if (!id || s.task.nodes[id]) return;
      s.task.nodes[id] = { text: "", choices: [] }; changed(); rerenderForm(); return;
    }
    if (f.id === "ed-addobj") {
      const code = root.querySelector("#ed-objcode").value.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
      if (!code || E.objs[code]) return;
      E.objs[code] = { title: "New object", text: "" }; E.sel = "o:" + code; changed(); render();
    }
  }

  window.HuntEditor = {
    mount(el, ctx) {
      C = ctx; root = el;
      root.addEventListener("input", onInput);
      root.addEventListener("change", onChange);
      root.addEventListener("click", onClick);
      root.addEventListener("submit", onSubmit);
      const first = C.huntIndex.find((x) => !x.h.staff) || C.huntIndex[0];
      let last = null; try { last = JSON.parse(C.store.get("museum-hunt:editor-last")); } catch (e) {}
      if (last && (last.file === "objects" || C.huntIndex.some((x) => x.id === last.file) || C.store.get("museum-hunt:edit:" + last.lang + ":" + last.file))) loadFile(last.file, last.lang, last.sel);
      else loadFile(first.id, C.lang);
    }
  };
})();
