// --- Curated Practice Data ---
const LESSONS = [
  {
    id: "home-row",
    title: "1. Home Row",
    text: "asdf jkl; asdf jkl; dad sad lad fall ask flask salad; glass half dad asks all lads; a fall salad"
  },
  {
    id: "top-row",
    title: "2. Top Row",
    text: "qwerty uiop type your true power quiet poet write query; you require proper output every week"
  },
  {
    id: "bottom-row",
    title: "3. Bottom Row",
    text: "zxcv bnm,./ calm zebra moves next; vibrant music box can mix vivid jazz notes, bold & crisp."
  },
  {
    id: "shift-caps",
    title: "4. Capitals",
    text: "Aero Glass shines on Windows Seven. Practice Capital Letters, Proper Nouns, and Clean Sentences!"
  },
  {
    id: "numbers-sym",
    title: "5. Numbers & Symbols",
    text: "Version 7.0 (2009) - 100% Aero! Check port #8080, $49.99, 50% off, [email@domain.com] & {key: 42}."
  },
  {
    id: "code-drill",
    title: "6. Code Snippets",
    text: "const speed = Math.round((chars/5)/mins);\nif (acc >= 98) {\n  return 'Aero Master!';\n}"
  }
];

const CODE_SNIPPETS = [
  {
    id: "js-async",
    title: "JS · Fetch & Retry",
    text: "async function fetchJson(url, opts = {}) {\n  const res = await fetch(url, opts);\n  if (!res.ok) throw new Error(`HTTP ${res.status}`);\n  return res.json();\n}"
  },
  {
    id: "ts-filter",
    title: "TS · Typed Filter",
    text: "type Item = {id: number; active: boolean};\nconst activeIds = (items: Item[]): number[] =>\n  items.filter((x) => x.active).map((x) => x.id);"
  },
  {
    id: "py-dict",
    title: "Python · Counter",
    text: "def word_freq(words):\n    counts = {}\n    for w in words:\n        counts[w] = counts.get(w, 0) + 1\n    return counts"
  },
  {
    id: "css-glass",
    title: "CSS · Aero Card",
    text: ".aero-card {\n  background: rgba(255, 255, 255, 0.65);\n  border: 1px solid var(--aero-border);\n  border-radius: 8px;\n}"
  },
  {
    id: "sql-query",
    title: "SQL · Top Scores",
    text: "SELECT user_id, MAX(wpm) AS best_wpm\nFROM typing_sessions\nWHERE accuracy >= 95\nGROUP BY user_id\nORDER BY best_wpm DESC;"
  }
];

const QUOTES = [
  {
    id: "q1",
    title: "Design & Craft",
    text: "Simplicity is about subtracting the obvious and adding the meaningful. Great tools feel effortless under your fingertips."
  },
  {
    id: "q2",
    title: "Focus & Flow",
    text: "Accuracy builds speed naturally. Keep your wrists relaxed, trust your finger placement, and let rhythm guide every keystroke."
  },
  {
    id: "q3",
    title: "Classic Computing",
    text: "Translucent glass, crisp typography, and responsive feedback turned everyday desktop computing into a tactile visual experience."
  }
];

const LIBRARY_SOURCES = [
  {
    id: "alice-ch1",
    category: "Story Books",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    text: "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, \"and what is the use of a book,\" thought Alice \"without pictures or conversation?\""
  },
  {
    id: "pride-prejudice",
    category: "Novels",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families that he is considered as the rightful property of some one or other of their daughters."
  },
  {
    id: "moby-dick",
    category: "Novels",
    title: "Moby-Dick (Loomings)",
    author: "Herman Melville",
    text: "Call me Ishmael. Some years ago - never mind how long precisely - having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation."
  },
  {
    id: "tale-two-cities",
    category: "Novels",
    title: "A Tale of Two Cities",
    author: "Charles Dickens",
    text: "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair."
  },
  {
    id: "road-not-taken",
    category: "Famous Poems",
    title: "The Road Not Taken",
    author: "Robert Frost",
    text: "Two roads diverged in a yellow wood, And sorry I could not travel both And be one traveler, long I stood And looked down one as far as I could To where it bent in the undergrowth; Then took the other, as just as fair, And having perhaps the better claim, Because it was grassy and wanted wear."
  },
  {
    id: "ozymandias",
    category: "Famous Poems",
    title: "Ozymandias",
    author: "Percy Bysshe Shelley",
    text: "I met a traveller from an antique land, Who said: \"Two vast and trunkless legs of stone Stand in the desert. Near them, on the sand, Half sunk, a shattered visage lies, whose frown, And wrinkled lip, and sneer of cold command, Tell that its sculptor well those passions read.\""
  },
  {
    id: "hope-feathers",
    category: "Famous Poems",
    title: "Hope is the thing with feathers",
    author: "Emily Dickinson",
    text: "Hope is the thing with feathers That perches in the soul, And sings the tune without the words, And never stops at all, And sweetest in the gale is heard; And sore must be the storm That could abash the little bird That kept so many warm."
  },
  {
    id: "the-raven",
    category: "Famous Poems",
    title: "The Raven (Opening)",
    author: "Edgar Allan Poe",
    text: "Once upon a midnight dreary, while I pondered, weak and weary, Over many a quaint and curious volume of forgotten lore, While I nodded, nearly napping, suddenly there came a tapping, As of some one gently rapping, rapping at my chamber door."
  },
  {
    id: "wizard-of-oz",
    category: "Story Books",
    title: "The Wonderful Wizard of Oz",
    author: "L. Frank Baum",
    text: "Dorothy lived in the midst of the great Kansas prairies, with Uncle Henry, who was a farmer, and Aunt Em, who was the farmer's wife. Their house was small, for the lumber to build it had to be carried by wagon many miles."
  },
  {
    id: "peter-pan",
    category: "Story Books",
    title: "Peter Pan",
    author: "J. M. Barrie",
    text: "All children, except one, grow up. They soon know that they will grow up, and the way Wendy knew was this. One day when she was two years old she was playing in a garden, and she plucked another flower and ran with it to her mother."
  },
  {
    id: "sherlock-bohemia",
    category: "Novels",
    title: "A Scandal in Bohemia",
    author: "Arthur Conan Doyle",
    text: "To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex. He was, I take it, the most perfect reasoning and observing machine."
  },
  {
    id: "frankenstein",
    category: "Novels",
    title: "Frankenstein (Letter 1)",
    author: "Mary Shelley",
    text: "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday, and my first task is to assure my dear sister of my welfare."
  },
  {
    id: "bigrams-trigrams",
    category: "Word Drills & Combos",
    title: "Common Bigrams & Trigrams",
    author: "Rhythm Drill",
    text: "the and ing ion ent for tio ter hat tha ere his con res ver all ons nce men ith ted ers pro thi wit are ess not ive was ect rea com eve per int est sta cti ica ist ear ain one our"
  },
  {
    id: "double-letters",
    category: "Word Drills & Combos",
    title: "Double-Letter Combinations",
    author: "Precision Drill",
    text: "bookkeeper committee balloon coffee success assess parallel address sudden ripple mirror classic arrow yellow happy letter butter summer winter ribbon puzzle apple"
  },
  {
    id: "alternating-hands",
    category: "Word Drills & Combos",
    title: "Alternating-Hand Flow",
    author: "Speed Drill",
    text: "dusk island giant problem world social formal turn work hand visual angle shape panel signal element crisp light theory authentic vibrant emblem title"
  },
  {
    id: "rare-pangrams",
    category: "Word Drills & Combos",
    title: "Rare Letters & Pangrams",
    author: "Full-Keyboard Drill",
    text: "Sphinx of black quartz, judge my vow! Pack my box with five dozen liquor jugs. Jived fox nymph grabs quick waltz. Zephyr oxygen jazzily quizzical."
  },
  {
    id: "code-combos",
    category: "Word Drills & Combos",
    title: "JavaScript & Symbol Combos",
    author: "Developer Drill",
    text: "const fetchItems = async (id, opts = {}) => { return await api.get(`/v2/items/${id}`, opts); }; if (items?.length > 0) console.log(items[0]);"
  },
  {
    id: "numbers-punct-combo",
    category: "Word Drills & Combos",
    title: "Numbers & Punctuation Mix",
    author: "Data-Entry Drill",
    text: "Order #4092: 15% off ($24.50 -> $20.82)! Call 555-0194 or email team@aero-studio.org [Ref: A7-99]. 2026-12-02 @ 18:05."
  },
  {
    id: "twister-peter-piper",
    category: "Tongue Twisters",
    title: "Peter Piper & Sea Shells",
    author: "Classic Twisters",
    text: "Peter Piper picked a peck of pickled peppers. A peck of pickled peppers Peter Piper picked. She sells seashells by the seashore, and the shells she sells are surely seashells."
  },
  {
    id: "twister-consonants",
    category: "Tongue Twisters",
    title: "Crisp Consonant Clusters",
    author: "Articulation Drill",
    text: "Betty Botter bought some butter, but she said the butter's bitter. Red lorry, yellow lorry, red lorry, yellow lorry. Unique New York, you know you need unique New York."
  }
];

const WORD_BANK = (
  "the be to of and a in that have I it for not on with he as you do at this but his by from " +
  "they we say her she or an will my one all would there their what so up out if about who get " +
  "which go me when make can like time no just him know take people into year your good some " +
  "could them see other than then now look only come its over think also back after use two how " +
  "our work first well way even new want because any these give day most us glass aero window " +
  "blue light speed focus type learn rhythm keyboard screen click clear smooth bright quick " +
  "puzzle galaxy velvet crystal horizon lantern meadow breeze ripple shadow spark whisper ember " +
  "planet orbit signal vector matrix cipher syntax module kernel buffer stream packet socket " +
  "render canvas shader border gradient shadow vibrant classic retro festive winter autumn " +
  "forest river mountain valley desert island harbor bridge tower castle library chapter novel " +
  "poetry stanza sonnet melody chorus tempo cadence balance posture finger steady agile swift " +
  "accurate patient curious clever fearless humble gentle honest noble vivid crisp sharp calm"
).split(/\s+/);

// QWERTY Keyboard Layout with finger zone classes
const KEYBOARD_ROWS = [
  [
    { label: "`", shift: "~", code: "`", w: 1, fz: "fz-lp" },
    { label: "1", shift: "!", code: "1", w: 1, fz: "fz-lp" },
    { label: "2", shift: "@", code: "2", w: 1, fz: "fz-lr" },
    { label: "3", shift: "#", code: "3", w: 1, fz: "fz-lm" },
    { label: "4", shift: "$", code: "4", w: 1, fz: "fz-li" },
    { label: "5", shift: "%", code: "5", w: 1, fz: "fz-li" },
    { label: "6", shift: "^", code: "6", w: 1, fz: "fz-ri" },
    { label: "7", shift: "&", code: "7", w: 1, fz: "fz-ri" },
    { label: "8", shift: "*", code: "8", w: 1, fz: "fz-rm" },
    { label: "9", shift: "(", code: "9", w: 1, fz: "fz-rr" },
    { label: "0", shift: ")", code: "0", w: 1, fz: "fz-rp" },
    { label: "-", shift: "_", code: "-", w: 1, fz: "fz-rp" },
    { label: "=", shift: "+", code: "=", w: 1, fz: "fz-rp" },
    { label: "Backspace", code: "Backspace", w: 2, fz: "fz-rp" }
  ],
  [
    { label: "Tab", code: "Tab", w: 1.5, fz: "fz-lp" },
    { label: "Q", code: "q", w: 1, fz: "fz-lp" },
    { label: "W", code: "w", w: 1, fz: "fz-lr" },
    { label: "E", code: "e", w: 1, fz: "fz-lm" },
    { label: "R", code: "r", w: 1, fz: "fz-li" },
    { label: "T", code: "t", w: 1, fz: "fz-li" },
    { label: "Y", code: "y", w: 1, fz: "fz-ri" },
    { label: "U", code: "u", w: 1, fz: "fz-ri" },
    { label: "I", code: "i", w: 1, fz: "fz-rm" },
    { label: "O", code: "o", w: 1, fz: "fz-rr" },
    { label: "P", code: "p", w: 1, fz: "fz-rp" },
    { label: "[", shift: "{", code: "[", w: 1, fz: "fz-rp" },
    { label: "]", shift: "}", code: "]", w: 1, fz: "fz-rp" },
    { label: "\\", shift: "|", code: "\\", w: 1.5, fz: "fz-rp" }
  ],
  [
    { label: "Caps", code: "CapsLock", w: 1.75, fz: "fz-lp" },
    { label: "A", code: "a", w: 1, fz: "fz-lp" },
    { label: "S", code: "s", w: 1, fz: "fz-lr" },
    { label: "D", code: "d", w: 1, fz: "fz-lm" },
    { label: "F", code: "f", w: 1, fz: "fz-li" },
    { label: "G", code: "g", w: 1, fz: "fz-li" },
    { label: "H", code: "h", w: 1, fz: "fz-ri" },
    { label: "J", code: "j", w: 1, fz: "fz-ri" },
    { label: "K", code: "k", w: 1, fz: "fz-rm" },
    { label: "L", code: "l", w: 1, fz: "fz-rr" },
    { label: ";", shift: ":", code: ";", w: 1, fz: "fz-rp" },
    { label: "'", shift: "\"", code: "'", w: 1, fz: "fz-rp" },
    { label: "Enter", code: "Enter", w: 2.25, fz: "fz-rp" }
  ],
  [
    { label: "Shift", code: "Shift", hand: "left", w: 2.25, fz: "fz-lp" },
    { label: "Z", code: "z", w: 1, fz: "fz-lp" },
    { label: "X", code: "x", w: 1, fz: "fz-lr" },
    { label: "C", code: "c", w: 1, fz: "fz-lm" },
    { label: "V", code: "v", w: 1, fz: "fz-li" },
    { label: "B", code: "b", w: 1, fz: "fz-li" },
    { label: "N", code: "n", w: 1, fz: "fz-ri" },
    { label: "M", code: "m", w: 1, fz: "fz-ri" },
    { label: ",", shift: "<", code: ",", w: 1, fz: "fz-rm" },
    { label: ".", shift: ">", code: ".", w: 1, fz: "fz-rr" },
    { label: "/", shift: "?", code: "/", w: 1, fz: "fz-rp" },
    { label: "Shift", code: "Shift", hand: "right", w: 2.75, fz: "fz-rp" }
  ],
  [
    { label: "Ctrl", code: "Control", w: 1.5, fz: "fz-lp" },
    { label: "Win", code: "Meta", w: 1.25, fz: "fz-lp" },
    { label: "Alt", code: "Alt", w: 1.25, fz: "fz-th" },
    { label: "Space", code: " ", w: 6.5, fz: "fz-th" },
    { label: "Alt", code: "Alt", w: 1.25, fz: "fz-th" },
    { label: "Ctrl", code: "Control", w: 1.5, fz: "fz-rp" }
  ]
];

// --- Milestones & Theme Shop Catalog ---
const SHOP_THEMES = [
  { id: "sky", name: "Windows 7 Aero Sky", category: "Default", cost: 0, swatch: "from-sky-300 via-blue-500 to-cyan-400", desc: "Classic translucent Windows 7 Aurora glass." },
  { id: "xp-luna", name: "Windows XP Luna", category: "Nostalgic", cost: 100, swatch: "from-blue-600 via-sky-400 to-lime-500", desc: "Vibrant royal-blue titlebar & rolling Bliss meadow backdrop." },
  { id: "win98", name: "Windows 98 Classic", category: "Nostalgic", cost: 120, swatch: "from-teal-700 via-slate-400 to-blue-900", desc: "Retro teal desktop with crisp beveled gray 98 chrome." },
  { id: "winter-fest", name: "Winter Frost & Holidays", category: "Festive", cost: 150, swatch: "from-emerald-800 via-sky-900 to-rose-700", desc: "Snow-speckled pine aurora with festive crimson Aero trim." },
  { id: "lantern-gold", name: "Lantern Festival Gold", category: "Festive", cost: 180, swatch: "from-red-800 via-amber-600 to-yellow-400", desc: "Warm crimson & golden lantern bokeh glow." },
  { id: "vaporwave", name: "Vaporwave 2000s", category: "Nostalgic", cost: 220, swatch: "from-indigo-900 via-fuchsia-600 to-cyan-400", desc: "Retro Y2K neon grid with iridescent magenta-cyan glass." },
  { id: "noir-1947", name: "1947 Detective Noir", category: "Special · 6-Day Login", cost: 0, unlockType: "login6", swatch: "from-stone-950 via-amber-700 to-red-950", desc: "L.A. Noire-inspired Venetian-blind shadows, dossier parchment, and brass typewriter keys." }
];

const MILESTONES = [
  { id: "first-session", title: "First Boot", desc: "Complete your first typing session", reward: 50, target: 1, metric: "sessionsCompleted", unit: "session" },
  { id: "play-2min", title: "Warming Up", desc: "Practice for 2 minutes total", reward: 75, target: 120, metric: "totalSeconds", unit: "sec" },
  { id: "play-5min", title: "Dedicated Typist", desc: "Practice for 5 minutes total", reward: 150, target: 300, metric: "totalSeconds", unit: "sec" },
  { id: "play-15min", title: "Marathoner", desc: "Practice for 15 minutes total", reward: 350, target: 900, metric: "totalSeconds", unit: "sec" },
  { id: "chars-500", title: "Keystroke Apprentice", desc: "Type 500 accurate characters", reward: 100, target: 500, metric: "totalChars", unit: "chars" },
  { id: "acc-98", title: "Sharp & Steady", desc: "Finish a session with 98%+ accuracy", reward: 120, target: 98, metric: "bestAcc", unit: "%" },
  { id: "wpm-60", title: "Speed Demon", desc: "Reach 60+ WPM in a session", reward: 200, target: 60, metric: "bestWpm", unit: "WPM" },
  { id: "all-challenges", title: "Challenge Conqueror", desc: "Complete all 6 lesson challenges", reward: 250, target: LESSONS.length, metric: "lessonsCompletedCount", unit: "lessons" },
  { id: "library-50wpm", title: "Library Grandmaster", desc: "Complete every Library source at > 50 WPM", reward: 500, target: LIBRARY_SOURCES.length, metric: "libraryOver50Count", unit: "sources" },
  { id: "login-6days", title: "Six-Day Detective", desc: "Log in on 6 different days to unlock 1947 Detective Noir", reward: 150, target: 6, metric: "loginDaysCount", unit: "days" }
];

// --- State ---
const state = {
  mode: "lessons", // lessons | timed | quotes | code | library | custom
  lessonIdx: 0,
  quoteIdx: 0,
  codeIdx: 0,
  libraryIdx: 0,
  libraryCategory: "all",
  libraryExtra: [],
  timedDuration: 60,
  customText: "Windows 7 Aero Glass combines translucent surfaces with crisp typography for effortless typing practice.",
  customKeepNewlines: false,
  targetText: "",
  typed: [], // array of { char, correct }
  autoClosedIndices: new Set(),
  lastAutoClosed: null, // { char, atPos, time }
  codeAssist: true,
  endlessLessons: false,
  endlessRoundLen: 0,
  started: false,
  finished: false,
  startTime: null,
  elapsedSec: 0,
  timerId: null,
  totalKeystrokes: 0,
  correctKeystrokes: 0,
  streak: 0,
  missedKeys: {},
  soundEnabled: true,
  fingerGuide: true,
  minimized: true,
  activeApp: null,
  history: [],
  profile: {
    points: 0,
    totalSeconds: 0,
    totalChars: 0,
    sessionsCompleted: 0,
    bestWpm: 0,
    bestAcc: 0,
    unlockedMilestones: [],
    completedLessons: [],
    libraryOver50: [],
    lessonsCompletedCount: 0,
    libraryOver50Count: 0,
    loginDays: [],
    loginDaysCount: 0,
    ownedThemes: ["sky", "mint", "violet", "graphite"],
    activeTheme: "sky",
    darkMode: false
  }
};

