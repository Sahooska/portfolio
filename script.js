/* =========================================================================
   1. PORTFOLIO DATA (Easy to customize anytime)
   ========================================================================= */
const SHOWREEL_VIDEO_FILE = "kubota-puja-reel.mp4";

const REEL_CHAPTERS = [
  { id: 0, title: "01 · Temple Walk & Hook", start: 0, end: 17 },
  { id: 1, title: "02 · Kumkum & Puja Ritual", start: 17, end: 36 },
  { id: 2, title: "03 · Driver Seat Meme Beat", start: 36, end: 54 },
  { id: 3, title: "04 · Highway Tractor Outro", start: 54, end: 62 }
];

const PROJECTS = [
  {
    id: "kubota-delivery-reel",
    title: "Harvest King Pro — Delivery & Puja Reel",
    category: "Reels & Shorts",
    vibe: "Storytelling · Beat-Synced & Meme Cut",
    turnaround: "24h Turnaround",
    tools: ["CapCut", "SFX & Meme Timing", "Color & Beat Sync"],
    bookingType: "Reels & Shorts Edit",
    videoSrc: SHOWREEL_VIDEO_FILE,
    summary:
      "Vertical 9:16 celebration reel capturing a new Kubota Harvest King Pro delivery, family puja rituals, comic driver-seat gag, and highway transport.",
    pacing:
      "Motion-blur hook into shutter-synced reveals, rhythmic beat flashes, and a mid-reel comedic pattern interrupt.",
    color:
      "Warm golden highlights, light-leak flares, and boosted orange/red saturation so the machine and kumkum pop.",
    sound:
      "Upbeat rhythmic track layered with camera shutter clicks, whooshes, and viral meme SFX.",
    artwork: `
      <video src="${SHOWREEL_VIDEO_FILE}#t=0.5" muted autoplay loop playsinline preload="metadata"
        style="width:100%; height:100%; object-fit:cover; display:block;"></video>`
  },
  {
    id: "velocity-drift",
    title: "Night Runner — Automotive Cinematic",
    category: "Cinematic & Edits",
    vibe: "High-Octane · Anamorphic",
    turnaround: "48h Turnaround",
    tools: ["CapCut", "Color & Sound Polish"],
    bookingType: "Cinematic Video / Montage",
    summary:
      "Widescreen 2.39:1 night street edit featuring optical speed ramps, engine-rev sound layering, and neon cyan/amber contrast.",
    pacing:
      "Rhythmic micro-cuts synced to 128 BPM bass hits with clean ramp-in/ramp-out motion blur.",
    color:
      "Deep crushed obsidian blacks, electric-cyan street reflections, and fiery amber tail-light glow.",
    sound:
      "Custom exhaust foley blended with sub-bass impacts and cinematic risers.",
    artwork: `
      <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#07090D"/>
            <stop offset="60%" stop-color="#0E1B24"/>
            <stop offset="100%" stop-color="#1E130B"/>
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#g2)"/>
        <rect y="0" width="400" height="26" fill="#030406"/>
        <rect y="224" width="400" height="26" fill="#030406"/>
        <ellipse cx="120" cy="145" rx="85" ry="26" fill="#22D3EE" opacity="0.22"/>
        <ellipse cx="290" cy="142" rx="95" ry="28" fill="#F59E0B" opacity="0.28"/>
        <path d="M55 158 L115 122 L245 118 L335 148 L345 168 L50 168 Z" fill="#10151D" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
        <circle cx="115" cy="168" r="18" fill="#07090C" stroke="#22D3EE" stroke-width="2"/>
        <circle cx="290" cy="168" r="18" fill="#07090C" stroke="#FBBF24" stroke-width="2"/>
        <line x1="20" y1="146" x2="380" y2="146" stroke="rgba(34,211,238,0.45)" stroke-width="1.2"/>
        <text x="200" y="75" text-anchor="middle" fill="#F8FAFC" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="18" letter-spacing="3">2.39:1 SCOPE</text>
      </svg>`
  },
  {
    id: "creator-drop-04",
    title: "Creator Hook Lab — Talking Head & B-Roll",
    category: "Reels & Shorts",
    vibe: "Punchy · High-Retention",
    turnaround: "24h Turnaround",
    tools: ["CapCut", "Canva", "AI Visuals"],
    bookingType: "Reels & Shorts Edit",
    summary:
      "Retention-engineered creator short combining crisp jump cuts, animated keyword captions, AI cutout overlays, and tactile pop SFX.",
    pacing:
      "Pattern-interrupt visual switch every 2.2 seconds to maximize 3-second hold and watch-through.",
    color:
      "Clean neutral skin tone balance with subtle backdrop vignette for subject separation.",
    sound:
      "Dialogue loudness normalized (-14 LUFS) with subtle pop/click UI accents.",
    artwork: `
      <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="250" fill="#0D1117"/>
        <circle cx="310" cy="60" r="90" fill="#06B6D4" opacity="0.16"/>
        <circle cx="90" cy="200" r="85" fill="#F59E0B" opacity="0.14"/>
        <rect x="44" y="42" width="190" height="44" rx="10" fill="#161D27" stroke="#22D3EE" stroke-opacity="0.5"/>
        <text x="62" y="69" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">0.0s HOOK LOCKED</text>
        <rect x="84" y="104" width="248" height="52" rx="12" fill="rgba(245,158,11,0.16)" stroke="#FBBF24" stroke-opacity="0.7"/>
        <text x="208" y="136" text-anchor="middle" fill="#FBBF24" font-family="Space Grotesk, sans-serif" font-size="20" font-weight="700">KINETIC CAPTIONS</text>
        <rect x="58" y="174" width="210" height="34" rx="8" fill="#161D27" stroke="rgba(255,255,255,0.14)"/>
        <rect x="72" y="187" width="110" height="8" rx="4" fill="#38BDF8"/>
        <rect x="190" y="187" width="60" height="8" rx="4" fill="#F59E0B"/>
      </svg>`
  },
  {
    id: "midnight-odyssey",
    title: "Midnight Odyssey — Event Key Art Poster",
    category: "Posters & Visuals",
    vibe: "Editorial · Bold Typography",
    turnaround: "24h Turnaround",
    tools: ["Canva", "AI Visuals", "Color & Sound Polish"],
    bookingType: "Poster / Thumbnail Design",
    summary:
      "Dark editorial key-art poster crafted for a live music & creator showcase, blending rim-lit focal artwork with Swiss-inspired type grid.",
    pacing:
      "Instant 3-layer visual hierarchy: hero silhouette → display title → event metadata.",
    color:
      "Obsidian matte backdrop, glowing electric-cyan aura, and warm gold foil accents.",
    sound:
      "Static visual deliverable exported in 4K print-ready & Instagram 4:5 carousel ratios.",
    artwork: `
      <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="250" fill="#090B0F"/>
        <circle cx="200" cy="115" r="76" fill="none" stroke="#F59E0B" stroke-width="2" stroke-opacity="0.65"/>
        <circle cx="200" cy="115" r="56" fill="#22D3EE" fill-opacity="0.12" stroke="#22D3EE" stroke-opacity="0.45"/>
        <text x="200" y="114" text-anchor="middle" fill="#F8FAFC" font-family="Space Grotesk, sans-serif" font-size="26" font-weight="700" letter-spacing="4">ODYSSEY</text>
        <text x="200" y="136" text-anchor="middle" fill="#FBBF24" font-family="JetBrains Mono, monospace" font-size="10" letter-spacing="3">LIMITED VISUAL DROP</text>
        <line x1="50" y1="210" x2="350" y2="210" stroke="rgba(255,255,255,0.16)"/>
        <text x="50" y="228" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9">4:5 IG FEED · 300 DPI</text>
        <text x="350" y="228" text-anchor="end" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="9">@KSHITISHSAHOOO</text>
      </svg>`
  },
  {
    id: "golden-hour-lookbook",
    title: "Golden Hour Frames — Editorial Lookbook",
    category: "Cinematic & Edits",
    vibe: "Warm Filmic · Smooth",
    turnaround: "36h Turnaround",
    tools: ["CapCut", "Color & Sound Polish"],
    bookingType: "Cinematic Video / Montage",
    summary:
      "Soft-paced lifestyle & fashion lookbook cut featuring Kodak-inspired warm highlights, gentle film grain, and dissolve pacing.",
    pacing:
      "Lingered 2–3 second atmospheric shots joined by cross-dissolves and subtle zoom drift.",
    color:
      "Creamy highlight roll-off, rich terracotta skin warmth, and muted cyan shadows.",
    sound:
      "Warm vinyl crackle under soulful lo-fi acoustic score.",
    artwork: `
      <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="g5" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#27170C"/>
            <stop offset="50%" stop-color="#171A21"/>
            <stop offset="100%" stop-color="#0B161C"/>
          </linearGradient>
        </defs>
        <rect width="400" height="250" fill="url(#g5)"/>
        <circle cx="130" cy="95" r="78" fill="#F59E0B" opacity="0.28"/>
        <rect x="75" y="42" width="250" height="166" rx="6" fill="none" stroke="rgba(251,191,36,0.35)" stroke-width="1.2"/>
        <circle cx="200" cy="110" r="28" fill="#FBBF24" opacity="0.22"/>
        <path d="M162 178 C162 146 238 146 238 178" fill="rgba(255,255,255,0.14)"/>
        <text x="200" y="196" text-anchor="middle" fill="#FDE68A" font-family="Space Grotesk, sans-serif" font-size="14" letter-spacing="3">GOLDEN HOUR LUT</text>
      </svg>`
  },
  {
    id: "apex-thumbnail-pack",
    title: "Creator CTR Pack — YouTube Thumbnails",
    category: "Posters & Visuals",
    vibe: "High-Contrast · Click-Driven",
    turnaround: "24h Turnaround",
    tools: ["Canva", "AI Visuals", "Color & Sound Polish"],
    bookingType: "Poster / Thumbnail Design",
    summary:
      "Series of 16:9 YouTube thumbnails engineered for mobile legibility using dramatic rim lighting, depth blur, and 3-word curiosity hooks.",
    pacing:
      "Clean focal separation tested at both 1280×720 desktop and mobile feed scale.",
    color:
      "High-contrast cyan/amber rim light against darkened depth-blurred background.",
    sound:
      "Delivered as layered editable templates + crisp 16:9 PNG masters.",
    artwork: `
      <svg viewBox="0 0 400 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="250" fill="#0B0F15"/>
        <rect x="20" y="20" width="360" height="210" rx="14" fill="#111824" stroke="rgba(34,211,238,0.35)"/>
        <circle cx="290" cy="125" r="64" fill="#22D3EE" opacity="0.2"/>
        <circle cx="290" cy="105" r="24" fill="#1E293B" stroke="#22D3EE" stroke-width="2"/>
        <path d="M245 182 C245 148 335 148 335 182" fill="#1E293B" stroke="#22D3EE" stroke-width="2"/>
        <rect x="42" y="65" width="160" height="40" rx="8" fill="#F59E0B"/>
        <text x="122" y="92" text-anchor="middle" fill="#0B0D10" font-family="Space Grotesk, sans-serif" font-size="19" font-weight="700">10X RETENTION</text>
        <text x="44" y="134" fill="#F8FAFC" font-family="Space Grotesk, sans-serif" font-size="21" font-weight="700">EDIT LIKE PROS</text>
        <text x="44" y="162" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="11">16:9 · HIGH CTR PACK</text>
      </svg>`
  }
];

