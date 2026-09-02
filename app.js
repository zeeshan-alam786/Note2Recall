// ─── Data ──────────────────────────────────────────────────────────────────
const SAMPLE_CARDS = [
  { id: 1, question: "What is the overall balanced equation for photosynthesis?", answer: "6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂", topic: "Overview", difficulty: "easy" },
  { id: 2, question: "Where do the light-dependent reactions take place?", answer: "In the thylakoid membranes of the chloroplast.", topic: "Light Reactions", difficulty: "easy" },
  { id: 3, question: "What is the role of chlorophyll in photosynthesis?", answer: "Chlorophyll absorbs light energy (primarily red and blue wavelengths) to drive the light-dependent reactions.", topic: "Pigments", difficulty: "easy" },
  { id: 4, question: "Name the three products of the light-dependent reactions.", answer: "ATP, NADPH, and O₂ (released as a byproduct of water splitting).", topic: "Light Reactions", difficulty: "easy" },
  { id: 5, question: "What is the Calvin cycle?", answer: "A series of enzyme-catalysed reactions in the stroma that use ATP and NADPH to fix CO₂ into glyceraldehyde-3-phosphate (G3P), which is used to build glucose.", topic: "Calvin Cycle", difficulty: "easy" },
  { id: 6, question: "What enzyme catalyses carbon fixation in the Calvin cycle?", answer: "RuBisCO (ribulose-1,5-bisphosphate carboxylase/oxygenase) — the most abundant enzyme on Earth.", topic: "Calvin Cycle", difficulty: "difficult" },
  { id: 7, question: "At what wavelengths does chlorophyll a absorb light most efficiently?", answer: "~430 nm (blue) and ~680 nm (red). These are the peak absorption bands.", topic: "Pigments", difficulty: "difficult" },
  { id: 8, question: "What is photolysis and where does it occur?", answer: "The light-driven splitting of water: 2H₂O → 4H⁺ + 4e⁻ + O₂. It occurs at Photosystem II in the thylakoid membrane.", topic: "Light Reactions", difficulty: "revision" },
  { id: 9, question: "How many Calvin cycle turns are needed to produce one glucose molecule?", answer: "6 turns, fixing 6 CO₂ molecules. Each turn produces one G3P; two G3P combine to form one net glucose.", topic: "Calvin Cycle", difficulty: "difficult" },
  { id: 10, question: "Explain how the proton gradient drives ATP synthesis in the chloroplast.", answer: "Photolysis and the ETC pump H⁺ into the thylakoid lumen, creating a gradient. H⁺ flows back through ATP synthase (chemiosmosis) to phosphorylate ADP → ATP.", topic: "Light Reactions", difficulty: "revision" },
  { id: 11, question: "What is photorespiration and why is it energetically wasteful?", answer: "When O₂ is high and CO₂ is low, RuBisCO fixes O₂ instead of CO₂, producing toxic glycolate and consuming ATP/NADPH without producing sugar.", topic: "Overview", difficulty: "revision" },
  { id: 12, question: "What are C4 plants and why are they advantageous in hot climates?", answer: "C4 plants (e.g. maize, sugarcane) first fix CO₂ into oxaloacetate in mesophyll cells, then concentrate it around RuBisCO in bundle-sheath cells, minimising photorespiration.", topic: "Adaptations", difficulty: "difficult" },
  { id: 13, question: "What is the stroma of the chloroplast?", answer: "The aqueous fluid-filled space surrounding the thylakoids inside the inner chloroplast membrane; the site of the Calvin cycle.", topic: "Chloroplast Structure", difficulty: "easy" },
  { id: 14, question: "What is Photosystem II (PSII) and what is its reaction-centre pigment?", answer: "PSII is a protein complex in the thylakoid membrane that absorbs light at 680 nm (P680), oxidises water, releases O₂, and donates electrons to the ETC.", topic: "Light Reactions", difficulty: "difficult" },
  { id: 15, question: "Which mobile electron carrier shuttles electrons from PSII to the cytochrome b6f complex?", answer: "Plastoquinone (PQ) — a lipid-soluble molecule embedded in the thylakoid membrane.", topic: "Light Reactions", difficulty: "revision" },
  { id: 16, question: "Define the light compensation point.", answer: "The irradiance at which the gross rate of photosynthesis exactly equals the rate of cellular respiration, giving zero net CO₂ exchange.", topic: "Overview", difficulty: "revision" },
  { id: 17, question: "Why do leaves appear green to the human eye?", answer: "Chlorophyll absorbs red (~680 nm) and blue (~430 nm) wavelengths but reflects green wavelengths (~550 nm), which reach our eyes.", topic: "Pigments", difficulty: "easy" },
  { id: 18, question: "What is the role of NADPH in the Calvin cycle?", answer: "NADPH donates electrons (reducing power) to reduce 3-phosphoglycerate (3-PGA) to glyceraldehyde-3-phosphate (G3P) via the enzyme G3P dehydrogenase.", topic: "Calvin Cycle", difficulty: "difficult" },
  { id: 19, question: "What is an absorption spectrum?", answer: "A graph of light absorbance vs. wavelength for a pigment. Chlorophyll a shows peaks at ~430 nm and ~680 nm, with a trough in the green region.", topic: "Pigments", difficulty: "easy" },
  { id: 20, question: "What is cyclic photophosphorylation?", answer: "An alternative pathway in which electrons from PSI (P700) cycle back through the ETC to produce additional ATP only — no NADPH produced and no water split.", topic: "Light Reactions", difficulty: "revision" },
];

const TOPICS = ["Overview", "Light Reactions", "Calvin Cycle", "Pigments", "Adaptations", "Chloroplast Structure"];

const DIFF_CFG = {
  easy:      { label: "Easy",          color: "#059669", bg: "#ecfdf5", border: "#6ee7b7" },
  difficult: { label: "Difficult",     color: "#b45309", bg: "#fffbeb", border: "#fcd34d" },
  revision:  { label: "Need Revision", color: "#dc2626", bg: "#fff1f2", border: "#fca5a5" },
  unrated:   { label: "Unrated",       color: "#64748b", bg: "#f8fafc", border: "#e2e8f0" },
};

const EXTRACTED_TEXT = `Chapter 7: Photosynthesis

7.1 Overview
Photosynthesis converts light energy into chemical energy (glucose). The overall equation is:
  6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂

Two main stages:
  1. Light-dependent reactions — thylakoid membranes
  2. Calvin cycle (light-independent) — stroma

7.2 Chloroplast Structure
The chloroplast has a double membrane enclosing the stroma. Embedded in the stroma are thylakoids — flattened membrane sacs stacked into grana. Chlorophyll and accessory pigments are integral to the thylakoid membranes.

7.3 Light-Dependent Reactions
PSII (P680) absorbs photons → photolysis of H₂O → 4H⁺ + 4e⁻ + O₂. Electrons flow: PQ → Cyt b6f → PC → PSI (P700) → Fd → NADP⁺ reductase → NADPH. Proton gradient across thylakoid membrane drives ATP synthase (chemiosmosis) → ATP.

7.4 Calvin Cycle
CO₂ is fixed by RuBisCO onto RuBP → 3-PGA. ATP and NADPH reduce 3-PGA → G3P. Some G3P exits the cycle to build glucose; rest regenerates RuBP. 3 turns fix 3 CO₂ → 1 net G3P; 6 turns needed per glucose.

7.5 Limiting Factors
Light intensity, CO₂ concentration, and temperature all limit the rate of photosynthesis. The light compensation point is where photosynthesis = respiration...`;