// Load saved history & profile safely
try {
  const saved = localStorage.getItem("aerotype7_history");
  if (saved) state.history = JSON.parse(saved);
  const savedProf = localStorage.getItem("aerotype7_profile");
  if (savedProf) {
    const parsed = JSON.parse(savedProf);
    state.profile = { ...state.profile, ...parsed };
  }
  const savedUploads = localStorage.getItem("aerotype7_uploads");
  if (savedUploads) {
    const parsedUploads = JSON.parse(savedUploads);
    if (Array.isArray(parsedUploads)) state.libraryExtra = parsedUploads;
  }
} catch (_) {}

function saveProfile() {
  state.profile.lessonsCompletedCount = (state.profile.completedLessons || []).length;
  state.profile.libraryOver50Count = (state.profile.libraryOver50 || []).length;
  state.profile.loginDaysCount = (state.profile.loginDays || []).length;
  try {
    localStorage.setItem("aerotype7_profile", JSON.stringify(state.profile));
  } catch (_) {}
  const deskPts = document.getElementById("desk-points-pill");
  if (deskPts) deskPts.textContent = `${state.profile.points} pts`;
  document.getElementById("shop-points-balance").textContent = String(state.profile.points);
  document.getElementById("milestones-done-count").textContent = String(state.profile.unlockedMilestones.length);
  const totalEl = document.getElementById("milestones-total-count");
  if (totalEl) totalEl.textContent = String(MILESTONES.length);
}

function persistUploads() {
  state.libraryExtra = state.libraryExtra.slice(0, 100);
  try {
    localStorage.setItem("aerotype7_uploads", JSON.stringify(state.libraryExtra));
  } catch (_) {}
  if (typeof syncAccountStorage === "function") syncAccountStorage();
}

function recordDailyLogin() {
  const d = new Date();
  const todayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  if (!Array.isArray(state.profile.loginDays)) state.profile.loginDays = [];
  if (!state.profile.loginDays.includes(todayKey)) {
    state.profile.loginDays.push(todayKey);
  }
  state.profile.loginDaysCount = state.profile.loginDays.length;

  if (state.profile.loginDaysCount >= 6) {
    if (!state.profile.ownedThemes.includes("noir-1947")) {
      state.profile.ownedThemes.push("noir-1947");
      showToast("6-Day Login Reward!", "1947 Detective Noir theme is now unlocked in Aero Shop!");
    }
    if (!state.profile.unlockedMilestones.includes("login-6days")) {
      state.profile.unlockedMilestones.push("login-6days");
      state.profile.points += 150;
    }
  }
  saveProfile();
}

function applyDarkMode(enabled) {
  state.profile.darkMode = Boolean(enabled);
  document.body.classList.toggle("dark-mode", state.profile.darkMode);
  const btn = document.getElementById("btn-dark-mode");
  if (btn) {
    btn.classList.toggle("active", state.profile.darkMode);
    btn.textContent = state.profile.darkMode ? "☀️ Light" : "🌙 Dark";
  }
  saveProfile();
}

function applyTheme(themeId) {
  state.profile.activeTheme = themeId;
  document.body.setAttribute("data-theme", themeId);
  saveProfile();
}

const WIN7_SOUND_FILES = {
  notify: "assets/win7/sounds/windows-notify.wav",
  logon: "assets/win7/sounds/windows-logon-sound.wav",
  complete: "assets/win7/sounds/tada.wav",
  ding: "assets/win7/sounds/windows-ding.wav"
};
const win7AudioCache = {};
function playWin7Sound(name) {
  if (!state.soundEnabled) return;
  const src = WIN7_SOUND_FILES[name];
  if (!src || typeof Audio === "undefined") return;
  try {
    const audio = win7AudioCache[name] || (win7AudioCache[name] = new Audio(src));
    audio.volume = 0.35;
    audio.currentTime = 0;
    const p = audio.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  } catch (_) {}
}

let toastTimer = null;
function showToast(title, body, silent = false) {
  document.getElementById("toast-title").textContent = title;
  document.getElementById("toast-body").textContent = body;
  const el = document.getElementById("aero-toast");
  el.classList.remove("hidden");
  if (!silent) playWin7Sound("notify");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 4200);
}