const COMPARISON_PRESETS = [
  {
    id: "cinematic-grade",
    title: "Cinematic Grade",
    subtitle: "Flat LOG footage → Filmic Teal & Amber contrast",
    notesTitle: "Color Pipeline: Cinematic Grade",
    notes:
      "Transformed flat, washed-out LOG camera footage into a theatrical teal-and-amber look with balanced skin tones, shadow depth, and subtle lens halation.",
    specs: ["LOG → Rec.709", "Teal/Amber Split", "+18% Highlight Roll-off", "Subtle Film Grain"],
    beforeHTML: `
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="400" fill="#4B525A"/>
        <circle cx="440" cy="120" r="110" fill="#7D838A" opacity="0.5"/>
        <path d="M0 280 Q180 230 340 275 T640 250 L640 400 L0 400 Z" fill="#3B4046"/>
        <circle cx="240" cy="185" r="46" fill="#686E75"/>
        <path d="M165 340 C165 265 315 265 315 340" fill="#585E65"/>
        <text x="320" y="365" text-anchor="middle" fill="#9CA3AF" font-family="JetBrains Mono, monospace" font-size="15">FLAT LOG PROFILE · LOW CONTRAST</text>
      </svg>`,
    afterHTML: `
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="cgAfter" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0A1B26"/>
            <stop offset="55%" stop-color="#112A38"/>
            <stop offset="100%" stop-color="#3E220C"/>
          </linearGradient>
          <radialGradient id="cgSun" cx="70%" cy="30%" r="42%">
            <stop offset="0%" stop-color="#FBBF24" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#F59E0B" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
        </defs>
        <rect width="640" height="400" fill="url(#cgAfter)"/>
        <rect width="640" height="400" fill="url(#cgSun)"/>
        <path d="M0 280 Q180 230 340 275 T640 250 L640 400 L0 400 Z" fill="#071017"/>
        <circle cx="240" cy="185" r="46" fill="#1F2937" stroke="#FBBF24" stroke-width="2.5"/>
        <path d="M165 340 C165 265 315 265 315 340" fill="#111827" stroke="#22D3EE" stroke-width="2"/>
        <rect y="0" width="640" height="24" fill="#040507"/>
        <rect y="376" width="640" height="24" fill="#040507"/>
        <text x="320" y="360" text-anchor="middle" fill="#FDE68A" font-family="JetBrains Mono, monospace" font-size="15">FILMIC TEAL/AMBER · DEEP CONTRAST</text>
      </svg>`
  },
  {
    id: "reel-punch",
    title: "Reel Punch & Contrast",
    subtitle: "Unlit phone clip → Crisp subject pop & kinetic HUD",
    notesTitle: "Reel Polish: Punch & Contrast",
    notes:
      "Lifted midtone clarity on mobile footage, cooled down ambient clutter, added a warm rim glow on the subject, and framed clean high-retention captions.",
    specs: ["Clarity +24", "Subject Vignette", "Dynamic Captions", "Color Separation"],
    beforeHTML: `
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="400" fill="#3B3E44"/>
        <rect x="60" y="55" width="520" height="290" rx="14" fill="#474B52" stroke="#5E636B"/>
        <circle cx="320" cy="165" r="48" fill="#636870"/>
        <path d="M235 310 C235 240 405 240 405 310" fill="#585D66"/>
        <text x="320" y="365" text-anchor="middle" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="15">RAW PHONE CLIP · UNLIT &amp; MUTED</text>
      </svg>`,
    afterHTML: `
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="400" fill="#090D14"/>
        <circle cx="320" cy="175" r="165" fill="#06B6D4" opacity="0.16"/>
        <circle cx="320" cy="165" r="52" fill="#182230" stroke="#22D3EE" stroke-width="3"/>
        <path d="M235 310 C235 240 405 240 405 310" fill="#121A24" stroke="#FBBF24" stroke-width="2.5"/>
        <rect x="190" y="255" width="260" height="44" rx="10" fill="#F59E0B"/>
        <text x="320" y="284" text-anchor="middle" fill="#0B0D10" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="22">HOOK LOCKED IN 0.8s</text>
        <text x="320" y="365" text-anchor="middle" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="15">SUBJECT POP · KINETIC TYPOGRAPHY</text>
      </svg>`
  },
  {
    id: "poster-pop",
    title: "Poster & Visual Pop",
    subtitle: "Draft layout → Rim-lit key art with depth & glow",
    notesTitle: "Visual Design: Poster & Visual Pop",
    notes:
      "Elevated a basic draft composite into high-impact key art using AI background cleanup, directional cyan/amber rim lighting, typographic contrast, and glow.",
    specs: ["AI Cutout Polish", "Rim Light Paint", "Bold Hierarchy", "4K Print/IG Export"],
    beforeHTML: `
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="400" fill="#272A30"/>
        <rect x="200" y="40" width="240" height="320" fill="#353941" stroke="#525866"/>
        <circle cx="320" cy="165" r="45" fill="#4E5460"/>
        <text x="320" y="255" text-anchor="middle" fill="#94A3B8" font-family="Inter, sans-serif" font-size="22">UNTITLED DRAFT</text>
        <text x="320" y="285" text-anchor="middle" fill="#64748B" font-family="Inter, sans-serif" font-size="13">PLAIN TEXT PLACEHOLDER</text>
      </svg>`,
    afterHTML: `
      <svg viewBox="0 0 640 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
        <rect width="640" height="400" fill="#07090D"/>
        <rect x="200" y="40" width="240" height="320" rx="14" fill="#0F141D" stroke="rgba(251,191,36,0.65)" stroke-width="2"/>
        <circle cx="320" cy="155" r="78" fill="#F59E0B" opacity="0.22"/>
        <circle cx="320" cy="155" r="52" fill="#22D3EE" opacity="0.18" stroke="#22D3EE" stroke-width="2"/>
        <text x="320" y="255" text-anchor="middle" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="28" letter-spacing="3">VISUAL DROP</text>
        <text x="320" y="284" text-anchor="middle" fill="#FBBF24" font-family="JetBrains Mono, monospace" font-size="12" letter-spacing="2">RIM LIGHT · DEPTH GLOW</text>
      </svg>`
  }
];