// ─── Global state ───────────────────────────────────────────────────────────
const state = {
  screen: "landing",
  cards: SAMPLE_CARDS.map(c => ({ ...c })),
};

// transient per-screen state
const deckState = { filter: "all", search: "", idx: 0, flipped: false };
const editState = { editCard: null, isNew: false, form: { question: "", answer: "", topic: "Overview", difficulty: "unrated" }, search: "", confirmDel: null };
const landingState = { fileName: null, dragging: false };

function esc(str) {
  const d = document.createElement("div");
  d.textContent = str ?? "";
  return d.innerHTML;
}

function setScreen(s) {
  state.screen = s;
  if (s === "deck") { deckState.idx = 0; deckState.flipped = false; }
  render();
  document.querySelector("#main")?.scrollTo?.(0, 0);
}

// ─── Shared bits ────────────────────────────────────────────────────────────
function badgeHTML(diff) {
  const c = DIFF_CFG[diff];
  return `<span class="inline-flex items-center text-xs font-semibold px-2_5 py-0_5 rounded-full" style="color:${c.color};background:${c.bg};border:1px solid ${c.border}">${c.label}</span>`;
}
function topicPillHTML(topic) {
  return `<span class="inline-flex text-xs font-medium px-2 py-0_5 rounded-full" style="background:#eef2ff;color:#6366f1">${esc(topic)}</span>`;
}

// ─── Nav ────────────────────────────────────────────────────────────────────
function renderNav() {
  const links = [
    { label: "My Decks", s: "landing" },
    { label: "Study", s: "deck" },
    { label: "Edit Cards", s: "edit" },
    { label: "Progress", s: "dashboard" },
  ];
  return `
  <header class="sticky top-0 z-40 shrink-0" style="background:#fff;border-bottom:1px solid #e2e5f0;box-shadow:0 1px 4px rgba(26,39,68,0.06)">
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between gap-6" style="height:64px">
      <button data-nav="landing" class="flex items-center gap-2_5 shrink-0">
        <div class="rounded-lg flex items-center justify-center" style="width:32px;height:32px;background:linear-gradient(135deg,#6366f1 0%,#7c3aed 100%)">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="2.5" y="3" width="13" height="10" rx="1.5" fill="white" opacity="0.25"/>
            <path d="M4.5 6.5h9M4.5 9h6.5M4.5 11.5h4" stroke="white" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="14" cy="14" r="3" fill="#10b981"/>
            <path d="M12.8 14l.8.8 1.4-1.4" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span class="font-extrabold text-lg tracking-tight" style="color:#1a2744">Note<span style="color:#6366f1">2</span>Recall</span>
      </button>
      <nav class="md:flex items-center gap-1" style="display:none">
        ${links.map(l => `<button data-nav="${l.s}" class="px-4 py-2 rounded-lg text-sm font-semibold" style="color:${state.screen===l.s?'#6366f1':'#64748b'};background:${state.screen===l.s?'#eef2ff':'transparent'}">${l.label}</button>`).join("")}
      </nav>
      <div class="flex items-center gap-3 shrink-0">
        <div class="sm:block text-right" style="display:none">
          <p class="text-xs font-bold leading-none mb-0_5" style="color:#1a2744">Jordan Davis</p>
          <p class="text-xs leading-none" style="color:#94a3b8">Biology · Year 2</p>
        </div>
        <div class="rounded-full flex items-center justify-center text-white text-sm font-bold" style="width:36px;height:36px;background:linear-gradient(135deg,#6366f1,#7c3aed)">JD</div>
      </div>
    </div>
  </header>`;
}