// --- Audio Engine (Web Audio API) ---
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function playKeySound(isError) {
  if (!state.soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = isError ? "sawtooth" : "triangle";
  osc.frequency.setValueAtTime(isError ? 175 : 520, now);
  osc.frequency.exponentialRampToValueAtTime(isError ? 110 : 210, now + 0.04);
  gain.gain.setValueAtTime(isError ? 0.09 : 0.055, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.05);
}

function playSuccessChime() {
  if (!state.soundEnabled) return;
  playWin7Sound("complete");
}

// --- DOM Refs ---
const elTypingText = document.getElementById("typing-text");
const elTypingArena = document.getElementById("typing-arena");
const elTypingInput = document.getElementById("typing-input");
const elSubOptions = document.getElementById("sub-options");
const elSessionLabel = document.getElementById("session-label");
const elKeyboardRows = document.getElementById("keyboard-rows");
const elKeyboardWrapper = document.getElementById("keyboard-wrapper");
const elFingerLegend = document.getElementById("finger-legend");
const elStatWpm = document.getElementById("stat-wpm");
const elStatAcc = document.getElementById("stat-acc");
const elStatStreak = document.getElementById("stat-streak");
const elStatTime = document.getElementById("stat-time");
const elStatTimeLabel = document.getElementById("stat-time-label");
const elStatProgressPct = document.getElementById("stat-progress-pct");
const elProgressFill = document.getElementById("progress-fill");
const elHistoryCount = document.getElementById("history-count");

const CHAR_KEY_ALIASES = {
  "\u2014": "-", // em-dash
  "\u2013": "-", // en-dash
  "\u2212": "-", // minus sign
  "\u2018": "'", // left single quote
  "\u2019": "'", // right single quote
  "\u201c": "\"", // left double quote
  "\u201d": "\"", // right double quote
  "\u00a0": " ", // non-breaking space
  "\u2026": "." // ellipsis
};

const CODE_PAIRS = {
  "(": ")",
  "[": "]",
  "{": "}",
  "'": "'",
  "\"": "\"",
  "`": "`"
};

function isCodeAssistActive() {
  if (!state.codeAssist) return false;
  if (state.mode === "code") return true;
  if (state.mode === "lessons" && LESSONS[state.lessonIdx]?.id === "code-drill") return true;
  if (state.mode === "library") {
    const allItems = [...LIBRARY_SOURCES, ...state.libraryExtra];
    const cur = allItems[state.libraryIdx];
    if (cur && (cur.id === "code-combos" || cur.category === "Code")) return true;
  }
  return state.mode === "custom" && state.targetText.includes("\n");
}

function findMatchingCloserIndex(text, openIdx) {
  const opener = text[openIdx];
  const closer = CODE_PAIRS[opener];
  if (!closer) return -1;
  if (opener === closer) {
    // Quotes: pair with next unescaped matching quote on same line
    for (let i = openIdx + 1; i < text.length; i++) {
      if (text[i] === "\n") break;
      if (text[i] === closer && text[i - 1] !== "\\") return i;
    }
    return -1;
  }
  let depth = 1;
  for (let i = openIdx + 1; i < text.length; i++) {
    if (text[i] === opener) depth++;
    else if (text[i] === closer) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function normalizePracticeText(text, preserveNewlines = false) {
  const cleaned = String(text || "")
    .replace(/\r\n?/g, "\n")
    .replace(/[\u200B-\u200D\uFEFF\u00AD]/g, "")
    .replace(/\uFB00/g, "ff")
    .replace(/\uFB01/g, "fi")
    .replace(/\uFB02/g, "fl")
    .replace(/\uFB03/g, "ffi")
    .replace(/\uFB04/g, "ffl")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, "\"")
    .replace(/[\u2013\u2014\u2212]/g, "-")
    .replace(/\u2026/g, "...")
    .replace(/\u00A0/g, " ");
  if (preserveNewlines) {
    return cleaned
      .split("\n")
      .map((line) => line.replace(/[ \t]+$/g, ""))
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }
  return cleaned.replace(/\s+/g, " ").trim();
}

function tidyCodeText(raw) {
  return String(raw || "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => {
      const m = line.match(/^([ \t]*)(.*)$/);
      const indent = m[1].replace(/\t/g, "  ");
      const body = m[2]
        .replace(/[ \t]+$/g, "")
        .replace(/ {2,}/g, " ")
        .replace(/\(\s+/g, "(")
        .replace(/\s+\)/g, ")")
        .replace(/\[\s+/g, "[")
        .replace(/\s+\]/g, "]")
        .replace(/\s+([,;])/g, "$1")
        .replace(/\b([A-Za-z_]\w*)\s+\(/g, (full, kw) => (/^(if|for|while|switch|catch|return|else|await|typeof)$/.test(kw) ? `${kw} (` : `${kw}(`));
      return indent + body;
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^\n+|\n+$/g, "");
}

// --- Keyboard Rendering ---
let keyboardKeyEls = [];

function buildKeyboard() {
  elKeyboardRows.innerHTML = "";
  keyboardKeyEls = [];
  KEYBOARD_ROWS.forEach((row) => {
    const rowEl = document.createElement("div");
    rowEl.className = "flex gap-1 sm:gap-1.5";
    row.forEach((keyDef) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `aero-key ${keyDef.fz}`;
      btn.style.flex = String(keyDef.w);
      btn.dataset.code = keyDef.code;
      btn.dataset.fz = keyDef.fz;
      if (keyDef.shift) btn.dataset.shift = keyDef.shift;
      if (keyDef.hand) btn.dataset.hand = keyDef.hand;

      if (keyDef.shift) {
        btn.innerHTML = `<span class="key-shift-glyph text-[9px] leading-none">${escapeHtml(keyDef.shift)}</span><span class="key-base-glyph leading-none mt-0.5">${escapeHtml(keyDef.label)}</span>`;
      } else {
        btn.innerHTML = `<span class="${keyDef.label.length > 1 ? "text-[10.5px]" : "text-xs"}">${escapeHtml(keyDef.label)}</span>`;
      }

      btn.addEventListener("click", () => {
        focusTyping();
        if (keyDef.code === "Backspace") {
          handleBackspace();
        } else if (keyDef.code === "Enter") {
          handleCharInput("\n");
        } else if (keyDef.code === "Tab") {
          handleCharInput("\t");
        } else if (keyDef.code.length === 1) {
          const expected = state.targetText[state.typed.length];
          const charToSend = expected && expected === keyDef.shift ? keyDef.shift :
                             expected && expected.toUpperCase() === keyDef.label && expected === expected.toUpperCase() ? keyDef.label :
                             keyDef.code;
          handleCharInput(charToSend);
        }
      });

      keyboardKeyEls.push(btn);
      rowEl.appendChild(btn);
    });
    elKeyboardRows.appendChild(rowEl);
  });
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function resolveGuideChar(ch) {
  if (!ch) return "";
  if (ch === "\n") return "Enter";
  if (ch === "\t") return "Tab";
  return CHAR_KEY_ALIASES[ch] || ch;
}

function updateNextKeyHighlight() {
  keyboardKeyEls.forEach((el) => {
    el.classList.remove("key-next", "key-shift-active");
  });
  if (state.finished) return;
  const rawNext = state.targetText[state.typed.length];
  if (!rawNext) return;
  const nextChar = resolveGuideChar(rawNext);

  let needsShift = false;
  let targetHand = null;

  keyboardKeyEls.forEach((el) => {
    const code = el.dataset.code;
    const shift = el.dataset.shift;
    const fz = el.dataset.fz || "";

    if (nextChar === "Enter" && code === "Enter") {
      el.classList.add("key-next");
    } else if (nextChar === "Tab" && code === "Tab") {
      el.classList.add("key-next");
    } else if (code && code.length === 1 && (code === nextChar || code === nextChar.toLowerCase())) {
      el.classList.add("key-next");
      if (nextChar !== nextChar.toLowerCase() && nextChar === nextChar.toUpperCase()) {
        needsShift = true;
        targetHand = fz.startsWith("fz-l") ? "right" : "left";
      }
    } else if (shift && shift === nextChar) {
      el.classList.add("key-next", "key-shift-active");
      needsShift = true;
      targetHand = fz.startsWith("fz-l") ? "right" : "left";
    }
  });

  if (needsShift) {
    const shiftEls = keyboardKeyEls.filter(
      (el) => el.dataset.code === "Shift" && (!targetHand || el.dataset.hand === targetHand)
    );
    (shiftEls.length ? shiftEls : keyboardKeyEls.filter((el) => el.dataset.code === "Shift"))
      .forEach((el) => el.classList.add("key-next"));
  }
}

function flashKey(char, isCorrect) {
  const target = resolveGuideChar(char);
  keyboardKeyEls.forEach((el) => {
    const code = el.dataset.code;
    const shift = el.dataset.shift;
    const matched =
      (target === "Enter" && code === "Enter") ||
      (target === "Tab" && code === "Tab") ||
      (code && code.length === 1 && (code === target || code === target.toLowerCase())) ||
      (shift && shift === target);
    if (matched) {
      const cls = isCorrect ? "key-hit" : "key-miss";
      el.classList.add(cls);
      setTimeout(() => el.classList.remove(cls), 160);
    }
  });
}

// --- Text Generation & Mode Switching ---
function generateTimedWords(count = 45) {
  const words = [];
  for (let i = 0; i < count; i++) {
    words.push(WORD_BANK[Math.floor(Math.random() * WORD_BANK.length)]);
  }
  return words.join(" ");
}

function generateEndlessLessonChunk(lesson) {
  if (!lesson) return "";
  if (lesson.id === "code-drill") {
    const pool = [lesson.text, ...CODE_SNIPPETS.map((s) => s.text)];
    return pool[Math.floor(Math.random() * pool.length)];
  }
  const tokens = lesson.text.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return lesson.text;
  const count = Math.max(12, Math.min(20, tokens.length));
  const out = [];
  let prev = "";
  for (let i = 0; i < count; i++) {
    let pick = tokens[Math.floor(Math.random() * tokens.length)];
    if (tokens.length > 1 && pick === prev) {
      pick = tokens[(tokens.indexOf(pick) + 1) % tokens.length];
    }
    out.push(pick);
    prev = pick;
  }
  return out.join(" ");
}

function renderSubBar() {
  elSubOptions.innerHTML = "";
  if (state.mode === "lessons") {
    LESSONS.forEach((lesson, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `aero-btn ${idx === state.lessonIdx ? "active" : ""}`;
      b.textContent = lesson.title;
      b.addEventListener("click", () => {
        state.lessonIdx = idx;
        startSession();
      });
      elSubOptions.appendChild(b);
    });
    elSessionLabel.textContent = `${LESSONS[state.lessonIdx].title}${state.endlessLessons ? " · Endless Mode" : ""}`;
  } else if (state.mode === "timed") {
    [30, 60, 120].forEach((sec) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `aero-btn ${sec === state.timedDuration ? "active" : ""}`;
      b.textContent = `${sec}s`;
      b.addEventListener("click", () => {
        state.timedDuration = sec;
        startSession();
      });
      elSubOptions.appendChild(b);
    });
    elSessionLabel.textContent = `Timed Sprint (${state.timedDuration} seconds)`;
  } else if (state.mode === "quotes") {
    QUOTES.forEach((q, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `aero-btn ${idx === state.quoteIdx ? "active" : ""}`;
      b.textContent = q.title;
      b.addEventListener("click", () => {
        state.quoteIdx = idx;
        startSession();
      });
      elSubOptions.appendChild(b);
    });
    elSessionLabel.textContent = QUOTES[state.quoteIdx].title;
  } else if (state.mode === "library") {
    const browseBtn = document.createElement("button");
    browseBtn.type = "button";
    browseBtn.className = "aero-btn aero-btn-primary";
    browseBtn.textContent = "Search Books & Poems...";
    browseBtn.addEventListener("click", openLibraryModal);
    elSubOptions.appendChild(browseBtn);

    const allItems = [...LIBRARY_SOURCES, ...state.libraryExtra];
    if (state.libraryIdx >= allItems.length || state.libraryIdx < 0) state.libraryIdx = 0;
    const currentItem = allItems[state.libraryIdx] || LIBRARY_SOURCES[0];
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "aero-btn";
    prevBtn.textContent = "Previous";
    prevBtn.addEventListener("click", () => {
      state.libraryIdx = (state.libraryIdx - 1 + allItems.length) % allItems.length;
      startSession();
    });
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "aero-btn";
    nextBtn.textContent = "Next Source";
    nextBtn.addEventListener("click", () => {
      state.libraryIdx = (state.libraryIdx + 1) % allItems.length;
      startSession();
    });
    elSubOptions.appendChild(prevBtn);
    elSubOptions.appendChild(nextBtn);
    elSessionLabel.textContent = `${currentItem.title} — ${currentItem.author} (${currentItem.category})`;
  } else if (state.mode === "code") {
    CODE_SNIPPETS.forEach((snip, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `aero-btn ${idx === state.codeIdx ? "active" : ""}`;
      b.textContent = snip.title;
      b.addEventListener("click", () => {
        state.codeIdx = idx;
        startSession();
      });
      elSubOptions.appendChild(b);
    });
    elSessionLabel.textContent = `${CODE_SNIPPETS[state.codeIdx].title} (Enter auto-indents · Brackets auto-close)`;
  } else {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "aero-btn active";
    b.textContent = "Edit Custom Text";
    b.addEventListener("click", openCustomModal);
    elSubOptions.appendChild(b);
    elSessionLabel.textContent = "Custom Practice Text";
  }

  const codeAssistBtn = document.getElementById("btn-code-assist");
  if (codeAssistBtn) {
    const showAssist =
      state.mode === "code" ||
      (state.mode === "lessons" && LESSONS[state.lessonIdx]?.id === "code-drill") ||
      (state.mode === "custom" && state.targetText.includes("\n"));
    codeAssistBtn.classList.toggle("hidden", !showAssist);
    codeAssistBtn.classList.toggle("active", state.codeAssist);
    codeAssistBtn.textContent = `Code Assist: ${state.codeAssist ? "On" : "Off"}`;
  }

  const endlessBtn = document.getElementById("btn-endless-lessons");
  const finishEndlessBtn = document.getElementById("btn-finish-endless");
  if (endlessBtn) {
    const isLessons = state.mode === "lessons";
    endlessBtn.classList.toggle("hidden", !isLessons);
    endlessBtn.classList.toggle("active", state.endlessLessons);
    endlessBtn.textContent = `Endless: ${state.endlessLessons ? "On" : "Off"}`;
    if (finishEndlessBtn) {
      finishEndlessBtn.classList.toggle("hidden", !(isLessons && state.endlessLessons));
    }
  }
}

function startSession() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  state.typed = [];
  state.autoClosedIndices = new Set();
  state.lastAutoClosed = null;
  state.started = false;
  state.finished = false;
  state.startTime = null;
  state.elapsedSec = 0;
  state.totalKeystrokes = 0;
  state.correctKeystrokes = 0;
  state.streak = 0;
  state.missedKeys = {};

  if (state.mode === "lessons") {
    const lesson = LESSONS[state.lessonIdx];
    state.targetText = lesson.text;
    state.endlessRoundLen = lesson.text.length;
    if (state.endlessLessons && state.targetText.length < 140) {
      const sep = lesson.id === "code-drill" ? "\n\n" : " ";
      state.targetText += sep + generateEndlessLessonChunk(lesson);
    }
    elStatTimeLabel.textContent = "Elapsed";
  } else if (state.mode === "timed") {
    state.targetText = generateTimedWords(55);
    elStatTimeLabel.textContent = "Remaining";
  } else if (state.mode === "quotes") {
    state.targetText = QUOTES[state.quoteIdx].text;
    elStatTimeLabel.textContent = "Elapsed";
  } else if (state.mode === "code") {
    state.targetText = CODE_SNIPPETS[state.codeIdx].text;
    elStatTimeLabel.textContent = "Elapsed";
  } else if (state.mode === "library") {
    const allItems = [...LIBRARY_SOURCES, ...state.libraryExtra];
    if (state.libraryIdx >= allItems.length || state.libraryIdx < 0) state.libraryIdx = 0;
    const item = allItems[state.libraryIdx] || LIBRARY_SOURCES[0];
    state.targetText = item.text;
    elStatTimeLabel.textContent = "Elapsed";
  } else {
    state.targetText = state.customText.trim() || LESSONS[0].text;
    elStatTimeLabel.textContent = "Elapsed";
  }

  document.querySelectorAll("[data-mode]").forEach((btn) => {
    const isActive = btn.dataset.mode === state.mode;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  closeDialogModal("result-modal");
  renderSubBar();
  renderText();
  updateStats();
  updateNextKeyHighlight();
  focusTyping();
}

let charSpanEls = [];
let renderedTargetText = "";
let prevTypedLen = 0;
let prevActiveIdx = -1;
let prevAutoClosed = new Set();

function createCharSpan(rawCh, idx) {
  const span = document.createElement("span");
  span.className = "char-span char-upcoming";
  span.dataset.i = String(idx);
  if (rawCh === "\n") {
    const glyph = document.createElement("span");
    glyph.className = "char-newline-glyph";
    glyph.textContent = "↵";
    span.appendChild(glyph);
  } else {
    span.textContent = rawCh;
  }
  return span;
}

function getCharStateClass(i, idx) {
  if (i < idx) {
    return state.typed[i].correct ? "char-correct" : "char-incorrect";
  }
  if (i === idx && !state.finished) {
    return "char-current";
  }
  if (state.autoClosedIndices.has(i)) {
    return "char-autoclosed";
  }
  return "char-upcoming";
}

function renderText() {
  const target = state.targetText;
  const idx = state.typed.length;
  const activeIdx = state.finished ? -1 : (idx < target.length ? idx : -1);

  if (target !== renderedTargetText) {
    if (renderedTargetText && target.startsWith(renderedTargetText) && charSpanEls.length === renderedTargetText.length) {
      const frag = document.createDocumentFragment();
      for (let i = charSpanEls.length; i < target.length; i++) {
        const span = createCharSpan(target[i], i);
        charSpanEls.push(span);
        frag.appendChild(span);
        if (target[i] === "\n") frag.appendChild(document.createTextNode("\n"));
      }
      elTypingText.appendChild(frag);
    } else {
      elTypingText.textContent = "";
      charSpanEls = [];
      const frag = document.createDocumentFragment();
      for (let i = 0; i < target.length; i++) {
        const span = createCharSpan(target[i], i);
        charSpanEls.push(span);
        frag.appendChild(span);
        if (target[i] === "\n") frag.appendChild(document.createTextNode("\n"));
      }
      elTypingText.appendChild(frag);
      prevTypedLen = 0;
      prevActiveIdx = -1;
      prevAutoClosed = new Set();
    }
    renderedTargetText = target;
  }

  const dirty = new Set();
  const minT = Math.min(prevTypedLen, idx);
  const maxT = Math.max(prevTypedLen, idx);
  for (let i = minT; i <= maxT; i++) dirty.add(i);
  if (prevActiveIdx >= 0) dirty.add(prevActiveIdx);
  if (activeIdx >= 0) dirty.add(activeIdx);
  prevAutoClosed.forEach((i) => dirty.add(i));
  state.autoClosedIndices.forEach((i) => dirty.add(i));

  dirty.forEach((i) => {
    const span = charSpanEls[i];
    if (span) {
      span.className = `char-span ${getCharStateClass(i, idx)}`;
    }
  });

  prevTypedLen = idx;
  prevActiveIdx = activeIdx;
  prevAutoClosed = new Set(state.autoClosedIndices);

  // Scroll only inside #typing-arena (never scroll ancestor document/window)
  const cur = activeIdx >= 0 ? charSpanEls[activeIdx] : null;
  if (cur) {
    const arenaTop = elTypingArena.scrollTop;
    const arenaH = elTypingArena.clientHeight;
    const curTop = cur.offsetTop;
    const curBottom = curTop + cur.offsetHeight;
    if (curBottom > arenaTop + arenaH - 20) {
      elTypingArena.scrollTop = curBottom - arenaH + 36;
    } else if (curTop < arenaTop + 12) {
      elTypingArena.scrollTop = Math.max(0, curTop - 24);
    }
  }
}

function updateStats() {
  const nowSec = state.started
    ? Math.max(1, (Date.now() - state.startTime) / 1000)
    : 0;
  const mins = nowSec / 60;

  const correctChars = state.typed.filter((t) => t.correct).length;
  const rawWpm = mins > 0 ? Math.round((state.totalKeystrokes / 5) / mins) : 0;
  const netWpm = mins > 0 ? Math.round((correctChars / 5) / mins) : 0;
  const acc = state.totalKeystrokes > 0
    ? Math.min(100, Math.round((state.correctKeystrokes / state.totalKeystrokes) * 100))
    : 100;

  elStatWpm.textContent = String(netWpm);
  elStatAcc.textContent = `${acc}%`;
  elStatStreak.textContent = String(state.streak);

  if (state.mode === "timed") {
    const rem = Math.max(0, state.timedDuration - Math.floor(state.elapsedSec));
    elStatTime.textContent = `${rem}s`;
    const pct = Math.min(100, Math.round((state.elapsedSec / state.timedDuration) * 100));
    elStatProgressPct.textContent = `${pct}%`;
    elProgressFill.style.width = `${pct}%`;
  } else if (state.mode === "lessons" && state.endlessLessons) {
    elStatTime.textContent = `${Math.floor(state.elapsedSec)}s`;
    const roundLen = Math.max(1, state.endlessRoundLen || LESSONS[state.lessonIdx].text.length);
    const roundNum = Math.floor(state.typed.length / roundLen) + 1;
    const roundPct = Math.round(((state.typed.length % roundLen) / roundLen) * 100);
    elStatProgressPct.textContent = `∞ · R${roundNum}`;
    elProgressFill.style.width = `${roundPct}%`;
  } else {
    elStatTime.textContent = `${Math.floor(state.elapsedSec)}s`;
    const pct = state.targetText.length > 0
      ? Math.min(100, Math.round((state.typed.length / state.targetText.length) * 100))
      : 0;
    elStatProgressPct.textContent = `${pct}%`;
    elProgressFill.style.width = `${pct}%`;
  }
  return { netWpm, rawWpm, acc, correctChars };
}

function startTimerIfNeeded() {
  if (state.started) return;
  state.started = true;
  state.startTime = Date.now();
  state.timerId = setInterval(() => {
    if (state.finished) return;
    state.elapsedSec = (Date.now() - state.startTime) / 1000;
    updateStats();
    if (state.mode === "timed" && state.elapsedSec >= state.timedDuration) {
      finishSession();
    }
  }, 200);
}

function handleCharInput(char) {
  if (state.finished || state.minimized) return;
  startTimerIfNeeded();

  const pos = state.typed.length;
  if (pos >= state.targetText.length) return;

  const expected = state.targetText[pos];
  const assist = isCodeAssistActive();

  // Overtype protection: if Code Assist just auto-closed a pair like () or {} and user instinctively types the closer
  if (
    assist &&
    state.lastAutoClosed &&
    state.lastAutoClosed.atPos === pos &&
    state.lastAutoClosed.char === char &&
    expected !== char &&
    Date.now() - state.lastAutoClosed.time < 1800
  ) {
    state.lastAutoClosed = null;
    playKeySound(false);
    flashKey(char, true);
    return;
  }
  state.lastAutoClosed = null;

  // Pressing Tab when cursor is on an auto-paired closing delimiter steps cleanly past it
  const tabJump = assist && char === "\t" && state.autoClosedIndices.has(pos);
  const aliasedMatch = CHAR_KEY_ALIASES[expected] && CHAR_KEY_ALIASES[expected] === char;
  const isCorrect = char === expected || aliasedMatch || tabJump;

  state.totalKeystrokes++;
  if (isCorrect) {
    state.correctKeystrokes++;
    state.streak++;
    state.autoClosedIndices.delete(pos);
  } else {
    state.streak = 0;
    const label = expected === " " ? "Space" : expected === "\n" ? "Enter" : expected === "\t" ? "Tab" : expected;
    state.missedKeys[label] = (state.missedKeys[label] || 0) + 1;
  }

  state.typed.push({ char: isCorrect ? expected : char, correct: isCorrect });
  playKeySound(!isCorrect);
  flashKey(isCorrect ? expected : char, isCorrect);

  // Code Assist helpers on accurate keystrokes
  if (assist && isCorrect) {
    // 1. Auto-close empty pairs (), [], {}, '', "", `` and highlight matching closer for non-empty pairs
    if (CODE_PAIRS[expected]) {
      const closer = CODE_PAIRS[expected];
      const nextIdx = state.typed.length;
      if (state.targetText[nextIdx] === closer) {
        state.typed.push({ char: closer, correct: true, auto: true });
        state.lastAutoClosed = { char: closer, atPos: nextIdx + 1, time: Date.now() };
      } else {
        const matchIdx = findMatchingCloserIndex(state.targetText, pos);
        if (matchIdx > nextIdx) {
          state.autoClosedIndices.add(matchIdx);
        }
      }
    }

    // 2. Auto-indent after pressing Enter on a newline
    if (expected === "\n") {
      while (state.typed.length < state.targetText.length && state.targetText[state.typed.length] === " ") {
        state.typed.push({ char: " ", correct: true, auto: true });
      }
    }
  }

  // In timed mode or endless lessons, append more text when getting close to end
  if (state.mode === "timed" && state.targetText.length - state.typed.length < 40) {
    state.targetText += " " + generateTimedWords(30);
  } else if (state.mode === "lessons" && state.endlessLessons && state.targetText.length - state.typed.length < 60) {
    const lesson = LESSONS[state.lessonIdx];
    const sep = lesson.id === "code-drill" ? "\n\n" : " ";
    state.targetText += sep + generateEndlessLessonChunk(lesson);
  }

  renderText();
  updateStats();
  updateNextKeyHighlight();

  const endlessActive = state.mode === "lessons" && state.endlessLessons;
  if (state.mode !== "timed" && !endlessActive && state.typed.length >= state.targetText.length) {
    finishSession();
  }
}

function handleBackspace() {
  if (state.finished || state.typed.length === 0) return;
  state.lastAutoClosed = null;
  state.typed.pop();
  const curPos = state.typed.length;
  state.autoClosedIndices.forEach((idx) => {
    if (idx <= curPos) state.autoClosedIndices.delete(idx);
  });
  renderText();
  updateStats();
  updateNextKeyHighlight();
}

function finishSession() {
  if (state.finished) return;
  state.finished = true;
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
  state.elapsedSec = state.startTime
    ? Math.max(1, (Date.now() - state.startTime) / 1000)
    : 0;

  const { netWpm, rawWpm, acc, correctChars } = updateStats();
  const errors = Math.max(0, state.totalKeystrokes - state.correctKeystrokes);

  playSuccessChime();

  // Save to history
  const entry = {
    mode: elSessionLabel.textContent,
    wpm: netWpm,
    acc,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };
  state.history.unshift(entry);
  if (state.history.length > 25) state.history.pop();
  try {
    localStorage.setItem("aerotype7_history", JSON.stringify(state.history));
  } catch (_) {}
  elHistoryCount.textContent = String(state.history.length);

  // Update cumulative profile, award session points & check milestones
  const secs = Math.round(state.elapsedSec);
  state.profile.sessionsCompleted += 1;
  state.profile.totalSeconds += secs;
  state.profile.totalChars += correctChars;
  if (netWpm > state.profile.bestWpm) state.profile.bestWpm = netWpm;
  if (acc > state.profile.bestAcc) state.profile.bestAcc = acc;

  if (!Array.isArray(state.profile.completedLessons)) state.profile.completedLessons = [];
  if (!Array.isArray(state.profile.libraryOver50)) state.profile.libraryOver50 = [];

  if (state.mode === "lessons") {
    const lId = LESSONS[state.lessonIdx]?.id;
    if (lId && !state.profile.completedLessons.includes(lId)) {
      state.profile.completedLessons.push(lId);
    }
  } else if (state.mode === "library" && netWpm > 50) {
    const allItems = [...LIBRARY_SOURCES, ...state.libraryExtra];
    const curItem = allItems[state.libraryIdx];
    if (curItem && LIBRARY_SOURCES.some((x) => x.id === curItem.id) && !state.profile.libraryOver50.includes(curItem.id)) {
      state.profile.libraryOver50.push(curItem.id);
    }
  }
  state.profile.lessonsCompletedCount = state.profile.completedLessons.length;
  state.profile.libraryOver50Count = state.profile.libraryOver50.length;

  const sessionPts = Math.max(10, Math.round(secs * 0.6 + correctChars * 0.15) + (acc >= 95 ? 15 : 0));
  let milestoneBonus = 0;
  const newlyUnlocked = [];

  MILESTONES.forEach((m) => {
    if (!state.profile.unlockedMilestones.includes(m.id)) {
      const val = state.profile[m.metric] || 0;
      if (val >= m.target) {
        state.profile.unlockedMilestones.push(m.id);
        milestoneBonus += m.reward;
        newlyUnlocked.push(m);
      }
    }
  });

  const totalEarned = sessionPts + milestoneBonus;
  state.profile.points += totalEarned;
  saveProfile();

  document.getElementById("res-points-earned").textContent = `+${totalEarned} pts`;
  const elMilestoneRes = document.getElementById("res-milestones-unlocked");
  if (newlyUnlocked.length > 0) {
    elMilestoneRes.classList.remove("hidden");
    elMilestoneRes.textContent = "Milestones unlocked: " + newlyUnlocked.map((m) => `${m.title} (+${m.reward})`).join(", ");
    showToast("Milestone Unlocked!", `${newlyUnlocked[0].title} — +${milestoneBonus} bonus pts!`);
  } else {
    elMilestoneRes.classList.add("hidden");
  }

  // Populate Result Modal
  document.getElementById("result-title").textContent = elSessionLabel.textContent;
  document.getElementById("result-badge").textContent =
    acc >= 97 && netWpm >= 50 ? "Aero Master!" : acc >= 92 ? "Solid Rhythm!" : "Keep Practicing!";
  document.getElementById("res-wpm").textContent = String(netWpm);
  document.getElementById("res-acc").textContent = `${acc}%`;
  document.getElementById("res-raw").textContent = String(rawWpm);
  document.getElementById("res-chars").textContent = `${correctChars} / ${state.typed.length}`;
  document.getElementById("res-errors").textContent = String(errors);
  document.getElementById("res-time").textContent = `${Math.round(state.elapsedSec)}s`;

  const missedEntries = Object.entries(state.missedKeys)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const missedWrap = document.getElementById("res-missed-wrap");
  const missedBox = document.getElementById("res-missed-keys");
  if (missedEntries.length > 0) {
    missedWrap.classList.remove("hidden");
    missedBox.innerHTML = missedEntries
      .map(([k, cnt]) => `<span class="px-2 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700 font-mono text-xs">${escapeHtml(k)} ×${cnt}</span>`)
      .join("");
  } else {
    missedWrap.classList.add("hidden");
  }

  const nextBtn = document.getElementById("btn-res-next");
  nextBtn.style.display = state.mode === "lessons" || state.mode === "quotes" || state.mode === "code" ? "inline-flex" : "none";

  resetDialogWindowRect("result-modal");
  document.getElementById("result-modal").classList.remove("hidden");
}

function focusTyping() {
  elTypingArena.classList.add("focused");
  elTypingInput.focus({ preventScroll: true });
}

// --- Event Listeners ---
elTypingArena.addEventListener("click", focusTyping);

document.addEventListener("keydown", (e) => {
  const bootEl = document.getElementById("win7-boot-screen");
  if (bootEl && !bootEl.classList.contains("hidden") && !bootEl.classList.contains("is-fading")) {
    if (["Escape", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      dismissBootScreen(true);
    }
    return;
  }

  const activeEl = document.activeElement;
  const activeTag = activeEl ? activeEl.tagName : "";
  const isFormField =
    ((["INPUT", "TEXTAREA", "SELECT"].includes(activeTag) || Boolean(activeEl && activeEl.isContentEditable)) &&
      activeEl?.id !== "typing-input");

  if (!isFormField && ["PageUp", "PageDown", "ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
  }

  // Allow Esc to dismiss Custom Text modal even when focused inside its textarea
  if (!document.getElementById("custom-modal").classList.contains("hidden")) {
    if (e.key === "Escape") {
      e.preventDefault();
      closeDialogModal("custom-modal");
    }
    return;
  }

  // Never intercept typing when user is interacting with a form control
  if (isFormField) return;
  if (state.activeApp === "library") return;
  if (state.activeApp === "bubbles") {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Backspace") {
      e.preventDefault();
      handleBubbleBackspace();
    } else if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
      e.preventDefault();
      handleBubbleChar(e.key.toLowerCase());
    }
    return;
  }
  if (state.activeApp !== "typing") return;

  if (e.key === "Escape") {
    if (document.fullscreenElement) return;
    const hasTaskbarPopup =
      !document.getElementById("start-menu").classList.contains("hidden") ||
      !document.getElementById("taskbar-context-menu").classList.contains("hidden") ||
      !document.getElementById("tray-clock-flyout").classList.contains("hidden") ||
      !document.getElementById("taskbar-preview").classList.contains("hidden");
    if (hasTaskbarPopup) return;
    e.preventDefault();
    startSession();
    return;
  }

  if (!document.getElementById("result-modal").classList.contains("hidden")) {
    if (e.key === "Enter") {
      e.preventDefault();
      startSession();
    }
    return;
  }

  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === "Backspace") {
    e.preventDefault();
    handleBackspace();
  } else if (e.key === "Enter") {
    e.preventDefault();
    handleCharInput("\n");
  } else if (e.key === "Tab") {
    e.preventDefault();
    handleCharInput("\t");
  } else if (e.key.length === 1) {
    e.preventDefault();
    handleCharInput(e.key);
  }
});

// Mode Tabs
document.querySelectorAll("[data-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    startSession();
  });
});

