// Curso: bloques 1-5. ex: [inglés, español]; err: [mal, bien, por qué]; vocab: [inglés, español, suena como]
const COURSE = {};

COURSE.b1 = {
goals: ["Presentarte y presentar a otra persona", "Preguntar y responder datos personales", "Decir de quién es algo"],
lessons: [
{ t: "El verbo to be", p: ["To be equivale a ser y estar. Es el verbo que más vas a usar: identidad, edad, origen, profesión, estado de ánimo y ubicación.", "A diferencia del español, en inglés el sujeto nunca se omite. No puedes decir 'Is my friend' para decir 'Es mi amigo'; necesitas 'He is my friend'."],
table: [["Sujeto", "Afirmativo", "Negativo", "Pregunta"], ["I", "I am (I'm)", "I'm not", "Am I…?"], ["You / We / They", "are ('re)", "aren't", "Are you…?"], ["He / She / It", "is ('s)", "isn't", "Is he…?"]],
ex: [["I'm a software developer.", "Soy desarrollador de software."], ["She isn't at home.", "Ella no está en casa."], ["Are you from Juliaca?", "¿Eres de Juliaca?"], ["Yes, I am. / No, I'm not.", "Sí. / No."], ["I'm twenty-five years old.", "Tengo veinticinco años."], ["We're hungry and tired.", "Tenemos hambre y estamos cansados."]],
err: [["I have 25 years.", "I am 25 years old.", "La edad usa to be, no have."], ["I am agree.", "I agree.", "Agree ya es un verbo."], ["Is very cold.", "It is very cold.", "Siempre hace falta el sujeto."]] },
{ t: "Preguntas con palabra interrogativa", p: ["El orden es: palabra interrogativa + to be + sujeto. Se responde con la información, no con yes o no."],
table: [["Palabra", "Significa", "Ejemplo"], ["What", "qué / cuál", "What is your job?"], ["Where", "dónde", "Where are you from?"], ["Who", "quién", "Who is she?"], ["How old", "qué edad", "How old are you?"], ["When", "cuándo", "When is the exam?"]],
ex: [["What's your name? — My name's Christian.", "¿Cómo te llamas? — Me llamo Christian."], ["Where is the bank? — It's on the corner.", "¿Dónde está el banco? — En la esquina."], ["How are you? — I'm fine, thanks.", "¿Cómo estás? — Bien, gracias."]],
err: [["Where you are from?", "Where are you from?", "En preguntas el verbo va antes del sujeto."], ["How many years do you have?", "How old are you?", "Es la forma natural de preguntar la edad."]] },
{ t: "Posesivos, artículos y plurales", p: ["El adjetivo posesivo va antes del sustantivo y no cambia en plural: my book, my books.", "Usa a antes de sonido consonante y an antes de sonido vocal. Con profesiones el artículo es obligatorio."],
table: [["Pronombre", "Posesivo", "Ejemplo"], ["I", "my", "my house"], ["you", "your", "your phone"], ["he", "his", "his sister"], ["she", "her", "her brother"], ["it", "its", "its colour"], ["we", "our", "our class"], ["they", "their", "their car"]],
ex: [["He is an engineer.", "Él es ingeniero."], ["This is Ana. Her mother is a nurse.", "Ella es Ana. Su mamá es enfermera."], ["One man, two men. One woman, two women.", "Plurales irregulares."]],
err: [["I am engineer.", "I am an engineer.", "Las profesiones llevan a o an."], ["She is with his mother.", "She is with her mother.", "El posesivo depende del dueño (ella)."]] }
],
vocab: [["family", "familia", "FÁ-mi-li"], ["parents", "padres", "PÉ-rents"], ["daughter", "hija", "DÓ-ter"], ["son", "hijo", "san"], ["husband", "esposo", "JÁS-bend"], ["wife", "esposa", "uaif"], ["student", "estudiante", "STIÚ-dent"], ["engineer", "ingeniero", "en-ye-NÍR"], ["nurse", "enfermera", "ners"], ["teacher", "profesor", "TÍ-cher"], ["single", "soltero", "SÍN-gol"], ["married", "casado", "MÁ-rid"]],
dialogue: [["Ana", "Hi, I'm Ana. What's your name?", "Hola, soy Ana. ¿Cómo te llamas?"], ["Luis", "I'm Luis. Nice to meet you.", "Soy Luis. Mucho gusto."], ["Ana", "Nice to meet you too. Are you a student here?", "Igualmente. ¿Eres estudiante aquí?"], ["Luis", "No, I'm not. I'm an engineer. And you?", "No. Soy ingeniero. ¿Y tú?"], ["Ana", "I'm a teacher. Where are you from?", "Soy profesora. ¿De dónde eres?"], ["Luis", "I'm from Juliaca.", "Soy de Juliaca."]],
tip: ["La h suena como una j suave: he, her, house.", "No agregues una e antes de la s: di 'student', no 'estudent'.", "En I'm y She's junta los sonidos; no los separes."]
};

