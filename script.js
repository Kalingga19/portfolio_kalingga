const WHATSAPP = "6281288061921";
const EMAIL = "kalinggasyafan@gmail.com";
const PREVIEW_COUNT = 6;

const TECH_CATEGORIES = {
  all: "All",
  web: "⚙️ Web & Back-End",
  game: "🎮 Game Dev",
};

const DESIGN_CATEGORIES = {
  favorite: "⭐ Favorites",
  all: "All",
  uiux: "UI/UX",
  poster: "Poster",
  feed: "Feeds",
  igs: "Instastory",
  banner: "Banner",
};

const EXP_FILTERS = {
  all: "All Roles",
  leadership: "Leadership & Steering",
  creative: "Creative & Multimedia",
};

const SERVICES = [
  "Poster",
  "Instagram Feed",
  "Instastory",
  "Banner",
  "UI/UX & Prototype",
  "Website",
  "Part-Time / Internship",
];

const $ = (selector) => document.querySelector(selector);
const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const allDesignProjects = PROJECTS;

/* ---------- Theme Toggle ---------- */

function initTheme() {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
  } catch (_) {}

  $("#theme-toggle").onclick = () => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = root.getAttribute("data-theme") || (prefersDark ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (_) {}
  };
}

/* ---------- Helper Chips ---------- */

function createChip(container, label, pressed, onClick) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "btn";
  chip.textContent = label;
  chip.setAttribute("aria-pressed", String(pressed));
  chip.onclick = () => onClick(chip);
  container.append(chip);
}

/* ---------- Bespoke SVG Previews for Technical Projects ---------- */