// Shop & Milestones Modal
function renderShop() {
  saveProfile();
  const themesPane = document.getElementById("shop-themes-pane");
  themesPane.innerHTML = "";
  SHOP_THEMES.forEach((t) => {
    const isLoginTheme = t.unlockType === "login6";
    const loginDays = state.profile.loginDaysCount || 0;
    const owned = state.profile.ownedThemes.includes(t.id) || (isLoginTheme && loginDays >= 6);
    const equipped = state.profile.activeTheme === t.id;
    const canAfford = !isLoginTheme && state.profile.points >= t.cost;

    const priceLabel = owned ? "Unlocked" : isLoginTheme ? `${loginDays}/6 Days` : `${t.cost} pts`;
    const btnLabel = equipped
      ? "Equipped ✓"
      : owned
        ? "Apply Theme"
        : isLoginTheme
          ? `Log in ${6 - loginDays} more day${6 - loginDays === 1 ? "" : "s"}`
          : canAfford
            ? "Redeem"
            : `Need ${t.cost - state.profile.points} pts`;

    const badgeCls = t.category.startsWith("Special")
      ? "bg-amber-100 text-amber-900"
      : t.category === "Festive"
        ? "bg-rose-100 text-rose-700"
        : "bg-sky-100 text-sky-800";

    const card = document.createElement("div");
    card.className = "aero-stat-card p-2.5 flex flex-col justify-between gap-1.5";
    card.innerHTML = `
      <div>
        <div class="h-6 rounded bg-gradient-to-r ${t.swatch} border border-slate-300 shadow-inner mb-1.5"></div>
        <div class="flex items-center justify-between gap-1">
          <span class="font-bold text-[11.5px] text-slate-800 truncate">${escapeHtml(t.name)}</span>
          <span class="px-1.5 py-0.5 rounded text-[9.5px] font-semibold shrink-0 ${badgeCls}">${escapeHtml(t.category)}</span>
        </div>
        <p class="text-[10.5px] text-slate-600 mt-1 line-clamp-2">${escapeHtml(t.desc)}</p>
      </div>
      <div class="flex items-center justify-between pt-1">
        <span class="text-[11px] font-bold text-amber-700">${priceLabel}</span>
        <button type="button" class="aero-btn ${equipped ? "active" : !owned && canAfford ? "aero-btn-primary" : ""}" ${equipped ? "disabled" : ""}>
          ${btnLabel}
        </button>
      </div>
    `;
    const actionBtn = card.querySelector("button");
    actionBtn.addEventListener("click", () => {
      if (owned) {
        if (!state.profile.ownedThemes.includes(t.id)) state.profile.ownedThemes.push(t.id);
        applyTheme(t.id);
        renderShop();
      } else if (isLoginTheme) {
        showToast("6-Day Login Reward", `You have logged in ${loginDays} of 6 days. Come back on ${6 - loginDays} more day(s) to unlock!`);
      } else if (state.profile.points >= t.cost) {
        state.profile.points -= t.cost;
        state.profile.ownedThemes.push(t.id);
        applyTheme(t.id);
        playSuccessChime();
        showToast("Theme Unlocked!", `${t.name} is now active.`);
        renderShop();
      } else {
        showToast("Not Enough Points", `Play more sessions to earn ${t.cost - state.profile.points} more pts!`);
      }
    });
    themesPane.appendChild(card);
  });

  const msPane = document.getElementById("shop-milestones-pane");
  msPane.innerHTML = "";
  MILESTONES.forEach((m) => {
    const unlocked = state.profile.unlockedMilestones.includes(m.id);
    const cur = Math.min(m.target, state.profile[m.metric] || 0);
    const pct = Math.round((cur / m.target) * 100);
    const row = document.createElement("div");
    row.className = "aero-stat-card p-2 space-y-1";
    row.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-[11.5px] font-bold text-slate-800 truncate">${escapeHtml(m.title)} ${unlocked ? "✓" : ""}</div>
          <div class="text-[10.5px] text-slate-500 truncate">${escapeHtml(m.desc)}</div>
        </div>
        <span class="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${unlocked ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}">
          ${unlocked ? "Claimed" : `+${m.reward} pts`}
        </span>
      </div>
      <div class="flex items-center gap-2">
        <div class="win7-progress-track h-2 flex-1">
          <div class="win7-progress-fill" style="width: ${unlocked ? 100 : pct}%"></div>
        </div>
        <span class="text-[10px] text-slate-500 shrink-0">${cur}/${m.target} ${m.unit}</span>
      </div>
    `;
    msPane.appendChild(row);
  });
}

function openShopApp(tab = "themes") {
  renderShop();
  const showThemes = tab === "themes";
  document.getElementById("shop-themes-pane").classList.toggle("hidden", !showThemes);
  document.getElementById("shop-milestones-pane").classList.toggle("hidden", showThemes);
  document.getElementById("tab-shop-themes").classList.toggle("active", showThemes);
  document.getElementById("tab-shop-milestones").classList.toggle("active", !showThemes);
  switchApp("shop");
}

document.getElementById("start-shop-btn").addEventListener("click", () => openShopApp("themes"));
document.getElementById("tab-shop-themes").addEventListener("click", () => openShopApp("themes"));
document.getElementById("tab-shop-milestones").addEventListener("click", () => openShopApp("milestones"));
document.getElementById("btn-close-shop").addEventListener("click", () => closeApp("shop"));
document.getElementById("btn-min-shop").addEventListener("click", () => minimizeApp("shop"));
document.getElementById("btn-done-shop").addEventListener("click", () => switchApp("typing"));

// Finger Guide & Code Assist Toggles
document.getElementById("btn-finger-guide").addEventListener("click", (e) => {
  state.fingerGuide = !state.fingerGuide;
  e.currentTarget.classList.toggle("active", state.fingerGuide);
  elKeyboardWrapper.classList.toggle("finger-colors", state.fingerGuide);
  elFingerLegend.classList.toggle("hidden", !state.fingerGuide);
});

document.getElementById("btn-code-assist").addEventListener("click", (e) => {
  state.codeAssist = !state.codeAssist;
  e.currentTarget.classList.toggle("active", state.codeAssist);
  e.currentTarget.textContent = `Code Assist: ${state.codeAssist ? "On" : "Off"}`;
  focusTyping();
});

document.getElementById("btn-endless-lessons").addEventListener("click", () => {
  state.endlessLessons = !state.endlessLessons;
  if (state.mode !== "lessons") return;
  if (state.endlessLessons) {
    if (state.finished) {
      startSession();
      return;
    }
    const lesson = LESSONS[state.lessonIdx];
    if (state.targetText.length - state.typed.length < 60) {
      const sep = lesson.id === "code-drill" ? "\n\n" : " ";
      state.targetText += sep + generateEndlessLessonChunk(lesson);
      renderText();
      updateNextKeyHighlight();
    }
  }
  renderSubBar();
  updateStats();
  focusTyping();
});

document.getElementById("btn-finish-endless").addEventListener("click", () => {
  if (state.typed.length === 0) {
    showToast("Endless Mode", "Type a few characters first, then click Finish to log your score.");
    focusTyping();
    return;
  }
  finishSession();
});

// Sound Toggle
function updateTraySoundIcon() {
  const btn = document.getElementById("tray-sound-btn");
  const svg = document.getElementById("tray-sound-icon");
  if (!btn || !svg) return;
  btn.title = state.soundEnabled ? "Speakers: On" : "Speakers: Muted";
  btn.setAttribute("aria-pressed", String(state.soundEnabled));
  svg.innerHTML = state.soundEnabled
    ? '<path d="M2.5 6.2H5.4L9 3.2V12.8L5.4 9.8H2.5V6.2Z" fill="currentColor" /><path d="M11 5.5C11.9 6.2 12.4 7.1 12.4 8C12.4 8.9 11.9 9.8 11 10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" /><path d="M12.8 3.8C14.2 5 14.9 6.4 14.9 8C14.9 9.6 14.2 11 12.8 12.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />'
    : '<path d="M2.5 6.2H5.4L9 3.2V12.8L5.4 9.8H2.5V6.2Z" fill="currentColor" /><path d="M11 5.5L14.8 10.5M14.8 5.5L11 10.5" stroke="#fca5a5" stroke-width="1.5" stroke-linecap="round" />';
}

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  document.getElementById("btn-sound").textContent = `Sound: ${state.soundEnabled ? "On" : "Off"}`;
  document.getElementById("btn-sound").classList.toggle("active", state.soundEnabled);
  updateTraySoundIcon();
}
updateTraySoundIcon();
document.getElementById("btn-sound").addEventListener("click", toggleSound);
document.getElementById("tray-sound-btn").addEventListener("click", toggleSound);
document.getElementById("btn-dark-mode").addEventListener("click", () => {
  applyDarkMode(!state.profile.darkMode);
});

document.getElementById("btn-restart").addEventListener("click", startSession);

// Result Modal Buttons
document.getElementById("btn-close-result").addEventListener("click", () => {
  closeDialogModal("result-modal");
});
document.getElementById("btn-res-retry").addEventListener("click", startSession);
document.getElementById("btn-res-next").addEventListener("click", () => {
  if (state.mode === "lessons") {
    state.lessonIdx = (state.lessonIdx + 1) % LESSONS.length;
  } else if (state.mode === "quotes") {
    state.quoteIdx = (state.quoteIdx + 1) % QUOTES.length;
  } else if (state.mode === "code") {
    state.codeIdx = (state.codeIdx + 1) % CODE_SNIPPETS.length;
  }
  startSession();
});

// Custom Text Modal
function openCustomModal() {
  document.getElementById("custom-textarea").value = state.customText;
  document.getElementById("custom-keep-newlines").checked = Boolean(state.customKeepNewlines);
  resetDialogWindowRect("custom-modal");
  document.getElementById("custom-modal").classList.remove("hidden");
  setStartMenuOpen(false);
}
document.getElementById("btn-open-custom").addEventListener("click", openCustomModal);
document.getElementById("btn-close-custom").addEventListener("click", () => {
  closeDialogModal("custom-modal");
});
document.getElementById("btn-cancel-custom").addEventListener("click", () => {
  closeDialogModal("custom-modal");
});

// --- File Text Extraction (.pdf, .txt, .md, .csv, .html) ---
const PDFJS_WORKER_URL = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

function reconstructPdfPageLines(items) {
  const tokens = [];
  for (const it of items) {
    if (!it || typeof it.str !== "string") continue;
    const rawStr = it.str;
    if (!rawStr && !it.hasEOL) continue;
    const tr = Array.isArray(it.transform) ? it.transform : [10, 0, 0, 10, 0, 0];
    const fontSize = Math.max(6, Math.hypot(tr[0], tr[1]) || Math.abs(tr[3]) || 10);
    tokens.push({
      str: rawStr,
      x: tr[4] || 0,
      y: tr[5] || 0,
      width: it.width || 0,
      fontSize,
      hasEOL: Boolean(it.hasEOL)
    });
  }
  if (tokens.length === 0) return "";

  const lines = [];
  let currentLine = "";
  let prev = null;

  for (const tok of tokens) {
    if (!prev) {
      currentLine = tok.str;
      prev = tok;
      if (tok.hasEOL) {
        lines.push({ text: currentLine.trimEnd(), y: tok.y, fs: tok.fontSize });
        currentLine = "";
        prev = null;
      }
      continue;
    }

    const avgFs = (prev.fontSize + tok.fontSize) / 2;
    const dy = Math.abs(tok.y - prev.y);
    const sameVisualLine = dy <= avgFs * 0.48;

    if (!sameVisualLine) {
      lines.push({ text: currentLine.trimEnd(), y: prev.y, fs: prev.fontSize });
      currentLine = tok.str;
    } else {
      const expectedNextX = prev.x + prev.width;
      const gap = tok.x - expectedNextX;
      const needsSpace =
        gap > avgFs * 0.16 &&
        currentLine.length > 0 &&
        !/\s$/.test(currentLine) &&
        !/^\s/.test(tok.str);
      currentLine += (needsSpace ? " " : "") + tok.str;
    }

    prev = tok;
    if (tok.hasEOL) {
      lines.push({ text: currentLine.trimEnd(), y: tok.y, fs: tok.fontSize });
      currentLine = "";
      prev = null;
    }
  }
  if (currentLine.trim()) {
    lines.push({ text: currentLine.trimEnd(), y: prev ? prev.y : 0, fs: prev ? prev.fontSize : 10 });
  }

  // Merge lines into paragraphs and rejoin hyphenated line wraps
  let out = "";
  for (let i = 0; i < lines.length; i++) {
    const lineText = lines[i].text.trim();
    if (!lineText) continue;
    if (!out) {
      out = lineText;
      continue;
    }
    const prevLine = lines[i - 1];
    const vertGap = Math.abs(prevLine.y - lines[i].y);
    const isParaBreak = vertGap > Math.max(prevLine.fs, lines[i].fs) * 1.55;

    if (isParaBreak) {
      out += "\n\n" + lineText;
    } else if (/[a-zA-Z]-$/.test(out) && /^[a-z]/.test(lineText)) {
      out = out.slice(0, -1) + lineText;
    } else {
      out += " " + lineText;
    }
  }
  return out;
}

async function openPdfDocument(buf) {
  if (window.pdfjsLib.GlobalWorkerOptions && !window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
  }
  try {
    return await window.pdfjsLib.getDocument({ data: buf }).promise;
  } catch (err) {
    if (err && err.name === "PasswordException") {
      throw new Error("This PDF is password-protected.");
    }
    // Fallback to main-thread mode if CDN worker is blocked/offline
    return await window.pdfjsLib.getDocument({ data: buf, disableWorker: true }).promise;
  }
}

async function extractTextFromFile(file, onProgress) {
  const name = file.name || "Document";
  const ext = name.split(".").pop().toLowerCase();
  if (ext === "pdf" || file.type === "application/pdf") {
    if (!window.pdfjsLib) {
      throw new Error("PDF reader library is still loading or unavailable.");
    }
    const buf = await file.arrayBuffer();
    const pdf = await openPdfDocument(buf);
    const pages = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      if (onProgress) onProgress(p, pdf.numPages);
      const page = await pdf.getPage(p);
      const content = await page.getTextContent();
      const pageText = normalizePracticeText(reconstructPdfPageLines(content.items), true);
      if (pageText) pages.push(pageText);
    }
    const full = pages.join("\n\n").trim();
    if (!full && pdf.numPages > 0) {
      throw new Error("No selectable text found (this PDF may be scanned images without OCR).");
    }
    return { text: full, pageCount: pdf.numPages };
  }
  const raw = await file.text();
  if (ext === "html" || ext === "htm") {
    const doc = new DOMParser().parseFromString(raw, "text/html");
    const txt = normalizePracticeText(doc.body ? doc.body.textContent : raw, true);
    return { text: txt, pageCount: 1 };
  }
  return { text: normalizePracticeText(raw, true), pageCount: 1 };
}

function splitParagraphSmart(para, maxLen = 440) {
  if (para.length <= maxLen) return [para];
  const sentences = para.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [para];
  const out = [];
  let cur = "";
  for (const s of sentences) {
    const piece = s.trim();
    if (!piece) continue;
    if (cur && (cur.length + 1 + piece.length) > maxLen) {
      out.push(cur);
      cur = piece;
    } else if (!cur && piece.length > maxLen) {
      // Fallback to word split for very long single sentence
      const words = piece.split(/\s+/);
      let wCur = "";
      for (const w of words) {
        if (wCur && (wCur.length + 1 + w.length) > maxLen) {
          out.push(wCur);
          wCur = w;
        } else {
          wCur = wCur ? `${wCur} ${w}` : w;
        }
      }
      if (wCur) cur = wCur;
    } else {
      cur = cur ? `${cur} ${piece}` : piece;
    }
  }
  if (cur) out.push(cur);
  return out;
}

function addTextToLibrary(titleBase, authorLabel, rawText) {
  const clean = normalizePracticeText(rawText, true);
  if (!clean) return 0;
  const rawParas = clean.split(/\n\s*\n+/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
  const chunks = [];
  rawParas.forEach((para) => {
    chunks.push(...splitParagraphSmart(para, 440));
  });

  const limited = chunks.slice(0, 100);
  // Prepend in reverse so Part 1 appears first
  for (let idx = limited.length - 1; idx >= 0; idx--) {
    const partTitle = limited.length > 1 ? `${titleBase} (Part ${idx + 1}/${limited.length})` : titleBase;
    state.libraryExtra.unshift({
      id: `upload-${Date.now()}-${idx}`,
      category: "My Uploads",
      title: partTitle,
      author: authorLabel,
      text: limited[idx]
    });
  }

  persistUploads();
  return limited.length;
}

let lastAttachedFilename = "Custom Document";
async function handleCustomFile(file) {
  if (!file) return;
  const statusEl = document.getElementById("custom-file-status");
  statusEl.textContent = `Reading "${file.name}"...`;
  try {
    const { text, pageCount } = await extractTextFromFile(file, (p, total) => {
      statusEl.textContent = `Reading "${file.name}" (page ${p} / ${total})...`;
    });
    if (!text) {
      statusEl.textContent = `No readable text found in "${file.name}".`;
      return;
    }
    lastAttachedFilename = file.name.replace(/\.[^.]+$/, "");
    const maxChars = 40000;
    const clipped = text.length > maxChars;
    document.getElementById("custom-textarea").value = text.slice(0, maxChars);
    const keepNewlinesEl = document.getElementById("custom-keep-newlines");
    if (keepNewlinesEl && /\.(js|ts|py|css|html|json|md)$/i.test(file.name)) {
      keepNewlinesEl.checked = true;
    }
    const pageInfo = pageCount > 1 ? `${pageCount} pages, ` : "";
    statusEl.textContent = `Loaded "${file.name}" (${pageInfo}${text.length.toLocaleString()} chars${clipped ? " — trimmed to 40k; use Save to Library for full chunks" : ""})`;
  } catch (err) {
    statusEl.textContent = `Could not read "${file.name}": ${err.message || "unsupported file"}`;
  }
}

document.getElementById("custom-file-input").addEventListener("change", async (e) => {
  await handleCustomFile(e.target.files && e.target.files[0]);
  e.target.value = "";
});

document.getElementById("btn-tidy-custom").addEventListener("click", () => {
  const ta = document.getElementById("custom-textarea");
  const keepNl = document.getElementById("custom-keep-newlines").checked;
  ta.value = keepNl ? tidyCodeText(ta.value) : normalizePracticeText(ta.value, false);
  document.getElementById("custom-file-status").textContent = "Cleaned extra spaces & normalized punctuation.";
});

document.getElementById("btn-save-custom-to-lib").addEventListener("click", () => {
  const val = document.getElementById("custom-textarea").value.trim();
  const statusEl = document.getElementById("custom-file-status");
  if (!val) {
    statusEl.textContent = "Enter or attach some text first.";
    return;
  }
  const added = addTextToLibrary(lastAttachedFilename || "Custom Document", "Uploaded File", val);
  statusEl.textContent = `Saved ${added} passage(s) to Library → My Uploads!`;
  showToast("Saved to Library", `Added ${added} passage(s) under My Uploads.`);
});

async function handleLibraryFile(file) {
  if (!file) return;
  const statusEl = document.getElementById("library-status");
  statusEl.textContent = `Importing "${file.name}"...`;
  statusEl.classList.remove("hidden");
  try {
    const { text, pageCount } = await extractTextFromFile(file, (p, total) => {
      statusEl.textContent = `Importing "${file.name}" (page ${p} / ${total})...`;
    });
    if (!text) {
      statusEl.textContent = `No readable text found in "${file.name}".`;
      return;
    }
    const baseName = file.name.replace(/\.[^.]+$/, "");
    const added = addTextToLibrary(baseName, file.name, text);
    state.libraryCategory = "My Uploads";
    libraryPage = 0;
    document.querySelectorAll("[data-lib-cat]").forEach((b) => b.classList.toggle("active", b.dataset.libCat === "My Uploads"));
    const pageInfo = pageCount > 1 ? ` from ${pageCount} pages` : "";
    statusEl.innerHTML = `<span>Imported "${escapeHtml(file.name)}"${pageInfo} as <strong>${added}</strong> passage(s) under My Uploads.</span><button type="button" id="btn-practice-imported" class="aero-btn aero-btn-primary shrink-0">Practice Part 1</button>`;
    document.getElementById("btn-practice-imported").addEventListener("click", () => {
      state.mode = "library";
      state.libraryIdx = LIBRARY_SOURCES.length; // first item of libraryExtra (Part 1)
      closeApp("library");
      switchApp("typing");
      startSession();
    });
    renderLibraryResults();
  } catch (err) {
    statusEl.textContent = `Could not read "${file.name}": ${err.message || "unsupported file"}`;
  }
}

document.getElementById("library-file-input").addEventListener("change", async (e) => {
  await handleLibraryFile(e.target.files && e.target.files[0]);
  e.target.value = "";
});

// Drag & Drop File Import for Custom & Library Dropzones
function wireDropzone(el, onFile) {
  if (!el) return;
  ["dragenter", "dragover"].forEach((evt) => {
    el.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.classList.add("ring-2", "ring-sky-400");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    el.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      el.classList.remove("ring-2", "ring-sky-400");
    });
  });
  el.addEventListener("drop", (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) onFile(file);
  });
}
wireDropzone(document.getElementById("custom-dropzone"), handleCustomFile);
wireDropzone(document.getElementById("library-dropzone"), handleLibraryFile);

document.getElementById("btn-apply-custom").addEventListener("click", () => {
  const keepNl = document.getElementById("custom-keep-newlines").checked;
  const raw = document.getElementById("custom-textarea").value;
  const val = keepNl ? normalizePracticeText(raw, true) : normalizePracticeText(raw, false);
  state.customKeepNewlines = keepNl;
  if (val.length > 0) state.customText = val;
  state.mode = "custom";
  closeDialogModal("custom-modal");
  switchApp("typing");
  startSession();
});

// Searchable Library Modal (Story Books, Novels, Poems + Online PoetryDB)
let libraryPage = 0;
const LIBRARY_PAGE_SIZE = 6;

function renderLibraryResults() {
  const q = document.getElementById("library-search-input").value.trim().toLowerCase();
  const allItems = [...LIBRARY_SOURCES, ...state.libraryExtra];
  const filtered = allItems
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => {
      const catOk = state.libraryCategory === "all" || item.category === state.libraryCategory;
      const textOk = !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q);
      return catOk && textOk;
    });

  const container = document.getElementById("library-results");
  const totalPages = Math.max(1, Math.ceil(filtered.length / LIBRARY_PAGE_SIZE));
  if (libraryPage >= totalPages) libraryPage = totalPages - 1;
  if (libraryPage < 0) libraryPage = 0;

  const pageLabel = document.getElementById("lib-page-label");
  const prevPageBtn = document.getElementById("btn-lib-prev");
  const nextPageBtn = document.getElementById("btn-lib-next");
  if (pageLabel) pageLabel.textContent = `${libraryPage + 1} / ${totalPages}`;
  if (prevPageBtn) prevPageBtn.disabled = libraryPage === 0;
  if (nextPageBtn) nextPageBtn.disabled = libraryPage >= totalPages - 1;

  if (filtered.length === 0) {
    container.innerHTML = `<div class="col-span-full py-6 text-center text-xs text-slate-500">No matching local sources found. Try a broader keyword or click <strong>Search Online Poems</strong>.</div>`;
    return;
  }

  const pageSlice = filtered.slice(libraryPage * LIBRARY_PAGE_SIZE, (libraryPage + 1) * LIBRARY_PAGE_SIZE);
  container.innerHTML = "";
  pageSlice.forEach(({ item, idx }) => {
    const card = document.createElement("div");
    card.className = "aero-stat-card p-2.5 flex flex-col justify-between gap-1.5";
    const preview = item.text.length > 85 ? item.text.slice(0, 85) + "..." : item.text;
    card.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-1.5">
          <span class="font-bold text-xs text-slate-800 truncate">${escapeHtml(item.title)}</span>
          <span class="aero-badge px-1.5 py-0.5 rounded text-[9.5px] font-semibold bg-sky-100 text-sky-800 shrink-0">${escapeHtml(item.category)}</span>
        </div>
        <div class="text-[10.5px] font-medium text-slate-500 truncate">${escapeHtml(item.author)}</div>
        <p class="text-[10.5px] text-slate-600 mt-1 line-clamp-2 font-mono">${escapeHtml(preview)}</p>
      </div>
      <div class="flex justify-end pt-0.5">
        <button type="button" class="aero-btn aero-btn-primary">Practice This</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => {
      state.mode = "library";
      state.libraryIdx = idx;
      closeApp("library");
      switchApp("typing");
      startSession();
    });
    container.appendChild(card);
  });
}

function openLibraryModal() {
  libraryPage = 0;
  document.getElementById("library-status").classList.add("hidden");
  renderLibraryResults();
  switchApp("library");
  setTimeout(() => document.getElementById("library-search-input").focus(), 40);
}

document.getElementById("library-search-input").addEventListener("input", () => {
  libraryPage = 0;
  renderLibraryResults();
});
document.getElementById("btn-lib-prev").addEventListener("click", () => {
  if (libraryPage > 0) {
    libraryPage--;
    renderLibraryResults();
  }
});
document.getElementById("btn-lib-next").addEventListener("click", () => {
  libraryPage++;
  renderLibraryResults();
});
document.querySelectorAll("[data-lib-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.libraryCategory = btn.dataset.libCat;
    libraryPage = 0;
    document.querySelectorAll("[data-lib-cat]").forEach((b) => b.classList.toggle("active", b === btn));
    renderLibraryResults();
  });
});

document.getElementById("btn-search-online-poems").addEventListener("click", async () => {
  const q = document.getElementById("library-search-input").value.trim();
  const statusEl = document.getElementById("library-status");
  if (!q) {
    statusEl.textContent = "Enter a poem title or keyword first (e.g. Sonnet, Star, Autumn).";
    statusEl.classList.remove("hidden");
    return;
  }
  statusEl.textContent = `Searching PoetryDB for "${q}"...`;
  statusEl.classList.remove("hidden");
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timeoutId = controller ? setTimeout(() => controller.abort(), 8000) : null;
  try {
    const res = await fetch(`https://poetrydb.org/title/${encodeURIComponent(q)}`, controller ? { signal: controller.signal } : undefined);
    if (!res.ok) throw new Error("Network response error");
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0 || data.status === 404) {
      statusEl.textContent = `No online poems matched "${q}". Try another title keyword.`;
      return;
    }
    let added = 0;
    data.slice(0, 4).forEach((p, i) => {
      const cleanText = (p.lines || []).join(" ").replace(/\s+/g, " ").trim().slice(0, 360);
      if (cleanText && !state.libraryExtra.some((x) => x.title === p.title && x.author === p.author)) {
        state.libraryExtra.unshift({
          id: `online-${Date.now()}-${i}`,
          category: "Famous Poems",
          title: p.title || "Untitled Poem",
          author: p.author || "Unknown",
          text: cleanText
        });
        added++;
      }
    });
    if (added > 0) persistUploads();
    state.libraryCategory = "Famous Poems";
    libraryPage = 0;
    document.querySelectorAll("[data-lib-cat]").forEach((b) => b.classList.toggle("active", b.dataset.libCat === "Famous Poems"));
    statusEl.textContent = added > 0 ? `Added ${added} poem(s) from PoetryDB!` : "Matching poems are already in your list.";
    renderLibraryResults();
  } catch (err) {
    statusEl.textContent = err && err.name === "AbortError"
      ? "PoetryDB search timed out — showing built-in classics instead."
      : "Could not reach online poem archive from this preview — showing built-in classics instead.";
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
});

