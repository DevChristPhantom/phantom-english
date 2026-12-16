// Ampliación: 2 lecciones y 10 preguntas de examen por bloque.
(() => {
const L = (t, p, table, ex, err) => ({ t, p, table, ex, err });
const add = (id, lessons, quiz) => {
  COURSE[id].lessons.push(...lessons);
  BLOCKS.find(b => b.id === id).quiz.push(...quiz);
};

add("b1", [
L("Demostrativos y genitivo con 's", ["This y these señalan algo cercano; that y those, algo lejano. This y that son singulares; these y those, plurales.", "Para decir 'de alguien' se agrega 's al dueño: Ana's house. Si el plural ya termina en s, solo se agrega el apóstrofo: my parents' room."],
[["", "Cerca", "Lejos"], ["Singular", "this", "that"], ["Plural", "these", "those"]],
[["This is my brother's laptop.", "Esta es la laptop de mi hermano."], ["Those are our students.", "Esos son nuestros alumnos."], ["My parents' house is small.", "La casa de mis padres es pequeña."], ["Whose bag is this? It's Maria's.", "¿De quién es este bolso? Es de María."]],
[["The house of my friend.", "My friend's house.", "Con personas se usa 's."], ["These is my book.", "This is my book.", "Singular: this."]]),
L("Números, fechas y deletreo", ["En los exámenes orales suelen pedirte deletrear tu nombre, decir tu número y tu fecha de nacimiento.", "Trece y treinta suenan parecido: thirteen acentúa el final y thirty el inicio. Los años se dicen de dos en dos: 1999 es nineteen ninety-nine."],
[["Número", "Cardinal", "Ordinal"], ["1", "one", "first"], ["2", "two", "second"], ["3", "three", "third"], ["5", "five", "fifth"], ["12", "twelve", "twelfth"], ["20", "twenty", "twentieth"]],
[["My birthday is on the fifth of May.", "Mi cumpleaños es el cinco de mayo."], ["How do you spell your surname?", "¿Cómo se deletrea su apellido?"], ["I was born in two thousand one.", "Nací en 2001."]],
[["My birthday is the five.", "My birthday is on the fifth.", "Las fechas usan ordinales."]])
], [
["___ are my keys over there.", "Those", "That", "This", "Plural y lejos: those."],
["This is ___ car.", "Peter's", "Peters", "of Peter", "Posesión de persona: 's."],
["___ is your birthday? It's in June.", "When", "Where", "Who", "Pregunta por fecha."],
["A: Are they doctors? B: No, they ___.", "aren't", "isn't", "don't", "Respuesta corta con to be."],
["___ bag is this? It's mine.", "Whose", "Who's", "Who", "Whose = de quién."],
["My mother is ___ accountant.", "an", "a", "some", "Sonido vocal: an."],
["We ___ from Puno; we're from Cusco.", "aren't", "not", "don't", "We are not."],
["Today is the ___ of December.", "twelfth", "twelve", "twelveth", "Ordinal de 12."],
["I have two ___.", "boxes", "boxs", "box", "Termina en x: +es."],
["Look at ___ man over there.", "that", "these", "those", "Singular y lejos."]
]);

add("b2", [
L("Gustos y preferencias", ["Like, love, enjoy y hate suelen ir seguidos de verbo con -ing. Would like va con to y sirve para pedir cortésmente."],
[["Expresión", "Intensidad", "Ejemplo"], ["love", "me encanta", "I love cooking."], ["enjoy", "disfruto", "I enjoy reading."], ["don't mind", "no me molesta", "I don't mind waiting."], ["can't stand", "no soporto", "I can't stand being late."], ["would like", "quisiera", "I'd like to learn."]],
[["She likes listening to music.", "Le gusta escuchar música."], ["What kind of films do you like?", "¿Qué tipo de películas te gustan?"], ["I would like a cup of coffee.", "Quisiera una taza de café."]],
[["I like very much football.", "I like football very much.", "El objeto va pegado al verbo."], ["Me likes coffee.", "I like coffee.", "El sujeto es quien gusta."]]),
L("Preguntas de sujeto y con How", ["Cuando who o what es el sujeto, no se usa do ni does: Who lives here?", "How se combina para preguntar cantidad, frecuencia, distancia o duración."],
[["Pregunta", "Averigua"], ["How often…?", "frecuencia"], ["How long…?", "duración"], ["How far…?", "distancia"], ["How much…?", "precio o cantidad"]],
[["Who cooks in your house?", "¿Quién cocina en tu casa?"], ["How long does it take to get there?", "¿Cuánto se tarda en llegar?"], ["How far is the university?", "¿Qué tan lejos está la universidad?"]],
[["Who does live here?", "Who lives here?", "Who sujeto no usa does."]])
], [
["I enjoy ___ to music.", "listening", "listen", "to listen", "enjoy + -ing."],
["Who ___ in this office?", "works", "does work", "work", "Who es sujeto."],
["How ___ do you go to the gym? Twice a week.", "often", "long", "far", "Frecuencia."],
["My father never ___ breakfast.", "skips", "skip", "doesn't skip", "Never ya es negativo; verbo con s."],
["I'd like ___ a question.", "to ask", "asking", "ask", "would like + to."],
["___ your parents live with you?", "Do", "Does", "Are", "Parents es plural."],
["She ___ her homework in the evening.", "does", "do", "makes", "do homework."],
["We have lunch ___ noon.", "at", "in", "on", "Horas y momentos: at."],
["How ___ does the bus take? One hour.", "long", "often", "many", "Duración."],
["He ___ usually tired on Fridays.", "is", "does", "be", "To be va antes del adverbio."]
]);

add("b3", [
L("Preposiciones de lugar y direcciones", ["En las preguntas de ubicación y en el oral suelen pedirte describir dónde está algo o cómo llegar."],
[["Preposición", "Significa"], ["in", "dentro de"], ["on", "sobre"], ["under", "debajo de"], ["opposite", "en frente de"], ["between", "entre"], ["next to", "al lado de"]],
[["Go straight on and turn right.", "Siga recto y doble a la derecha."], ["The bank is opposite the church.", "El banco está frente a la iglesia."], ["It's on the second floor.", "Está en el segundo piso."]],
[["In front of the street.", "Across the street.", "Al otro lado de la calle es across."], ["Turn to right.", "Turn right.", "Sin to."]]),
L("Contables, incontables y cuantificadores", ["Los incontables no tienen plural ni llevan a: water, money, information, advice, furniture.", "A lot of sirve para ambos; many para contables y much para incontables. A few y a little significan unos pocos."],
[["", "Contable", "Incontable"], ["Mucho", "many books", "much water"], ["Poco", "a few books", "a little water"], ["Ambos", "a lot of books", "a lot of water"]],
[["I have a little money left.", "Me queda un poco de dinero."], ["There are a few chairs in the room.", "Hay unas cuantas sillas."], ["Can you give me some advice?", "¿Me das un consejo?"]],
[["An information.", "Some information.", "Information es incontable."], ["Informations.", "Information.", "No tiene plural."]])
], [
["The cat is ___ the bed, I can't see it.", "under", "on", "between", "Debajo: under."],
["I need ___ information.", "some", "an", "many", "Incontable."],
["There are only ___ students today.", "a few", "a little", "much", "Contable plural."],
["The school is ___ the park and the bank.", "between", "among of", "next", "Entre dos: between."],
["___ there any sugar?", "Is", "Are", "Have", "Sugar es incontable."],
["Be quiet! The baby ___.", "is sleeping", "sleeps", "sleep", "Ocurre ahora."],
["I ___ what you mean.", "understand", "am understanding", "understanding", "Verbo de estado."],
["___ you help me, please?", "Can", "Do can", "Are", "Pedido con can."],
["She's ___ on the sofa.", "lying", "lieing", "lying down to", "lie → lying."],
["Turn left ___ the traffic lights.", "at", "in", "to", "En un punto: at."]
]);

add("b4", [
L("Conectores para narrar", ["Una buena historia usa secuencia y causa. Esto sube tu nota en writing y en speaking."],
[["Función", "Conectores"], ["Empezar", "first, at first, one day"], ["Seguir", "then, after that, later"], ["Sorpresa", "suddenly"], ["Causa y efecto", "because, so"], ["Cerrar", "finally, in the end"]],
[["First we packed our bags.", "Primero hicimos las maletas."], ["The road was closed, so we took another one.", "La carretera estaba cerrada, así que tomamos otra."], ["In the end, everything was fine.", "Al final todo salió bien."]],
[["At the end we went home.", "In the end we went home.", "Al final de una historia: in the end."]]),
L("Used in preguntas: when, while, as", ["When introduce una acción corta o un momento; while introduce una acción larga. As también puede indicar simultaneidad."],
[["Estructura", "Ejemplo"], ["past continuous + when + past simple", "I was cooking when she arrived."], ["while + past continuous", "While I was cooking, he read."], ["when + past simple + past simple", "When she arrived, we ate."]],
[["He broke his arm while he was skating.", "Se rompió el brazo patinando."], ["What were you doing when the earthquake started?", "¿Qué hacías cuando empezó el sismo?"]],
[["When I was walk.", "When I was walking.", "Falta -ing."]])
], [
["The sun ___ when we left home.", "was shining", "shines", "is shining", "Fondo de la historia."],
["I ___ my keys yesterday.", "lost", "losed", "have lose", "lose → lost."],
["___ he work there in 2020?", "Did", "Was", "Does", "Pasado con verbo normal."],
["She ___ me a present last week.", "gave", "gived", "was give", "give → gave."],
["We were tired, ___ we went to bed early.", "so", "because", "but", "Consecuencia."],
["How long ___ did you move here?", "ago", "before of", "since", "ago."],
["They ___ TV while we were working.", "were watching", "watch", "are watching", "Acciones simultáneas."],
["I ___ able to sleep last night.", "wasn't", "didn't", "don't", "be able: was."],
["He ___ the question and answered it.", "read", "readed", "reads to", "read no cambia en pasado."],
["When the teacher came in, the students ___ up.", "stood", "standed", "were stand", "stand → stood."]
]);

add("b5", [
L("Too, enough y as…as", ["Too indica exceso y va antes del adjetivo. Enough indica suficiencia: va después del adjetivo y antes del sustantivo."],
[["Forma", "Ejemplo"], ["too + adjetivo", "It's too expensive."], ["adjetivo + enough", "He isn't old enough."], ["enough + sustantivo", "We have enough time."], ["not as … as", "It's not as cold as yesterday."]],
[["This exercise is too difficult for me.", "Este ejercicio es demasiado difícil para mí."], ["Are you old enough to drive?", "¿Tienes edad para conducir?"], ["My house is as big as yours.", "Mi casa es tan grande como la tuya."]],
[["Enough big.", "Big enough.", "Enough va después del adjetivo."], ["I am too happy (muy).", "I am very happy.", "Too implica un problema."]]),
L("Hacer planes, ofrecer y sugerir", ["Muchas preguntas de examen son de respuesta funcional: qué se dice en cada situación."],
[["Situación", "Frase"], ["Sugerir", "Why don't we…? / Let's… / How about + -ing?"], ["Ofrecer", "Shall I…? / Would you like…?"], ["Aceptar", "Sure, I'd love to."], ["Rechazar", "I'm afraid I can't."]],
[["How about going to the cinema?", "¿Qué tal si vamos al cine?"], ["Shall I open the window?", "¿Abro la ventana?"], ["I'd love to, but I have to work.", "Me encantaría, pero tengo que trabajar."]],
[["How about to go?", "How about going?", "Tras about, -ing."]])
], [
["The coffee is ___ hot to drink.", "too", "enough", "very much", "Exceso: too."],
["He isn't ___ to reach the shelf.", "tall enough", "enough tall", "too tall", "adjetivo + enough."],
["___ we go for a walk?", "Shall", "Let's", "How about", "Shall we + verbo."],
["How about ___ pizza tonight?", "ordering", "to order", "order", "about + -ing."],
["This bag isn't as heavy ___ that one.", "as", "than", "that", "as … as."],
["I promise I ___ late again.", "won't be", "am not going be", "don't be", "Promesa: will."],
["You ___ park here; it's forbidden.", "mustn't", "don't have to", "shouldn't to", "Prohibición."],
["She is the ___ student in the class.", "youngest", "younger", "most young", "Superlativo."],
["A: Would you like to come? B: I'd ___ to.", "love", "loving", "loved it", "I'd love to."],
["He ___ to get up early tomorrow.", "has", "must", "should", "has to."]
]);

add("b6", [
L("Ever, never, already, yet, just, still", ["La posición de estos adverbios se pregunta mucho en los exámenes."],
[["Palabra", "Posición", "Significado"], ["ever / never", "antes del participio", "alguna vez / nunca"], ["already / just", "antes del participio", "ya / recién"], ["yet", "al final", "todavía / ya (negativa, pregunta)"], ["still", "antes de haven't", "aún"]],
[["I have just had lunch.", "Acabo de almorzar."], ["I still haven't received it.", "Aún no lo he recibido."], ["It's the best film I have ever seen.", "Es la mejor película que he visto."]],
[["I have finished already yet.", "I have already finished.", "No se combinan."]]),
L("Been, gone y have got", ["Has been: fue y volvió. Has gone: fue y sigue allá.", "Have got significa tener, igual que have, sobre todo en inglés británico: I've got a car."],
[["Frase", "Sentido"], ["He has been to Lima.", "Conoce Lima; ya volvió."], ["He has gone to Lima.", "Está allá o en camino."], ["I've got two exams.", "Tengo dos exámenes."]],
[["She has gone to the bank.", "Ella se fue al banco."], ["Have you got a minute?", "¿Tienes un minuto?"]],
[["I've been in Cusco twice.", "I've been to Cusco twice.", "Visitas: been to."]])
], [
["I ___ haven't seen the results.", "still", "yet", "already", "still + haven't."],
["She has ___ to the shop; she'll be back soon.", "gone", "been", "went", "Sigue fuera."],
["This is the first time I ___ here.", "have been", "am being", "was being", "the first time + present perfect."],
["How long ___ you known her?", "have", "did", "are", "Situación que continúa."],
["He ___ for this company from 2019 to 2021.", "worked", "has worked", "works", "Periodo cerrado."],
["We've been waiting ___ 9 o'clock.", "since", "for", "during", "Punto de inicio."],
["After she ___ the report, she went home.", "had finished", "has finished", "finishes", "Anterior en el pasado."],
["I've just ___ your message.", "read", "readed", "reading", "Participio de read."],
["Have you finished your thesis ___?", "yet", "still", "ever since", "yet en preguntas."],
["My eyes hurt because I ___ all day.", "have been reading", "read", "am read", "Actividad reciente con efecto."]
]);

add("b7", [
L("Segundas intenciones: verbos con ambos", ["Stop, remember, forget y try cambian de significado según lleven -ing o to."],
[["Verbo", "+ -ing", "+ to"], ["stop", "dejar de hacerlo", "detenerse para hacer"], ["remember", "recordar haber hecho", "acordarse de hacer"], ["try", "probar como solución", "intentar lograr"]],
[["I stopped smoking two years ago.", "Dejé de fumar hace dos años."], ["Remember to bring your ID.", "Acuérdate de traer tu DNI."], ["Try restarting the computer.", "Prueba reiniciando la computadora."]],
[["Don't forget sending it.", "Don't forget to send it.", "Algo pendiente: to."]]),
L("Dar consejo y expresar obligación pasada", ["Para consejos: should, ought to y had better (advertencia). El pasado de must y have to es had to."],
[["Forma", "Uso"], ["should / ought to", "consejo"], ["had better", "más te vale"], ["had to", "tuve que"], ["didn't have to", "no hizo falta"]],
[["You had better hurry up.", "Más vale que te apures."], ["I had to work last Sunday.", "Tuve que trabajar el domingo."], ["You ought to see a dentist.", "Deberías ver a un dentista."]],
[["I musted go.", "I had to go.", "Must no tiene pasado."], ["You had better to go.", "You had better go.", "Sin to."]])
], [
["Remember ___ the door before you leave.", "to lock", "locking", "lock", "Tarea pendiente."],
["You had better ___ now.", "leave", "to leave", "leaving", "had better + base."],
["Yesterday I ___ stay late.", "had to", "must", "should to", "Pasado de obligación."],
["If you press this button, the machine ___.", "starts", "would start", "started", "Condicional cero."],
["He avoids ___ at night.", "driving", "to drive", "drive", "avoid + -ing."],
["I'll wait here until you ___.", "come back", "will come back", "came back", "Tras until, presente."],
["She suggested ___ a taxi.", "taking", "to take", "take to", "suggest + -ing."],
["We can't afford ___ a new car.", "to buy", "buying", "buy", "afford + to."],
["I'm not used to ___ so early.", "getting up", "get up", "got up", "used to + -ing."],
["___ you study, you might fail.", "Unless", "If", "When", "A menos que."]
]);

add("b8", [
L("Oraciones de relativo", ["Who para personas, which para cosas, where para lugares y whose para posesión. That puede reemplazar a who o which en las especificativas.", "Con comas la información es extra y no se puede usar that."],
[["Pronombre", "Se refiere a"], ["who", "personas"], ["which", "cosas"], ["where", "lugares"], ["whose", "posesión"]],
[["The man who lives next door is a doctor.", "El hombre que vive al lado es médico."], ["This is the city where I was born.", "Esta es la ciudad donde nací."], ["My laptop, which is very old, still works.", "Mi laptop, que es muy vieja, aún funciona."]],
[["The woman which called.", "The woman who called.", "Personas: who."], ["My car, that is red, is new.", "My car, which is red, is new.", "Tras coma no va that."]]),
L("Causativo y preguntas indirectas", ["Have something done: alguien hace algo para ti.", "Las preguntas indirectas suenan más formales y mantienen el orden afirmativo."],
[["Directa", "Indirecta"], ["Where is the office?", "Could you tell me where the office is?"], ["When does it start?", "Do you know when it starts?"]],
[["I had my phone repaired yesterday.", "Ayer me arreglaron el celular."], ["Could you tell me how much it costs?", "¿Me podría decir cuánto cuesta?"]],
[["Do you know where is it?", "Do you know where it is?", "Orden afirmativo."]])
], [
["The student ___ got the highest mark is my cousin.", "who", "which", "whose", "Persona: who."],
["That's the house ___ I grew up.", "where", "which", "what", "Lugar: where."],
["The girl ___ father is a judge studies here.", "whose", "who's", "who", "Posesión."],
["I had my hair ___ yesterday.", "cut", "cutted", "to cut", "have something done."],
["Could you tell me what time ___?", "it is", "is it", "does it be", "Pregunta indirecta."],
["The results ___ next week.", "will be published", "will publish", "are publish", "Pasiva futura."],
["He asked me to ___ the door.", "close", "closing", "closed", "ask + persona + to."],
["If I ___ speak Chinese, I'd work in Asia.", "could", "can", "will", "Condicional 2."],
["The exam was ___ difficult that many failed.", "so", "such", "too much", "so + adjetivo + that."],
["They carried ___ a survey.", "out", "up", "off to", "carry out = realizar."]
]);

add("b9", [
L("Modales perfectos: should have y otros", ["Sirven para criticar o lamentar el pasado."],
[["Forma", "Significa"], ["should have + participio", "debiste hacerlo y no lo hiciste"], ["shouldn't have", "no debiste"], ["could have", "podías y no lo hiciste"], ["needn't have", "lo hiciste sin necesidad"]],
[["You should have told me.", "Debiste decírmelo."], ["I could have studied harder.", "Pude haber estudiado más."], ["You needn't have paid for it.", "No hacía falta que lo pagaras."]],
[["I should had gone.", "I should have gone.", "Tras modal, have."]]),
L("Alternativas a if", ["En niveles altos aparecen expresiones que reemplazan a if."],
[["Expresión", "Significa"], ["provided that", "siempre que"], ["as long as", "mientras"], ["in case", "por si"], ["but for", "de no ser por"], ["supposing", "suponiendo que"]],
[["I'll go as long as you come with me.", "Iré siempre que vengas conmigo."], ["Take a jacket in case it gets cold.", "Lleva casaca por si hace frío."], ["But for your help, I would have failed.", "De no ser por tu ayuda, habría fallado."]],
[["In case of you need me.", "In case you need me.", "Ante una oración no va of."]])
], [
["You ___ have told me; now it's too late.", "should", "must to", "would to", "Reproche."],
["Take an umbrella ___ it rains.", "in case", "unless", "provided", "Por si acaso."],
["You can borrow it ___ you return it today.", "as long as", "in case", "despite", "Condición."],
["I wish you ___ making that noise.", "would stop", "stop", "will stop", "Queja: wish + would."],
["If I had taken the job, I ___ in Lima now.", "would be living", "had lived", "will live", "Mixto."],
["It's time we ___ home.", "went", "go", "will go", "It's time + pasado."],
["I'd rather you ___ smoke here.", "didn't", "don't", "won't", "would rather + pasado."],
["He ___ have called, but he forgot.", "could", "can", "must to", "Posibilidad no realizada."],
["But ___ the rain, we would have finished.", "for", "of", "if", "But for."],
["Were I you, I ___ it.", "would accept", "accept", "had accept", "Inversión formal."]
]);

add("b10", [
L("Inversión y énfasis", ["Tras expresiones negativas al inicio se invierte el orden. Las oraciones con It is … that y What … is destacan una idea."],
[["Estructura", "Ejemplo"], ["Never have I…", "Never have I seen such a crowd."], ["Not only … but also", "Not only is it cheap, but it is also fast."], ["What … is", "What I need is practice."], ["It is … that", "It is effort that matters."]],
[["What worries me is the deadline.", "Lo que me preocupa es la fecha límite."], ["Not only did he pass, but he got the best mark.", "No solo aprobó, sacó la mejor nota."]],
[["Never I have seen it.", "Never have I seen it.", "Hay inversión."]]),
L("Formación de palabras", ["Los exámenes de nivel B2 piden transformar una raíz en sustantivo, adjetivo o adverbio."],
[["Sufijo", "Crea", "Ejemplo"], ["-tion / -ment", "sustantivo", "education, improvement"], ["-ful / -less", "adjetivo", "useful, useless"], ["-ly", "adverbio", "quickly"], ["un- / in- / dis-", "negativo", "unfair, incorrect, disagree"]],
[["Technology has improved our daily lives.", "La tecnología ha mejorado nuestra vida."], ["It is impossible to know for certain.", "Es imposible saberlo con certeza."]],
[["He speaks fluent.", "He speaks fluently.", "Modifica al verbo: adverbio."]])
], [
["Never ___ such a beautiful place.", "have I seen", "I have seen", "I saw have", "Inversión."],
["Not only ___ he late, but he was also rude.", "was", "did", "he was", "Inversión con to be."],
["The government should invest in ___.", "education", "educate", "educative", "Sustantivo."],
["His explanation was completely ___.", "useless", "uselessly", "unuse", "Adjetivo negativo."],
["She answered all the questions ___.", "correctly", "correct", "correction", "Adverbio."],
["___ I like about this city is its people.", "What", "That", "Which", "What … is."],
["The road must ___ been closed; there are no cars.", "have", "of", "had", "Deducción pasada."],
["He is said ___ a genius.", "to be", "being", "that is", "Pasiva impersonal."],
["The price has risen ___.", "significantly", "significant", "significance", "Adverbio."],
["Many people ___ with this idea.", "disagree", "are disagree", "don't agreed", "Verbo negativo."]
]);
add("b2", [
L("In, on, at para el tiempo (guía completa)", ["Piensa de lo grande a lo preciso: in para periodos largos, on para un día concreto, at para un momento exacto.", "Con next, last, this y every no se usa preposición: next Monday, last year, this morning."],
[["Preposición", "Se usa con", "Palabras"], ["in", "siglos, años, meses, estaciones, partes del día", "in 2026, in December, in summer, in the morning"], ["on", "días, fechas, un día + parte", "on Friday, on 24th December, on Monday morning, on my birthday"], ["at", "horas y momentos", "at 7:00, at noon, at night, at the weekend, at Christmas"], ["sin preposición", "next, last, this, every, today, tomorrow", "next week, last night, every day"]],
[["The exam is on Thursday at nine in the morning.", "El examen es el jueves a las nueve de la mañana."], ["I was born in 2001, on the third of May.", "Nací en 2001, el tres de mayo."], ["See you next Friday.", "Nos vemos el próximo viernes."]],
[["On next Monday.", "Next Monday.", "Con next no va preposición."], ["In the night.", "At night.", "Es una excepción fija."]])
], [
["The course starts ___ January.", "in", "on", "at", "Mes: in."],
["I have class ___ Monday morning.", "on", "in", "at", "Día + parte del día: on."],
["The shops close ___ noon.", "at", "in", "on", "Momento exacto: at."],
["We'll meet ___ Friday.", "next", "on next", "in next", "Con next no va preposición."],
["It's very cold here ___ winter.", "in", "on", "at", "Estación: in."]
]);

add("b3", [
L("In, on, at para lugares y transporte (guía completa)", ["In es dentro de un espacio; on es sobre una superficie o línea; at es un punto o una actividad.", "En transporte: on para los que puedes caminar dentro (bus, train, plane) y on para bicicleta o moto; in para car y taxi. Para el medio usa by: by bus, pero on foot."],
[["Preposición", "Idea", "Palabras"], ["in", "dentro de", "in Peru, in Juliaca, in the room, in a car, in a taxi, in the newspaper"], ["on", "superficie o línea", "on the table, on the wall, on the second floor, on Avenue Zelandia, on the bus, on TV, on the internet"], ["at", "punto o actividad", "at home, at work, at school, at the door, at the bus stop, at the airport"], ["sin preposición", "movimiento", "go home, come here"]],
[["I live in Juliaca, on San Martín street.", "Vivo en Juliaca, en la calle San Martín."], ["She's at work, not at home.", "Está en el trabajo, no en casa."], ["I saw it on the internet.", "Lo vi en internet."], ["We went by bus, but he was in a taxi.", "Fuimos en bus, pero él iba en taxi."]],
[["In the bus.", "On the bus.", "Transporte público: on."], ["Go to home.", "Go home.", "Home no lleva to."], ["In the TV.", "On TV.", "Pantallas y medios: on."]])
], [
["My keys are ___ the table.", "on", "in", "at", "Superficie: on."],
["She is waiting ___ the bus stop.", "at", "in", "on", "Punto: at."],
["The office is ___ the third floor.", "on", "in", "at", "Pisos: on."],
["I left my bag ___ the taxi.", "in", "on", "at", "Car y taxi: in."],
["They watched the news ___ TV.", "on", "in", "at", "on TV."]
]);

add("b7", [
L("Palabras que exigen una preposición", ["Muchos verbos y adjetivos llevan una preposición fija que no sale de traducir. Se memorizan juntos y son muy preguntados."],
[["Preposición", "Con verbos", "Con adjetivos"], ["on", "depend on, rely on, focus on", "keen on"], ["in", "believe in, succeed in, participate in", "interested in"], ["at", "look at, arrive at", "good at, bad at, surprised at"], ["for", "wait for, apply for, ask for", "responsible for, famous for"], ["to", "listen to, belong to", "married to, similar to"], ["of", "consist of, think of", "afraid of, proud of, tired of"], ["with", "agree with", "happy with, satisfied with"]],
[["It depends on the weather.", "Depende del clima."], ["I'm interested in mining software.", "Me interesa el software minero."], ["She is married to a doctor.", "Está casada con un médico."], ["Thank you for waiting for me.", "Gracias por esperarme."]],
[["It depends of you.", "It depends on you.", "Depend on."], ["Married with her.", "Married to her.", "Married to."], ["I'm waiting you.", "I'm waiting for you.", "Wait for."]])
], [
["He is very good ___ mathematics.", "at", "in to", "for", "good at."],
["Are you interested ___ this job?", "in", "on", "for", "interested in."],
["It all depends ___ the price.", "on", "of", "from", "depend on."],
["I'm proud ___ my family.", "of", "for", "with", "proud of."],
["Please listen ___ the recording.", "to", "at", "on", "listen to."]
]);
})();
