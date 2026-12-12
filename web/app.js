/* ============================================================
   Aayu Avurveda — site behaviour
   Vanilla JS, no build step.
   ============================================================ */

"use strict";

/* ---------- Data: herbs ---------- */

const HERBS = [
  {
    name: "Tulsi",
    sci: "Ocimum tenuiflorum",
    emoji: "🌿",
    category: "Immunity",
    desc: "The queen of herbs, revered for immunity and respiratory health.",
    benefits: [
      "Boosts immunity and helps the body fight infections",
      "Supports clear breathing and soothes coughs and colds",
      "Acts as an adaptogen to reduce everyday stress",
      "Rich in antioxidants and supports mental clarity"
    ],
    usage: "Chew 2–3 fresh leaves daily on an empty stomach, or brew 5–6 leaves in hot water for tulsi tea. Add honey once the tea has cooled slightly.",
    safety: "Generally safe for daily use. Avoid concentrated supplements during pregnancy or if you take blood-thinning medication — consult a practitioner.",
    dosha: "Balances Kapha and Vata; may increase Pitta in large amounts."
  },
  {
    name: "Ashwagandha",
    sci: "Withania somnifera",
    emoji: "🌱",
    category: "Stress & Sleep",
    desc: "A powerful adaptogen that helps the body manage stress and fatigue.",
    benefits: [
      "Reduces stress and supports a calmer nervous system",
      "Improves energy, stamina and resilience",
      "Promotes deeper, more restful sleep",
      "Supports strength, muscle recovery and vitality"
    ],
    usage: "Take ½ teaspoon of ashwagandha powder with warm milk before bed, or use a standardised capsule as directed. A little ghee and honey can be added.",
    safety: "Avoid during pregnancy. May interact with thyroid medication, sedatives and blood-pressure medicine. Pause if you notice digestive discomfort.",
    dosha: "Best for Vata; can increase Kapha and Pitta if taken in excess."
  },
  {
    name: "Turmeric",
    sci: "Curcuma longa",
    emoji: "🟡",
    category: "Immunity",
    desc: "The golden spice with strong anti-inflammatory and antioxidant properties.",
    benefits: [
      "Powerful anti-inflammatory and antioxidant support",
      "Supports joint comfort and mobility",
      "Aids digestion and healthy liver function",
      "Promotes clear, glowing skin"
    ],
    usage: "Add ½ teaspoon to warm milk with a pinch of black pepper for golden milk, or include it in daily cooking. Pair with a little fat for better absorption.",
    safety: "Avoid high-dose supplements if you have gallstones or take blood thinners. Culinary amounts are generally well tolerated.",
    dosha: "Pacifies Kapha and Vata; can be warming for Pitta."
  },
  {
    name: "Amla",
    sci: "Phyllanthus emblica",
    emoji: "🍈",
    category: "Immunity",
    desc: "A vitamin C powerhouse for immunity, hair and graceful ageing.",
    benefits: [
      "Exceptionally rich in vitamin C and antioxidants",
      "Strengthens hair and supports healthy skin",
      "Supports digestion and nutrient absorption",
      "Boosts immunity and eye health"
    ],
    usage: "Enjoy one fresh amla, 20 ml amla juice diluted in water in the morning, or 1 teaspoon amla powder with honey.",
    safety: "Avoid taking amla supplements close to blood-thinning medication. Very high doses may cause digestive upset.",
    dosha: "Balances all three doshas; especially supportive for Pitta."
  },
  {
    name: "Neem",
    sci: "Azadirachta indica",
    emoji: "🍃",
    category: "Skin & Hair",
    desc: "A natural purifier known for skin, blood and oral care.",
    benefits: [
      "Purifies the blood and supports clear skin",
      "Naturally antibacterial and antifungal",
      "Supports healthy gums and oral hygiene",
      "Helps maintain healthy blood sugar levels"
    ],
    usage: "Use neem leaves in bath water, apply a neem paste to the skin, or use a soft neem twig for brushing. Supplements should be taken short-term and under guidance.",
    safety: "Avoid during pregnancy and while trying to conceive. Do not give neem oil to children orally. Consult a practitioner before using supplements.",
    dosha: "Reduces Pitta and Kapha; can be drying for Vata."
  },
  {
    name: "Ginger",
    sci: "Zingiber officinale",
    emoji: "🫚",
    category: "Digestion",
    desc: "A warming kitchen herb that kindles digestion and eases nausea.",
    benefits: [
      "Improves digestion and stimulates appetite",
      "Relieves nausea, motion sickness and cold symptoms",
      "Reduces inflammation and supports circulation",
      "Adds warmth and comfort on cool days"
    ],
    usage: "Sip fresh ginger tea with honey and lemon, or add grated ginger to dals, vegetables and herbal decoctions. A thin slice with rock salt before meals kindles agni.",
    safety: "Use moderately if you have acid reflux or a Pitta imbalance. High doses may interact with blood thinners.",
    dosha: "Balances Vata and Kapha; can aggravate Pitta."
  },
  {
    name: "Brahmi",
    sci: "Bacopa monnieri",
    emoji: "🧠",
    category: "Stress & Sleep",
    desc: "A renowned brain tonic for memory, focus and calmness.",
    benefits: [
      "Enhances memory, focus and concentration",
      "Calms the mind and reduces anxiety",
      "Supports nervous-system health",
      "Promotes restful sleep and mental clarity"
    ],
    usage: "Take ¼ teaspoon of brahmi powder with warm water or a little ghee, or drink as a light tea. It can also be massaged into the scalp with coconut oil.",
    safety: "May cause mild digestive upset at high doses. Avoid excessive use during pregnancy. Discuss with a practitioner if you take medication for anxiety or thyroid.",
    dosha: "Pacifies Pitta and Kapha; best for Vata when paired with warming herbs."
  },
  {
    name: "Triphala",
    sci: "Three-fruit blend",
    emoji: "🌸",
    category: "Digestion",
    desc: "A classic Ayurvedic blend for gentle detox and digestive regularity.",
    benefits: [
      "Supports healthy digestion and regularity",
      "Provides gentle detoxification",
      "Rich in vitamin C and polyphenols",
      "Supports eye and skin health"
    ],
    usage: "Take ½ teaspoon of triphala powder with warm water before bed, or as capsules according to the label. Start with a small amount.",
    safety: "Avoid during acute diarrhoea or pregnancy. Do not take for long periods without guidance. May interact with diabetes and blood-thinning medication.",
    dosha: "Balances all three doshas, especially helpful for Kapha."
  },
  {
    name: "Aloe Vera",
    sci: "Aloe barbadensis miller",
    emoji: "🪴",
    category: "Skin & Hair",
    desc: "A soothing plant for skin, digestion and cooling relief.",
    benefits: [
      "Soothes the skin and supports natural healing",
      "Aids digestion and gut comfort",
      "Provides a cooling effect in summer",
      "Helps maintain healthy hydration"
    ],
    usage: "Apply fresh gel to minor burns and dry skin. For internal use, take 15–20 ml of food-grade aloe juice diluted in water occasionally, not daily.",
    safety: "Latex from the leaf skin is a strong laxative — avoid it. Do not use aloe internally during pregnancy or if you have kidney problems.",
    dosha: "Cooling for Pitta; lubricating for Vata; may increase Kapha."
  },
  {
    name: "Cumin",
    sci: "Cuminum cyminum",
    emoji: "🌾",
    category: "Digestion",
    desc: "A humble kitchen spice that supports digestion and metabolism.",
    benefits: [
      "Stimulates digestion and reduces bloating",
      "Supports healthy metabolism",
      "A good plant source of iron",
      "Adds warm, earthy flavour to food"
    ],
    usage: "Temper whole cumin seeds in ghee at the start of cooking, or drink warm jeera water made from 1 teaspoon of soaked seeds.",
    safety: "Generally safe in culinary amounts. Avoid medicinal doses during pregnancy without guidance.",
    dosha: "Balances Vata and Kapha; can heat Pitta if overused."
  },
  {
    name: "Coriander",
    sci: "Coriandrum sativum",
    emoji: "🌱",
    category: "Digestion",
    desc: "A cooling digestive herb and gentle natural diuretic.",
    benefits: [
      "Cools the body and calms excess heat",
      "Supports digestion and reduces bloating",
      "Helps maintain healthy blood sugar levels",
      "Adds fresh flavour and aroma to meals"
    ],
    usage: "Use fresh leaves and ground seeds in cooking. For a cooling tea, steep 1 teaspoon of crushed coriander seeds in hot water.",
    safety: "Generally safe in food amounts. Use moderate amounts during pregnancy and avoid concentrated seed extracts.",
    dosha: "Pacifies Pitta; may be drying for Vata in excess."
  },
  {
    name: "Fennel",
    sci: "Foeniculum vulgare",
    emoji: "🌿",
    category: "Digestion",
    desc: "A gentle after-meal herb for freshness and comfortable digestion.",
    benefits: [
      "Relieves bloating and gas after meals",
      "Freshens the breath naturally",
      "Supports digestion and gut comfort",
      "Gentle enough for everyday use"
    ],
    usage: "Chew ½ teaspoon of fennel seeds after meals, or sip fennel tea between meals. Combine with cumin and coriander for a classic digestive tea.",
    safety: "Generally safe. Avoid large amounts if you are allergic to celery or carrots, or during pregnancy without guidance.",
    dosha: "Balances all three doshas; especially calming for Pitta."
  },
  {
    name: "Shatavari",
    sci: "Asparagus racemosus",
    emoji: "🌾",
    category: "Vitality",
    desc: "A nourishing tonic for vitality and women's wellness.",
    benefits: [
      "Supports women's reproductive health",
      "Nourishes and rejuvenates the body",
      "Supports lactation when used under guidance",
      "Calms the mind and supports healthy energy"
    ],
    usage: "Take ½ teaspoon of shatavari powder with warm milk at night, or use a standardised tablet as advised.",
    safety: "Avoid if you are allergic to asparagus. Discuss with a practitioner if you have hormone-sensitive conditions or during pregnancy.",
    dosha: "Pacifies Vata and Pitta; can increase Kapha."
  },
  {
    name: "Licorice",
    sci: "Glycyrrhiza glabra",
    emoji: "🍭",
    category: "Respiratory",
    desc: "A sweet, soothing root for the throat and respiratory system.",
    benefits: [
      "Soothes sore throats and coughs",
      "Supports clear breathing",
      "Aids digestion and comfort",
      "Has a naturally sweet taste"
    ],
    usage: "Use as a tea (¼ teaspoon of root in hot water) or as directed in herbal blends. Do not use daily for long periods.",
    safety: "Avoid if you have high blood pressure, heart disease, kidney problems or low potassium. Not for long-term or high-dose use without medical advice.",
    dosha: "Pacifies Vata and Pitta; may increase Kapha."
  },
  {
    name: "Cardamom",
    sci: "Elettaria cardamomum",
    emoji: "🌰",
    category: "Digestion",
    desc: "A fragrant spice that refreshes the breath and cools digestion.",
    benefits: [
      "Supports digestion and reduces bloating",
      "Freshens the breath",
      "Pairs well with tea and warm milk",
      "Adds a soothing aroma to meals"
    ],
    usage: "Crush 1–2 pods into tea, coffee or warm milk, or add to rice and desserts. Chew a pod after meals for freshness.",
    safety: "Generally safe in culinary amounts. Avoid large medicinal doses during pregnancy without guidance.",
    dosha: "Balances Kapha and Vata; gentle for Pitta."
  },
  {
    name: "Saffron",
    sci: "Crocus sativus",
    emoji: "🌸",
    category: "Vitality",
    desc: "A precious spice for mood, radiance and reproductive wellbeing.",
    benefits: [
      "Supports a positive mood and emotional balance",
      "Promotes healthy, radiant skin",
      "Supports healthy circulation",
      "Traditional tonic for reproductive health"
    ],
    usage: "Add 2–3 strands to warm milk or dessert. A little goes a long way. Avoid exceeding a small pinch per day.",
    safety: "Avoid high doses during pregnancy. Saffron is potent — use only tiny amounts. Consult a practitioner before using it medicinally.",
    dosha: "Balances all three doshas in small amounts; increases heat in excess."
  }
];