function visualSvg(type) {
  const visuals = {
    site: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Website illustration"><rect width="420" height="190" fill="#17204a"/><rect x="40" y="24" width="340" height="142" rx="10" fill="#fff"/><rect x="40" y="24" width="340" height="24" rx="10" fill="#c7d5ff"/><circle cx="56" cy="36" r="4" fill="#ff9fcf"/><circle cx="70" cy="36" r="4" fill="#ffd84d"/><circle cx="84" cy="36" r="4" fill="#8ee8c3"/><rect x="60" y="66" width="150" height="14" rx="5" fill="#2f5bff"/><rect x="60" y="90" width="210" height="8" rx="4" fill="#17204a" opacity=".25"/><rect x="60" y="106" width="180" height="8" rx="4" fill="#17204a" opacity=".25"/><rect x="60" y="130" width="70" height="20" rx="10" fill="#ffd84d"/><rect x="290" y="66" width="70" height="84" rx="8" fill="#8ee8c3"/></svg>`,
    api: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SMANTI Connect REST API architecture">
      <rect width="420" height="190" fill="#17204a"/>
      <circle cx="380" cy="24" r="55" fill="#2f5bff" opacity="0.22"/>
      <rect x="20" y="20" width="114" height="36" rx="8" fill="#ffd84d"/>
      <text x="77" y="42" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#17204a">3 User Roles</text>
      <rect x="20" y="68" width="114" height="28" rx="6" fill="#23306b" stroke="#7d98ff"/>
      <text x="77" y="86" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="11" fill="#eef1ff">Teacher · Student · Parent</text>
      <path d="M134 38 H168 M134 82 H168" stroke="#8ee8c3" stroke-width="2.5" stroke-dasharray="4 3"/>
      <rect x="168" y="22" width="128" height="146" rx="12" fill="#222d63" stroke="#8ee8c3" stroke-width="2"/>
      <text x="232" y="44" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#8ee8c3">Express 5 API</text>
      <rect x="180" y="56" width="104" height="22" rx="5" fill="#17204a"/>
      <text x="232" y="71" text-anchor="middle" font-family="monospace" font-size="10" fill="#ffd84d">POST /sessions</text>
      <rect x="180" y="85" width="104" height="22" rx="5" fill="#17204a"/>
      <text x="232" y="100" text-anchor="middle" font-family="monospace" font-size="10" fill="#8ee8c3">PATCH /attend</text>
      <rect x="180" y="114" width="104" height="22" rx="5" fill="#17204a"/>
      <text x="232" y="129" text-anchor="middle" font-family="monospace" font-size="10" fill="#ff9fcf">ALERT &lt; 80%</text>
      <text x="232" y="156" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#b4bfe8">Automated Tests ✓</text>
      <path d="M296 92 H324" stroke="#ffd84d" stroke-width="2.5"/>
      <rect x="324" y="46" width="76" height="96" rx="10" fill="#23306b" stroke="#ff9fcf" stroke-width="2"/>
      <text x="362" y="82" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#ff9fcf">Supabase</text>
      <text x="362" y="101" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#eef1ff">PostgreSQL</text>
      <text x="362" y="117" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#eef1ff">+ Auth</text>
    </svg>`,

    topology: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-tier campus network topology">
      <rect width="420" height="190" fill="#14213d"/>
      <rect x="18" y="14" width="384" height="24" rx="6" fill="#20335c"/>
      <text x="210" y="30" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11.5" fill="#8ee8c3">Simulated 3-tier campus network (Packet Tracer)</text>
      <rect x="122" y="50" width="74" height="30" rx="7" fill="#ffd84d"/>
      <text x="159" y="69" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" fill="#17204a">Core L3 A</text>
      <rect x="224" y="50" width="74" height="30" rx="7" fill="#ffd84d"/>
      <text x="261" y="69" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" fill="#17204a">Core L3 B</text>
      <line x1="196" y1="65" x2="224" y2="65" stroke="#ff9fcf" stroke-width="4"/>
      <text x="210" y="59" text-anchor="middle" font-family="monospace" font-size="9" fill="#ff9fcf">LACP</text>
      <path d="M159 80 L90 108 M159 80 L210 108 M261 80 L210 108 M261 80 L330 108" stroke="#7d98ff" stroke-width="2"/>
      <rect x="44" y="108" width="92" height="26" rx="6" fill="#2f5bff"/>
      <text x="90" y="125" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="#fff">Dist · 802.1Q</text>
      <rect x="164" y="108" width="92" height="26" rx="6" fill="#2f5bff"/>
      <text x="210" y="125" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="#fff">SVI Routing</text>
      <rect x="284" y="108" width="92" height="26" rx="6" fill="#2f5bff"/>
      <text x="330" y="125" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="#fff">NAT/PAT · SSH</text>
      <path d="M90 134 V152 M210 134 V152 M330 134 V152" stroke="#8ee8c3" stroke-width="2"/>
      <rect x="36" y="152" width="348" height="24" rx="6" fill="#8ee8c3"/>
      <text x="210" y="168" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10.5" fill="#17204a">Access Layer (VLSM · 2,000 Hosts · 13 Issues Diagnosed &amp; Fixed)</text>
    </svg>`,

    qos: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wi-Fi vs 4G LTE QoS comparison chart">
      <rect width="420" height="190" fill="#17204a"/>
      <text x="24" y="30" font-family="Fredoka,sans-serif" font-size="13" fill="#eef1ff">Wireshark QoS Benchmark (Same Room)</text>
      <text x="24" y="60" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#8ee8c3">Throughput (Mbps)</text>
      <rect x="24" y="68" width="250" height="18" rx="5" fill="#8ee8c3"/>
      <text x="282" y="81" font-family="Fredoka,sans-serif" font-size="11" fill="#8ee8c3">Wi-Fi 29.9 Mbps (2.8x)</text>
      <rect x="24" y="92" width="90" height="18" rx="5" fill="#ff9fcf"/>
      <text x="122" y="105" font-family="Fredoka,sans-serif" font-size="11" fill="#ff9fcf">4G/LTE 10.71 Mbps</text>
      <rect x="24" y="128" width="180" height="44" rx="8" fill="#23306b"/>
      <text x="36" y="146" font-family="Nunito,sans-serif" font-weight="700" font-size="10.5" fill="#b4bfe8">Avg RTT Latency</text>
      <text x="36" y="163" font-family="Fredoka,sans-serif" font-size="12" fill="#ffd84d">43.99 ms vs 204.78 ms</text>
      <rect x="216" y="128" width="180" height="44" rx="8" fill="#23306b"/>
      <text x="228" y="146" font-family="Nunito,sans-serif" font-weight="700" font-size="10.5" fill="#b4bfe8">ICMP Packet Loss</text>
      <text x="228" y="163" font-family="Fredoka,sans-serif" font-size="12" fill="#8ee8c3">0% vs 16.67% Loss</text>
    </svg>`,

    workflow: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PSIK FILKOM editorial workflow">
      <rect width="420" height="190" fill="#232c5c"/>
      <text x="24" y="34" font-family="Fredoka,sans-serif" font-size="13" fill="#ffd84d">Publication Lifecycle Pipeline · Laravel + MySQL</text>
      <rect x="24" y="64" width="80" height="58" rx="10" fill="#fff"/>
      <text x="64" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#17204a">1. Submit</text>
      <text x="64" y="107" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#4b5582">Brief &amp; Media</text>
      <path d="M104 93 H124" stroke="#8ee8c3" stroke-width="3"/>
      <rect x="124" y="64" width="80" height="58" rx="10" fill="#8ee8c3"/>
      <text x="164" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#17204a">2. Validate</text>
      <text x="164" y="107" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#17204a">Review Gate</text>
      <path d="M204 93 H224" stroke="#ffd84d" stroke-width="3"/>
      <rect x="224" y="64" width="80" height="58" rx="10" fill="#ffd84d"/>
      <text x="264" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#17204a">3. Track</text>
      <text x="264" y="107" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#17204a">Live Status</text>
      <path d="M304 93 H324" stroke="#ff9fcf" stroke-width="3"/>
      <rect x="324" y="64" width="74" height="58" rx="10" fill="#ff9fcf"/>
      <text x="361" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#17204a">4. Ready</text>
      <text x="361" y="107" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10" fill="#17204a">Published</text>
      <rect x="24" y="140" width="374" height="26" rx="7" fill="#17204a"/>
      <text x="211" y="157" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="10.5" fill="#eef1ff">Workflow instead of manual chat coordination · Cypress tests</text>
    </svg>`,

    attendance: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="KBMDSI duty attendance system UI preview">
      <rect width="420" height="190" fill="#1c2754"/>
      <rect x="24" y="20" width="372" height="150" rx="14" fill="#fff"/>
      <rect x="24" y="20" width="372" height="32" rx="14" fill="#2f5bff"/>
      <text x="42" y="40" font-family="Fredoka,sans-serif" font-size="12" fill="#fff">KBMDSI Duty Portal · Laravel 12</text>
      <rect x="40" y="64" width="106" height="88" rx="10" fill="#eef1ff" stroke="#17204a" stroke-width="1.5"/>
      <circle cx="93" cy="94" r="18" fill="#8ee8c3"/>
      <text x="93" y="99" text-anchor="middle" font-size="16">📷</text>
      <text x="93" y="132" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" fill="#17204a">Photo Check-In</text>
      <rect x="160" y="64" width="220" height="25" rx="6" fill="#ffd84d"/>
      <text x="172" y="81" font-family="Nunito,sans-serif" font-weight="800" font-size="10.5" fill="#17204a">✓ Shift Schedule &amp; Duty Roster</text>
      <rect x="160" y="96" width="220" height="25" rx="6" fill="#ff9fcf"/>
      <text x="172" y="113" font-family="Nunito,sans-serif" font-weight="800" font-size="10.5" fill="#17204a">📝 Leave Request Approvals</text>
      <rect x="160" y="128" width="220" height="25" rx="6" fill="#8ee8c3"/>
      <text x="172" y="145" font-family="Nunito,sans-serif" font-weight="800" font-size="10.5" fill="#17204a">📊 Automated Attendance Recaps</text>
    </svg>`,

    commerce: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fashion E-Commerce architecture preview">
      <rect width="420" height="190" fill="#271c47"/>
      <text x="24" y="32" font-family="Fredoka,sans-serif" font-size="13" fill="#ff9fcf">Fashion E-Commerce Back-End · Laravel Breeze</text>
      <rect x="24" y="50" width="114" height="114" rx="12" fill="#372863" stroke="#ff9fcf"/>
      <text x="81" y="80" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#fff">Auth &amp; Stores</text>
      <text x="81" y="102" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#e5dcff">Laravel Breeze</text>
      <text x="81" y="120" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#e5dcff">Multi-Store</text>
      <text x="81" y="138" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#e5dcff">Catalog CRUD</text>
      <rect x="153" y="50" width="114" height="114" rx="12" fill="#372863" stroke="#ffd84d"/>
      <text x="210" y="80" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#ffd84d">Wallet System</text>
      <text x="210" y="104" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#fff">Balance Ledger</text>
      <text x="210" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#fff">Top-Up Flow</text>
      <text x="210" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#fff">Order History</text>
      <rect x="282" y="50" width="114" height="114" rx="12" fill="#372863" stroke="#8ee8c3"/>
      <text x="339" y="80" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#8ee8c3">Virtual Account</text>
      <text x="339" y="104" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#fff">VA Generation</text>
      <text x="339" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#fff">Payment Verify</text>
      <text x="339" y="140" text-anchor="middle" font-family="Nunito,sans-serif" font-size="10.5" fill="#fff">MySQL TX</text>
    </svg>`,

    game: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NetQuest 2D educational platformer preview">
      <rect width="420" height="190" fill="#132a46"/>
      <rect x="0" y="146" width="420" height="44" fill="#2d6a4f"/>
      <rect x="0" y="146" width="420" height="8" fill="#8ee8c3"/>
      <rect x="22" y="18" width="146" height="26" rx="8" fill="#ffd84d"/>
      <text x="95" y="35" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11.5" fill="#17204a">Quest: TCP/IP Handshake</text>
      <rect x="46" y="104" width="38" height="42" rx="8" fill="#ff9fcf" stroke="#fff" stroke-width="2.5"/>
      <text x="65" y="130" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" fill="#17204a">PKT</text>
      <rect x="148" y="108" width="72" height="14" rx="5" fill="#7d98ff"/>
      <rect x="242" y="84" width="76" height="14" rx="5" fill="#7d98ff"/>
      <rect x="210" y="28" width="186" height="44" rx="10" fill="#fff"/>
      <text x="303" y="47" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10.5" fill="#17204a">NPC: “Which layer handles</text>
      <text x="303" y="62" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10.5" fill="#2f5bff">reliable packet delivery?”</text>
      <circle cx="358" cy="126" r="18" fill="#ffd84d" stroke="#fff" stroke-width="2.5"/>
      <text x="358" y="131" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" fill="#17204a">NPC</text>
    </svg>`,
  };
  return visuals[type] || visuals.api;
}

/* ---------- Featured Technical Projects ---------- */

function techVisual(project) {
  const svg = visualSvg(project.visual);
  if (!project.image) return svg;
  const fallback = encodeURIComponent(svg).replace(/'/g, "%27");
  return `<img class="shot" loading="lazy" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}"
    onerror="this.outerHTML=decodeURIComponent('${fallback}')">`;
}

function openTechProject(project) {
  const dialog = $("#box");
  const highlights = project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  const stack = project.stack
    .map((tech) => `<span class="stack-pill">${escapeHtml(tech)}</span>`)
    .join("");

  dialog.innerHTML = `
    <div class="modal-visual">${techVisual(project)}</div>
    <div class="tech-meta">
      <span class="badge ${escapeHtml(project.category)}">${escapeHtml(project.badge)}</span>
      <span class="period">${escapeHtml([project.period, project.team].filter(Boolean).join(" · "))}</span>
    </div>
    <h3>${escapeHtml(project.title)}</h3>
    <p class="modal-sub">${escapeHtml(project.role)} · ${escapeHtml(project.subtitle)}</p>
    <p>${escapeHtml(project.summary)}</p>
    <ul class="modal-list">${highlights}</ul>
    <div class="stack-row">${stack}</div>
    <div class="row">
      ${project.demo ? `<a class="btn go" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener">Live demo</a>` : ""}
      ${project.github ? `<a class="btn" href="${escapeHtml(project.github)}" target="_blank" rel="noopener">GitHub</a>` : ""}
      <a class="btn" href="#hire" onclick="document.getElementById('box').close()">Discuss similar project</a>
      <form method="dialog"><button class="btn">Close</button></form>
    </div>
  `;
  dialog.showModal();
}

function showTechProjects(category) {
  const items =
    category === "all" ? TECH_PROJECTS : TECH_PROJECTS.filter((p) => p.category === category);

  const cards = items.map((project) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "tech-card";
    const previewStack = project.stack.slice(0, 4);
    const extraCount = project.stack.length - previewStack.length;
    const stackHtml =
      previewStack.map((s) => `<span class="stack-pill">${escapeHtml(s)}</span>`).join("") +
      (extraCount > 0 ? `<span class="stack-pill">+${extraCount}</span>` : "");

    card.innerHTML = `
      <div class="tech-visual">${techVisual(project)}</div>
      <div class="tech-meta">
        <span class="badge ${escapeHtml(project.category)}">${escapeHtml(project.badge)}</span>
        <span class="period">${escapeHtml(project.period)}</span>
      </div>
      <h3>${escapeHtml(project.title)}</h3>
      <div class="tech-role">${escapeHtml(project.role)}</div>
      <p class="tech-summary">${escapeHtml(project.summary)}</p>
      <div class="metric-chip">${escapeHtml(project.metric)}</div>
      <div class="stack-row">${stackHtml}</div>
      <span class="card-cta">See details →</span>
    `;
    card.onclick = () => openTechProject(project);
    return card;
  });

  $("#tech-grid").replaceChildren(...cards);
}

for (const [key, label] of Object.entries(TECH_CATEGORIES)) {
  createChip($("#tech-filters"), label, key === "all", (chip) => {
    for (const other of $("#tech-filters").children) {
      other.setAttribute("aria-pressed", String(other === chip));
    }
    showTechProjects(key);
  });
}

/* ---------- Creative & Visual Design Gallery ---------- */

function imageHtml(project) {
  if (!project.image)
    return `<span class="miss">${escapeHtml(project.stack || project.title)}</span>`;
  return `<img loading="lazy" src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}"
    onerror="this.outerHTML='<span class=miss>image not found</span>'">`;
}

function projectsIn(category) {
  if (category === "all") return allDesignProjects;
  if (category === "favorite") return allDesignProjects.filter((p) => p.favorite);
  return allDesignProjects.filter((p) => p.category === category);
}

function openDesignProject(project) {
  const link = project.link
    ? `<a class="btn go" href="${escapeHtml(project.link)}" target="_blank" rel="noopener">View full asset ↗</a>`
    : "";
  const dialog = $("#box");
  dialog.innerHTML = `${imageHtml(project)}
    <h3>${escapeHtml(project.title)}</h3>
    <p style="margin-top:8px">${escapeHtml(project.description)}</p>
    <div class="row">${link}<form method="dialog"><button class="btn">Close</button></form></div>`;
  dialog.showModal();
}

function showDesignProjects(category) {
  const list = projectsIn(category);
  $("#gallery-meta").textContent =
    `Showing ${list.length} creative work${list.length === 1 ? "" : "s"}`;

  const cards = list.map((project) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "pol";
    card.innerHTML = imageHtml(project) + escapeHtml(project.title);
    card.onclick = () => openDesignProject(project);
    return card;
  });

  $("#grid").replaceChildren(...cards);
}

for (const [key, label] of Object.entries(DESIGN_CATEGORIES)) {
  createChip($("#filters"), label, key === "favorite", (chip) => {
    for (const other of $("#filters").children) {
      other.setAttribute("aria-pressed", String(other === chip));
    }
    showDesignProjects(key);
  });
}

$("#gacha").onclick = () =>
  openDesignProject(allDesignProjects[Math.floor(Math.random() * allDesignProjects.length)]);

/* ---------- Skills, Education & Awards ---------- */

function renderSkillsAndEducation() {
  $("#skills-grid").innerHTML = SKILL_GROUPS.map(
    (group) => `
    <div class="skill-box">
      <div class="skill-head">
        <span class="skill-icon ${escapeHtml(group.accent)}">${escapeHtml(group.icon)}</span>
        <h3>${escapeHtml(group.label)}</h3>
      </div>
      <div class="chip-list">
        ${group.items.map((item) => `<span class="tag-pill">${escapeHtml(item)}</span>`).join("")}
      </div>
    </div>`,
  ).join("");

  $("#edu-list").innerHTML = EDUCATION.map(
    (edu) => `
    <div class="edu-item">
      <div class="edu-top">
        <strong>${escapeHtml(edu.school)}</strong>
        <span class="period">${escapeHtml(edu.period)}</span>
      </div>
      <div class="edu-degree">${escapeHtml(edu.degree)} · ${escapeHtml(edu.location)}</div>
      <p class="edu-note">${escapeHtml(edu.note)}</p>
    </div>`,
  ).join("");

  $("#awards-grid").innerHTML = COMPETITIONS.map(
    (item) => `
    <article class="award-card">
      <div class="award-top">
        <span class="badge web">${escapeHtml(item.badge)}</span>
        <span class="period">${escapeHtml(item.period)}</span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.detail)}</p>
    </article>`,
  ).join("");
}

/* ---------- Experience ---------- */

let showAllExp = false;
let currentExpFilter = "all";

function roleHtml(item) {
  return `<details>
    <summary>${escapeHtml(item.name)}<span>${escapeHtml(item.role)} · ${escapeHtml(item.period)}</span></summary>
    <p>${escapeHtml(item.description)}</p>
  </details>`;
}

function matchesExpTrack(exp, filter) {
  if (filter === "all") return true;
  if (exp.track) return exp.track === filter;
  const text = `${exp.role} ${exp.description}`.toLowerCase();
  const isCreative = /design|media|creative|documentation|editing|publication/.test(text);
  return filter === "creative" ? isCreative : !isCreative;
}

function showExperience() {
  const roles = EXPERIENCES.filter((e) => matchesExpTrack(e, currentExpFilter));
  const visible = roles.slice(0, showAllExp ? roles.length : PREVIEW_COUNT);

  $("#xp").innerHTML = visible.map(roleHtml).join("");
  $("#more").textContent = showAllExp ? "Show less" : `Show all (${roles.length})`;
  $("#more").style.display = roles.length > PREVIEW_COUNT ? "inline-flex" : "none";
}

for (const [key, label] of Object.entries(EXP_FILTERS)) {
  createChip($("#exp-filters"), label, key === "all", (chip) => {
    currentExpFilter = key;
    for (const other of $("#exp-filters").children) {
      other.setAttribute("aria-pressed", String(other === chip));
    }
    showExperience();
  });
}

$("#more").onclick = () => {
  showAllExp = !showAllExp;
  showExperience();
};

/* ---------- Hire me ---------- */

const picked = new Set();

function updateContactLinks() {
  const topic = [...picked].join(", ") || "a design or web project";
  const waMessage = `Hi Kalingga! I’d like to talk about ${topic}.`;
  $("#wa").href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waMessage)}`;

  const subject = `Collaboration Inquiry: ${topic}`;
  const body = `Hi Kalingga,\n\nI saw your portfolio and would like to discuss ${topic}.\n`;
  $("#email-cta").href =
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

for (const service of SERVICES) {
  createChip($("#needs"), service, false, (chip) => {
    if (!picked.delete(service)) picked.add(service);
    chip.setAttribute("aria-pressed", String(picked.has(service)));
    updateContactLinks();
  });
}

/* ---------- Draggable stickers ---------- */

for (const sticker of document.querySelectorAll(".stk")) {
  let x = 0,
    y = 0,
    startX = 0,
    startY = 0,
    dragging = false;

  sticker.onpointerdown = (event) => {
    dragging = true;
    startX = event.clientX - x;
    startY = event.clientY - y;
    sticker.setPointerCapture(event.pointerId);
  };
  sticker.onpointermove = (event) => {
    if (!dragging) return;
    x = event.clientX - startX;
    y = event.clientY - startY;
    sticker.style.translate = `${x}px ${y}px`;
  };
  sticker.onpointerup = sticker.onpointercancel = () => (dragging = false);
}

/* ---------- Init ---------- */

$("#year").textContent = String(new Date().getFullYear());
initTheme();
showTechProjects("all");
showDesignProjects("favorite");
renderSkillsAndEducation();
showExperience();
updateContactLinks();