COURSE.b2 = {
goals: ["Contar tu rutina diaria", "Preguntar por hábitos", "Decir la hora y los días"],
lessons: [
{ t: "Afirmativo y la s de tercera persona", p: ["El present simple habla de hábitos, rutinas y verdades generales. Con he, she, it el verbo lleva s. Es el error más castigado en los exámenes."],
table: [["Regla", "Verbo", "He / She / It"], ["Normal: +s", "work", "works"], ["Termina en s, sh, ch, x, o: +es", "watch, go", "watches, goes"], ["Consonante + y: ies", "study", "studies"], ["Irregular", "have", "has"]],
ex: [["I work from home.", "Trabajo desde casa."], ["My brother works in a mine.", "Mi hermano trabaja en una mina."], ["She has two jobs.", "Ella tiene dos trabajos."], ["Water boils at 100 degrees.", "El agua hierve a 100 grados."]],
err: [["He work here.", "He works here.", "Falta la s."], ["People likes music.", "People like music.", "People es plural."]] },
{ t: "Negativas y preguntas con do y does", p: ["En negativas y preguntas aparece un auxiliar: do (I, you, we, they) o does (he, she, it). Cuando usas does, el verbo pierde la s."],
table: [["Tipo", "I / you / we / they", "he / she / it"], ["Negativo", "I don't work", "She doesn't work"], ["Pregunta", "Do you work?", "Does she work?"], ["Respuesta corta", "Yes, I do.", "No, she doesn't."]],
ex: [["Do you speak English? — A little.", "¿Hablas inglés? — Un poco."], ["Where does he live?", "¿Dónde vive él?"], ["What do you do? — I'm a developer.", "¿A qué te dedicas? — Soy desarrollador."]],
err: [["She doesn't likes it.", "She doesn't like it.", "La s ya está en doesn't."], ["Where you work?", "Where do you work?", "Falta el auxiliar do."]] },
{ t: "Frecuencia, horas y preposiciones de tiempo", p: ["Los adverbios de frecuencia van antes del verbo principal y después de to be.", "Para la hora: it's seven o'clock, a quarter past seven, half past seven, a quarter to eight."],
table: [["Preposición", "Se usa con", "Ejemplo"], ["at", "horas, night, weekend", "at 8, at night"], ["on", "días y fechas", "on Monday, on 24th December"], ["in", "meses, años, partes del día", "in December, in the morning"]],
ex: [["I usually get up at six.", "Normalmente me levanto a las seis."], ["He is always busy on Mondays.", "Siempre está ocupado los lunes."], ["How often do you exercise? — Twice a week.", "¿Cada cuánto haces ejercicio? — Dos veces por semana."]],
err: [["I go usually by bus.", "I usually go by bus.", "El adverbio va antes del verbo."], ["In Monday.", "On Monday.", "Los días llevan on."]] }
],
vocab: [["get up", "levantarse", "guet AP"], ["have breakfast", "desayunar", "jav BRÉK-fast"], ["go to work", "ir al trabajo", "gou tu uérk"], ["take a shower", "ducharse", "téik a SHÁU-er"], ["study", "estudiar", "STÁ-di"], ["cook", "cocinar", "kuk"], ["go to bed", "acostarse", "gou tu bed"], ["weekend", "fin de semana", "UÍ-kend"], ["early", "temprano", "ÉR-li"], ["late", "tarde", "léit"], ["twice", "dos veces", "tuáis"], ["free time", "tiempo libre", "frí táim"]],
dialogue: [["Interviewer", "What do you do?", "¿A qué te dedicas?"], ["Marco", "I'm a developer. I work for a small company.", "Soy desarrollador. Trabajo en una empresa pequeña."], ["Interviewer", "What time do you start work?", "¿A qué hora empiezas?"], ["Marco", "I usually start at nine, but I get up at seven.", "Suelo empezar a las nueve, pero me levanto a las siete."], ["Interviewer", "What do you do on weekends?", "¿Qué haces los fines de semana?"], ["Marco", "I play football and I sometimes study English.", "Juego fútbol y a veces estudio inglés."]],
tip: ["La s final suena /s/ en works, /z/ en plays y /iz/ en watches.", "Does se pronuncia 'das'.", "Work suena 'uérk'; walk suena 'uók'."]
};