/* ---------- Data: daily rhythm ---------- */

const RHYTHM = [
  {
    emoji: "🌅",
    time: "6:00 – 8:00 AM",
    title: "Morning ritual",
    body: "Align with the rising sun and ease into the day without rushing.",
    items: [
      "Wake around sunrise and take five slow breaths",
      "Drink a glass of warm water",
      "Scrape the tongue and rinse the mouth",
      "Spend 10–15 minutes on gentle yoga or stretching"
    ]
  },
  {
    emoji: "🍲",
    time: "8:00 – 11:00 AM",
    title: "Nourish & focus",
    body: "A warm, light breakfast and a calm start to your most creative hours.",
    items: [
      "Eat a warm, cooked breakfast suited to the season",
      "Avoid cold, sugary or heavy foods on an empty stomach",
      "Do your most demanding mental work before lunch",
      "Sip warm water through the morning"
    ]
  },
  {
    emoji: "☀️",
    time: "11:00 AM – 2:00 PM",
    title: "Main meal",
    body: "The sun is highest and digestion is strongest — the best time for your largest meal.",
    items: [
      "Make lunch your biggest, most nourishing meal",
      "Include all six tastes: sweet, sour, salty, pungent, bitter, astringent",
      "Sit and eat mindfully, without screens",
      "Take a short, gentle walk afterwards"
    ]
  },
  {
    emoji: "🌿",
    time: "2:00 – 6:00 PM",
    title: "Flow & hydrate",
    body: "Energy naturally dips. Stay hydrated, move a little and keep tasks light.",
    items: [
      "Drink room-temperature or warm water",
      "Take a 5-minute movement or breathing break",
      "Choose a light snack if hungry — fruit or a handful of nuts",
      "Avoid caffeine late in the afternoon"
    ]
  },
  {
    emoji: "🌇",
    time: "6:00 – 9:00 PM",
    title: "Wind down",
    body: "Transition from doing to being. A light dinner and calm evening set up good sleep.",
    items: [
      "Eat a light, early dinner before 8 PM",
      "Take a leisurely walk after dinner",
      "Dim the lights and reduce screen time",
      "Spend a few minutes journaling or reading"
    ]
  },
  {
    emoji: "🌙",
    time: "9:00 – 10:30 PM",
    title: "Rest deeply",
    body: "Sleep is when the body repairs and the mind integrates the day.",
    items: [
      "Aim to be in bed by 10–10:30 PM",
      "Try a warm foot massage with sesame oil",
      "Keep the bedroom cool, dark and quiet",
      "Practice gratitude or a short body scan before sleep"
    ]
  }
];

