// Pronunciación, conversación y ajustes.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

/* Escucha una intervención y devuelve el texto. Se detiene con un silencio. */
function hear(button, { onText, onDone, onError }) {
  if (activeRec) return activeRec.stop();
  window.speechSynthesis?.cancel();
  const rec = (activeRec = new SR());
  rec.lang = "en-US"; rec.interimResults = true;
  let text = "";
  rec.onresult = e => { text = [...e.results].map(r => r[0].transcript).join(" "); onText(text); };
  rec.onerror = e => onError(e.error === "not-allowed" ? "Permite el micrófono en el navegador." : e.error === "no-speech" ? "No te escuché. Intenta otra vez." : `Error de micrófono: ${e.error}`);
  rec.onend = () => { activeRec = null; button.classList.remove("on"); if (text) onDone(text); };
  button.classList.add("on");
  rec.start();
}
const micButton = handlers => {
  const b = el("button", { type: "button", class: "mic", "aria-label": "Hablar o detener" }, icon("mic"));
  b.addEventListener("click", () => hear(b, handlers));
  return b;
};

const words = s => s.toLowerCase().replace(/[’]/g, "'").replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean);
/* Marca qué palabras del modelo aparecen, en orden, en lo que entendió el navegador (subsecuencia común más larga). */
function compare(target, said) {
  const a = words(target), b = words(said);
  const m = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    m[i][j] = a[i] === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
  const res = [];
  for (let i = 0, j = 0; i < a.length; ) {
    if (a[i] === b[j]) { res.push([a[i], true]); i++; j++; }
    else if (j >= b.length || m[i + 1][j] >= m[i][j + 1]) res.push([a[i++], false]);
    else j++;
  }
  return res;
}

function pronounce(b = BLOCKS[S.start]) {
  go("pron");
  const c = COURSE[b.id];
  const phrases = [...c.dialogue.map(d => d[1]), ...c.lessons.flatMap(l => l.ex.map(e => e[0]))].filter(p => !/[—/]/.test(p));
  let i = 0;
  const box = el("div");
  const picker = el("select", { "aria-label": "Tema", onchange: e => pronounce(BLOCKS.find(x => x.id === e.target.value)) },
    BLOCKS.map(x => el("option", { value: x.id, selected: x.id === b.id ? "" : null }, x.title)));
  function draw() {
    const phrase = phrases[i];
    const out = el("div", { "aria-live": "polite" });
    box.replaceChildren(el("div", { class: "card" },
      el("p", { class: "muted" }, `Frase ${i + 1} de ${phrases.length}`), el("h2", {}, phrase),
      el("div", { class: "row" }, listen(phrase),
        btn("Lento", () => { const r = S.rate; S.rate = 0.65; say(phrase); S.rate = r; }),
        SR ? micButton({
          onText: t => { out.textContent = t; },
          onError: msg => { out.textContent = msg; },
          onDone: t => {
            const res = compare(phrase, t);
            const score = Math.round(res.filter(x => x[1]).length * 100 / res.length);
            out.replaceChildren(el("h3", {}, `${score} % de las palabras reconocidas`),
              el("p", {}, res.map(([w, ok]) => el("span", { class: `word ${ok ? "ok" : "bad"}` }, w))),
              el("p", { class: "muted" }, `El navegador entendió: "${t}". Las palabras marcadas en rojo son las que conviene repetir.`));
          }
        }) : el("span", { class: "muted" }, "El micrófono requiere Chrome o Edge.")),
      out,
      el("div", { class: "row" }, btn("Anterior", () => { stopAudio(); i = (i + phrases.length - 1) % phrases.length; draw(); }), btn("Siguiente frase", () => { stopAudio(); i = (i + 1) % phrases.length; draw(); }, "primary"))));
  }
  show(el("h1", {}, "Pronunciación"), el("p", { class: "muted" }, "Escucha, repite y compara. Mide si se te entiende; no evalúa el acento."), picker, box);
  draw();
}

/* Llamada a la API de Claude con la clave que el usuario guarda en este navegador. */
async function claude(system, messages, schema) {
  if (!S.apiKey) throw new Error("Falta tu clave de API. Agrégala en Ajustes.");
  const haiku = /haiku/.test(S.model);
  const body = { model: S.model, max_tokens: 16000, system, messages };
  const output = {};
  if (!haiku) { output.effort = "low"; body.fallbacks = "default"; }
  if (schema) output.format = { type: "json_schema", schema };
  if (Object.keys(output).length) body.output_config = output;
  const headers = { "content-type": "application/json", "x-api-key": S.apiKey, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" };
  if (!haiku) headers["anthropic-beta"] = "server-side-fallback-2026-07-01";
  let res;
  try { res = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers, body: JSON.stringify(body) }); }
  catch (e) { throw new Error("No se pudo conectar. Revisa tu internet."); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const hint = { 401: "La clave no es válida.", 429: "Demasiadas solicitudes; espera un momento.", 529: "El servicio está saturado; reintenta." }[res.status];
    throw new Error(hint || data.error?.message || `Error ${res.status}`);
  }
  if (data.stop_reason === "refusal") throw new Error("El tutor no puede responder a eso. Prueba otra frase.");
  if (data.stop_reason === "max_tokens") throw new Error("La respuesta quedó incompleta. Reintenta.");
  return { text: data.content.filter(x => x.type === "text").map(x => x.text).join(""), content: data.content };
}

