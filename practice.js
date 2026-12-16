// Lectura y ejercicios. READ: [título, texto, preguntas [enunciado, correcta, mala1, mala2, explicación]]
const READ = {
b1: ["My new classmate", "Hi! My name is Rosa and I am twenty-two years old. I am from Ayaviri, but now I am in Juliaca. I am a student of environmental engineering. My classmate is Kevin. He is from Lima and he is very friendly. His parents are doctors. We are not in the same house, but our houses are near.",
[["Where is Rosa from?", "Ayaviri", "Juliaca", "Lima", "I am from Ayaviri."], ["What are Kevin's parents?", "Doctors", "Students", "Engineers", "His parents are doctors."], ["Do Rosa and Kevin live in the same house?", "No", "Yes", "The text does not say", "We are not in the same house."]]],
b2: ["A busy week", "Julio is a mining technician. He works in a mine near Puno for fourteen days and then he rests for seven days. When he is at the mine, he gets up at five and starts work at six. He usually has lunch with his team. When he is at home, he doesn't get up early. He cooks for his family and sometimes plays volleyball.",
[["How long does Julio rest?", "Seven days", "Fourteen days", "Five days", "He rests for seven days."], ["What does he do at home?", "He cooks", "He gets up early", "He works at night", "He cooks for his family."], ["Who does he have lunch with?", "His team", "His family", "Nobody", "With his team."]]],
b3: ["Our library", "There is a small library near the main square. There are two floors. On the first floor there are tables and a few computers, but there isn't a printer. You can borrow three books for one week. Today the library is full because many students are preparing for their exams. A librarian is helping them.",
[["What isn't there?", "A printer", "A computer", "A table", "There isn't a printer."], ["How many books can you borrow?", "Three", "Two", "One", "Three books."], ["Why is it full today?", "Students are preparing for exams", "There is a party", "It is raining", "Because many students are preparing."]]],
b4: ["The day I got lost", "Two years ago I visited Arequipa for the first time. One afternoon I was walking in the centre when my phone stopped working. I did not know the name of my hotel street. While I was looking for help, an old woman asked me if I was all right. She took me to a police station, and an officer found my hotel. I never forgot her kindness.",
[["What happened to the phone?", "It stopped working", "It was stolen", "It fell in water", "My phone stopped working."], ["Who helped first?", "An old woman", "An officer", "A taxi driver", "An old woman asked me."], ["Where did she take the writer?", "To a police station", "To the hotel", "To a shop", "To a police station."]]],
b5: ["Choosing a course", "Lucía has to choose between two English courses. The first one is cheaper, but the classes are bigger. The second one is more expensive; however, students speak much more. She thinks the second course will be better for her, so she is going to save money for two months. Her friend says she should also practise at home.",
[["Which course is cheaper?", "The first", "The second", "Both cost the same", "The first one is cheaper."], ["What is better in the second course?", "Students speak more", "Classes are free", "It is shorter", "Students speak much more."], ["What is Lucía going to do?", "Save money", "Stop studying", "Move away", "She is going to save money."]]],
b6: ["Remote work", "Daniel has worked as a developer since 2023. He has built websites for hotels and travel agencies, and recently he has started a project for a clinic abroad. Before this, he had only worked for local clients. He says that he has improved his English a lot because he has to write reports every week, although he has not had many video calls yet.",
[["Since when has Daniel worked as a developer?", "2023", "2020", "Last week", "Since 2023."], ["What had he done before this project?", "Only worked for local clients", "Worked abroad", "Studied medicine", "He had only worked for local clients."], ["Why has his English improved?", "He writes reports weekly", "He has many video calls", "He lives abroad", "He has to write reports."]]],
b7: ["The lake", "People who live near Lake Titicaca used to drink its water directly. Today some areas are polluted, mainly by waste from nearby cities. If cities treat their water, the lake will slowly recover. Some schools have started teaching children to avoid throwing rubbish into rivers. It might take many years, but experts hope to see changes.",
[["What did people use to do?", "Drink the water directly", "Swim every day", "Throw rubbish", "They used to drink its water."], ["What is the main cause of pollution?", "Waste from cities", "Tourist boats", "Heavy rain", "Waste from nearby cities."], ["What will happen if cities treat water?", "The lake will recover", "Fish will disappear", "Nothing", "The lake will slowly recover."]]],
b8: ["A scholarship letter", "Marta received an email last Monday. It said that she had been selected for a scholarship. All her expenses would be paid for one year. However, she was asked to send a language certificate before March. If she had the certificate already, she would not be worried. Despite her fear, she has not given up: she is studying two hours every night.",
[["What would be paid?", "All her expenses", "Only the flight", "Half the fees", "All her expenses would be paid."], ["What was she asked to send?", "A language certificate", "A photo", "A medical report", "A language certificate."], ["Does she have the certificate?", "No", "Yes", "It is not mentioned", "If she had it, she would not be worried."]]],
b9: ["The interview I missed", "Last year Óscar was invited to an interview with an international company. He did not check his email until two days later, so he missed it. If he had seen the message in time, he might have got the job. He admits that, had he prepared his English earlier, he would have felt confident enough to check for opportunities every day. Now he wishes he had been more careful.",
[["Why did Óscar miss the interview?", "He checked his email late", "He was ill", "He rejected it", "Two days later."], ["What might have happened?", "He might have got the job", "He might have moved", "Nothing", "He might have got the job."], ["What does he wish?", "He had been more careful", "He had a different degree", "He could travel", "He wishes he had been more careful."]]],
b10: ["Do we still need to learn languages?", "Translation software has improved enormously, and some people claim that learning languages will soon be unnecessary. This view is understandable; nevertheless, it overlooks several points. A device can translate words, but it cannot build trust during a conversation. Furthermore, professionals who depend on software may miss subtle meanings. Technology should therefore be seen as a support rather than a replacement.",
[["What is the writer's position?", "Technology supports but does not replace learning", "Languages are unnecessary", "Software never works", "A support rather than a replacement."], ["What can't a device do?", "Build trust", "Translate words", "Improve", "It cannot build trust."], ["What does 'overlooks' mean here?", "Ignores", "Explains", "Accepts", "To overlook = pasar por alto."]]]
};