/* ---------- Data: dosha quiz ---------- */

const QUIZ = [
  {
    question: "How would you describe your body frame?",
    subtitle: "Think about your natural build, not your current fitness.",
    options: [
      { label: "Light and thin; I find it hard to gain weight", dosha: "Vata" },
      { label: "Medium and athletic; I build muscle fairly easily", dosha: "Pitta" },
      { label: "Solid and sturdy; I gain weight more easily", dosha: "Kapha" }
    ]
  },
  {
    question: "What is your skin usually like?",
    subtitle: "Consider your skin through most of the year.",
    options: [
      { label: "Dry, rough or cool to the touch", dosha: "Vata" },
      { label: "Warm, sensitive and prone to redness", dosha: "Pitta" },
      { label: "Soft, smooth and sometimes oily", dosha: "Kapha" }
    ]
  },
  {
    question: "How do you usually handle stress?",
    subtitle: "There is no right answer — just what feels most familiar.",
    options: [
      { label: "I feel anxious, scattered or overwhelmed", dosha: "Vata" },
      { label: "I feel irritable, impatient or critical", dosha: "Pitta" },
      { label: "I withdraw, feel heavy or avoid the issue", dosha: "Kapha" }
    ]
  },
  {
    question: "How is your appetite and digestion?",
    subtitle: "Think about a typical week.",
    options: [
      { label: "Variable — sometimes ravenous, sometimes forgetful", dosha: "Vata" },
      { label: "Strong and sharp; I get 'hangry' if I miss a meal", dosha: "Pitta" },
      { label: "Steady and slow; I can comfortably skip a meal", dosha: "Kapha" }
    ]
  },
  {
    question: "How do you sleep?",
    subtitle: "Consider how you fall asleep and how you feel on waking.",
    options: [
      { label: "Light sleeper; my mind races at night", dosha: "Vata" },
      { label: "Moderate sleep; I wake feeling warm and alert", dosha: "Pitta" },
      { label: "Deep, long sleep; I find mornings difficult", dosha: "Kapha" }
    ]
  },
  {
    question: "What best describes your energy pattern?",
    subtitle: "Choose the pattern that feels most true for you.",
    options: [
      { label: "Bursts of energy followed by fatigue", dosha: "Vata" },
      { label: "Intense, focused energy; I push until I burn out", dosha: "Pitta" },
      { label: "Slow to start, but steady and enduring", dosha: "Kapha" }
    ]
  },
  {
    question: "Which climate do you prefer?",
    subtitle: "Notice how weather tends to affect your comfort.",
    options: [
      { label: "Warm, sunny and humid weather", dosha: "Vata" },
      { label: "Cool, breezy and moderate weather", dosha: "Pitta" },
      { label: "Warm, dry and sunny weather", dosha: "Kapha" }
    ]
  },
  {
    question: "What are your thoughts like?",
    subtitle: "Think about your natural mental style.",
    options: [
      { label: "Quick, creative and easily distracted", dosha: "Vata" },
      { label: "Sharp, analytical and decisive", dosha: "Pitta" },
      { label: "Calm, steady and sometimes slow to change", dosha: "Kapha" }
    ]
  }
];

