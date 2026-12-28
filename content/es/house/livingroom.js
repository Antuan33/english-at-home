/* English at Home · content (help language: Spanish) · house · livingroom
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 2: living room ---------- */
const LR_K=[
["sofa","a sofa",[0,450,478,560]],["armchair","an armchair",[1045,475,380,345]],["coffee table","a coffee table",[433,655,600,335]],["rug","a rug",[20,670,1420,390]],
["floor lamp","a floor lamp",[152,222,162,230]],["table lamp","a table lamp",[1287,368,135,252]],["television","a television",[988,264,256,190]],["remote control","a remote control",[820,672,82,36]],
["bookshelf","a bookshelf",[305,132,242,468]],["books","books",[330,165,195,315]],["fireplace","a fireplace",[548,300,400,298]],["clock","a clock",[1040,95,125,125]],
["painting","a painting",[630,87,247,177]],["mirror","a mirror",[1300,102,128,248]],["plant","a plant",[833,215,135,145]],["vase","a vase",[685,630,68,95]],
["flowers","flowers",[622,535,185,95]],["curtains","curtains",[195,62,72,158]],["window","a window",[45,60,145,390]],["cushions","cushions",[48,470,370,165]],
["blanket","a blanket",[0,592,185,370]],["side table","a side table",[1270,600,178,280]],["candles","candles",[583,237,80,64]],["speaker","a speaker",[473,250,46,62]],
["laptop","a laptop",[528,668,148,42]],["cell phone","a cell phone",[258,664,58,22]],["glasses","glasses",[244,642,45,22]],["keys","keys",[785,740,62,40]],
["newspaper","a newspaper",[843,710,147,62]],["mug","a mug",[760,676,62,60]]];
const LR_SING={books:"a book",flowers:"a flower",curtains:"a curtain",cushions:"a cushion",candles:"a candle",keys:"a key",glasses:"a pair of glasses"};
const LR_TB={sofa:[0,450,478,478],rug:[300,850,300,200],bookshelf:[305,132,242,300],"coffee table":[433,655,600,335],"remote control":[800,640,120,100],"cell phone":[230,620,110,110],glasses:[220,600,110,110],keys:[765,710,100,100],laptop:[520,620,165,130],candles:[570,210,110,110],speaker:[450,230,90,90],vase:[660,610,120,120],curtains:[170,62,120,200]};
const LR_L2=[
{t:"learn",o:["sofa","cushions"],s:"Sit on the sofa. Put the cushions on the sofa."},
{t:"mc",q:"Where do you sit to relax?",a:"sofa",x:["fireplace","vase"]},
{t:"learn",o:["remote control","television"],s:"Use the remote control to turn on the television."},
{t:"mc",q:"What do you use to turn on the television?",a:"remote control",x:["keys","candles"]},
{t:"learn",o:["floor lamp"],s:"Turn on the floor lamp when it is dark."},
{t:"mc",q:"What do you turn on when it is dark?",a:"floor lamp",x:["painting","rug"]},
{t:"tap",q:"Tap the clock.",a:"clock"},
{t:"learn",o:["clock"],s:"Look at the clock to know the time."},
{t:"mc",q:"What tells you the time?",a:"clock",x:["mirror","newspaper"]},
{t:"learn",o:["fireplace"],s:"The fireplace keeps the room warm in winter."},
{t:"mc",q:"What keeps the room warm?",a:"fireplace",x:["mirror","laptop"]},
{t:"order",s:"Turn on the television with the remote control"},
{t:"learn",o:["books","bookshelf"],s:"Put the books on the bookshelf."},
{t:"mc",q:"Where do you put the books?",a:"bookshelf",x:["fireplace","vase"]},
{t:"learn",o:["curtains","window"],s:"Open the curtains to let the light in."},
{t:"mc",q:"What do you open to let the light in?",a:"curtains",x:["laptop","speaker"]},
{t:"learn",o:["blanket"],s:"Use the blanket when you are cold."},
{t:"mc",q:"What do you use when you are cold?",a:"blanket",x:["newspaper","glasses"]},
{t:"type",a:"sofa"},
{t:"learn",o:["glasses","newspaper"],s:"Put on your glasses to read the newspaper."},
{t:"mc",q:"What do you put on to read?",a:"glasses",x:["keys","candles"]},
{t:"learn",o:["plant"],s:"Water the plant every week."},
{t:"mc",q:"What do you water?",a:"plant",x:["laptop","speaker"]},
{t:"learn",o:["speaker"],s:"Listen to music on the speaker."},
{t:"mc",q:"What do you use to listen to music?",a:"speaker",x:["mirror","rug"]},
{t:"tap",q:"Tap the keys.",a:"keys"},
{t:"learn",o:["keys","side table"],s:"Put your keys on the side table."},
{t:"mc",q:"Where do you put your keys?",a:"side table",x:["fireplace","vase"],lab:{"side table":"On the side table","fireplace":"In the fireplace","vase":"In the vase"}},
{t:"learn",o:["mirror"],s:"Look in the mirror to see your face."},
{t:"mc",q:"Where do you look to see your face?",a:"mirror",x:["painting","clock"]},
{t:"learn",o:["laptop","cell phone"],s:"Use the laptop or the cell phone to read your emails."},
{t:"mc",q:"What do you use to read your emails?",a:"laptop",x:["rug","candles"]},
{t:"order",s:"Put on your glasses to read the newspaper"},
{t:"type",a:"clock"}];
const PAT_NOTE={title:"A NOTE FROM PAT",lines:["Hi neighbors!","Can I come over at 5 p.m.","to watch the game on your TV?","I will bring cookies.","Pat"]};
const LR_L3=[
{title:"Movie night",intro:"Let's watch a movie tonight! But first, the living room must be clean and tidy.",end:"Perfect. A clean living room and a good movie!",steps:[
 {t:"choose",q:"What do you need to turn on the television?",o:[
  C("I need the remote control."),
  C("I needed the remote control.","Almost. The question is about now: I need the remote control."),
  C("I am needing the remote control.","Almost. Need doesn't use -ing: I need.")]},
 {t:"tap",q:"Find the remote control.",a:["remote control"]},
 {t:"choose",img:true,sam:"Where is the remote control?",q:"Look at the living room. What do you answer?",o:[
  C("It's on the coffee table, next to the mug."),
  C("It was on the coffee table, next to the mug.","Almost. Where is it now? It's on the coffee table."),
  C("It being on the coffee table, next to the mug.","Almost. Say: It's on the coffee table.")]},
 {t:"choose",sam:"It's a little cold. Can you give me the blanket?",q:"What do you answer?",o:[
  C("Sure. Here is the blanket. It was on the sofa."),
  C("Sure. Here is the newspaper.","No. Your partner is cold and needs the blanket."),
  C("Sure. Here is the laptop.","No. A laptop doesn't keep you warm. Bring the blanket.")]},
 {t:"fill",q:"It's dark in here. Turn on the ___.",a:"floor lamp",x:{mirror:"No. A mirror doesn't give light. Turn on the floor lamp.",painting:"No. A painting is art. A lamp gives light."}},
 {t:"choose",sam:"Please don't put your feet on the coffee table!",q:"What do you say?",o:[
  C("Sorry, my love. I'll keep the coffee table clean."),
  C("I like my feet on the table.","Your partner loves order. Say sorry!"),
  C("The coffee table is in the kitchen.","No. The coffee table is here, in the living room. Say sorry!")]}]},
{title:"Tidy the living room",intro:"Our living room is a mess! Let's put everything in its place.",end:"Wow! Everything is in its place. I love it!",steps:[
 {t:"choose",img:true,q:"Your glasses and your cell phone are on the sofa. What should you do?",o:[
  C("Put them on the side table."),
  C("Put them on the side table yesterday.","No. Yesterday is past. It's an instruction for now: Put them on the side table."),
  C("Putting them on the side table.","Almost. For instructions, use the base verb: Put them.")]},
 {t:"tap",q:"Put the books on the bookshelf. Tap the books, then tap the bookshelf.",a:["books","bookshelf"]},
 {t:"choose",sam:"Have you folded the blanket?",q:"What do you answer?",o:[
  C("Yes, I have folded the blanket."),
  C("Yes, I have fold the blanket.","Almost. After have, use the participle: folded. I have folded the blanket."),
  C("Yes, I will folded the blanket.","No. Say: I have folded the blanket.")]},
 {t:"choose",sam:"Have you put the newspaper away?",q:"What do you answer?",o:[
  C("Not yet. I'm going to put it away now."),
  C("No, I have reading it.","Not correct. Say: Not yet. I'm going to put it away now."),
  C("Yes, I putted it away.","No. Putted is not a word. The past of put is put.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I picked up the books.","Then, I folded the blanket.","Now, I am cleaning the coffee table.","Later, I will vacuum the rug."]},
 {t:"choose",img:true,sam:"Where did you put the keys?",q:"Look at the living room. What do you answer?",o:[
  C("I put the keys on the coffee table, next to the newspaper."),
  C("I am putting the keys on the coffee table, next to the newspaper.","Almost. Your partner asks about the past (did): I put the keys..."),
  C("I will put the keys on the coffee table, next to the newspaper.","Almost. It already happened: I put the keys...")]}]},
{title:"Spring cleaning",intro:"Tomorrow is Saturday. We are going to clean the living room. Let's make a plan!",end:"It's a deal! Saturday will be a clean and happy day.",steps:[
 {t:"choose",sam:"What are you going to clean first?",q:"What do you answer?",o:[
  C("I'm going to clean the window first."),
  C("I cleaned the window first.","No. That is the past. The plan is for tomorrow: I'm going to clean..."),
  C("I am cleaning the window right now.","No. That is now. The plan is for tomorrow: I'm going to clean...")]},
 {t:"choose",sam:"Look, the plant is very dry.",q:"What do you answer?",o:[
  C("Don't worry. I will water the plant."),
  C("Don't worry. I watering the plant.","Almost. Say: I will water the plant."),
  C("Don't worry. I watered the plant tomorrow.","No. Tomorrow is the future: I will water the plant.")]},
 {t:"choose",q:"Choose the correct sentence.",o:[
  C("Tomorrow I will vacuum the rug."),
  C("Yesterday I will vacuum the rug.","No. Yesterday is past. Use will with tomorrow."),
  C("Tomorrow I vacuumed the rug.","No. Vacuumed is past. For tomorrow, say: I will vacuum.")]},
 {t:"choose",sam:"Have you ever cleaned a fireplace?",q:"What do you answer?",o:[
  C("No, I have never cleaned a fireplace."),
  C("No, I never clean a fireplace yesterday.","Not correct. Say: No, I have never cleaned a fireplace."),
  C("Yes, I have clean it.","Almost. After have, use the participle: cleaned.")]},
 {t:"choose",sam:"Who will dust the bookshelf and the books?",q:"What do you answer?",o:[
  C("I will dust the bookshelf and the books."),
  C("I dusted the bookshelf tomorrow.","No. Dusted is past. For tomorrow, say: I will dust."),
  C("I am dusting the bookshelf and the books yesterday.","No. Your partner asks about the future (will): I will dust...")]},
 {t:"choose",sam:"And when we finish, what are we going to do?",q:"What do you answer?",o:[
  C("We are going to sit on the sofa and watch TV."),
  C("We sat on the sofa and watched TV.","No. That is the past. Say: We are going to sit..."),
  C("We have sit on the sofa.","No. Your partner asked about the future: We are going to sit on the sofa.")]}]},
{title:"A visit from Pat",intro:"Look! Pat, our neighbor, left a note for us.",end:"What a nice afternoon! And the living room is still clean.",steps:[
 {t:"choose",card:PAT_NOTE,q:"Read the note. What time will Pat come?",o:[
  C("Pat will come at five p.m."),
  C("Pat came at five p.m.","Almost. Pat is coming in the future: Pat will come."),
  C("Pat will comes at five p.m.","Almost. After will, no -s: Pat will come.")]},
 {t:"choose",card:PAT_NOTE,q:"What will Pat bring?",o:[
  C("Pat will bring cookies."),
  C("Pat will brings cookies.","Almost. After will, no -s: Pat will bring."),
  C("Pat brought the television.","No. Pat will bring cookies.")]},
 {t:"choose",sam:"Pat is coming at five! Is the living room clean?",q:"What do you answer?",o:[
  C("Yes. I have cleaned the coffee table and I have vacuumed the rug."),
  C("Yes. I will cleaned everything.","Not correct. Say what you have cleaned: I have cleaned the coffee table."),
  C("No, but Pat doesn't care.","Your partner loves order! Say what you have cleaned.")]},
 {t:"tap",q:"Turn on the television for the game. Tap the remote control, then tap the television.",a:["remote control","television"]},
 {t:"choose",img:true,q:"Pat asks: Where can I sit? What do you answer?",o:[
  C("You can sit in the armchair, next to the side table."),
  C("You could sat in the armchair, next to the side table.","Almost. After can or could, use the base verb: You can sit."),
  C("You can sitting in the armchair, next to the side table.","Almost. After can, use the base verb: You can sit.")]}]}];
const LR_LQ=[
{s:"The remote control is on the coffee table.",q:"Where is the remote control?",o:["On the coffee table.","Under the sofa.","On the bookshelf."],k:"remote control"},
{s:"My partner has cleaned the mirror.",q:"What has your partner cleaned?",o:["The mirror.","The window.","The television."],k:"mirror"},
{s:"Tomorrow we will vacuum the rug.",q:"What will they do tomorrow?",o:["Vacuum the rug.","Clean the window.","Watch TV."],k:"rug"},
{s:"Please turn on the floor lamp. It's dark.",q:"What should you turn on?",o:["The floor lamp.","The television.","The speaker."],k:"floor lamp"},
{s:"I put my glasses on the sofa yesterday.",q:"Where did the person put the glasses?",o:["On the sofa.","On the side table.","In the fireplace."],k:"glasses"},
{s:"The clock is above the television.",q:"Where is the clock?",o:["Above the television.","Under the rug.","Next to the window."],k:"clock"},
{s:"There are three cushions on the sofa.",q:"How many cushions are there?",o:["Three.","Two.","Four."],k:"cushions"},
{s:"I'm going to water the plant.",q:"What is the person going to do?",o:["Water the plant.","Read a book.","Light the candles."],k:"plant"},
{s:"Put your keys on the coffee table, not on the floor.",q:"Where should the keys go?",o:["On the coffee table.","On the floor.","In the vase."],k:"keys"},
{s:"The painting is above the fireplace.",q:"Where is the painting?",o:["Above the fireplace.","Next to the mirror.","On the armchair."],k:"painting"},
{s:"I have already read the newspaper.",q:"Did the person read the newspaper?",o:["Yes, already.","Not yet.","Tomorrow."],k:"newspaper"},
{s:"Let's sit in the armchair next to the side table.",q:"Where are they going to sit?",o:["In the armchair.","On the sofa.","On the rug."],k:"armchair"}];
const LR_SQ=[
{s:"Turn on the television, please.",k:"television"},{s:"The remote control is on the coffee table.",k:"remote control"},{s:"I have folded the blanket.",k:"blanket"},
{s:"Put the books on the bookshelf.",k:"bookshelf"},{s:"I will water the plant.",k:"plant"},{s:"The clock is above the television.",k:"clock"},
{s:"Sit on the sofa and relax.",k:"sofa"},{s:"Where are my keys?",k:"keys"},{s:"Light the candles, please.",k:"candles"},
{s:"I'm going to clean the mirror.",k:"mirror"},{s:"The painting is above the fireplace.",k:"painting"},{s:"My partner loves a clean living room.",k:"coffee table"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"Sit on the sofa. Put the cushions on the sofa.":"Siéntate en el sofá. Pon los cojines en el sofá.",
"Where do you sit to relax?":"¿Dónde te sientas para relajarte?",
"Use the remote control to turn on the television.":"Usa el control remoto para prender el televisor.",
"What do you use to turn on the television?":"¿Qué usas para prender el televisor?",
"Turn on the floor lamp when it is dark.":"Prende la lámpara de pie cuando está oscuro.",
"What do you turn on when it is dark?":"¿Qué prendes cuando está oscuro?",
"Tap the clock.":"Toca el reloj.",
"Look at the clock to know the time.":"Mira el reloj para saber la hora.",
"What tells you the time?":"¿Qué te dice la hora?",
"The fireplace keeps the room warm in winter.":"La chimenea mantiene caliente la sala en invierno.",
"What keeps the room warm?":"¿Qué mantiene caliente la sala?",
"Turn on the television with the remote control":"Prende el televisor con el control remoto",
"Put the books on the bookshelf.":"Pon los libros en el librero.",
"Where do you put the books?":"¿Dónde pones los libros?",
"Open the curtains to let the light in.":"Abre las cortinas para que entre la luz.",
"What do you open to let the light in?":"¿Qué abres para que entre la luz?",
"Use the blanket when you are cold.":"Usa la manta cuando tienes frío.",
"What do you use when you are cold?":"¿Qué usas cuando tienes frío?",
"Put on your glasses to read the newspaper.":"Ponte los lentes para leer el periódico.",
"What do you put on to read?":"¿Qué te pones para leer?",
"Water the plant every week.":"Riega la planta cada semana.",
"What do you water?":"¿Qué riegas?",
"Listen to music on the speaker.":"Escucha música en el parlante.",
"What do you use to listen to music?":"¿Qué usas para escuchar música?",
"Tap the keys.":"Toca las llaves.",
"Put your keys on the side table.":"Pon tus llaves en la mesa auxiliar.",
"Where do you put your keys?":"¿Dónde pones tus llaves?",
"On the side table":"En la mesa auxiliar",
"In the fireplace":"En la chimenea",
"In the vase":"En el florero",
"Look in the mirror to see your face.":"Mírate en el espejo para ver tu cara.",
"Where do you look to see your face?":"¿Dónde te miras para ver tu cara?",
"Use the laptop or the cell phone to read your emails.":"Usa la computadora portátil o el celular para leer tus correos.",
"What do you use to read your emails?":"¿Qué usas para leer tus correos?",
"Put on your glasses to read the newspaper":"Ponte los lentes para leer el periódico",
"On the sofa":"En el sofá",
"On the bookshelf":"En el librero",
"On the rug":"En la alfombra"});

SCENES.livingroom={name:"Living room",img:"living.jpg",W:1448,H:1086,K:LR_K,L2:LR_L2,L3:LR_L3,LQ:LR_LQ,SQ:LR_SQ,TB:LR_TB,SING:LR_SING,l3t:"A tidy home with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["livingroom"]={
"0.0":[["want_need", "La pregunta usa do you need, presente simple. Se contesta igual: I need + cosa. Con I el verbo no lleva -s."], ["past_simple", "Needed es pasado. La pregunta usa do you need (presente): I need."], ["error", "Need casi nunca va en presente continuo: I need."]],
"0.2":[["be_present", "Para decir dónde está algo: It's (it is) + lugar. It reemplaza a the remote control, que es una sola cosa."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Being sin is no forma un verbo. Se dice It's (it is)."]],
"0.3":[["be_past", "Here is + una cosa sirve para entregar algo. Luego It was on the sofa usa to be en pasado: dónde estaba la manta antes de que la tomaras."], ["there_is", "Here is + singular está bien, pero el periódico no quita el frío."], ["there_is", "La forma es correcta, pero una laptop no abriga."]],
"0.5":[["future_will", "Sorry pide disculpas y I'll keep... es una promesa en el momento. Las promesas se hacen con will + verbo en forma base."], ["present_simple", "Es presente simple correcto (I like...), pero no es una disculpa. Tu pareja te pidió algo amablemente."], ["be_present", "La forma está bien (is in the kitchen), pero es falso: la mesa de centro está en la sala. Y no pide disculpas."]],
"1.0":[["imperative", "\"What should you do?\" se responde con una instrucción en imperativo: Put them on the side table. Them reemplaza a dos cosas (glasses y cell phone)."], ["error", "Yesterday no va con una instrucción para ahora. Imperativo: Put them on the side table."], ["error", "Con -ing no se dan instrucciones. Imperativo: Put them."]],
"1.2":[["present_perfect", "\"Have you folded...?\" es presente perfecto. Se responde igual: have + participio. Fold es regular: folded."], ["error", "Después de have va el participio (folded), no la forma base (fold)."], ["error", "Will va con la forma base (will fold), nunca con -ed. Además la pregunta pide have + participio."]],
"1.3":[["going_to", "Not yet (todavía no) dice que no lo has hecho. Luego I'm going to put it away now explica tu plan: be + going to + verbo en forma base."], ["error", "Have no va con -ing. Sería I have read it (presente perfecto) o I'm reading it (presente continuo)."], ["error", "Putted no existe. Put es irregular y no cambia: put, put, put. Y con have you...? se contesta I have put it away."]],
"1.5":[["past_simple", "\"Where did you put...?\" está en pasado. Put no cambia en pasado: I put the keys... Aquí put es pasado."], ["present_continuous", "Am putting es presente continuo. La pregunta usa did (pasado): I put (igual en pasado)."], ["future_will", "Will put es futuro. Ya lo hiciste: I put."]],
"2.0":[["going_to", "La pregunta usa going to (What are you going to clean?), que es para planes. Respuesta: I'm going to + clean."], ["past_simple", "Cleaned es pasado. La pregunta es sobre un plan (futuro)."], ["present_continuous", "Am cleaning es presente continuo: lo que haces ahora mismo. La pregunta es sobre lo que vas a hacer."]],
"2.1":[["future_will", "Ves un problema y decides en el momento ayudar: eso es will. Will + verbo en forma base: I will water."], ["error", "Watering sin am no forma un tiempo. Para ofrecer ayuda en el momento: I will water."], ["error", "Watered es pasado y tomorrow es futuro. No se pueden mezclar."]],
"2.2":[["future_will", "Tomorrow es futuro y va con will + verbo en forma base: I will vacuum."], ["error", "Yesterday (ayer) es pasado y will es futuro. No combinan."], ["error", "Vacuumed es pasado y tomorrow es futuro. No combinan."]],
"2.3":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias de la vida, con presente perfecto. Respuesta: I have never + participio (cleaned)."], ["error", "Yesterday pide pasado (cleaned) y never con experiencias pide presente perfecto. Clean en forma base no funciona aquí."], ["error", "Después de have va el participio: cleaned, no clean."]],
"2.4":[["future_will", "\"Who will dust...?\" usa will. Se responde igual: I will + verbo en forma base (dust)."], ["error", "Dusted es pasado y tomorrow es futuro. No combinan."], ["error", "Am dusting es presente y yesterday es pasado. La pregunta usa will: I will dust."]],
"2.5":[["going_to", "La pregunta usa going to (what are we going to do?). Respuesta: We are going to + verbo en forma base (sit, watch)."], ["past_simple", "Sat y watched son pasado. La pregunta es sobre el futuro."], ["error", "Have va con participio, y el participio de sit es sat, no sit. Además la pregunta es sobre el futuro, no sobre algo ya hecho."]],
"3.0":[["future_will", "\"What time will Pat come?\" usa will. Respuesta: Pat will come at five p.m. Con will el verbo no lleva -s."], ["past_simple", "Came es pasado. La visita es en el futuro (will): Pat will come."], ["error", "Después de will el verbo no lleva -s: will come."]],
"3.1":[["future_will", "La pregunta usa will, y la respuesta también: Pat will bring. Con will el verbo no lleva -s, aunque el sujeto sea una persona."], ["error", "Después de will el verbo no lleva -s: will bring."], ["past_simple", "Brought es pasado, y la pregunta es sobre el futuro (will). Además, Pat no trae una tele."]],
"3.2":[["present_perfect", "Para mostrar que algo ya está listo ahora se usa el presente perfecto: I have cleaned, I have vacuumed. Have + participio de verbos regulares (-ed)."], ["error", "Will va con la forma base (will clean), nunca con -ed. Y para decir lo que ya hiciste se usa have + participio."], ["present_simple", "Doesn't care es presente simple correcto (does not + verbo en forma base), pero no es la respuesta que tu pareja espera."]],
"3.4":[["can", "Pat pide permiso con Where can I sit? Se contesta con can + verbo en forma base: You can sit... Can no lleva -s ni to."], ["error", "Después de can o could va la forma base: sit. Sat es pasado."], ["error", "Después de can va la forma base, no -ing: You can sit."]]};