/* =========================================================================
   2. MOBILE NAVIGATION DRAWER
   ========================================================================= */
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mobileDrawer.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".mobile-nav-link").forEach(link => {
  link.addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

/* =========================================================================
   3. FILTERABLE WORK SHOWCASE & PROJECT BREAKDOWN MODAL
   ========================================================================= */
const projectsGrid = document.getElementById("projectsGrid");
const filterTabs = document.querySelectorAll(".filter-tab");
const projectModal = document.getElementById("projectModal");
let activeProject = null;

function renderProjects(filter = "All") {
  const list = filter === "All"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  projectsGrid.innerHTML = list.map(project => `
    <article class="project-card" data-id="${project.id}" tabindex="0" role="button" aria-label="Open breakdown for ${project.title}">
      <div class="project-visual">
        <span class="project-badge-top">${project.category}</span>
        <span class="project-turnaround-top">${project.turnaround}</span>
        <div class="project-visual-inner">${project.artwork}</div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-vibe">${project.vibe}</p>
        <div class="project-tools">
          ${project.tools.map(t => `<span class="tool-pill">${t}</span>`).join("")}
        </div>
        <div class="project-footer-cta">
          <span>${project.videoSrc ? "Watch & Inspect Edit" : "Inspect Breakdown"}</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>
      </div>
    </article>
  `).join("");

  projectsGrid.querySelectorAll(".project-card").forEach(card => {
    const openCard = () => openProjectModal(card.dataset.id);
    card.addEventListener("click", openCard);
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCard();
      }
    });
  });
}

filterTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    filterTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderProjects(tab.dataset.filter);
  });
});

function openProjectModal(id) {
  activeProject = PROJECTS.find(p => p.id === id);
  if (!activeProject) return;

  document.getElementById("pmCategory").textContent = activeProject.category.toUpperCase();
  document.getElementById("pmTitle").textContent = activeProject.title;

  const pmVisual = document.getElementById("pmVisual");
  if (activeProject.videoSrc) {
    pmVisual.innerHTML = `
      <video id="pmVideoEl" src="${activeProject.videoSrc}" controls playsinline></video>`;
    const pmVid = document.getElementById("pmVideoEl");
    pmVid.muted = false;
    pmVid.volume = 1;
    pmVid.play().catch(() => {});
  } else {
    pmVisual.innerHTML = activeProject.artwork;
  }

  document.getElementById("pmTools").innerHTML = activeProject.tools.map(t => `<span class="tool-pill">${t}</span>`).join("");
  document.getElementById("pmVibe").textContent = activeProject.vibe;
  document.getElementById("pmTurnaround").textContent = activeProject.turnaround;
  document.getElementById("pmSummary").textContent = activeProject.summary;
  document.getElementById("pmPacing").textContent = activeProject.pacing;
  document.getElementById("pmColor").textContent = activeProject.color;
  document.getElementById("pmSound").textContent = activeProject.sound;

  projectModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  const pmVid = document.getElementById("pmVideoEl");
  if (pmVid) pmVid.pause();
  projectModal.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("closeProjectModalBtn").addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", e => {
  if (e.target === projectModal) closeProjectModal();
});