const DOSHAS = {
  Vata: {
    emoji: "🌬️",
    tagline: "Air & space — the energy of movement",
    description:
      "Vata-dominant people are creative, quick-thinking and full of ideas. When balanced, you are lively, adaptable and inspired. When out of balance, Vata can bring anxiety, dryness, irregular digestion and scattered energy.",
    qualities: ["Light", "Dry", "Cool", "Mobile", "Creative", "Quick"],
    tips: [
      "Keep warm and stay nourished with cooked, grounding foods",
      "Follow a regular routine for meals, movement and sleep",
      "Favour sweet, sour and salty tastes in moderation",
      "Protect your energy with calm, unhurried transitions",
      "Try warm oil massage and slow, restorative yoga"
    ],
    herbs: ["Ashwagandha", "Brahmi", "Licorice", "Ginger"]
  },
  Pitta: {
    emoji: "🔥",
    tagline: "Fire & water — the energy of transformation",
    description:
      "Pitta-dominant people are focused, ambitious and sharp. In balance, you are confident, decisive and a natural leader. When out of balance, Pitta can show up as irritability, inflammation, acidity and overwork.",
    qualities: ["Hot", "Sharp", "Light", "Intense", "Focused", "Driven"],
    tips: [
      "Avoid skipping meals and overworking without breaks",
      "Favour cooling, fresh foods and sweet, bitter, astringent tastes",
      "Make time for play, rest and time in nature",
      "Avoid excessive heat, alcohol and intense midday sun",
      "Try cooling herbs like coriander and fennel"
    ],
    herbs: ["Coriander", "Fennel", "Amla", "Turmeric"]
  },
  Kapha: {
    emoji: "🌊",
    tagline: "Earth & water — the energy of structure",
    description:
      "Kapha-dominant people are calm, loving and dependable. In balance, you are patient, nurturing and steady. When out of balance, Kapha can lead to sluggishness, heaviness, congestion and resistance to change.",
    qualities: ["Heavy", "Cool", "Moist", "Steady", "Patient", "Nourishing"],
    tips: [
      "Wake early and move your body daily",
      "Favour warm, light, spicy and dry foods",
      "Avoid heavy, oily and overly sweet meals",
      "Seek variety, stimulation and new experiences",
      "Try dry brushing, brisk walks and invigorating breathwork"
    ],
    herbs: ["Tulsi", "Ginger", "Triphala", "Turmeric"]
  }
};

