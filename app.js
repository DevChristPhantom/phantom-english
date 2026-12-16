const KEY = "phantom-english-v1";
const PASS = 80;
const app = document.getElementById("app");
let S = { pts: 0, best: {}, errors: [], writing: {}, activity: {}, start: 0, voice: "", rate: 0.95, apiKey: "", model: "claude-opus-5-5" };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY))); } catch (e) {}
let timer = null, activeRec = null, current = "home";

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} nav(); };
const passed = b => (S.best[b.id] || 0) >= PASS;
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  n.append(...kids.flat(2).filter(x => x != null && x !== false));
  return n;
}
const btn = (label, fn, cls) => el("button", { type: "button", onclick: fn, class: cls }, label);
function icon(name) {
  const paths = { play: "M8 5v14l11-7z", mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm6-3a6 6 0 0 1-12 0H4a8 8 0 0 0 7 7.9V23h2v-3.1A8 8 0 0 0 20 12z" };
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  p.setAttribute("d", paths[name]); p.setAttribute("fill", "currentColor");
  s.append(p);
  return s;
}
const listen = (text, label = "Escuchar") => el("button", { type: "button", class: "icon", "aria-label": `${label}: ${text}`, title: label, onclick: () => say(text) }, icon("play"));

/* Voz: se prefieren las voces neuronales (Edge: "Natural"; Chrome: "Google"). */
const englishVoices = () => (window.speechSynthesis?.getVoices() || []).filter(v => /^en[-_]/i.test(v.lang));
const voiceScore = v => (/natural|neural/i.test(v.name) ? 8 : 0) + (/online|google/i.test(v.name) ? 4 : 0) + (/en[-_]US/i.test(v.lang) ? 2 : 0) + (/Aria|Jenny|Ava|Andrew|Emma/.test(v.name) ? 1 : 0);
const bestVoice = () => { const all = englishVoices(); return all.find(v => v.name === S.voice) || all.sort((a, b) => voiceScore(b) - voiceScore(a))[0]; };
function say(text, onend) {
  if (!window.speechSynthesis) { alert("Tu navegador no puede leer en voz alta."); return onend?.(); }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = bestVoice();
  if (v) u.voice = v;
  u.lang = v?.lang || "en-US"; u.rate = S.rate;
  u.onend = () => onend?.();
  speechSynthesis.speak(u);
}

function stopAudio() {
  clearInterval(timer);
  window.speechSynthesis?.cancel();
  if (activeRec) { activeRec.onresult = activeRec.onend = activeRec.onerror = null; activeRec.abort(); activeRec = null; }
}
function show(...nodes) {
  stopAudio();
  app.replaceChildren(...nodes.filter(Boolean));
  window.scrollTo(0, 0);
}

const go = id => { current = id; nav(); };

/* Motor de preguntas. exam=true no muestra la respuesta hasta el final. */
function quiz(title, items, { exam = false, minutes = 0, done, top }) {
  let i = 0;
  const answers = [];
  const clock = el("span", { class: "pill" });
  const box = el("div");
  const finish = () => done(items.map((it, k) => ({ ...it, ok: answers[k] === it.q[1] })));
  show(el("h1", {}, title), top, minutes ? clock : null, box);
  if (minutes) {
    const end = Date.now() + minutes * 60000;
    const tick = () => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      clock.textContent = `Tiempo: ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      if (!s) finish();
    };
    tick(); timer = setInterval(tick, 1000);
  }
  function draw() {
    const [stem, right, w1, w2, why] = items[i].q;
    const info = el("p", { "aria-live": "polite" });
    const next = btn(i === items.length - 1 ? "Ver resultado" : "Siguiente", () => (++i < items.length ? draw() : finish()), "primary");
    next.hidden = true;
    const opts = shuffle([right, w1, w2]).map(o => {
      const b = btn(o, () => {
        answers[i] = o;
        next.hidden = false;
        if (exam) { opts.forEach(x => x.classList.toggle("primary", x === b)); return; }
        opts.forEach(x => { x.disabled = true; if (x.textContent === right) x.classList.add("ok"); });
        if (o !== right) b.classList.add("bad");
        info.textContent = (o === right ? "Correcto. " : "Incorrecto. ") + why;
      }, "opt");
      return b;
    });
    box.replaceChildren(
      el("div", { class: "bar" }, el("i", { style: `width:${(i / items.length) * 100}%` })),
      el("div", { class: "card" }, el("p", { class: "muted" }, `Pregunta ${i + 1} de ${items.length}`), el("h2", {}, stem), opts, info, el("div", { class: "row" }, next))
    );
  }
  draw();
}

const markDay = () => { const d = new Date(); (S.activity ||= {})[dayKey(d)] = true; };
function record(res) {
  markDay();
  for (const r of res) {
    const text = r.q[0];
    S.errors = S.errors.filter(e => e !== text);
    if (r.ok) S.pts += 10; else S.errors.push(text);
  }
}
const pct = res => Math.round(res.filter(r => r.ok).length * 100 / res.length);
const review = res => res.filter(r => !r.ok).map(r =>
  el("div", { class: "card" }, el("p", {}, r.q[0]), el("p", { class: "muted" }, `Respuesta: ${r.q[1]}. ${r.q[4]}`)));
const allQuestions = () => BLOCKS.flatMap(b => [...b.quiz, ...b.listening[1]].map(q => ({ q, ref: b.id })));

const table = rows => el("div", { class: "scroll" }, el("table", {},
  el("thead", {}, el("tr", {}, rows[0].map(c => el("th", { scope: "col" }, c)))),
  el("tbody", {}, rows.slice(1).map(r => el("tr", {}, r.map(c => el("td", {}, c)))))));
const lineEx = ([en, es]) => el("div", { class: "line" }, listen(en), el("p", {}, en, el("small", {}, es)));

function block(b, tab = 0) {
  go(b.id);
  const c = COURSE[b.id];
  const panel = el("div", { role: "tabpanel" });
  const views = [
    ["Lecciones", () => [
      el("div", { class: "card" }, el("h2", {}, "Al terminar podrás"), el("ul", {}, c.goals.map(g => el("li", {}, g)))),
      ...c.lessons.map((l, i) => el("article", { class: "card" },
        el("span", { class: "pill" }, `Lección ${i + 1}`), el("h2", {}, l.t), l.p.map(x => el("p", {}, x)),
        table(l.table), el("h3", {}, "Ejemplos"), l.ex.map(lineEx),
        el("h3", {}, "Errores típicos de hispanohablantes"),
        l.err.map(([bad, good, why]) => el("div", { class: "fix" }, el("s", {}, bad), " → ", el("b", {}, good), el("div", {}, why)))))
    ]],
    ["Lectura", () => reading(b)],
    ["Ejercicios", () => exercises(b)],
    ["Vocabulario", () => [el("p", { class: "muted" }, "La pronunciación escrita es aproximada; guíate por el audio."),
      el("div", { class: "vocab" }, c.vocab.map(([en, es, pr]) => el("div", {}, listen(en), el("span", {}, el("strong", {}, en), ` · ${es}`, el("small", { class: "muted" }, ` [${pr}]`)))))]],
    ["Diálogo", () => {
      const play = i => i < c.dialogue.length && say(c.dialogue[i][1], () => play(i + 1));
      return [el("div", { class: "card" }, el("div", { class: "row" }, btn("Reproducir todo", () => play(0), "primary"), btn("Detener", () => speechSynthesis.cancel())),
        c.dialogue.map(([who, en, es]) => el("div", { class: "line" }, listen(en), el("p", {}, el("strong", {}, `${who}: `), en, el("small", {}, es)))))];
    }],
    ["Pronunciación", () => [el("div", { class: "card" }, el("h2", {}, "Claves de este bloque"), el("ul", {}, c.tip.map(t => el("li", {}, t))),
      el("div", { class: "row" }, btn("Practicar con micrófono", () => pronounce(b), "primary"), btn("Conversar sobre este tema", () => talk(b))))]]
  ];
  const tabs = views.map(([name], i) => el("button", { type: "button", role: "tab", onclick: () => open(i) }, name));
  function open(i) {
    window.speechSynthesis?.cancel();
    tabs.forEach((t, k) => t.setAttribute("aria-selected", String(k === i)));
    panel.replaceChildren(...views[i][1]());
  }
  show(
    el("span", { class: "pill" }, b.level), el("h1", {}, b.title),
    el("div", { class: "row" }, btn("Examen del bloque", () => blockExam(b), "primary"), btn("Writing", () => writing(b)),
      S.best[b.id] != null && el("span", { class: "muted" }, `Mejor nota: ${S.best[b.id]} %`)),
    el("div", { class: "tabs", role: "tablist" }, tabs), panel
  );
  open(tab);
}

function blockExam(b) {
  quiz(`Examen: ${b.title}`, shuffle(b.quiz).slice(0, 15).map(q => ({ q })), {
    done: written => quiz("Listening", b.listening[1].map(q => ({ q })), {
      top: el("div", { class: "card" }, el("p", {}, "Escucha el audio (máximo dos veces) y responde."), btn("Reproducir audio", () => say(b.listening[0]), "primary")),
      done: heard => {
        const res = [...written, ...heard];
        const score = pct(res);
        record(res);
        S.best[b.id] = Math.max(S.best[b.id] || 0, score);
        save();
        show(el("h1", {}, `${score} %`),
          el("p", {}, score >= PASS ? "Aprobado. Sigue con el próximo bloque." : `Necesitas ${PASS} %. Revisa tus errores y repite.`),
          el("div", { class: "card" }, el("p", { class: "muted" }, "Texto del audio"), el("p", {}, b.listening[0])),
          ...review(res),
          el("div", { class: "row" }, btn("Repetir", () => blockExam(b)), btn("Volver a la lección", () => block(b)), btn("Inicio", home, "primary")));
      }
    })
  });
}

function writing(b) {
  go(b.id);
  const [task, min, checks] = b.writing;
  const count = el("p", { class: "muted" });
  const area = el("textarea", { "aria-label": task, spellcheck: "false", lang: "en" });
  area.value = S.writing[b.id] || "";
  const out = el("div", { class: "msg note", "aria-live": "polite", hidden: "" });
  const update = () => { count.textContent = `${area.value.trim() ? area.value.trim().split(/\s+/).length : 0} de ${min} palabras`; };
  area.addEventListener("input", () => { S.writing[b.id] = area.value; save(); update(); });
  update();
  const correct = btn("Corregir con IA", async () => {
    if (!area.value.trim()) return;
    out.hidden = false; out.textContent = "Corrigiendo…"; correct.disabled = true;
    try {
      const r = await claude("Eres profesor de inglés. Corrige el texto del alumno. Responde en español, en texto plano sin markdown: cada error con su corrección y motivo, el texto corregido y una nota de 0 a 20.",
        [{ role: "user", content: `Nivel: ${b.level}\nConsigna: ${task}\n\n${area.value}` }]);
      out.textContent = r.text;
    } catch (e) { out.textContent = e.message; }
    correct.disabled = false;
  }, "primary");
  show(el("h1", {}, "Writing"),
    el("div", { class: "card" }, el("h2", {}, task), area, count,
      checks.map(c => el("label", { class: "check" }, el("input", { type: "checkbox" }), c)),
      el("div", { class: "row" }, S.apiKey ? correct : btn("Activar corrección con IA", settings, "primary"), btn("Volver a la lección", () => block(b)))),
    out);
}

function diagnostic() {
  go("home");
  const items = BLOCKS.flatMap(b => shuffle(b.quiz).slice(0, 3).map(q => ({ q, ref: b.id })));
  quiz("Diagnóstico", items, {
    exam: true,
    done: res => {
      const rows = BLOCKS.map(b => ({ b, ok: res.filter(r => r.ref === b.id && r.ok).length }));
      const first = rows.findIndex(r => r.ok < 3);
      S.start = first < 0 ? BLOCKS.length - 1 : first;
      save();
      show(el("h1", {}, `Empieza en el bloque ${S.start + 1}`),
        el("p", {}, `${BLOCKS[S.start].title} (${BLOCKS[S.start].level}). Acertaste ${res.filter(r => r.ok).length} de ${res.length}.`),
        el("div", { class: "card" }, table([["Bloque", "Aciertos"], ...rows.map(r => [r.b.title, `${r.ok} de 3`])])),
        el("div", { class: "row" }, btn("Abrir mi bloque", () => block(BLOCKS[S.start]), "primary"), btn("Inicio", home)));
    }
  });
}

function mockIntro() {
  go("mock");
  show(el("h1", {}, "Simulacro"), el("div", { class: "card" },
    el("p", {}, "40 preguntas escritas en 45 minutos y 12 de listening. Es un simulacro de práctica: el formato oficial de la UNAJ aún no está confirmado."),
    el("div", { class: "row" }, btn("Empezar", mock, "primary"))));
}

function mock() {
  const written = shuffle(BLOCKS.flatMap(b => shuffle(b.quiz).slice(0, 4).map(q => ({ q }))));
  quiz("Simulacro escrito", written, {
    exam: true, minutes: 45,
    done: w => {
      const audios = shuffle(BLOCKS).slice(0, 4);
      const all = [];
      const run = k => {
        const b = audios[k];
        quiz(`Listening ${k + 1} de ${audios.length}`, b.listening[1].map(q => ({ q })), {
          exam: true,
          top: el("div", { class: "card" }, btn("Reproducir audio", () => say(b.listening[0]), "primary")),
          done: r => {
            all.push(...r);
            if (k + 1 < audios.length) return run(k + 1);
            const res = [...w, ...all];
            record(res); save();
            show(el("h1", {}, `${pct(res)} % · nota ${Math.round(pct(res) / 5)}/20`),
              el("p", {}, `Escrito ${pct(w)} %, listening ${pct(all)} %. Ahora practica el oral.`),
              el("div", { class: "row" }, btn("Practicar oral", () => talk(), "primary"), btn("Inicio", home)),
              ...review(res));
          }
        });
      };
      run(0);
    }
  });
}

document.getElementById("brand").addEventListener("click", e => { e.preventDefault(); home(); });