const SCENES = [
  ["oral", "Examen oral", "an English placement oral exam at a Peruvian university. You are the examiner", "Good morning. Please introduce yourself.",
    ["Tell me about your daily routine.", "What did you do last weekend?", "What are your plans for next year?", "Have you ever had a difficult experience? Tell me about it.", "Should English be compulsory at university? Why?"]],
  ["job", "Entrevista de trabajo", "a job interview for a software developer position. You are the interviewer", "Hi, thanks for coming. Tell me about yourself.",
    ["Why did you study software engineering?", "What projects have you developed?", "What are you good at?", "What would you do if a deadline was impossible?", "Do you have any questions for me?"]],
  ["friend", "Charla con un amigo", "a relaxed chat between friends. You are a friendly native speaker", "Hey! How's your week going?",
    ["What do you do in your free time?", "What's your favourite place in Peru?", "Did you watch anything good lately?", "What would you do with a month off?", "Tell me about your family."]],
  ["travel", "Viaje y servicios", "a travel situation: hotel, restaurant and asking for directions. You play the local staff", "Good evening, welcome to our hotel. How can I help you?",
    ["How many nights are you going to stay?", "Would you like breakfast included?", "What would you like to eat?", "Is there anything else you need?", "How was your stay?"]]
];

const SCHEMA = {
  type: "object", additionalProperties: false, required: ["reply", "feedback"],
  properties: {
    reply: { type: "string", description: "Your next turn, in English, in character. One to three short sentences ending in a question." },
    feedback: { type: "string", description: "En español: corrige los errores de la última intervención del alumno y da una versión más natural. Cadena vacía si no hay nada que corregir." }
  }
};

function talk(b) {
  go("talk");
  const scene = el("select", { id: "scene" }, SCENES.map(s => el("option", { value: s[0] }, s[1])), b && el("option", { value: "topic", selected: "" }, `Tema: ${b.title}`));
  show(el("h1", {}, "Conversación"),
    el("div", { class: "card" },
      el("p", {}, S.apiKey ? "Tutor con IA activo: responde a lo que digas y te corrige." : "Modo guiado, sin IA: el tutor hace preguntas fijas y no corrige. Para una conversación real, agrega tu clave en Ajustes."),
      el("label", { for: "scene" }, "Situación"), scene,
      el("div", { class: "row" }, btn("Empezar", () => session(scene.value, b), "primary"), !S.apiKey && btn("Activar tutor con IA", settings))));
}