/* ---------- Helpers ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readSaved() {
  try {
    const raw = localStorage.getItem("aayuSavedHerbs");
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function persistSaved(set) {
  try {
    localStorage.setItem("aayuSavedHerbs", JSON.stringify([...set]));
  } catch {
    /* Storage is a nice-to-have. */
  }
}

/* ---------- Theme ---------- */

const themeToggle = $("#themeToggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.dataset.theme = theme;
  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
    themeToggle.title = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#0d1711" : "#143C2B");
}

(function initTheme() {
  let stored = null;
  try {
    stored = localStorage.getItem("aayuTheme");
  } catch {
    /* no-op */
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(stored || (prefersDark ? "dark" : "light"));
})();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem("aayuTheme", next);
    } catch {
      /* no-op */
    }
  });
}

/* ---------- Header & mobile nav ---------- */

const header = $("#siteHeader");
const menuToggle = $("#menuToggle");
const primaryNav = $("#primaryNav");

function closeMenu() {
  if (!primaryNav || !menuToggle) return;
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  $$("a", primaryNav).forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

window.addEventListener(
  "scroll",
  () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  },
  { passive: true }
);

/* ---------- Herb library ---------- */

const herbGrid = $("#herbGrid");
const herbEmpty = $("#herbEmpty");
const herbCount = $("#herbCount");
const herbSearch = $("#herbSearch");
const searchClear = $("#searchClear");
const filterPills = $("#filterPills");
const favFilter = $("#favFilter");
const herbDialog = $("#herbDialog");