document.getElementById("btn-min-library").addEventListener("click", () => {
  minimizeApp("library");
});
document.getElementById("btn-close-library").addEventListener("click", () => {
  closeApp("library");
});
document.getElementById("btn-cancel-library").addEventListener("click", () => {
  closeApp("library");
});
document.getElementById("start-library-btn").addEventListener("click", () => {
  openLibraryModal();
});

// Settings Panel (Audio, Dark Mode, History)
function renderHistoryList() {
  const list = document.getElementById("history-list");
  if (state.history.length === 0) {
    list.innerHTML = `<div class="col-span-full py-4 text-center text-slate-500">No completed sessions yet. Finish a lesson or timed sprint to log your speed!</div>`;
  } else {
    list.innerHTML = state.history
      .slice(0, 6)
      .map(
        (h) => `
      <div class="p-2 rounded border border-slate-200/70 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="font-semibold truncate">${escapeHtml(h.mode)}</div>
          <div class="text-[10.5px] text-slate-500">${escapeHtml(h.time)}</div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <span class="font-bold text-sky-600">${h.wpm} WPM</span>
          <span class="font-semibold text-emerald-600">${h.acc}%</span>
        </div>
      </div>`
      )
      .join("");
  }
}

function openSettingsApp() {
  renderHistoryList();
  switchApp("settings");
}

document.getElementById("btn-clear-history").addEventListener("click", () => {
  state.history = [];
  try {
    localStorage.removeItem("aerotype7_history");
  } catch (_) {}
  elHistoryCount.textContent = "0";
  renderHistoryList();
});
document.getElementById("btn-close-settings").addEventListener("click", () => closeApp("settings"));
document.getElementById("btn-min-settings").addEventListener("click", () => minimizeApp("settings"));
document.getElementById("btn-done-settings").addEventListener("click", () => switchApp("typing"));

// Multi-App Draggable Overlapping Window Manager & Taskbar
const elStage = document.getElementById("window-stage");
const elWelcomeWindow = document.getElementById("welcome-window");
const elAeroWindow = document.getElementById("aero-window");
const elShopWindow = document.getElementById("shop-window");
const elSettingsWindow = document.getElementById("settings-window");
const elLibraryWindow = document.getElementById("library-window");
const elBubblesWindow = document.getElementById("bubbles-window");
const elLoginWindow = document.getElementById("login-window");
const elTaskbarWelcome = document.getElementById("taskbar-welcome-btn");
const elTaskbarPill = document.getElementById("taskbar-app-btn");
const elTaskbarShop = document.getElementById("taskbar-shop-btn");
const elTaskbarLibrary = document.getElementById("taskbar-library-btn");
const elTaskbarSettings = document.getElementById("taskbar-settings-btn");
const elTaskbarBubbles = document.getElementById("taskbar-bubbles-btn");
const elTaskbarAccount = document.getElementById("taskbar-account-btn");

const appMeta = {
  welcome:  { title: "Welcome",      icon: "assets/win7/icons/welcome.png",  hotColor: "rgba(56, 189, 248, 0.80)", pinned: false, win: elWelcomeWindow,  pill: elTaskbarWelcome,  maxBtnId: "btn-max-welcome",  defaultMaxClass: "max-w-3xl", defaultPos: { left: "196px", top: "14px" }, open: false, visible: false, placed: false, maximized: false, savedPos: null },
  typing:   { title: "AeroType 7",   icon: "assets/win7/icons/typing.png",   hotColor: "rgba(94, 210, 255, 0.85)", pinned: false, win: elAeroWindow,     pill: elTaskbarPill,     maxBtnId: "btn-maximize",     defaultMaxClass: "max-w-5xl", defaultPos: { left: "196px", top: "8px" },  open: false, visible: false, placed: false, maximized: false, savedPos: null },
  shop:     { title: "Aero Shop",    icon: "assets/win7/icons/shop.png",     hotColor: "rgba(251, 191, 36, 0.80)", pinned: false, win: elShopWindow,     pill: elTaskbarShop,     maxBtnId: "btn-max-shop",     defaultMaxClass: "max-w-4xl", defaultPos: { left: "224px", top: "24px" }, open: false, visible: false, placed: false, maximized: false, savedPos: null },
  library:  { title: "Library",      icon: "assets/win7/icons/library.png",  hotColor: "rgba(52, 211, 153, 0.80)", pinned: false, win: elLibraryWindow,  pill: elTaskbarLibrary,  maxBtnId: "btn-max-library",  defaultMaxClass: "max-w-3xl", defaultPos: { left: "240px", top: "30px" }, open: false, visible: false, placed: false, maximized: false, savedPos: null },
  bubbles:  { title: "Bubble Burst", icon: "assets/win7/icons/bubbles.png",  hotColor: "rgba(103, 232, 249, 0.82)", pinned: false, win: elBubblesWindow,  pill: elTaskbarBubbles,  maxBtnId: "btn-max-bubbles",  defaultMaxClass: "max-w-5xl", defaultPos: { left: "208px", top: "18px" }, open: false, visible: false, placed: false, maximized: false, savedPos: null },
  settings: { title: "Settings",     icon: "assets/win7/icons/settings.png", hotColor: "rgba(148, 163, 184, 0.80)", pinned: false, win: elSettingsWindow, pill: elTaskbarSettings, maxBtnId: "btn-max-settings", defaultMaxClass: "max-w-2xl", defaultPos: { left: "256px", top: "38px" }, open: false, visible: false, placed: false, maximized: false, savedPos: null },
  account:  { title: "Account",      icon: "assets/win7/icons/account.png",  hotColor: "rgba(99, 179, 237, 0.82)", pinned: false, win: elLoginWindow,    pill: elTaskbarAccount,  maxBtnId: "btn-max-account",  defaultMaxClass: "max-w-xl",  defaultPos: { left: "272px", top: "48px" }, open: false, visible: false, placed: false, maximized: false, savedPos: null }
};

try {
  const savedPins = JSON.parse(localStorage.getItem("aerotype7_pinned_apps") || "null");
  if (savedPins && typeof savedPins === "object") {
    Object.keys(appMeta).forEach((name) => {
      if (typeof savedPins[name] === "boolean") appMeta[name].pinned = savedPins[name];
    });
  }
} catch (_) {}

function persistPinnedApps() {
  const out = {};
  Object.keys(appMeta).forEach((name) => {
    out[name] = Boolean(appMeta[name].pinned);
  });
  try {
    localStorage.setItem("aerotype7_pinned_apps", JSON.stringify(out));
  } catch (_) {}
}
const dialogMaxMeta = {
  "result-modal": {
    modal: document.getElementById("result-modal"),
    win: document.querySelector("#result-modal > .aero-window"),
    maxBtnId: "btn-max-result",
    defaultMaxClass: "max-w-md",
    defaultPos: { left: "", top: "" },
    maximized: false,
    savedPos: null
  },
  "custom-modal": {
    modal: document.getElementById("custom-modal"),
    win: document.querySelector("#custom-modal > .aero-window"),
    maxBtnId: "btn-max-custom",
    defaultMaxClass: "max-w-lg",
    defaultPos: { left: "", top: "" },
    maximized: false,
    savedPos: null
  }
};
let topZ = 25;

function closeDialogModal(modalId) {
  const meta = dialogMaxMeta[modalId];
  if (meta && meta.maximized) setDialogMaximized(modalId, false, true);
  const el = document.getElementById(modalId);
  if (el) el.classList.add("hidden");
  syncFullscreenTaskbar();
}

function ensureWindowInBounds(appName) {
  const m = appMeta[appName];
  if (!m || m.maximized) return;
  const stageW = elStage.clientWidth || 960;
  const stageH = elStage.clientHeight || 560;
  const winW = Math.min(m.win.offsetWidth || 720, stageW);
  const winH = Math.min(m.win.offsetHeight || 420, stageH);
  const curLeft = parseFloat(m.win.style.left || m.defaultPos.left || "0");
  const curTop = parseFloat(m.win.style.top || m.defaultPos.top || "0");
  const clampedLeft = Math.max(0, Math.min(curLeft, Math.max(0, stageW - winW)));
  const clampedTop = Math.max(0, Math.min(curTop, Math.max(0, stageH - winH)));
  if (clampedLeft !== curLeft) m.win.style.left = `${Math.round(clampedLeft)}px`;
  if (clampedTop !== curTop) m.win.style.top = `${Math.round(clampedTop)}px`;
  m.placed = true;
}

function resetDialogWindowRect(modalId) {
  const meta = dialogMaxMeta[modalId];
  const winEl = meta ? meta.win : document.querySelector(`#${modalId} > .aero-window`);
  if (!winEl) return;
  if (meta && meta.maximized) {
    setDialogMaximized(modalId, false, false);
  }
  winEl.classList.remove("win-maximized", "win-resizing", "win-dragging");
  if (winEl.style.position === "fixed") {
    const curLeft = parseFloat(winEl.style.left || "0");
    const curTop = parseFloat(winEl.style.top || "0");
    const maxLeft = Math.max(0, window.innerWidth - (winEl.offsetWidth || 360));
    const maxTop = Math.max(0, window.innerHeight - (winEl.offsetHeight || 260));
    winEl.style.left = `${Math.max(0, Math.min(curLeft, maxLeft))}px`;
    winEl.style.top = `${Math.max(0, Math.min(curTop, maxTop))}px`;
  }
}