document.getElementById("pmRequestSimilarBtn").addEventListener("click", () => {
  if (activeProject) {
    document.getElementById("projectType").value = activeProject.bookingType;
    document.getElementById("projectBrief").value =
      `Looking for an edit similar to "${activeProject.title}" (${activeProject.vibe}). Here are my footage/reference details: `;
  }
  closeProjectModal();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => document.getElementById("clientName").focus(), 450);
});

renderProjects("All");

/* =========================================================================
   4. INTERACTIVE BEFORE / AFTER COMPARISON SLIDER
   ========================================================================= */
const presetListEl = document.getElementById("presetList");
const baBeforeLayer = document.getElementById("baBeforeLayer");
const baAfterLayer = document.getElementById("baAfterLayer");
const baDivider = document.getElementById("baDivider");
const baStage = document.getElementById("baStage");
const baPercentReadout = document.getElementById("baPercentReadout");
let sliderPercent = 50;
let isDraggingSlider = false;

function setSliderPosition(percent) {
  sliderPercent = Math.max(4, Math.min(96, percent));
  baAfterLayer.style.clipPath = `inset(0 0 0 ${sliderPercent}%)`;
  baDivider.style.left = `${sliderPercent}%`;
  baStage.setAttribute("aria-valuenow", String(Math.round(sliderPercent)));
  baPercentReadout.textContent = `SPLIT: ${Math.round(sliderPercent)}%`;
}