const savedHerbs = readSaved();
const herbState = {
  query: "",
  category: "All",
  savedOnly: false
};

const CATEGORIES = ["All", ...new Set(HERBS.map((herb) => herb.category))];

function renderFilters() {
  if (!filterPills) return;
  filterPills.innerHTML = CATEGORIES.map(
    (category) =>
      `<button class="pill${category === herbState.category ? " is-active" : ""}" type="button" data-category="${escapeHtml(
        category
      )}" aria-pressed="${category === herbState.category}">${escapeHtml(category)}</button>`
  ).join("");
}

function matchesHerb(herb) {
  const query = herbState.query.trim().toLowerCase();
  const matchesQuery =
    !query ||
    herb.name.toLowerCase().includes(query) ||
    herb.sci.toLowerCase().includes(query) ||
    herb.desc.toLowerCase().includes(query) ||
    herb.benefits.some((benefit) => benefit.toLowerCase().includes(query));
  const matchesCategory = herbState.category === "All" || herb.category === herbState.category;
  const matchesSaved = !herbState.savedOnly || savedHerbs.has(herb.name);
  return matchesQuery && matchesCategory && matchesSaved;
}

function herbCard(herb) {
  const saved = savedHerbs.has(herb.name);
  return `
    <article class="herb-card" style="animation-delay:${Math.random() * 0.12}s">
      <div class="herb-card-top">
        <span class="herb-emoji" aria-hidden="true">${escapeHtml(herb.emoji)}</span>
        <button class="herb-fav${saved ? " is-saved" : ""}" type="button" data-save="${escapeHtml(
          herb.name
        )}" aria-label="${saved ? "Remove" : "Save"} ${escapeHtml(herb.name)}" aria-pressed="${saved}">
          ${saved ? "♥" : "♡"}
        </button>
      </div>
      <span class="herb-tag">${escapeHtml(herb.category)}</span>
      <h3>${escapeHtml(herb.name)}</h3>
      <p class="herb-sci">${escapeHtml(herb.sci)}</p>
      <p class="herb-desc">${escapeHtml(herb.desc)}</p>
      <button class="herb-open" type="button" data-open="${escapeHtml(herb.name)}">Read more →</button>
    </article>
  `;
}

function renderHerbs() {
  if (!herbGrid) return;
  const results = HERBS.filter(matchesHerb);
  herbGrid.innerHTML = results.map(herbCard).join("");
  if (herbEmpty) herbEmpty.hidden = results.length > 0;
  if (herbCount) {
    const noun = results.length === 1 ? "herb" : "herbs";
    herbCount.textContent = `${results.length} ${noun}${
      herbState.savedOnly ? " saved" : ""
    }${herbState.category !== "All" ? ` · ${herbState.category}` : ""}`;
  }
  if (searchClear) searchClear.hidden = !herbState.query;
  if (favFilter) favFilter.setAttribute("aria-pressed", String(herbState.savedOnly));
}

if (filterPills) {
  filterPills.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    herbState.category = button.dataset.category || "All";
    renderFilters();
    renderHerbs();
  });
}

if (herbSearch) {
  herbSearch.addEventListener("input", () => {
    herbState.query = herbSearch.value;
    renderHerbs();
  });
}

if (searchClear) {
  searchClear.addEventListener("click", () => {
    herbState.query = "";
    if (herbSearch) herbSearch.value = "";
    renderHerbs();
    if (herbSearch) herbSearch.focus();
  });
}

if (favFilter) {
  favFilter.addEventListener("click", () => {
    herbState.savedOnly = !herbState.savedOnly;
    renderHerbs();
  });
}

const resetHerbs = $("#resetHerbs");
if (resetHerbs) {
  resetHerbs.addEventListener("click", () => {
    herbState.query = "";
    herbState.category = "All";
    herbState.savedOnly = false;
    if (herbSearch) herbSearch.value = "";
    renderFilters();
    renderHerbs();
  });
}