/** Attach titlebar drag and 8-direction edge/corner resize to any Aero window element. */
function attachWindowDragAndResize(winEl, { getBounds, isBlocked, onFocus, onResize, minW = 340, minH = 260, fixPositionOnInteract = false } = {}) {
  if (!winEl) return;

  function ensureFixedRect() {
    if (!fixPositionOnInteract || winEl.style.position === "fixed") return;
    const rect = winEl.getBoundingClientRect();
    winEl.style.position = "fixed";
    winEl.style.left = `${Math.round(rect.left)}px`;
    winEl.style.top = `${Math.round(rect.top)}px`;
    winEl.style.width = `${Math.round(rect.width)}px`;
    winEl.style.margin = "0";
  }

  winEl.addEventListener("pointerdown", () => {
    if (onFocus) onFocus();
  });

  const titlebar = winEl.querySelector(".aero-titlebar");
  if (titlebar) {
    titlebar.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      if (isBlocked && isBlocked()) return;
      e.preventDefault();
      ensureFixedRect();
      const startX = e.clientX;
      const startY = e.clientY;
      const origLeft = parseFloat(winEl.style.left || "0");
      const origTop = parseFloat(winEl.style.top || "0");
      winEl.classList.add("win-dragging");

      function onMove(ev) {
        const { width: boundW, height: boundH } = getBounds();
        const winW = winEl.offsetWidth || 400;
        const winH = winEl.offsetHeight || 300;
        const maxLeft = Math.max(0, boundW - Math.min(winW, boundW));
        const maxTop = Math.max(0, boundH - Math.min(winH, boundH));
        const nextLeft = Math.max(0, Math.min(maxLeft, origLeft + (ev.clientX - startX)));
        const nextTop = Math.max(0, Math.min(maxTop, origTop + (ev.clientY - startY)));
        winEl.style.left = `${Math.round(nextLeft)}px`;
        winEl.style.top = `${Math.round(nextTop)}px`;
      }

      function onUp() {
        winEl.classList.remove("win-dragging");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }

  ["n", "s", "e", "w", "nw", "ne", "sw", "se"].forEach((dir) => {
    const handle = document.createElement("div");
    handle.className = `aero-resize-handle aero-resize-${dir}`;
    handle.dataset.resizeDir = dir;
    winEl.appendChild(handle);

    handle.addEventListener("pointerdown", (e) => {
      if (isBlocked && isBlocked()) return;
      e.preventDefault();
      e.stopPropagation();
      if (onFocus) onFocus();
      ensureFixedRect();

      const startX = e.clientX;
      const startY = e.clientY;
      const origLeft = parseFloat(winEl.style.left || "0");
      const origTop = parseFloat(winEl.style.top || "0");
      const origW = winEl.offsetWidth;
      const origH = winEl.offsetHeight;
      const { width: boundW, height: boundH } = getBounds();
      const clampedMinW = Math.min(boundW, minW);
      const clampedMinH = Math.min(boundH, minH);

      winEl.style.maxWidth = "none";
      winEl.classList.add("win-resizing", "win-resized");

      function onMove(ev) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        const { width: liveW, height: liveH } = getBounds();

        let newLeft = origLeft;
        let newTop = origTop;
        let newW = origW;
        let newH = origH;

        if (dir.includes("e")) {
          newW = Math.max(clampedMinW, Math.min(liveW - origLeft, origW + dx));
        }
        if (dir.includes("s")) {
          newH = Math.max(clampedMinH, Math.min(liveH - origTop, origH + dy));
        }
        if (dir.includes("w")) {
          const clampedDx = Math.max(-origLeft, Math.min(origW - clampedMinW, dx));
          newLeft = origLeft + clampedDx;
          newW = origW - clampedDx;
        }
        if (dir.includes("n")) {
          const clampedDy = Math.max(-origTop, Math.min(origH - clampedMinH, dy));
          newTop = origTop + clampedDy;
          newH = origH - clampedDy;
        }

        winEl.style.left = `${Math.round(newLeft)}px`;
        winEl.style.top = `${Math.round(newTop)}px`;
        winEl.style.width = `${Math.round(newW)}px`;
        winEl.style.height = `${Math.round(newH)}px`;
        if (onResize) onResize();
      }

      function onUp() {
        winEl.classList.remove("win-resizing");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        if (onResize) onResize();
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  });
}

function syncTaskbarAndFocus() {
  Object.entries(appMeta).forEach(([name, m]) => {
    const showBtn = Boolean(m.pinned || m.open);
    m.pill.classList.toggle("hidden", !showBtn);
    m.pill.classList.toggle("flex", showBtn);
    m.pill.classList.toggle("is-running", m.open);
    m.pill.classList.toggle("is-minimized", m.open && !m.visible);
    const isFront = state.activeApp === name && m.visible;
    m.pill.classList.toggle("active-pill", isFront);
    m.pill.style.setProperty("--pill-hot-color", m.hotColor);
    m.pill.setAttribute("aria-pressed", String(isFront));
    m.pill.setAttribute("aria-label", m.open ? `${m.title} (${m.visible ? "running" : "minimized"})` : m.title);
    m.win.classList.toggle("win-inactive", !isFront);
  });
}

function focusTopVisibleApp() {
  let bestName = null;
  let bestZ = -1;
  Object.entries(appMeta).forEach(([name, m]) => {
    if (m.visible) {
      const z = parseInt(m.win.style.zIndex || "10", 10);
      if (z > bestZ) {
        bestZ = z;
        bestName = name;
      }
    }
  });
  state.activeApp = bestName;
  state.minimized = !bestName;
  syncTaskbarAndFocus();
}

function switchApp(appName) {
  const m = appMeta[appName];
  clearAeroPeek();
  m.open = true;
  m.visible = true;
  m.win.classList.remove("hidden");
  ensureWindowInBounds(appName);
  topZ += 1;
  m.win.style.zIndex = String(topZ);
  state.activeApp = appName;
  state.minimized = false;
  syncTaskbarAndFocus();
  setStartMenuOpen(false);
  if (appName === "typing") focusTyping();
}

function minimizeApp(appName) {
  const m = appMeta[appName];
  clearAeroPeek();
  if (m.maximized) setAppMaximized(appName, false, true);
  m.visible = false;
  m.win.classList.add("hidden");
  if (appName === "bubbles") pauseBubbleGame();
  focusTopVisibleApp();
}

function closeApp(appName) {
  const m = appMeta[appName];
  clearAeroPeek();
  if (m.maximized) setAppMaximized(appName, false, true);
  m.open = false;
  m.visible = false;
  m.win.classList.add("hidden");
  if (appName === "bubbles") pauseBubbleGame();
  focusTopVisibleApp();
}

// Bring clicked window to front & enable titlebar dragging + 8-direction resize
Object.entries(appMeta).forEach(([name, m]) => {
  attachWindowDragAndResize(m.win, {
    getBounds: () => ({
      width: elStage.clientWidth || window.innerWidth,
      height: elStage.clientHeight || window.innerHeight
    }),
    isBlocked: () => Boolean(m.maximized),
    onFocus: () => {
      if (state.activeApp !== name) {
        topZ += 1;
        m.win.style.zIndex = String(topZ);
        state.activeApp = name;
        state.minimized = false;
        syncTaskbarAndFocus();
      }
    },
    onResize: name === "bubbles" ? () => {
      resizeBubbleCanvas();
      drawBubbleFrame();
    } : undefined,
    minW: name === "typing" || name === "bubbles" ? 480 : 340,
    minH: name === "typing" ? 400 : name === "bubbles" ? 300 : 260
  });
});

// Make modal dialogs movable & resizable across the viewport too
Object.entries(dialogMaxMeta).forEach(([id, meta]) => {
  attachWindowDragAndResize(meta.win, {
    getBounds: () => ({ width: window.innerWidth, height: window.innerHeight }),
    isBlocked: () => Boolean(meta.maximized),
    minW: id === "result-modal" ? 320 : 360,
    minH: id === "result-modal" ? 250 : 270,
    fixPositionOnInteract: true
  });
});

document.getElementById("btn-minimize").addEventListener("click", () => minimizeApp("typing"));
document.getElementById("btn-close").addEventListener("click", () => closeApp("typing"));

function handleTaskbarButtonClick(appName, openFn) {
  hideTaskbarHoverPopups();
  clearAeroPeek();
  const m = appMeta[appName];
  if (!m) return;
  if (state.activeApp === appName && m.visible) {
    minimizeApp(appName);
  } else if (m.open) {
    switchApp(appName);
  } else if (openFn) {
    openFn();
  } else {
    switchApp(appName);
  }
}

elTaskbarPill.addEventListener("click", () => handleTaskbarButtonClick("typing"));
elTaskbarShop.addEventListener("click", () => handleTaskbarButtonClick("shop", () => openShopApp("themes")));
elTaskbarLibrary.addEventListener("click", () => handleTaskbarButtonClick("library", openLibraryModal));
elTaskbarSettings.addEventListener("click", () => handleTaskbarButtonClick("settings", openSettingsApp));
elTaskbarWelcome.addEventListener("click", () => handleTaskbarButtonClick("welcome"));
elTaskbarBubbles.addEventListener("click", () => handleTaskbarButtonClick("bubbles", openBubblesApp));
elTaskbarAccount.addEventListener("click", () => handleTaskbarButtonClick("account", openAccountApp));

// Welcome Window Actions
document.getElementById("desk-icon-welcome").addEventListener("click", () => switchApp("welcome"));
document.getElementById("start-welcome-btn").addEventListener("click", () => switchApp("welcome"));
document.getElementById("btn-min-welcome").addEventListener("click", () => minimizeApp("welcome"));
document.getElementById("btn-close-welcome").addEventListener("click", () => closeApp("welcome"));
document.getElementById("btn-welcome-start-typing").addEventListener("click", () => switchApp("typing"));
document.getElementById("btn-welcome-bubbles").addEventListener("click", openBubblesApp);
document.getElementById("btn-welcome-library").addEventListener("click", openLibraryModal);
document.getElementById("btn-welcome-shop").addEventListener("click", () => openShopApp("themes"));
document.getElementById("btn-welcome-account").addEventListener("click", openAccountApp);
document.getElementById("desk-icon-account").addEventListener("click", openAccountApp);
document.getElementById("start-account-btn").addEventListener("click", openAccountApp);
document.getElementById("tray-account-btn").addEventListener("click", openAccountApp);
document.getElementById("btn-min-account").addEventListener("click", () => minimizeApp("account"));
document.getElementById("btn-close-account").addEventListener("click", () => closeApp("account"));

// Desktop Home Screen Icons
document.getElementById("desk-icon-typing").addEventListener("click", () => switchApp("typing"));
document.getElementById("desk-icon-shop").addEventListener("click", () => openShopApp("themes"));
document.getElementById("desk-icon-library").addEventListener("click", openLibraryModal);
document.getElementById("desk-icon-settings").addEventListener("click", openSettingsApp);
document.getElementById("desk-icon-bubbles").addEventListener("click", openBubblesApp);
document.getElementById("start-bubbles-btn").addEventListener("click", openBubblesApp);
document.getElementById("btn-min-bubbles").addEventListener("click", () => minimizeApp("bubbles"));
const MAX_ICON_SVG = '<svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
const RESTORE_ICON_SVG = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M3 1.5h5.5v5.5M1.5 3.5h5.5v5.5h-5.5z" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>';

function getFullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

function enterBrowserFullscreen() {
  if (getFullscreenElement()) return;
  const root = document.documentElement;
  const req = root.requestFullscreen || root.webkitRequestFullscreen;
  if (req) {
    try {
      const p = req.call(root);
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }
}

function exitBrowserFullscreen() {
  if (!getFullscreenElement()) return;
  const exit = document.exitFullscreen || document.webkitExitFullscreen;
  if (exit) {
    try {
      const p = exit.call(document);
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (_) {}
  }
}

function hasAnyMaximizedWindow() {
  return (
    Object.values(appMeta).some((m) => m.maximized && m.visible) ||
    Object.values(dialogMaxMeta).some((d) => d.maximized && !d.modal.classList.contains("hidden"))
  );
}

function syncFullscreenTaskbar() {
  const isFs = Boolean(hasAnyMaximizedWindow() || getFullscreenElement());
  document.body.classList.toggle("has-fullscreen-window", isFs);
  if (isFs) {
    setStartMenuOpen(false);
    hideTaskbarHoverPopups();
    clearAeroPeek();
    closeTaskbarContextMenu();
    setClockFlyoutOpen(false);
  }
}

function applyWindowMaximize(meta, max, syncBrowserFullscreen = true, isDialog = false) {
  if (!meta || !meta.win) return;
  const shouldMax = Boolean(max);
  const winEl = meta.win;

  if (shouldMax && !meta.maximized) {
    meta.savedPos = {
      position: winEl.style.position,
      left: winEl.style.left,
      top: winEl.style.top,
      width: winEl.style.width,
      height: winEl.style.height,
      maxWidth: winEl.style.maxWidth,
      margin: winEl.style.margin,
      resized: winEl.classList.contains("win-resized")
    };
  }

  meta.maximized = shouldMax;

  if (shouldMax) {
    winEl.style.left = "0px";
    winEl.style.top = "0px";
    winEl.style.width = "";
    winEl.style.height = "";
    if (isDialog) {
      winEl.style.position = "fixed";
      winEl.style.margin = "0";
    }
    if (syncBrowserFullscreen) enterBrowserFullscreen();
  } else {
    const saved = meta.savedPos || {};
    winEl.style.position = saved.position ?? "";
    winEl.style.left = saved.left ?? meta.defaultPos.left;
    winEl.style.top = saved.top ?? meta.defaultPos.top;
    winEl.style.width = saved.width ?? "";
    winEl.style.height = saved.height ?? "";
    winEl.style.maxWidth = saved.maxWidth ?? "";
    winEl.style.margin = saved.margin ?? "";
    winEl.classList.toggle("win-resized", Boolean(saved.resized));
    if (syncBrowserFullscreen && !hasAnyMaximizedWindow()) exitBrowserFullscreen();
  }

  winEl.classList.toggle("win-maximized", shouldMax);
  if (meta.defaultMaxClass) {
    winEl.classList.toggle(meta.defaultMaxClass, !shouldMax && !(meta.savedPos && meta.savedPos.width && !shouldMax));
  }
  winEl.classList.toggle("max-w-none", shouldMax);
  const btn = meta.maxBtnId ? document.getElementById(meta.maxBtnId) : null;
  if (btn) btn.innerHTML = shouldMax ? RESTORE_ICON_SVG : MAX_ICON_SVG;
  syncFullscreenTaskbar();
}

function setAppMaximized(appName, max, syncBrowserFullscreen = true) {
  const m = appMeta[appName];
  if (!m) return;
  applyWindowMaximize(m, max, syncBrowserFullscreen, false);
  if (appName === "bubbles") {
    setTimeout(() => {
      resizeBubbleCanvas();
      drawBubbleFrame();
    }, 50);
  }
}

function setDialogMaximized(modalId, max, syncBrowserFullscreen = true) {
  const meta = dialogMaxMeta[modalId];
  if (!meta) return;
  applyWindowMaximize(meta, max, syncBrowserFullscreen, true);
}

function onFullscreenChange() {
  if (!getFullscreenElement()) {
    Object.keys(appMeta).forEach((name) => {
      if (appMeta[name].maximized) setAppMaximized(name, false, false);
    });
    Object.keys(dialogMaxMeta).forEach((id) => {
      if (dialogMaxMeta[id].maximized) setDialogMaximized(id, false, false);
    });
  } else if (appMeta.bubbles.visible) {
    setTimeout(() => {
      resizeBubbleCanvas();
      drawBubbleFrame();
    }, 60);
  }
  syncFullscreenTaskbar();
}
document.addEventListener("fullscreenchange", onFullscreenChange);
document.addEventListener("webkitfullscreenchange", onFullscreenChange);

Object.entries(appMeta).forEach(([name, m]) => {
  const btn = m.maxBtnId ? document.getElementById(m.maxBtnId) : null;
  if (btn) {
    btn.addEventListener("click", () => setAppMaximized(name, !m.maximized, true));
  }
});
Object.entries(dialogMaxMeta).forEach(([id, meta]) => {
  const btn = meta.maxBtnId ? document.getElementById(meta.maxBtnId) : null;
  if (btn) {
    btn.addEventListener("click", () => setDialogMaximized(id, !meta.maximized, true));
  }
});

document.getElementById("btn-close-bubbles").addEventListener("click", () => {
  pauseBubbleGame();
  closeApp("bubbles");
});

// Start Menu
const elStartMenu = document.getElementById("start-menu");
const elStartOrb = document.getElementById("btn-start-orb");

function setStartMenuOpen(open) {
  const isOpen = Boolean(open);
  elStartMenu.classList.toggle("hidden", !isOpen);
  if (elStartOrb) {
    elStartOrb.classList.toggle("orb-open", isOpen);
    elStartOrb.setAttribute("aria-expanded", String(isOpen));
  }
}

elStartOrb.addEventListener("click", (e) => {
  e.stopPropagation();
  const willOpen = elStartMenu.classList.contains("hidden");
  closeTaskbarContextMenu();
  setClockFlyoutOpen(false);
  hideTaskbarHoverPopups();
  setStartMenuOpen(willOpen);
});
document.addEventListener("click", (e) => {
  if (!elStartMenu.contains(e.target) && !e.target.closest("#btn-start-orb")) {
    setStartMenuOpen(false);
  }
});
document.querySelectorAll("[data-start-mode]").forEach((btn) => {
  btn.addEventListener("click", () => {
    switchApp("typing");
    state.mode = btn.dataset.startMode;
    setStartMenuOpen(false);
    startSession();
  });
});
document.getElementById("start-custom-btn").addEventListener("click", () => {
  setStartMenuOpen(false);
  openCustomModal();
});
document.getElementById("start-settings-btn").addEventListener("click", openSettingsApp);

// --- Windows 7 Superbar: Hot-Tracking, Thumbnail Previews, Aero Peek & Jump List ---
const elTaskbarPreview = document.getElementById("taskbar-preview");
const elTaskbarTooltip = document.getElementById("taskbar-tooltip");
const elPreviewIcon = document.getElementById("preview-app-icon");
const elPreviewTitle = document.getElementById("preview-app-title");
const elPreviewThumbContent = document.getElementById("preview-thumb-content");
const elPreviewCloseBtn = document.getElementById("preview-close-btn");
const elPreviewThumbBtn = document.getElementById("preview-thumb-btn");
const elCtxMenu = document.getElementById("taskbar-context-menu");
const elCtxIcon = document.getElementById("ctx-app-icon");
const elCtxTitle = document.getElementById("ctx-app-title");
const elCtxToggleBtn = document.getElementById("ctx-toggle-btn");
const elCtxPinBtn = document.getElementById("ctx-pin-btn");
const elCtxCloseBtn = document.getElementById("ctx-close-btn");
const elClockBtn = document.getElementById("tray-clock-btn");
const elClockFlyout = document.getElementById("tray-clock-flyout");

let hoveredTaskbarApp = null;
let previewOpenApp = null;
let previewShowTimer = null;
let previewHideTimer = null;
let desktopPeekTimer = null;
let peekTempShownApp = null;
let ctxMenuApp = null;

function clearAeroPeek() {
  if (desktopPeekTimer) {
    clearTimeout(desktopPeekTimer);
    desktopPeekTimer = null;
  }
  document.body.classList.remove("aero-peek-desktop", "aero-peek-window");
  Object.entries(appMeta).forEach(([name, m]) => {
    m.win.classList.remove("aero-peek-target");
    if (peekTempShownApp === name && !m.visible) {
      m.win.classList.add("hidden");
    }
  });
  peekTempShownApp = null;
}

function startWindowAeroPeek(appName) {
  const m = appMeta[appName];
  if (!m || !m.open) return;
  clearAeroPeek();
  if (!m.visible) {
    m.win.classList.remove("hidden");
    ensureWindowInBounds(appName);
    peekTempShownApp = appName;
  }
  m.win.classList.add("aero-peek-target");
  document.body.classList.add("aero-peek-window");
}

function buildThumbnailSummaryHtml(appName) {
  if (appName === "typing") {
    const snippet = (state.targetText || "").slice(state.typed.length, state.typed.length + 52) || "Session ready";
    const pct = state.targetText.length ? Math.round((state.typed.length / state.targetText.length) * 100) : 0;
    return `
      <div class="font-semibold text-sky-700 mb-1 truncate">${escapeHtml(elSessionLabel.textContent || "Typing Studio")}</div>
      <div class="flex items-center gap-2 text-[10px] font-bold mb-1">
        <span>${escapeHtml(elStatWpm.textContent)} WPM</span>
        <span>•</span>
        <span>${escapeHtml(elStatAcc.textContent)} Acc</span>
        <span>•</span>
        <span>${pct}%</span>
      </div>
      <div class="font-mono text-[9.5px] opacity-75 truncate bg-black/5 px-1.5 py-1 rounded">${escapeHtml(snippet)}</div>
    `;
  }
  if (appName === "bubbles") {
    return `
      <div class="font-semibold text-sky-700 mb-1">${bubbleGame.running ? (bubbleGame.paused ? "Paused" : "Playing Now") : "Ready to Play"}</div>
      <div class="flex items-center gap-2 text-[10px] font-bold">
        <span>Score: ${bubbleGame.score}</span>
        <span>•</span>
        <span>Combo x${bubbleGame.combo}</span>
        <span>•</span>
        <span>${"♥".repeat(Math.max(0, bubbleGame.lives))}</span>
      </div>
    `;
  }
  if (appName === "shop") {
    return `
      <div class="font-semibold text-amber-700 mb-1">Balance: ★ ${state.profile.points} pts</div>
      <div class="text-[10px] opacity-80">Theme: ${escapeHtml(state.profile.activeTheme || "sky")} • Milestones: ${state.profile.unlockedMilestones.length}/${MILESTONES.length}</div>
    `;
  }
  if (appName === "library") {
    const total = LIBRARY_SOURCES.length + state.libraryExtra.length;
    return `
      <div class="font-semibold text-emerald-700 mb-1">${total} Practice Sources</div>
      <div class="text-[10px] opacity-80">Category: ${escapeHtml(state.libraryCategory)}</div>
    `;
  }
  if (appName === "settings") {
    return `
      <div class="font-semibold mb-1">${state.profile.darkMode ? "Dark Glass" : "Aero Light"} • Sound ${state.soundEnabled ? "On" : "Off"}</div>
      <div class="text-[10px] opacity-80">Logged sessions: ${state.history.length}</div>
    `;
  }
  if (appName === "account") {
    const name = document.getElementById("account-display-name").textContent;
    return `
      <div class="font-semibold mb-1 truncate">${escapeHtml(name)}</div>
      <div class="text-[10px] opacity-80 truncate">${escapeHtml(document.getElementById("account-display-email").textContent)}</div>
    `;
  }
  return `
    <div class="font-semibold text-sky-700 mb-1">Frutiger Aero Typing Studio</div>
    <div class="text-[10px] opacity-80">Lessons, Library, Aero Shop &amp; Bubble Burst</div>
  `;
}

function positionPopupAboveAnchor(popupEl, anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const popW = popupEl.offsetWidth || 220;
  const left = Math.max(8, Math.min(window.innerWidth - popW - 8, rect.left + rect.width / 2 - popW / 2));
  popupEl.style.left = `${Math.round(left)}px`;
}

function hideTaskbarHoverPopups() {
  if (previewShowTimer) {
    clearTimeout(previewShowTimer);
    previewShowTimer = null;
  }
  if (previewHideTimer) {
    clearTimeout(previewHideTimer);
    previewHideTimer = null;
  }
  previewOpenApp = null;
  elTaskbarPreview.classList.add("hidden");
  elTaskbarTooltip.classList.add("hidden");
  clearAeroPeek();
}

function scheduleHideHoverPopups() {
  if (previewHideTimer) clearTimeout(previewHideTimer);
  previewHideTimer = setTimeout(() => {
    hoveredTaskbarApp = null;
    hideTaskbarHoverPopups();
  }, 150);
}

function showHoverPopupForApp(appName) {
  const m = appMeta[appName];
  if (!m || document.body.classList.contains("has-fullscreen-window")) return;
  if (!elCtxMenu.classList.contains("hidden")) return;

  if (!m.open) {
    elTaskbarPreview.classList.add("hidden");
    previewOpenApp = null;
    elTaskbarTooltip.textContent = m.title;
    elTaskbarTooltip.classList.remove("hidden");
    positionPopupAboveAnchor(elTaskbarTooltip, m.pill);
    return;
  }

  elTaskbarTooltip.classList.add("hidden");
  previewOpenApp = appName;
  elPreviewIcon.src = m.icon;
  elPreviewTitle.textContent = m.title + (m.visible ? "" : " (Minimized)");
  elPreviewThumbContent.innerHTML = buildThumbnailSummaryHtml(appName);
  elTaskbarPreview.classList.remove("hidden");
  positionPopupAboveAnchor(elTaskbarPreview, m.pill);
}

Object.entries(appMeta).forEach(([name, m]) => {
  const btn = m.pill;
  btn.addEventListener("pointermove", (e) => {
    const r = btn.getBoundingClientRect();
    const pct = r.width ? Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)) : 50;
    btn.style.setProperty("--mx", `${pct.toFixed(1)}%`);
  });

  btn.addEventListener("mouseenter", () => {
    if (previewHideTimer) {
      clearTimeout(previewHideTimer);
      previewHideTimer = null;
    }
    hoveredTaskbarApp = name;
    const instant = Boolean(previewOpenApp || !elTaskbarTooltip.classList.contains("hidden"));
    if (previewShowTimer) clearTimeout(previewShowTimer);
    previewShowTimer = setTimeout(() => {
      if (hoveredTaskbarApp === name) showHoverPopupForApp(name);
    }, instant ? 20 : 220);
  });

  btn.addEventListener("mouseleave", () => {
    if (previewShowTimer) {
      clearTimeout(previewShowTimer);
      previewShowTimer = null;
    }
    scheduleHideHoverPopups();
  });

  btn.addEventListener("focus", () => {
    hoveredTaskbarApp = name;
    showHoverPopupForApp(name);
  });

  btn.addEventListener("blur", (e) => {
    if (!elTaskbarPreview.contains(e.relatedTarget)) {
      scheduleHideHoverPopups();
    }
  });

  btn.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openTaskbarContextMenu(name);
  });
});

elTaskbarPreview.addEventListener("mouseenter", () => {
  if (previewHideTimer) {
    clearTimeout(previewHideTimer);
    previewHideTimer = null;
  }
  if (previewOpenApp) startWindowAeroPeek(previewOpenApp);
});

elTaskbarPreview.addEventListener("mouseleave", () => {
  clearAeroPeek();
  scheduleHideHoverPopups();
});

elPreviewThumbBtn.addEventListener("click", () => {
  const target = previewOpenApp;
  hideTaskbarHoverPopups();
  if (target) switchApp(target);
});

elPreviewCloseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const target = previewOpenApp;
  hideTaskbarHoverPopups();
  if (target) closeApp(target);
});

