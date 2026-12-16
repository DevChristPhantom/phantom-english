// Contenido propio. Pregunta: [enunciado, correcta, mala1, mala2, explicación]
const BLOCKS = [
{
id: "b1", level: "Básico I-II · A1", title: "To be, posesivos y saludos",
theory: [
["Verbo to be", "Significa ser o estar.", ["I am (I'm) a developer.", "You / We / They are (they're) students.", "He / She / It is (she's) from Puno."]],
["Negar y preguntar", "Se agrega not, o se pone el verbo delante.", ["I am not tired.", "Is he your teacher? — Yes, he is.", "Where are you from?"]],
["Posesivos", "Van antes del sustantivo.", ["my, your, his, her, its, our, their", "Her name is Ana. His car is red."]]
],
quiz: [
["She ___ a nurse.", "is", "are", "am", "Con he, she, it se usa is."],
["___ you from Juliaca?", "Are", "Is", "Do", "Con you se usa are."],
["My parents ___ at home.", "are", "is", "be", "My parents = they."],
["This is my brother. ___ name is Luis.", "His", "Her", "He", "Para un hombre: his."],
["I ___ not hungry.", "am", "is", "are", "I am."],
["Where ___ your friends from?", "are", "is", "does", "Friends es plural."],
["He is ___ engineer.", "an", "a", "the one", "Antes de sonido vocal: an."],
["We have a dog. ___ name is Toby.", "Its", "It's", "His he", "Its = su (animal o cosa). It's = it is."],
["How old ___ you?", "are", "have", "is", "La edad se dice con to be."],
["One child, two ___.", "children", "childs", "childrens", "Plural irregular."]
],
listening: ["Hello. My name is Carla. I am twenty-four years old and I am from Arequipa. I am a student at the university. My best friend is Diego. He is an engineer.",
[["Where is Carla from?", "Arequipa", "Juliaca", "Cusco", "Dice: I am from Arequipa."], ["What is Diego's job?", "Engineer", "Teacher", "Student", "He is an engineer."], ["How old is Carla?", "24", "20", "42", "Twenty-four."]]],
speaking: ["What is your name and where are you from?", "What do you do?", "Tell me about your family."],
writing: ["Preséntate: nombre, edad, ciudad, profesión y tu familia.", 40, ["Usé am / is / are bien", "Usé al menos dos posesivos", "Mayúsculas en nombres, países y en I"]]
},
{
id: "b2", level: "Básico I-II · A1", title: "Present simple y rutinas",
theory: [
["Uso", "Hábitos, rutinas y hechos.", ["I work every day.", "He works at night. (he/she/it + s)", "She studies, he goes, it watches."]],
["Negativas y preguntas", "Se usa do / does y el verbo va sin s.", ["I don't smoke. She doesn't drive.", "Do you study? Does he work?", "What time do you get up?"]],
["Frecuencia", "Antes del verbo, pero después de to be.", ["always, usually, often, sometimes, never", "I usually walk. He is never late."]]
],
quiz: [
["My sister ___ in a bank.", "works", "work", "working", "Tercera persona: +s."],
["___ he play football?", "Does", "Do", "Is", "Con he: does."],
["They ___ like coffee.", "don't", "doesn't", "aren't", "They + don't."],
["She doesn't ___ TV.", "watch", "watches", "watching", "Después de doesn't, verbo base."],
["I ___ up at six.", "usually get", "get usually", "am usually get", "El adverbio va antes del verbo."],
["He ___ to work by bus.", "goes", "go", "gos", "go → goes."],
["What time ___ you start?", "do", "are", "does", "Con you: do."],
["Maria ___ English on Mondays.", "studies", "studys", "study", "Consonante + y → ies."],
["The class starts ___ 8 o'clock.", "at", "in", "on", "Horas: at."],
["I don't work ___ Sundays.", "on", "at", "in", "Días: on."]
],
listening: ["Peter is a driver. He gets up at five o'clock every day. He usually has bread and coffee for breakfast. He doesn't work on Sundays. On Sundays he plays football with his friends.",
[["What time does Peter get up?", "At five", "At six", "At nine", "He gets up at five."], ["What does he do on Sundays?", "Plays football", "Works", "Studies", "He plays football."], ["What does he drink at breakfast?", "Coffee", "Milk", "Juice", "Bread and coffee."]]],
speaking: ["What time do you usually get up?", "What do you do on weekends?", "What do you like doing in your free time?"],
writing: ["Describe un día normal de tu vida.", 50, ["Usé present simple", "Usé al menos dos adverbios de frecuencia", "Puse las horas con at y los días con on"]]
},
{
id: "b3", level: "Básico I-II · A1", title: "There is, can y present continuous",
theory: [
["There is / There are", "Significa hay.", ["There is a bank near here.", "There are three rooms.", "Is there any milk? There aren't any eggs."]],
["Can / can't", "Habilidad y permiso. El verbo va sin to.", ["I can program. She can't swim.", "Can you help me?"]],
["Present continuous", "Lo que pasa ahora: am/is/are + verbo-ing.", ["I am studying now.", "They are running. (run → running)", "What are you doing?"]]
],
quiz: [
["___ two banks in my street.", "There are", "There is", "They are", "Plural: there are."],
["There isn't ___ water.", "any", "some", "a", "En negativas: any."],
["I can ___ three languages.", "speak", "to speak", "speaking", "Can + verbo base."],
["Look! It ___.", "is raining", "rains", "raining", "Pasa ahora: present continuous."],
["She ___ dinner at the moment.", "is cooking", "cooks", "is cook", "at the moment → continuous."],
["The keys are ___ the table.", "on", "in to", "at of", "Sobre la mesa: on."],
["How ___ money do you have?", "much", "many", "more", "Money es incontable."],
["How ___ brothers do you have?", "many", "much", "long", "Brothers es contable."],
["___ book here is mine.", "This", "These", "Those", "Singular y cerca: this."],
["He usually walks, but today he ___ a taxi.", "is taking", "takes", "take", "Hoy, excepción temporal."]
],
listening: ["Right now I am in my new apartment. There are two bedrooms and there is a small kitchen. There isn't a garden. My mother is cooking and my brother is watching television. I can't help them because I am studying.",
[["How many bedrooms are there?", "Two", "One", "Three", "There are two bedrooms."], ["What is the mother doing?", "Cooking", "Studying", "Watching TV", "My mother is cooking."], ["Why can't the speaker help?", "Studying", "Sleeping", "Working outside", "Because I am studying."]]],
speaking: ["What can you do well?", "Describe your house or your room.", "What are you doing now?"],
writing: ["Describe tu casa y lo que hace tu familia ahora.", 50, ["Usé there is y there are", "Usé present continuous", "Usé preposiciones de lugar"]]
},
{
id: "b4", level: "Básico III-IV · A2", title: "Pasado simple y pasado continuo",
theory: [
["Past simple", "Acciones terminadas. Regulares con -ed.", ["work → worked, study → studied", "go → went, see → saw, buy → bought, have → had", "I visited Cusco last year."]],
["Did", "En negativas y preguntas el verbo vuelve a su forma base.", ["I didn't go.", "Did you see it? Where did you go?", "To be: I was, you were."]],
["Past continuous", "was/were + -ing. Acción en curso, a veces interrumpida.", ["I was sleeping when you called.", "They were playing at 8 pm."]]
],
quiz: [
["Yesterday I ___ to the market.", "went", "go", "goed", "Pasado de go: went."],
["She didn't ___ the email.", "send", "sent", "sends", "Después de didn't: verbo base."],
["___ you study last night?", "Did", "Do", "Were", "Pasado: did."],
["They ___ at home on Monday.", "were", "was", "did", "They were."],
["I ___ when the phone rang.", "was sleeping", "slept", "am sleeping", "Acción en curso interrumpida."],
["He ___ a new laptop last week.", "bought", "buyed", "brought to", "buy → bought."],
["We ___ a great film two days ago.", "saw", "seen", "see", "see → saw."],
["While she ___, he was cooking.", "was reading", "read it", "reads", "Dos acciones simultáneas."],
["When ___ you born?", "were", "did", "are", "Nacer: was / were born."],
["I ___ her yesterday, but she wasn't there.", "called", "call", "was call", "Acción terminada."]
],
listening: ["Last weekend I travelled to Puno with my family. We took a bus in the morning. While we were travelling, it started to rain. In Puno we visited the lake and ate fish. We came back on Sunday night.",
[["How did they travel?", "By bus", "By car", "By train", "We took a bus."], ["What happened during the trip?", "It started to rain", "The bus broke", "They got lost", "It started to rain."], ["What did they eat?", "Fish", "Chicken", "Pizza", "Ate fish."]]],
speaking: ["What did you do last weekend?", "Tell me about a trip you made.", "What were you doing yesterday at 8 pm?"],
writing: ["Cuenta un viaje o un día especial.", 60, ["Verbos en pasado correctos", "Usé didn't o did al menos una vez", "Usé when o while"]]
},
{
id: "b5", level: "Básico III-IV · A2", title: "Comparativos, futuro y obligación",
theory: [
["Comparar", "Cortos: -er / the -est. Largos: more / the most.", ["taller than, the tallest", "more expensive than, the most expensive", "good → better → the best; bad → worse → the worst"]],
["Futuro", "going to para planes; will para decisiones del momento y predicciones.", ["I'm going to study tonight.", "The phone is ringing. I'll answer it."]],
["Obligación", "must / have to / should", ["I have to work. She has to study.", "You mustn't smoke here. (prohibido)", "You don't have to come. (no es necesario)"]]
],
quiz: [
["Lima is ___ than Juliaca.", "bigger", "more big", "biggest", "big → bigger."],
["This is ___ film of the year.", "the best", "the most good", "better", "Superlativo de good."],
["Math is ___ difficult than art.", "more", "most", "much than", "Adjetivo largo: more."],
["Look at those clouds. It ___ rain.", "is going to", "will to", "goes to", "Hay evidencia: going to."],
["A: I'm thirsty. B: I ___ you some water.", "'ll get", "'m getting to", "get", "Decisión en el momento: will."],
["She ___ to wear a uniform.", "has", "have", "must", "She has to."],
["It's free. You ___ pay.", "don't have to", "mustn't", "shouldn't to", "No es necesario."],
["You ___ see a doctor.", "should", "should to", "ought", "Consejo: should + verbo."],
["Today is ___ than yesterday.", "worse", "more bad", "worst", "bad → worse."],
["We ___ visit my uncle next Sunday.", "are going to", "go to will", "will to", "Plan ya decidido."]
],
listening: ["Next month I am going to start a new job in Lima. Lima is much bigger than my town, and it is more expensive. I have to find a room near the office. My mother says I should save money, so I will cook at home.",
[["Where is the new job?", "Lima", "Juliaca", "Tacna", "A new job in Lima."], ["What does the mother advise?", "Save money", "Buy a car", "Stay at home", "I should save money."], ["What must the speaker find?", "A room", "A car", "A school", "Find a room near the office."]]],
speaking: ["What are you going to do next year?", "Compare your city with Lima.", "What do you have to do every day?"],
writing: ["Escribe tus planes y compara dos lugares.", 70, ["Usé going to y will", "Usé comparativo y superlativo", "Usé have to o should"]]
},
{
id: "b6", level: "Intermedio I-II · B1", title: "Present perfect y past perfect",
theory: [
["Present perfect", "have/has + participio. Experiencias o algo que conecta con ahora.", ["I have visited Cusco.", "She has just arrived. Have you ever flown?", "for + duración, since + punto de inicio"]],
["Frente al past simple", "Si dices cuándo (yesterday, in 2020), usa past simple.", ["I have seen that film.", "I saw that film last week."]],
["Continuo y past perfect", "Duración hasta ahora, y el pasado anterior a otro pasado.", ["I have been studying for two hours.", "When I arrived, the bus had left."]]
],
quiz: [
["I ___ here since 2022.", "have lived", "live", "am living", "since → present perfect."],
["She ___ to Spain last year.", "went", "has gone", "has been", "Fecha terminada: past simple."],
["Have you ___ eaten sushi?", "ever", "never not", "yet ever", "ever en preguntas."],
["I haven't finished ___.", "yet", "already not", "since", "yet al final en negativas."],
["He has worked there ___ five years.", "for", "since", "during of", "Duración: for."],
["I'm tired. I ___ all morning.", "have been working", "work", "had work", "Actividad que dura hasta ahora."],
["When we got to the cinema, the film ___.", "had started", "has started", "starts", "Ocurrió antes de llegar."],
["They've ___ sold the house.", "already", "yet", "ago", "already = ya."],
["___ did you buy your phone?", "When", "Since when have", "How long have", "Con did se pregunta un momento terminado."],
["She has ___ to Cusco twice. She's back now.", "been", "gone", "went", "been = fue y volvió."]
],
listening: ["I have worked as a programmer for three years. I have made many websites, but I have never developed a game. Last year I created an app for a local business. Before that, I had studied software engineering at the university.",
[["How long has the speaker worked as a programmer?", "Three years", "One year", "Ten years", "For three years."], ["What has the speaker never done?", "Developed a game", "Made a website", "Created an app", "Never developed a game."], ["When was the app created?", "Last year", "This morning", "Three years ago", "Last year."]]],
speaking: ["Have you ever travelled to another country?", "How long have you been studying English?", "What have you done this week?"],
writing: ["Escribe sobre tu experiencia de estudios y trabajo.", 80, ["Usé present perfect con for o since", "Usé past simple cuando hay fecha", "Usé ever, never, already o yet"]]
},
{
id: "b7", level: "Intermedio I-II · B1", title: "Modales, condicional 1, used to y gerundios",
theory: [
["Posibilidad y consejo", "might / may / could / should", ["It might rain.", "You should rest."]],
["Condicional 1", "If + present, will + verbo.", ["If it rains, I will stay home.", "I won't go unless you come."]],
["Used to", "Hábito pasado. Distinto de be used to (estar acostumbrado).", ["I used to play marbles.", "I'm used to waking up early."]],
["-ing o to", "Depende del primer verbo.", ["enjoy, finish, avoid, mind + -ing", "want, decide, hope, need + to", "preposición + -ing: good at cooking"]]
],
quiz: [
["If I ___ time, I will call you.", "have", "will have", "had", "Tras if: presente."],
["I enjoy ___ novels.", "reading", "to read", "read", "enjoy + -ing."],
["She decided ___ abroad.", "to study", "studying", "study", "decide + to."],
["I ___ smoke, but I quit.", "used to", "use to", "am used to", "Hábito pasado."],
["He is used to ___ at night.", "working", "work", "to work", "be used to + -ing."],
["Take an umbrella. It ___ rain.", "might", "mustn't", "is used to", "Posibilidad."],
["I'm not good at ___.", "drawing", "draw", "to draw", "Preposición + -ing."],
["You won't pass ___ you study.", "unless", "if", "because", "unless = a menos que."],
["Do you mind ___ the window?", "opening", "to open", "open", "mind + -ing."],
["Did you ___ live in Lima?", "use to", "used to", "using to", "Tras did: use to."]
],
listening: ["When I was a child I used to live in the countryside. I enjoyed playing outside. Now I live in the city and I am used to the noise. If I save enough money, I will build a house near my parents.",
[["Where did the speaker live as a child?", "In the countryside", "In the city", "By the sea", "Used to live in the countryside."], ["What is the speaker used to now?", "The noise", "The silence", "The cold", "I am used to the noise."], ["What will they do if they save money?", "Build a house", "Buy a car", "Travel", "I will build a house."]]],
speaking: ["What did you use to do as a child?", "What will you do if you pass the exam?", "Give advice to someone who wants to learn programming."],
writing: ["Compara tu vida de niño con la actual y di tus planes.", 90, ["Usé used to", "Usé un condicional con if", "Usé verbos con -ing y con to"]]
},
{
id: "b8", level: "Intermedio III-IV · B1+", title: "Condicional 2, voz pasiva y reported speech",
theory: [
["Condicional 2", "Situación imaginaria: If + past, would + verbo.", ["If I had money, I would travel.", "If I were you, I'd study."]],
["Voz pasiva", "be + participio. Importa la acción, no quién la hace.", ["English is spoken here.", "The house was built in 1990."]],
["Reported speech", "El tiempo retrocede un paso.", ["\"I am busy\" → He said he was busy.", "\"I will call\" → She said she would call.", "say something / tell someone something"]],
["Phrasal verbs y conectores", "Se aprenden en frases.", ["give up, look for, run out of, find out", "although + oración; despite + sustantivo o -ing"]]
],
quiz: [
["If I ___ rich, I would help my family.", "were", "am", "will be", "Condicional 2: were / past."],
["If she had a car, she ___ drive to work.", "would", "will", "can to", "would + verbo."],
["This bridge ___ in 1950.", "was built", "built", "is building", "Pasiva en pasado."],
["Coffee ___ in Peru.", "is grown", "grows by", "is growing by", "Pasiva en presente."],
["\"I'm tired,\" he said. → He said he ___ tired.", "was", "is being", "were", "am → was."],
["She ___ me that she was leaving.", "told", "said", "spoke", "tell + persona."],
["Don't ___ up. Keep trying.", "give", "get on", "put", "give up = rendirse."],
["We've run ___ of bread.", "out", "off to", "away", "run out of = quedarse sin."],
["___ the rain, we played.", "Despite", "Although", "However", "Despite + sustantivo."],
["___ it was late, he kept working.", "Although", "Despite", "Because of", "Although + oración."]
],
listening: ["Our university library was opened in two thousand fifteen. Thousands of books are kept there. The director said that they were going to add more computers. If I were the director, I would also open it on Sundays.",
[["When was the library opened?", "2015", "2005", "2050", "Two thousand fifteen."], ["What did the director say they would add?", "Computers", "Chairs", "Windows", "More computers."], ["What would the speaker do as director?", "Open on Sundays", "Close early", "Sell books", "Open it on Sundays."]]],
speaking: ["What would you do if you won a lot of money?", "Describe a famous place in Peru. When was it built?", "What advice did someone give you?"],
writing: ["Escribe un correo formal pidiendo información sobre un curso.", 100, ["Saludo formal (Dear ...) y despedida (Kind regards)", "Sin contracciones", "Usé pasiva o condicional", "Dije claramente qué pido"]]
},
{
id: "b9", level: "Avanzado I-II · B2", title: "Condicional 3 y mixtos",
theory: [
["Condicional 3", "Pasado imaginario: If + had + participio, would have + participio.", ["If I had studied, I would have passed."]],
["Mixtos", "Causa pasada, efecto presente.", ["If I had saved money, I would have a car now.", "If I were more careful, I wouldn't have lost it."]],
["Deseos", "wish + pasado o past perfect.", ["I wish I spoke better English.", "I wish I had gone."]]
],
quiz: [
["If I had known, I ___ you.", "would have told", "would tell", "had told", "Condicional 3."],
["If she ___ earlier, she wouldn't have missed the bus.", "had left", "would leave", "has left", "If + past perfect."],
["If I had slept well, I ___ so tired now.", "wouldn't be", "wouldn't have be", "won't be", "Mixto: efecto ahora."],
["I wish I ___ more time today.", "had", "have", "will have", "Deseo presente: pasado."],
["I wish I ___ that yesterday.", "hadn't said", "didn't say it to", "won't say", "Arrepentimiento: past perfect."],
["They would have won if they ___ harder.", "had trained", "would train", "train", "Past perfect tras if."],
["___ I known, I would have come.", "Had", "If had", "Have", "Inversión formal: Had I known."],
["If he were organised, he ___ the keys this morning.", "wouldn't have lost", "doesn't lose", "won't lose", "Rasgo permanente, resultado pasado."],
["Unless you ___ now, you'll be late.", "leave", "will leave", "left", "unless + presente."],
["If only I ___ her number!", "had", "have", "will have", "If only + pasado."]
],
listening: ["I wish I had started learning English at school. If I had practised then, I would speak fluently now. Last year I missed a job opportunity. If my English had been better, they would have hired me.",
[["What does the speaker regret?", "Not starting English earlier", "Leaving school", "Refusing a job", "I wish I had started..."], ["What did the speaker miss?", "A job opportunity", "A flight", "An exam", "Missed a job opportunity."], ["Why weren't they hired?", "Their English was not good enough", "They arrived late", "They had no degree", "If my English had been better..."]]],
speaking: ["Is there anything you wish you had done differently?", "If you hadn't studied software, what would you be doing now?", "What would you have done with more time?"],
writing: ["Escribe sobre una decisión que cambiarías y por qué.", 130, ["Usé condicional 3", "Usé un mixto o wish", "Organicé en párrafos con conectores"]]
},
{
id: "b10", level: "Avanzado I-II · B2", title: "Deducción, pasiva completa, reported y ensayo",
theory: [
["Deducción", "must / might / can't + verbo, o + have + participio para el pasado.", ["He must be at home. (seguro)", "She can't have seen it. (imposible)", "They might have left. (quizá)"]],
["Pasiva en todos los tiempos", "be cambia, el participio no.", ["is being built, has been built, will be built, must be built"]],
["Reported completo", "Preguntas y órdenes.", ["He asked where I lived.", "She asked if I was ready.", "He told me to wait."]],
["Ensayo de opinión", "Introducción, dos argumentos, contraargumento y conclusión.", ["Furthermore, Nevertheless, On the other hand, In conclusion"]]
],
quiz: [
["The lights are off. They ___ gone out.", "must have", "can't have", "should to", "Deducción segura."],
["He ___ have written that; he doesn't speak French.", "can't", "must", "should", "Imposible."],
["The new hospital ___ at the moment.", "is being built", "is building", "has built", "Pasiva continua."],
["The report ___ by Friday.", "must be finished", "must finish it be", "must be finish", "modal + be + participio."],
["She asked me where I ___.", "lived", "do live", "did I live", "Orden afirmativo, tiempo atrás."],
["He asked ___ I liked it.", "if", "that", "did", "Pregunta sí/no: if."],
["The teacher told us ___ talk.", "not to", "to don't", "don't", "tell + not to."],
["The city is polluted; ___, people keep moving there.", "nevertheless", "furthermore", "because", "Contraste."],
["The thief ___ yet.", "hasn't been caught", "hasn't caught", "isn't catching", "Pasiva en present perfect."],
["It's cheap. ___, it's easy to use.", "Furthermore", "However", "Despite", "Agrega una idea."]
],
listening: ["Many people believe that artificial intelligence will replace programmers. Nevertheless, I disagree. Software has to be designed, tested and understood by someone. Furthermore, new tools have always created new jobs. In conclusion, developers must adapt, but they will not disappear.",
[["What is the speaker's opinion?", "Developers will not disappear", "AI will replace them", "Nobody knows", "I disagree / will not disappear."], ["What have new tools always done?", "Created new jobs", "Destroyed jobs", "Lowered salaries", "Created new jobs."], ["What must developers do?", "Adapt", "Resign", "Ignore AI", "Developers must adapt."]]],
speaking: ["Will artificial intelligence replace programmers? Why?", "Should English be compulsory at university?", "Talk about an environmental problem in your region and a solution."],
writing: ["Ensayo de opinión: ¿el inglés debería ser obligatorio en la universidad?", 180, ["Introducción con mi opinión", "Dos argumentos y un contraargumento", "Usé furthermore / nevertheless / in conclusion", "Sin contracciones"]]
}
];
// Diagnóstico y simulacro: se arman con preguntas de los bloques.