COURSE.b3 = {
goals: ["Describir lugares", "Hablar de habilidades y pedir permiso", "Decir qué está pasando ahora"],
lessons: [
{ t: "There is, there are, some y any", p: ["There is (singular e incontables) y there are (plural) significan hay.", "Some se usa en afirmaciones y any en negativas y preguntas."],
table: [["", "Singular / incontable", "Plural"], ["Afirmativo", "There is a park. There is some milk.", "There are some shops."], ["Negativo", "There isn't any water.", "There aren't any buses."], ["Pregunta", "Is there a bank?", "Are there any hotels?"]],
ex: [["There is a pharmacy next to the school.", "Hay una farmacia al lado del colegio."], ["There are thirty students in my class.", "Hay treinta estudiantes en mi clase."], ["How much rice is there?", "¿Cuánto arroz hay?"], ["How many chairs are there?", "¿Cuántas sillas hay?"]],
err: [["Have a bank near here.", "There is a bank near here.", "Hay se dice there is / there are."], ["Many money.", "A lot of money.", "Money es incontable."]] },
{ t: "Can y can't", p: ["Can expresa habilidad, posibilidad y permiso. No cambia con he o she y el verbo va sin to."],
table: [["Uso", "Ejemplo"], ["Habilidad", "I can code in Python."], ["Permiso", "Can I come in?"], ["Pedido", "Can you repeat that, please?"], ["Imposibilidad", "I can't hear you."]],
ex: [["My mother can speak Quechua.", "Mi mamá sabe hablar quechua."], ["Can you say that again, please?", "¿Puede repetirlo, por favor?"], ["Sorry, I can't understand. Can you speak slowly?", "No entiendo. ¿Puede hablar despacio?"]],
err: [["I can to swim.", "I can swim.", "Sin to."], ["She cans drive.", "She can drive.", "Can nunca lleva s."]] },
{ t: "Present continuous frente a present simple", p: ["Present continuous (am/is/are + -ing) es para lo que ocurre ahora o en este periodo. Present simple es para la rutina.", "Verbos como know, like, want, need y understand casi nunca van en continuo."],
table: [["Verbo", "Forma -ing", "Regla"], ["read", "reading", "+ing"], ["make", "making", "quita la e"], ["run", "running", "duplica consonante"], ["lie", "lying", "ie → y"]],
ex: [["I usually work, but today I'm resting.", "Suelo trabajar, pero hoy descanso."], ["What are you doing? — I'm studying for an exam.", "¿Qué haces? — Estudio para un examen."], ["I'm living with my parents this month.", "Este mes vivo con mis padres."]],
err: [["I studying now.", "I am studying now.", "Falta to be."], ["I am knowing him.", "I know him.", "Know no va en continuo."]] }
],
vocab: [["kitchen", "cocina", "KÍ-chen"], ["bedroom", "dormitorio", "BÉD-rum"], ["bathroom", "baño", "BÁZ-rum"], ["street", "calle", "strit"], ["next to", "al lado de", "nekst tu"], ["between", "entre", "bi-TUÍN"], ["behind", "detrás de", "bi-JÁIND"], ["rain", "lluvia", "réin"], ["cold", "frío", "kould"], ["shoes", "zapatos", "shuz"], ["shirt", "camisa", "shert"], ["rice", "arroz", "ráis"]],
dialogue: [["Tourist", "Excuse me, is there a bank near here?", "Disculpe, ¿hay un banco cerca?"], ["Local", "Yes, there is one next to the market.", "Sí, hay uno al lado del mercado."], ["Tourist", "Can I walk there?", "¿Puedo ir caminando?"], ["Local", "Sure. Go straight and turn left.", "Claro. Siga recto y doble a la izquierda."], ["Tourist", "Is it open now?", "¿Está abierto ahora?"], ["Local", "Yes, but a lot of people are waiting.", "Sí, pero hay mucha gente esperando."]],
tip: ["En can la vocal es corta y débil; en can't es larga y clara.", "La th de there suena con la lengua entre los dientes, vibrando.", "La terminación -ing es nasal: no pronuncies una g fuerte."]
};