if (herbGrid) {
  herbGrid.addEventListener("click", (event) => {
    const saveButton = event.target.closest("[data-save]");
    if (saveButton) {
      toggleSaved(saveButton.dataset.save);
      return;
    }
    const openButton = event.target.closest("[data-open]");
    if (openButton) openHerb(openButton.dataset.open);
  });
}

function toggleSaved(name) {
  if (!name) return;
  if (savedHerbs.has(name)) savedHerbs.delete(name);
  else savedHerbs.add(name);
  persistSaved(savedHerbs);
  renderHerbs();
  updateDialogFav();
}

/* ---------- Herb dialog ---------- */

let activeHerb = null;

function openHerb(name) {
  const herb = HERBS.find((item) => item.name === name);
  if (!herb || !herbDialog) return;
  activeHerb = herb;
  $("#dialogEmoji").textContent = herb.emoji;
  $("#dialogCategory").textContent = herb.category;
  $("#dialogName").textContent = herb.name;
  $("#dialogSci").textContent = herb.sci;
  $("#dialogDesc").textContent = herb.desc;
  $("#dialogUsage").textContent = herb.usage;
  $("#dialogSafety").textContent = herb.safety;
  $("#dialogDosha").textContent = herb.dosha;
  $("#dialogBenefits").innerHTML = herb.benefits
    .map((benefit) => `<li>${escapeHtml(benefit)}</li>`)
    .join("");
  updateDialogFav();
  if (typeof herbDialog.showModal === "function") {
    herbDialog.showModal();
  } else {
    herbDialog.setAttribute("open", "");
  }
  document.body.classList.add("menu-open");
}

function updateDialogFav() {
  if (!activeHerb) return;
  const fav = $("#dialogFav");
  if (!fav) return;
  const saved = savedHerbs.has(activeHerb.name);
  fav.classList.toggle("is-saved", saved);
  fav.textContent = saved ? "♥" : "♡";
  fav.setAttribute("aria-pressed", String(saved));
  fav.setAttribute("aria-label", saved ? "Remove from saved herbs" : "Save herb");
}

const dialogFav = $("#dialogFav");
if (dialogFav) {
  dialogFav.addEventListener("click", () => {
    if (activeHerb) toggleSaved(activeHerb.name);
  });
}

const dialogClose = $("#dialogClose");
if (dialogClose && herbDialog) {
  dialogClose.addEventListener("click", () => herbDialog.close());
}
if (herbDialog) {
  herbDialog.addEventListener("click", (event) => {
    if (event.target === herbDialog) herbDialog.close();
  });
  herbDialog.addEventListener("close", () => {
    document.body.classList.remove("menu-open");
    activeHerb = null;
  });
}

/* ---------- Daily rhythm ---------- */

const rhythmTimeline = $("#rhythmTimeline");
if (rhythmTimeline) {
  rhythmTimeline.innerHTML = RHYTHM.map(
    (block) => `
      <article class="rhythm-card reveal">
        <div class="rhythm-card-top">
          <span class="rhythm-icon" aria-hidden="true">${block.emoji}</span>
          <div>
            <span class="rhythm-time">${block.time}</span>
            <h3>${block.title}</h3>
          </div>
        </div>
        <p>${block.body}</p>
        <ul>${block.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    `
  ).join("");
}

/* ---------- Dosha quiz ---------- */

const quizCard = $("#quizCard");
const quizState = {
  started: false,
  index: 0,
  answers: [],
  result: null
};

function renderQuizIntro() {
  if (!quizCard) return;
  quizCard.innerHTML = `
    <div class="quiz-intro">
      <span class="eyebrow">8 quick questions</span>
      <h3>Which rhythm feels like you?</h3>
      <p>Answer instinctively, thinking about your natural tendencies rather than who you think you should be. There are no wrong answers.</p>
      <div class="dosha-legend">
        <span class="dosha-chip">🌬️ Vata</span>
        <span class="dosha-chip">🔥 Pitta</span>
        <span class="dosha-chip">🌊 Kapha</span>
      </div>
      <button class="btn btn-primary quiz-start" type="button" data-quiz="start">Begin the quiz</button>
      <p class="quiz-disclaimer">A gentle introduction, not a diagnosis. For personalised guidance, consult a qualified Ayurvedic practitioner.</p>
    </div>
  `;
  bindQuizButtons();
}