function loadComparisonPreset(presetId) {
  const preset = COMPARISON_PRESETS.find(p => p.id === presetId) || COMPARISON_PRESETS[0];
  baBeforeLayer.innerHTML = preset.beforeHTML;
  baAfterLayer.innerHTML = preset.afterHTML;
  document.getElementById("baNotesTitle").textContent = preset.notesTitle;
  document.getElementById("baNotesDesc").textContent = preset.notes;
  document.getElementById("baSpecTags").innerHTML = preset.specs.map(s => `<span class="tool-pill">${s}</span>`).join("");

  presetListEl.querySelectorAll(".preset-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.preset === preset.id);
  });
}

presetListEl.innerHTML = COMPARISON_PRESETS.map((p, idx) => `
  <button type="button" class="preset-btn ${idx === 0 ? "active" : ""}" data-preset="${p.id}">
    <div class="preset-btn-title">
      <span>${p.title}</span>
      <span class="preset-btn-num">0${idx + 1}</span>
    </div>
    <div class="preset-btn-sub">${p.subtitle}</div>
  </button>
`).join("");

presetListEl.querySelectorAll(".preset-btn").forEach(btn => {
  btn.addEventListener("click", () => loadComparisonPreset(btn.dataset.preset));
});

function updateSliderFromPointer(clientX) {
  const rect = baStage.getBoundingClientRect();
  const pct = ((clientX - rect.left) / rect.width) * 100;
  setSliderPosition(pct);
}

baStage.addEventListener("pointerdown", e => {
  isDraggingSlider = true;
  baStage.setPointerCapture(e.pointerId);
  updateSliderFromPointer(e.clientX);
});

baStage.addEventListener("pointermove", e => {
  if (!isDraggingSlider) return;
  updateSliderFromPointer(e.clientX);
});

baStage.addEventListener("pointerup", () => { isDraggingSlider = false; });
baStage.addEventListener("pointercancel", () => { isDraggingSlider = false; });

baStage.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") setSliderPosition(sliderPercent - 4);
  if (e.key === "ArrowRight") setSliderPosition(sliderPercent + 4);
});