COURSE.b4 = {
goals: ["Narrar lo que hiciste", "Preguntar sobre el pasado", "Contar algo que interrumpió otra acción"],
lessons: [
{ t: "Past simple: regulares e irregulares", p: ["Se usa para acciones terminadas en un momento pasado: yesterday, last week, two years ago, in 2020.", "La forma es igual para todas las personas. Los regulares agregan -ed; los irregulares se memorizan."],
table: [["Base", "Pasado", "Base", "Pasado"], ["go", "went", "see", "saw"], ["have", "had", "make", "made"], ["do", "did", "take", "took"], ["get", "got", "come", "came"], ["buy", "bought", "eat", "ate"], ["write", "wrote", "say", "said"], ["give", "gave", "find", "found"], ["think", "thought", "leave", "left"]],
ex: [["I finished university last year.", "Terminé la universidad el año pasado."], ["We went to Lake Titicaca.", "Fuimos al lago Titicaca."], ["She studied all night.", "Ella estudió toda la noche."], ["It stopped raining an hour ago.", "Dejó de llover hace una hora."]],
err: [["I goed home.", "I went home.", "Go es irregular."], ["Ago two days.", "Two days ago.", "Ago va al final."]] },
{ t: "Did en negativas y preguntas", p: ["Did marca el pasado, así que el verbo principal vuelve a su forma base. Con to be no se usa did."],
table: [["Tipo", "Verbo normal", "To be"], ["Negativo", "I didn't go", "I wasn't there"], ["Pregunta", "Did you go?", "Were you there?"], ["Con wh-", "Where did you go?", "Where were you?"]],
ex: [["Did you pass the test? — Yes, I did.", "¿Aprobaste? — Sí."], ["I didn't understand the question.", "No entendí la pregunta."], ["What did you do yesterday?", "¿Qué hiciste ayer?"]],
err: [["Did you went?", "Did you go?", "Tras did, forma base."], ["I didn't was there.", "I wasn't there.", "To be se niega solo."]] },
{ t: "Past continuous", p: ["was / were + -ing describe una acción en progreso en un momento del pasado. Con when y while se combina con el past simple: la acción larga en continuo, la que interrumpe en simple."],
table: [["Sujeto", "Forma"], ["I / he / she / it", "was working"], ["you / we / they", "were working"]],
ex: [["I was sleeping when you called.", "Yo dormía cuando llamaste."], ["While we were eating, the lights went out.", "Mientras comíamos, se fue la luz."], ["What were you doing at ten?", "¿Qué hacías a las diez?"]],
err: [["I was slept.", "I was sleeping.", "Continuo lleva -ing."], ["They was playing.", "They were playing.", "They usa were."]] }
],
vocab: [["yesterday", "ayer", "IÉS-ter-dei"], ["last night", "anoche", "last náit"], ["ago", "hace (tiempo)", "a-GÓU"], ["travel", "viajar", "TRÁ-vel"], ["ticket", "boleto", "TÍ-ket"], ["arrive", "llegar", "a-RÁIV"], ["leave", "salir", "liv"], ["happen", "ocurrir", "JÁ-pen"], ["suddenly", "de repente", "SÁ-den-li"], ["finally", "finalmente", "FÁI-na-li"], ["childhood", "niñez", "CHÁILD-jud"], ["holiday", "vacaciones", "JÓ-li-dei"]],
dialogue: [["Sofia", "How was your weekend?", "¿Cómo estuvo tu fin de semana?"], ["Diego", "Great! I went to Puno with my family.", "Genial. Fui a Puno con mi familia."], ["Sofia", "What did you do there?", "¿Qué hicieron allí?"], ["Diego", "We visited the islands and ate trout.", "Visitamos las islas y comimos trucha."], ["Sofia", "Did you take photos?", "¿Tomaste fotos?"], ["Diego", "I did, but while I was taking one, my phone fell into the lake!", "Sí, pero mientras tomaba una, mi celular cayó al lago."]],
tip: ["-ed suena /t/ en worked, /d/ en played y /id/ solo tras t o d: wanted.", "No digas 'uork-ED': worked es una sola sílaba.", "Bought y thought suenan 'bot' y 'zot'."]
};