// ─── Screen 1: Landing ──────────────────────────────────────────────────────
function renderLanding() {
  const cardTypes = ["Key term definitions", "Process & mechanism questions", "Formula & equation cards", "Compare & contrast pairs", "Application scenarios"];
  const recent = [
    { subj: "Biology", topic: "Photosynthesis", n: 20, easy: 7, diff: 7, rev: 6, age: "Today" },
    { subj: "Chemistry", topic: "Organic Reactions", n: 15, easy: 9, diff: 4, rev: 2, age: "2 days ago" },
    { subj: "Physics", topic: "Electromagnetism", n: 18, easy: 5, diff: 8, rev: 5, age: "5 days ago" },
  ];

  return `
  <div class="flex-1 overflow-y-auto" style="background:#f4f5fa">
    <div class="max-w-5xl mx-auto px-6 py-12">
      <div class="text-center mb-11">
        <span class="inline-flex items-center gap-2 text-xs font-bold px-3 py-1_5 rounded-full mb-5" style="background:#eef2ff;color:#6366f1">
          <span class="rounded-full" style="width:6px;height:6px;background:#6366f1"></span>
          AI-powered · Instant flashcards · Free forever
        </span>
        <h1 class="text-5xl font-extrabold tracking-tight leading-tight mb-4" style="color:#1a2744">
          Turn lecture notes into<br><span style="color:#6366f1">active recall.</span>
        </h1>
        <p class="text-lg mx-auto" style="color:#64748b;line-height:1.65;max-width:32rem">
          Upload your PDFs or paste notes — Note2Recall generates smart Q&amp;A flashcards in seconds, so you study smarter, not harder.
        </p>
      </div>

      <div class="rounded-2xl overflow-hidden mb-10 surface" style="box-shadow:0 4px 24px rgba(26,39,68,0.08)">
        <div class="grid lg:grid-cols-5" style="grid-template-columns:1fr">
          <div class="lg:col-span-3 p-8 flex flex-col gap-6">
            <div>
              <p class="text-xs font-bold mb-3 uppercase tracking-wider" style="color:#94a3b8">Upload PDF</p>
              <div id="dropzone" class="rounded-xl border-2 border-dashed cursor-pointer p-8 text-center"
                   style="border-color:${landingState.dragging?'#6366f1':'#c7d2fe'};background:${landingState.dragging?'#eef2ff':'#fafbff'}">
                <input id="fileInput" type="file" accept=".pdf" class="hidden">
                ${landingState.fileName ? `
                  <div class="flex flex-col items-center gap-2">
                    <div class="rounded-xl flex items-center justify-center" style="width:48px;height:48px;background:#ecfdf5">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" fill="#10b981" opacity="0.2"/>
                        <path d="M14 2v6h6" stroke="#10b981" stroke-width="1.8" stroke-linejoin="round"/>
                        <path d="M9 15l2 2 4-4" stroke="#10b981" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                    <p class="font-semibold text-sm" style="color:#1a2744">${esc(landingState.fileName)}</p>
                    <span class="text-xs font-medium" style="color:#10b981">Ready to process</span>
                  </div>` : `
                  <div class="flex flex-col items-center gap-3">
                    <div class="rounded-2xl flex items-center justify-center" style="width:56px;height:56px;background:#eef2ff">
                      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                        <path d="M14 19V9M9 14l5-5 5 5" stroke="#6366f1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M5 21v1a2 2 0 002 2h14a2 2 0 002-2v-1" stroke="#6366f1" stroke-width="2" stroke-linecap="round"/>
                      </svg>
                    </div>
                    <div>
                      <p class="font-semibold text-sm mb-0_5" style="color:#1a2744">Drag and drop your PDF here</p>
                      <p class="text-xs" style="color:#94a3b8">or click to browse · up to 50 MB</p>
                    </div>
                    <button class="px-4 py-1_5 rounded-lg text-xs font-bold" style="background:#6366f1;color:#fff">Upload PDF</button>
                  </div>`}
              </div>
            </div>

            <div class="flex items-center gap-3">
              <div class="flex-1 h-px" style="background:#e2e5f0"></div>
              <span class="text-xs font-semibold" style="color:#94a3b8">or paste your lecture notes</span>
              <div class="flex-1 h-px" style="background:#e2e5f0"></div>
            </div>

            <textarea id="notesInput" class="rounded-xl border p-4 text-sm leading-relaxed resize-none outline-none" rows="9"
              placeholder="Paste your lecture notes here — definitions, processes, equations, and key facts work best..."
              style="border-color:#e2e5f0;color:#1a2744"></textarea>
          </div>

          <div class="lg:col-span-2 p-8 flex flex-col gap-5" style="background:#fafbff">
            <h3 class="font-bold text-base" style="color:#1a2744">Deck Settings</h3>
            <div>
              <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#94a3b8;display:block">Subject</label>
              <select class="rounded-xl border px-3 py-2_5 text-sm outline-none" style="border-color:#e2e5f0;color:#1a2744;background:#fff">
                ${["Biology","Chemistry","Physics","Mathematics","History","Economics","Psychology","Medicine"].map(s=>`<option>${s}</option>`).join("")}
              </select>
            </div>
            <div>
              <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#94a3b8;display:block">Topic</label>
              <input type="text" class="rounded-xl border px-3 py-2_5 text-sm outline-none" value="Photosynthesis" style="border-color:#e2e5f0;color:#1a2744">
            </div>
            <div>
              <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#94a3b8;display:block">Number of cards</label>
              <select class="rounded-xl border px-3 py-2_5 text-sm outline-none" style="border-color:#e2e5f0;color:#1a2744;background:#fff">
                <option>20 cards (recommended)</option>
                <option>10 cards — quick session</option>
                <option>30 cards — thorough review</option>
                <option>50 cards — comprehensive</option>
              </select>
            </div>
            <div class="rounded-xl p-4" style="background:#eef2ff">
              <p class="text-xs font-bold mb-2" style="color:#4f46e5">Generated card types</p>
              ${cardTypes.map(t=>`
                <div class="flex items-center gap-2 text-xs py-0_5" style="color:#6366f1">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M1.5 5l2.5 2.5 4.5-5" stroke="#6366f1" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  ${t}
                </div>`).join("")}
            </div>
            <div class="mt-auto">
              <button id="generateBtn" class="w-full py-3_5 rounded-xl font-bold text-sm" style="background:linear-gradient(135deg,#6366f1 0%,#7c3aed 100%);color:#fff;box-shadow:0 4px 16px rgba(99,102,241,0.35)">Generate Flashcards →</button>
              <div class="flex items-center justify-center gap-1_5 mt-3">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><rect x="1.5" y="4.5" width="9" height="6.5" rx="1" stroke="#10b981" stroke-width="1.2"/><path d="M4 4.5V3a2 2 0 014 0v1.5" stroke="#10b981" stroke-width="1.2" stroke-linecap="round"/></svg>
                <span class="text-xs" style="color:#94a3b8">Your notes stay private and secure.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 class="font-bold text-lg mb-4" style="color:#1a2744">Recent Decks</h2>
        <div class="grid sm:grid-cols-3 gap-4" style="grid-template-columns:1fr">
          ${recent.map(d => {
            const pct = Math.round((d.easy/d.n)*100);
            return `
            <button data-nav="processing" class="rounded-xl p-5 text-left surface" style="box-shadow:0 2px 8px rgba(26,39,68,0.04)">
              <div class="flex items-start justify-between mb-3">
                <div>
                  <p class="text-xs font-bold mb-0_5" style="color:#6366f1">${d.subj}</p>
                  <p class="font-bold text-sm" style="color:#1a2744">${d.topic}</p>
                </div>
                <span class="text-tiny font-semibold px-2 py-0_5 rounded-full" style="background:#f1f5f9;color:#64748b">${d.n} cards</span>
              </div>
              <div class="h-1_5 rounded-full mb-2 overflow-hidden" style="background:#f1f5f9">
                <div class="h-full rounded-full" style="width:${pct}%;background:#10b981"></div>
              </div>
              <div class="flex items-center justify-between">
                <div class="flex gap-3 text-xs">
                  <span style="color:#059669">${d.easy} easy</span>
                  <span style="color:#b45309">${d.diff} difficult</span>
                  <span style="color:#dc2626">${d.rev} revision</span>
                </div>
                <span class="text-tiny" style="color:#94a3b8">${d.age}</span>
              </div>
            </button>`;
          }).join("")}
        </div>
      </div>
    </div>
  </div>`;
}

function wireLanding() {
  const dz = document.getElementById("dropzone");
  const fi = document.getElementById("fileInput");
  if (dz && fi) {
    dz.addEventListener("click", () => fi.click());
    fi.addEventListener("change", () => { if (fi.files[0]) { landingState.fileName = fi.files[0].name; render(); } });
    dz.addEventListener("dragover", e => { e.preventDefault(); landingState.dragging = true; dz.style.borderColor = "#6366f1"; dz.style.background = "#eef2ff"; });
    dz.addEventListener("dragleave", () => { landingState.dragging = false; dz.style.borderColor = "#c7d2fe"; dz.style.background = "#fafbff"; });
    dz.addEventListener("drop", e => { e.preventDefault(); landingState.dragging = false; const f = e.dataTransfer.files[0]; if (f) { landingState.fileName = f.name; render(); } });
  }
  document.getElementById("generateBtn")?.addEventListener("click", () => setScreen("processing"));
}