function session(id, b) {
  const topic = id === "topic";
  const s = topic ? ["topic", b.title, `a conversation to practise: ${b.lessons || b.title}. You are a patient English teacher`, b.speaking[0], b.speaking.slice(1)]
    : SCENES.find(x => x[0] === id);
  const level = topic ? b.level : BLOCKS[S.start].level;
  const system = `This is a spoken role-play: ${s[2]}. The student is a Spanish speaker from Peru practising for an English level exam (current level: ${level}). Your "reply" is read aloud by a speech synthesizer, so write natural spoken English matched to that level, without markdown or emoji. React to what the student actually said before asking the next question. The student's text comes from speech recognition, so ignore punctuation and capitalisation.`;
  const chat = el("div", { class: "chat", "aria-live": "polite" });
  const status = el("p", { class: "muted", "aria-live": "polite" });
  const history = [];
  let turn = 0, busy = false;
  const add = (text, cls = "msg") => { const m = el("div", { class: cls }, text); chat.append(m); m.scrollIntoView({ block: "nearest" }); return m; };
  const tutor = text => { const m = add(text); m.append(" ", listen(text, "Repetir")); say(text); };

  async function answer(text) {
    if (busy || !text.trim()) return;
    busy = true;
    add(text, "msg me");
    if (!S.apiKey) {
      const n = words(text).length;
      if (n < 8) add("Respuesta corta. Agrega un porqué o un ejemplo.", "msg note");
      tutor(turn < s[4].length ? s[4][turn++] : "Great job. That is the end of our practice.");
      busy = false;
      return;
    }
    status.textContent = "El tutor está pensando…";
    history.push({ role: "user", content: text });
    try {
      const r = await claude(system, history, SCHEMA);
      const data = JSON.parse(r.text);
      history.push({ role: "assistant", content: r.content });
      if (!chat.isConnected) return;
      if (data.feedback) add(data.feedback, "msg note");
      tutor(data.reply);
      status.textContent = "";
    } catch (e) {
      history.pop();
      status.textContent = e.message;
    }
    busy = false;
  }

  const input = el("input", { type: "text", lang: "en", "aria-label": "Escribe tu respuesta en inglés", placeholder: "O escribe tu respuesta en inglés" });
  const form = el("form", { class: "row", onsubmit: e => { e.preventDefault(); const v = input.value; input.value = ""; answer(v); } }, input, el("button", { type: "submit" }, "Enviar"));
  show(el("h1", {}, s[1]), chat,
    el("div", { class: "card" },
      el("div", { class: "row" }, SR ? micButton({ onText: t => { status.textContent = t; }, onError: m => { status.textContent = m; }, onDone: t => { status.textContent = ""; answer(t); } }) : null,
        el("p", { class: "muted" }, SR ? "Pulsa, habla y haz una pausa para enviar." : "El micrófono requiere Chrome o Edge.")),
      status, form),
    btn("Terminar", () => talk()));
  // La API exige que el primer mensaje sea del usuario; el saludo se registra como contexto.
  history.push({ role: "user", content: "(Start the role-play.)" }, { role: "assistant", content: s[3] });
  tutor(s[3]);
}

function settings() {
  go("settings");
  const voices = el("select", { id: "voice", onchange: e => { S.voice = e.target.value; save(); } });
  const fill = () => voices.replaceChildren(el("option", { value: "" }, "Automática (la mejor disponible)"),
    ...englishVoices().sort((a, b) => voiceScore(b) - voiceScore(a)).map(v => el("option", { value: v.name, selected: v.name === S.voice ? "" : null }, `${v.name} (${v.lang})`)));
  fill();
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { if (voices.isConnected) fill(); };
  const rate = el("input", { id: "rate", type: "range", min: "0.6", max: "1.2", step: "0.05", value: String(S.rate), oninput: e => { S.rate = Number(e.target.value); save(); } });
  const key = el("input", { id: "key", type: "password", autocomplete: "off", placeholder: S.apiKey ? "Clave guardada" : "sk-ant-…" });
  const model = el("select", { id: "model", onchange: e => { S.model = e.target.value; save(); } },
    [["claude-opus-5-5", "Claude Opus 5.5: mejor corrección"], ["claude-haiku-5-5", "Claude Haiku 5.5: mucho más barato"]].map(([v, t]) => el("option", { value: v, selected: v === S.model ? "" : null }, t)));
  const msg = el("p", { "aria-live": "polite" });
  show(el("h1", {}, "Ajustes"),
    el("div", { class: "card" }, el("h2", {}, "Voz"),
      el("p", { class: "muted" }, "Abre la app en Microsoft Edge para usar voces neuronales (las que dicen Natural), mucho más humanas."),
      el("label", { for: "voice" }, "Voz en inglés"), voices, el("label", { for: "rate" }, "Velocidad"), rate,
      el("div", { class: "row" }, btn("Probar voz", () => say("Hello! I'm your English tutor. How are you feeling about the exam?"), "primary"))),
    el("div", { class: "card" }, el("h2", {}, "Tutor con IA"),
      el("p", {}, "Usa tu propia clave de la API de Claude (console.anthropic.com). Se cobra por uso, aparte de cualquier suscripción de claude.ai."),
      el("p", { class: "muted" }, "La clave se guarda solo en este navegador. No publiques la app con tu clave guardada ni la compartas."),
      el("label", { for: "key" }, "Clave de API"), key, el("label", { for: "model" }, "Modelo"), model,
      el("div", { class: "row" }, btn("Guardar clave", () => { if (key.value.trim()) { S.apiKey = key.value.trim(); key.value = ""; key.placeholder = "Clave guardada"; save(); msg.textContent = "Guardada."; } }, "primary"),
        btn("Borrar clave", () => { S.apiKey = ""; key.placeholder = "sk-ant-…"; save(); msg.textContent = "Clave borrada."; })), msg),
    el("div", { class: "card" }, el("h2", {}, "Progreso"), btn("Borrar mi progreso", () => {
      if (confirm("¿Borrar puntos, notas y textos guardados?")) { Object.assign(S, { pts: 0, best: {}, errors: [], writing: {}, start: 0 }); save(); home(); }
    })));
}

home();
