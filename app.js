/* Museum Scavenger Hunt engine.
   Content:  hunts/index.json (settings + list), hunts/<id>.json (one hunt), hunts/objects.json (objects with QR labels)
   Languages: lang/<code>.json (app texts), hunts/<code>/<id>.json and hunts/<code>/objects.json (content translations;
              they only need the texts, everything else comes from the main file)
   Links:  #<hunt>  #<hunt>-g2  #<hunt>-de  #<hunt>-g2-de  #obj-<CODE>  #teacher  #editor
   See README.md (content and setup) and FORMATS.md (question formats). */
(function () {
  "use strict";

  /* ---------- English app texts (other languages: lang/<code>.json) ---------- */
  const STR = {
    appKicker: "{museum} · Student Hunt", heroTitle: "Solve the\nmuseum", heroText: "Pick your hunt. Each challenge unlocks the next, and only by working it out as a team.",
    chooseHunt: "Choose a hunt", challengesCount: "{n} challenges", solvedOnPhone: "{n} solved on this phone", forStaff: "For teachers and museum staff",
    language: "Language", notTranslated: "This hunt isn't translated yet, so some texts are shown in the original language.",
    back: "Back", score: "Score",
    howItWorks: "How it works",
    how1: "Each challenge sends you to a part of the museum. Solve it to unlock the next one.",
    how2: "Stuck? Hints are there, but each one costs {n} points. Talk it through first.",
    how3: "Some challenges have no single right answer: you discuss, design, play or take photos.",
    how4: "Every few challenges, one of you gets a personal mission that matches their role.",
    how5: "At the end, you present to your class and save a PDF report.",
    yourTeam: "Your team", teamName: "Team name", teamNamePh: "e.g. The Offside Detectives", playerNames: "First names (leave empty if you play alone)", playerN: "Player {n}",
    ageGroup: "Age group", yourGroup: "Your group", groupN: "Group {n}", groupFromQR: "Set by your QR code.", groupAsk: "Ask your teacher.",
    groupWhy: "Each group starts at a different exhibit, so you won't crowd each other.", rolesRotate: "Team roles: they rotate at every challenge", kickOff: "Kick off",
    role_Captain: "Captain", role_Scout: "Scout", role_Analyst: "Analyst", role_Reporter: "Reporter",
    job_Captain: "Reads the challenge aloud and keeps everyone together.", job_Scout: "Leads the search in the exhibition.",
    job_Analyst: "Checks the answer before the team submits it.", job_Reporter: "Writes down what the team learned.",
    matchProgress: "Match progress", solved: "Solved", time: "Time", hints: "Hints", points: "Points", ofN: "of {n}",
    locked: "Locked", lockedHint: "Solve the challenge before to unlock", finalWhistle: "Final whistle", goToChallenge: "Go to challenge {n}", challengeN: "Challenge {n}",
    personalMission: "Personal mission", missionFor: "Mission for", yourMission: "Your mission", missionShort: "Mission", forName: "For {name}",
    rolesForChallenge: "Roles for this challenge", beforeAnswer: "Before you answer",
    staffUnlock: "Staff unlock", staffCode: "Staff code", unlockChallenge: "Unlock challenge", wrongStaffCode: "That code isn't right.",
    hintN: "Hint {n}", needHint: "Need a hint? (−{n})", anotherHint: "Another hint (−{n})",
    type_choice: "Multiple choice", type_text: "Find the answer", type_order: "Put in order", type_estimate: "Estimate", type_story: "Your story", type_spot: "Spot the difference",
    type_scan: "Find and scan", type_photo: "Photo", type_photohunt: "Photo bingo", type_physical: "Mini game", type_design: "Design studio", type_draw: "Sketch",
    type_huddle: "Team huddle", type_write: "Write", type_reaction: "Reaction game",
    teamCheck: "Team check before you submit", wordsCount: "{n} / {min} words", answers: "Answers", yourAnswer: "Your answer", checkAnswer: "Check answer",
    orderLabel: "Oldest at the top · use the arrows", moveUp: "Move up", moveDown: "Move down", checkOrder: "Check order",
    yourEstimate: "Your estimate", lower: "Lower", higher: "Higher", tooHighChip: "too high ↓", tooLowChip: "too low ↑", lockEstimate: "Lock in our estimate",
    deadEnd: "Dead end", goBack: "Go back and choose again", decisionN: "Decision {n}",
    original: "Original", tapDifferences: "Tap each difference", originalAlt: "Original picture", changedAlt: "Picture with differences", foundNofM: "Found {n} of {m}", missedTaps: "{n} missed taps",
    stopCamera: "Stop the camera", scanQR: "Scan the object's QR code", typeCode: "No camera? Type the code printed under the QR code", check: "Check",
    nOfMPhotos: "{n} of {m} photos", tapSquare: "Tap a square to take its photo", submitCollection: "Submit our collection",
    teamCounter: "Team counter", targetN: "target {n}", minusOne: "Minus one", plusOne: "Add one",
    miniClock: "Mini game clock", startWhenReady: "Start when everyone is ready.", staffConfirm: "Museum staff: enter the code to confirm", weDidIt: "We did it!",
    huddleLabel: "Team huddle", huddleIdle: "Press start when everyone is together.", startClock: "Start the clock", submitAnswer: "Submit our answer",
    huddleRunning: "Everyone speaks at least once. The Reporter writes down what you agree on.", huddleDone: "Time's up. Agree on your answer and submit it.",
    gameRunning: "Go go go!", gameDone: "Time! How did it go?",
    drawingArea: "Drawing area", colourN: "Colour {n}", thick: "Thick", undo: "Undo", clear: "Clear", submitDrawing: "Submit drawing",
    pattern: "Pattern", pat_plain: "Plain", pat_stripes: "Stripes", pat_hoops: "Hoops", pat_halves: "Halves", pat_sash: "Sash", pat_chevron: "Chevron",
    part_c1: "Main colour", part_c2: "Pattern colour", part_sleeves: "Sleeves", part_collar: "Collar and badge", part_numColor: "Number and name",
    number: "Number", nameOnFront: "Name on the front", submitDesign: "Submit our design", kitAlt: "Kit design",
    meterNumber: "Number from the stands", meterPitch: "Kit against the grass", hardRead: "Hard to read", readable: "Readable", easyRead: "Easy to read",
    blends: "Blends in", visible: "Visible", standsOut: "Stands out", contrastN: "Contrast {n}:1",
    yourPhoto: "Your photo", lookingFor: "What we were looking for", sameObject: "Did you find the same object?", yesThat: "Yes, that's it", noKeepLooking: "No, keep looking",
    noPhoto: "No photo yet", takePhoto: "Take a photo", retakePhoto: "Retake photo", checkPhoto: "Check our photo", submitPhoto: "Submit photo", submit: "Submit",
    rxStart: "Tap here to start", rxWait: "Wait for green…", rxGo: "TAP!", rxEarly: "Too early! Tap to try again.", rxNext: "{ms} ms. Tap for the next round.",
    rxRound: "Round {n} of {m}", rxAverage: "Average reaction time: {ms} ms (best {best} ms)", rxPass: "Pass the phone so everyone gets a turn.",
    unknownType: "Unknown task type: {type}",
    unlocked: "Unlocked!", huntComplete: "Hunt complete!", unlockedByStaff: "Unlocked by staff.", storyEnded: "How your story ended", didYouKnow: "Did you know?",
    notebook: "Reporter’s notebook", notebookPh: "This goes into your presentation and report.", nextChallenge: "Next challenge",
    audioClip: "Audio clip", playClip: "Play clip", showTranscript: "Show transcript", hideTranscript: "Hide transcript",
    replayAlt: "Goal-line camera replay", play: "Play", replayPos: "Replay position", slow: "Slow", zoom: "Zoom", listen: "Listen",
    nudge1: "Re-read the challenge. What exactly is it asking?", nudge2: "Go back to the exhibit. Is there a clue you haven't used yet?",
    nudge3: "Ask each team member for their idea before trying again.", nudge4: "Try ruling out the answers that can't be right.",
    notQuite: "Not quite. Keep investigating.", yellowCard: "Yellow card! Time for a new strategy.", hintMightHelp: "A hint might help now.",
    orderPartial: "{n} of {m} are in the right place. Which clue tells you what came first?",
    tooHigh: "Too high", tooLow: "Too low", tooHighText: "Too high.", tooLowText: "Too low.", close: "You're close!", compareKnown: "Compare it with something you know the size of.",
    goodEyes: "Good eyes!", toGo: "{n} to go.", thatsOne: "That's one.", foundAll: "Found all {n} differences",
    wrongObject: "Wrong object", otherObject: "That's “{title}”. Good find, but it isn't the object we're looking for. Check the clue again.",
    unknownCode: "We don't know that code. Check it on the label and try again.", foundObj: "Found: {title}",
    cameraNA: "The camera isn't available", cameraAllow: "Allow camera access, or type the code printed under the QR code instead.", cameraType: "Type the code printed under the QR code instead.",
    keepLooking: "Keep looking", keepLookingText: "Use the picture as your clue now. Look for its shape, colour and details.",
    photoErr: "Couldn't read that photo. Try again.", designErr: "Couldn't save the design. Try again.", storageFull: "This phone's storage is full. Progress may not be saved.",
    targetReached: "Target reached!", pickUpTo3: "Pick up to 3.", audioNA: "Audio isn't available here, so read the transcript.",
    g_huddleStart: "Start the huddle clock first.", g_huddleKeep: "Keep talking until the clock runs out.", g_draw: "Draw something first.", g_photo: "Take a photo first.",
    g_photos: "Take {n} more photos.", g_target: "Reach {n} on the counter.", g_timerStart: "Start the clock first.", g_timerKeep: "Keep going until the clock runs out.",
    g_record: "Fill in your results.", g_staff: "A member of museum staff needs to confirm.", g_checks: "Tick every item in the team check.", g_words: "Write at least {n} words.",
    a_teamCount: "Team count: {n} (target {t})", a_count: "Counter: {n}", a_done: "Mini game completed", a_photos: "{n} photos collected",
    a_estimate: "Our estimate: {v}. The real answer: {a}.", a_decisions: "Our decisions: {list}",
    objectFound: "Object found!", challengeSolved: "Challenge solved: {title}", unknownObject: "Unknown object", unknownObjectText: "We couldn't find an object with the code {code}.",
    continueHunt: "Continue the hunt", backToHunt: "Back to the hunt", exploreHunts: "Explore the hunts", objectN: "Object {code}", object: "Object",
    finalWhistleTitle: "Final whistle!", finishText: "You solved every challenge. Now get ready to teach your class what you found out.",
    step1: "Step 1 · The big question", bigPh: "Discuss as a team first, then write your answer.", step2: "Step 2 · How you solved it",
    hardestQ: "Which challenge was the hardest?", chooseOne: "Choose one", howCrack: "How did you finally crack it?", strategiesQ: "Which strategies helped you most? Pick up to 3.",
    disagreeQ: "When you disagreed, how did your team decide?", step3: "Step 3 · Your takeaway", takeawayQ: "One sentence your class should remember:",
    buildPres: "Build our presentation", presTip: "Tip: give each team member one slide to present. Aim for about 2 minutes in total.",
    step4: "Step 4 · Your report", reportText: "Save a PDF with your answers, photos, designs and reflection, and send it to yourself or your teacher.",
    savePdf: "Save or share PDF report", orEmail: "Or email it", askTeacherEmail: "Ask your teacher which address to use.", emailReport: "Email the report",
    making: "Making your report…", sending: "Sending…", shared: "Report shared.",
    downloaded: "The report should now be in your downloads. If nothing happened, this browser blocks downloads: try another browser.",
    pdfErr: "Couldn't make the report: {msg}", mailSent: "Sent to {to}. Check the inbox (and the spam folder).", mailErr: "Couldn't send the email ({msg}). Use “Save or share” instead.",
    shareText: "Our report from the {museum}.",
    strat_1: "Looked really closely", strat_2: "Read the labels", strat_3: "Split up and searched", strat_4: "Talked it through", strat_5: "Ruled out wrong answers",
    strat_6: "Tested an idea", strat_7: "Spotted a pattern", strat_8: "Compared with something we know", strat_9: "Used a hint", strat_10: "Asked someone",
    pdfTeamReport: "Team report", pdfPoints: "Points: {p} of {m}    Time: {t} min    Hints used: {h}", pdfBigQ: "Our big question", pdfTakeaway: "Our takeaway",
    pdfHow: "How we solved it", pdfHardest: "Hardest challenge: {title}", pdfStrategies: "Strategies that helped: {list}", pdfTeamwork: "Teamwork: {text}",
    pdfChallenges: "The challenges", pdfOurAnswer: "Our answer: {a}", pdfWeWrote: "We wrote: {a}", pdfEnding: "Ending: {a}", pdfNote: "Reporter's note: {a}",
    pdfLearned: "What we learned: {a}", notAnswered: "(not answered)", pdfMission: "Personal mission for {name} ({role})",
    slideN: "Slide {n}", presentedBy: "Presented by {name}", ptsChip: "points", challengesChip: "challenges", minChip: "min", ourBigQ: "Our big question",
    addAnswerPrev: "Add your answer on the previous screen.", whatWeFound: "What we found", ourEvidence: "Our evidence", hardestT: "Hardest: {title}", ourStrategies: "Our strategies",
    teamwork: "Teamwork:", rememberThis: "Remember this", addTakeaway: "Add your takeaway on the previous screen.", edit: "Edit", prevSlide: "Previous slide", nextSlide: "Next slide",
    full: "Full", ourMissions: "Personal missions", missionsTitle: "Everyone had a mission", presentation: "Presentation",
    teachersStaff: "Teachers and staff", runHunt: "Run a class hunt",
    runHuntText: "Students scan a QR code with their phone camera and the hunt opens in the browser. Nothing to install. Give each group its own QR code so the groups start at different exhibits.",
    suggestedVisit: "Suggested visit (about 2 hours)",
    plan1: "Kick-off, 10 min. Form teams of 2–4 with one phone each. Hand out the group QR codes. Explain the roles: Captain, Scout, Analyst, Reporter.",
    plan2: "The hunt, 60–90 min. Each challenge unlocks only when the one before is solved. Every few challenges, one student gets a personal mission.",
    plan3: "Prepare, 10 min. Teams answer the big question, reflect on how they solved the challenges, and save their PDF report.",
    plan4: "Present, 20–30 min. Each team presents its slides (2 min). Classmates ask one question per team.",
    progressSaved: "Progress is saved on each phone. If a team is truly stuck, museum staff can unlock a challenge with the staff code (no points awarded).",
    editContent: "Edit the content", editContentText: "Change questions, answers, pictures, personal missions and translations, then test them on this device before publishing.",
    openEditor: "Open the content editor", tryFormats: "Try every question format",
    tryFormatsText: "A demo hunt with one challenge of each type, all unlocked. For planning only; students don't see it.", openX: "Open “{title}”",
    qrGroups: "QR codes for groups", qrLanguage: "These QR codes open the hunt in {lang}. Change the language at the top to print codes for another language.",
    allTeams: "All teams", startsAt: "Starts at: {title}", objectLabels: "Object labels",
    objectLabelsText: "Print these and place them next to the objects. Scanning one with any phone camera opens the object's information card. During a hunt, it also solves a “Find and scan” challenge for that object.",
    resetPhone: "Reset this phone", resetText: "Clears all saved progress, photos and designs on this device. Use it before handing a museum tablet to the next group.",
    resetYes: "Yes, clear everything", cancel: "Cancel", resetBtn: "Reset progress", progressCleared: "Progress cleared.", qrFail: "The QR code component didn't load.",
    draftBanner: "Test mode: this hunt uses unpublished changes from the content editor on this device. Every challenge is unlocked.",
    backToEditor: "Back to the editor", discardDraft: "Stop testing",
    loadErrTitle: "Couldn't load the hunt", loadErrText: "Check your connection and reload the page."
  };

  const BASE_POINTS = 100, HINT_COST = 20, WRONG_COST = 10, MIN_POINTS = 20;
  const ROLE_NAMES = ["Captain", "Scout", "Analyst", "Reporter"];
  const PEN_COLORS = ["#111111", "#C62839", "#1E6FD9", "#1E8A4C", "#F5C400", "#FF7A59", "#7A3EC8", "#FFFFFF"];
  const KIT_COLORS = ["#C62839", "#7F1D1D", "#1E3A8A", "#38BDF8", "#1E8A4C", "#86EFAC", "#F5C400", "#FF7A59", "#7A3EC8", "#F472B6", "#111111", "#9CA3AF", "#FFFFFF"];
  const KIT_PARTS = ["c1", "c2", "sleeves", "collar", "numColor"];
  const PATTERNS = ["plain", "stripes", "hoops", "halves", "sash", "chevron"];
  const GRASS = "#2E7D32";
  const RTL = ["ar", "he", "fa", "ur"];
  const LIBS = {
    jspdf: "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",
    jsqr: "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js"
  };

  const app = document.getElementById("app");
  const config = {
    museum: "Football Museum",
    reportEmailEndpoint: "",
    defaultLanguage: "en",
    languages: [{ code: "en", label: "English" }],
    levels: [{ id: "younger", label: "Ages 8–11" }, { id: "middle", label: "Ages 12–15" }, { id: "older", label: "Ages 16+" }]
  };
  let lang = "en", L = {};
  let baseObjects = {}, objects = {};
  let huntIndex = [];                         // [{ id, h }] in the default language
  let titles = {};                            // id -> translated listing info
  let hunt = null, meta = {}, S = null;       // current hunt (translated), its flags, its saved state
  let view = "home", pos = 0;
  let cleanups = [], ui = {};
  let objectCode = null;

  /* ---------- utils ---------- */
  function t(k, v) { let s = L[k] ?? STR[k] ?? k; if (v) s = s.replace(/\{(\w+)\}/g, (m, n) => (v[n] ?? m)); return s; }
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ß/g, "ss").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const words = (s) => (String(s || "").trim().match(/\S+/g) || []).length;
  const $ = (sel) => app.querySelector(sel);
  const $$ = (sel) => Array.from(app.querySelectorAll(sel));
  const every = (fn, ms) => { const h = setInterval(fn, ms); cleanups.push(() => clearInterval(h)); };
  function cleanup() { cleanups.splice(0).forEach((f) => { try { f(); } catch (e) {} }); try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  const fmtTime = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); const m = Math.floor(s / 60); return m + ":" + String(s % 60).padStart(2, "0"); };
  const fmtNum = (n) => { try { return Number(n).toLocaleString(lang); } catch (e) { return String(n); } };
  function toast(msg) { const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
  function seededShuffle(arr, seed) {
    const a = arr.slice(); let h = 0; for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    for (let i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.length > 1 && a.every((x, i) => x === arr[i])) a.push(a.shift());
    return a;
  }
  const libs = {};
  function loadScript(src) {
    return libs[src] || (libs[src] = new Promise((res, rej) => {
      const s = document.createElement("script"); s.src = src; s.onload = res;
      s.onerror = () => { delete libs[src]; s.remove(); rej(new Error("A component couldn't load. Check the internet connection.")); };
      document.head.appendChild(s);
    }));
  }
  function lum(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [n >> 16 & 255, n >> 8 & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  }
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const ico = {
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
    check: "✓"
  };
  const setAccent = (c) => document.documentElement.style.setProperty("--hunt", c || "#F5C400");

  // Translation files only need the texts. They are merged over the main file by station id and array position.
  function merge(b, o) {
    if (o === undefined || o === null) return b;
    if (Array.isArray(b) && Array.isArray(o)) {
      if (b.length && b[0] && typeof b[0] === "object" && !Array.isArray(b[0]) && o.length === b.length) return b.map((x, i) => merge(x, o[i]));
      return o;
    }
    if (b && typeof b === "object" && !Array.isArray(b) && o && typeof o === "object" && !Array.isArray(o)) {
      const r = Object.assign({}, b); for (const k of Object.keys(o)) r[k] = merge(b[k], o[k]); return r;
    }
    return o;
  }
  function mergeHunt(base, tr) {
    if (!tr) return base;
    const { stations, missions, ...rest } = tr;
    const out = merge(Object.assign({}, base, { stations: undefined, missions: undefined }), rest);
    const byId = (list, id) => (list || []).find((x) => x.id === id);
    out.stations = base.stations.map((s) => merge(s, byId(stations, s.id)));
    out.missions = (base.missions || []).map((s) => merge(s, byId(missions, s.id)));
    return out;
  }

  /* ---------- storage (best effort: the app works without it) ---------- */
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const KEY = (id) => (meta.draft ? "museum-hunt-test:" : "museum-hunt:") + id;
  const LAST = "museum-hunt:last", LANG_KEY = "museum-hunt:lang";
  const DRAFT = (id, lg) => "museum-hunt:draft:" + lg + ":" + id;
  const DRAFT_OBJ = (lg) => "museum-hunt:draft-objects:" + lg;
  function load(id) { const raw = store.get(KEY(id)); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  function save() {
    if (!hunt || !S) return;
    if (!store.set(KEY(hunt.id), JSON.stringify(S))) toast(t("storageFull"));
    if (!meta.draft) store.set(LAST, hunt.id);
  }
  const freshState = () => ({ team: { name: "", players: [] }, level: null, group: null, order: null, startedAt: null, finishedAt: null, stations: {}, reflection: { strategies: [] } });
  const st = (id) => (S.stations[id] = S.stations[id] || { solved: false, attempts: 0, hints: 0, points: 0 });

  /* ---------- loading: settings, languages, hunts ---------- */
  async function getJSON(url) { const r = await fetch(url, { cache: "no-cache" }); if (!r.ok) throw new Error(url + " " + r.status); return r.json(); }
  const tryJSON = (url) => getJSON(url).catch(() => null);
  async function loadIndex() {
    if (huntIndex.length) return;
    const idx = await getJSON("hunts/index.json");
    const ids = Array.isArray(idx) ? idx : idx.hunts;
    if (!Array.isArray(idx)) Object.assign(config, idx.settings || {});
    baseObjects = (await tryJSON("hunts/objects.json")) || {};
    huntIndex = await Promise.all(ids.map(async (id) => ({ id, h: await getJSON("hunts/" + id + ".json") })));
    const saved = store.get(LANG_KEY), browser = (navigator.language || "").slice(0, 2);
    const codes = config.languages.map((l) => l.code);
    await setLang(codes.includes(saved) ? saved : codes.includes(browser) ? browser : config.defaultLanguage);
  }
  const isDefaultLang = () => lang === config.defaultLanguage;
  const langLabel = (c) => (config.languages.find((l) => l.code === c) || { label: c }).label;
  const translations = {};
  async function translation(id) {
    if (isDefaultLang()) return null;
    const k = lang + ":" + id;
    if (!(k in translations)) translations[k] = await tryJSON("hunts/" + lang + "/" + id + ".json");
    return translations[k];
  }
  async function setLang(code) {
    lang = code; store.set(LANG_KEY, code);
    L = isDefaultLang() ? {} : (await tryJSON("lang/" + code + ".json")) || {};
    document.documentElement.lang = code;
    document.documentElement.dir = RTL.includes(code) ? "rtl" : "ltr";
    const draftObj = store.get(DRAFT_OBJ(lang));
    objects = draftObj ? JSON.parse(draftObj) : isDefaultLang() ? baseObjects : merge(baseObjects, await tryJSON("hunts/" + lang + "/objects.json"));
    titles = {};
    await Promise.all(huntIndex.map(async ({ id, h }) => { const tr = await translation(id); titles[id] = { title: (tr && tr.title) || h.title, subtitle: (tr && tr.subtitle) || h.subtitle }; }));
  }
  function draftOf(id) { const raw = store.get(DRAFT(id, lang)); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
  const huntExists = (id) => huntIndex.some((x) => x.id === id) || !!draftOf(id);
  async function getHunt(id) {
    const draft = draftOf(id);
    if (draft) return { h: draft, meta: { draft: true, translated: true } };
    const base = huntIndex.find((x) => x.id === id).h;
    if (isDefaultLang()) return { h: base, meta: { translated: true } };
    const tr = await translation(id);
    return { h: mergeHunt(base, tr), meta: { translated: !!tr } };
  }

  /* ---------- levels, routes and personal missions ---------- */
  const levelsOf = (h) => h.levels || config.levels || [];
  const routesOf = (h) => (h.sequential === false ? 1 : h.routes || 1);
  const lvlText = (l) => L["level_" + l.id] || l.label;
  const levelLabel = (h, id) => { const l = levelsOf(h).find((x) => x.id === id); return l ? lvlText(l) : ""; };
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[S && S.level] ?? v.default ?? Object.values(v)[0] : v);
  function resolve(s) { const v = s.variants && S && S.level && s.variants[S.level]; return v ? Object.assign({}, s, v) : s; }
  const forLevel = (list, level) => (list || []).filter((s) => !s.only || !level || s.only.includes(level));
  function buildOrder(h, level, group, players) {
    const list = forLevel(h.stations, level);
    const first = list.filter((s) => s.pin === "first"), last = list.filter((s) => s.pin === "last");
    const blocks = [];
    list.filter((s) => !s.pin).forEach((s) => {
      const b = blocks[blocks.length - 1];
      if (s.follows && b && b[b.length - 1].id === s.follows) b.push(s); else blocks.push([s]);
    });
    const R = routesOf(h), g = Math.max(1, Math.min(R, group || 1));
    const off = blocks.length ? Math.round((g - 1) * blocks.length / R) % blocks.length : 0;
    const ids = first.concat(...blocks.slice(off), ...blocks.slice(0, off), last).map((s) => s.id);
    // Personal missions: one after every N challenges, given to whoever holds that role at that moment,
    // spread so that different people get missions.
    const N = h.missionEvery ?? 3;
    let pool = forLevel(h.missions, level);
    if (!N || !pool.length) return ids;
    const shift = (g - 1) % pool.length; pool = pool.slice(shift).concat(pool.slice(0, shift));
    const ppl = (players || []).filter(Boolean), out = [], used = new Set(), count = {};
    const holder = (role, p) => (ppl.length < 2 ? "_" : ppl[(ROLE_NAMES.indexOf(role) + p) % ppl.length]);
    ids.forEach((id, k) => {
      out.push(id);
      if ((k + 1) % N === 0 && k < ids.length - 1) {
        const p = out.length, cands = pool.filter((m) => !used.has(m.id));
        if (!cands.length) return;
        cands.sort((a, b) => (count[holder(a.role, p)] || 0) - (count[holder(b.role, p)] || 0));
        const m = cands[0]; used.add(m.id); count[holder(m.role, p)] = (count[holder(m.role, p)] || 0) + 1; out.push(m.id);
      }
    });
    return out;
  }
  const findItem = (id) => hunt.stations.find((s) => s.id === id) || (hunt.missions || []).find((s) => s.id === id);
  function seq() {
    if (!S.order) S.order = buildOrder(hunt, S.level, S.group, S.team.players);
    return S.order.map(findItem).filter(Boolean).map(resolve);
  }
  const isMission = (s) => !!(s && s.role);
  function rolesFor(i) {
    const p = S.team.players.filter(Boolean);
    if (p.length < 2) return null;
    return ROLE_NAMES.map((r, k) => ({ role: r, who: p[(k + i) % p.length] }));
  }
  function holderAt(role, i) { const r = rolesFor(i), f = r && r.find((x) => x.role === role); return f ? f.who : ""; }
  const fillName = (txt, s, i) => String(txt ?? "").replace(/\{name\}/g, holderAt(s.role, i) || "").replace(/\{role\}/g, t("role_" + s.role));
  const objFor = (code) => objects[code] || objects[Object.keys(objects).find((k) => norm(k) === norm(code))];
  const codesOf = (tk) => tk.codes || [tk.object];

  /* ---------- progress ---------- */
  const isSolved = (s) => !!(s && S.stations[s.id] && S.stations[s.id].solved);
  const solvedCount = () => seq().filter(isSolved).length;
  const allSolved = () => solvedCount() === seq().length;
  const currentIndex = () => { const q = seq(); const i = q.findIndex((s) => !isSolved(s)); return i < 0 ? q.length - 1 : i; };
  const openAll = () => hunt.sequential === false || meta.draft;
  const unlocked = (i) => openAll() || i <= currentIndex() || isSolved(seq()[i]);
  const totalPoints = () => seq().reduce((a, s) => a + ((S.stations[s.id] && S.stations[s.id].points) || 0), 0);
  const totalHints = () => seq().reduce((a, s) => a + ((S.stations[s.id] && S.stations[s.id].hints) || 0), 0);
  const maxPoints = () => seq().length * BASE_POINTS;
  function award(id) {
    const s = st(id);
    s.solved = true;
    s.points = Math.max(MIN_POINTS, BASE_POINTS - s.hints * HINT_COST - s.attempts * WRONG_COST);
    s.solvedAt = Date.now();
    save();
  }
  function imagesOf(s, x) {
    const out = [];
    if (x.image) out.push({ src: x.image, caption: x.text || s.title });
    if (x.shots) Object.keys(x.shots).forEach((k) => out.push({ src: x.shots[k], caption: (s.task.items || [])[k] || s.title }));
    return out;
  }

  /* ---------- router ---------- */
  function parseHash(raw) {
    if (raw === "teacher" || raw === "editor") return { view: raw };
    let lg = null, m, rest = raw;
    if ((m = rest.match(/^(.*)-([a-z]{2})$/)) && config.languages.some((l) => l.code === m[2]) && !huntExists(rest) && !objFor(rest.replace(/^obj-/i, ""))) { rest = m[1]; lg = m[2]; }
    if (/^obj-/i.test(rest)) return { view: "object", code: rest.slice(4), lang: lg };
    if (huntExists(rest)) return { view: "hunt", id: rest, lang: lg };
    if ((m = rest.match(/^(.*)-g(\d+)$/)) && huntExists(m[1])) return { view: "hunt", id: m[1], group: +m[2], lang: lg };
    return { view: "home", lang: lg };
  }
  async function openHunt(id, group) {
    const r = await getHunt(id);
    hunt = r.h; meta = r.meta;
    S = load(id) || freshState();
    if (group && !S.startedAt) S.group = group;
    setAccent(hunt.accent);
    view = !S.startedAt ? "intro" : S.finishedAt || allSolved() ? "finish" : "map";
    pos = S.startedAt ? currentIndex() : 0;
    ui = {};
  }
  async function route() {
    cleanup();
    const raw = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    try {
      await loadIndex();
      const r = parseHash(raw);
      if (r.lang && r.lang !== lang) await setLang(r.lang);
      if (r.view === "teacher" || r.view === "editor") { hunt = null; S = null; meta = {}; view = r.view; setAccent(); ui = {}; }
      else if (r.view === "object") { objectCode = r.code; await prepareObject(); }
      else if (r.view === "hunt") {
        if (!hunt || hunt.id !== r.id || ["teacher", "object", "home", "editor"].includes(view)) await openHunt(r.id, r.group);
        else if (r.group && !S.startedAt) S.group = r.group;
      } else { hunt = null; S = null; meta = {}; view = "home"; setAccent(); }
    } catch (e) {
      app.innerHTML = '<div class="stack" style="padding-top:40px"><h2>' + esc(t("loadErrTitle")) + "</h2><p>" + esc(t("loadErrText")) + '</p><p class="small muted">' + esc(e.message) + "</p></div>";
      return;
    }
    render();
  }
  function go(v, idx) { cleanup(); view = v; if (idx != null) pos = idx; ui = {}; render(); window.scrollTo(0, 0); }
  async function changeLang(code) {
    await setLang(code);
    if (hunt && !meta.draft) { const r = await getHunt(hunt.id); hunt = r.h; meta = r.meta; }
    if (view === "editor") { location.reload(); return; }
    render();
  }

  /* ---------- render ---------- */
  const after = {};
  function render() {
    cleanup();
    document.body.classList.toggle("wide", view === "editor");
    const r = { home: vHome, intro: vIntro, map: vMap, station: vStation, finish: vFinish, present: vPresent, teacher: vTeacher, object: vObject, editor: vEditor }[view] || vHome;
    app.innerHTML = r();
    const ls = $("#langsel"); if (ls) ls.addEventListener("change", () => changeLang(ls.value));
    after[view] && after[view]();
  }
  function langSelect(cls) {
    if (config.languages.length < 2) return "";
    return '<select id="langsel" class="langsel ' + (cls || "") + '" aria-label="' + esc(t("language")) + '">' +
      config.languages.map((l) => '<option value="' + esc(l.code) + '"' + (l.code === lang ? " selected" : "") + ">" + esc(l.label) + "</option>").join("") + "</select>";
  }
  function band(title, opts = {}) {
    return '<header class="band">' +
      (opts.back ? '<button class="iconbtn" data-act="' + opts.back + '" aria-label="' + esc(t("back")) + '">←</button>' : "") +
      '<div class="title">' + esc(title) + "</div>" + langSelect() +
      (opts.score !== false && S && S.startedAt ? '<div class="score" aria-label="' + esc(t("score")) + '">' + totalPoints() + "</div>" : "") +
      "</header>" + (meta.draft && hunt ? '<div class="draftbar"><span>' + esc(t("draftBanner")) + '</span><span class="row"><button class="linkbtn" data-act="toeditor">' + esc(t("backToEditor")) + '</button><button class="linkbtn" data-act="stoptest">' + esc(t("discardDraft")) + "</button></span></div>" : "") +
      (hunt && !meta.translated && !meta.draft ? '<div class="draftbar">' + esc(t("notTranslated")) + "</div>" : "");
  }
  function pitchSVG() {
    return '<svg class="pitch" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2">' +
      '<rect x="10" y="10" width="380" height="240"/><line x1="200" y1="10" x2="200" y2="250"/><circle cx="200" cy="130" r="38"/>' +
      '<rect x="10" y="70" width="56" height="120"/><rect x="334" y="70" width="56" height="120"/><circle cx="200" cy="130" r="3" fill="#fff"/></svg>';
  }

  /* HOME */
  function vHome() {
    return '<section class="hero">' + pitchSVG() +
      '<div class="stack"><div class="row between"><div class="kicker">' + esc(t("appKicker", { museum: config.museum })) + "</div>" + langSelect("onturf") + "</div><h1>" + esc(t("heroTitle")).replace(/\n/g, "<br>") + "</h1>" +
      '<p style="max-width:34ch">' + esc(t("heroText")) + "</p></div></section>" +
      '<div class="stack" style="margin-top:24px"><div class="label">' + esc(t("chooseHunt")) + "</div>" +
      huntIndex.filter((x) => !x.h.staff).map(({ id, h }) => {
        const raw = store.get("museum-hunt:" + id); let done = 0; try { done = raw ? Object.values(JSON.parse(raw).stations || {}).filter((x) => x.solved).length : 0; } catch (e) {}
        const tt = titles[id] || h;
        return '<button class="card huntcard" data-act="open" data-id="' + esc(id) + '" style="--c:' + esc(h.accent) + '"><span class="stripe"></span><span class="body">' +
          "<h3>" + esc(tt.title) + '</h3><span class="muted">' + esc(tt.subtitle) + '</span><span class="small muted">' + esc(t("challengesCount", { n: h.stations.length })) + " · " + esc(h.duration) +
          (done ? " · <b>" + esc(t("solvedOnPhone", { n: done })) + "</b>" : "") + "</span></span></button>";
      }).join("") +
      '<div class="pitch-line" style="margin-top:12px"></div><button class="linkbtn" data-act="teacher">' + esc(t("forStaff")) + "</button></div>";
  }

  /* INTRO / TEAM SETUP */
  function vIntro() {
    const p = S.team.players.concat(["", "", "", ""]).slice(0, Math.max(4, S.team.players.length));
    const levels = levelsOf(hunt), R = routesOf(hunt), hasMissions = (hunt.missions || []).length && (hunt.missionEvery ?? 3);
    return band(hunt.title, { back: "home", score: false }) +
      '<div class="stack" style="margin-top:22px">' +
      '<div class="stack-sm"><div class="label">' + esc(hunt.subtitle) + "</div><h1>" + esc(hunt.title) + '</h1><p class="pre">' + esc(pick(hunt.intro)) + "</p></div>" +
      '<div class="card stack"><h3>' + esc(t("howItWorks")) + "</h3>" +
      '<ol class="prompts"><li><b>' + esc(t("how1")) + "</b></li><li>" + esc(t("how2", { n: HINT_COST })) + "</li><li>" + esc(t("how3")) + "</li>" +
      (hasMissions ? "<li>" + esc(t("how4")) + "</li>" : "") + "<li>" + esc(t("how5")) + "</li></ol></div>" +
      '<form class="card stack" id="teamform"><h3>' + esc(t("yourTeam")) + "</h3>" +
      '<label class="stack-sm"><span class="label">' + esc(t("teamName")) + '</span><input type="text" id="teamname" maxlength="40" required placeholder="' + esc(t("teamNamePh")) + '" value="' + esc(S.team.name) + '"></label>' +
      '<div class="stack-sm"><span class="label">' + esc(t("playerNames")) + '</span><div class="players">' +
      p.map((n, i) => '<input type="text" id="player' + i + '" maxlength="20" placeholder="' + esc(t("playerN", { n: i + 1 })) + '" value="' + esc(n) + '" aria-label="' + esc(t("playerN", { n: i + 1 })) + '">').join("") +
      "</div></div>" +
      (levels.length ? '<fieldset class="stack-sm"><legend class="label">' + esc(t("ageGroup")) + '</legend><div class="row">' +
        levels.map((l, i) => '<label class="chip radio"><input type="radio" name="level" value="' + esc(l.id) + '"' + (S.level === l.id ? " checked" : "") + (i === 0 ? " required" : "") + "><span>" + esc(lvlText(l)) + "</span></label>").join("") +
        "</div></fieldset>" : "") +
      (R > 1 ? '<fieldset class="stack-sm"><legend class="label">' + esc(t("yourGroup")) + '</legend><div class="row">' +
        Array.from({ length: R }, (_, i) => i + 1).map((g) => '<label class="chip radio"><input type="radio" name="group" value="' + g + '"' + (S.group === g ? " checked" : "") + (g === 1 ? " required" : "") + "><span>" + esc(t("groupN", { n: g })) + "</span></label>").join("") +
        '</div><span class="small muted">' + esc(S.group ? t("groupFromQR") : t("groupAsk")) + " " + esc(t("groupWhy")) + "</span></fieldset>" : "") +
      '<div class="stack-sm"><span class="label">' + esc(t("rolesRotate")) + '</span><div class="roles">' +
      ROLE_NAMES.map((r) => '<div class="role"><b>' + esc(t("role_" + r)) + '</b><div class="small muted">' + esc(t("job_" + r)) + "</div></div>").join("") + "</div></div>" +
      '<button class="btn primary block" type="submit">' + esc(t("kickOff")) + "</button></form></div>";
  }
  after.intro = () => {
    $("#teamform").addEventListener("submit", (e) => {
      e.preventDefault();
      const lv = $('input[name="level"]:checked'), gr = $('input[name="group"]:checked');
      S.team.name = $("#teamname").value.trim();
      S.team.players = $$('[id^="player"]').map((i) => i.value.trim()).filter(Boolean);
      S.level = lv ? lv.value : null;
      S.group = gr ? +gr.value : S.group || 1;
      S.order = buildOrder(hunt, S.level, S.group, S.team.players);
      S.startedAt = S.startedAt || Date.now();
      save(); go("station", currentIndex());
    });
  };

  /* MAP (match timeline) */
  function vMap() {
    const q = seq(), cur = currentIndex();
    const elapsed = (S.finishedAt || Date.now()) - S.startedAt;
    const info = [routesOf(hunt) > 1 ? t("groupN", { n: S.group }) : "", levelLabel(hunt, S.level)].filter(Boolean).join(" · ");
    return band(hunt.title, { back: "home" }) +
      '<div class="stack" style="margin-top:20px">' +
      '<div class="stack-sm"><div class="label">' + esc(S.team.name) + (info ? " · " + esc(info) : "") + "</div><h2>" + esc(t("matchProgress")) + "</h2></div>" +
      '<div class="statrow"><div class="stat"><div class="label">' + esc(t("solved")) + '</div><div class="v">' + solvedCount() + "/" + q.length + "</div></div>" +
      '<div class="stat"><div class="label">' + esc(t("time")) + '</div><div class="v" id="elapsed">' + fmtTime(elapsed) + "</div></div>" +
      '<div class="stat"><div class="label">' + esc(t("hints")) + '</div><div class="v">' + totalHints() + "</div></div></div>" +
      '<ol class="timeline">' + q.map((s, i) => {
        const x = S.stations[s.id] || {}, open = unlocked(i), mis = isMission(s);
        const cls = (x.solved ? "done" : i === cur ? "current" : open ? "open" : "locked") + (mis ? " mission" : "");
        const who = mis ? holderAt(s.role, i) : "";
        const sub = !open ? t("lockedHint") : mis ? (who ? t("forName", { name: who }) + " · " : "") + t("role_" + s.role) : s.zone;
        return '<li><button class="stop ' + cls + '" data-act="station" data-i="' + i + '"' + (open ? "" : " disabled") + ">" +
          '<span class="dot">' + (x.solved ? ico.check : !open ? ico.lock : mis ? ico.star : i + 1) + "</span>" +
          '<span class="meta"><strong>' + (open ? (mis ? esc(t("missionShort")) + ": " : "") + esc(fillName(s.title, s, i)) : esc(t("locked"))) + '</strong><span class="small muted">' + esc(sub) + "</span></span>" +
          '<span class="pts">' + (x.solved ? "+" + x.points : "") + "</span></button></li>";
      }).join("") + "</ol>" +
      (allSolved() ? '<button class="btn primary block" data-act="finish">' + esc(t("finalWhistle")) + "</button>" : '<button class="btn primary block" data-act="station" data-i="' + cur + '">' + esc(t("goToChallenge", { n: cur + 1 })) + "</button>") +
      "</div>";
  }
  after.map = () => { if (!S.finishedAt) every(() => { const el = $("#elapsed"); if (el) el.textContent = fmtTime(Date.now() - S.startedAt); }, 1000); };

  /* STATION */
  function vStation() {
    const q = seq();
    if (pos >= q.length || !unlocked(pos)) pos = currentIndex();
    const s = q[pos], x = st(s.id), mis = isMission(s), roles = rolesFor(pos);
    const who = mis ? holderAt(s.role, pos) : "";
    let html = band((pos + 1) + " / " + q.length + " · " + fillName(s.title, s, pos), { back: "map" }) +
      '<article class="stack" style="margin-top:20px">' +
      '<div class="stack-sm"><div class="label">' + (mis ? esc(t("personalMission")) + " · " + esc(t("role_" + s.role)) : esc(t("challengeN", { n: pos + 1 })) + " · " + esc(t("type_" + s.task.type))) + "</div>" +
      "<h1>" + esc(fillName(s.title, s, pos)) + '</h1><div class="zone">' + ico.pin + esc(s.zone || "") + "</div></div>";
    if (mis) html += '<div class="missioncard">' + ico.star + '<div class="stack-sm"><span class="label">' + esc(who ? t("missionFor") : t("yourMission")) + "</span>" + (who ? '<span class="name">' + esc(who) + "</span>" : "") +
      '<span class="small">' + esc(t("role_" + s.role)) + ": " + esc(t("job_" + s.role)) + "</span></div></div>";
    else if (roles) html += '<div class="rolestrip" aria-label="' + esc(t("rolesForChallenge")) + '">' + roles.map((r) => '<span class="chip"><b>' + esc(t("role_" + r.role)) + "</b> " + esc(r.who) + "</span>").join("") + "</div>";
    html += '<p class="pre">' + esc(fillName(pick(s.challenge), s, pos)) + "</p>";
    if (s.think && !x.solved) html += '<div class="think stack-sm"><div class="label">' + esc(t("beforeAnswer")) + "</div><p>" + esc(pick(s.think)) + "</p></div>";
    if (s.media) html += mediaHTML(s.media);
    html += '<div id="task">' + (x.solved ? solvedHTML(s, x) : taskHTML(s, x)) + "</div>";
    if (!x.solved && s.hints && s.hints.length) html += hintsHTML(s, x);
    if (!x.solved) html += '<div class="row" style="justify-content:flex-end"><button class="linkbtn small" data-act="staff">' + esc(t("staffUnlock")) + "</button></div>";
    return html + "</article>";
  }
  function hintsHTML(s, x) {
    const shown = s.hints.slice(0, x.hints);
    return '<section class="hints" aria-live="polite">' + shown.map((h, i) => '<div class="hint"><span class="label">' + esc(t("hintN", { n: i + 1 })) + "</span><span>" + esc(h) + "</span></div>").join("") +
      (x.hints < s.hints.length ? '<button class="btn ghost" data-act="hint">' + esc(t(x.hints ? "anotherHint" : "needHint", { n: HINT_COST })) + "</button>" : "") + "</section>";
  }
  function feedbackHTML(f) {
    return '<div class="feedback ' + f.kind + (f.kind === "bad" ? " shake" : "") + '" role="status"><span class="card-ico">' + (f.kind === "good" ? "✓" : "") + '</span><div class="stack-sm"><b>' + esc(f.title) + "</b><span>" + esc(f.text) + "</span></div></div>";
  }
  function checklistHTML(tk) {
    if (!tk.checklist) return "";
    return '<fieldset class="card stack-sm" style="margin:0"><legend class="label" style="padding:0 6px">' + esc(t("teamCheck")) + '</legend><div class="checks">' +
      tk.checklist.map((c, i) => '<label><input type="checkbox" class="chk" id="chk' + i + '"' + ((ui.checks || [])[i] ? " checked" : "") + "><span>" + esc(fillName(c, ui.s, pos)) + "</span></label>").join("") + "</div></fieldset>";
  }
  function openTaskHTML(tk, btn) {
    return checklistHTML(tk) +
      (tk.label ? '<label class="stack-sm"><span class="label">' + esc(fillName(tk.label, ui.s, pos)) + '</span><textarea id="consensus">' + esc(ui.draft || "") + "</textarea>" +
        '<span class="wordcount" id="wc">' + esc(t("wordsCount", { n: words(ui.draft), min: tk.minWords || 1 })) + "</span></label>" : "") +
      '<button class="btn primary block" data-act="submitopen" id="submitopen" disabled>' + esc(tk.button || btn) + '</button><p class="small muted center" id="why"></p>';
  }
  function timerHTML(seconds, started, act, idleMsg, label) {
    return '<div class="timer"><div class="clock" id="clock">' + fmtTime(seconds * 1000) + '</div><div class="stack-sm"><div class="label">' + esc(label) + '</div><div class="bar"><i id="tbar"></i></div><div class="small muted" id="tmsg">' +
      (started ? "" : esc(idleMsg)) + "</div></div></div>" + (started ? "" : '<button class="btn primary block" data-act="' + act + '">' + esc(t("startClock")) + "</button>");
  }
  function runTimer(seconds, start, runningMsg, doneMsg) {
    const tick = () => {
      const left = seconds * 1000 - (Date.now() - start); const c = $("#clock"); if (!c) return;
      c.textContent = fmtTime(left);
      $("#tbar").style.width = Math.min(100, 100 * (1 - left / (seconds * 1000))) + "%";
      $("#tmsg").textContent = left > 0 ? runningMsg : doneMsg;
      ui.refresh && ui.refresh();
    };
    tick(); every(tick, 1000);
  }
  const records = (tk) => (tk.record ? [].concat(tk.record) : []);

  function taskHTML(s, x) {
    const tk = s.task, fb = ui.feedback ? feedbackHTML(ui.feedback) : "";
    ui.s = s;
    switch (tk.type) {
      case "choice": {
        const wrong = x.wrong || [];
        return '<div class="stack"><div class="opts" role="group" aria-label="' + esc(t("answers")) + '">' + tk.options.map((o, i) =>
          '<button class="opt' + (wrong.includes(i) ? " wrong" : "") + '" data-act="choose" data-i="' + i + '"' + (wrong.includes(i) ? " disabled" : "") + '><span class="k">' + "ABCDEFGH"[i] + "</span><span>" + esc(o.text) + "</span></button>").join("") +
          "</div>" + fb + "</div>";
      }
      case "text":
        return '<form class="stack" id="textform"><label class="stack-sm"><span class="label">' + esc(tk.label || t("yourAnswer")) + "</span>" +
          '<input type="text" class="big" id="answer" autocomplete="off" inputmode="' + esc(tk.inputmode || "text") + '" value="' + esc(ui.draft || "") + '"></label>' + fb +
          '<button class="btn primary block" type="submit">' + esc(t("checkAnswer")) + "</button></form>";
      case "order": {
        const order = x.order || (x.order = seededShuffle(tk.items.map((_, i) => i), s.id + S.startedAt));
        return '<div class="stack"><div class="label">' + esc(tk.label || t("orderLabel")) + '</div><ol class="order">' + order.map((k, i) =>
          '<li><span class="n">' + (i + 1) + "</span><span>" + esc(tk.items[k]) + '</span><span class="mv">' +
          '<button data-act="up" data-i="' + i + '" aria-label="' + esc(t("moveUp")) + '"' + (i === 0 ? " disabled" : "") + ">▲</button>" +
          '<button data-act="down" data-i="' + i + '" aria-label="' + esc(t("moveDown")) + '"' + (i === order.length - 1 ? " disabled" : "") + ">▼</button></span></li>").join("") +
          "</ol>" + fb + '<button class="btn primary block" data-act="checkorder">' + esc(t("checkOrder")) + "</button></div>";
      }
      case "estimate": {
        const v = ui.est ?? (x.guesses && x.guesses.length ? x.guesses[x.guesses.length - 1].v : tk.start ?? Math.round((tk.min + tk.max) / 2));
        ui.est = v;
        return '<div class="stack"><div class="card stack-sm"><div class="label">' + esc(tk.label || t("yourEstimate")) + "</div>" +
          '<div class="estval"><output id="estout">' + fmtNum(v) + "</output> <span>" + esc(tk.unit || "") + "</span></div>" +
          '<input type="range" id="est" min="' + tk.min + '" max="' + tk.max + '" step="' + (tk.step || 1) + '" value="' + v + '" aria-label="' + esc(tk.label || t("yourEstimate")) + '">' +
          '<div class="row between small muted"><span>' + fmtNum(tk.min) + '</span><span class="row"><button class="toolbtn" data-act="estdown" aria-label="' + esc(t("lower")) + '">−</button><button class="toolbtn" data-act="estup" aria-label="' + esc(t("higher")) + '">+</button></span><span>' + fmtNum(tk.max) + "</span></div></div>" +
          (x.guesses && x.guesses.length ? '<div class="row">' + x.guesses.map((g) => '<span class="chip">' + fmtNum(g.v) + " " + esc(tk.unit || "") + " · <b>" + esc(t(g.dir === "high" ? "tooHighChip" : "tooLowChip")) + "</b></span>").join("") + "</div>" : "") +
          fb + '<button class="btn primary block" data-act="estimate">' + esc(t("lockEstimate")) + "</button></div>";
      }
      case "story": {
        const id = x.node || tk.start || "start", node = tk.nodes[id];
        if (node.end === "retry") {
          return '<div class="stack"><div class="story dead stack-sm"><div class="label">' + esc(t("deadEnd")) + '</div><p class="pre">' + esc(node.text) + "</p></div>" +
            '<button class="btn primary block" data-act="rewind">' + esc(t("goBack")) + "</button></div>";
        }
        return '<div class="stack"><div class="story stack-sm"><div class="label">' + esc(t("decisionN", { n: (x.path || []).length + 1 })) + '</div><p class="pre">' + esc(node.text) + "</p></div>" +
          '<div class="opts">' + node.choices.map((c, i) => '<button class="opt" data-act="storygo" data-i="' + i + '"><span class="k">' + "ABCDEF"[i] + "</span><span>" + esc(c.text) + "</span></button>").join("") + "</div>" + fb + "</div>";
      }
      case "spot": {
        const imgs = tk.images || [tk.image], found = x.found || [], need = tk.need || tk.spots.length, labels = tk.labels || [];
        return '<div class="stack">' + (imgs.length > 1 ? '<figure class="spotimg"><figcaption class="label">' + esc(labels[0] || t("original")) + '</figcaption><img src="' + esc(imgs[0]) + '" alt="' + esc(t("originalAlt")) + '"></figure>' : "") +
          '<figure class="spotimg"><figcaption class="label">' + esc(labels[imgs.length - 1] || t("tapDifferences")) + '</figcaption><div class="spotwrap" id="spotwrap"><img src="' + esc(imgs[imgs.length - 1]) + '" alt="' + esc(t("changedAlt")) + '" draggable="false">' +
          found.map((i) => spotMark(tk.spots[i])).join("") + "</div></figure>" +
          '<div class="row between"><b>' + esc(t("foundNofM", { n: found.length, m: need })) + '</b><span class="small muted" id="misses">' + esc(t("missedTaps", { n: x.misses || 0 })) + "</span></div>" + fb + "</div>";
      }
      case "scan":
        return '<div class="stack">' + (ui.scanning ? '<div class="scanbox"><video id="cam" playsinline muted></video><div class="scanframe"></div></div>' : "") +
          '<button class="btn primary block" data-act="scan">' + esc(t(ui.scanning ? "stopCamera" : "scanQR")) + "</button>" +
          '<form id="codeform" class="stack-sm"><label class="label" for="code">' + esc(t("typeCode")) + '</label><div class="inline"><input type="text" id="code" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn" type="submit">' + esc(t("check")) + "</button></div></form>" + fb + "</div>";
      case "photohunt": {
        const shots = x.shots || {}, need = tk.need || tk.items.length, n = Object.keys(shots).length;
        return '<div class="stack"><div class="bingo">' + tk.items.map((it, i) =>
          '<label class="bingocell' + (shots[i] ? " done" : "") + '">' + (shots[i] ? '<img src="' + shots[i] + '" alt="">' : '<span class="plus" aria-hidden="true">+</span>') +
          "<span>" + esc(it) + '</span><input type="file" accept="image/*" capture="environment" hidden data-shot="' + i + '"></label>').join("") + "</div>" +
          '<div class="row between"><b>' + esc(t("nOfMPhotos", { n, m: need })) + '</b><span class="small muted">' + esc(t("tapSquare")) + "</span></div>" + openTaskHTML(tk, t("submitCollection")) + fb + "</div>";
      }
      case "physical": {
        const c = x.count || 0, showCounter = tk.target || tk.counter;
        return '<div class="stack">' +
          (showCounter ? '<div class="card stack-sm"><div class="label">' + esc(tk.counter || t("teamCounter")) + (tk.target ? " · " + esc(t("targetN", { n: tk.target })) : "") + '</div><div class="counter"><button class="cbtn" data-act="cminus" aria-label="' + esc(t("minusOne")) + '">−</button><output id="cnt" class="cval">' + c + '</output><button class="cbtn plus" data-act="cplus" aria-label="' + esc(t("plusOne")) + '">+1</button></div>' +
            (tk.target ? '<div class="bar"><i id="cbar" style="width:' + Math.min(100, 100 * c / tk.target) + '%"></i></div>' : "") + "</div>" : "") +
          (tk.seconds ? '<div class="card stack">' + timerHTML(tk.seconds, x.timerStart, "ptimer", t("startWhenReady"), t("miniClock")) + "</div>" : "") +
          records(tk).map((r, i) => '<label class="stack-sm"><span class="label">' + esc(r) + '</span><input type="text" class="rec" id="record' + i + '" value="' + esc((ui.record || [])[i] || "") + '"></label>').join("") +
          (tk.staffCheck ? '<label class="stack-sm"><span class="label">' + esc(t("staffConfirm")) + '</span><input type="password" id="staffok" autocomplete="off"></label>' : "") +
          openTaskHTML(tk, t("weDidIt")) + fb + "</div>";
      }
      case "reaction": {
        const times = x.rtimes || [], rounds = tk.rounds || 5;
        return '<div class="stack"><button class="rxpad" id="rxpad" data-state="' + (ui.rxLast ? "result" : "idle") + '">' + esc(ui.rxLast ? t("rxNext", { ms: ui.rxLast }) : t("rxStart")) + "</button>" +
          '<div class="row between"><b>' + esc(t("rxRound", { n: Math.min(times.length + 1, rounds), m: rounds })) + '</b><span class="small muted">' + esc(t("rxPass")) + "</span></div>" +
          (times.length ? '<div class="row">' + times.map((ms) => '<span class="chip"><b>' + ms + "</b> ms</span>").join("") + "</div>" : "") + fb + "</div>";
      }
      case "huddle":
        return '<div class="stack"><div class="card stack">' + timerHTML(tk.minSeconds, x.huddleStart, "huddle", t("huddleIdle"), t("huddleLabel")) +
          '<ul class="prompts">' + tk.prompts.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul></div>" + openTaskHTML(tk, t("submitAnswer")) + fb + "</div>";
      case "write":
        return '<div class="stack">' + openTaskHTML(tk, t("submit")) + fb + "</div>";
      case "draw":
        return '<div class="stack"><div class="drawwrap"><canvas id="pad" width="1200" height="900" aria-label="' + esc(t("drawingArea")) + '"></canvas><div class="tools">' +
          PEN_COLORS.map((c, i) => '<button class="swatch' + (i === (ui.pen || 0) ? " on" : "") + '" style="background:' + c + '" data-act="pen" data-i="' + i + '" aria-label="' + esc(t("colourN", { n: i + 1 })) + '"></button>').join("") +
          '<span class="sep"></span><button class="toolbtn' + (ui.thick ? " on" : "") + '" data-act="thick">' + esc(t("thick")) + '</button><button class="toolbtn" data-act="undo">' + esc(t("undo")) + '</button><button class="toolbtn" data-act="clear">' + esc(t("clear")) + "</button></div></div>" +
          openTaskHTML(tk, t("submitDrawing")) + fb + "</div>";
      case "design": {
        const k = x.kit || (x.kit = Object.assign({ pattern: "stripes", c1: "#C62839", c2: "#FFFFFF", sleeves: "#C62839", collar: "#FFFFFF", numColor: "#111111", number: "10", name: "" }, tk.start || {}));
        return '<div class="stack"><div class="kitwrap"><div class="kitpreview" id="kitprev">' + kitSVG(k) + '</div><div class="kitmeters" id="kitmeters">' + kitMeters(k) + "</div></div>" +
          '<div class="card stack"><div class="stack-sm"><span class="label">' + esc(t("pattern")) + '</span><div class="row">' + PATTERNS.map((v) => '<button class="chip' + (k.pattern === v ? " on" : "") + '" data-act="kpat" data-v="' + v + '">' + esc(t("pat_" + v)) + "</button>").join("") + "</div></div>" +
          KIT_PARTS.map((part) => '<div class="stack-sm"><span class="label">' + esc(t("part_" + part)) + '</span><div class="swatches">' + KIT_COLORS.map((c) => '<button class="swatch sm' + (k[part] === c ? " on" : "") + '" style="background:' + c + '" data-act="kcol" data-part="' + part + '" data-v="' + c + '" aria-label="' + esc(t("part_" + part)) + " " + c + '"></button>').join("") + "</div></div>").join("") +
          '<div class="players"><label class="stack-sm"><span class="label">' + esc(t("number")) + '</span><input type="text" id="knum" maxlength="2" inputmode="numeric" value="' + esc(k.number) + '"></label><label class="stack-sm"><span class="label">' + esc(t("nameOnFront")) + '</span><input type="text" id="kname" maxlength="12" value="' + esc(k.name) + '"></label></div></div>' +
          openTaskHTML(tk, t("submitDesign")) + fb + "</div>";
      }
      case "photo": {
        if (ui.revealShown) {
          return '<div class="stack"><div class="compare"><figure><figcaption class="label">' + esc(t("yourPhoto")) + '</figcaption><img src="' + ui.photo + '" alt="' + esc(t("yourPhoto")) + '"></figure>' +
            '<figure><figcaption class="label">' + esc(t("lookingFor")) + '</figcaption><img src="' + esc(tk.reveal.image) + '" alt="' + esc(tk.reveal.alt || "") + '"></figure></div>' +
            (tk.reveal.text ? "<p>" + esc(tk.reveal.text) + "</p>" : "") + "<h3>" + esc(t("sameObject")) + "</h3>" +
            '<div class="row"><button class="btn primary" data-act="revealyes">' + esc(t("yesThat")) + '</button><button class="btn ghost" data-act="revealno">' + esc(t("noKeepLooking")) + "</button></div></div>";
        }
        return '<div class="stack"><div class="photo-drop">' +
          (ui.photo ? '<img src="' + ui.photo + '" alt="' + esc(t("yourPhoto")) + '">' : '<div class="label">' + esc(t("noPhoto")) + "</div>") +
          '<label class="btn ' + (ui.photo ? "ghost" : "primary") + '">' + esc(t(ui.photo ? "retakePhoto" : "takePhoto")) +
          '<input type="file" id="photo" accept="image/*" capture="environment" hidden></label></div>' +
          openTaskHTML(tk, t(tk.reveal ? "checkPhoto" : "submitPhoto")) + fb + "</div>";
      }
    }
    return "<p>" + esc(t("unknownType", { type: tk.type })) + "</p>";
  }
  const spotMark = (sp) => '<span class="spotmark" style="left:' + sp.x + "%;top:" + sp.y + "%;width:" + sp.r * 2 + '%"></span>';

  function solvedHTML(s, x) {
    const q = seq(), tk = s.task;
    let ev = "";
    const imgs = imagesOf(s, x);
    if (imgs.length === 1) ev += '<img class="shot" src="' + imgs[0].src + '" alt="' + esc(t("yourAnswer")) + '">';
    if (imgs.length > 1) ev += '<div class="gallery">' + imgs.map((i) => '<figure><img src="' + i.src + '" alt=""><figcaption>' + esc(i.caption) + "</figcaption></figure>").join("") + "</div>";
    if (x.answer) ev += "<p><b>" + esc(x.answer) + "</b></p>";
    if (x.text && tk.type !== "text") ev += '<p class="pre">' + esc(x.text) + "</p>";
    if (tk.type === "spot") ev += '<ul class="prompts">' + tk.spots.map((sp) => "<li>" + esc(sp.label || "") + "</li>").join("") + "</ul>";
    let objCard = "";
    if (tk.type === "scan") { const o = objFor(tk.object || codesOf(tk)[0]); if (o) objCard = objectCardHTML(o, tk.object); }
    const nextUnsolved = q.findIndex((y, i) => i > pos && !isSolved(y));
    const nextBtn = allSolved() ? '<button class="btn primary block" data-act="finish">' + esc(t("finalWhistle")) + "</button>"
      : '<button class="btn primary block" data-act="station" data-i="' + (nextUnsolved >= 0 ? nextUnsolved : currentIndex()) + '">' + esc(t("nextChallenge")) + "</button>";
    return '<div class="stack"><div class="unlock stack-sm"><div class="big">+' + x.points + "</div><h2>" + esc(t(allSolved() ? "huntComplete" : "unlocked")) + "</h2>" +
      (x.staff ? '<p class="small muted">' + esc(t("unlockedByStaff")) + "</p>" : "") + "</div>" + objCard +
      (ev ? '<div class="card stack-sm"><div class="label">' + esc(t(tk.type === "story" ? "storyEnded" : "yourAnswer")) + "</div>" + ev + "</div>" : "") +
      (s.explain ? '<div class="card stack-sm"><div class="label">' + esc(t("didYouKnow")) + "</div><p>" + esc(pick(s.explain)) + "</p></div>" : "") +
      (s.note ? '<label class="stack-sm"><span class="label">' + esc(t("notebook")) + "</span><span>" + esc(pick(s.note)) + '</span><textarea id="note" placeholder="' + esc(t("notebookPh")) + '">' + esc(x.note || "") + "</textarea></label>" : "") +
      nextBtn + '<button class="btn ghost block" data-act="map">' + esc(t("matchProgress")) + "</button></div>";
  }

  function mediaHTML(m) {
    if (m.type === "audio") {
      return '<div class="media"><div class="audio"><button class="playbtn" data-act="play" aria-label="' + esc(t("playClip")) + '">▶</button><div class="stack-sm"><div class="label" style="color:#9DB3A5">' + esc(m.title || t("audioClip")) + '</div><div class="wave" id="wave">' + "<i></i>".repeat(28) + "</div></div></div>" +
        (m.src ? '<audio id="aud" src="' + esc(m.src) + '" preload="auto"></audio>' : "") +
        '<div class="transcript"><button class="linkbtn" data-act="transcript" style="color:#9DB3A5">' + esc(t(ui.transcript ? "hideTranscript" : "showTranscript")) + "</button>" + (ui.transcript ? '<p class="pre">' + esc(m.transcript || m.tts) + "</p>" : "") + "</div></div>";
    }
    if (m.type === "video" && m.builtin === "goalline") {
      return '<div class="media"><canvas id="replay" width="960" height="540" aria-label="' + esc(t("replayAlt")) + '"></canvas><div class="controls">' +
        '<button class="iconbtn" data-act="vplay" id="vplay" aria-label="' + esc(t("play")) + '">▶</button><input type="range" id="scrub" min="0" max="1000" value="0" aria-label="' + esc(t("replayPos")) + '">' +
        '<button class="iconbtn" data-act="slow" id="slow">' + esc(t("slow")) + '</button><button class="iconbtn" data-act="zoom" id="zoom">' + esc(t("zoom")) + "</button></div></div>";
    }
    if (m.type === "video") return '<div class="media"><video src="' + esc(m.src) + '" controls playsinline preload="metadata"' + (m.poster ? ' poster="' + esc(m.poster) + '"' : "") + "></video></div>";
    if (m.type === "image") {
      const z = m.zoom;
      return '<figure class="media imgbox"><div class="imgclip' + (z ? " zoomed" : "") + '"><img src="' + esc(m.src) + '" alt="' + esc(m.alt || "") + '"' +
        (z ? ' style="transform-origin:' + z.x + "% " + z.y + "%;transform:scale(" + (z.scale || 3) + ')"' : "") + "></div>" + (m.caption ? "<figcaption>" + esc(m.caption) + "</figcaption>" : "") + "</figure>";
    }
    return "";
  }

  after.station = () => {
    const s = seq()[pos], x = st(s.id), tk = s.task;
    if (s.media && s.media.builtin === "goalline") initGoalline();
    if (x.solved) {
      const n = $("#note"); if (n) n.addEventListener("input", () => { x.note = n.value; save(); });
      return;
    }
    if (tk.type === "text") {
      const inp = $("#answer");
      inp.addEventListener("input", () => (ui.draft = inp.value));
      $("#textform").addEventListener("submit", (e) => {
        e.preventDefault();
        const a = norm(inp.value); if (!a) return;
        if (tk.accept.some((v) => norm(v) === a)) solve(s, { answer: inp.value.trim() });
        else wrong(s, null);
      });
    }
    if (tk.type === "estimate") {
      const r = $("#est");
      r.addEventListener("input", () => { ui.est = +r.value; $("#estout").textContent = fmtNum(ui.est); });
    }
    if (tk.type === "spot") initSpot(s, x);
    if (tk.type === "reaction") initReaction(s, x);
    if (tk.type === "scan") {
      $("#codeform").addEventListener("submit", (e) => { e.preventDefault(); const v = $("#code").value.trim(); if (v) checkCode(s, v); });
      if (ui.scanning) startScan((text) => { ui.scanning = false; checkCode(s, text); });
    }
    if ($("#submitopen")) initOpenTask(s, x);
  };

  function initOpenTask(s, x) {
    const tk = s.task, ta = $("#consensus"), btn = $("#submitopen"), why = $("#why");
    const refresh = () => {
      if (!document.body.contains(btn)) return;
      if (ta) { ui.draft = ta.value; $("#wc").textContent = t("wordsCount", { n: words(ta.value), min: tk.minWords || 1 }); }
      const reason = gate(s, x);
      btn.disabled = !!reason; why.textContent = reason;
    };
    ui.refresh = refresh;
    ta && ta.addEventListener("input", refresh);
    $$(".chk").forEach((c, i) => c.addEventListener("change", () => { ui.checks = ui.checks || []; ui.checks[i] = c.checked; refresh(); }));
    $$(".rec").forEach((r, i) => r.addEventListener("input", () => { ui.record = ui.record || []; ui.record[i] = r.value; refresh(); }));
    const so = $("#staffok"); so && so.addEventListener("input", refresh);
    if (tk.type === "huddle" && x.huddleStart) runTimer(tk.minSeconds, x.huddleStart, t("huddleRunning"), t("huddleDone"));
    if (tk.type === "physical" && tk.seconds && x.timerStart) runTimer(tk.seconds, x.timerStart, t("gameRunning"), t("gameDone"));
    if (tk.type === "draw") initPad(refresh);
    if (tk.type === "design") initKit(x, refresh);
    if (tk.type === "photo") {
      $("#photo").addEventListener("change", async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        try { ui.photo = await shrink(f, 900); } catch (err) { toast(t("photoErr")); return; }
        ui.feedback = null; render();
      });
    }
    if (tk.type === "photohunt") {
      $$("[data-shot]").forEach((inp) => inp.addEventListener("change", async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        try { x.shots = x.shots || {}; x.shots[inp.dataset.shot] = await shrink(f, 700); save(); } catch (err) { toast(t("photoErr")); return; }
        render();
      }));
    }
    refresh();
  }
  function gate(s, x) {
    const tk = s.task, ta = $("#consensus");
    if (tk.type === "huddle" && !(x.huddleStart && Date.now() - x.huddleStart >= tk.minSeconds * 1000)) return t(x.huddleStart ? "g_huddleKeep" : "g_huddleStart");
    if (tk.type === "draw" && !(ui.strokes && ui.strokes.length >= 3)) return t("g_draw");
    if (tk.type === "photo" && !ui.photo) return t("g_photo");
    if (tk.type === "photohunt") { const n = Object.keys(x.shots || {}).length, need = tk.need || tk.items.length; if (n < need) return t("g_photos", { n: need - n }); }
    if (tk.type === "physical") {
      if (tk.target && (x.count || 0) < tk.target) return t("g_target", { n: tk.target });
      if (tk.seconds && !(x.timerStart && Date.now() - x.timerStart >= tk.seconds * 1000)) return t(x.timerStart ? "g_timerKeep" : "g_timerStart");
      if (records(tk).some((_, i) => !String((ui.record || [])[i] || "").trim())) return t("g_record");
      if (tk.staffCheck && norm(($("#staffok") || {}).value) !== norm(hunt.staffCode)) return t("g_staff");
    }
    if (!$$(".chk").every((c) => c.checked)) return t("g_checks");
    if (ta && words(ta.value) < (tk.minWords || 1)) return t("g_words", { n: tk.minWords || 1 });
    return "";
  }
  async function submitOpen(s, x) {
    const tk = s.task, ta = $("#consensus"), extra = { text: ta ? ta.value.trim() : "" };
    if (tk.type === "draw") extra.image = $("#pad").toDataURL("image/jpeg", 0.8);
    if (tk.type === "photo") extra.image = ui.photo;
    if (tk.type === "design") { try { extra.image = await svgToJpeg(kitSVG(x.kit), 600, 600); } catch (e) { toast(t("designErr")); return; } }
    if (tk.type === "physical") {
      extra.answer = [tk.target ? t("a_teamCount", { n: x.count, t: tk.target }) : tk.counter ? (tk.counter + ": " + (x.count || 0)) : "",
        ...records(tk).map((r, i) => r + ": " + ((ui.record || [])[i] || ""))].filter(Boolean).join(" · ") || t("a_done");
    }
    if (tk.type === "photohunt") extra.answer = t("a_photos", { n: Object.keys(x.shots || {}).length });
    if (tk.type === "photo" && tk.reveal) { ui.revealShown = true; ui.pending = extra; render(); const c = $(".compare"); c && c.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    solve(s, extra);
  }

  function solve(s, extra) {
    const x = st(s.id);
    Object.assign(x, extra || {});
    if (isMission(s)) x.person = holderAt(s.role, pos);
    award(s.id);
    ui = {};
    render();
    if (navigator.vibrate) try { navigator.vibrate([40, 40, 80]); } catch (e) {}
    const el = $(".unlock"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function wrong(s, text, title) {
    const x = st(s.id); x.attempts++; save();
    ui.feedback = { kind: "bad", title: title || t(x.attempts >= 3 ? "yellowCard" : "notQuite"), text: text || t("nudge" + (((x.attempts - 1) % 4) + 1)) };
    if (x.attempts >= 3 && x.hints < (s.hints || []).length) ui.feedback.text += " " + t("hintMightHelp");
    render();
    const fb = $(".feedback"); if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (navigator.vibrate) try { navigator.vibrate(120); } catch (e) {}
  }

  /* ---------- spot the difference ---------- */
  function initSpot(s, x) {
    const tk = s.task, wrap = $("#spotwrap"), need = tk.need || tk.spots.length;
    wrap.addEventListener("click", (e) => {
      const r = wrap.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width * 100, py = (e.clientY - r.top) / r.height * 100;
      x.found = x.found || [];
      const hit = tk.spots.findIndex((sp, i) => {
        if (x.found.includes(i)) return false;
        const dx = (px - sp.x) * r.width / 100, dy = (py - sp.y) * r.height / 100, rad = sp.r * r.width / 100;
        return dx * dx + dy * dy <= rad * rad;
      });
      if (hit >= 0) {
        x.found.push(hit); save();
        if (x.found.length >= need) solve(s, { answer: t("foundAll", { n: need }) });
        else { ui.feedback = { kind: "good", title: t("goodEyes"), text: (tk.spots[hit].label ? tk.spots[hit].label.replace(/[.!]?$/, ".") : t("thatsOne")) + " " + t("toGo", { n: need - x.found.length }) }; render(); }
      } else {
        x.misses = (x.misses || 0) + 1; if (x.misses % 3 === 0) x.attempts++; save();
        const m = document.createElement("span"); m.className = "spotmiss"; m.style.left = px + "%"; m.style.top = py + "%"; m.textContent = "✕";
        wrap.appendChild(m); setTimeout(() => m.remove(), 700);
        const c = $("#misses"); if (c) c.textContent = t("missedTaps", { n: x.misses });
      }
    });
  }

  /* ---------- reaction game ---------- */
  function initReaction(s, x) {
    const pad = $("#rxpad"), tk = s.task, rounds = tk.rounds || 5;
    let state = pad.dataset.state, goAt = 0, timer = null;
    cleanups.push(() => clearTimeout(timer));
    const set = (stt, txt) => { state = stt; pad.dataset.state = stt; pad.textContent = txt; };
    const press = (e) => {
      if (e) e.preventDefault();
      if (state === "idle" || state === "early" || state === "result") {
        set("wait", t("rxWait"));
        timer = setTimeout(() => { set("go", t("rxGo")); goAt = performance.now(); }, 1200 + Math.random() * 2500);
        return;
      }
      if (state === "wait") { clearTimeout(timer); set("early", t("rxEarly")); return; }
      if (state === "go") {
        const ms = Math.round(performance.now() - goAt);
        x.rtimes = (x.rtimes || []).concat(ms); save();
        if (x.rtimes.length >= rounds) {
          const avg = Math.round(x.rtimes.reduce((a, b) => a + b, 0) / x.rtimes.length), best = Math.min(...x.rtimes);
          solve(s, { answer: t("rxAverage", { ms: avg, best }) });
        } else { ui.rxLast = ms; render(); }
      }
    };
    pad.addEventListener("pointerdown", press);
    pad.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") press(e); });
  }

  /* ---------- scan an object (QR) ---------- */
  async function startScan(onCode) {
    const video = $("#cam"); let stream = null, stop = false;
    const fail = (msg) => { ui.scanning = false; ui.feedback = { kind: "bad", title: t("cameraNA"), text: msg }; render(); };
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error("no camera API");
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    } catch (e) { fail(t("cameraAllow")); return; }
    const end = () => { stop = true; stream.getTracks().forEach((tr) => tr.stop()); };
    cleanups.push(end);
    video.srcObject = stream; try { await video.play(); } catch (e) {}
    let detector = null;
    if ("BarcodeDetector" in window) { try { detector = new BarcodeDetector({ formats: ["qr_code"] }); } catch (e) {} }
    if (!detector) { try { await loadScript(LIBS.jsqr); } catch (e) { end(); fail(t("cameraType")); return; } }
    const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
    const tick = async () => {
      if (stop) return;
      let text = null;
      if (video.readyState >= 2) {
        if (detector) { try { const r = await detector.detect(video); if (r[0]) text = r[0].rawValue; } catch (e) {} }
        else if (window.jsQR && video.videoWidth) {
          const w = 480, h = Math.round(w * video.videoHeight / video.videoWidth); c.width = w; c.height = h; g.drawImage(video, 0, 0, w, h);
          const r = window.jsQR(g.getImageData(0, 0, w, h).data, w, h); if (r) text = r.data;
        }
      }
      if (text) { end(); onCode(text); return; }
      setTimeout(tick, 180);
    };
    tick();
  }
  function codeMatches(raw, code) { const n = norm(raw), c = norm(code); return !!c && (n === c || n.endsWith(" " + c) || n.includes(" obj " + c)); }
  function checkCode(s, raw) {
    const tk = s.task;
    if (codesOf(tk).some((c) => codeMatches(raw, c))) { const o = objFor(tk.object || codesOf(tk)[0]); solve(s, { answer: t("foundObj", { title: o ? o.title : raw }) }); return; }
    const other = Object.keys(objects).find((c) => codeMatches(raw, c));
    wrong(s, other ? t("otherObject", { title: objects[other].title }) : t("unknownCode"), t("wrongObject"));
  }

  /* ---------- object info pages (#obj-CODE) ---------- */
  function objectCardHTML(o, code) {
    return '<div class="card objcard stack-sm">' + (o.image ? '<img src="' + esc(o.image) + '" alt="' + esc(o.alt || o.title) + '">' : "") +
      '<div class="label">' + esc(t("objectN", { code: code || "" })) + (o.date ? " · " + esc(o.date) : "") + "</div><h3>" + esc(o.title) + '</h3><p class="pre">' + esc(o.text) + "</p></div>";
  }
  async function prepareObject() {
    view = "object"; ui = {};
    const code = objectCode, o = objFor(code);
    const last = store.get(LAST);
    hunt = null; S = null; meta = {}; setAccent();
    if (last && huntIndex.some((x) => x.id === last)) {
      const r = await getHunt(last); hunt = r.h; meta = r.meta; S = load(last); setAccent(hunt.accent);
      if (S && S.startedAt && !S.finishedAt && o) {
        const i = currentIndex(), cur = seq()[i];
        if (cur && !isSolved(cur) && cur.task.type === "scan" && codesOf(cur.task).some((c) => codeMatches(code, c))) {
          const x = st(cur.id); x.answer = t("foundObj", { title: o.title }); award(cur.id); ui.objSolved = { title: cur.title, points: x.points };
        }
      }
      if (!S) { hunt = null; meta = {}; }
    }
  }
  function vObject() {
    const o = objFor(objectCode), inHunt = hunt && S && S.startedAt;
    return band(o ? o.title : t("object"), { back: inHunt ? "resume" : "home", score: !!inHunt }) +
      '<div class="stack" style="margin-top:20px">' +
      (ui.objSolved ? '<div class="unlock stack-sm"><div class="big">+' + ui.objSolved.points + "</div><h2>" + esc(t("objectFound")) + "</h2><p>" + esc(t("challengeSolved", { title: ui.objSolved.title })) + "</p></div>" : "") +
      (o ? objectCardHTML(o, objectCode) + (o.tts || o.audio ? mediaHTML({ type: "audio", tts: o.tts, src: o.audio, title: t("listen") }) : "")
        : '<div class="card stack-sm"><h3>' + esc(t("unknownObject")) + "</h3><p>" + esc(t("unknownObjectText", { code: objectCode })) + "</p></div>") +
      (inHunt ? '<button class="btn primary block" data-act="resume">' + esc(t(ui.objSolved ? "continueHunt" : "backToHunt")) + "</button>" : '<button class="btn primary block" data-act="home">' + esc(t("exploreHunts")) + "</button>") + "</div>";
  }

  /* ---------- drawing pad ---------- */
  function initPad(refresh) {
    const cv = $("#pad"), ctx = cv.getContext("2d");
    ui.strokes = ui.strokes || [];
    const redraw = () => {
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (const k of ui.strokes) {
        ctx.strokeStyle = k.c; ctx.lineWidth = k.w; ctx.beginPath();
        k.p.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
        if (k.p.length === 1) ctx.lineTo(k.p[0][0] + 0.1, k.p[0][1]);
        ctx.stroke();
      }
    };
    redraw();
    let cur = null;
    const p = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
    cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); cur = { c: PEN_COLORS[ui.pen || 0], w: ui.thick ? 26 : 8, p: [p(e)] }; ui.strokes.push(cur); redraw(); });
    cv.addEventListener("pointermove", (e) => { if (!cur) return; cur.p.push(p(e)); redraw(); });
    const end = () => { if (cur) { cur = null; refresh(); } };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    ui.redraw = redraw;
  }

  /* ---------- kit design studio ---------- */
  function kitSVG(k) {
    const body = "M75 55 L115 38 Q150 66 185 38 L225 55 L275 105 L245 145 L222 128 L222 268 L78 268 L78 128 L55 145 L25 105 Z";
    const sl = "M75 55 L25 105 L55 145 L78 128 Z", sr = "M225 55 L275 105 L245 145 L222 128 Z";
    let pat = "";
    if (k.pattern === "stripes") for (let x = 78; x < 222; x += 36) pat += '<rect x="' + (x + 18) + '" y="30" width="18" height="250" fill="' + k.c2 + '"/>';
    if (k.pattern === "hoops") for (let y = 70; y < 270; y += 40) pat += '<rect x="20" y="' + y + '" width="260" height="20" fill="' + k.c2 + '"/>';
    if (k.pattern === "halves") pat = '<rect x="150" y="30" width="130" height="250" fill="' + k.c2 + '"/>';
    if (k.pattern === "sash") pat = '<polygon points="196,30 240,30 104,280 60,280" fill="' + k.c2 + '"/>';
    if (k.pattern === "chevron") pat = '<polygon points="78,100 150,150 222,100 222,136 150,186 78,136" fill="' + k.c2 + '"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="600" height="600" role="img" aria-label="' + esc(t("kitAlt")) + '">' +
      '<defs><clipPath id="kitbody"><path d="' + body + '"/></clipPath></defs>' +
      '<rect width="300" height="300" fill="' + GRASS + '"/><g stroke="rgba(255,255,255,0.12)" stroke-width="22">' + [0, 1, 2, 3].map((i) => '<line x1="' + (i * 80 - 10) + '" y1="0" x2="' + (i * 80 - 10) + '" y2="300"/>').join("") + "</g>" +
      '<path d="' + body + '" fill="' + k.c1 + '"/><g clip-path="url(#kitbody)">' + pat + "</g>" +
      '<path d="' + sl + '" fill="' + k.sleeves + '"/><path d="' + sr + '" fill="' + k.sleeves + '"/>' +
      '<path d="M115 38 Q150 66 185 38" fill="none" stroke="' + k.collar + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="192" cy="88" r="11" fill="' + k.collar + '" stroke="rgba(0,0,0,0.3)" stroke-width="1.5"/>' +
      '<path d="' + body + '" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="3" stroke-linejoin="round"/>' +
      (k.name ? '<text x="150" y="124" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="15" letter-spacing="2" fill="' + k.numColor + '">' + esc(k.name.toUpperCase()) + "</text>" : "") +
      '<text x="150" y="215" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" font-weight="900" font-size="78" fill="' + k.numColor + '">' + esc(k.number) + "</text></svg>";
  }
  function kitMeters(k) {
    const num = Math.min(contrast(k.numColor, k.c1), k.pattern === "plain" ? 99 : contrast(k.numColor, k.c2));
    const pitch = Math.max(contrast(k.c1, GRASS), k.pattern === "plain" ? 0 : contrast(k.c2, GRASS));
    const m = (label, v, good, ok, w3) => {
      const lvl = v >= good ? 2 : v >= ok ? 1 : 0;
      return '<div class="meter m' + lvl + '"><span class="label">' + esc(label) + "</span><b>" + esc(w3[lvl]) + '</b><span class="small muted">' + esc(t("contrastN", { n: Math.min(v, 21).toFixed(1) })) + "</span></div>";
    };
    return m(t("meterNumber"), num, 4.5, 3, [t("hardRead"), t("readable"), t("easyRead")]) + m(t("meterPitch"), pitch, 3, 1.8, [t("blends"), t("visible"), t("standsOut")]);
  }
  function initKit(x, refresh) {
    const k = x.kit;
    const update = () => { $("#kitprev").innerHTML = kitSVG(k); $("#kitmeters").innerHTML = kitMeters(k); save(); refresh(); };
    ui.kitUpdate = update;
    $("#knum").addEventListener("input", (e) => { k.number = e.target.value.replace(/[^0-9]/g, "").slice(0, 2); update(); });
    $("#kname").addEventListener("input", (e) => { k.name = e.target.value.slice(0, 12); update(); });
  }
  function svgToJpeg(svg, w, h) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => { const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h); try { res(c.toDataURL("image/jpeg", 0.85)); } catch (e) { rej(e); } };
      img.onerror = rej;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
  }
  async function shrink(file, max) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", 0.72);
    } finally { URL.revokeObjectURL(url); }
  }

  /* ---------- built-in goal-line replay ---------- */
  function initGoalline() {
    const cv = $("#replay"), ctx = cv.getContext("2d"), scrub = $("#scrub");
    const W = cv.width, H = cv.height, LINE_X = 560, LINE_W = 12, R = 22, DUR = 4000;
    let tm = 0, playing = false, slow = false, zoom = false, last = 0;
    cleanups.push(() => { playing = false; });
    const ballAt = (u) => {
      const deep = { x: LINE_X + LINE_W / 2 + R - 3, y: 300 };
      const start = { x: 120, y: 400 }, end = { x: 330, y: 40 };
      if (u < 0.5) { const k = 1 - Math.pow(1 - u / 0.5, 3); return { x: start.x + (deep.x - start.x) * k, y: start.y + (deep.y - start.y) * k, spin: k * 8 }; }
      if (u < 0.58) return { x: deep.x, y: deep.y, spin: 8 };
      const k = Math.pow((u - 0.58) / 0.42, 1.4); return { x: deep.x + (end.x - deep.x) * k, y: deep.y + (end.y - deep.y) * k, spin: 8 - k * 10 };
    };
    const draw = () => {
      const p = ballAt(tm / DUR);
      ctx.save();
      ctx.fillStyle = "#1E6B3A"; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "#226F3E" : "#1B6235"; ctx.fillRect(i * 140 - 60, 0, 140, H); }
      if (zoom) { const zx = LINE_X + LINE_W / 2, zy = 300, z = 5; ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-zx, -zy); }
      ctx.fillStyle = "rgba(255,255,255,0.06)"; ctx.fillRect(LINE_X + LINE_W, 90, 260, 360);
      ctx.strokeStyle = "rgba(255,255,255,0.18)"; ctx.lineWidth = 1;
      for (let gx = LINE_X + LINE_W; gx < LINE_X + 280; gx += 16) { ctx.beginPath(); ctx.moveTo(gx, 90); ctx.lineTo(gx, 450); ctx.stroke(); }
      for (let gy = 90; gy < 452; gy += 16) { ctx.beginPath(); ctx.moveTo(LINE_X + LINE_W, gy); ctx.lineTo(LINE_X + 272, gy); ctx.stroke(); }
      ctx.fillStyle = "#F4F4F0"; ctx.fillRect(LINE_X, 0, LINE_W, H);
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(LINE_X + LINE_W / 2, 90, 9, 0, 7); ctx.arc(LINE_X + LINE_W / 2, 450, 9, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.beginPath(); ctx.ellipse(p.x + 5, p.y + 6, R, R * 0.8, 0, 0, 7); ctx.fill();
      ctx.translate(p.x, p.y); ctx.rotate(p.spin);
      ctx.fillStyle = "#FAFAFA"; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
      ctx.fillStyle = "#151515";
      const pent = (cx, cy, r) => { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } ctx.fill(); };
      pent(0, 0, 7); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.clip(); pent(Math.cos(a) * 19, Math.sin(a) * 19, 6); ctx.restore(); }
      ctx.lineWidth = 1; ctx.strokeStyle = "#999"; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "rgba(0,0,0,0.55)"; ctx.fillRect(0, 0, W, 44);
      ctx.fillStyle = "#fff"; ctx.font = "bold 22px ui-monospace, Menlo, monospace";
      ctx.fillText("CAM 3" + (zoom ? " · ×5" : "") + (slow ? " · ¼" : ""), 16, 30);
      ctx.textAlign = "right"; ctx.fillText("78:" + String(12 + Math.floor(tm / 1000)).padStart(2, "0") + "." + String(Math.floor((tm % 1000) / 10)).padStart(2, "0"), W - 16, 30);
      ctx.textAlign = "left";
      scrub.value = Math.round(tm / DUR * 1000);
    };
    const loop = (now) => {
      if (!playing) return;
      const dt = now - last; last = now; tm += dt * (slow ? 0.25 : 1);
      if (tm >= DUR) { tm = DUR; playing = false; $("#vplay").textContent = "↺"; }
      draw(); if (playing) requestAnimationFrame(loop);
    };
    ui.vplay = () => { if (tm >= DUR) tm = 0; playing = !playing; $("#vplay").textContent = playing ? "❚❚" : "▶"; last = performance.now(); if (playing) requestAnimationFrame(loop); };
    ui.vslow = () => { slow = !slow; $("#slow").classList.toggle("on", slow); draw(); };
    ui.vzoom = () => { zoom = !zoom; $("#zoom").classList.toggle("on", zoom); draw(); };
    scrub.addEventListener("input", () => { playing = false; $("#vplay").textContent = "▶"; tm = scrub.value / 1000 * DUR; draw(); });
    draw();
  }

  /* ---------- audio: a recording, or the phone's voice reading the text ---------- */
  function playAudio(m) {
    const wave = $("#wave"), btn = $(".playbtn");
    const done = () => { wave && wave.classList.remove("playing"); if (btn) btn.textContent = "▶"; };
    const aud = $("#aud");
    if (aud) {
      if (!aud.paused) { aud.pause(); done(); return; }
      aud.currentTime = 0; aud.onended = done;
      aud.play().then(() => { wave.classList.add("playing"); btn.textContent = "❚❚"; }).catch(() => { ui.transcript = true; render(); });
      return;
    }
    if (!("speechSynthesis" in window)) { ui.transcript = true; render(); toast(t("audioNA")); return; }
    if (speechSynthesis.speaking) { speechSynthesis.cancel(); done(); return; }
    const u = new SpeechSynthesisUtterance(m.tts);
    u.lang = m.lang && m.lang.slice(0, 2) === lang ? m.lang : lang; u.rate = 0.95;
    u.onend = done; u.onerror = done;
    wave.classList.add("playing"); btn.textContent = "❚❚";
    speechSynthesis.speak(u);
    setTimeout(() => { if (!speechSynthesis.speaking && !speechSynthesis.pending) done(); }, 1500);
  }
  function currentMedia() {
    if (view === "object") { const o = objFor(objectCode); return o && { tts: o.tts, src: o.audio }; }
    const s = seq()[pos]; return s && s.media;
  }

  /* FINISH */
  function vFinish() {
    if (!S.finishedAt) { S.finishedAt = Date.now(); save(); }
    const R = S.reflection, q = seq();
    const opts = q.map((s, i) => '<option value="' + esc(s.id) + '"' + (R.hardest === s.id ? " selected" : "") + ">" + (i + 1) + ". " + esc(fillName(s.title, s, i)) + "</option>").join("");
    const strats = Array.from({ length: 10 }, (_, i) => "strat_" + (i + 1));
    return band(hunt.title, { back: "map" }) +
      '<div class="stack" style="margin-top:20px">' +
      '<div class="whistle stack-sm"><div class="label" style="color:inherit">' + esc(S.team.name) + "</div><h1>" + esc(t("finalWhistleTitle")) + "</h1><p>" + esc(t("finishText")) + "</p></div>" +
      '<div class="statrow"><div class="stat"><div class="label">' + esc(t("points")) + '</div><div class="v">' + totalPoints() + '</div><div class="small muted">' + esc(t("ofN", { n: maxPoints() })) + "</div></div>" +
      '<div class="stat"><div class="label">' + esc(t("time")) + '</div><div class="v">' + fmtTime(S.finishedAt - S.startedAt) + "</div></div>" +
      '<div class="stat"><div class="label">' + esc(t("hints")) + '</div><div class="v">' + totalHints() + "</div></div></div>" +
      '<form class="stack" id="reflect">' +
      '<div class="card stack"><div class="label">' + esc(t("step1")) + "</div><h3>" + esc(pick(hunt.bigQuestion)) + '</h3><textarea id="r-big" placeholder="' + esc(t("bigPh")) + '">' + esc(R.big || "") + "</textarea></div>" +
      '<div class="card stack"><div class="label">' + esc(t("step2")) + "</div>" +
      '<label class="stack-sm"><span>' + esc(t("hardestQ")) + '</span><select id="r-hardest"><option value="">' + esc(t("chooseOne")) + "</option>" + opts + "</select></label>" +
      '<label class="stack-sm"><span>' + esc(t("howCrack")) + '</span><textarea id="r-how" style="min-height:80px">' + esc(R.how || "") + "</textarea></label>" +
      '<div class="stack-sm"><span>' + esc(t("strategiesQ")) + '</span><div class="row">' +
      strats.map((v) => '<button type="button" class="chip' + (R.strategies.includes(v) ? " on" : "") + '" data-act="strategy" data-v="' + v + '" aria-pressed="' + R.strategies.includes(v) + '">' + esc(t(v)) + "</button>").join("") + "</div></div>" +
      '<label class="stack-sm"><span>' + esc(t("disagreeQ")) + '</span><textarea id="r-team" style="min-height:80px">' + esc(R.team || "") + "</textarea></label></div>" +
      '<div class="card stack"><div class="label">' + esc(t("step3")) + '</div><label class="stack-sm"><span>' + esc(t("takeawayQ")) + '</span><textarea id="r-take" style="min-height:70px">' + esc(R.take || "") + "</textarea></label></div>" +
      '<button class="btn primary block" type="submit">' + esc(t("buildPres")) + "</button>" +
      '<p class="small muted">' + esc(t("presTip")) + "</p></form>" +
      '<div class="card stack"><div class="label">' + esc(t("step4")) + "</div><p>" + esc(t("reportText")) + "</p>" +
      '<button class="btn primary block" data-act="pdf" id="pdfbtn">' + esc(t("savePdf")) + "</button>" +
      (config.reportEmailEndpoint ? '<form id="mailform" class="stack-sm"><label class="stack-sm"><span class="label">' + esc(t("orEmail")) + '</span><input type="email" id="mailto" required placeholder="name@school.ch" autocomplete="email"></label><button class="btn ghost block" type="submit" id="mailbtn">' + esc(t("emailReport")) + '</button><span class="small muted">' + esc(t("askTeacherEmail")) + "</span></form>" : "") +
      '<p class="small muted" id="pdfmsg"></p></div></div>';
  }
  after.finish = () => {
    const R = S.reflection, map = { "r-big": "big", "r-how": "how", "r-team": "team", "r-take": "take", "r-hardest": "hardest" };
    Object.entries(map).forEach(([id, k]) => { const el = $("#" + id); const f = () => { R[k] = el.value; save(); }; el.addEventListener("input", f); el.addEventListener("change", f); });
    $("#reflect").addEventListener("submit", (e) => { e.preventDefault(); go("present"); });
    const mf = $("#mailform"); if (mf) mf.addEventListener("submit", (e) => { e.preventDefault(); emailReport($("#mailto").value.trim()); });
  };
  const stratText = (v) => (/^strat_/.test(v) ? t(v) : v);

  /* ---------- PDF report ---------- */
  const pdfText = (v) => String(v ?? "").replace(/[‘’]/g, "'").replace(/[“”„«»]/g, '"').replace(/[–—]/g, "-").replace(/→/g, "->").replace(/…/g, "...").replace(/×/g, "x").replace(/[^\x00-\xFF]/g, "");
  const imgSize = (src) => new Promise((res) => { const i = new Image(); i.onload = () => res([i.naturalWidth, i.naturalHeight]); i.onerror = () => res(null); i.src = src; });
  async function makePDF() {
    await loadScript(LIBS.jspdf);
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const W = 210, H = 297, M = 16, CW = W - 2 * M; let y = M;
    const INK = [15, 42, 30], MUTED = [90, 110, 100], TURF = [20, 83, 45];
    const room = (h) => { if (y + h > H - M - 6) { doc.addPage(); y = M; } };
    const para = (txt, o = {}) => {
      if (!txt) return; const size = o.size || 10.5;
      doc.setFont("helvetica", o.bold ? "bold" : o.italic ? "italic" : "normal"); doc.setFontSize(size); doc.setTextColor(...(o.color || INK));
      const lh = size * 0.45;
      doc.splitTextToSize(pdfText(txt), CW - (o.indent || 0)).forEach((l) => { room(lh); doc.text(l, M + (o.indent || 0), y + lh * 0.8); y += lh; });
      y += o.gap ?? 2;
    };
    const heading = (txt) => { room(16); y += 3; doc.setDrawColor(...TURF); doc.setLineWidth(0.6); doc.line(M, y, M + CW, y); y += 4; para(txt.toUpperCase(), { size: 12, bold: true, color: TURF, gap: 2 }); };
    const images = async (list) => {
      let x = M, rowH = 0;
      for (const im of list) {
        const d = await imgSize(im.src); if (!d) continue;
        let w = 56, h = w * d[1] / d[0]; if (h > 56) { h = 56; w = h * d[0] / d[1]; }
        if (x + w > M + CW) { y += rowH + 8; x = M; rowH = 0; }
        if (y + h + 8 > H - M - 6) { doc.addPage(); y = M; x = M; rowH = 0; }
        try { doc.addImage(im.src, "JPEG", x, y, w, h); } catch (e) {}
        doc.setFont("helvetica", "normal"); doc.setFontSize(7.5); doc.setTextColor(...MUTED);
        doc.text(doc.splitTextToSize(pdfText(im.caption), w)[0] || "", x, y + h + 4);
        x += w + 5; rowH = Math.max(rowH, h);
      }
      if (rowH) y += rowH + 9;
    };
    doc.setFillColor(...TURF); doc.rect(0, 0, W, 36, "F");
    doc.setTextColor(255, 255, 255); doc.setFont("helvetica", "bold"); doc.setFontSize(21); doc.text(pdfText(hunt.title), M, 17);
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    let date; try { date = new Date(S.finishedAt || Date.now()).toLocaleDateString(lang, { day: "numeric", month: "long", year: "numeric" }); } catch (e) { date = new Date().toDateString(); }
    doc.text(pdfText(config.museum + "  |  " + t("pdfTeamReport") + "  |  " + date), M, 27);
    y = 48;
    para(S.team.name, { size: 18, bold: true, gap: 1 });
    para([S.team.players.join(", "), levelLabel(hunt, S.level), routesOf(hunt) > 1 ? t("groupN", { n: S.group }) : ""].filter(Boolean).join("  |  "), { color: MUTED });
    para(t("pdfPoints", { p: totalPoints(), m: maxPoints(), t: fmtTime((S.finishedAt || Date.now()) - S.startedAt), h: totalHints() }), { bold: true, gap: 4 });
    const R = S.reflection;
    heading(t("pdfBigQ"));
    para(pick(hunt.bigQuestion), { italic: true });
    para(R.big || t("notAnswered"));
    heading(t("pdfTakeaway"));
    para(R.take || t("notAnswered"), { size: 12, bold: true });
    heading(t("pdfHow"));
    const q = seq(), hard = q.find((s) => s.id === R.hardest);
    if (hard) para(t("pdfHardest", { title: hard.title }), { bold: true, gap: 1 });
    para(R.how);
    if (R.strategies.length) para(t("pdfStrategies", { list: R.strategies.map(stratText).join(", ") }));
    if (R.team) para(t("pdfTeamwork", { text: R.team }));
    heading(t("pdfChallenges"));
    for (let i = 0; i < q.length; i++) {
      const s = q[i], x = S.stations[s.id] || {};
      room(22);
      para((i + 1) + ". " + fillName(s.title, s, i) + "   (+" + (x.points || 0) + ")", { size: 11.5, bold: true, gap: 0.5 });
      para(isMission(s) ? t("pdfMission", { name: x.person || holderAt(s.role, i) || "-", role: t("role_" + s.role) }) : t("type_" + s.task.type) + "  |  " + (s.zone || ""), { size: 8.5, color: MUTED, gap: 1.5 });
      if (x.answer) para(t("pdfOurAnswer", { a: x.answer }), { indent: 4, gap: 1 });
      if (x.text && s.task.type !== "text") para(t(s.task.type === "story" ? "pdfEnding" : "pdfWeWrote", { a: x.text }), { indent: 4, gap: 1 });
      if (x.note) para(t("pdfNote", { a: x.note }), { indent: 4, gap: 1 });
      if (s.explain) para(t("pdfLearned", { a: pick(s.explain) }), { indent: 4, size: 9, color: MUTED, gap: 2 });
      const imgs = imagesOf(s, x); if (imgs.length) await images(imgs);
      y += 2;
    }
    const n = doc.getNumberOfPages();
    for (let p = 1; p <= n; p++) { doc.setPage(p); doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(...MUTED); doc.text(pdfText(S.team.name + " | " + hunt.title), M, H - 8); doc.text(p + " / " + n, W - M, H - 8, { align: "right" }); }
    return doc.output("blob");
  }
  const reportName = () => (norm(S.team.name).replace(/ /g, "-") || "team") + "-" + hunt.id + ".pdf";
  async function shareReport() {
    const btn = $("#pdfbtn"), msg = $("#pdfmsg");
    btn.disabled = true; btn.textContent = t("making"); msg.textContent = "";
    try {
      const blob = await makePDF(), file = new File([blob], reportName(), { type: "application/pdf" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: hunt.title + ": " + S.team.name, text: t("shareText", { museum: config.museum }) }); msg.textContent = t("shared"); }
        catch (e) { if (e.name !== "AbortError") throw e; }
      } else {
        const url = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = url; a.download = reportName(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
        msg.textContent = t("downloaded");
      }
    } catch (e) { msg.textContent = t("pdfErr", { msg: e.message }); }
    btn.disabled = false; btn.textContent = t("savePdf");
  }
  async function emailReport(to) {
    const btn = $("#mailbtn"), msg = $("#pdfmsg");
    btn.disabled = true; btn.textContent = t("sending"); msg.textContent = "";
    try {
      const blob = await makePDF();
      const b64 = await new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(blob); });
      const r = await fetch(config.reportEmailEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ to, team: S.team.name, hunt: hunt.title, language: lang, filename: reportName(), pdf: b64 }) });
      if (!r.ok) throw new Error(String(r.status));
      msg.textContent = t("mailSent", { to });
    } catch (e) { msg.textContent = t("mailErr", { msg: e.message }); }
    btn.disabled = false; btn.textContent = t("emailReport");
  }

  /* PRESENT (slides) */
  function vPresent() {
    const R = S.reflection, q = seq();
    const ev = q.map((s, i) => ({ s, x: S.stations[s.id] || {}, i }));
    const pics = [].concat(...ev.filter((e) => !isMission(e.s)).map((e) => imagesOf(e.s, e.x))).slice(0, 6);
    const missions = ev.filter((e) => isMission(e.s) && e.x.solved);
    const notes = ev.filter((e) => e.x.note && e.x.note.trim());
    const hard = q.find((s) => s.id === R.hardest);
    const roles = S.team.players;
    let k = 0; const who = () => (roles.length > 1 ? '<div class="who">' + esc(t("presentedBy", { name: roles[k++ % roles.length] })) + "</div>" : "");
    const slides = [
      '<div class="label">' + esc(hunt.title) + "</div><h1>" + esc(S.team.name) + '</h1><p class="quote">' + esc(roles.join(" · ")) + "</p>" +
        '<div class="row"><span class="chip"><b>' + totalPoints() + "</b> " + esc(t("ptsChip")) + '</span><span class="chip"><b>' + q.length + "</b> " + esc(t("challengesChip")) + '</span><span class="chip"><b>' + fmtTime((S.finishedAt || Date.now()) - S.startedAt) + "</b> " + esc(t("minChip")) + "</span></div>" + who(),
      '<div class="label">' + esc(t("ourBigQ")) + "</div><h2>" + esc(pick(hunt.bigQuestion)) + '</h2><p class="quote">' + (R.big ? "“" + esc(R.big) + "”" : '<span class="muted">' + esc(t("addAnswerPrev")) + "</span>") + "</p>" + who(),
      '<div class="label">' + esc(t("whatWeFound")) + "</div><h2>" + esc(t("ourEvidence")) + "</h2>" +
        (pics.length ? '<div class="gallery">' + pics.map((p) => '<figure><img src="' + p.src + '" alt=""><figcaption>' + esc(p.caption) + "</figcaption></figure>").join("") + "</div>" : "") +
        (notes.length ? '<div class="stack-sm">' + notes.slice(0, 3).map((e) => "<p><b>" + esc(fillName(e.s.title, e.s, e.i)) + "</b><br>" + esc(e.x.note) + "</p>").join("") + "</div>" : "") + who()
    ];
    if (missions.length) {
      slides.push('<div class="label">' + esc(t("ourMissions")) + "</div><h2>" + esc(t("missionsTitle")) + '</h2><div class="gallery missions">' + missions.map((e) => {
        const img = imagesOf(e.s, e.x)[0];
        return "<figure>" + (img ? '<img src="' + img.src + '" alt="">' : "") + '<figcaption><b>' + esc(e.x.person || t("role_" + e.s.role)) + "</b> · " + esc(t("role_" + e.s.role)) + "<br>" + esc(e.x.text || e.x.answer || fillName(e.s.title, e.s, e.i)) + "</figcaption></figure>";
      }).join("") + "</div>");
    }
    slides.push('<div class="label">' + esc(t("pdfHow")) + "</div><h2>" + esc(hard ? t("hardestT", { title: fillName(hard.title, hard, q.indexOf(hard)) }) : t("ourStrategies")) + "</h2>" +
      (R.how ? '<p class="quote">' + esc(R.how) + "</p>" : "") +
      (R.strategies.length ? '<div class="row">' + R.strategies.map((v) => '<span class="chip">' + esc(stratText(v)) + "</span>").join("") + "</div>" : "") +
      (R.team ? "<p><b>" + esc(t("teamwork")) + "</b> " + esc(R.team) + "</p>" : "") + who());
    slides.push('<div class="label">' + esc(t("rememberThis")) + '</div><h1 style="font-size:clamp(1.8rem,6vw,3.4rem)">' + esc(R.take || t("addTakeaway")) + "</h1>" + who());
    ui.slideCount = slides.length;
    return '<div class="deck-shell"><div class="deck" id="deck" tabindex="0" aria-label="' + esc(t("presentation")) + '">' + slides.map((h, i) => '<section class="slide" aria-label="' + esc(t("slideN", { n: i + 1 })) + '">' + h + "</section>").join("") + "</div>" +
      '<nav class="deck-nav"><button class="iconbtn" data-act="exitdeck">✕ ' + esc(t("edit")) + '</button><button class="iconbtn" data-act="prev" aria-label="' + esc(t("prevSlide")) + '">←</button><span class="count" id="count">1 / ' + slides.length + '</span><button class="iconbtn" data-act="nextslide" aria-label="' + esc(t("nextSlide")) + '">→</button><button class="iconbtn" data-act="fs">' + esc(t("full")) + "</button></nav></div>";
  }
  after.present = () => {
    const deck = $("#deck");
    const idx = () => Math.round(Math.abs(deck.scrollLeft) / deck.clientWidth);
    let target = 0, settle = 0;
    deck.addEventListener("scroll", () => { $("#count").textContent = idx() + 1 + " / " + ui.slideCount; clearTimeout(settle); settle = setTimeout(() => (target = idx()), 150); }, { passive: true });
    ui.goSlide = (d) => { target = Math.max(0, Math.min(ui.slideCount - 1, target + d)); $("#count").textContent = target + 1 + " / " + ui.slideCount; deck.children[target].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" }); };
    deck.focus();
  };

  /* TEACHER */
  const baseURL = () => location.href.split("#")[0];
  function vTeacher() {
    const students = huntIndex.filter((x) => !x.h.staff), staff = huntIndex.filter((x) => x.h.staff);
    const lgSuffix = isDefaultLang() ? "" : "-" + lang;
    return band(t("teachersStaff"), { back: "home", score: false }) +
      '<div class="stack" style="margin-top:20px">' +
      '<div class="stack-sm"><h1>' + esc(t("runHunt")) + "</h1><p>" + esc(t("runHuntText")) + "</p></div>" +
      '<div class="card stack"><h3>' + esc(t("suggestedVisit")) + '</h3><ol class="prompts">' + [1, 2, 3, 4].map((i) => "<li>" + esc(t("plan" + i)) + "</li>").join("") + "</ol>" +
      '<p class="small muted">' + esc(t("progressSaved")) + "</p></div>" +
      '<div class="card stack-sm"><h3>' + esc(t("editContent")) + '</h3><p class="small muted">' + esc(t("editContentText")) + '</p><button class="btn primary" data-act="openeditor">' + esc(t("openEditor")) + "</button></div>" +
      (staff.length ? '<div class="card stack-sm"><h3>' + esc(t("tryFormats")) + '</h3><p class="small muted">' + esc(t("tryFormatsText")) + "</p>" +
        staff.map((x) => '<button class="btn ghost" data-act="open" data-id="' + esc(x.id) + '">' + esc(t("openX", { title: (titles[x.id] || x.h).title })) + "</button>").join("") + "</div>" : "") +
      "<h2>" + esc(t("qrGroups")) + "</h2>" + (config.languages.length > 1 ? '<p class="small muted">' + esc(t("qrLanguage", { lang: langLabel(lang) })) + "</p>" : "") +
      students.map(({ id, h }) => {
        const R = routesOf(h);
        return '<div class="card stack"><h3>' + esc((titles[id] || h).title) + '</h3><div class="qrgrid">' + Array.from({ length: R }, (_, i) => i + 1).map((g) => {
          const first = h.stations.find((s) => s.id === buildOrder(h, null, g, [])[0]);
          const link = baseURL() + "#" + id + (R > 1 ? "-g" + g : "") + lgSuffix;
          return '<div class="stack-sm"><div class="qr" data-url="' + esc(link) + '"></div><b>' + esc(R > 1 ? t("groupN", { n: g }) : t("allTeams")) + '</b><span class="small muted">' + esc(t("startsAt", { title: first ? first.title : "" })) + '</span><span class="url">' + esc(link) + "</span></div>";
        }).join("") + "</div></div>";
      }).join("") +
      (Object.keys(objects).length ? "<h2>" + esc(t("objectLabels")) + "</h2><p>" + esc(t("objectLabelsText")) + '</p><div class="qrgrid">' +
        Object.entries(objects).map(([code, o]) => { const link = baseURL() + "#obj-" + code + lgSuffix; return '<div class="card stack-sm objlabel"><div class="qr" data-url="' + esc(link) + '"></div><div class="code">' + esc(code) + "</div><b>" + esc(o.title) + "</b></div>"; }).join("") + "</div>" : "") +
      '<div class="card stack-sm"><h3>' + esc(t("resetPhone")) + '</h3><p class="small muted">' + esc(t("resetText")) + "</p>" +
      (ui.confirmReset ? '<div class="row"><button class="btn primary" data-act="doreset">' + esc(t("resetYes")) + '</button><button class="btn ghost" data-act="cancelreset">' + esc(t("cancel")) + "</button></div>" : '<button class="btn ghost" data-act="reset">' + esc(t("resetBtn")) + "</button>") + "</div></div>";
  }
  after.teacher = () => {
    if (!window.QRCode) { $$(".qr").forEach((q) => (q.innerHTML = '<span class="small" style="color:#333">' + esc(t("qrFail")) + "</span>")); return; }
    $$(".qr").forEach((el) => { try { new window.QRCode(el, { text: el.dataset.url, width: 200, height: 200, correctLevel: window.QRCode.CorrectLevel.M }); } catch (e) {} });
  };

  /* EDITOR (staff only, English; code in editor.js) */
  function vEditor() { return '<div id="editor-root" class="stack" style="padding-top:20px"><p class="muted">Loading the content editor…</p></div>'; }
  after.editor = async () => {
    try { await loadScript("editor.js"); } catch (e) { $("#editor-root").innerHTML = "<p>The editor couldn't load.</p>"; return; }
    window.HuntEditor.mount($("#editor-root"), {
      config, lang, huntIndex, baseObjects, getJSON, tryJSON, merge, mergeHunt, shrink, esc, store, DRAFT, DRAFT_OBJ, kitSVG, buildOrder,
      levels: config.levels, roles: ROLE_NAMES,
      test(id, lg) { location.hash = id + (lg && lg !== config.defaultLanguage ? "-" + lg : ""); },
      close() { location.hash = "teacher"; }
    });
  };

  /* ---------- actions ---------- */
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]"); if (!b || b.disabled) return;
    const act = b.dataset.act, i = +b.dataset.i;
    const s = hunt && S && S.startedAt && view === "station" ? seq()[pos] : null, x = s && st(s.id), tk = s && s.task;
    switch (act) {
      case "open": location.hash = b.dataset.id; break;
      case "home": if (location.hash) location.hash = ""; else route(); break;
      case "resume": location.hash = hunt.id; break;
      case "teacher": location.hash = "teacher"; break;
      case "openeditor": location.hash = "editor"; break;
      case "toeditor": location.hash = "editor"; break;
      case "stoptest": store.del(DRAFT(hunt.id, lang)); store.del("museum-hunt-test:" + hunt.id); hunt = null; location.hash = "editor"; break;
      case "map": go("map"); break;
      case "finish": go("finish"); break;
      case "station": go("station", i); break;
      case "hint": { x.hints++; save(); render(); const h = $$(".hint"); h.length && h[h.length - 1].scrollIntoView({ behavior: "smooth", block: "nearest" }); break; }
      case "choose": {
        const o = tk.options[i];
        if (o.correct) solve(s, { answer: o.text });
        else { x.wrong = (x.wrong || []).concat(i); wrong(s, o.feedback); }
        break;
      }
      case "up": case "down": {
        const j = act === "up" ? i - 1 : i + 1, o = x.order; [o[i], o[j]] = [o[j], o[i]]; save();
        ui.feedback = null; render(); const nb = $$('[data-act="' + act + '"]')[j]; nb && !nb.disabled && nb.focus(); break;
      }
      case "checkorder": {
        const o = x.order, right = o.filter((k, idx) => k === idx).length;
        if (right === o.length) solve(s, { answer: o.map((k) => tk.items[k]).join(" → ") });
        else wrong(s, t("orderPartial", { n: right, m: o.length }));
        break;
      }
      case "estdown": case "estup": {
        const step = tk.step || 1; ui.est = Math.max(tk.min, Math.min(tk.max, (ui.est ?? tk.min) + (act === "estup" ? step : -step)));
        $("#est").value = ui.est; $("#estout").textContent = fmtNum(ui.est); break;
      }
      case "estimate": {
        const v = ui.est, diff = v - tk.answer, u = tk.unit ? " " + tk.unit : "";
        if (Math.abs(diff) <= tk.tolerance) { solve(s, { answer: t("a_estimate", { v: fmtNum(v) + u, a: fmtNum(tk.answer) + u }) }); break; }
        x.guesses = (x.guesses || []).concat({ v, dir: diff > 0 ? "high" : "low" });
        wrong(s, t(diff > 0 ? "tooHighText" : "tooLowText") + " " + t(Math.abs(diff) <= tk.tolerance * 3 ? "close" : "compareKnown"), t(diff > 0 ? "tooHigh" : "tooLow"));
        break;
      }
      case "storygo": {
        const id = x.node || tk.start || "start", c = tk.nodes[id].choices[i], next = tk.nodes[c.next];
        x.path = (x.path || []).concat(id); x.choices = (x.choices || []).concat(c.text); x.node = c.next;
        if (next.end === "win") { solve(s, { text: next.text, answer: t("a_decisions", { list: x.choices.join(" → ") }) }); break; }
        if (next.end === "retry") x.attempts++;
        save(); ui.feedback = null; render(); const sto = $(".story"); sto && sto.scrollIntoView({ behavior: "smooth", block: "start" }); break;
      }
      case "rewind": x.node = x.path.pop(); x.choices.pop(); save(); render(); break;
      case "scan": ui.scanning = !ui.scanning; ui.feedback = null; render(); break;
      case "cplus": case "cminus": {
        x.count = Math.max(0, (x.count || 0) + (act === "cplus" ? 1 : -1)); save();
        $("#cnt").textContent = x.count; const cb = $("#cbar"); if (cb) cb.style.width = Math.min(100, 100 * x.count / tk.target) + "%"; ui.refresh && ui.refresh();
        if (act === "cplus" && tk.target && x.count === tk.target) toast(t("targetReached"));
        break;
      }
      case "ptimer": x.timerStart = Date.now(); save(); render(); break;
      case "huddle": x.huddleStart = Date.now(); save(); render(); break;
      case "submitopen": submitOpen(s, x); break;
      case "revealyes": solve(s, ui.pending); break;
      case "revealno": x.attempts++; save(); ui.photo = null; ui.revealShown = false; ui.pending = null; ui.feedback = { kind: "bad", title: t("keepLooking"), text: (tk.reveal && tk.reveal.retry) || t("keepLookingText") }; render(); break;
      case "pen": ui.pen = i; $$(".swatch").forEach((w, k) => w.classList.toggle("on", k === i)); break;
      case "thick": ui.thick = !ui.thick; b.classList.toggle("on", ui.thick); break;
      case "undo": ui.strokes && ui.strokes.pop(); ui.redraw && ui.redraw(); ui.refresh && ui.refresh(); break;
      case "clear": ui.strokes = []; ui.redraw && ui.redraw(); ui.refresh && ui.refresh(); break;
      case "kpat": x.kit.pattern = b.dataset.v; $$('[data-act="kpat"]').forEach((c) => c.classList.toggle("on", c === b)); ui.kitUpdate(); break;
      case "kcol": x.kit[b.dataset.part] = b.dataset.v; $$('[data-act="kcol"][data-part="' + b.dataset.part + '"]').forEach((c) => c.classList.toggle("on", c === b)); ui.kitUpdate(); break;
      case "play": { const m = currentMedia(); m && playAudio(m); break; }
      case "transcript": ui.transcript = !ui.transcript; render(); break;
      case "vplay": ui.vplay && ui.vplay(); break;
      case "slow": ui.vslow && ui.vslow(); break;
      case "zoom": ui.vzoom && ui.vzoom(); break;
      case "staff": {
        if ($("#staffform")) break;
        const box = document.createElement("form"); box.className = "card stack-sm"; box.id = "staffform";
        box.innerHTML = '<label class="stack-sm"><span class="label">' + esc(t("staffCode")) + '</span><input type="password" id="staffcode" autocomplete="off"></label><button class="btn ghost" type="submit">' + esc(t("unlockChallenge")) + "</button>";
        $("article").appendChild(box); $("#staffcode").focus();
        box.addEventListener("submit", (ev) => {
          ev.preventDefault();
          if (norm($("#staffcode").value) === norm(hunt.staffCode)) { x.staff = true; if (isMission(s)) x.person = holderAt(s.role, pos); award(s.id); x.points = 0; save(); ui = {}; render(); }
          else toast(t("wrongStaffCode"));
        });
        break;
      }
      case "strategy": {
        const R = S.reflection, v = b.dataset.v;
        if (R.strategies.includes(v)) R.strategies = R.strategies.filter((y) => y !== v);
        else if (R.strategies.length < 3) R.strategies.push(v); else { toast(t("pickUpTo3")); break; }
        save(); b.classList.toggle("on", R.strategies.includes(v)); b.setAttribute("aria-pressed", R.strategies.includes(v)); break;
      }
      case "pdf": shareReport(); break;
      case "exitdeck": go("finish"); break;
      case "prev": ui.goSlide && ui.goSlide(-1); break;
      case "nextslide": ui.goSlide && ui.goSlide(1); break;
      case "fs": { const el = document.documentElement; try { (document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen()).catch(() => {}); } catch (err) {} break; }
      case "reset": ui.confirmReset = true; render(); break;
      case "cancelreset": ui.confirmReset = false; render(); break;
      case "doreset": huntIndex.forEach((h) => { store.del("museum-hunt:" + h.id); store.del("museum-hunt-test:" + h.id); }); store.del(LAST); ui = {}; hunt = null; S = null; toast(t("progressCleared")); render(); break;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (view !== "present") return;
    const rtl = document.documentElement.dir === "rtl";
    if (e.key === "ArrowRight") { e.preventDefault(); ui.goSlide && ui.goSlide(rtl ? -1 : 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); ui.goSlide && ui.goSlide(rtl ? 1 : -1); }
  });
  window.addEventListener("hashchange", route);
  window.HuntApp = { STR, t: (k, v) => t(k, v) };
  route();
})();
