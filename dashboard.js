// Panel: menú lateral, barra superior e inicio.
const LEVELS = [["#6d5df6", "#efedfe"], ["#0ea5a4", "#e2f7f6"], ["#f97316", "#fff0e3"], ["#e0447c", "#fdeaf1"], ["#2563eb", "#e6eefe"]];
const levelColor = b => LEVELS[Math.floor(BLOCKS.indexOf(b) / 2) % LEVELS.length];
const svgNS = "http://www.w3.org/2000/svg";
function svg(viewBox, shapes) {
  const s = document.createElementNS(svgNS, "svg");
  s.setAttribute("viewBox", viewBox); s.setAttribute("aria-hidden", "true");
  for (const [tag, attrs, text] of shapes) {
    const n = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (text) n.textContent = text;
    s.append(n);
  }
  return s;
}
const line = d => svg("0 0 24 24", [["path", { d, fill: "none", stroke: "currentColor", "stroke-width": 1.8, "stroke-linecap": "round", "stroke-linejoin": "round" }]]);
const ICONS = {
  home: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",
  talk: "M4 5h16v11H9l-5 4z",
  pron: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3",
  mock: "M7 3h10v18H7zM10 8h4M10 12h4M10 16h2",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4"
};

/* Ilustración propia de cada curso: formas y una palabra clave del bloque. */
const WORDS = ["am · is · are", "every day", "there is", "went", "will", "have done", "if…", "would", "had been", "must be"];
function art(b) {
  const k = BLOCKS.indexOf(b), [c, soft] = levelColor(b);
  return svg("0 0 240 110", [
    ["rect", { width: 240, height: 110, fill: soft }],
    ["circle", { cx: 200 - (k % 3) * 14, cy: 24 + (k % 2) * 8, r: 34, fill: c, opacity: .18 }],
    ["circle", { cx: 36 + (k % 4) * 8, cy: 100, r: 44, fill: c, opacity: .12 }],
    ["rect", { x: 28, y: 26, width: 150, height: 52, rx: 16, fill: "#fff" }],
    ["path", { d: "M52 76l-4 18 22-17z", fill: "#fff" }],
    ["text", { x: 103, y: 58, "text-anchor": "middle", "font-size": 19, "font-weight": 700, fill: c, "font-family": "Segoe UI, sans-serif" }, WORDS[k]],
    ["circle", { cx: 207, cy: 80, r: 14, fill: c }],
    ["path", { d: "M202 74l12 6-12 6z", fill: "#fff" }]
  ]);
}

function nav() {
  const item = (id, label, fn, mark) => el("button", { type: "button", "aria-current": current === id ? "page" : null, onclick: fn }, mark, el("span", {}, label));
  document.getElementById("nav").replaceChildren(
    item("home", "Inicio", home, line(ICONS.home)),
    item("talk", "Conversación", () => talk(), line(ICONS.talk)),
    item("pron", "Pronunciación", () => pronounce(), line(ICONS.pron)),
    item("mock", "Simulacro", mockIntro, line(ICONS.mock)),
    item("settings", "Ajustes", settings, line(ICONS.settings)),
    el("div", { class: "group" }, "Mis cursos"),
    ...BLOCKS.map((b, k) => item(b.id, b.title, () => block(b), el("span", { class: "num", style: `--c:${levelColor(b)[0]}` }, passed(b) ? "✓" : String(k + 1))))
  );
  const pts = document.getElementById("points");
  if (pts) pts.textContent = `${S.pts} pts`;
}

const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function calendar() {
  const today = new Date(), cells = ["L", "M", "M", "J", "V", "S", "D"].map(d => el("b", {}, d));
  const offset = (new Date(2026, 11, 1).getDay() + 6) % 7;
  for (let i = 0; i < offset; i++) cells.push(el("span"));
  for (let d = 1; d <= 31; d++) {
    const key = dayKey(new Date(2026, 11, d));
    const cls = [d === 24 && "exam", key === dayKey(today) && "today", S.activity?.[key] && "studied"].filter(Boolean).join(" ");
    cells.push(el("span", { class: cls || null, title: d === 24 ? "Examen (meta)" : S.activity?.[key] ? "Estudiaste" : null }, String(d)));
  }
  return el("div", { class: "card" }, el("h2", {}, "Diciembre 2026"), el("div", { class: "cal" }, cells),
    el("p", { class: "muted" }, "Verde: días con práctica. Rojo: tu meta, el 24."));
}

