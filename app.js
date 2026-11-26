(() => {
  "use strict";

  const CH = window.CHAPTERS;
  const SIGNS = window.SIGNS;
  const QS = window.QUESTIONS;
  const app = document.getElementById("app");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Storage (tolérant aux erreurs) ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem("crsn:" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("crsn:" + k, JSON.stringify(v)); } catch { /* ignore */ } }
  };
  const progress = () => store.get("done", {});
  const markDone = (id) => { const p = progress(); if (!p[id]) { p[id] = true; store.set("done", p); } };

  let cleanup = [];
  const onCleanup = (fn) => cleanup.push(fn);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let uidN = 0; const uid = () => "u" + (++uidN);

  /* ---------------- Icônes ---------------- */
  const I = {
    id: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2.2"/><path d="M5.8 16c.6-1.6 1.8-2.4 3.2-2.4s2.6.8 3.2 2.4M15 10h3M15 13.5h3"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/></svg>',
    sign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5 21 18H3z"/><path d="M12 18v4" stroke-linecap="round"/><path d="M12 8v5" stroke-linecap="round"/><circle cx="12" cy="15.3" r=".6" fill="currentColor"/></svg>',
    lines: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 3v18M19 3v18M12 3v3M12 9v3M12 15v3"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6c-4 0-6 2.7-6 6s2 6 6 6c1.5 0 2-1 2-6s-.5-6-2-6z"/><path d="M15 8h6M15 12h6M15 16h6"/></svg>',
    park: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/></svg>',
    overtake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19c0-6 3-8 8-8h6"/><path d="m15 8 3 3-3 3"/><path d="M4 5v4"/></svg>',
    cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="18" cy="17.5" r="1.8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 22 20H2z"/><path d="M12 10v4M12 17h.01"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="m5 12 5 5 9-10"/></svg>'
  };

  /* ---------------- Panneaux en SVG ---------------- */
  const RED = "#e31b23", BLUE = "#0a5bd3", INK = "#111";
  const tri = (g) => `<polygon points="50,8 94,88 6,88" fill="#fff" stroke="${RED}" stroke-width="8" stroke-linejoin="round"/>${g}`;
  const ring = (g, fill = "#fff") => `<circle cx="50" cy="50" r="43" fill="${fill}" stroke="${RED}" stroke-width="10"/>${g}`;
  const blue = (g) => `<circle cx="50" cy="50" r="45" fill="#fff"/><circle cx="50" cy="50" r="42" fill="${BLUE}"/>${g}`;
  const sq = (g, fill = BLUE) => `<rect x="5" y="5" width="90" height="90" rx="10" fill="#fff"/><rect x="9" y="9" width="82" height="82" rx="7" fill="${fill}"/>${g}`;
  const slash = `<line x1="20" y1="20" x2="80" y2="80" stroke="${RED}" stroke-width="9"/>`;
  const txt = (t, size = 36, fill = INK, y = 63) => `<text x="50" y="${y}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="${size}" fill="${fill}">${t}</text>`;
  const carF = (x, c) => `<path d="M${x} 66 v-10 l5-11 h18 l5 11 v10 z" fill="${c}"/><rect x="${x + 6}" y="48" width="16" height="6" rx="1" fill="#fff" opacity=".85"/><rect x="${x + 1}" y="64" width="6" height="6" fill="${c}"/><rect x="${x + 21}" y="64" width="6" height="6" fill="${c}"/>`;
  const truckS = (c, plate) => `<rect x="24" y="38" width="34" height="24" fill="${c}"/><path d="M58 46 h10 l7 8 v8 h-17z" fill="${c}"/><circle cx="33" cy="65" r="5" fill="${c}"/><circle cx="66" cy="65" r="5" fill="${c}"/>${plate ? '<rect x="34" y="44" width="16" height="10" fill="#ff8a00" stroke="#111" stroke-width="1.5"/>' : ""}`;
  const finBands = (id) => `<clipPath id="${id}"><circle cx="50" cy="50" r="40"/></clipPath><g clip-path="url(#${id})" stroke="#333" stroke-width="2.6">${[-18, -9, 0, 9, 18].map((o) => `<line x1="${8 + o}" y1="${8 - o}" x2="${92 + o}" y2="${92 - o}"/>`).join("")}</g>`;
  const glyph = {
    virage: () => tri(`<path d="M42 80 V68 Q42 54 56 54" fill="none" stroke="${INK}" stroke-width="7"/><polygon points="54,45 67,54 54,63" fill="${INK}"/>`),
    giratoire: () => tri(`<circle cx="50" cy="64" r="12" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="16 9"/><polygon points="61,52 67,62 57,62" fill="${INK}"/><polygon points="36,66 39,77 46,70" fill="${INK}"/>`),
    prioDroite: () => tri(`<path d="M38 52 L62 78 M62 52 L38 78" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`),
    pn: () => tri(`<g fill="${INK}"><rect x="30" y="56" width="40" height="7" rx="1"/><rect x="30" y="69" width="40" height="7" rx="1"/><rect x="33" y="52" width="5" height="30"/><rect x="62" y="52" width="5" height="30"/></g>`),
    pietons: () => tri(`<g fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M51 56 L48 68 L42 80 M48 68 L56 80 M50 59 L42 66 M51 59 L60 64"/></g><circle cx="53" cy="48" r="4.5" fill="${INK}"/>`),
    dosane: () => tri(`<path d="M24 78 Q38 78 42 70 Q50 54 58 70 Q62 78 76 78" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`),
    feuxDanger: () => tri(`<rect x="41" y="42" width="18" height="40" rx="4" fill="${INK}"/><circle cx="50" cy="50" r="4.6" fill="${RED}"/><circle cx="50" cy="62" r="4.6" fill="#ffc400"/><circle cx="50" cy="74" r="4.6" fill="#00b050"/>`),
    autre: () => tri(`<rect x="45.5" y="42" width="9" height="26" rx="3" fill="${INK}"/><circle cx="50" cy="77" r="5" fill="${INK}"/>`),
    sensInterdit: () => `<circle cx="50" cy="50" r="45" fill="#fff"/><circle cx="50" cy="50" r="42" fill="${RED}"/><rect x="18" y="42" width="64" height="16" rx="2" fill="#fff"/>`,
    v50: () => ring(txt("50", 40)),
    noGauche: () => ring(`<path d="M60 74 V52 Q60 42 50 42 H38" fill="none" stroke="${INK}" stroke-width="7"/><polygon points="40,32 27,42 40,52" fill="${INK}"/>${slash}`),
    noKlaxon: () => ring(`<polygon points="28,44 42,44 64,30 64,70 42,56 28,56" fill="${INK}"/>${slash}`),
    interditTous: () => ring(""),
    noDepasser: () => ring(carF(22, RED) + carF(50, INK)),
    noDepasserPL: () => ring(`<g transform="translate(-14 0) scale(.62) translate(30 30)">${truckS(RED)}</g>` + carF(52, INK)),
    noPL: () => ring(truckS(INK)),
    tonnage: () => ring(txt("5,5t", 26, INK, 59)),
    noDanger: () => ring(truckS(INK, true)),
    statInterdit: () => ring(slash, BLUE),
    arretInterdit: () => ring(slash + `<line x1="80" y1="20" x2="20" y2="80" stroke="${RED}" stroke-width="9"/>`, BLUE),
    stop: () => `<polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#fff"/><polygon points="32,9 68,9 91,32 91,68 68,91 32,91 9,68 9,32" fill="${RED}"/>${txt("STOP", 26, "#fff", 59)}`,
    cedez: () => `<polygon points="6,12 94,12 50,92" fill="#fff" stroke="${RED}" stroke-width="9" stroke-linejoin="round"/>`,
    routePrio: () => `<g transform="rotate(45 50 50)"><rect x="18" y="18" width="64" height="64" fill="#fff" stroke="#333" stroke-width="1.5"/><rect x="27" y="27" width="46" height="46" fill="#ffc400"/></g>`,
    finRoutePrio: () => `<g transform="rotate(45 50 50)"><rect x="18" y="18" width="64" height="64" fill="#fff" stroke="#333" stroke-width="1.5"/><rect x="27" y="27" width="46" height="46" fill="#ffc400"/></g><g stroke="#222" stroke-width="3"><line x1="26" y1="68" x2="68" y2="26"/><line x1="32" y1="74" x2="74" y2="32"/><line x1="38" y1="80" x2="80" y2="38"/></g>`,
    obDroite: () => blue(`<path d="M24 50 H60" stroke="#fff" stroke-width="10"/><polygon points="56,32 78,50 56,68" fill="#fff"/>`),
    obContourne: () => blue(`<path d="M30 30 L60 60" stroke="#fff" stroke-width="10"/><polygon points="70,48 70,70 48,70" fill="#fff"/>`),
    obVelo: () => blue(`<g fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"><circle cx="32" cy="60" r="11"/><circle cx="68" cy="60" r="11"/><path d="M32 60 L44 42 H62 L68 60 M44 42 L52 60 L62 42 M40 38 H48"/></g>`),
    obMin30: () => blue(txt("30", 38, "#fff")),
    finTout: () => `<circle cx="50" cy="50" r="44" fill="#fff" stroke="#888" stroke-width="2"/>${finBands(uid())}`,
    fin70: () => `<circle cx="50" cy="50" r="44" fill="#fff" stroke="#888" stroke-width="2"/>${txt("70", 38, "#9aa0a6")}<line x1="22" y1="78" x2="78" y2="22" stroke="#222" stroke-width="5"/>`,
    finDepasser: () => `<circle cx="50" cy="50" r="44" fill="#fff" stroke="#888" stroke-width="2"/>${carF(22, "#9aa0a6")}${carF(50, "#9aa0a6")}<line x1="22" y1="78" x2="78" y2="22" stroke="#222" stroke-width="5"/>`,
    finOb30: () => blue(txt("30", 38, "#fff") + `<line x1="22" y1="78" x2="78" y2="22" stroke="${RED}" stroke-width="8"/>`),
    parking: () => sq(txt("P", 62, "#fff", 72)),
    hopital: () => sq(txt("H", 58, "#fff", 70)),
    sensUnique: () => sq(`<path d="M50 80 V40" stroke="#fff" stroke-width="12"/><polygon points="30,44 50,18 70,44" fill="#fff"/>`),
    impasse: () => sq(`<rect x="42" y="36" width="16" height="48" fill="#fff"/><rect x="26" y="22" width="48" height="14" fill="${RED}"/>`),
    carburant: () => sq(`<rect x="20" y="20" width="60" height="60" rx="4" fill="#fff"/><rect x="34" y="30" width="22" height="42" rx="3" fill="${INK}"/><rect x="38" y="35" width="14" height="10" fill="#fff"/><path d="M56 40 h6 v22 a4 4 0 0 0 8 0 V44 l-6 -6" fill="none" stroke="${INK}" stroke-width="3"/>`)
  };
  const signSVG = (k) => `<svg viewBox="0 0 100 100" role="img" aria-hidden="true">${(glyph[k] || glyph.autre)()}</svg>`;

  /* ---------------- Scène du héros ---------------- */
  const carSVG = () => `
  <svg class="car" viewBox="0 0 400 140" style="overflow:visible" aria-hidden="true">
    <defs>
      <linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3550"/><stop offset=".55" stop-color="#121829"/><stop offset="1" stop-color="#06080f"/></linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38e8ff" stop-opacity=".55"/><stop offset="1" stop-color="#0a1020" stop-opacity=".9"/></linearGradient>
      <linearGradient id="beamG" x1="0" x2="1"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9"/><stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></linearGradient>
    </defs>
    <polygon class="beam" points="384,86 600,62 600,118" fill="url(#beamG)"/>
    <ellipse cx="200" cy="124" rx="185" ry="9" fill="#000" opacity=".55"/>
    <path d="M18 104 Q16 84 56 76 L128 52 Q168 36 232 40 L292 46 Q344 52 372 74 Q392 84 390 104 Z" fill="url(#body)" stroke="#38e8ff" stroke-opacity=".7" stroke-width="1.5"/>
    <path d="M140 55 Q176 42 228 45 L266 50 Q280 56 282 70 L120 72 Z" fill="url(#glass)"/>
    <line x1="200" y1="46" x2="198" y2="72" stroke="#06080f" stroke-width="4"/>
    <path d="M40 92 H370" stroke="#00853f" stroke-width="3"/><path d="M52 97 H372" stroke="#ffd60a" stroke-width="3"/><path d="M64 102 H374" stroke="#ff3b47" stroke-width="3"/>
    <path d="M372 76 Q386 80 388 90 L366 88 Z" fill="#fff7c2"/>
    <rect x="16" y="82" width="12" height="7" rx="2" fill="#ff3b47"/><rect x="10" y="83" width="6" height="5" fill="#ff3b47" opacity=".4"/>
    <g class="wheel"><circle cx="98" cy="104" r="24" fill="#05070d" stroke="#38e8ff" stroke-opacity=".6" stroke-width="2"/><circle cx="98" cy="104" r="12" fill="#1c2335"/><path d="M98 84 V124 M78 104 H118 M84 90 L112 118 M112 90 L84 118" stroke="#5d6b8c" stroke-width="2.5"/></g>
    <g class="wheel"><circle cx="312" cy="104" r="24" fill="#05070d" stroke="#38e8ff" stroke-opacity=".6" stroke-width="2"/><circle cx="312" cy="104" r="12" fill="#1c2335"/><path d="M312 84 V124 M292 104 H332 M298 90 L326 118 M326 90 L298 118" stroke="#5d6b8c" stroke-width="2.5"/></g>
    <polygon points="230,58 234,68 245,68 236,74 239,84 230,78 221,84 224,74 215,68 226,68" fill="#00d26a" opacity=".0"/>
  </svg>`;

  const baobab = (x, s) => `<g transform="translate(${x} 170) scale(${s})" fill="#0b1a14">
      <path d="M-12 0 Q-16 -40 -9 -70 L9 -70 Q16 -40 12 0 Z"/>
      <path d="M-8 -66 L-34 -98 M-4 -70 L-16 -110 M4 -70 L10 -114 M8 -66 L36 -100 M0 -70 L0 -104" stroke="#0b1a14" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="-36" cy="-104" rx="16" ry="8"/><ellipse cx="-16" cy="-116" rx="14" ry="7"/><ellipse cx="10" cy="-120" rx="16" ry="8"/><ellipse cx="38" cy="-106" rx="16" ry="8"/><ellipse cx="0" cy="-108" rx="10" ry="6"/>
    </g>`;
  const nearLayer = () => `<svg viewBox="0 0 1000 170" preserveAspectRatio="xMidYMax slice">${baobab(90, 1)}${baobab(380, .75)}${baobab(640, 1.15)}${baobab(900, .85)}
      <g fill="#0b1a14"><rect x="200" y="150" width="60" height="20" rx="4"/><rect x="740" y="140" width="80" height="30" rx="4"/></g></svg>`;
  const farLayer = () => {
    let b = "";
    const xs = [0, 40, 70, 120, 150, 210, 250, 300, 330, 470, 520, 560, 610, 660, 700, 760, 800, 860, 900, 950];
    xs.forEach((x, i) => {
      const h = 40 + ((i * 37) % 90);
      b += `<rect x="${x}" y="${220 - h}" width="${28 + (i % 3) * 8}" height="${h}" fill="#141b2e"/>`;
      for (let y = 220 - h + 8; y < 210; y += 14) if ((x + y) % 3 === 0) b += `<rect x="${x + 6}" y="${y}" width="4" height="4" fill="#ffd60a" opacity=".55"/>`;
    });
    // Colline et phare (évocation des Mamelles)
    b += `<path d="M360 220 Q400 150 440 170 Q470 120 520 220 Z" fill="#10172a"/>
          <rect x="463" y="104" width="12" height="40" fill="#1a2440"/><rect x="460" y="98" width="18" height="8" fill="#ffd60a"/>
          <polygon points="478,100 640,80 640,124" fill="#ffd60a" opacity=".12" class="lighthouse"/>`;
    return `<svg viewBox="0 0 1000 220" preserveAspectRatio="xMidYMax slice">${b}</svg>`;
  };

  /* ---------------- Jauge de progression ---------------- */
  const gauge = (pct) => {
    const ticks = Array.from({ length: 11 }, (_, i) => {
      const a = (-210 + i * 24) * Math.PI / 180;
      const r1 = 78, r2 = i % 5 === 0 ? 64 : 70;
      return `<line x1="${100 + r1 * Math.cos(a)}" y1="${100 + r1 * Math.sin(a)}" x2="${100 + r2 * Math.cos(a)}" y2="${100 + r2 * Math.sin(a)}" stroke="${i > 7 ? "#ff3b47" : "#8d97b5"}" stroke-width="${i % 5 === 0 ? 3 : 1.5}"/>`;
    }).join("");
    const L = 2 * Math.PI * 86 * (240 / 360);
    return `<svg class="gauge" viewBox="0 0 200 180" role="img" aria-label="Progression ${pct}%">
      <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#00d26a"/><stop offset=".55" stop-color="#ffd60a"/><stop offset="1" stop-color="#ff3b47"/></linearGradient></defs>
      <circle cx="100" cy="100" r="86" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="8" stroke-dasharray="${L} 999" transform="rotate(150 100 100)" stroke-linecap="round"/>
      <circle class="garc" cx="100" cy="100" r="86" fill="none" stroke="url(#gg)" stroke-width="8" stroke-dasharray="0 999" transform="rotate(150 100 100)" stroke-linecap="round" style="transition:stroke-dasharray 1.6s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 0 6px rgba(255,214,10,.6))" data-l="${L}" data-p="${pct}"/>
      ${ticks}
      <g class="needle" style="transform:rotate(-120deg)" data-p="${pct}"><line x1="100" y1="100" x2="100" y2="34" stroke="#ff3b47" stroke-width="3" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="#ff3b47"/><circle cx="100" cy="100" r="3" fill="#05070d"/></g>
      <text x="100" y="146" text-anchor="middle" font-size="26" font-weight="900">${pct}%</text>
      <text x="100" y="164" text-anchor="middle" font-size="8" fill="#8d97b5" letter-spacing="3" style="fill:#8d97b5">PROGRESSION</text>
    </svg>`;
  };
  const animateGauge = (root) => {
    requestAnimationFrame(() => setTimeout(() => {
      root.querySelectorAll(".garc").forEach((c) => { c.style.strokeDasharray = `${(c.dataset.l * c.dataset.p) / 100} 999`; });
      root.querySelectorAll(".needle").forEach((n) => { n.style.transform = `rotate(${-120 + 2.4 * n.dataset.p}deg)`; });
    }, 150));
  };

  /* ---------------- Vues ---------------- */
  function viewHome() {
    const done = progress();
    const nDone = CH.filter((c) => done[c.id]).length;
    const pct = Math.round((nDone / CH.length) * 100);
    const best = store.get("best", null);
    const speed = Array.from({ length: 9 }, (_, i) => `<i style="top:${10 + i * 11}%;animation-delay:${(i * 0.37) % 1.2}s;width:${60 + (i * 47) % 140}px"></i>`).join("");

    app.innerHTML = `
    <section class="hero">
      <div class="wrap hero-content">
        <span class="eyebrow">Auto-école · Dakar · Sénégal</span>
        <h1><span class="outline">Maîtrise</span><br/><span class="grad">le Code</span><br/>de la route</h1>
        <p class="sub">Panneaux, marquages, feux, priorités : tout le programme du cours de M.&nbsp;NIASSE en modules interactifs, avec simulateurs et un examen blanc chronométré comme le jour J.</p>
        <div class="hero-cta">
          <a class="btn" href="#/cours/${CH[nDone < CH.length ? CH.findIndex((c) => !done[c.id]) : 0].id}">${nDone ? "Reprendre le cours" : "Démarrer le cours"} ${I.arrow}</a>
          <a class="btn ghost" href="#/examen">${I.clock} Examen blanc</a>
        </div>
        <div class="hero-stats">
          <div data-count="${CH.length}">0<span>modules</span></div>
          <div data-count="${QS.length}">0<span>questions</span></div>
          <div data-count="15">0<span>minutes d'examen</span></div>
        </div>
      </div>
      <div class="scene" aria-hidden="true">
        <div class="sun"></div>
        <div class="layer far">${farLayer()}${farLayer()}</div>
        <div class="layer near">${nearLayer()}${nearLayer()}</div>
        <div class="speed-lines">${speed}</div>
        <div class="road"></div>
        ${carSVG()}
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">${Array(2).fill(["Signalisation", "Marquage au sol", "Feux", "Stationnement", "Dépassement", "Priorités", "VDN", "Autoroute à péage", "Front de Terre", "Permis B"].map((s) => `<span>${s}</span>`).join("")).join("")}</div></div>

    <section class="section" id="cours">
      <div class="wrap">
        <div class="dash reveal">
          ${gauge(pct)}
          <div>
            <span class="eyebrow">Ton tableau de bord</span>
            <h2 class="title" style="font-size:clamp(22px,3vw,32px)">${nDone === CH.length ? "Programme bouclé, bravo !" : nDone ? "Belle route, continue !" : "Contact. Prêt à démarrer ?"}</h2>
            <div class="dash-stats">
              <div class="kpi"><strong>${nDone}/${CH.length}</strong><span>modules terminés</span></div>
              <div class="kpi"><strong>${best ? best.s + "/" + best.t : "—"}</strong><span>meilleur examen blanc</span></div>
              <div class="kpi"><strong>${CH.reduce((a, c) => a + c.minutes, 0)} min</strong><span>de cours au total</span></div>
            </div>
          </div>
        </div>

        <div style="margin-top:90px" class="reveal">
          <span class="eyebrow">Le programme</span>
          <h2 class="title">Ton itinéraire</h2>
          <p class="sub">Chaque module se termine par un entraînement ciblé. Suis la route dans l'ordre ou choisis ton étape.</p>
        </div>
        <div class="route">
          ${CH.map((c, i) => `
            <a class="ch-card reveal" style="transition-delay:${(i % 3) * 70}ms" href="#/cours/${c.id}">
              <span class="ch-num">${c.num}</span>
              <span class="ch-icon">${I[c.icon]}</span>
              <span class="kick">${c.kicker}</span>
              <h3>${c.title}</h3>
              <p>${c.summary}</p>
              <div class="ch-bar"><i style="width:${done[c.id] ? 100 : 0}%"></i></div>
              <div class="ch-meta"><span>${I.clock.replace("<svg", '<svg width="13" height="13" style="vertical-align:-2px"')} ${c.minutes} min</span>${done[c.id] ? `<span class="ch-done">${I.check} Terminé</span>` : `<span>Commencer →</span>`}</div>
            </a>`).join("")}
        </div>

        <div class="features">
          ${[
            ["#ffd60a", I.sign, "Panneaux redessinés", "Chaque famille de panneaux en vectoriel net, pour reconnaître forme et couleur en un clin d'œil."],
            ["#38e8ff", I.light, "Simulateurs", "Allume les feux, regarde un dépassement se dérouler, observe qui passe en premier au carrefour."],
            ["#00d26a", I.clock, "Examen blanc", "25 questions, 15 minutes, correction détaillée : les conditions du jour J."],
            ["#ff3b47", I.key, "Progression sauvegardée", "Ton avancement reste sur ton appareil. Reviens quand tu veux, là où tu t'es arrêté."]
          ].map(([c, ic, t, d], i) => `<div class="feature reveal" style="transition-delay:${i * 80}ms"><div class="fi" style="background:${c}1f;color:${c};border:1px solid ${c}55">${ic.replace("<svg", '<svg width="22" height="22"')}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}
        </div>
      </div>
    </section>`;

    animateGauge(app);
    countUp();
    tiltCards();
  }

  function countUp() {
    app.querySelectorAll("[data-count]").forEach((el) => {
      const target = +el.dataset.count; const span = el.querySelector("span").outerHTML;
      if (reduceMotion) { el.innerHTML = target + span; return; }
      const t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 1400); el.innerHTML = Math.round(target * (1 - Math.pow(1 - k, 3))) + span; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
  }

  function tiltCards() {
    if (reduceMotion || !window.matchMedia("(hover: hover)").matches) return;
    app.querySelectorAll(".ch-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", x * 100 + "%"); card.style.setProperty("--my", y * 100 + "%");
        card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ---- Rendu des blocs d'un chapitre ---- */
  function renderBlock(b, ctx) {
    switch (b.type) {
      case "lead": return `<p class="lead reveal">${b.text}</p>`;
      case "text": return `<p class="reveal">${b.text}</p>`;
      case "h": { const id = "s" + (ctx.toc.length + 1); ctx.toc.push({ id, t: b.text }); return `<h2 id="${id}" class="reveal">${b.text}</h2>`; }
      case "callout": return `<div class="callout ${b.tone} reveal">${I[b.tone === "warn" ? "warn" : b.tone === "key" ? "key" : "info"]}<div>${b.text}</div></div>`;
      case "stats": return `<div class="stats">${b.items.map((s, i) => `<div class="stat reveal" style="transition-delay:${i * 70}ms"><strong>${s.value}</strong><span>${s.label}</span></div>`).join("")}</div>`;
      case "checklist": return `<ul class="checklist">${b.items.map((s) => `<li class="reveal">${s}</li>`).join("")}</ul>`;
      case "timeline": return `<div class="timeline">${b.items.map((s, i) => `<div class="tl-item reveal" data-n="${i + 1}"><h4>${s.t}</h4><p>${s.d}</p></div>`).join("")}</div>`;
      case "grid3": case "compare": case "cards": return `<div class="${b.type}">${b.items.map((s, i) => `<div class="card reveal" style="transition-delay:${(i % 3) * 70}ms"><h4>${s.t}</h4><p>${s.d}</p></div>`).join("")}</div>`;
      case "chips": return `<div class="chips reveal">${b.items.map((s) => `<span class="chip">${s}</span>`).join("")}</div>`;
      case "steps": return `<div class="steps">${b.items.map((s) => `<div class="step reveal"><span class="n"></span><div><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join("")}</div>`;
      case "defs": return `<div class="defs-tools reveal"><input class="search" type="search" placeholder="Rechercher un terme (ex. chaussée, rond-point…)" aria-label="Rechercher dans le glossaire" data-defsearch/><button class="btn ghost" data-defall style="padding:11px 16px">Tout déplier</button></div>
        <div class="defs">${b.items.map(([t, d]) => `<button class="def reveal" aria-expanded="false"><h4>${t}</h4><p>${d}</p></button>`).join("")}</div>`;
      case "signs": return `<div class="signs">${SIGNS[b.family].map((s, i) => `<figure class="sign reveal" style="margin:0;transition-delay:${(i % 5) * 50}ms">${signSVG(s.k)}<span>${s.n}</span></figure>`).join("")}</div>`;
      case "distance": return `<div class="distance"><div class="card reveal"><strong>50 m</strong><p>avant le danger <b>en agglomération</b></p></div><div class="card reveal"><strong>150 m</strong><p>avant le danger <b>hors agglomération</b></p></div></div>`;
      case "widget": ctx.widgets.push(b.name); return `<div class="reveal" data-widget="${b.name}"></div>`;
      default: return "";
    }
  }

  function viewChapter(id) {
    const idx = CH.findIndex((c) => c.id === id);
    if (idx < 0) return go("#/");
    const c = CH[idx];
    const ctx = { toc: [], widgets: [] };
    const body = c.blocks.map((b) => renderBlock(b, ctx)).join("");
    const prev = CH[idx - 1], next = CH[idx + 1];
    const nQ = QS.filter((q) => q.c === c.id).length;

    app.innerHTML = `
      <div class="progress-rail"><i></i></div>
      <div class="wrap">
        <section class="ch-hero">
          <span class="big-num" aria-hidden="true">${c.num}</span>
          <div class="crumbs"><a href="#/">Accueil</a> / <a href="#/cours">Cours</a> / <span>${c.title}</span></div>
          <span class="eyebrow" style="margin-top:22px">${c.kicker} · ${c.minutes} min</span>
          <h1>${c.title}</h1>
          <p class="sub">${c.summary}</p>
        </section>
        <div class="ch-layout">
          <aside class="toc" aria-label="Sommaire du chapitre">
            <div class="toc-title">SOMMAIRE</div>
            ${ctx.toc.map((t) => `<a href="#${t.id}" data-toc="${t.id}">${t.t}</a>`).join("")}
          </aside>
          <article class="content">
            ${body}
            ${nQ ? `<div class="mini-quiz-cta reveal"><div><span class="eyebrow">Check-point</span><h3 style="margin-top:8px">Teste-toi sur ce module</h3><p class="muted" style="margin:4px 0 0">${nQ} questions avec correction immédiate.</p></div><a class="btn green" href="#/examen/train/${c.id}">S'entraîner ${I.arrow}</a></div>` : ""}
            <nav class="ch-next" aria-label="Chapitres voisins">
              ${prev ? `<a href="#/cours/${prev.id}"><small>← Précédent</small><strong>${prev.title}</strong></a>` : "<span></span>"}
              ${next ? `<a href="#/cours/${next.id}"><small>Suivant →</small><strong>${next.title}</strong></a>` : `<a href="#/examen"><small>Étape finale →</small><strong>Examen blanc</strong></a>`}
            </nav>
            <div data-end style="height:1px"></div>
          </article>
        </div>
      </div>`;

    ctx.widgets.forEach((w) => { const el = app.querySelector(`[data-widget="${w}"]`); if (el && WIDGETS[w]) WIDGETS[w](el); });

    // Glossaire
    app.querySelectorAll(".def").forEach((d) => d.addEventListener("click", () => d.setAttribute("aria-expanded", d.getAttribute("aria-expanded") !== "true")));
    const ds = app.querySelector("[data-defsearch]");
    if (ds) ds.addEventListener("input", () => {
      const q = ds.value.trim().toLowerCase();
      app.querySelectorAll(".def").forEach((d) => {
        const hit = !q || d.textContent.toLowerCase().includes(q);
        d.style.display = hit ? "" : "none";
        if (q && hit) d.setAttribute("aria-expanded", "true");
      });
    });
    const da = app.querySelector("[data-defall]");
    if (da) da.addEventListener("click", () => {
      const open = da.dataset.open !== "1"; da.dataset.open = open ? "1" : "0"; da.textContent = open ? "Tout replier" : "Tout déplier";
      app.querySelectorAll(".def").forEach((d) => d.setAttribute("aria-expanded", open));
    });
    app.querySelectorAll("[data-toc]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById(a.dataset.toc).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }); }));

    // Barre de progression + scroll-spy + fin de chapitre
    const rail = app.querySelector(".progress-rail i");
    const heads = ctx.toc.map((t) => document.getElementById(t.id));
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      rail.style.width = Math.min(100, p * 100) + "%";
      let cur = null; heads.forEach((el) => { if (el.getBoundingClientRect().top < 160) cur = el.id; });
      app.querySelectorAll("[data-toc]").forEach((a) => a.classList.toggle("on", a.dataset.toc === cur));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onCleanup(() => window.removeEventListener("scroll", onScroll));
    const end = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) markDone(c.id); });
    end.observe(app.querySelector("[data-end]"));
    onCleanup(() => end.disconnect());
  }

  /* ---------------- Widgets interactifs ---------------- */
  const widgetShell = (title, controls, body) => `<div class="widget"><div class="widget-head"><h3>${title}</h3>${controls || ""}</div><div class="widget-body">${body}</div></div>`;

  const WIDGETS = {
    roadAnatomy(el) {
      const parts = {
        trottoir: ["Trottoir", "Réservé aux piétons, revêtu de matériaux durs et clairement séparé du reste de la voie."],
        piste: ["Piste cyclable", "Réservée aux vélos et cyclomoteurs à deux roues. Elle ne fait pas partie de la chaussée."],
        chaussee: ["Chaussée", "Partie revêtue aménagée pour la circulation des véhicules. Ici, divisée en bandes de circulation."],
        bande: ["Bande de circulation", "Portion de chaussée délimitée par des lignes blanches, continues ou discontinues."],
        terre: ["Terre-plein", "Aménagement longitudinal qui sépare les deux chaussées."],
        accot: ["Accotement", "Espace entre la chaussée et le fossé ou le talus, souvent en matériau meuble."],
        voie: ["Voie publique", "L'ensemble : du trottoir à l'accotement, tout ce qui est ouvert à la circulation publique."]
      };
      el.innerHTML = widgetShell("Anatomie d'une voie publique", `<span class="muted" style="font-size:13px">Touchez une zone</span>`, `
        <div class="road-anat"><svg viewBox="0 0 800 270" role="img" aria-label="Vue de dessus d'une voie publique">
          <rect class="hot" data-k="trottoir" x="0" y="0" width="800" height="34" fill="#6b7280"/>
          <g opacity=".35">${Array.from({ length: 20 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="34" stroke="#111"/>`).join("")}</g>
          <rect class="hot" data-k="piste" x="0" y="34" width="800" height="28" fill="#1f7a4d"/>
          <text x="20" y="53" font-size="12" fill="#d1fae5" font-family="Sora">🚲 PISTE CYCLABLE</text>
          <rect class="hot" data-k="chaussee" x="0" y="62" width="800" height="82" fill="#2b2f38"/>
          <rect class="hot" data-k="bande" x="0" y="104" width="800" height="40" fill="#2b2f38"/>
          <line x1="0" y1="103" x2="800" y2="103" stroke="#fff" stroke-width="3" stroke-dasharray="30 40"/>
          <rect class="hot" data-k="terre" x="0" y="144" width="800" height="26" fill="#14532d"/>
          ${Array.from({ length: 16 }, (_, i) => `<circle cx="${25 + i * 50}" cy="157" r="7" fill="#22c55e" opacity=".7"/>`).join("")}
          <rect class="hot" data-k="chaussee" x="0" y="170" width="800" height="76" fill="#2b2f38"/>
          <line x1="0" y1="208" x2="800" y2="208" stroke="#fff" stroke-width="3" stroke-dasharray="30 40"/>
          <rect class="hot" data-k="accot" x="0" y="246" width="800" height="24" fill="#a16207"/>
          <g class="anat-car"><rect x="0" y="113" width="64" height="24" rx="7" fill="#ffd60a"/><rect x="40" y="117" width="14" height="16" rx="3" fill="#0a1020"/></g>
          <g class="anat-car2"><rect x="0" y="180" width="64" height="24" rx="7" fill="#38e8ff"/><rect x="10" y="184" width="14" height="16" rx="3" fill="#0a1020"/></g>
        </svg></div>
        <div class="info-panel" aria-live="polite"><h4>Voie publique</h4><p>${parts.voie[1]}</p></div>`);
      const panel = el.querySelector(".info-panel");
      el.querySelectorAll(".hot").forEach((h) => h.addEventListener("click", () => {
        el.querySelectorAll(".hot").forEach((x) => x.classList.toggle("on", x.dataset.k === h.dataset.k));
        const [t, d] = parts[h.dataset.k];
        panel.innerHTML = `<h4 class="fade-in">${t}</h4><p class="fade-in">${d}</p>`;
      }));
      // voitures qui roulent
      const c1 = el.querySelector(".anat-car"), c2 = el.querySelector(".anat-car2");
      if (!reduceMotion) {
        let raf, t0 = performance.now();
        const loop = (t) => { const k = ((t - t0) / 6000) % 1; c1.setAttribute("transform", `translate(${-80 + k * 960} 0)`); c2.setAttribute("transform", `translate(${880 - ((k * 1.3) % 1) * 960} 0)`); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop); onCleanup(() => cancelAnimationFrame(raf));
      }
    },

    signFamilies(el) {
      const fam = [
        ["autre", "Danger", "Triangle · fond blanc · bord rouge"],
        ["v50", "Interdiction", "Rond · fond blanc · bord rouge"],
        ["obDroite", "Obligation", "Rond · fond bleu · symbole blanc"],
        ["parking", "Indication", "Carré ou rectangle · bleu ou blanc"]
      ];
      el.innerHTML = `<div class="families">${fam.map(([k, t, d]) => `<div class="family">${signSVG(k)}<div><h4>${t}</h4><p>${d}</p></div></div>`).join("")}</div>`;
    },

    balises(el) {
      const b = [
        ["Balise de virage", `<svg viewBox="0 0 120 100"><rect x="10" y="20" width="100" height="44" rx="4" fill="#fff"/><g fill="${RED}"><polygon points="24,26 44,42 24,58 34,58 54,42 34,26"/><polygon points="54,26 74,42 54,58 64,58 84,42 64,26"/><polygon points="84,26 104,42 84,58 94,58 110,46 110,38 94,26"/></g><rect x="56" y="64" width="8" height="34" fill="#888"/></svg>`],
        ["Balise d'intersection", `<svg viewBox="0 0 120 100"><rect x="48" y="8" width="24" height="90" rx="4" fill="#fff"/><rect x="48" y="22" width="24" height="14" fill="${RED}"/><polygon points="50,40 70,40 60,52" fill="#ffc400"/></svg>`],
        ["Balise de bord de route", `<svg viewBox="0 0 120 100"><path d="M50 98 V22 Q50 10 60 10 Q70 10 70 22 V98 Z" fill="#fff"/><rect x="50" y="30" width="20" height="10" fill="#111"/><rect x="54" y="32" width="12" height="6" fill="#ff7a00"/></svg>`],
        ["Balise de danger ponctuel", `<svg viewBox="0 0 120 100"><g transform="translate(60 52)"><rect x="-14" y="-40" width="28" height="80" rx="3" fill="#fff"/>${[-28, -12, 4, 20].map((y) => `<polygon points="-14,${y} 14,${y - 10} 14,${y - 2} -14,${y + 8}" fill="${RED}"/>`).join("")}</g></svg>`]
      ];
      el.innerHTML = `<div class="signs">${b.map(([n, s]) => `<figure class="sign" style="margin:0">${s.replace("<svg", '<svg width="84" height="84"')}<span>${n}</span></figure>`).join("")}</div>`;
    },

    marquage(el) {
      const W = "rgba(255,255,255,.92)";
      const dash = (on, off, h = 4) => `background:repeating-linear-gradient(90deg, ${W} 0 ${on}px, transparent ${on}px ${on + off}px);height:${h}px`;
      const L = [
        ["Ligne continue", "Infranchissable", `background:${W};height:4px`, "Dépassement et changement de voie interdits. On ne la traverse pas non plus pour sortir ou entrer dans une rue, une cour, un garage."],
        ["Ligne discontinue", "Trait 3 m · intervalle 10 m", dash(18, 50), "Dépassement et changement de voie autorisés, si les conditions sont réunies."],
        ["Ligne de dissuasion", "Trait 3 m · intervalle 1,33 m", dash(24, 10), "Remplace une ligne continue sur les routes étroites ou sinueuses : seul le dépassement de véhicules très lents est toléré (tracteur, cycliste…)."],
        ["Ligne d'avertissement", "Trait 3 m · intervalle 1,33 m + flèches", dash(24, 10), "Annonce une ligne continue. On peut terminer un dépassement entamé, mais pas en commencer un."],
        ["Ligne mixte", "Continue + discontinue", `background:linear-gradient(${W},${W}) 0 0/100% 4px no-repeat, repeating-linear-gradient(90deg, ${W} 0 18px, transparent 18px 50px) 0 10px/100% 4px no-repeat;height:14px`, "Seul le conducteur situé du côté de la ligne discontinue peut la franchir."],
        ["Ligne de rive", "Trait 3 m · intervalle 3,50 m", dash(16, 18, 3), "Sépare la chaussée de l'accotement. Peut être franchie pour s'arrêter ou stationner."],
        ["Rive d'autoroute (BAU)", "Trait 38 m · intervalle 14 m", dash(60, 22, 6), "Délimite la bande d'arrêt d'urgence : circulation, arrêt et stationnement interdits sauf panne ou incident."],
        ["Traits larges", "Voies réservées ou d'insertion", dash(36, 14, 9), "Signalent une voie réservée (bus, cycles, véhicules lents) ou une voie d'accélération/décélération."]
      ];
      el.innerHTML = widgetShell("Les lignes au sol", `<span class="muted" style="font-size:13px">Touchez une ligne pour l'animer</span>`,
        `<div class="marq-list">${L.map(([t, tag, css, d], i) => `<button class="marq" aria-pressed="${i === 0}"><div class="strip"><i style="${css}"></i></div><div><span class="tag">${tag}</span><h4>${t}</h4><p>${d}</p></div></button>`).join("")}
         <div class="marq" style="cursor:default"><div class="strip" style="display:flex;align-items:center;justify-content:space-around;color:#fff;font-size:26px">↗ &nbsp; ↗ &nbsp; ↗</div><div><span class="tag">Flèches</span><h4>Flèches de rabattement & directionnelles</h4><p>Les flèches de rabattement indiquent la voie où se rabattre ; les flèches directionnelles imposent la ou les directions à suivre.</p></div></div></div>`);
      el.querySelectorAll("button.marq").forEach((b) => b.addEventListener("click", () => el.querySelectorAll("button.marq").forEach((x) => x.setAttribute("aria-pressed", x === b))));
    },

    feux(el) {
      const PX = (m) => 200 + m * 3.86;
      const F = {
        position: { n: "Feux de position (veilleuses)", r: "Visibles à 150 m", sym: ["#00d26a", "ampoule verte"], d: "Les plus faibles : ils permettent d'être vu, pas de mieux voir. 2 blancs à l'avant, 2 rouges à l'arrière. Par petite pluie, temps gris, à la tombée de la nuit ; aussi comme feux de stationnement hors agglomération la nuit." },
        croisement: { n: "Feux de croisement (codes)", r: "Portée ≈ 30 m", sym: ["#00d26a", "phare vert, rayons vers le bas"], d: "Les plus utilisés et les plus adaptés à la pluie. Faisceau orienté vers le sol et plus long à droite : on croise sans éblouir. En ville, sur route, sur autoroute, de jour comme de nuit si la visibilité baisse." },
        route: { n: "Feux de route (pleins phares)", r: "Portée ≥ 100 m", sym: ["#3b82f6", "phare bleu, rayons droits"], d: "La nuit, sur route non éclairée et sans personne en face. Très éblouissants : repassez en croisement dès qu'un usager arrive. Les « appels de phare » remplacent le klaxon quand il n'est pas recommandé." },
        brouillardAv: { n: "Feux de brouillard avant", r: "Faisceau large et bas", sym: ["#00d26a", "phare vert barré d'une vague"], d: "En complément des feux de croisement par forte pluie, brouillard ou neige ; ou des feux de route sur route sinueuse non éclairée." },
        brouillardAr: { n: "Feu de brouillard arrière", r: "Très lumineux, vers l'arrière", sym: ["#ff9f1c", "symbole orange vers la droite"], d: "Uniquement par brouillard ou neige. Strictement interdit par forte pluie : il éblouit les conducteurs qui suivent." },
        detresse: { n: "Feux de détresse (warning)", r: "Les 4 clignotants ensemble", sym: ["#ff3b47", "double triangle rouge"], d: "Signalent une panne ou une situation dangereuse. Obligatoires si vous êtes arrêté sur la bande d'arrêt d'urgence ou sur la chaussée." }
      };
      el.innerHTML = widgetShell("Simulateur de feux",
        `<div class="seg" role="group" aria-label="Moment de la journée"><button data-time="night" aria-pressed="true">Nuit</button><button data-time="day" aria-pressed="false">Jour</button></div>`,
        `<div class="seg" role="group" aria-label="Type de feux" style="margin-bottom:14px">${Object.keys(F).map((k, i) => `<button data-f="${k}" aria-pressed="${i === 1}">${F[k].n.split(" (")[0]}</button>`).join("")}</div>
        <div class="feux-stage"><svg viewBox="0 0 800 220" aria-hidden="true">
          <defs>
            <linearGradient id="fb" x1="0" x2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".85"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
            <linearGradient id="fbb" x1="0" x2="1"><stop offset="0" stop-color="#cfe8ff" stop-opacity=".9"/><stop offset="1" stop-color="#cfe8ff" stop-opacity="0"/></linearGradient>
            <linearGradient id="fr" x1="1" x2="0"><stop offset="0" stop-color="#ff2a2a" stop-opacity=".85"/><stop offset="1" stop-color="#ff2a2a" stop-opacity="0"/></linearGradient>
            <radialGradient id="glowW"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
            <radialGradient id="glowR"><stop offset="0" stop-color="#ff3b47"/><stop offset="1" stop-color="#ff3b47" stop-opacity="0"/></radialGradient>
            <radialGradient id="glowO"><stop offset="0" stop-color="#ffae00"/><stop offset="1" stop-color="#ffae00" stop-opacity="0"/></radialGradient>
          </defs>
          <g class="stars">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 800}" cy="${(i * 53) % 90}" r="${i % 3 ? 0.8 : 1.4}" fill="#fff" opacity=".6"/>`).join("")}</g>
          <rect x="0" y="150" width="800" height="70" fill="#15181f"/>
          <line x1="0" y1="186" x2="800" y2="186" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="24 30"/>
          <polygon class="beam b-route" points="${PX(0)},130 ${PX(100)},96 ${PX(100)},180" fill="url(#fbb)"/>
          <polygon class="beam b-crois" points="${PX(0)},132 ${PX(30)},146 ${PX(30)},182" fill="url(#fb)"/>
          <polygon class="beam b-fog" points="${PX(0)},140 ${PX(22)},128 ${PX(22)},188" fill="url(#fb)"/>
          <polygon class="beam b-fogR" points="36,128 -20,112 -20,170" fill="url(#fr)" style="transform-origin:100% 50%"/>
          <g transform="translate(36 96)">
            <path d="M0 50 Q2 34 30 30 L60 14 Q86 4 120 8 L140 16 Q160 24 164 44 L166 56 H0 Z" fill="#232b40" stroke="#38e8ff" stroke-opacity=".5"/>
            <path d="M66 18 Q90 8 118 11 L128 30 H58 Z" fill="#0f1830"/>
            <circle cx="34" cy="58" r="13" fill="#05070d" stroke="#555"/><circle cx="132" cy="58" r="13" fill="#05070d" stroke="#555"/>
          </g>
          <circle class="g-front" cx="200" cy="134" r="14" fill="url(#glowW)" opacity="0"/>
          <circle class="g-rear" cx="37" cy="134" r="12" fill="url(#glowR)" opacity="0"/>
          <circle class="g-warnF blink" cx="196" cy="142" r="12" fill="url(#glowO)" opacity="0"/>
          <circle class="g-warnR blink" cx="40" cy="142" r="12" fill="url(#glowO)" opacity="0"/>
          <g font-family="Orbitron, sans-serif" font-size="11" fill="#8d97b5">
            ${[0, 30, 100, 150].map((m) => `<line x1="${PX(m)}" y1="200" x2="${PX(m)}" y2="210" stroke="#8d97b5"/><text x="${PX(m)}" y="203" dy="16" text-anchor="${m === 150 ? "end" : "middle"}">${m} m</text>`).join("")}
            <line x1="${PX(0)}" y1="205" x2="${PX(150)}" y2="205" stroke="#8d97b5" stroke-opacity=".4"/>
          </g>
          <g class="vis150" opacity="0"><line x1="${PX(150)}" y1="60" x2="${PX(150)}" y2="196" stroke="#00d26a" stroke-dasharray="4 4"/><text x="${PX(150) - 6}" y="56" text-anchor="end" font-size="12" fill="#00d26a" font-family="Sora">visible jusqu'ici</text></g>
        </svg></div>
        <div class="info-panel" aria-live="polite"></div>`);
      const svg = el.querySelector("svg"), stage = el.querySelector(".feux-stage"), panel = el.querySelector(".info-panel");
      const q = (s) => svg.querySelector(s);
      const set = (s, on) => { const n = q(s); n.style.opacity = on ? 1 : 0; if (n.classList.contains("beam")) n.style.transform = on ? "scaleX(1)" : "scaleX(.2)"; };
      const show = (k) => {
        set(".b-route", k === "route"); set(".b-crois", k === "croisement" || k === "brouillardAv"); set(".b-fog", k === "brouillardAv"); set(".b-fogR", k === "brouillardAr");
        set(".g-front", k !== "detresse" && k !== "brouillardAr"); set(".g-rear", true); set(".g-warnF", k === "detresse"); set(".g-warnR", k === "detresse");
        set(".vis150", k === "position");
        const f = F[k];
        panel.innerHTML = `<h4 class="fade-in">${f.n}<small>${f.r}</small></h4><p class="fade-in">${f.d}</p>
          <p class="fade-in" style="margin-top:8px!important;display:flex;align-items:center;gap:8px"><span style="width:12px;height:12px;border-radius:3px;background:${f.sym[0]};box-shadow:0 0 10px ${f.sym[0]}"></span><span class="muted">Témoin au tableau de bord : ${f.sym[1]}</span></p>`;
      };
      el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { el.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", x === b)); show(b.dataset.f); }));
      el.querySelectorAll("[data-time]").forEach((b) => b.addEventListener("click", () => {
        el.querySelectorAll("[data-time]").forEach((x) => x.setAttribute("aria-pressed", x === b));
        stage.classList.toggle("day", b.dataset.time === "day"); q(".stars").style.opacity = b.dataset.time === "day" ? 0 : 1;
      }));
      show("croisement");
    },

    curb(el) {
      const curb = (dashed) => `<svg viewBox="0 0 300 90" preserveAspectRatio="none"><rect width="300" height="90" fill="#2b2f38"/><rect y="0" width="300" height="26" fill="#6b7280"/><rect y="26" width="300" height="5" fill="#9ca3af"/><line x1="0" y1="36" x2="300" y2="36" stroke="#ffd60a" stroke-width="5" ${dashed ? 'stroke-dasharray="22 14"' : ""}/><g transform="translate(110 46)"><rect width="80" height="30" rx="8" fill="#38e8ff" opacity=".85"/><rect x="56" y="5" width="14" height="20" rx="3" fill="#0a1020"/></g></svg>`;
      el.innerHTML = `<div class="curb"><div class="card">${curb(false)}<h4>Ligne jaune continue</h4><p>Arrêt <b>et</b> stationnement interdits.</p></div><div class="card">${curb(true)}<h4>Ligne jaune discontinue</h4><p>Arrêt possible, stationnement interdit.</p></div></div>`;
    },

    overtake(el) {
      const steps = ["Visibilité", "Pas d'interdiction", "Rétroviseurs", "Clignotant", "Déboîter +20 km/h", "Se rabattre"];
      el.innerHTML = widgetShell("Dépassement en direct", `<button class="btn" style="padding:9px 16px" data-play>${I.play.replace("<svg", '<svg width="14" height="14"')} Lancer</button>`, `
        <div class="lane" data-lane>
          <div class="ln" style="top:calc(50% - 2px);background:repeating-linear-gradient(90deg,#fff 0 30px,transparent 30px 70px)"></div>
          <div class="ln" style="top:6px;background:#fff;opacity:.6;height:3px"></div><div class="ln" style="bottom:6px;background:#fff;opacity:.6;height:3px"></div>
          <svg class="ov-car" data-truck viewBox="0 0 130 44" style="width:130px;height:44px"><rect x="0" y="2" width="96" height="40" rx="4" fill="#e5e7eb"/><rect x="98" y="6" width="30" height="32" rx="5" fill="#cbd5e1"/><rect x="112" y="10" width="12" height="24" rx="2" fill="#0a1020"/><text x="48" y="27" text-anchor="middle" font-size="12" font-family="Orbitron" fill="#334155">LENT</text></svg>
          <svg class="ov-car" data-me viewBox="0 0 90 40" style="width:90px;height:40px"><rect x="0" y="2" width="90" height="36" rx="10" fill="#ffd60a"/><rect x="54" y="7" width="18" height="26" rx="4" fill="#0a1020"/><rect x="14" y="8" width="14" height="24" rx="3" fill="#0a1020" opacity=".7"/><circle class="bl-l" cx="84" cy="5" r="4" fill="#ff9f1c" opacity="0"/><circle class="bl-l" cx="6" cy="5" r="4" fill="#ff9f1c" opacity="0"/><circle class="bl-r" cx="84" cy="35" r="4" fill="#ff9f1c" opacity="0"/><circle class="bl-r" cx="6" cy="35" r="4" fill="#ff9f1c" opacity="0"/></svg>
        </div>
        <div class="ov-step">${steps.map((s, i) => `<span data-s="${i}">${i + 1}. ${s}</span>`).join("")}</div>`);
      const lane = el.querySelector("[data-lane]"), me = el.querySelector("[data-me]"), truck = el.querySelector("[data-truck]");
      const K = [[0, 4, 1], [0.32, 10, 1], [0.48, 30, 0], [0.7, 62, 0], [0.86, 76, 1], [1, 84, 1]];
      const lerp = (a, b, t) => a + (b - a) * t;
      const ease = (t) => t * t * (3 - 2 * t);
      const pose = (t) => {
        const W = lane.clientWidth, H = lane.clientHeight;
        const yTop = H * 0.25 - 20, yBot = H * 0.75 - 20;
        let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++;
        const [t0, x0, l0] = K[i], [t1, x1, l1] = K[i + 1];
        const k = ease(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));
        const x = lerp(x0, x1, k) / 100 * W, y = lerp(l0 ? yBot : yTop, l1 ? yBot : yTop, k);
        const ang = (l1 - l0) * (k > 0 && k < 1 ? Math.sin(k * Math.PI) * 14 : 0);
        me.style.transform = `translate(${x}px, ${y}px) rotate(${ang}deg)`;
        truck.style.transform = `translate(${(24 + t * 30) / 100 * W}px, ${H * 0.75 - 22}px)`;
        const blinkOn = Math.floor(t * 40) % 2 === 0;
        me.querySelectorAll(".bl-l").forEach((c) => c.setAttribute("opacity", t > 0.2 && t < 0.48 && blinkOn ? 1 : 0));
        me.querySelectorAll(".bl-r").forEach((c) => c.setAttribute("opacity", t > 0.72 && t < 0.88 && blinkOn ? 1 : 0));
        const s = t < 0.08 ? 0 : t < 0.15 ? 1 : t < 0.22 ? 2 : t < 0.34 ? 3 : t < 0.72 ? 4 : 5;
        el.querySelectorAll("[data-s]").forEach((n) => n.classList.toggle("on", +n.dataset.s <= s && t > 0.001));
      };
      pose(0);
      let raf;
      const play = () => {
        cancelAnimationFrame(raf);
        if (reduceMotion) { pose(1); return; }
        const t0 = performance.now();
        const loop = (now) => { const t = Math.min(1, (now - t0) / 8000); pose(t); if (t < 1) raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      };
      el.querySelector("[data-play]").addEventListener("click", play);
      const ro = new ResizeObserver(() => pose(0)); ro.observe(lane);
      onCleanup(() => { cancelAnimationFrame(raf); ro.disconnect(); });
      const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: 0.6 });
      io.observe(lane); onCleanup(() => io.disconnect());
    },

    priority(el) {
      el.innerHTML = widgetShell("Qui passe en premier ?",
        `<div class="seg" role="group" aria-label="Scénario"><button data-sc="inter" aria-pressed="true">Intersection</button><button data-sc="rond" aria-pressed="false">Rond-point</button></div>`,
        `<div style="display:grid;grid-template-columns:minmax(0,420px) 1fr;gap:20px;align-items:center" class="prio-grid">
          <svg viewBox="0 0 400 400" style="width:100%;border-radius:14px;background:#0b2a1c" data-prio aria-hidden="true"></svg>
          <div><div class="info-panel" aria-live="polite" style="margin-top:0"></div><button class="btn ghost" data-replay style="margin-top:14px">${I.play.replace("<svg", '<svg width="14" height="14"')} Rejouer</button></div>
        </div>`);
      const svg = el.querySelector("[data-prio]"), panel = el.querySelector(".info-panel");
      const car = (cls, color, label) => `<g class="${cls}"><g class="rot"><rect x="-22" y="-12" width="44" height="24" rx="7" fill="${color}"/><rect x="6" y="-9" width="10" height="18" rx="2" fill="#0a1020"/></g><text y="-18" text-anchor="middle" font-size="12" font-family="Orbitron" fill="#fff">${label}</text></g>`;
      const scenes = {
        inter: {
          bg: `<rect x="140" y="0" width="120" height="400" fill="#2b2f38"/><rect x="0" y="140" width="400" height="120" fill="#2b2f38"/>
               <line x1="200" y1="0" x2="200" y2="140" stroke="#fff" stroke-dasharray="14 14" stroke-width="3"/><line x1="200" y1="260" x2="200" y2="400" stroke="#fff" stroke-dasharray="14 14" stroke-width="3"/>
               <line x1="0" y1="200" x2="140" y2="200" stroke="#fff" stroke-dasharray="14 14" stroke-width="3"/><line x1="260" y1="200" x2="400" y2="200" stroke="#fff" stroke-dasharray="14 14" stroke-width="3"/>`,
          info: `<h4>Priorité à droite</h4><p>Vous arrivez du bas. Le véhicule bleu arrive par <b>votre droite</b> : il passe en premier. Vous attendez, puis vous traversez.</p>`,
          A: (t) => (t < 0.5 ? [228, lerpC(380, 290, Math.min(1, t / 0.3)), -90] : [228, lerpC(290, -40, (t - 0.5) / 0.5), -90]),
          B: (t) => [lerpC(440, -60, Math.min(1, Math.max(0, (t - 0.05) / 0.55))), 172, 180]
        },
        rond: {
          bg: `<rect x="140" y="0" width="120" height="400" fill="#2b2f38"/><rect x="0" y="140" width="400" height="120" fill="#2b2f38"/><circle cx="200" cy="200" r="118" fill="#2b2f38"/>
               <circle cx="200" cy="200" r="54" fill="#14532d" stroke="#fff" stroke-width="3"/><circle cx="200" cy="200" r="86" fill="none" stroke="#fff" stroke-opacity=".5" stroke-dasharray="10 12" stroke-width="2"/>
               <path d="M150 302 H186 M214 302 H250" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/><g transform="translate(200 200)">${[0, 90, 180, 270].map((a) => `<polygon points="0,-38 7,-30 -7,-30" fill="#fff" opacity=".6" transform="rotate(${a - 90})"/>`).join("")}</g>`,
          info: `<h4>Priorité à gauche (anneau)</h4><p>Le véhicule bleu est déjà sur l'anneau et arrive de <b>votre gauche</b> : il est prioritaire. Vous cédez le passage, puis vous vous engagez.</p>`,
          A: (t) => {
            if (t < 0.55) return [228, lerpC(400, 316, Math.min(1, t / 0.3)), -90];
            if (t < 0.7) return [228, lerpC(316, 285, (t - 0.55) / 0.15), -90];
            const a = (70 - ((t - 0.7) / 0.3) * 160) * Math.PI / 180;
            return [200 + 86 * Math.cos(a), 200 + 86 * Math.sin(a), a * 180 / Math.PI - 90];
          },
          B: (t) => { const a = (215 - Math.min(1, t / 0.6) * 260) * Math.PI / 180; return [200 + 86 * Math.cos(a), 200 + 86 * Math.sin(a), a * 180 / Math.PI - 90]; }
        }
      };
      function lerpC(a, b, k) { k = Math.max(0, Math.min(1, k)); k = k * k * (3 - 2 * k); return a + (b - a) * k; }
      let raf, sc = "inter";
      const draw = (t) => {
        const S = scenes[sc];
        [["A", ".cA"], ["B", ".cB"]].forEach(([k, s]) => { const [x, y, r] = S[k](t); const g = svg.querySelector(s); g.setAttribute("transform", `translate(${x} ${y})`); g.querySelector(".rot").setAttribute("transform", `rotate(${r})`); });
      };
      const run = () => {
        const S = scenes[sc];
        svg.innerHTML = S.bg + car("cB", "#38e8ff", "1") + car("cA", "#ffd60a", "VOUS");
        panel.innerHTML = S.info.replace("<h4>", '<h4 class="fade-in">');
        cancelAnimationFrame(raf);
        if (reduceMotion) { draw(1); return; }
        const t0 = performance.now();
        const loop = (now) => { const t = Math.min(1, (now - t0) / 6000); draw(t); if (t < 1) raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
      };
      el.querySelectorAll("[data-sc]").forEach((b) => b.addEventListener("click", () => { el.querySelectorAll("[data-sc]").forEach((x) => x.setAttribute("aria-pressed", x === b)); sc = b.dataset.sc; run(); }));
      el.querySelector("[data-replay]").addEventListener("click", run);
      run();
      onCleanup(() => cancelAnimationFrame(raf));
      const mq = () => { el.querySelector(".prio-grid").style.gridTemplateColumns = window.innerWidth < 760 ? "1fr" : "minmax(0,420px) 1fr"; };
      mq(); window.addEventListener("resize", mq); onCleanup(() => window.removeEventListener("resize", mq));
    },

    hierarchy(el) {
      const agent = `<svg viewBox="0 0 44 44" class="ico"><circle cx="22" cy="22" r="21" fill="rgba(255,214,10,.12)"/><circle cx="22" cy="12" r="5" fill="#ffd60a"/><path d="M15 36 V22 Q15 18 22 18 Q29 18 29 22 V36" fill="#ffd60a"/><path d="M29 21 L38 12" stroke="#ffd60a" stroke-width="3.5" stroke-linecap="round"/><rect x="16" y="6" width="12" height="3" rx="1" fill="#fff"/></svg>`;
      const feu = `<svg viewBox="0 0 44 44" class="ico"><rect x="14" y="4" width="16" height="36" rx="5" fill="#111" stroke="#444"/><circle cx="22" cy="12" r="4.5" fill="#ff3b47"/><circle cx="22" cy="22" r="4.5" fill="#ffc400" opacity=".4"/><circle cx="22" cy="32" r="4.5" fill="#00d26a" opacity=".4"/></svg>`;
      const H = [
        [agent, "L'agent de circulation", "Ses gestes priment sur tout le reste, même sur un feu vert."],
        [feu, "Les feux tricolores", "S'ils fonctionnent, ils priment sur les panneaux."],
        [signSVG("stop").replace("<svg", '<svg class="ico"'), "Les panneaux", "Stop, cédez le passage, route prioritaire…"],
        [signSVG("prioDroite").replace("<svg", '<svg class="ico"'), "Les règles générales", "Priorité à droite en intersection, à gauche dans le rond-point."]
      ];
      el.innerHTML = `<div class="hier">${H.map(([ic, t, d], i) => `<div class="lvl"><span class="rank">${i + 1}</span>${ic}<div><h4>${t}</h4><p>${d}</p></div></div>`).join("")}</div>`;
    }
  };

  /* ---------------- Quiz ---------------- */
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function viewQuizIntro() {
    const best = store.get("best", null);
    app.innerHTML = `<div class="wrap"><div class="quiz-shell quiz-intro">
      <span class="eyebrow">Salle d'examen</span>
      <h2 class="title">Examen blanc</h2>
      <p class="sub" style="margin:0 auto">Comme le jour J : environ 25 questions en 15 minutes. Correction complète à la fin.${best ? ` Ton record : <b>${best.s}/${best.t}</b>.` : ""}</p>
      <div class="modes">
        <div class="mode reveal"><div class="fi" style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:#ffd60a1f;color:#ffd60a">${I.clock.replace("<svg", '<svg width="22" height="22"')}</div><h3>Examen chronométré</h3><p>25 questions tirées au hasard dans tout le programme, 15 minutes, sans correction pendant l'épreuve.</p><a class="btn" href="#/examen/exam">Commencer ${I.arrow}</a></div>
        <div class="mode reveal"><div class="fi" style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:#00d26a1f;color:#00d26a">${I.book.replace("<svg", '<svg width="22" height="22"')}</div><h3>Entraînement ciblé</h3><p>Choisis un module : correction et explication après chaque réponse.</p>
          <select data-pick aria-label="Choisir un module">${CH.filter((c) => QS.some((q) => q.c === c.id)).map((c) => `<option value="${c.id}">${c.num} · ${c.title}</option>`).join("")}<option value="all">Tout le programme</option></select>
          <button class="btn green" data-go>S'entraîner ${I.arrow}</button></div>
      </div></div></div>`;
    app.querySelector("[data-go]").addEventListener("click", () => go("#/examen/train/" + app.querySelector("[data-pick]").value));
  }

  function viewQuiz(mode, chap) {
    const exam = mode === "exam";
    const pool = exam || chap === "all" ? QS : QS.filter((q) => q.c === chap);
    if (!pool.length) return go("#/examen");
    const list = shuffle(pool).slice(0, exam ? 25 : pool.length).map((q) => {
      const order = q.o.length > 2 ? shuffle(q.o.map((_, i) => i)) : q.o.map((_, i) => i);
      return { ...q, order };
    });
    const answers = [];
    let i = 0, left = 15 * 60, timer = null;
    const title = exam ? "Examen blanc" : chap === "all" ? "Entraînement · tout le programme" : "Entraînement · " + CH.find((c) => c.id === chap).title;

    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    if (exam) {
      timer = setInterval(() => {
        left--; const t = app.querySelector(".timer"); if (t) { t.lastChild.textContent = fmt(left); t.classList.toggle("low", left <= 60); }
        if (left <= 0) { clearInterval(timer); finish(); }
      }, 1000);
      onCleanup(() => clearInterval(timer));
    }

    function render() {
      const q = list[i];
      app.innerHTML = `<div class="wrap"><div class="quiz-shell">
        <div class="quiz-top"><div><span class="eyebrow">${esc(title)}</span></div>${exam ? `<div class="timer" role="timer">${I.clock.replace("<svg", '<svg width="20" height="20"')}<span>${fmt(left)}</span></div>` : `<a class="btn ghost" href="#/examen" style="padding:9px 14px">Quitter</a>`}</div>
        <div class="qbar"><i style="width:${(i / list.length) * 100}%"></i></div>
        <div class="qcard view-enter">
          <div class="qn">QUESTION ${i + 1} / ${list.length}</div>
          ${q.sign ? `<div class="qsign">${signSVG(q.sign)}</div>` : ""}
          <h2>${esc(q.q)}</h2>
          <div class="opts">${q.order.map((oi, n) => `<button class="opt" data-o="${oi}"><span class="l">${"ABCD"[n]}</span><span>${esc(q.o[oi])}</span></button>`).join("")}</div>
          <div data-after></div>
        </div></div></div>`;
      app.querySelectorAll(".opt").forEach((b) => b.addEventListener("click", () => choose(+b.dataset.o)));
    }

    function choose(o) {
      const q = list[i]; answers[i] = o;
      const btns = app.querySelectorAll(".opt");
      const nextBtn = `<div class="quiz-actions"><button class="btn" data-next>${i + 1 < list.length ? "Question suivante" : "Voir mon résultat"} ${I.arrow}</button></div>`;
      if (exam) {
        btns.forEach((b) => { b.disabled = true; if (+b.dataset.o === o) b.style.borderColor = "var(--yellow)"; });
        setTimeout(next, 260);
        return;
      }
      btns.forEach((b) => { b.disabled = true; const v = +b.dataset.o; if (v === q.a) b.classList.add("ok"); else if (v === o) b.classList.add("ko"); });
      app.querySelector("[data-after]").innerHTML = `<div class="explain fade-in"><b>${o === q.a ? "✅ Bonne réponse." : "❌ Pas tout à fait."}</b> ${esc(q.e)}</div>${nextBtn}`;
      app.querySelector("[data-next]").addEventListener("click", next);
      app.querySelector("[data-next]").focus();
    }

    function next() { i++; if (i < list.length) render(); else finish(); }

    function finish() {
      clearInterval(timer);
      const score = list.reduce((s, q, k) => s + (answers[k] === q.a ? 1 : 0), 0);
      const total = list.length, pct = Math.round((score / total) * 100);
      const pass = pct >= 80;
      if (exam) { const b = store.get("best", null); if (!b || score / total > b.s / b.t) store.set("best", { s: score, t: total }); }
      const R = 90, L = 2 * Math.PI * R;
      app.innerHTML = `<div class="wrap"><div class="quiz-shell result view-enter">
        <span class="eyebrow">${esc(title)}</span>
        <svg class="score-ring" viewBox="0 0 220 220" role="img" aria-label="Score ${score} sur ${total}" style="margin-top:20px">
          <circle cx="110" cy="110" r="${R}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14"/>
          <circle class="sr" cx="110" cy="110" r="${R}" fill="none" stroke="${pass ? "#00d26a" : pct >= 50 ? "#ffd60a" : "#ff3b47"}" stroke-width="14" stroke-linecap="round" stroke-dasharray="0 ${L}" transform="rotate(-90 110 110)" style="transition:stroke-dasharray 1.4s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 0 10px currentColor)"/>
          <text x="110" y="118" text-anchor="middle" font-size="44" font-weight="900">${score}<tspan font-size="22" fill="#8d97b5">/${total}</tspan></text>
          <text x="110" y="146" text-anchor="middle" font-size="12" fill="#8d97b5" style="fill:#8d97b5">${pct}%</text>
        </svg>
        <h2>${pass ? "Feu vert ! 🟢" : pct >= 50 ? "Presque ! Encore un effort 🟡" : "Feu rouge : on révise 🔴"}</h2>
        <p class="sub" style="margin:0 auto">${pass ? "Tu es sur la bonne voie pour le jour J." : "Relis les modules où tu as trébuché, puis retente ta chance."} Objectif d'entraînement conseillé : 80 % de bonnes réponses.</p>
        <div class="hero-cta" style="justify-content:center"><a class="btn" href="#/examen/${exam ? "exam" : "train/" + chap}" data-again>Recommencer</a><a class="btn ghost" href="#/cours">Revoir les cours</a></div>
        <div class="review">${list.map((q, k) => `<div class="rv ${answers[k] === q.a ? "ok" : ""}"><b>${k + 1}. ${esc(q.q)}</b><p>${answers[k] === undefined ? "Sans réponse · " : answers[k] === q.a ? "" : "Ta réponse : " + esc(q.o[answers[k]]) + " · "}Bonne réponse : <b>${esc(q.o[q.a])}</b>. ${esc(q.e)}</p></div>`).join("")}</div>
      </div></div>`;
      requestAnimationFrame(() => setTimeout(() => { const c = app.querySelector(".sr"); c.style.strokeDasharray = `${(L * score) / total} ${L}`; }, 100));
      app.querySelector("[data-again]").addEventListener("click", (e) => { e.preventDefault(); route(true); });
      window.scrollTo(0, 0);
      if (pass && !reduceMotion) confetti();
    }

    render();
  }

  function confetti() {
    const cv = document.createElement("canvas"); cv.className = "confetti"; document.body.appendChild(cv);
    const ctx = cv.getContext("2d"); const dpr = window.devicePixelRatio || 1;
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cols = ["#00853f", "#ffd60a", "#ff3b47", "#38e8ff", "#fff"];
    const P = Array.from({ length: 160 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - 0.5) * 14, vy: Math.random() * -12 - 4, r: Math.random() * 6 + 3, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
    let f = 0;
    const loop = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach((p) => { p.vy += 0.28; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore(); });
      if (++f < 220) requestAnimationFrame(loop); else cv.remove();
    };
    loop();
  }

  /* ---------------- Routeur ---------------- */
  const go = (h) => { location.hash = h; };
  let revealIO;
  function route(force) {
    cleanup.forEach((fn) => { try { fn(); } catch { /* ignore */ } }); cleanup = [];
    const h = location.hash.replace(/^#/, "") || "/";
    const parts = h.split("/").filter(Boolean);
    let nav = "home";
    if (parts[0] === "cours" && parts[1]) { viewChapter(parts[1]); nav = "cours"; window.scrollTo(0, 0); }
    else if (parts[0] === "examen") { nav = "examen"; window.scrollTo(0, 0); parts[1] === "exam" ? viewQuiz("exam") : parts[1] === "train" ? viewQuiz("train", parts[2] || "all") : viewQuizIntro(); }
    else if (parts[0] === "cours") { viewHome(); nav = "cours"; requestAnimationFrame(() => document.getElementById("cours").scrollIntoView({ behavior: force ? "auto" : "smooth" })); }
    else { viewHome(); window.scrollTo(0, 0); }

    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === nav));
    app.classList.remove("view-enter"); void app.offsetWidth; app.classList.add("view-enter");

    if (revealIO) revealIO.disconnect();
    revealIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    app.querySelectorAll(".reveal").forEach((n) => revealIO.observe(n));
  }
  window.addEventListener("hashchange", () => route());
  route();
})();