function reading(b) {
  const [title, text, questions] = READ[b.id];
  return [el("div", { class: "card" }, el("h2", {}, title), el("p", { class: "passage", lang: "en" }, text),
    el("div", { class: "row" }, btn("Escuchar el texto", () => say(text)), btn("Detener", () => speechSynthesis.cancel()),
      btn("Responder preguntas", () => quiz(`Lectura: ${title}`, questions.map(q => ({ q })), {
        top: el("div", { class: "card" }, el("p", { class: "passage", lang: "en" }, text)),
        done: res => {
          res.filter(r => r.ok).forEach(() => (S.pts += 10)); markDay(); save();
          show(el("h1", {}, `${pct(res)} %`), ...review(res), el("div", { class: "row" }, btn("Volver al curso", () => block(b), "primary")));
        }
      }), "primary")))];
}

const clean = s => words(s).join(" ");
/* Ordenar frases y dictado, a partir de los ejemplos de las lecciones. */
function exercises(b) {
  const pool = COURSE[b.id].lessons.flatMap(l => l.ex).filter(([en]) => !/[—/]/.test(en));
  const box = el("div");
  const next = fn => el("div", { class: "row" }, btn("Otra frase", fn, "primary"));
  const result = (out, ok, en) => { out.textContent = ok ? "Correcto, +5 puntos." : `Era: ${en}`; out.className = ok ? "good" : "wrong"; if (ok) { S.pts += 5; markDay(); save(); } };
  function order() {
    const [en, es] = shuffle(pool)[0];
    const chosen = [], answer = el("div", { class: "answer", "aria-label": "Tu frase" }), out = el("p", { "aria-live": "polite" });
    const chips = shuffle(en.split(" ")).map(w => {
      const c = btn(w, () => {
        c.disabled = true; chosen.push([w, c]);
        const picked = btn(w, () => { chosen.splice(chosen.findIndex(x => x[1] === c), 1); c.disabled = false; picked.remove(); }, "chip");
        answer.append(picked);
      }, "chip");
      return c;
    });
    const check = btn("Comprobar", () => { check.disabled = true; result(out, clean(chosen.map(x => x[0]).join(" ")) === clean(en), en); });
    box.replaceChildren(el("div", { class: "card" }, el("h2", {}, "Ordena la frase"), el("p", {}, es), answer, el("div", { class: "row" }, chips), el("div", { class: "row" }, check), out, next(order)));
  }
  function dictation() {
    const [en, es] = shuffle(pool)[0];
    const input = el("input", { type: "text", lang: "en", autocomplete: "off", spellcheck: "false", "aria-label": "Escribe lo que oyes" }), out = el("p", { "aria-live": "polite" });
    const check = btn("Comprobar", () => { check.disabled = true; result(out, clean(input.value) === clean(en), en); });
    box.replaceChildren(el("div", { class: "card" }, el("h2", {}, "Dictado"), el("p", { class: "muted" }, "Escucha y escribe la frase en inglés."),
      el("div", { class: "row" }, btn("Reproducir", () => say(en), "primary"), btn("Ver pista", () => { out.textContent = es; out.className = "muted"; })),
      el("div", { class: "row" }, input, check), out, next(dictation)));
  }
  order();
  return [el("div", { class: "row" }, btn("Ordenar frases", order), btn("Dictado", dictation)), box];
}