// ─── Screen 2: Processing ───────────────────────────────────────────────────
let processingTimer = null;
function renderProcessing() {
  return `
  <div class="flex-1 overflow-y-auto flex items-start justify-center pt-14 px-6 pb-12" style="background:#f4f5fa">
    <div class="w-full max-w-4xl">
      <div class="text-center mb-10">
        <div class="flex justify-center mb-6">
          <div class="relative" style="width:80px;height:80px">
            <svg width="80" height="80" viewBox="0 0 80 80" style="transform:rotate(-90deg)">
              <circle cx="40" cy="40" r="34" fill="none" stroke="#e2e5f0" stroke-width="7"/>
              <circle id="progressRing" cx="40" cy="40" r="34" fill="none" stroke="url(#pg)" stroke-width="7" stroke-linecap="round"
                stroke-dasharray="${2*Math.PI*34}" stroke-dashoffset="${2*Math.PI*34}" style="transition:stroke-dashoffset .3s ease"/>
              <defs><linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs>
            </svg>
            <div class="absolute inset-0 flex items-center justify-center">
              <span id="progressPct" class="text-sm font-extrabold" style="color:#6366f1">0%</span>
            </div>
          </div>
        </div>
        <h2 id="processingTitle" class="text-2xl font-extrabold mb-2" style="color:#1a2744">Generating your flashcards…</h2>
        <p class="text-sm" style="color:#64748b">Biology · Photosynthesis · 20 cards</p>
      </div>

      <div class="grid lg:grid-cols-2 gap-5" style="grid-template-columns:1fr">
        <div class="rounded-2xl p-6 surface" style="box-shadow:0 2px 12px rgba(26,39,68,0.06)">
          <div class="mb-8">
            <div class="flex justify-between text-xs font-semibold mb-2" style="color:#94a3b8">
              <span>Processing notes</span><span id="progressLabel">0%</span>
            </div>
            <div class="h-2_5 rounded-full overflow-hidden" style="background:#e2e5f0">
              <div id="progressBar" class="h-full rounded-full" style="width:0%;background:linear-gradient(90deg,#6366f1,#7c3aed);transition:width .3s ease"></div>
            </div>
          </div>
          <div id="stepsList" class="flex flex-col gap-6"></div>
          <div id="statsPreview" class="hidden mt-8 pt-6 border-t grid grid-cols-3 gap-3 text-center"></div>
        </div>

        <div class="rounded-2xl overflow-hidden flex flex-col surface" style="box-shadow:0 2px 12px rgba(26,39,68,0.06)">
          <div class="px-5 py-3_5 border-b flex items-center gap-2 shrink-0">
            <div class="rounded-full" style="width:8px;height:8px;background:#6366f1"></div>
            <span class="text-xs font-bold uppercase tracking-wider" style="color:#64748b">Extracted lecture content</span>
          </div>
          <div id="extractedText" class="flex-1 p-5 overflow-y-auto text-xs leading-relaxed" style="max-height:360px;color:#475569;font-family:'JetBrains Mono','Fira Code',monospace;white-space:pre-wrap"></div>
        </div>
      </div>
    </div>
  </div>`;
}