COURSE.b5 = {
goals: ["Comparar personas y lugares", "Hablar de planes y predicciones", "Expresar obligación y consejo"],
lessons: [
{ t: "Comparativos y superlativos", p: ["Adjetivos de una sílaba usan -er y the -est; los largos usan more y the most. Para igualdad: as + adjetivo + as."],
table: [["Adjetivo", "Comparativo", "Superlativo"], ["tall", "taller", "the tallest"], ["big", "bigger", "the biggest"], ["happy", "happier", "the happiest"], ["expensive", "more expensive", "the most expensive"], ["good", "better", "the best"], ["bad", "worse", "the worst"], ["far", "further", "the furthest"]],
ex: [["My city is colder than Lima.", "Mi ciudad es más fría que Lima."], ["This is the most difficult question.", "Esta es la pregunta más difícil."], ["English isn't as hard as it looks.", "El inglés no es tan difícil como parece."]],
err: [["More better.", "Better.", "Better ya es comparativo."], ["The best of the world.", "The best in the world.", "Con lugares se usa in."]] },
{ t: "Going to y will", p: ["Going to: planes ya decididos o algo que se ve venir. Will: decisiones del momento, promesas y predicciones de opinión."],
table: [["Situación", "Forma", "Ejemplo"], ["Plan", "going to", "I'm going to take the exam."], ["Evidencia", "going to", "Look out! You're going to fall."], ["Decisión ahora", "will", "I'll help you."], ["Promesa", "will", "I won't tell anyone."], ["Cita fijada", "present continuous", "I'm meeting her at five."]],
ex: [["I think I'll pass.", "Creo que aprobaré."], ["What are you going to do in January?", "¿Qué vas a hacer en enero?"], ["It won't be easy.", "No será fácil."]],
err: [["I will to study.", "I will study.", "Will va sin to."], ["I going to work.", "I'm going to work.", "Falta to be."]] },
{ t: "Must, have to y should", p: ["Have to es obligación externa; must, obligación fuerte o regla; should, consejo. Cuidado: mustn't prohíbe y don't have to solo dice que no es necesario."],
table: [["Forma", "Significa", "Ejemplo"], ["must", "debes (fuerte)", "You must show your ID."], ["mustn't", "prohibido", "You mustn't cheat."], ["have to", "tengo que", "I have to work."], ["don't have to", "no hace falta", "You don't have to pay."], ["should", "deberías", "You should sleep."]],
ex: [["Students have to arrive early.", "Los estudiantes tienen que llegar temprano."], ["You should practise every day.", "Deberías practicar todos los días."]],
err: [["He have to go.", "He has to go.", "Tercera persona: has to."], ["You should to rest.", "You should rest.", "Should va sin to."]] }
],
vocab: [["cheap", "barato", "chip"], ["expensive", "caro", "eks-PÉN-siv"], ["crowded", "lleno de gente", "KRÁU-did"], ["safe", "seguro", "séif"], ["job interview", "entrevista de trabajo", "yob ÍN-ter-viu"], ["salary", "sueldo", "SÁ-la-ri"], ["save money", "ahorrar", "séiv MÁ-ni"], ["improve", "mejorar", "im-PRÚV"], ["health", "salud", "jelz"], ["headache", "dolor de cabeza", "JÉD-eik"], ["appointment", "cita", "a-PÓINT-ment"], ["advice", "consejo", "ad-VÁIS"]],
dialogue: [["Doctor", "What's the matter?", "¿Qué le pasa?"], ["Patient", "I have a terrible headache.", "Tengo un fuerte dolor de cabeza."], ["Doctor", "You should drink more water and sleep better.", "Debe tomar más agua y dormir mejor."], ["Patient", "Do I have to take any medicine?", "¿Tengo que tomar algún medicamento?"], ["Doctor", "No, you don't have to. But you mustn't work all night.", "No hace falta. Pero no debe trabajar toda la noche."], ["Patient", "All right. I'll try.", "De acuerdo. Lo intentaré."]],
tip: ["Than es débil: suena 'dan'.", "Will se contrae: I'll suena 'áil'.", "Want suena 'uánt' y won't suena 'uóunt'."]
};