function closeTaskbarContextMenu() {
  ctxMenuApp = null;
  elCtxMenu.classList.add("hidden");
}

function openTaskbarContextMenu(appName) {
  const m = appMeta[appName];
  if (!m) return;
  hideTaskbarHoverPopups();
  setStartMenuOpen(false);
  setClockFlyoutOpen(false);
  ctxMenuApp = appName;
  elCtxIcon.src = m.icon;
  elCtxTitle.textContent = m.title;
  elCtxToggleBtn.textContent = !m.open ? `Open ${m.title}` : m.visible ? "Minimize" : "Restore";
  elCtxPinBtn.textContent = m.pinned ? "Unpin from taskbar" : "Pin to taskbar";
  elCtxCloseBtn.classList.toggle("hidden", !m.open);
  elCtxMenu.classList.remove("hidden");
  positionPopupAboveAnchor(elCtxMenu, m.pill);
}

elCtxToggleBtn.addEventListener("click", () => {
  const target = ctxMenuApp;
  closeTaskbarContextMenu();
  if (!target) return;
  const m = appMeta[target];
  if (m.open && m.visible) minimizeApp(target);
  else if (m.open) switchApp(target);
  else handleTaskbarButtonClick(target, target === "shop" ? () => openShopApp("themes") : target === "library" ? openLibraryModal : target === "settings" ? openSettingsApp : target === "bubbles" ? openBubblesApp : target === "account" ? openAccountApp : undefined);
});

elCtxPinBtn.addEventListener("click", () => {
  const target = ctxMenuApp;
  closeTaskbarContextMenu();
  if (!target) return;
  appMeta[target].pinned = !appMeta[target].pinned;
  persistPinnedApps();
  syncTaskbarAndFocus();
});

elCtxCloseBtn.addEventListener("click", () => {
  const target = ctxMenuApp;
  closeTaskbarContextMenu();
  if (target) closeApp(target);
});

document.addEventListener("click", (e) => {
  if (!elCtxMenu.contains(e.target)) closeTaskbarContextMenu();
  if (!elClockFlyout.contains(e.target) && !e.target.closest("#tray-clock-btn")) setClockFlyoutOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setStartMenuOpen(false);
    closeTaskbarContextMenu();
    setClockFlyoutOpen(false);
    hideTaskbarHoverPopups();
  }
});

// Show Desktop + Hover Aero Peek
const elShowDesktopBtn = document.getElementById("btn-show-desktop");
let desktopShownSnapshot = null;

elShowDesktopBtn.addEventListener("mouseenter", () => {
  const anyVisible = Object.values(appMeta).some((m) => m.open && m.visible);
  if (!anyVisible) return;
  desktopPeekTimer = setTimeout(() => {
    document.body.classList.add("aero-peek-desktop");
  }, 300);
});

elShowDesktopBtn.addEventListener("mouseleave", () => {
  clearAeroPeek();
});

elShowDesktopBtn.addEventListener("click", () => {
  clearAeroPeek();
  const anyVisible = Object.values(appMeta).some((m) => m.open && m.visible);
  if (anyVisible) {
    desktopShownSnapshot = Object.entries(appMeta)
      .filter(([, m]) => m.open && m.visible)
      .map(([name]) => name);
    desktopShownSnapshot.forEach((name) => {
      appMeta[name].visible = false;
      appMeta[name].win.classList.add("hidden");
      if (name === "bubbles") pauseBubbleGame();
    });
    focusTopVisibleApp();
  } else if (Array.isArray(desktopShownSnapshot) && desktopShownSnapshot.length > 0) {
    desktopShownSnapshot.forEach((name) => {
      if (appMeta[name] && appMeta[name].open) {
        appMeta[name].visible = true;
        appMeta[name].win.classList.remove("hidden");
      }
    });
    focusTopVisibleApp();
    desktopShownSnapshot = null;
  }
});

// System Tray Clock & Calendar Flyout
function renderClockCalendar(now) {
  const grid = document.getElementById("flyout-cal-grid");
  const monthYearEl = document.getElementById("flyout-month-year");
  const fullDateEl = document.getElementById("flyout-full-date");
  if (!grid || !monthYearEl || !fullDateEl) return;

  const year = now.getFullYear();
  const month = now.getMonth();
  const today = now.getDate();
  monthYearEl.textContent = now.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  fullDateEl.textContent = now.toLocaleDateString();

  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrev = new Date(year, month, 0).getDate();

  let cells = "";
  for (let i = firstWeekday - 1; i >= 0; i--) {
    cells += `<div class="win7-cal-day is-muted">${daysInPrev - i}</div>`;
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells += `<div class="win7-cal-day${d === today ? " is-today" : ""}">${d}</div>`;
  }
  const totalCells = firstWeekday + daysInMonth;
  const rem = (7 - (totalCells % 7)) % 7;
  for (let d = 1; d <= rem; d++) {
    cells += `<div class="win7-cal-day is-muted">${d}</div>`;
  }
  grid.innerHTML = cells;
}

function setClockFlyoutOpen(open) {
  const isOpen = Boolean(open);
  elClockFlyout.classList.toggle("hidden", !isOpen);
  if (elClockBtn) elClockBtn.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) {
    renderClockCalendar(new Date());
    updateClock();
  }
}

elClockBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  const willOpen = elClockFlyout.classList.contains("hidden");
  setStartMenuOpen(false);
  closeTaskbarContextMenu();
  hideTaskbarHoverPopups();
  setClockFlyoutOpen(willOpen);
});

function updateClock() {
  const now = new Date();
  document.getElementById("tray-time").textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  document.getElementById("tray-date").textContent = now.toLocaleDateString();
  elClockBtn.title = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  if (!elClockFlyout.classList.contains("hidden")) {
    document.getElementById("flyout-live-time").textContent = now.toLocaleTimeString();
    document.getElementById("flyout-live-day").textContent = now.toLocaleDateString(undefined, { weekday: "long" });
  }
}
updateClock();
setInterval(updateClock, 1000);

// --- Aero Bubble Burst Mini-Game Engine ---
const bubbleCanvas = document.getElementById("bubble-canvas");
const bubbleCtx = bubbleCanvas.getContext("2d");
const bubbleStageWrap = document.getElementById("bubble-stage-wrap");
const bubbleOverlay = document.getElementById("bubble-overlay");

const bubbleGame = {
  running: false,
  paused: false,
  gameOver: false,
  rafId: null,
  lastTs: 0,
  spawnTimer: 0,
  score: 0,
  best: 0,
  combo: 1,
  lives: 3,
  popped: 0,
  buffer: "",
  bubbles: [],
  particles: []
};

try {
  const savedBest = localStorage.getItem("aerotype7_bubble_best");
  if (savedBest) bubbleGame.best = parseInt(savedBest, 10) || 0;
} catch (_) {}

function resizeBubbleCanvas() {
  const w = bubbleStageWrap.clientWidth || 640;
  const h = bubbleStageWrap.clientHeight || 360;
  bubbleCanvas.width = w;
  bubbleCanvas.height = h;
}

function openBubblesApp() {
  switchApp("bubbles");
  setTimeout(() => {
    resizeBubbleCanvas();
    drawBubbleFrame();
  }, 20);
}

function playPopSound() {
  if (!state.soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(380, now);
  osc.frequency.exponentialRampToValueAtTime(920, now + 0.08);
  gain.gain.setValueAtTime(0.09, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.11);
}

function updateBubbleHud() {
  document.getElementById("bubble-score").textContent = String(bubbleGame.score);
  document.getElementById("bubble-combo").textContent = `x${bubbleGame.combo}`;
  document.getElementById("bubble-lives").textContent = "♥".repeat(Math.max(0, bubbleGame.lives)) || "0";
  document.getElementById("bubble-best").textContent = String(bubbleGame.best);
  document.getElementById("bubble-typed-display").textContent = bubbleGame.buffer || "Type a floating word...";
}

function spawnBubble() {
  const w = bubbleCanvas.width || 640;
  const h = bubbleCanvas.height || 360;
  const diff = document.getElementById("bubble-difficulty").value;
  const pool = WORD_BANK.filter((word) => /^[a-z]{3,9}$/.test(word));
  const word = pool[Math.floor(Math.random() * pool.length)] || "aero";
  const radius = Math.max(34, word.length * 6.5 + 16);
  const speedBase = diff === "chill" ? 28 : diff === "turbo" ? 64 : 44;
  const speed = speedBase + Math.min(28, bubbleGame.popped * 0.7) + Math.random() * 14;
  const hues = [195, 210, 172, 275, 325];
  const hue = hues[Math.floor(Math.random() * hues.length)];
  bubbleGame.bubbles.push({
    word,
    x: radius + Math.random() * Math.max(20, w - radius * 2),
    y: h + radius,
    r: radius,
    vy: speed,
    wobble: Math.random() * Math.PI * 2,
    hue
  });
}

function burstBubble(b) {
  playPopSound();
  for (let i = 0; i < 14; i++) {
    const ang = (Math.PI * 2 * i) / 14;
    const spd = 40 + Math.random() * 90;
    bubbleGame.particles.push({
      x: b.x,
      y: b.y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd,
      life: 0.45,
      hue: b.hue
    });
  }
  bubbleGame.popped += 1;
  bubbleGame.score += b.word.length * 10 * bubbleGame.combo;
  bubbleGame.combo = Math.min(8, bubbleGame.combo + 1);
  if (bubbleGame.score > bubbleGame.best) {
    bubbleGame.best = bubbleGame.score;
    try {
      localStorage.setItem("aerotype7_bubble_best", String(bubbleGame.best));
    } catch (_) {}
  }
  bubbleGame.buffer = "";
  updateBubbleHud();
}

function handleBubbleChar(ch) {
  if (!bubbleGame.running || bubbleGame.paused || bubbleGame.gameOver) return;
  const candidate = bubbleGame.buffer + ch;
  const match = bubbleGame.bubbles.find((b) => b.word.startsWith(candidate));
  if (match) {
    bubbleGame.buffer = candidate;
    playKeySound(false);
    if (match.word === candidate) {
      const idx = bubbleGame.bubbles.indexOf(match);
      if (idx !== -1) bubbleGame.bubbles.splice(idx, 1);
      burstBubble(match);
    } else {
      updateBubbleHud();
    }
  } else {
    bubbleGame.combo = 1;
    playKeySound(true);
    updateBubbleHud();
  }
}

function handleBubbleBackspace() {
  if (!bubbleGame.running || bubbleGame.paused || bubbleGame.gameOver) return;
  bubbleGame.buffer = bubbleGame.buffer.slice(0, -1);
  updateBubbleHud();
}

function endBubbleGame() {
  bubbleGame.running = false;
  bubbleGame.gameOver = true;
  if (bubbleGame.rafId) {
    cancelAnimationFrame(bubbleGame.rafId);
    bubbleGame.rafId = null;
  }
  const earnedPts = Math.round(bubbleGame.score / 25);
  if (earnedPts > 0) {
    state.profile.points += earnedPts;
    saveProfile();
  }
  document.getElementById("bubble-overlay-title").textContent = "Game Over!";
  document.getElementById("bubble-overlay-desc").textContent =
    `Score: ${bubbleGame.score} • Popped: ${bubbleGame.popped} bubbles • Earned +${earnedPts} Aero Points!`;
  document.getElementById("btn-bubble-overlay-play").textContent = "Play Again";
  bubbleOverlay.classList.remove("hidden");
}

function pauseBubbleGame() {
  if (!bubbleGame.running || bubbleGame.gameOver || bubbleGame.paused) return;
  bubbleGame.paused = true;
  if (bubbleGame.rafId) {
    cancelAnimationFrame(bubbleGame.rafId);
    bubbleGame.rafId = null;
  }
  document.getElementById("btn-bubble-pause").textContent = "Resume";
}

function resumeBubbleGame() {
  if (!bubbleGame.running || bubbleGame.gameOver || !bubbleGame.paused) return;
  bubbleGame.paused = false;
  bubbleGame.lastTs = performance.now();
  document.getElementById("btn-bubble-pause").textContent = "Pause";
  bubbleGame.rafId = requestAnimationFrame(bubbleLoop);
}

function startBubbleGame() {
  if (bubbleGame.rafId) {
    cancelAnimationFrame(bubbleGame.rafId);
    bubbleGame.rafId = null;
  }
  resizeBubbleCanvas();
  bubbleGame.running = true;
  bubbleGame.paused = false;
  bubbleGame.gameOver = false;
  bubbleGame.score = 0;
  bubbleGame.combo = 1;
  bubbleGame.lives = 3;
  bubbleGame.popped = 0;
  bubbleGame.buffer = "";
  bubbleGame.bubbles = [];
  bubbleGame.particles = [];
  bubbleGame.spawnTimer = 0.2;
  bubbleGame.lastTs = performance.now();
  document.getElementById("btn-bubble-pause").textContent = "Pause";
  bubbleOverlay.classList.add("hidden");
  updateBubbleHud();
  spawnBubble();
  bubbleGame.rafId = requestAnimationFrame(bubbleLoop);
}

function drawBubbleFrame() {
  const w = bubbleCanvas.width;
  const h = bubbleCanvas.height;
  bubbleCtx.clearRect(0, 0, w, h);

  bubbleGame.bubbles.forEach((b) => {
    const isMatched = bubbleGame.buffer && b.word.startsWith(bubbleGame.buffer);
    const grad = bubbleCtx.createRadialGradient(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.1, b.x, b.y, b.r);
    grad.addColorStop(0, "rgba(255,255,255,0.72)");
    grad.addColorStop(0.55, `hsla(${b.hue}, 85%, 65%, 0.32)`);
    grad.addColorStop(1, `hsla(${b.hue}, 90%, 55%, 0.55)`);

    bubbleCtx.beginPath();
    bubbleCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    bubbleCtx.fillStyle = grad;
    bubbleCtx.fill();
    bubbleCtx.lineWidth = isMatched ? 2.5 : 1.4;
    bubbleCtx.strokeStyle = isMatched ? "#fde047" : "rgba(255,255,255,0.75)";
    bubbleCtx.stroke();

    bubbleCtx.font = "bold 14px Consolas, monospace";
    bubbleCtx.textAlign = "center";
    bubbleCtx.textBaseline = "middle";
    if (isMatched) {
      const typedPart = bubbleGame.buffer;
      const restPart = b.word.slice(typedPart.length);
      const fullW = bubbleCtx.measureText(b.word).width;
      const typedW = bubbleCtx.measureText(typedPart).width;
      const startX = b.x - fullW / 2;
      bubbleCtx.textAlign = "left";
      bubbleCtx.fillStyle = "#86efac";
      bubbleCtx.fillText(typedPart, startX, b.y);
      bubbleCtx.fillStyle = "#ffffff";
      bubbleCtx.fillText(restPart, startX + typedW, b.y);
    } else {
      bubbleCtx.fillStyle = "#ffffff";
      bubbleCtx.fillText(b.word, b.x, b.y);
    }
  });

  bubbleGame.particles.forEach((p) => {
    bubbleCtx.beginPath();
    bubbleCtx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
    bubbleCtx.fillStyle = `hsla(${p.hue}, 95%, 75%, ${Math.max(0, p.life * 2)})`;
    bubbleCtx.fill();
  });
}

function bubbleLoop(ts) {
  if (!bubbleGame.running || bubbleGame.paused) {
    bubbleGame.rafId = null;
    return;
  }
  const dt = Math.min(0.05, (ts - bubbleGame.lastTs) / 1000);
  bubbleGame.lastTs = ts;

  const diff = document.getElementById("bubble-difficulty").value;
  const spawnEvery = diff === "chill" ? 2.1 : diff === "turbo" ? 1.15 : 1.6;
  bubbleGame.spawnTimer -= dt;
  if (bubbleGame.spawnTimer <= 0) {
    spawnBubble();
    bubbleGame.spawnTimer = spawnEvery;
  }

  for (let i = bubbleGame.bubbles.length - 1; i >= 0; i--) {
    const b = bubbleGame.bubbles[i];
    b.y -= b.vy * dt;
    b.wobble += dt * 2.2;
    b.x += Math.sin(b.wobble) * 14 * dt;
    if (b.y + b.r < 0) {
      bubbleGame.bubbles.splice(i, 1);
      bubbleGame.lives -= 1;
      bubbleGame.combo = 1;
      if (bubbleGame.buffer && !bubbleGame.bubbles.some((x) => x.word.startsWith(bubbleGame.buffer))) {
        bubbleGame.buffer = "";
      }
      updateBubbleHud();
      if (bubbleGame.lives <= 0) {
        drawBubbleFrame();
        endBubbleGame();
        return;
      }
    }
  }

  for (let i = bubbleGame.particles.length - 1; i >= 0; i--) {
    const p = bubbleGame.particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) bubbleGame.particles.splice(i, 1);
  }

  drawBubbleFrame();
  bubbleGame.rafId = requestAnimationFrame(bubbleLoop);
}