function wireProcessing() {
  const steps = [
    { label: "Extracting text from PDF", sub: "Parsing document structure and layout…" },
    { label: "Identifying topics and concepts", sub: "Analysing key themes, terms, and relationships…" },
    { label: "Generating Q&A flashcards with AI", sub: "Creating question-and-answer pairs…" },
  ];
  let progress = 0, stepIdx = 0;
  const R = 34, C = 2 * Math.PI * R;

  function paintSteps() {
    document.getElementById("stepsList").innerHTML = steps.map((step, i) => {
      const done = i < stepIdx, active = i === stepIdx && progress < 100;
      const circle = done
        ? `<svg width="13" height="10" viewBox="0 0 13 10" fill="none"><path d="M1.5 5l3 3.5L11.5 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        : active
          ? `<div class="rounded-full animate-pulse" style="width:10px;height:10px;background:#fff"></div>`
          : `<div class="rounded-full" style="width:8px;height:8px;background:#cbd5e1"></div>`;
      return `
        <div class="flex items-start gap-4">
          <div class="rounded-full flex items-center justify-center shrink-0" style="width:28px;height:28px;margin-top:2px;background:${done?'#10b981':active?'#6366f1':'#f1f5f9'};box-shadow:${active?'0 0 0 4px rgba(99,102,241,0.15)':'none'}">${circle}</div>
          <div>
            <p class="font-semibold text-sm leading-snug" style="color:${done?'#059669':active?'#1a2744':'#94a3b8'}">${step.label}</p>
            ${active ? `<p class="text-xs mt-0_5" style="color:#6366f1">${step.sub}</p>` : ""}
            ${done ? `<p class="text-xs mt-0_5" style="color:#10b981">Complete</p>` : ""}
          </div>
        </div>`;
    }).join("");
  }

  paintSteps();

  processingTimer = setInterval(() => {
    if (progress >= 100) { clearInterval(processingTimer); return; }
    const speed = progress < 32 ? 1.6 : progress < 68 ? 1.0 : 0.6;
    progress = Math.min(100, progress + speed);

    document.getElementById("progressBar").style.width = progress + "%";
    document.getElementById("progressLabel").textContent = Math.round(progress) + "%";
    document.getElementById("progressPct").textContent = Math.round(progress) + "%";
    const ring = document.getElementById("progressRing");
    if (ring) ring.setAttribute("stroke-dashoffset", C * (1 - progress / 100));

    const prevStep = stepIdx;
    if (progress >= 34) stepIdx = 1;
    if (progress >= 70) stepIdx = 2;
    if (stepIdx !== prevStep) paintSteps();

    const textVisible = EXTRACTED_TEXT.slice(0, Math.round(EXTRACTED_TEXT.length * Math.min(1, progress / 75 + 0.05)));
    const box = document.getElementById("extractedText");
    if (box) box.innerHTML = esc(textVisible) + (progress < 100 ? `<span class="animate-pulse font-bold" style="color:#6366f1">▋</span>` : "");

    if (progress > 68) {
      const sp = document.getElementById("statsPreview");
      sp.classList.remove("hidden");
      sp.innerHTML = [["20","Cards"],["6","Topics"],["3","Difficulty levels"]].map(([n,l])=>`
        <div><p class="text-2xl font-extrabold" style="color:#6366f1">${n}</p><p class="text-xs mt-0_5" style="color:#94a3b8">${l}</p></div>`).join("");
    }

    if (progress >= 100) {
      document.getElementById("processingTitle").textContent = "All done! Redirecting…";
      setTimeout(() => setScreen("deck"), 800);
    }
  }, 55);
}

// ─── Screen 3: Deck ─────────────────────────────────────────────────────────
function getFilteredCards() {
  return state.cards.filter(c => {
    if (deckState.filter === "easy" && c.difficulty !== "easy") return false;
    if (deckState.filter === "difficult" && c.difficulty !== "difficult") return false;
    if (deckState.filter === "revision" && c.difficulty !== "revision") return false;
    if (deckState.search && !c.question.toLowerCase().includes(deckState.search.toLowerCase()) && !c.topic.toLowerCase().includes(deckState.search.toLowerCase())) return false;
    return true;
  });
}

function renderDeck() {
  const filtered = getFilteredCards();
  if (deckState.idx > filtered.length - 1) deckState.idx = Math.max(0, filtered.length - 1);
  const card = filtered[deckState.idx] ?? null;
  const topicCounts = TOPICS.map(t => ({ t, n: state.cards.filter(c => c.topic === t).length })).filter(x => x.n > 0);

  const filters = [
    { key: "all", label: "All cards", count: state.cards.length },
    { key: "easy", label: "Easy", count: state.cards.filter(c=>c.difficulty==="easy").length },
    { key: "difficult", label: "Difficult", count: state.cards.filter(c=>c.difficulty==="difficult").length },
    { key: "revision", label: "Need Revision", count: state.cards.filter(c=>c.difficulty==="revision").length },
  ];

  return `
  <div class="flex overflow-hidden" style="height:calc(100vh - 64px);background:#f4f5fa">
    <aside class="w-56 shrink-0 flex flex-col border-r overflow-y-auto" style="background:#fff">
      <div class="p-5 border-b">
        <div class="rounded-xl flex items-center justify-center text-white font-bold text-sm mb-3" style="width:36px;height:36px;background:linear-gradient(135deg,#6366f1,#7c3aed)">B</div>
        <h2 class="font-extrabold text-sm leading-tight mb-0_5" style="color:#1a2744">Photosynthesis</h2>
        <p class="text-xs" style="color:#94a3b8">Biology · ${state.cards.length} cards</p>
        <p class="text-xs mt-0_5" style="color:#94a3b8">Updated today</p>
      </div>
      <div class="px-4 py-3 border-b">
        <div class="flex items-center gap-2 rounded-lg px-3 py-2" style="background:#f4f5fa;border:1px solid #e2e5f0">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="5" cy="5" r="3.5" stroke="#94a3b8" stroke-width="1.2"/><path d="M8 8l2.5 2.5" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/></svg>
          <input id="deckSearch" type="text" class="flex-1 bg-transparent text-xs outline-none" placeholder="Search cards…" value="${esc(deckState.search)}" style="color:#1a2744;border:none">
        </div>
      </div>
      <div class="px-4 py-3 border-b">
        <p class="text-tiny font-extrabold uppercase tracking-widest mb-2" style="color:#94a3b8">Filter</p>
        ${filters.map(f => `
          <button data-filter="${f.key}" class="w-full flex items-center justify-between px-2_5 py-1_5 rounded-lg mb-0_5 text-xs font-semibold"
            style="background:${deckState.filter===f.key?'#eef2ff':'transparent'};color:${deckState.filter===f.key?'#6366f1':'#64748b'}">
            <span>${f.label}</span>
            <span class="text-tiny font-bold px-1_5 py-0_5 rounded-full" style="background:${deckState.filter===f.key?'#c7d2fe':'#f1f5f9'};color:${deckState.filter===f.key?'#6366f1':'#94a3b8'}">${f.count}</span>
          </button>`).join("")}
      </div>
      <div class="px-4 py-3">
        <p class="text-tiny font-extrabold uppercase tracking-widest mb-2" style="color:#94a3b8">Topics</p>
        ${topicCounts.map(({t,n}) => `
          <button data-topic="${esc(t)}" class="w-full flex items-center justify-between px-2_5 py-1_5 rounded-lg text-xs" style="color:#64748b">
            <span class="truncate text-left">${t}</span><span class="text-tiny ml-1 shrink-0" style="color:#94a3b8">${n}</span>
          </button>`).join("")}
      </div>
    </aside>

    <div class="flex-1 flex flex-col overflow-hidden">
      <div class="flex items-center justify-between px-6 py-3_5 border-b shrink-0" style="background:#fff">
        <div class="flex items-center gap-3">
          <span class="text-sm font-semibold" style="color:#64748b">Card <span class="font-extrabold" style="color:#1a2744">${filtered.length?deckState.idx+1:0}</span> of <span class="font-extrabold" style="color:#1a2744">${filtered.length}</span></span>
          ${card ? badgeHTML(card.difficulty) : ""}
          ${card ? topicPillHTML(card.topic) : ""}
        </div>
        <div class="flex items-center gap-2">
          <button data-nav="edit" class="flex items-center gap-1_5 px-3 py-1_5 rounded-lg text-xs font-bold" style="background:#f1f5f9;color:#64748b">Edit Deck</button>
          <button data-nav="landing" class="flex items-center gap-1_5 px-3 py-1_5 rounded-lg text-xs font-bold" style="background:#fff1f2;color:#dc2626">Delete Deck</button>
          <button data-nav="edit" class="flex items-center gap-1_5 px-3_5 py-1_5 rounded-lg text-xs font-bold" style="background:#6366f1;color:#fff">+ Add Card</button>
        </div>
      </div>

      <div class="flex-1 flex flex-col items-center justify-center px-6 py-8 gap-6 overflow-y-auto">
        ${!card ? `
          <div class="text-center">
            <p class="text-lg font-bold mb-2" style="color:#1a2744">No cards match</p>
            <p class="text-sm" style="color:#94a3b8">Try a different filter or clear the search.</p>
          </div>` : `
          <div class="w-full max-w-2xl">
            <div class="h-1_5 rounded-full overflow-hidden" style="background:#e2e5f0">
              <div class="h-full rounded-full" style="width:${((deckState.idx+1)/filtered.length)*100}%;background:linear-gradient(90deg,#6366f1,#7c3aed);transition:width .3s ease"></div>
            </div>
          </div>

          <div class="flip-scene w-full max-w-2xl" style="height:300px">
            <div id="flipInner" class="flip-inner ${deckState.flipped?'flipped':''}" style="cursor:pointer">
              <div class="flip-face flex flex-col" style="background:#fff;border:1px solid #e2e5f0;box-shadow:0 8px 32px rgba(26,39,68,0.10)">
                <div class="flex items-center justify-between px-7 pt-6 mb-auto">
                  ${topicPillHTML(card.topic)}
                  <span class="text-xs font-semibold" style="color:#94a3b8">Question</span>
                </div>
                <div class="flex-1 flex items-center justify-center px-10 py-4">
                  <p class="text-center text-xl font-bold leading-relaxed" style="color:#1a2744">${esc(card.question)}</p>
                </div>
                <div class="px-7 pb-5 flex items-center justify-center gap-1_5">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2.5C4.5 2.5 2.5 4.5 2.5 7S4.5 11.5 7 11.5 11.5 9.5 11.5 7 9.5 2.5 7 2.5z" stroke="#c7d2fe" stroke-width="1.2"/><path d="M7 9V7M7 5h.01" stroke="#c7d2fe" stroke-width="1.2" stroke-linecap="round"/></svg>
                  <span class="text-xs font-medium" style="color:#c7d2fe">Click card to reveal answer</span>
                </div>
              </div>
              <div class="flip-face flip-back flex flex-col" style="background:linear-gradient(145deg,#eef2ff 0%,#f5f3ff 100%);border:1px solid #c7d2fe;box-shadow:0 8px 32px rgba(99,102,241,0.14)">
                <div class="flex items-center justify-between px-7 pt-6">
                  ${topicPillHTML(card.topic)}
                  <span class="text-xs font-semibold" style="color:#7c3aed">Answer</span>
                </div>
                <div class="flex-1 flex items-center justify-center px-10 py-4">
                  <p class="text-center text-lg leading-relaxed font-semibold" style="color:#1a2744">${esc(card.answer)}</p>
                </div>
                <div class="px-7 pb-5 flex items-center justify-center">
                  <span class="text-xs font-medium" style="color:#a5b4fc">Click to see question again</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <button id="prevBtn" ${deckState.idx===0?'disabled':''} class="px-5 py-2_5 rounded-xl text-sm font-bold" style="background:#fff;border:1.5px solid #e2e5f0;color:#64748b">← Prev</button>
            <button id="flipBtn" class="px-7 py-2_5 rounded-xl text-sm font-bold" style="background:linear-gradient(135deg,#6366f1,#7c3aed);color:#fff;box-shadow:0 4px 14px rgba(99,102,241,0.32)">↻ Flip Card</button>
            <button id="nextBtn" ${deckState.idx===filtered.length-1?'disabled':''} class="px-5 py-2_5 rounded-xl text-sm font-bold" style="background:#fff;border:1.5px solid #e2e5f0;color:#64748b">Next →</button>
          </div>

          ${deckState.flipped ? `
          <div class="flex flex-col items-center gap-3">
            <p class="text-xs font-semibold" style="color:#94a3b8">How well did you know this?</p>
            <div class="flex gap-3">
              <button data-rate="easy" class="flex items-center gap-1_5 px-4 py-2 rounded-xl text-xs font-bold" style="background:#ecfdf5;color:#059669;border:1.5px solid #6ee7b7"><span>✓</span> Easy</button>
              <button data-rate="difficult" class="flex items-center gap-1_5 px-4 py-2 rounded-xl text-xs font-bold" style="background:#fffbeb;color:#b45309;border:1.5px solid #fcd34d"><span>~</span> Difficult</button>
              <button data-rate="revision" class="flex items-center gap-1_5 px-4 py-2 rounded-xl text-xs font-bold" style="background:#fff1f2;color:#dc2626;border:1.5px solid #fca5a5"><span>!</span> Need Revision</button>
            </div>
          </div>` : ""}

          <p class="text-xs font-medium" style="color:#d1d5db">💡 Swipe left/right to navigate on mobile</p>
        `}
      </div>
    </div>
  </div>`;
}

function wireDeck() {
  document.getElementById("deckSearch")?.addEventListener("input", e => { deckState.search = e.target.value; deckState.idx = 0; deckState.flipped = false; render(); });
  document.querySelectorAll("[data-filter]").forEach(b => b.addEventListener("click", () => { deckState.filter = b.dataset.filter; deckState.idx = 0; deckState.flipped = false; render(); }));
  document.querySelectorAll("[data-topic]").forEach(b => b.addEventListener("click", () => { deckState.search = b.dataset.topic; deckState.idx = 0; deckState.flipped = false; render(); }));
  document.getElementById("flipInner")?.addEventListener("click", () => { deckState.flipped = !deckState.flipped; render(); });
  document.getElementById("flipBtn")?.addEventListener("click", () => { deckState.flipped = !deckState.flipped; render(); });
  document.getElementById("prevBtn")?.addEventListener("click", () => { deckState.flipped = false; deckState.idx = Math.max(0, deckState.idx - 1); render(); });
  document.getElementById("nextBtn")?.addEventListener("click", () => {
    deckState.flipped = false;
    const max = getFilteredCards().length - 1;
    deckState.idx = Math.min(max, deckState.idx + 1);
    render();
  });
  document.querySelectorAll("[data-rate]").forEach(b => b.addEventListener("click", () => {
    const filtered = getFilteredCards();
    const card = filtered[deckState.idx];
    if (card) {
      const target = state.cards.find(c => c.id === card.id);
      if (target) target.difficulty = b.dataset.rate;
    }
    deckState.flipped = false;
    const max = getFilteredCards().length - 1;
    deckState.idx = Math.min(max, deckState.idx + 1);
    render();
  }));
}

// ─── Screen 4: Edit ─────────────────────────────────────────────────────────
function renderEdit() {
  const shown = state.cards.filter(c => !editState.search ||
    c.question.toLowerCase().includes(editState.search.toLowerCase()) ||
    c.topic.toLowerCase().includes(editState.search.toLowerCase()));

  const diffCounts = ["easy","difficult","revision","unrated"].map(d => ({ d, cfg: DIFF_CFG[d], n: state.cards.filter(c=>c.difficulty===d).length }));

  return `
  <div class="flex-1 overflow-y-auto px-6 py-8" style="background:#f4f5fa">
    <div class="max-w-5xl mx-auto">
      <div class="flex items-start justify-between mb-7">
        <div>
          <h1 class="text-2xl font-extrabold mb-1" style="color:#1a2744">Edit Flashcards</h1>
          <p class="text-sm" style="color:#64748b">Biology · Photosynthesis · ${state.cards.length} cards</p>
        </div>
        <button id="addCardBtn" class="flex items-center gap-2 px-5 py-2_5 rounded-xl text-sm font-bold shrink-0" style="background:linear-gradient(135deg,#6366f1,#7c3aed);color:#fff;box-shadow:0 4px 14px rgba(99,102,241,0.32)">+ Add Flashcard</button>
      </div>

      <div class="flex flex-wrap items-center gap-3 mb-5">
        <div class="flex items-center gap-2 rounded-xl px-3 py-2_5 surface" style="min-width:220px">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="6" cy="6" r="4" stroke="#94a3b8" stroke-width="1.4"/><path d="M9.5 9.5L12 12" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round"/></svg>
          <input id="editSearch" type="text" class="flex-1 bg-transparent text-sm outline-none" placeholder="Search cards…" value="${esc(editState.search)}" style="color:#1a2744;border:none">
        </div>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          ${diffCounts.map(({d,cfg,n}) => `<span class="px-2_5 py-1 rounded-full font-semibold" style="background:${cfg.bg};color:${cfg.color};border:1px solid ${cfg.border}">${n} ${cfg.label}</span>`).join("")}
        </div>
      </div>

      <div class="rounded-2xl overflow-hidden surface" style="box-shadow:0 2px 12px rgba(26,39,68,0.06)">
        <table class="w-full">
          <thead>
            <tr style="border-bottom:1px solid #e2e5f0">
              <th class="px-5 py-3_5 text-xs font-extrabold uppercase tracking-wider" style="color:#94a3b8">#</th>
              <th class="px-5 py-3_5 text-xs font-extrabold uppercase tracking-wider" style="color:#94a3b8">Question</th>
              <th class="px-5 py-3_5 text-xs font-extrabold uppercase tracking-wider md:table-cell" style="color:#94a3b8;display:none">Answer preview</th>
              <th class="px-5 py-3_5 text-xs font-extrabold uppercase tracking-wider lg:table-cell" style="color:#94a3b8;display:none">Topic</th>
              <th class="px-5 py-3_5 text-xs font-extrabold uppercase tracking-wider" style="color:#94a3b8">Difficulty</th>
              <th class="px-5 py-3_5 text-xs font-extrabold uppercase tracking-wider" style="color:#94a3b8">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${shown.map((c,i) => `
              <tr style="border-bottom:1px solid #f4f5fa">
                <td class="px-5 py-4 text-xs font-semibold" style="color:#94a3b8;width:44px">${i+1}</td>
                <td class="px-5 py-4 text-sm font-semibold" style="color:#1a2744;max-width:240px"><p class="truncate">${esc(c.question)}</p></td>
                <td class="px-5 py-4 text-sm md:table-cell" style="color:#64748b;max-width:240px;display:none"><p class="truncate">${esc(c.answer)}</p></td>
                <td class="px-5 py-4 lg:table-cell" style="display:none">${topicPillHTML(c.topic)}</td>
                <td class="px-5 py-4">${badgeHTML(c.difficulty)}</td>
                <td class="px-5 py-4">
                  <div class="flex items-center justify-end gap-2">
                    <button data-edit="${c.id}" class="px-3 py-1_5 rounded-lg text-xs font-bold" style="background:#eef2ff;color:#6366f1">Edit</button>
                    ${editState.confirmDel === c.id
                      ? `<button data-del="${c.id}" class="px-3 py-1_5 rounded-lg text-xs font-bold" style="background:#ef4444;color:#fff">Confirm delete</button>`
                      : `<button data-confirmdel="${c.id}" class="px-3 py-1_5 rounded-lg text-xs font-bold" style="background:#fff1f2;color:#dc2626">Delete</button>`}
                  </div>
                </td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    ${editState.editCard ? renderEditModal() : ""}
  </div>`;
}

function renderEditModal() {
  const f = editState.form;
  const valid = f.question.trim() && f.answer.trim();
  return `
  <div id="modalBackdrop" class="fixed inset-0 z-50 flex items-center justify-center p-4" style="background:rgba(15,23,42,0.48);backdrop-filter:blur(4px)">
    <div class="w-full max-w-lg rounded-2xl overflow-hidden" style="background:#fff;box-shadow:0 24px 64px rgba(26,39,68,0.2)">
      <div class="flex items-center justify-between px-6 py-4 border-b">
        <h3 class="font-extrabold text-base" style="color:#1a2744">${editState.isNew ? "Add New Flashcard" : "Edit Flashcard"}</h3>
        <button id="closeModal" class="rounded-lg flex items-center justify-center text-sm font-bold" style="width:28px;height:28px;background:#f1f5f9;color:#64748b">✕</button>
      </div>
      <div class="p-6 flex flex-col gap-4">
        <div>
          <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#64748b;display:block">Question *</label>
          <textarea id="formQuestion" class="rounded-xl border p-3 text-sm leading-relaxed resize-none outline-none" rows="3" placeholder="Enter the question…" style="border-color:#e2e5f0;color:#1a2744">${esc(f.question)}</textarea>
        </div>
        <div>
          <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#64748b;display:block">Answer *</label>
          <textarea id="formAnswer" class="rounded-xl border p-3 text-sm leading-relaxed resize-none outline-none" rows="4" placeholder="Enter the answer…" style="border-color:#e2e5f0;color:#1a2744">${esc(f.answer)}</textarea>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#64748b;display:block">Subject / Topic</label>
            <select id="formTopic" class="rounded-xl border px-3 py-2_5 text-sm outline-none" style="border-color:#e2e5f0;color:#1a2744;background:#fff">
              ${TOPICS.map(t => `<option ${t===f.topic?'selected':''}>${t}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="font-bold mb-1_5 uppercase tracking-wider text-xs" style="color:#64748b;display:block">Difficulty</label>
            <select id="formDifficulty" class="rounded-xl border px-3 py-2_5 text-sm outline-none" style="border-color:#e2e5f0;color:#1a2744;background:#fff">
              <option value="unrated" ${f.difficulty==='unrated'?'selected':''}>Unrated</option>
              <option value="easy" ${f.difficulty==='easy'?'selected':''}>Easy</option>
              <option value="difficult" ${f.difficulty==='difficult'?'selected':''}>Difficult</option>
              <option value="revision" ${f.difficulty==='revision'?'selected':''}>Need Revision</option>
            </select>
          </div>
        </div>
        <div class="flex gap-3 pt-1">
          <button id="cancelModal" class="flex-1 py-2_5 rounded-xl text-sm font-bold" style="background:#f1f5f9;color:#64748b">Cancel</button>
          <button id="saveModal" ${valid?'':'disabled'} class="flex-1 py-2_5 rounded-xl text-sm font-bold" style="background:linear-gradient(135deg,#6366f1,#7c3aed);color:#fff;box-shadow:0 4px 12px rgba(99,102,241,0.28)">Save Changes</button>
        </div>
      </div>
    </div>
  </div>`;
}

function wireEdit() {
  document.getElementById("editSearch")?.addEventListener("input", e => { editState.search = e.target.value; render(); });
  document.getElementById("addCardBtn")?.addEventListener("click", () => {
    editState.editCard = { id: -1 };
    editState.isNew = true;
    editState.form = { question: "", answer: "", topic: "Overview", difficulty: "unrated" };
    render();
  });
  document.querySelectorAll("[data-edit]").forEach(b => b.addEventListener("click", () => {
    const c = state.cards.find(c => c.id === Number(b.dataset.edit));
    if (!c) return;
    editState.editCard = c;
    editState.isNew = false;
    editState.form = { question: c.question, answer: c.answer, topic: c.topic, difficulty: c.difficulty };
    render();
  }));
  document.querySelectorAll("[data-confirmdel]").forEach(b => b.addEventListener("click", () => { editState.confirmDel = Number(b.dataset.confirmdel); render(); }));
  document.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    const id = Number(b.dataset.del);
    state.cards = state.cards.filter(c => c.id !== id);
    editState.confirmDel = null;
    render();
  }));

  // modal wiring
  const backdrop = document.getElementById("modalBackdrop");
  backdrop?.addEventListener("click", e => { if (e.target === backdrop) { editState.editCard = null; render(); } });
  document.getElementById("closeModal")?.addEventListener("click", () => { editState.editCard = null; render(); });
  document.getElementById("cancelModal")?.addEventListener("click", () => { editState.editCard = null; render(); });

  const fq = document.getElementById("formQuestion");
  const fa = document.getElementById("formAnswer");
  const ft = document.getElementById("formTopic");
  const fd = document.getElementById("formDifficulty");
  const saveBtn = document.getElementById("saveModal");

  function syncSaveState() {
    editState.form.question = fq.value;
    editState.form.answer = fa.value;
    editState.form.topic = ft.value;
    editState.form.difficulty = fd.value;
    if (saveBtn) saveBtn.disabled = !(fq.value.trim() && fa.value.trim());
  }
  fq?.addEventListener("input", syncSaveState);
  fa?.addEventListener("input", syncSaveState);
  ft?.addEventListener("change", syncSaveState);
  fd?.addEventListener("change", syncSaveState);

  saveBtn?.addEventListener("click", () => {
    const f = editState.form;
    if (!f.question.trim() || !f.answer.trim()) return;
    if (editState.isNew) {
      state.cards.push({ id: Date.now(), ...f });
    } else if (editState.editCard) {
      const target = state.cards.find(c => c.id === editState.editCard.id);
      if (target) Object.assign(target, f);
    }
    editState.editCard = null;
    render();
  });
}

// ─── Screen 5: Dashboard ────────────────────────────────────────────────────
function renderDashboard() {
  const cards = state.cards;
  const total = cards.length;
  const easy = cards.filter(c=>c.difficulty==="easy").length;
  const difficult = cards.filter(c=>c.difficulty==="difficult").length;
  const revision = cards.filter(c=>c.difficulty==="revision").length;
  const unrated = cards.filter(c=>c.difficulty==="unrated").length;
  const revQueue = cards.filter(c=>c.difficulty==="revision");

  const topicStats = TOPICS.map(t => {
    const tc = cards.filter(c=>c.topic===t);
    if (!tc.length) return null;
    const e = tc.filter(c=>c.difficulty==="easy").length;
    return { t, total: tc.length, easy: e, pct: Math.round((e/tc.length)*100) };
  }).filter(Boolean);

  const stat = (label, value, color, bg, icon) => `
    <div class="rounded-2xl p-5 surface" style="box-shadow:0 2px 8px rgba(26,39,68,0.05)">
      <div class="rounded-xl flex items-center justify-center text-xl font-bold mb-3" style="width:40px;height:40px;background:${bg};color:${color}">${icon}</div>
      <p class="text-3xl font-extrabold" style="color:${color}">${value}</p>
      <p class="text-xs font-semibold mt-0_5" style="color:#94a3b8">${label}</p>
    </div>`;

  return `
  <div class="flex-1 overflow-y-auto px-6 py-8" style="background:#f4f5fa">
    <div class="max-w-5xl mx-auto">
      <div class="flex items-start justify-between mb-8">
        <div>
          <h1 class="text-2xl font-extrabold mb-1" style="color:#1a2744">Revision Dashboard</h1>
          <p class="text-sm" style="color:#64748b">Biology · Photosynthesis · Last studied today</p>
        </div>
        <button data-nav="deck" class="flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold shrink-0" style="background:linear-gradient(135deg,#6366f1,#7c3aed);color:#fff;box-shadow:0 4px 16px rgba(99,102,241,0.36)">▶ Start Revision Session</button>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        ${stat("Total Cards", total, "#6366f1", "#eef2ff", "▤")}
        ${stat("Easy", easy, "#059669", "#ecfdf5", "✓")}
        ${stat("Difficult", difficult, "#b45309", "#fffbeb", "∼")}
        ${stat("Need Revision", revision, "#dc2626", "#fff1f2", "!")}
      </div>

      <div class="rounded-2xl p-6 mb-7 surface" style="box-shadow:0 2px 8px rgba(26,39,68,0.05)">
        <div class="flex items-center justify-between mb-4">
          <h2 class="font-extrabold text-base" style="color:#1a2744">Overall Mastery</h2>
          <span class="text-sm font-bold" style="color:#6366f1">${total ? Math.round((easy/total)*100) : 0}% confident</span>
        </div>
        <div class="flex gap-1 rounded-full overflow-hidden mb-3" style="height:16px">
          <div style="width:${total?(easy/total)*100:0}%;background:#10b981;transition:width .5s ease"></div>
          <div style="width:${total?(difficult/total)*100:0}%;background:#f59e0b;transition:width .5s ease"></div>
          <div style="width:${total?(revision/total)*100:0}%;background:#ef4444;transition:width .5s ease"></div>
          <div style="width:${total?(unrated/total)*100:0}%;background:#e2e8f0;transition:width .5s ease"></div>
        </div>
        <div class="flex flex-wrap gap-4 text-xs">
          ${[["Easy",easy,"#059669","#10b981"],["Difficult",difficult,"#b45309","#f59e0b"],["Need Revision",revision,"#dc2626","#ef4444"],["Unrated",unrated,"#94a3b8","#e2e8f0"]].map(([label,v,color,dot]) => `
            <span class="flex items-center gap-1_5 font-semibold" style="color:${color}">
              <span class="rounded-full" style="width:10px;height:10px;background:${dot}"></span>
              ${label} — ${total ? Math.round((v/total)*100) : 0}%
            </span>`).join("")}
        </div>
      </div>

      <div class="grid lg:grid-cols-2 gap-6" style="grid-template-columns:1fr">
        <div class="rounded-2xl overflow-hidden surface" style="box-shadow:0 2px 8px rgba(26,39,68,0.05)">
          <div class="flex items-center justify-between px-5 py-4 border-b">
            <h2 class="font-extrabold text-sm" style="color:#1a2744">Revision Queue</h2>
            <span class="text-xs font-bold px-2_5 py-0_5 rounded-full" style="background:#fff1f2;color:#dc2626">${revQueue.length} cards</span>
          </div>
          <div class="divide-y">
            ${revQueue.length === 0 ? `<p class="px-5 py-10 text-sm text-center font-medium" style="color:#94a3b8">No cards need revision. Great work! 🎉</p>` :
              revQueue.map(c => `
                <div class="flex items-start gap-3 px-5 py-3_5">
                  <div class="rounded-full shrink-0" style="width:8px;height:8px;margin-top:6px;background:#ef4444"></div>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-semibold truncate" style="color:#1a2744">${esc(c.question)}</p>
                    <p class="text-xs mt-0_5" style="color:#94a3b8">${c.topic}</p>
                  </div>
                </div>`).join("")}
          </div>
          ${revQueue.length > 0 ? `
            <div class="px-5 py-3_5 border-t">
              <button data-nav="deck" class="w-full py-2_5 rounded-xl text-xs font-bold" style="background:#fff1f2;color:#dc2626">Review Revision Cards →</button>
            </div>` : ""}
        </div>

        <div class="rounded-2xl overflow-hidden surface" style="box-shadow:0 2px 8px rgba(26,39,68,0.05)">
          <div class="px-5 py-4 border-b">
            <h2 class="font-extrabold text-sm" style="color:#1a2744">Topic Performance</h2>
            <p class="text-xs mt-0_5" style="color:#94a3b8">% of cards marked Easy per topic</p>
          </div>
          <div class="p-5 flex flex-col gap-5">
            ${topicStats.map(({t,total:nt,easy:e,pct}) => `
              <div>
                <div class="flex items-center justify-between mb-1_5">
                  <span class="text-sm font-semibold" style="color:#1a2744">${t}</span>
                  <span class="text-xs font-bold" style="color:${pct>=70?'#059669':pct>=40?'#b45309':'#dc2626'}">${e}/${nt} · ${pct}%</span>
                </div>
                <div class="h-2 rounded-full overflow-hidden" style="background:#f1f5f9">
                  <div class="h-full rounded-full" style="width:${pct}%;background:${pct>=70?'#10b981':pct>=40?'#f59e0b':'#ef4444'};transition:width .6s ease"></div>
                </div>
              </div>`).join("")}
          </div>
        </div>
      </div>

      <div class="mt-6 rounded-2xl p-5 flex items-center gap-5" style="background:linear-gradient(135deg,#eef2ff 0%,#f5f3ff 100%);border:1px solid #c7d2fe">
        <div class="rounded-2xl flex items-center justify-center text-2xl shrink-0" style="width:48px;height:48px;background:#fff">🔥</div>
        <div class="flex-1 min-w-0">
          <p class="font-extrabold text-sm" style="color:#4f46e5">5-day study streak</p>
          <p class="text-xs mt-0_5" style="color:#7c3aed">You studied 47 cards this week — top 10% of Note2Recall learners!</p>
        </div>
        <button data-nav="deck" class="px-4 py-2 rounded-xl text-xs font-bold shrink-0" style="background:#6366f1;color:#fff">Keep going →</button>
      </div>
    </div>
  </div>`;
}

// ─── Router / render ────────────────────────────────────────────────────────
function render() {
  if (processingTimer) { clearInterval(processingTimer); processingTimer = null; }

  document.getElementById("nav").innerHTML = renderNav();
  const main = document.getElementById("main");

  switch (state.screen) {
    case "landing": main.innerHTML = renderLanding(); wireLanding(); break;
    case "processing": main.innerHTML = renderProcessing(); wireProcessing(); break;
    case "deck": main.innerHTML = renderDeck(); wireDeck(); break;
    case "edit": main.innerHTML = renderEdit(); wireEdit(); break;
    case "dashboard": main.innerHTML = renderDashboard(); break;
  }

  document.querySelectorAll("[data-nav]").forEach(b => b.addEventListener("click", () => setScreen(b.dataset.nav)));
}

render();