loadComparisonPreset(COMPARISON_PRESETS[0].id);
setSliderPosition(50);

/* =========================================================================
   5. HERO LIVE VIDEO PREVIEW & SHOWREEL MODAL PLAYER (FULL SOUND)
   ========================================================================= */
const heroPreviewVideo = document.getElementById("heroPreviewVideo");
const heroTimecodeEl = document.getElementById("heroTimecode");

if (heroPreviewVideo) {
  heroPreviewVideo.src = SHOWREEL_VIDEO_FILE;
  heroPreviewVideo.addEventListener("timeupdate", () => {
    const t = heroPreviewVideo.currentTime || 0;
    const min = Math.floor(t / 60);
    const sec = Math.floor(t) % 60;
    const frames = Math.floor((t * 24) % 24);
    heroTimecodeEl.textContent =
      `00:${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
  });
}

const showreelModal = document.getElementById("showreelModal");
const reelVideo = document.getElementById("reelVideoPlayer");
const reelErrorBox = document.getElementById("reelErrorBox");
const reelScrubber = document.getElementById("reelScrubber");
const reelPlayPauseBtn = document.getElementById("reelPlayPauseBtn");
const reelPlayIcon = document.getElementById("reelPlayIcon");
const reelMuteBtn = document.getElementById("reelMuteBtn");
const reelMuteIcon = document.getElementById("reelMuteIcon");
const reelTimeDisplay = document.getElementById("reelTimeDisplay");
const chapterPillsEl = document.getElementById("chapterPills");

reelVideo.src = SHOWREEL_VIDEO_FILE;

function formatMMSS(seconds) {
  const s = Math.max(0, Math.floor(seconds || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

chapterPillsEl.innerHTML = REEL_CHAPTERS.map(ch => `
  <button type="button" class="chapter-btn ${ch.id === 0 ? "active" : ""}" data-start="${ch.start}" data-id="${ch.id}">
    <div style="font-weight:600;">${ch.title}</div>
    <div class="chapter-time">${formatMMSS(ch.start)} – ${formatMMSS(ch.end)}</div>
  </button>
`).join("");

function updatePlayAndMuteUI() {
  reelPlayIcon.textContent = reelVideo.paused ? "Play" : "Pause";
  reelMuteIcon.textContent = reelVideo.muted ? "Sound: OFF" : "Sound: ON";
}

function openShowreelModal() {
  reelErrorBox.hidden = true;
  showreelModal.classList.add("open");
  document.body.style.overflow = "hidden";

  // Direct click context ensures browser allows full audio playback
  reelVideo.muted = false;
  reelVideo.volume = 1;
  reelVideo.currentTime = 0;

  const playPromise = reelVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      updatePlayAndMuteUI();
    });
  }
  updatePlayAndMuteUI();
}

function closeShowreelModal() {
  reelVideo.pause();
  showreelModal.classList.remove("open");
  document.body.style.overflow = "";
  updatePlayAndMuteUI();
}

document.getElementById("heroWatchReelBtn").addEventListener("click", openShowreelModal);
document.getElementById("heroPreviewTrigger").addEventListener("click", openShowreelModal);
document.getElementById("heroPreviewTrigger").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    openShowreelModal();
  }
});

document.getElementById("closeShowreelBtn").addEventListener("click", closeShowreelModal);
showreelModal.addEventListener("click", e => {
  if (e.target === showreelModal) closeShowreelModal();
});

document.getElementById("reelBookNowBtn").addEventListener("click", () => {
  closeShowreelModal();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});

chapterPillsEl.querySelectorAll(".chapter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    reelVideo.currentTime = Number(btn.dataset.start);
    reelVideo.muted = false;
    reelVideo.volume = 1;
    reelVideo.play().catch(() => {});
    updatePlayAndMuteUI();
  });
});

reelPlayPauseBtn.addEventListener("click", () => {
  reelVideo.muted = false;
  reelVideo.volume = 1;
  if (reelVideo.paused) {
    reelVideo.play().catch(() => {});
  } else {
    reelVideo.pause();
  }
  updatePlayAndMuteUI();
});

reelMuteBtn.addEventListener("click", () => {
  reelVideo.muted = !reelVideo.muted;
  if (!reelVideo.muted) reelVideo.volume = 1;
  updatePlayAndMuteUI();
});

reelVideo.addEventListener("loadedmetadata", () => {
  const dur = reelVideo.duration || 67;
  reelScrubber.max = dur.toFixed(1);
  reelTimeDisplay.textContent = `00:00 / ${formatMMSS(dur)}`;
});

reelVideo.addEventListener("timeupdate", () => {
  const dur = reelVideo.duration || 67;
  const cur = reelVideo.currentTime || 0;
  reelScrubber.value = cur.toFixed(1);
  reelTimeDisplay.textContent = `${formatMMSS(cur)} / ${formatMMSS(dur)}`;

  const activeChap =
    REEL_CHAPTERS.find(c => cur >= c.start && cur < c.end) ||
    REEL_CHAPTERS[REEL_CHAPTERS.length - 1];

  chapterPillsEl.querySelectorAll(".chapter-btn").forEach(btn => {
    btn.classList.toggle("active", Number(btn.dataset.id) === activeChap.id);
  });
});

reelVideo.addEventListener("play", updatePlayAndMuteUI);
reelVideo.addEventListener("pause", updatePlayAndMuteUI);
reelVideo.addEventListener("volumechange", updatePlayAndMuteUI);

reelVideo.addEventListener("error", () => {
  reelErrorBox.hidden = false;
  reelTimeDisplay.textContent = "File missing";
});

reelScrubber.addEventListener("input", () => {
  reelVideo.currentTime = Number(reelScrubber.value);
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (showreelModal.classList.contains("open")) closeShowreelModal();
    if (projectModal.classList.contains("open")) closeProjectModal();
  }
  if (e.key === " " && showreelModal.classList.contains("open") && document.activeElement.tagName !== "BUTTON") {
    e.preventDefault();
    if (reelVideo.paused) reelVideo.play().catch(() => {});
    else reelVideo.pause();
  }
});

/* =========================================================================
   6. BOOKING FORM & ONE-CLICK COPY ACTIONS
   ========================================================================= */
const bookingForm = document.getElementById("bookingForm");
const formSuccess = document.getElementById("formSuccess");
const formSuccessSummary = document.getElementById("formSuccessSummary");
const mailtoConfirmBtn = document.getElementById("mailtoConfirmBtn");
const resetFormBtn = document.getElementById("resetFormBtn");

bookingForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const contact = document.getElementById("clientContact").value.trim();
  const type = document.getElementById("projectType").value;
  const budget = document.getElementById("budgetTurnaround").value.trim() || "Flexible / TBD";
  const brief = document.getElementById("projectBrief").value.trim();

  formSuccessSummary.textContent =
    `Thanks, ${name}! Your "${type}" inquiry (${budget}) is logged. You can also send this brief straight to sohansahoo100@gmail.com or DM @kshitishsahooo on Instagram for an instant chat.`;

  const mailSubject = encodeURIComponent(`[Edit Inquiry] ${type} — ${name}`);
  const mailBody = encodeURIComponent(
    `Hi Sohan,\n\nName: ${name}\nContact: ${contact}\nProject Type: ${type}\nTurnaround/Budget: ${budget}\n\nBrief:\n${brief}\n`
  );
  mailtoConfirmBtn.href = `mailto:sohansahoo100@gmail.com?subject=${mailSubject}&body=${mailBody}`;

  bookingForm.style.display = "none";
  formSuccess.classList.add("visible");
});

resetFormBtn.addEventListener("click", () => {
  bookingForm.reset();
  formSuccess.classList.remove("visible");
  bookingForm.style.display = "grid";
});

document.querySelectorAll(".copy-btn").forEach(btn => {
  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    const defaultLabel = btn.dataset.default;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    btn.textContent = "Copied!";
    btn.classList.add("copied-active");
    setTimeout(() => {
      btn.textContent = defaultLabel;
      btn.classList.remove("copied-active");
    }, 1800);
  });
});