function renderQuizQuestion() {
  if (!quizCard) return;
  const question = QUIZ[quizState.index];
  const progress = ((quizState.index + 1) / QUIZ.length) * 100;
  quizCard.innerHTML = `
    <div class="quiz-progress">
      <div class="quiz-progress-meta"><span>Your nature</span><span>${quizState.index + 1} / ${QUIZ.length}</span></div>
      <div class="quiz-progress-track"><div class="quiz-progress-bar" style="width:${progress}%"></div></div>
    </div>
    <h3 class="quiz-question">${escapeHtml(question.question)}</h3>
    <p class="quiz-sub">${escapeHtml(question.subtitle)}</p>
    <div class="quiz-options">
      ${question.options
        .map(
          (option) =>
            `<button class="quiz-option" type="button" data-quiz="answer" data-dosha="${option.dosha}">${escapeHtml(
              option.label
            )}</button>`
        )
        .join("")}
    </div>
    ${quizState.index > 0 ? '<button class="quiz-back" type="button" data-quiz="back">← Back</button>' : ""}
    <p class="quiz-disclaimer">Choose the answer that feels most familiar, not the one you admire most.</p>
  `;
  bindQuizButtons();
}

function renderQuizResult() {
  if (!quizCard || !quizState.result) return;
  const result = quizState.result;
  const dosha = DOSHAS[result];
  quizCard.innerHTML = `
    <div class="quiz-result">
      <span class="quiz-result-emoji" aria-hidden="true">${dosha.emoji}</span>
      <span class="quiz-result-label">Your dominant dosha</span>
      <h3>${result}</h3>
      <p class="quiz-result-tagline">${dosha.tagline}</p>
      <div class="quiz-qualities">${dosha.qualities.map((q) => `<span>${q}</span>`).join("")}</div>
      <p>${dosha.description}</p>
      <div class="quiz-tips">
        <h4>Ways to find balance</h4>
        <ul>${dosha.tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
      </div>
      <p class="quiz-result-herbs"><strong>Helpful herbs to explore:</strong> ${dosha.herbs.join(" · ")}</p>
      <div class="quiz-actions">
        <a class="btn btn-primary btn-sm" href="#herbs" data-quiz="explore">Explore balancing herbs</a>
        <button class="btn btn-ghost btn-sm" type="button" data-quiz="retake">Retake the quiz</button>
      </div>
      <p class="quiz-disclaimer">Most of us are a blend of doshas. This result is a starting point for curiosity, not a fixed identity or a medical diagnosis.</p>
    </div>
  `;
  bindQuizButtons();
}

function bindQuizButtons() {
  if (!quizCard) return;
  $$("[data-quiz]", quizCard).forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.quiz;
      if (action === "start") {
        quizState.started = true;
        quizState.index = 0;
        quizState.answers = [];
        quizState.result = null;
        renderQuizQuestion();
      } else if (action === "answer") {
        quizState.answers[quizState.index] = button.dataset.dosha;
        if (quizState.index === QUIZ.length - 1) {
          quizState.result = calculateDosha(quizState.answers);
          quizState.started = false;
          renderQuizResult();
        } else {
          quizState.index += 1;
          renderQuizQuestion();
        }
      } else if (action === "back") {
        if (quizState.index > 0) {
          quizState.index -= 1;
          quizState.answers.splice(quizState.index, 1);
          renderQuizQuestion();
        }
      } else if (action === "retake") {
        quizState.started = true;
        quizState.index = 0;
        quizState.answers = [];
        quizState.result = null;
        renderQuizQuestion();
      } else if (action === "explore") {
        closeMenu();
      }
    });
  });
}

function calculateDosha(answers) {
  const counts = { Vata: 0, Pitta: 0, Kapha: 0 };
  answers.forEach((dosha) => {
    if (dosha in counts) counts[dosha] += 1;
  });
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

/* ---------- Reveal on scroll ---------- */

const revealObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      )
    : null;

function observeReveals() {
  const items = $$(".reveal:not(.is-visible)");
  if (!revealObserver) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  items.forEach((item) => revealObserver.observe(item));
}

/* ---------- Init ---------- */

renderFilters();
renderHerbs();
renderQuizIntro();
observeReveals();

const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());

// Re-observe content injected after the initial pass (rhythm cards).
window.setTimeout(observeReveals, 50);

// Keep the nav tidy if the viewport grows while the mobile menu is open.
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeMenu();
});