document.getElementById("btn-bubble-start").addEventListener("click", startBubbleGame);
document.getElementById("btn-bubble-overlay-play").addEventListener("click", startBubbleGame);
document.getElementById("btn-bubble-pause").addEventListener("click", () => {
  if (!bubbleGame.running || bubbleGame.gameOver) return;
  if (bubbleGame.paused) resumeBubbleGame();
  else pauseBubbleGame();
});
document.getElementById("bubble-difficulty").addEventListener("change", (e) => {
  e.target.blur();
});
document.getElementById("bubble-mobile-input").addEventListener("input", (e) => {
  const v = e.target.value;
  if (v) {
    const ch = v.slice(-1).toLowerCase();
    if (/[a-z]/.test(ch)) handleBubbleChar(ch);
  }
  e.target.value = "";
});
// --- Movable Desktop Icons ---
const elDesktopArea = document.getElementById("desktop-area");
let savedIconPositions = {};
try {
  const rawIcons = localStorage.getItem("aerotype7_icon_positions");
  if (rawIcons) savedIconPositions = JSON.parse(rawIcons) || {};
} catch (_) {}

function persistIconPositions() {
  try {
    localStorage.setItem("aerotype7_icon_positions", JSON.stringify(savedIconPositions));
  } catch (_) {}
}

const DESKTOP_ICON_GRID = {
  padX: 12,
  padY: 12,
  colStep: 88,
  rowStep: 96,
  cellW: 76
};

function getDesktopIconGridMetrics() {
  const areaW = (elDesktopArea && elDesktopArea.clientWidth) || window.innerWidth;
  const areaH = (elDesktopArea && elDesktopArea.clientHeight) || (window.innerHeight - 44);
  const { padX, padY, colStep, rowStep, cellW } = DESKTOP_ICON_GRID;
  const maxCols = Math.max(1, Math.floor((areaW - padX - cellW - 4) / colStep) + 1);
  const maxRows = Math.max(1, Math.floor((areaH - padY * 2) / rowStep));
  return { areaW, areaH, padX, padY, colStep, rowStep, maxCols, maxRows };
}

function cellToIconPosition(col, row, metrics) {
  return {
    left: Math.round(metrics.padX + col * metrics.colStep),
    top: Math.round(metrics.padY + row * metrics.rowStep)
  };
}

function clampIconGridCell(col, row, metrics) {
  return {
    col: Math.max(0, Math.min(metrics.maxCols - 1, col)),
    row: Math.max(0, Math.min(metrics.maxRows - 1, row))
  };
}

function snapCoordsToGridCell(left, top, metrics) {
  const rawCol = Math.round((left - metrics.padX) / metrics.colStep);
  const rawRow = Math.round((top - metrics.padY) / metrics.rowStep);
  return clampIconGridCell(rawCol, rawRow, metrics);
}

function findNearestFreeGridCell(targetLeft, targetTop, occupiedCells, metrics) {
  const preferred = snapCoordsToGridCell(targetLeft, targetTop, metrics);
  const prefKey = `${preferred.col},${preferred.row}`;
  if (!occupiedCells.has(prefKey)) {
    return { ...preferred, ...cellToIconPosition(preferred.col, preferred.row, metrics) };
  }

  let bestCell = null;
  let bestDist = Infinity;
  for (let c = 0; c < metrics.maxCols; c++) {
    for (let r = 0; r < metrics.maxRows; r++) {
      const key = `${c},${r}`;
      if (occupiedCells.has(key)) continue;
      const pos = cellToIconPosition(c, r, metrics);
      const dist = (pos.left - targetLeft) ** 2 + (pos.top - targetTop) ** 2;
      if (dist < bestDist) {
        bestDist = dist;
        bestCell = { col: c, row: r, ...pos };
      }
    }
  }

  if (bestCell) return bestCell;
  return { ...preferred, ...cellToIconPosition(preferred.col, preferred.row, metrics) };
}

function layoutDesktopIcons() {
  const icons = Array.from(document.querySelectorAll(".desktop-icon"));
  if (!elDesktopArea || icons.length === 0) return;
  const metrics = getDesktopIconGridMetrics();
  const occupied = new Set();

  // Place user-saved icons first so they retain priority for their snapped cells
  icons.forEach((icon) => {
    const saved = savedIconPositions[icon.id];
    if (!saved || typeof saved.left !== "number" || typeof saved.top !== "number") return;
    const cell = findNearestFreeGridCell(saved.left, saved.top, occupied, metrics);
    occupied.add(`${cell.col},${cell.row}`);
    icon.style.left = `${cell.left}px`;
    icon.style.top = `${cell.top}px`;
  });

  // Place remaining icons in default column-major grid order
  icons.forEach((icon, idx) => {
    const saved = savedIconPositions[icon.id];
    if (saved && typeof saved.left === "number" && typeof saved.top === "number") return;
    const defaultCol = Math.floor(idx / metrics.maxRows);
    const defaultRow = idx % metrics.maxRows;
    const preferredPos = cellToIconPosition(defaultCol, defaultRow, metrics);
    const cell = findNearestFreeGridCell(preferredPos.left, preferredPos.top, occupied, metrics);
    occupied.add(`${cell.col},${cell.row}`);
    icon.style.left = `${cell.left}px`;
    icon.style.top = `${cell.top}px`;
  });
}

function initMovableDesktopIcons() {
  const icons = Array.from(document.querySelectorAll(".desktop-icon"));
  icons.forEach((icon) => {
    let suppressClick = false;
    icon.addEventListener("click", (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopImmediatePropagation();
        suppressClick = false;
      }
    }, true);

    icon.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const origLeft = parseFloat(icon.style.left || "12");
      const origTop = parseFloat(icon.style.top || "12");
      let dragging = false;

      function onMove(ev) {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        if (!dragging && Math.hypot(dx, dy) > 5) {
          dragging = true;
          icon.classList.add("icon-dragging");
        }
        if (!dragging) return;
        const areaW = elDesktopArea.clientWidth || window.innerWidth;
        const areaH = elDesktopArea.clientHeight || (window.innerHeight - 44);
        const iconW = icon.offsetWidth || 80;
        const iconH = icon.offsetHeight || 84;
        const nextLeft = Math.max(4, Math.min(Math.max(4, areaW - iconW - 4), origLeft + dx));
        const nextTop = Math.max(4, Math.min(Math.max(4, areaH - iconH - 4), origTop + dy));
        icon.style.left = `${Math.round(nextLeft)}px`;
        icon.style.top = `${Math.round(nextTop)}px`;
      }

      function onUp() {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        if (dragging) {
          icon.classList.remove("icon-dragging");
          void icon.offsetWidth;
          suppressClick = true;
          setTimeout(() => { suppressClick = false; }, 120);

          const metrics = getDesktopIconGridMetrics();
          const occupied = new Set();
          icons.forEach((other) => {
            if (other === icon) return;
            const oLeft = parseFloat(other.style.left || "12");
            const oTop = parseFloat(other.style.top || "12");
            const cell = snapCoordsToGridCell(oLeft, oTop, metrics);
            occupied.add(`${cell.col},${cell.row}`);
          });

          const dropLeft = parseFloat(icon.style.left || String(origLeft));
          const dropTop = parseFloat(icon.style.top || String(origTop));
          const snapped = findNearestFreeGridCell(dropLeft, dropTop, occupied, metrics);
          icon.style.left = `${snapped.left}px`;
          icon.style.top = `${snapped.top}px`;

          savedIconPositions[icon.id] = {
            left: snapped.left,
            top: snapped.top
          };
          persistIconPositions();
        }
      }

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    });
  });
}

document.getElementById("btn-reset-icons").addEventListener("click", () => {
  savedIconPositions = {};
  try {
    localStorage.removeItem("aerotype7_icon_positions");
  } catch (_) {}
  layoutDesktopIcons();
  showToast("Desktop Reset", "Desktop icons returned to their default positions.");
});

window.addEventListener("resize", () => {
  layoutDesktopIcons();
  if (appMeta.bubbles.visible) {
    resizeBubbleCanvas();
    drawBubbleFrame();
  }
});

// --- Account & Per-User Local Progress Manager ---
let authMode = "signin";
let currentUserEmail = null;

function getAccountsMap() {
  try {
    const parsed = JSON.parse(localStorage.getItem("aerotype7_accounts") || "{}");
    const safeMap = Object.create(null);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      Object.keys(parsed).forEach((k) => {
        if (k !== "__proto__" && k !== "constructor" && k !== "prototype") {
          safeMap[k] = parsed[k];
        }
      });
    }
    return safeMap;
  } catch (_) {
    return Object.create(null);
  }
}

function saveAccountsMap(map) {
  try {
    localStorage.setItem("aerotype7_accounts", JSON.stringify(map));
  } catch (_) {}
}

function createPasswordSalt() {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  }
  return `${Date.now().toString(16)}${Math.random().toString(16).slice(2)}`;
}

async function hashPassword(password, salt) {
  const input = `${salt}:${password}`;
  if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Fallback FNV-1a non-cryptographic digest when subtle crypto is unavailable
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `fnv-${(h >>> 0).toString(16)}`;
}

async function verifyAccountPassword(acc, pass) {
  if (!acc) return false;
  if (acc.passwordHash && acc.passwordSalt) {
    const candidate = await hashPassword(pass, acc.passwordSalt);
    return candidate === acc.passwordHash;
  }
  return typeof acc.password === "string" && acc.password === pass;
}

function defaultProfileSnapshot() {
  return {
    points: 0,
    totalSeconds: 0,
    totalChars: 0,
    sessionsCompleted: 0,
    bestWpm: 0,
    bestAcc: 0,
    unlockedMilestones: [],
    completedLessons: [],
    libraryOver50: [],
    lessonsCompletedCount: 0,
    libraryOver50Count: 0,
    loginDays: [],
    loginDaysCount: 0,
    ownedThemes: ["sky", "mint", "violet", "graphite"],
    activeTheme: "sky",
    darkMode: false
  };
}

function syncAccountStorage() {
  if (!currentUserEmail) return;
  const map = getAccountsMap();
  if (Object.hasOwn(map, currentUserEmail)) {
    map[currentUserEmail].profile = state.profile;
    map[currentUserEmail].history = state.history;
    map[currentUserEmail].uploads = state.libraryExtra.slice(0, 100);
    saveAccountsMap(map);
  }
}

// Wrap saveProfile to also persist into active user account
const _baseSaveProfile = saveProfile;
saveProfile = function () {
  _baseSaveProfile();
  syncAccountStorage();
};

function updateAccountUi() {
  const map = getAccountsMap();
  const user = currentUserEmail && Object.hasOwn(map, currentUserEmail) ? map[currentUserEmail] : null;
  const displayName = user ? user.name : "Guest User";
  const displayEmail = user ? `${user.email} (${user.provider === "google" ? "Google" : "Email"})` : "Local guest session";

  document.getElementById("account-display-name").textContent = displayName;
  document.getElementById("account-display-email").textContent = displayEmail;
  document.getElementById("account-avatar").textContent = displayName.charAt(0).toUpperCase();
  document.getElementById("btn-sign-out").classList.toggle("hidden", !user);
  document.getElementById("tray-user-label").textContent = user ? displayName : "Guest";
  document.getElementById("start-user-badge").textContent = user ? displayName : "Guest";
  document.getElementById("desk-account-label").textContent = user ? displayName : "Sign In";

  const emails = Object.keys(map);
  const wrap = document.getElementById("saved-accounts-wrap");
  const list = document.getElementById("saved-accounts-list");
  if (emails.length > 0) {
    wrap.classList.remove("hidden");
    list.innerHTML = "";
    emails.forEach((em) => {
      const acc = map[em];
      const b = document.createElement("button");
      b.type = "button";
      b.className = `aero-btn text-[11px] ${em === currentUserEmail ? "active" : ""}`;
      b.textContent = `${acc.name} (${acc.profile?.points || 0} pts)`;
      b.addEventListener("click", () => {
        if (em === currentUserEmail) return;
        if (acc.provider === "google") {
          signInAccount(em);
        } else {
          document.getElementById("tab-auth-signin").click();
          document.getElementById("auth-email").value = em;
          const passEl = document.getElementById("auth-password");
          passEl.value = "";
          passEl.focus();
          showAuthFeedback(`Enter password for ${acc.name} to sign in.`);
        }
      });
      list.appendChild(b);
    });
  } else {
    wrap.classList.add("hidden");
  }
}

function signInAccount(email) {
  const map = getAccountsMap();
  const acc = Object.hasOwn(map, email) ? map[email] : null;
  if (!acc) return;
  currentUserEmail = email;
  try {
    localStorage.setItem("aerotype7_current_user", email);
  } catch (_) {}
  state.profile = { ...defaultProfileSnapshot(), ...(acc.profile || {}) };
  state.history = Array.isArray(acc.history) ? acc.history : [];
  state.libraryExtra = Array.isArray(acc.uploads) ? acc.uploads : [];
  elHistoryCount.textContent = String(state.history.length);
  recordDailyLogin();
  applyTheme(state.profile.activeTheme || "sky");
  applyDarkMode(state.profile.darkMode);
  renderHistoryList();
  updateAccountUi();
  playWin7Sound("logon");
  showToast("Signed In", `Welcome back, ${acc.name}! Your progress is loaded.`, true);
}

function showAuthFeedback(msg, isError = false) {
  const el = document.getElementById("auth-feedback");
  el.textContent = msg;
  el.className = `text-[11px] px-2.5 py-1.5 rounded ${isError ? "bg-rose-50 border border-rose-200 text-rose-700" : "bg-emerald-50 border border-emerald-200 text-emerald-800"}`;
  el.classList.remove("hidden");
}

function openAccountApp() {
  updateAccountUi();
  switchApp("account");
}

document.getElementById("tab-auth-signin").addEventListener("click", () => {
  authMode = "signin";
  document.getElementById("tab-auth-signin").classList.add("active");
  document.getElementById("tab-auth-signup").classList.remove("active");
  document.getElementById("auth-name-wrap").classList.add("hidden");
  document.getElementById("btn-auth-submit").textContent = "Sign In with Email";
  document.getElementById("auth-feedback").classList.add("hidden");
});

document.getElementById("tab-auth-signup").addEventListener("click", () => {
  authMode = "signup";
  document.getElementById("tab-auth-signup").classList.add("active");
  document.getElementById("tab-auth-signin").classList.remove("active");
  document.getElementById("auth-name-wrap").classList.remove("hidden");
  document.getElementById("btn-auth-submit").textContent = "Create Account";
  document.getElementById("auth-feedback").classList.add("hidden");
});

document.getElementById("auth-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("auth-email").value.trim().toLowerCase();
  const pass = document.getElementById("auth-password").value;
  const nameInput = document.getElementById("auth-name").value.trim();
  const map = getAccountsMap();

  if (authMode === "signup") {
    if (Object.hasOwn(map, email)) {
      showAuthFeedback("An account with this email already exists. Switch to Sign In.", true);
      return;
    }
    const passwordSalt = createPasswordSalt();
    const passwordHash = await hashPassword(pass, passwordSalt);
    map[email] = {
      email,
      name: nameInput || email.split("@")[0],
      passwordHash,
      passwordSalt,
      provider: "email",
      profile: { ...state.profile },
      history: [...state.history],
      uploads: [...state.libraryExtra].slice(0, 100)
    };
    saveAccountsMap(map);
    signInAccount(email);
    showAuthFeedback("Account created and progress saved!");
  } else {
    const existing = Object.hasOwn(map, email) ? map[email] : null;
    if (!existing || existing.provider === "google" || !(await verifyAccountPassword(existing, pass))) {
      showAuthFeedback("Invalid email or password (or create a new account first).", true);
      return;
    }
    // Upgrade legacy plaintext password entries to salted hash
    if (typeof existing.password === "string" && !existing.passwordHash) {
      existing.passwordSalt = createPasswordSalt();
      existing.passwordHash = await hashPassword(pass, existing.passwordSalt);
      delete existing.password;
      saveAccountsMap(map);
    }
    signInAccount(email);
    showAuthFeedback(`Signed in as ${existing.name}.`);
  }
  document.getElementById("auth-password").value = "";
});

document.getElementById("btn-google-signin").addEventListener("click", () => {
  document.getElementById("google-quick-box").classList.toggle("hidden");
});

document.getElementById("btn-google-confirm").addEventListener("click", () => {
  const email = document.getElementById("google-email-input").value.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showAuthFeedback("Please enter a valid Gmail or Google email address.", true);
    return;
  }
  const map = getAccountsMap();
  if (Object.hasOwn(map, email)) {
    if (map[email].provider !== "google") {
      showAuthFeedback("This email is registered with a password. Please sign in with Email & Password.", true);
      return;
    }
  } else {
    map[email] = {
      email,
      name: email.split("@")[0],
      provider: "google",
      profile: { ...state.profile },
      history: [...state.history],
      uploads: [...state.libraryExtra].slice(0, 100)
    };
    saveAccountsMap(map);
  }
  document.getElementById("google-quick-box").classList.add("hidden");
  signInAccount(email);
  showAuthFeedback(`Connected Google profile (${email}) locally.`);
});

document.getElementById("btn-sign-out").addEventListener("click", () => {
  syncAccountStorage();
  currentUserEmail = null;
  try {
    localStorage.removeItem("aerotype7_current_user");
    localStorage.removeItem("aerotype7_history");
    localStorage.removeItem("aerotype7_uploads");
  } catch (_) {}
  state.profile = defaultProfileSnapshot();
  state.history = [];
  state.libraryExtra = [];
  elHistoryCount.textContent = "0";
  saveProfile();
  applyTheme("sky");
  applyDarkMode(false);
  renderHistoryList();
  updateAccountUi();
  showAuthFeedback("Signed out to Guest session.");
});

try {
  const savedUser = localStorage.getItem("aerotype7_current_user");
  if (savedUser && Object.hasOwn(getAccountsMap(), savedUser)) {
    currentUserEmail = savedUser;
  }
} catch (_) {}

// Init
elHistoryCount.textContent = String(state.history.length);
if (currentUserEmail) {
  signInAccount(currentUserEmail);
} else {
  recordDailyLogin();
  applyTheme(state.profile.activeTheme || "sky");
  applyDarkMode(state.profile.darkMode);
  updateAccountUi();
}
buildKeyboard();
initMovableDesktopIcons();
layoutDesktopIcons();
focusTopVisibleApp();
startSession();

// Windows 7 Startup Loading Animation Controller
const elBootScreen = document.getElementById("win7-boot-screen");
let bootDismissed = false;
function dismissBootScreen(withSound = false) {
  if (!elBootScreen || bootDismissed) return;
  bootDismissed = true;
  if (withSound) playWin7Sound("logon");
  elBootScreen.classList.add("is-fading");
  setTimeout(() => {
    elBootScreen.classList.add("hidden");
  }, 580);
}

if (elBootScreen) {
  elBootScreen.addEventListener("click", () => dismissBootScreen(true));
  const minDelay = new Promise((resolve) => setTimeout(resolve, 4100));
  const pageLoaded = document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));

  Promise.all([minDelay, pageLoaded]).then(() => dismissBootScreen(false));
  // Fallback so a slow external CDN never keeps the boot screen stuck
  setTimeout(() => dismissBootScreen(false), 7500);
}
