/* English at Home · content (help language: Spanish) · house · gym
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 5: home gym ---------- */
const GY_K=[
["treadmill","a treadmill",[128,362,152,258]],["stair climber","a stair climber",[285,332,118,262]],["exercise bike","an exercise bike",[0,445,172,250]],["weight machine","a weight machine",[1003,255,200,330]],
["rowing machine","a rowing machine",[997,488,372,218]],["dumbbells","dumbbells",[598,436,76,112]],["weight bench","a weight bench",[762,500,98,145]],["barbell","a barbell",[683,415,240,70]],
["weight plates","weight plates",[925,425,90,170]],["punching bag","a punching bag",[1278,173,80,335]],["boxing gloves","boxing gloves",[1378,288,64,122]],["yoga mat","a yoga mat",[1112,726,190,58]],
["kettlebell","a kettlebell",[1302,826,72,92]],["foam roller","a foam roller",[1288,730,125,60]],["towel","a towel",[1188,778,105,90]],["sneakers","sneakers",[1130,855,105,62]],
["water bottle","a water bottle",[555,393,22,52]],["headphones","headphones",[515,402,40,42]],["laptop","a laptop",[440,400,62,45]],["projector","a projector",[692,128,80,62]],
["projector screen","a projector screen",[605,195,368,210]],["bookshelf","a bookshelf",[415,258,178,316]],["sofa","a sofa",[0,686,320,400]],["rug","a rug",[298,795,765,240]],
["rubber mat","a rubber mat",[322,572,895,150]],["clock","a clock",[244,215,86,88]],["speaker","a speaker",[1185,200,50,65]],["window","a window",[18,155,155,280]],
["globe","a globe",[525,276,42,52]],["plant","a plant",[375,200,128,170]]];
const GY_SING={dumbbells:"a dumbbell","weight plates":"a weight plate","boxing gloves":"a boxing glove",sneakers:"a sneaker"};
const GY_TB={sofa:[0,700,320,320],rug:[400,820,300,200],"rubber mat":[330,600,250,120],bookshelf:[415,258,178,316],"water bottle":[515,370,100,100],headphones:[485,375,100,100],laptop:[420,370,105,100],globe:[495,250,100,100],speaker:[1160,180,100,100],projector:[680,110,105,100],"boxing gloves":[1360,280,95,130],sneakers:[1120,820,125,110],kettlebell:[1285,810,105,110]};
const GY_L2=[
{t:"learn",o:["treadmill"],s:"Walk or run on the treadmill."},
{t:"mc",q:"Where do you run inside the house?",a:"treadmill",x:["sofa","bookshelf"],lab:{treadmill:"On the treadmill",sofa:"On the sofa",bookshelf:"On the bookshelf"}},
{t:"learn",o:["exercise bike"],s:"Ride the exercise bike for twenty minutes."},
{t:"mc",q:"What do you ride in the gym?",a:"exercise bike",x:["rowing machine","punching bag"]},
{t:"learn",o:["dumbbells"],s:"Lift the dumbbells to make your arms strong."},
{t:"mc",q:"What do you lift to make your arms strong?",a:"dumbbells",x:["towel","headphones"]},
{t:"tap",q:"Tap the punching bag.",a:"punching bag"},
{t:"learn",o:["boxing gloves","punching bag"],s:"Put on the boxing gloves and hit the punching bag."},
{t:"mc",q:"What do you put on to hit the punching bag?",a:"boxing gloves",x:["sneakers","headphones"]},
{t:"learn",o:["yoga mat"],s:"Stretch on the yoga mat after your workout."},
{t:"mc",q:"Where do you stretch?",a:"yoga mat",x:["treadmill","projector"],lab:{"yoga mat":"On the yoga mat",treadmill:"On the treadmill",projector:"On the projector"}},
{t:"order",s:"Put on the boxing gloves and hit the punching bag"},
{t:"learn",o:["water bottle"],s:"Drink water from your water bottle."},
{t:"mc",q:"What do you drink from when you exercise?",a:"water bottle",x:["kettlebell","globe"]},
{t:"learn",o:["towel"],s:"Use a towel when you sweat."},
{t:"mc",q:"What do you use when you sweat?",a:"towel",x:["laptop","foam roller"]},
{t:"learn",o:["sneakers"],s:"Put on your sneakers before you run."},
{t:"mc",q:"What do you put on your feet to run?",a:"sneakers",x:["boxing gloves","headphones"]},
{t:"type",a:"towel"},
{t:"learn",o:["headphones","speaker"],s:"Listen to music with headphones or on the speaker."},
{t:"mc",q:"What do you use to listen to music alone?",a:"headphones",x:["clock","window"]},
{t:"learn",o:["projector","projector screen"],s:"Turn on the projector to watch a video on the screen."},
{t:"mc",q:"What do you turn on to watch a video on the screen?",a:"projector",x:["kettlebell","plant"]},
{t:"tap",q:"Tap the rowing machine.",a:"rowing machine"},
{t:"learn",o:["rowing machine"],s:"Sit on the rowing machine and pull."},
{t:"mc",q:"What machine do you sit on and pull?",a:"rowing machine",x:["stair climber","treadmill"]},
{t:"learn",o:["barbell","weight plates"],s:"Put the weight plates on the barbell."},
{t:"mc",q:"What do you put on the barbell?",a:"weight plates",x:["towel","globe"]},
{t:"learn",o:["foam roller"],s:"Use the foam roller to relax your legs."},
{t:"mc",q:"What do you use to relax your legs?",a:"foam roller",x:["barbell","laptop"]},
{t:"order",s:"Drink water from your water bottle"},
{t:"type",a:"sofa"}];
const CONTEST={title:"MARINERA CONTEST",lines:["Saturday, December 13","7 p.m.","Community Center","Bring your handkerchief!","Good luck, dancers!"]};
const GY_L3=[
{title:"Morning workout",intro:"Good morning! Your partner is already in the gym. Let's exercise together!",end:"Great workout! You feel strong and happy.",steps:[
 {t:"choose",sam:"What do you usually do first?",q:"What do you answer?",o:[
  C("I usually walk on the treadmill for ten minutes."),
  C("I usually walking on the treadmill.","Almost. For habits, use the simple present: I usually walk."),
  C("I usually walked on the treadmill tomorrow.","No. For habits, say: I usually walk.")]},
 {t:"tap",q:"Find the treadmill.",a:["treadmill"]},
 {t:"choose",sam:"What are you doing now?",q:"You are on the exercise bike. What do you answer?",o:[
  C("I'm riding the exercise bike."),
  C("I rode the exercise bike tomorrow.","No. Your partner asks about now: I'm riding."),
  C("I ride the exercise bike yesterday.","No. For now, use the -ing form: I'm riding.")]},
 {t:"fill",q:"You are thirsty. Drink from your ___.",a:"water bottle",x:{kettlebell:"Ha ha! No. A kettlebell is heavy. Drink from your water bottle.",globe:"No. A globe shows the world. Drink from your water bottle."}},
 {t:"choose",sam:"Have you used the rowing machine today?",q:"What do you answer?",o:[
  C("Yes, I have used it for fifteen minutes."),
  C("Yes, I have use it.","Almost. After have, use the participle: used."),
  C("Yes, I using it.","No. Say: Yes, I have used it.")]},
 {t:"choose",img:true,sam:"Where is the towel?",q:"Look at the gym. What do you answer?",o:[
  C("It's on the wooden bench, next to the yoga mat."),
  C("It was on the wooden bench, next to the yoga mat.","Almost. Where is it now? It's on the wooden bench."),
  C("It being on the wooden bench, next to the yoga mat.","Almost. Say: It's on the wooden bench.")]}]},
{title:"Marinera practice",intro:"Your partner loves to dance and is practicing marinera today, a dance from Peru!",end:"Beautiful! Your partner danced marinera with a lot of joy. Bravo!",steps:[
 {t:"choose",sam:"I need music for my marinera. What should we use?",q:"What do you answer?",o:[
  C("Let's play the music on the speaker."),
  C("Let's played the music on the speaker.","Almost. After let's, use the base verb: Let's play."),
  C("Let's playing the music on the speaker.","Almost. After let's, use the base verb: Let's play.")]},
 {t:"tap",q:"Find the speaker.",a:["speaker"]},
 {t:"choose",sam:"I want to watch a marinera video first.",q:"What do you do?",o:[
  C("I turn on the projector and the video plays on the screen."),
  C("I turned on the projector and the video played on the screen.","Almost. Your partner asks what you do now: I turn on the projector."),
  C("I turn on the projector and the video play on the screen.","Almost. With the video (it), add -s: the video plays.")]},
 {t:"choose",img:true,q:"Your partner needs space to dance. Where is the best place?",o:[
  C("The best place is on the rug, in front of the sofa."),
  C("The best place was on the rug, in front of the sofa.","Almost. The question is about now: The best place is."),
  C("The best place are on the rug, in front of the sofa.","Almost. One place: The best place is.")]},
 {t:"choose",sam:"I was dancing when you came in. Did you see me?",q:"What do you answer?",o:[
  C("Yes! You were dancing marinera. You looked great."),
  C("Yes! You are dancing yesterday.","No. It was in the past: you were dancing."),
  C("Yes! You was dancing.","Almost. With you, use were: you were dancing.")]},
 {t:"choose",sam:"Have you ever danced marinera?",q:"What do you answer?",o:[
  C("No, I have never danced marinera, but I want to learn."),
  C("No, I have never dance marinera.","Almost. After have, use the participle: danced."),
  C("No, I never will danced it.","No. Say: I have never danced marinera.")]}]},
{title:"Clean up the gym",intro:"After the workout, the gym is a mess. Your partner says: Everything goes back in its place!",end:"Perfect! The gym is clean and ready for tomorrow.",steps:[
 {t:"choose",img:true,q:"You used the dumbbells. Where should they go?",o:[
  C("They should go back on the dumbbell rack, next to the barbell."),
  C("They should went back on the dumbbell rack.","Almost. After should, use the base verb: They should go."),
  C("They should to go back on the dumbbell rack.","Almost. After should, don't use to: They should go.")]},
 {t:"tap",q:"Tap the dumbbells.",a:["dumbbells"]},
 {t:"choose",sam:"Where did you leave your sneakers?",q:"What do you answer?",o:[
  C("I left them under the wooden bench."),
  C("I leaved them under the bench.","No. Leaved is not a word. The past of leave is left."),
  C("I will leave them yesterday.","No. Yesterday is past: I left them.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I lifted the dumbbells.","Then, I stretched on the yoga mat.","Now, I am cleaning the weight bench.","Later, I will take a shower."]},
 {t:"choose",sam:"Have you rolled up the yoga mat?",q:"What do you answer?",o:[
  C("Yes, I have rolled it up."),
  C("Yes, I have roll it up.","Almost. After have, use the participle: rolled."),
  C("Yes, I am roll it up yesterday.","No. Say: Yes, I have rolled it up.")]},
 {t:"fill",q:"You are sweating a lot. Dry your face with the ___.",a:"towel",x:{globe:"No. A globe shows the world. Use the towel.",headphones:"No. Headphones are for music. Use the towel."}}]},
{title:"The dance contest",intro:"Look! There is a poster for a marinera contest. Your partner is so excited!",end:"Your partner is ready. We will cheer on Saturday!",steps:[
 {t:"choose",card:CONTEST,q:"Read the poster. When is the contest?",o:[
  C("It is on Saturday, December 13, at 7 p.m."),
  C("It was on Saturday, December 13, at 7 p.m.","Almost. The contest is in the future: It is on Saturday."),
  C("It being on Saturday, December 13, at 7 p.m.","Almost. Say: It is on Saturday.")]},
 {t:"choose",card:CONTEST,q:"Where is the contest?",o:[
  C("It is at the Community Center."),
  C("It was at the Community Center.","Almost. The question uses is: It is at the Community Center."),
  C("It are at the Community Center.","Almost. With it, use is.")]},
 {t:"choose",sam:"I'm going to dance in the contest! Will you come?",q:"What do you answer?",o:[
  C("Of course! I will be there with flowers."),
  C("Of course! I was there with flowers.","No. The contest is in the future: I will be there."),
  C("Of course! I am there yesterday.","No. Say: I will be there.")]},
 {t:"choose",sam:"I have practiced every day this week. Am I ready?",q:"What do you answer?",o:[
  C("Yes! You have practiced a lot. You are ready."),
  C("Yes! You have practice a lot.","Almost. After have, use the participle: practiced."),
  C("No, you need the punching bag.","Ha ha! You need music to dance, not a punching bag. Say: You are ready.")]},
 {t:"tap",q:"Help your partner practice. Tap the laptop, then tap the speaker.",a:["laptop","speaker"]},
 {t:"choose",sam:"What will you do after the contest?",q:"What do you answer?",o:[
  C("We are going to celebrate with dinner."),
  C("We celebrated with dinner tomorrow.","No. After the contest is the future: we are going to celebrate."),
  C("We are celebrate with dinner.","Almost. Say: we are going to celebrate.")]}]}];
const GY_LQ=[
{s:"My partner is dancing marinera on the rug.",q:"What is your partner doing?",o:["Dancing marinera.","Running on the treadmill.","Reading a book."],k:"rug"},
{s:"I have used the rowing machine today.",q:"What has the person used?",o:["The rowing machine.","The treadmill.","The exercise bike."],k:"rowing machine"},
{s:"Tomorrow I will run on the treadmill.",q:"What will the person do tomorrow?",o:["Run on the treadmill.","Lift dumbbells.","Dance."],k:"treadmill"},
{s:"Please put the dumbbells back on the rack.",q:"Where should the dumbbells go?",o:["On the rack.","On the sofa.","Under the rug."],k:"dumbbells"},
{s:"I left my sneakers under the wooden bench.",q:"Where did the person leave the sneakers?",o:["Under the wooden bench.","On the treadmill.","On the bookshelf."],k:"sneakers"},
{s:"The clock is next to the window.",q:"Where is the clock?",o:["Next to the window.","Above the sofa.","On the bookshelf."],k:"clock"},
{s:"There are two boxing gloves on the wall.",q:"How many boxing gloves are there?",o:["Two.","One.","Four."],k:"boxing gloves"},
{s:"I'm going to turn on the projector.",q:"What is the person going to do?",o:["Turn on the projector.","Open the window.","Hit the punching bag."],k:"projector"},
{s:"Drink water from your water bottle.",q:"What should you drink from?",o:["The water bottle.","The kettlebell.","The globe."],k:"water bottle"},
{s:"The laptop is on the bookshelf, next to the headphones.",q:"Where is the laptop?",o:["On the bookshelf.","On the sofa.","On the weight bench."],k:"laptop"},
{s:"I have already stretched on the yoga mat.",q:"Did the person stretch?",o:["Yes, already.","Not yet.","Tomorrow."],k:"yoga mat"},
{s:"My partner was practicing when the phone rang.",q:"What was your partner doing?",o:["Practicing.","Sleeping.","Cooking."],k:"speaker"}];
const GY_SQ=[
{s:"I usually walk on the treadmill.",k:"treadmill"},{s:"My partner loves to dance marinera.",k:"rug"},{s:"Play the music on the speaker.",k:"speaker"},
{s:"Put on the boxing gloves.",k:"boxing gloves"},{s:"I have used the rowing machine.",k:"rowing machine"},{s:"Where is my water bottle?",k:"water bottle"},
{s:"I'm going to lift the dumbbells.",k:"dumbbells"},{s:"Turn on the projector, please.",k:"projector"},{s:"I will stretch on the yoga mat.",k:"yoga mat"},
{s:"My partner was dancing on the rug.",k:"rug"},{s:"Put the towel in the laundry.",k:"towel"},{s:"We will celebrate after the contest.",k:"sofa"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"Walk or run on the treadmill.":"Camina o corre en la caminadora.",
"Where do you run inside the house?":"¿Dónde corres dentro de la casa?",
"On the treadmill":"En la caminadora",
"On the sofa":"En el sofá",
"On the bookshelf":"En el librero",
"Ride the exercise bike for twenty minutes.":"Monta la bicicleta estática por veinte minutos.",
"What do you ride in the gym?":"¿Qué montas en el gimnasio?",
"Lift the dumbbells to make your arms strong.":"Levanta las mancuernas para fortalecer tus brazos.",
"What do you lift to make your arms strong?":"¿Qué levantas para fortalecer tus brazos?",
"Tap the punching bag.":"Toca el saco de boxeo.",
"Put on the boxing gloves and hit the punching bag.":"Ponte los guantes de boxeo y golpea el saco.",
"What do you put on to hit the punching bag?":"¿Qué te pones para golpear el saco de boxeo?",
"Stretch on the yoga mat after your workout.":"Estírate en el tapete de yoga después de entrenar.",
"Where do you stretch?":"¿Dónde te estiras?",
"On the yoga mat":"En el tapete de yoga",
"On the projector":"En el proyector",
"Put on the boxing gloves and hit the punching bag":"Ponte los guantes de boxeo y golpea el saco",
"Drink water from your water bottle.":"Toma agua de tu botella.",
"What do you drink from when you exercise?":"¿De qué tomas cuando haces ejercicio?",
"Use a towel when you sweat.":"Usa una toalla cuando sudas.",
"What do you use when you sweat?":"¿Qué usas cuando sudas?",
"Put on your sneakers before you run.":"Ponte las zapatillas antes de correr.",
"What do you put on your feet to run?":"¿Qué te pones en los pies para correr?",
"Listen to music with headphones or on the speaker.":"Escucha música con audífonos o en el parlante.",
"What do you use to listen to music alone?":"¿Qué usas para escuchar música tú solo?",
"Turn on the projector to watch a video on the screen.":"Prende el proyector para ver un video en la pantalla.",
"What do you turn on to watch a video on the screen?":"¿Qué prendes para ver un video en la pantalla?",
"Tap the rowing machine.":"Toca la máquina de remo.",
"Sit on the rowing machine and pull.":"Siéntate en la máquina de remo y jala.",
"What machine do you sit on and pull?":"¿En qué máquina te sientas y jalas?",
"Put the weight plates on the barbell.":"Pon los discos en la barra de pesas.",
"What do you put on the barbell?":"¿Qué pones en la barra de pesas?",
"Use the foam roller to relax your legs.":"Usa el rodillo de espuma para relajar las piernas.",
"What do you use to relax your legs?":"¿Qué usas para relajar las piernas?",
"Drink water from your water bottle":"Toma agua de tu botella",
"On the rug":"En la alfombra"});

SCENES.gym={name:"Home gym",img:"gym.jpg",W:1448,H:1086,K:GY_K,L2:GY_L2,L3:GY_L3,LQ:GY_LQ,SQ:GY_SQ,TB:GY_TB,SING:GY_SING,l3t:"Exercise and dance with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["gym"]={
"0.0":[["present_simple", "Usually indica una costumbre: presente simple. I usually walk... Con I el verbo no lleva -s."], ["error", "Usually va con presente simple: I usually walk. Walking sin am no forma ningún tiempo."], ["error", "Walked es pasado y tomorrow es futuro. Para un hábito se dice I usually walk."]],
"0.2":[["present_continuous", "\"What are you doing now?\" pide lo que pasa ahora mismo: presente continuo. I'm + riding (ride pierde la e: riding)."], ["error", "Rode es pasado y tomorrow es futuro. No combinan, y la pregunta es sobre ahora."], ["error", "Yesterday pide pasado y la pregunta es sobre ahora. Para ahora se dice I'm riding."]],
"0.4":[["present_perfect", "\"Have you used... today?\" es presente perfecto: el día todavía no termina. Respuesta: I have + participio (used). For fifteen minutes dice cuánto tiempo."], ["error", "Después de have va el participio: used, no use."], ["error", "Falta el auxiliar. Using sin am no forma ningún tiempo. Aquí se responde I have used it."]],
"0.5":[["be_present", "Para decir dónde está algo: It's (it is) + lugar. It reemplaza a the towel."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Being sin is no forma un verbo. Se dice It's (it is)."]],
"1.0":[["lets", "Let's + verbo en forma base sirve para proponer algo juntos: Let's play the music on the speaker."], ["error", "Después de let's va la forma base: play. Played es pasado."], ["error", "Después de let's va la forma base, no -ing: play."]],
"1.2":[["present_simple", "\"What do you do?\" está en presente simple, y los pasos también: I turn on... and the video plays. Fíjate: the video (it) lleva -s: plays."], ["past_simple", "Turned y played son pasado. La pregunta usa do (presente): I turn on... and the video plays."], ["error", "Con it (the video) el verbo en presente lleva -s: plays."]],
"1.3":[["be_present", "\"Where is the best place?\" Respuesta con to be en presente: The best place is + lugar."], ["be_past", "Was es pasado. La pregunta usa is (ahora): The best place is."], ["error", "The best place es singular: va con is, no con are."]],
"1.4":[["past_continuous", "Tu pareja usa pasado continuo (I was dancing when you came in). Tú respondes igual: You were dancing. Luego You looked great va en pasado simple: una opinión sobre ese momento."], ["error", "Are dancing es presente y yesterday es pasado. Para el pasado: you were dancing."], ["error", "Con you se usa were, nunca was. Was solo va con I, he, she e it."]],
"1.5":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias: I have never + participio (danced). Luego but I want to learn va en presente simple: want + to + verbo."], ["error", "Después de have va el participio: danced, no dance."], ["error", "Will va con la forma base (will dance), nunca con -ed. Y para experiencias se usa have never + participio."]],
"2.0":[["should", "\"Where should they go?\" Respuesta: They should go + lugar. Should + verbo en forma base."], ["error", "Después de should va la forma base: go. Went es pasado."], ["error", "Después de should no va to: should go."]],
"2.2":[["past_simple", "\"Where did you leave...?\" está en pasado. Leave es irregular: leave, left, left. Por eso: I left them..."], ["error", "Leaved no existe. El pasado de leave es left."], ["error", "Will leave es futuro y yesterday es pasado. No combinan."]],
"2.4":[["present_perfect", "\"Have you rolled up...?\" es presente perfecto: have + participio. Roll es regular: rolled."], ["error", "Después de have va el participio: rolled, no roll."], ["error", "Am roll no existe (sería am rolling), y yesterday no combina con presente. Aquí va I have rolled it up."]],
"3.0":[["be_present", "\"When is the contest?\" Respuesta con to be en presente: It is on Saturday... On va con días y fechas, at con horas."], ["be_past", "Was es pasado. El concurso todavía no pasa. La pregunta usa is: It is."], ["error", "Being sin is no forma un verbo: It is on Saturday."]],
"3.1":[["be_present", "\"Where is the contest?\" Respuesta: It is at + lugar. At se usa con el lugar donde pasa un evento."], ["be_past", "Was es pasado. La pregunta usa is (el concurso es en el futuro): It is."], ["error", "Con it se usa is, no are."]],
"3.2":[["future_will", "\"Will you come?\" usa will. Respuesta: I will be there. Will + be (forma base de to be)."], ["be_past", "Was es pasado de to be y está bien formado, pero el concurso es en el futuro."], ["error", "Am es presente y yesterday es pasado. Para el futuro: I will be there."]],
"3.3":[["present_perfect", "Respondes con el mismo tiempo de tu pareja: You have practiced (presente perfecto, algo que se ha hecho toda la semana hasta hoy). Luego You are ready en presente."], ["error", "Después de have va el participio: practiced, no practice."], ["want_need", "Need va bien en presente simple, pero un saco de boxeo no sirve para bailar marinera."]],
"3.5":[["going_to", "Para un plan después del concurso se usa going to: We are going to + celebrate. También se podría decir We will celebrate."], ["error", "Celebrated es pasado y tomorrow es futuro. No combinan."], ["error", "Are + celebrate no existe. Falta going to: We are going to celebrate."]]};
