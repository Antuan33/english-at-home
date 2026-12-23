/* English at Home · content (help language: Spanish) · house · office
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 6: home office ---------- */
const OF_K=[
["desk","a desk",[290,585,840,335]],["office chair","an office chair",[335,697,255,340]],["monitors","monitors",[560,478,408,135]],["keyboard","a keyboard",[633,612,152,22]],
["mouse","a mouse",[800,612,75,24]],["laptop","a laptop",[418,548,152,108]],["printer","a printer",[137,445,137,88]],["file cabinet","a file cabinet",[112,520,170,203]],
["desk lamp","a desk lamp",[420,430,115,185]],["phone charger","a phone charger",[372,622,48,52]],["headphones","headphones",[970,528,62,100]],["tape dispenser","a tape dispenser",[820,645,58,38]],
["calculator","a calculator",[970,642,62,34]],["notebook","a notebook",[540,645,103,40]],["pencil holder","a pencil holder",[500,518,48,82]],["mug","a mug",[900,592,52,52]],
["bookshelf","a bookshelf",[265,175,302,520]],["books","books",[290,280,175,65]],["binders","binders",[335,352,98,72]],["folders","folders",[450,368,90,58]],
["globe","a globe",[480,278,55,65]],["plant","a plant",[1140,375,128,115]],["painting","a painting",[640,200,296,190]],["ceiling fan","a ceiling fan",[488,0,455,150]],
["window","a window",[1088,215,120,255]],["curtains","curtains",[20,78,62,672]],["trash can","a trash can",[40,656,88,118]],["rug","a rug",[0,760,1448,326]],
["table","a table",[1078,490,272,200]],["chessboard","a chessboard",[1145,483,138,40]]];
const OF_SING={monitors:"a monitor",headphones:"a pair of headphones",books:"a book",binders:"a binder",folders:"a folder",curtains:"a curtain"};
const OF_TB={desk:[290,585,840,335],rug:[600,930,300,150],bookshelf:[265,175,302,300],keyboard:[630,570,160,110],mouse:[785,575,105,100],"phone charger":[345,600,100,100],"tape dispenser":[800,615,100,100],calculator:[950,610,100,100],notebook:[540,610,105,105],mug:[875,570,100,100],chessboard:[1140,450,150,110],globe:[455,260,105,100],"pencil holder":[475,510,100,100],"office chair":[335,697,255,255]};
const OF_L2=[
{t:"learn",o:["desk","office chair"],s:"Sit on the office chair and work at the desk."},
{t:"mc",q:"Where do you work?",a:"desk",x:["rug","table"],lab:{desk:"At the desk",rug:"On the rug",table:"At the glass table"}},
{t:"learn",o:["laptop","monitors"],s:"Connect the laptop to the monitors."},
{t:"mc",q:"What do you connect to the monitors?",a:"laptop",x:["mug","globe"]},
{t:"learn",o:["keyboard","mouse"],s:"Type with the keyboard and click with the mouse."},
{t:"mc",q:"What do you use to click?",a:"mouse",x:["calculator","notebook"]},
{t:"tap",q:"Tap the printer.",a:"printer"},
{t:"learn",o:["printer"],s:"Print the documents on the printer."},
{t:"mc",q:"What do you use to print a document?",a:"printer",x:["desk lamp","trash can"]},
{t:"learn",o:["binders","folders"],s:"Keep your papers in binders and folders."},
{t:"mc",q:"Where do you keep your papers?",a:"folders",x:["mug","trash can"],lab:{folders:"In the folders",mug:"In the mug","trash can":"In the trash can"}},
{t:"order",s:"Type with the keyboard and click with the mouse"},
{t:"learn",o:["file cabinet"],s:"Put the important documents in the file cabinet."},
{t:"mc",q:"Where do you put important documents?",a:"file cabinet",x:["trash can","globe"],lab:{"file cabinet":"In the file cabinet","trash can":"In the trash can",globe:"On the globe"}},
{t:"learn",o:["phone charger"],s:"Put your phone on the phone charger."},
{t:"mc",q:"What do you use to charge your phone?",a:"phone charger",x:["tape dispenser","keyboard"]},
{t:"learn",o:["calculator"],s:"Use the calculator to add the numbers."},
{t:"mc",q:"What do you use to add numbers?",a:"calculator",x:["headphones","painting"]},
{t:"type",a:"desk"},
{t:"learn",o:["pencil holder"],s:"Keep your pens and scissors in the pencil holder."},
{t:"mc",q:"Where do you keep your pens?",a:"pencil holder",x:["printer","mug"],lab:{"pencil holder":"In the pencil holder",printer:"In the printer",mug:"In the mug"}},
{t:"learn",o:["tape dispenser"],s:"Use the tape dispenser to close the envelope."},
{t:"mc",q:"What do you use to get tape?",a:"tape dispenser",x:["mouse","notebook"]},
{t:"tap",q:"Tap the chessboard.",a:"chessboard"},
{t:"learn",o:["chessboard","table"],s:"Play chess on the chessboard at the glass table."},
{t:"mc",q:"Where do you play chess?",a:"chessboard",x:["keyboard","calculator"],lab:{chessboard:"On the chessboard",keyboard:"On the keyboard",calculator:"On the calculator"}},
{t:"learn",o:["headphones"],s:"Put on your headphones for a video call."},
{t:"mc",q:"What do you put on for a video call?",a:"headphones",x:["tape dispenser","folders"]},
{t:"learn",o:["trash can"],s:"Throw the old papers in the trash can."},
{t:"mc",q:"Where do you throw old papers?",a:"trash can",x:["file cabinet","bookshelf"],lab:{"trash can":"In the trash can","file cabinet":"In the file cabinet",bookshelf:"On the bookshelf"}},
{t:"order",s:"Put the important documents in the file cabinet"},
{t:"type",a:"mouse"}];
const DANCE_EMAIL={title:"EMAIL FROM THE DANCE SCHOOL",lines:["Hello!","Your marinera class is on Tuesday at 6 p.m.","Please print the form and bring it.","Thank you!","Peru Dance School"]};
const OF_L3=[
{title:"Working from home",intro:"It's Monday morning. You are working from home today. Your partner brings you a coffee.",end:"Good work today! Now it's time to rest.",steps:[
 {t:"choose",sam:"Here is your coffee. Where do you want the mug?",q:"What do you answer?",o:[
  C("Please put it on the desk, next to the mouse."),
  C("Please put it on the desk, next to the mouse, yesterday.","No. Yesterday is past. It's a request for now: Please put it on the desk."),
  C("Please putting it on the desk, next to the mouse.","Almost. Say: Please put it on the desk.")]},
 {t:"tap",q:"Find the mug.",a:["mug"]},
 {t:"choose",sam:"What are you doing?",q:"You are in a video call. What do you answer?",o:[
  C("I'm talking with my boss on a video call."),
  C("I talked with my boss tomorrow.","No. Your partner asks about now: I'm talking."),
  C("I talk with my boss yesterday.","No. For now, use the -ing form: I'm talking.")]},
 {t:"fill",q:"The video call is starting. Put on your ___.",a:"headphones",x:{"tape dispenser":"No. Tape is for envelopes. Put on your headphones.",globe:"No. A globe shows the world. Put on your headphones."}},
 {t:"choose",sam:"What time do you usually start work?",q:"What do you answer?",o:[
  C("I usually start at eight o'clock."),
  C("I usually starting at eight.","Almost. For habits, use the simple present: I usually start."),
  C("I usually will start yesterday.","No. For habits, say: I usually start at eight.")]},
 {t:"choose",sam:"Have you sent the report?",q:"What do you answer?",o:[
  C("Yes, I have sent it. I printed a copy too."),
  C("Yes, I have send it.","Almost. After have, use the participle: sent."),
  C("Yes, I sended it.","No. Sended is not a word. The past of send is sent.")]}]},
{title:"Tidy the desk",intro:"Your partner looks at your desk and says: Oh no! There are papers everywhere. Let's organize it!",end:"Wow! A clean desk and a happy your partner.",steps:[
 {t:"choose",img:true,q:"There are old papers on the desk. What should you do?",o:[
  C("Throw them in the trash can, next to the file cabinet."),
  C("Threw them in the trash can, next to the file cabinet.","Almost. For an instruction, use the base verb: Throw them."),
  C("Throwing them in the trash can, next to the file cabinet.","Almost. For an instruction, use the base verb: Throw them.")]},
 {t:"tap",q:"Important papers go in a folder. Tap the folders, then tap the file cabinet.",a:["folders","file cabinet"]},
 {t:"choose",sam:"Where did you put my pens?",q:"What do you answer?",o:[
  C("I put them in the pencil holder."),
  C("I putted them in the pencil holder.","No. Putted is not a word. The past of put is put."),
  C("I will put them yesterday.","No. Yesterday is past: I put them.")]},
 {t:"choose",sam:"What were you doing when I came in?",q:"What do you answer?",o:[
  C("I was putting the binders on the bookshelf."),
  C("I am putting the binders yesterday.","No. Your partner asks about the past: I was putting."),
  C("I were putting the binders.","Almost. With I, use was: I was putting.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I threw the old papers in the trash can.","Then, I put the documents in the folders.","Now, I am cleaning the keyboard.","Later, I will dust the bookshelf."]},
 {t:"choose",img:true,sam:"Where is the calculator?",q:"Look at the office. What do you answer?",o:[
  C("It's on the desk, in front of the headphones."),
  C("It was on the desk, in front of the headphones.","Almost. Where is it now? It's on the desk."),
  C("It being on the desk, in front of the headphones.","Almost. Say: It's on the desk.")]}]},
{title:"A chess game",intro:"The work day is over. Your partner says: Let's play chess at the glass table!",end:"Good game! Tomorrow you will play again.",steps:[
 {t:"choose",sam:"Do you want to play chess with me?",q:"What do you answer?",o:[
  C("Yes! I love to play chess with you."),
  C("Yes! I loved to play chess tomorrow.","No. Say: Yes! I love to play chess with you."),
  C("Yes! Let's play on the printer.","Ha ha! No. You play on the chessboard.")]},
 {t:"tap",q:"Find the chessboard.",a:["chessboard"]},
 {t:"choose",sam:"Have you ever won a chess game against me?",q:"What do you answer?",o:[
  C("Yes, I have won one or two games."),
  C("Yes, I have win one game.","Almost. After have, use the participle: won."),
  C("Yes, I winned one game.","No. Winned is not a word. The past of win is won.")]},
 {t:"choose",sam:"Who won the game yesterday?",q:"What do you answer?",o:[
  C("You won. You played very well."),
  C("You win yesterday.","Almost. Yesterday is past: you won."),
  C("You will win yesterday.","No. Yesterday is past: you won.")]},
 {t:"choose",sam:"What are you going to do after the game?",q:"What do you answer?",o:[
  C("I'm going to turn off the monitors and the desk lamp."),
  C("I turned off the monitors after the game tomorrow.","No. After the game is future: I'm going to turn off."),
  C("I am turn off the monitors.","Almost. Say: I'm going to turn off the monitors.")]},
 {t:"fill",q:"It's dark. Turn on the ___ to read.",a:"desk lamp",x:{"ceiling fan":"No. A ceiling fan moves the air. Turn on the desk lamp.",calculator:"No. A calculator adds numbers. Turn on the desk lamp."}}]},
{title:"The marinera class",intro:"Your partner got an email from the dance school and needs your help.",end:"Everything is ready. Your partner is going to dance beautifully on Tuesday!",steps:[
 {t:"choose",card:DANCE_EMAIL,q:"Read the email. When is the marinera class?",o:[
  C("It is on Tuesday at 6 p.m."),
  C("It was on Tuesday at 6 p.m.","Almost. The class is in the future: It is on Tuesday."),
  C("It is being on Tuesday at 6 p.m.","Almost. Say: It is on Tuesday.")]},
 {t:"choose",card:DANCE_EMAIL,q:"What does your partner need to bring?",o:[
  C("My partner needs to bring the printed form."),
  C("My partner need to bring the printed form.","Almost. With one person (my partner), add -s: My partner needs."),
  C("My partner needed to bring the printed form yesterday.","Almost. The class is in the future: My partner needs to bring the form.")]},
 {t:"tap",q:"Print the form. Tap the laptop, then tap the printer.",a:["laptop","printer"]},
 {t:"choose",sam:"Have you printed my form?",q:"What do you answer?",o:[
  C("Yes, I have printed it. Here it is."),
  C("Yes, I will printed it.","Not correct. Say: Yes, I have printed it."),
  C("Yes, I have print it.","Almost. After have, use the participle: printed.")]},
 {t:"choose",sam:"Where can I keep the form so it stays clean?",q:"What do you answer?",o:[
  C("You can keep it in a folder."),
  C("You can kept it in a folder.","Almost. After can, use the base verb: You can keep it."),
  C("You can keeping it in a folder.","Almost. After can, use the base verb: You can keep it.")]},
 {t:"choose",sam:"Will you take me to the class on Tuesday?",q:"What do you answer?",o:[
  C("Of course. I will drive you there at five thirty."),
  C("Of course. I drove you there on Tuesday.","No. Tuesday is the future: I will drive you."),
  C("Of course. I am drive you.","Almost. For the future, say: I will drive you.")]}]}];
const OF_LQ=[
{s:"The printer is on the file cabinet.",q:"Where is the printer?",o:["On the file cabinet.","On the desk.","On the bookshelf."],k:"printer"},
{s:"I have sent the report to my boss.",q:"What has the person sent?",o:["The report.","A letter.","A photo."],k:"laptop"},
{s:"Tomorrow I will organize the binders.",q:"What will the person do tomorrow?",o:["Organize the binders.","Play chess.","Buy a printer."],k:"binders"},
{s:"Please throw the old papers in the trash can.",q:"Where should the old papers go?",o:["In the trash can.","In the file cabinet.","In the folders."],k:"trash can"},
{s:"I left my phone on the phone charger.",q:"Where did the person leave the phone?",o:["On the phone charger.","On the chessboard.","In the drawer."],k:"phone charger"},
{s:"The painting is above the desk.",q:"Where is the painting?",o:["Above the desk.","Next to the window.","On the floor."],k:"painting"},
{s:"There are two monitors on the desk.",q:"How many monitors are there?",o:["Two.","One.","Three."],k:"monitors"},
{s:"I'm going to play chess with my partner.",q:"What is the person going to do?",o:["Play chess.","Print a form.","Clean the desk."],k:"chessboard"},
{s:"The globe is on the bookshelf, next to the books.",q:"Where is the globe?",o:["On the bookshelf.","On the desk.","On the glass table."],k:"globe"},
{s:"My partner's marinera class is on Tuesday.",q:"When is your partner's class?",o:["On Tuesday.","On Friday.","On Sunday."],k:"printer"},
{s:"I have already cleaned the keyboard.",q:"Did the person clean the keyboard?",o:["Yes, already.","Not yet.","Tomorrow."],k:"keyboard"},
{s:"I was working at my desk when my partner called me.",q:"What was the person doing?",o:["Working at the desk.","Playing chess.","Sleeping."],k:"desk"}];
const OF_SQ=[
{s:"I usually start work at eight.",k:"desk"},{s:"Put on your headphones, please.",k:"headphones"},{s:"I have printed the form.",k:"printer"},
{s:"Throw the old papers in the trash can.",k:"trash can"},{s:"Let's play chess at the glass table.",k:"chessboard"},{s:"Where is my calculator?",k:"calculator"},
{s:"I'm going to turn off the monitors.",k:"monitors"},{s:"Keep the pens in the pencil holder.",k:"pencil holder"},{s:"I will organize the binders tomorrow.",k:"binders"},
{s:"I was working at my desk.",k:"desk"},{s:"Put the documents in the file cabinet.",k:"file cabinet"},{s:"My partner's marinera class is on Tuesday.",k:"printer"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"In the trash can":"En el basurero",
"What do you use to charge your phone?":"¿Qué usas para cargar tu teléfono?",
"On the bookshelf":"En el librero",
"Sit on the office chair and work at the desk.":"Siéntate en la silla de oficina y trabaja en el escritorio.",
"Where do you work?":"¿Dónde trabajas?",
"At the desk":"En el escritorio",
"On the rug":"En la alfombra",
"At the glass table":"En la mesa de vidrio",
"Connect the laptop to the monitors.":"Conecta la computadora portátil a los monitores.",
"What do you connect to the monitors?":"¿Qué conectas a los monitores?",
"Type with the keyboard and click with the mouse.":"Escribe con el teclado y haz clic con el mouse.",
"What do you use to click?":"¿Qué usas para hacer clic?",
"Tap the printer.":"Toca la impresora.",
"Print the documents on the printer.":"Imprime los documentos en la impresora.",
"What do you use to print a document?":"¿Qué usas para imprimir un documento?",
"Keep your papers in binders and folders.":"Guarda tus papeles en carpetas de anillos y folders.",
"Where do you keep your papers?":"¿Dónde guardas tus papeles?",
"In the folders":"En los folders",
"In the mug":"En la taza",
"Type with the keyboard and click with the mouse":"Escribe con el teclado y haz clic con el mouse",
"Put the important documents in the file cabinet.":"Pon los documentos importantes en el archivador.",
"Where do you put important documents?":"¿Dónde pones los documentos importantes?",
"In the file cabinet":"En el archivador",
"On the globe":"En el globo terráqueo",
"Put your phone on the phone charger.":"Pon tu teléfono en el cargador.",
"Use the calculator to add the numbers.":"Usa la calculadora para sumar los números.",
"What do you use to add numbers?":"¿Qué usas para sumar números?",
"Keep your pens and scissors in the pencil holder.":"Guarda tus lapiceros y tijeras en el portalápices.",
"Where do you keep your pens?":"¿Dónde guardas tus lapiceros?",
"In the pencil holder":"En el portalápices",
"In the printer":"En la impresora",
"Use the tape dispenser to close the envelope.":"Usa el dispensador de cinta para cerrar el sobre.",
"What do you use to get tape?":"¿Qué usas para sacar cinta?",
"Tap the chessboard.":"Toca el tablero de ajedrez.",
"Play chess on the chessboard at the glass table.":"Juega ajedrez en el tablero, en la mesa de vidrio.",
"Where do you play chess?":"¿Dónde juegas ajedrez?",
"On the chessboard":"En el tablero de ajedrez",
"On the keyboard":"En el teclado",
"On the calculator":"En la calculadora",
"Put on your headphones for a video call.":"Ponte los audífonos para una videollamada.",
"What do you put on for a video call?":"¿Qué te pones para una videollamada?",
"Throw the old papers in the trash can.":"Bota los papeles viejos al basurero.",
"Where do you throw old papers?":"¿Dónde botas los papeles viejos?",
"Put the important documents in the file cabinet":"Pon los documentos importantes en el archivador"});

SCENES.office={name:"Home office",img:"office.jpg",W:1448,H:1086,K:OF_K,L2:OF_L2,L3:OF_L3,LQ:OF_LQ,SQ:OF_SQ,TB:OF_TB,SING:OF_SING,l3t:"Work and play with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["office"]={
"0.0":[["imperative", "Para pedir algo con amabilidad: Please + imperativo (put). It reemplaza a the mug."], ["error", "Yesterday no va con una petición para ahora. Imperativo: Please put it on the desk."], ["error", "Con -ing no se piden cosas. Imperativo: Please put it."]],
"0.2":[["present_continuous", "\"What are you doing?\" pregunta por ahora mismo: presente continuo. I'm (I am) + talking."], ["error", "Talked es pasado y tomorrow es futuro. Y la pregunta es sobre ahora."], ["error", "Yesterday pide pasado y la pregunta es sobre ahora. Para ahora: I'm talking."]],
"0.4":[["present_simple", "Usually indica un hábito: presente simple. I usually start at eight o'clock. At va con horas."], ["error", "Usually va con presente simple: I usually start. Starting sin am no forma un tiempo."], ["error", "Usually (hábito), will (futuro) y yesterday (pasado) no pueden ir juntos."]],
"0.5":[["present_perfect", "\"Have you sent...?\" es presente perfecto. Send es irregular: send, sent, sent. Luego I printed a copy too va en pasado simple: una acción terminada."], ["error", "Después de have va el participio: sent, no send."], ["error", "Sended no existe. El pasado y el participio de send son sent."]],
"1.0":[["imperative", "\"What should you do?\" se responde en imperativo: Throw them... Them reemplaza a the old papers (plural)."], ["error", "Threw es pasado (throw, threw, thrown). Una instrucción va en imperativo: Throw them."], ["error", "Con -ing no se dan instrucciones. Imperativo: Throw them."]],
"1.2":[["past_simple", "\"Where did you put...?\" está en pasado. Put no cambia en pasado: I put them... Them reemplaza a my pens."], ["error", "Putted no existe. Put es igual en presente, pasado y participio."], ["error", "Will put es futuro y yesterday es pasado. No combinan."]],
"1.3":[["past_continuous", "\"What were you doing when I came in?\" pide pasado continuo: I was + verbo con -ing. Put duplica la t: putting."], ["error", "Am putting es presente y yesterday es pasado. Para el pasado: I was putting."], ["error", "Con I se usa was, no were."]],
"1.5":[["be_present", "Para decir dónde está algo: It's (it is) + lugar. In front of significa \"delante de\"."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Being sin is no forma un verbo. Se dice It's (it is)."]],
"2.0":[["present_simple", "\"Do you want...?\" está en presente simple. Respondes con love to + verbo (I love to play): un gusto que tienes siempre."], ["error", "Loved es pasado y tomorrow es futuro. No combinan."], ["lets", "Let's + play está bien formado, pero no se juega ajedrez sobre la impresora."]],
"2.2":[["present_perfect", "\"Have you ever won...?\" pregunta por experiencias: presente perfecto. Win es irregular: win, won, won."], ["error", "Después de have va el participio: won, no win."], ["error", "Winned no existe. El pasado y el participio de win son won."]],
"2.3":[["past_simple", "\"Who won... yesterday?\" está en pasado simple: You won. Luego You played very well también va en pasado (play es regular: played)."], ["error", "Yesterday pide pasado: won. Win es la forma base."], ["error", "Will win es futuro y yesterday es pasado. No combinan."]],
"2.4":[["going_to", "La pregunta usa going to (What are you going to do?). Respuesta: I'm going to + turn off."], ["error", "Turned es pasado, pero after the game tomorrow es futuro. No combinan."], ["error", "Am + turn no existe. Falta going to: I'm going to turn off."]],
"3.0":[["be_present", "\"When is the marinera class?\" Respuesta con to be en presente: It is on Tuesday at 6 p.m."], ["be_past", "Was es pasado. La clase todavía no pasa. La pregunta usa is: It is."], ["error", "Para decir cuándo es algo no se usa being: It is on Tuesday."]],
"3.1":[["want_need", "\"What does your partner need to bring?\" Con una persona (she, he, un nombre o my partner) el verbo lleva -s: My partner needs to bring. Después de need va to + verbo."], ["error", "Con una persona el verbo en presente lleva -s: My partner needs."], ["past_simple", "Needed y yesterday son pasado. La pregunta usa does (presente): My partner needs."]],
"3.3":[["present_perfect", "\"Have you printed...?\" es presente perfecto: I have printed it. Print es regular: printed. Here it is entrega el formulario."], ["error", "Will va con la forma base (will print), nunca con -ed. Y la pregunta pide have + participio."], ["error", "Después de have va el participio: printed, no print."]],
"3.4":[["can", "\"Where can I keep...?\" pide un consejo o permiso con can. Respuesta: You can keep it... Can + verbo en forma base."], ["error", "Después de can va la forma base: keep. Kept es pasado."], ["error", "Después de can va la forma base, no -ing: keep."]],
"3.5":[["future_will", "\"Will you take me...?\" usa will. Respuesta: I will drive you... Una promesa con will + verbo en forma base."], ["past_simple", "Drove es pasado (drive, drove) y está bien formado, pero el martes todavía no llega."], ["error", "Am + drive no existe. Para el futuro: I will drive you."]]};