/* Reparte los bloques pendientes entre los días que quedan. */
function plan() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.max(1, Math.round((new Date(2026, 11, 24) - today) / 86400000) - 1);
  const pending = BLOCKS.filter((b, k) => k >= S.start && !passed(b));
  if (!pending.length) return el("div", { class: "card" }, el("h2", {}, "Plan"), el("p", {}, "Bloques listos. Haz simulacros y conversación."));
  const per = Math.ceil(pending.length / days), rows = [];
  for (let i = 0; i < pending.length; i += per) {
    const date = new Date(today); date.setDate(date.getDate() + i / per);
    rows.push(el("li", {}, el("b", {}, i === 0 ? "Hoy" : date.toLocaleDateString("es-PE", { weekday: "short", day: "numeric" })),
      el("span", {}, pending.slice(i, i + per).map(b => `Bloque ${BLOCKS.indexOf(b) + 1}`).join(" y "))));
  }
  rows.push(el("li", {}, el("b", {}, "23 dic"), el("span", {}, "Simulacro y oral")));
  return el("div", { class: "card" }, el("h2", {}, "Tu plan"), el("ul", { class: "plan" }, rows));
}

function home() {
  go("home");
  const days = Math.max(0, Math.ceil((new Date(2026, 11, 24) - new Date()) / 86400000));
  const done = BLOCKS.filter(passed).length;
  const next = BLOCKS.find((b, k) => k >= S.start && !passed(b)) || BLOCKS.find(b => !passed(b)) || BLOCKS[0];
  const pending = allQuestions().filter(x => S.errors.includes(x.q[0]));
  const notes = BLOCKS.map(b => S.best[b.id]).filter(n => n != null);
  const stat = (label, value, color) => el("div", { class: "stat", style: `--c:${color}` }, el("small", {}, label), el("strong", {}, value));
  const course = b => el("button", { type: "button", class: "course", onclick: () => block(b) }, art(b),
    el("span", { class: "body" }, el("small", {}, b.level), el("strong", {}, b.title),
      el("span", { class: "bar" }, el("i", { style: `width:${Math.min(100, S.best[b.id] || 0)}%;background:${levelColor(b)[0]}` })),
      el("small", {}, passed(b) ? "Aprobado" : S.best[b.id] != null ? `Mejor nota ${S.best[b.id]} %` : "Sin empezar")));
  const action = (title, text, fn, color) => el("button", { type: "button", class: "action", style: `--c:${color}`, onclick: fn }, el("strong", {}, title), el("small", {}, text));
  show(el("div", { class: "dash" },
    el("div", {},
      el("div", { class: "welcome" },
        el("div", {}, el("h1", {}, "Hola, Christian"), el("p", {}, `Te toca: ${next.title}.`),
          el("div", { class: "row" }, btn("Continuar curso", () => block(next), "primary"), btn("Hacer diagnóstico", diagnostic))),
        svg("0 0 200 140", [
          ["circle", { cx: 100, cy: 74, r: 62, fill: "#fff", opacity: .16 }],
          ["rect", { x: 52, y: 62, width: 96, height: 58, rx: 8, fill: "#fff" }],
          ["rect", { x: 40, y: 120, width: 120, height: 8, rx: 4, fill: "#c7c2ff" }],
          ["path", { d: "M78 82h44M78 96h28", stroke: "#6d5df6", "stroke-width": 7, "stroke-linecap": "round" }],
          ["path", { d: "M100 12l52 20-52 20-52-20z", fill: "#2e2668" }],
          ["path", { d: "M74 43v14c12 10 40 10 52 0V43l-26 10z", fill: "#453a94" }],
          ["circle", { cx: 160, cy: 52, r: 9, fill: "#fbbf24" }]
        ])),
      el("div", { class: "stats" },
        stat("Días para el 24", String(days), "#e0447c"),
        stat("Bloques aprobados", `${done}/${BLOCKS.length}`, "#0ea5a4"),
        stat("Promedio", notes.length ? `${Math.round(notes.reduce((a, b) => a + b, 0) / notes.length)} %` : "—", "#6d5df6"),
        stat("Puntos", String(S.pts), "#f97316")),
      el("div", { class: "actions" },
        action("Conversación", "Habla con el tutor", () => talk(), "#6d5df6"),
        action("Pronunciación", "Repite y compara", () => pronounce(), "#0ea5a4"),
        action("Simulacro", "Escrito y listening", mockIntro, "#f97316"),
        pending.length ? action(`Mis errores (${pending.length})`, "Repásalos", () => quiz("Repaso de errores", shuffle(pending).slice(0, 20), { done: r => { record(r); save(); home(); } }), "#e0447c") : null),
      el("h2", {}, "Mis cursos"),
      el("div", { class: "courses" }, BLOCKS.map(course))),
    el("div", { class: "side" }, calendar(), plan())));
}
