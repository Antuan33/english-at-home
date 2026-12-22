/* English at Home · content (help language: Spanish) · house · laundry
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 9: laundry room ---------- */
const LW_K=[
["washer","a washer",[533,487,240,355]],["dryer","a dryer",[775,490,242,352]],["detergent","detergent",[553,252,74,113]],["detergent pods","detergent pods",[635,295,80,68]],
["bleach","bleach",[722,264,58,100]],["fabric softener","fabric softener",[790,258,60,107]],["clothespins","clothespins",[943,298,50,66]],["lint roller","a lint roller",[862,267,72,98]],
["iron","an iron",[1070,313,78,82]],["ironing board","an ironing board",[1045,420,112,382]],["broom","a broom",[1210,318,68,292]],["dustpan","a dustpan",[1298,265,72,224]],
["mop","a mop",[1392,265,48,355]],["bucket","a bucket",[1312,557,82,77]],["trash can","a trash can",[1318,670,118,250]],["drying rack","a drying rack",[1015,660,288,300]],
["clothes rack","a clothes rack",[0,378,265,615]],["shirts","shirts",[0,405,265,265]],["hangers","hangers",[40,385,165,55]],["laundry basket","a laundry basket",[400,768,265,230]],
["dirty clothes","dirty clothes",[428,765,212,92]],["clean clothes","clean clothes",[776,775,160,78]],["towels","towels",[825,135,168,95]],["sink","a sink",[283,532,233,95]],
["spray bottle","a spray bottle",[815,412,42,88]],["socks","socks",[878,405,112,92]],["clock","a clock",[1308,75,122,145]],["window","a window",[175,105,232,350]],
["plant","a plant",[432,425,105,110]],["rug","a rug",[160,885,1125,180]]];
const LW_SING={"detergent pods":"a detergent pod",clothespins:"a clothespin",shirts:"a shirt",hangers:"a hanger",towels:"a towel",socks:"a sock"};
const LW_TB={washer:[533,487,240,355],dryer:[775,490,242,352],rug:[300,960,300,100],"clothes rack":[0,378,265,300],shirts:[0,405,265,265],"drying rack":[1015,660,288,300],"spray bottle":[786,405,100,100],clothespins:[918,281,100,100],"laundry basket":[400,768,265,230]};
const LW_L2=[
{t:"learn",o:["dirty clothes","laundry basket"],s:"Put the dirty clothes in the laundry basket."},
{t:"mc",q:"Where do you put the dirty clothes?",a:"laundry basket",x:["dryer","sink"],lab:{"laundry basket":"In the laundry basket",dryer:"In the dryer",sink:"In the sink"}},
{t:"learn",o:["washer","detergent"],s:"Wash the clothes in the washer with detergent."},
{t:"mc",q:"What machine washes the clothes?",a:"washer",x:["dryer","iron"]},
{t:"learn",o:["detergent pods"],s:"Put one detergent pod in the washer."},
{t:"mc",q:"What do you put in the washer to clean the clothes?",a:"detergent pods",x:["clothespins","socks"]},
{t:"tap",q:"Tap the dryer.",a:"dryer"},
{t:"learn",o:["dryer"],s:"Put the wet clothes in the dryer."},
{t:"mc",q:"What machine dries the clothes?",a:"dryer",x:["washer","sink"]},
{t:"learn",o:["bleach"],s:"Use bleach only for white clothes."},
{t:"mc",q:"What do you use to make white clothes whiter?",a:"bleach",x:["fabric softener","spray bottle"]},
{t:"order",s:"Wash the clothes in the washer with detergent"},
{t:"learn",o:["fabric softener"],s:"Add fabric softener to make the clothes soft."},
{t:"mc",q:"What makes the clothes soft?",a:"fabric softener",x:["bleach","detergent pods"]},
{t:"learn",o:["iron","ironing board"],s:"Iron the shirts on the ironing board."},
{t:"mc",q:"What do you use to iron a shirt?",a:"iron",x:["mop","broom"]},
{t:"learn",o:["shirts","hangers","clothes rack"],s:"Hang the clean shirts on hangers on the clothes rack."},
{t:"mc",q:"Where do you hang the clean shirts?",a:"clothes rack",x:["trash can","bucket"],lab:{"clothes rack":"On the clothes rack","trash can":"In the trash can",bucket:"In the bucket"}},
{t:"type",a:"washer"},
{t:"learn",o:["drying rack","clothespins"],s:"Dry the delicate clothes on the drying rack."},
{t:"mc",q:"Where do you dry delicate clothes?",a:"drying rack",x:["dryer","washer"],lab:{"drying rack":"On the drying rack",dryer:"In the dryer",washer:"In the washer"}},
{t:"learn",o:["lint roller"],s:"Use the lint roller to clean your jacket."},
{t:"mc",q:"What do you use to remove lint from a jacket?",a:"lint roller",x:["iron","clock"]},
{t:"tap",q:"Tap the mop.",a:"mop"},
{t:"learn",o:["mop","bucket"],s:"Clean the floor with the mop and the bucket."},
{t:"mc",q:"What do you use to clean the floor with water?",a:"mop",x:["dustpan","iron"]},
{t:"learn",o:["broom","dustpan"],s:"Sweep with the broom and pick up the dirt with the dustpan."},
{t:"mc",q:"What do you use to pick up the dirt?",a:"dustpan",x:["socks","hangers"]},
{t:"learn",o:["clean clothes","towels"],s:"Fold the clean clothes and the towels."},
{t:"mc",q:"What do you fold after you dry them?",a:"clean clothes",x:["dirty clothes","bleach"]},
{t:"order",s:"Iron the shirts on the ironing board"},
{t:"type",a:"iron"}];
const LAUNDRY_NOTE={title:"LAUNDRY NOTE",lines:["1. White clothes: cold water and bleach.","2. Colors: no bleach!","3. Towels: hot water and fabric softener.","4. Hang the shirts right away.","Thank you, my love!"]};
const LW_L3=[
{title:"Laundry day",intro:"It's Saturday, laundry day! The laundry basket is full of dirty clothes.",end:"Great! The washer is working and the laundry is in good hands.",steps:[
 {t:"choose",sam:"What do we do every Saturday?",q:"What do you answer?",o:[
  C("We do the laundry every Saturday."),
  C("We doing the laundry every Saturday.","Almost. For habits, use the simple present: we do."),
  C("We did the laundry every tomorrow.","No. For habits, say: we do the laundry every Saturday.")]},
 {t:"tap",q:"Find the laundry basket.",a:["laundry basket"]},
 {t:"choose",sam:"What are you doing with the dirty clothes?",q:"What do you answer?",o:[
  C("I'm putting them in the washer."),
  C("I put them in the dryer tomorrow.","No. Dirty clothes go in the washer first, and your partner asks about now: I'm putting."),
  C("I putting them in the washer.","Almost. Say: I'm putting them in the washer.")]},
 {t:"fill",q:"The washer needs soap. Put in the ___.",a:"detergent pods",x:{clothespins:"No. Clothespins hold clothes on a line. Use a detergent pod.",socks:"Ha ha! No. Socks are clothes. Use a detergent pod."}},
 {t:"choose",sam:"Have you added the fabric softener?",q:"What do you answer?",o:[
  C("Yes, I have added it."),
  C("Yes, I have add it.","Almost. After have, use the participle: added."),
  C("Yes, I adding it.","No. Say: Yes, I have added it.")]},
 {t:"choose",img:true,sam:"Where is the fabric softener?",q:"Look at the laundry room. What do you answer?",o:[
  C("It's on the shelf, next to the bleach."),
  C("It was on the shelf, next to the bleach.","Almost. Where is it now? It's on the shelf."),
  C("It being on the shelf, next to the bleach.","Almost. Say: It's on the shelf.")]}]},
{title:"The pink shirts",intro:"Oh no! Your partner found pink shirts on the clothes rack. They were white last week!",end:"Lesson learned: whites and colors are washed separately!",steps:[
 {t:"choose",sam:"What happened to your white shirts?",q:"What do you answer?",o:[
  C("I washed them with a red sock."),
  C("I wash them with a red sock yesterday.","Almost. Yesterday is past: I washed them."),
  C("I will wash them with a red sock.","No. It happened in the past: I washed them.")]},
 {t:"tap",q:"Find the shirts.",a:["shirts"]},
 {t:"choose",sam:"What were you doing when the red sock went in?",q:"What do you answer?",o:[
  C("I was talking on the phone. I didn't see it."),
  C("I am talking on the phone yesterday.","No. Your partner asks about the past: I was talking."),
  C("I were talking on the phone.","Almost. With I, use was: I was talking.")]},
 {t:"choose",sam:"What should you use for white clothes?",q:"What do you answer?",o:[
  C("You should use bleach, but only for white clothes."),
  C("You should used bleach for white clothes.","Almost. After should, use the base verb: You should use."),
  C("You should using bleach for white clothes.","Almost. After should, use the base verb: You should use.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I separated the white clothes.","Then, I washed them with bleach.","Now, I am drying them in the dryer.","Later, I will hang them on the clothes rack."]},
 {t:"choose",sam:"Have you ever washed colors with whites?",q:"What do you answer?",o:[
  C("Yes, I have. But I will never do it again!"),
  C("Yes, I have wash them.","Almost. After have, use the participle: washed."),
  C("Yes, I washed never.","No. Say: Yes, I have. I will never do it again.")]}]},
{title:"Ready for Monday",intro:"Tomorrow is Monday. You need clean shirts for work this week.",end:"Five clean shirts for five days of work. Perfect!",steps:[
 {t:"choose",sam:"What are you going to do tonight?",q:"What do you answer?",o:[
  C("I'm going to iron my shirts for the week."),
  C("I ironed my shirts tonight.","No. Tonight is future: I'm going to iron."),
  C("I am iron my shirts tomorrow.","Almost. Say: I'm going to iron my shirts.")]},
 {t:"tap",q:"Find the iron, then find the ironing board.",a:["iron","ironing board"]},
 {t:"choose",sam:"Be careful! The iron is very hot.",q:"What do you answer?",o:[
  C("Don't worry. I will be careful."),
  C("Don't worry. I was careful tomorrow.","No. Say: I will be careful."),
  C("Don't worry. I will being careful.","Almost. After will, use be: I will be careful.")]},
 {t:"fill",q:"Hang the ironed shirts on the ___.",a:"hangers",x:{bucket:"No. A bucket is for water. Use the hangers.",dustpan:"No. A dustpan is for dirt. Use the hangers."}},
 {t:"choose",sam:"Will you fold the towels too?",q:"What do you answer?",o:[
  C("Yes, I will fold them after the shirts."),
  C("Yes, I folded them after the shirts tomorrow.","No. That is future: I will fold them."),
  C("Yes, I will folding them.","Almost. After will, use the base verb: I will fold.")]},
 {t:"choose",img:true,sam:"Where are the clean towels?",q:"Look at the laundry room. What do you answer?",o:[
  C("They are on the top shelf, next to the baskets."),
  C("They were on the top shelf, next to the baskets.","Almost. Where are they now? They are on the top shelf."),
  C("They is on the top shelf, next to the baskets.","Almost. They always goes with are.")]}]},
{title:"The laundry note",intro:"Your partner is at a marinera class and left you a note about the laundry.",end:"Your partner came home and said: Everything is perfect. Thank you, my love!",steps:[
 {t:"choose",card:LAUNDRY_NOTE,q:"Read the note. What do you use for white clothes?",o:[
  C("I use cold water and bleach."),
  C("I used cold water and bleach yesterday.","Almost. The note is about always: I use cold water and bleach."),
  C("I using cold water and bleach.","Almost. Say: I use cold water and bleach.")]},
 {t:"choose",card:LAUNDRY_NOTE,q:"What should you do with the shirts?",o:[
  C("Hang them right away."),
  C("Hung them right away.","Almost. For an instruction, use the base verb: Hang them."),
  C("Hanging them right away.","Almost. For an instruction, use the base verb: Hang them.")]},
 {t:"tap",q:"Wash the towels. Tap the fabric softener, then tap the washer.",a:["fabric softener","washer"]},
 {t:"choose",sam:"I'm home! Have you finished the laundry?",q:"What do you answer?",o:[
  C("Yes. I have washed the towels and I have hung the shirts."),
  C("Yes. I will washed the towels.","Not correct. Say what you have done: I have washed the towels."),
  C("No, but the washer doesn't care.","Your partner loves order! Say what you have done.")]},
 {t:"choose",sam:"Did you put bleach on my colors?",q:"What do you answer?",o:[
  C("No, I didn't. I read your note."),
  C("No, I didn't read your note.","Uh-oh! Your partner wants to hear: No, I didn't. I read your note."),
  C("No, I don't put yesterday.","No. Say: No, I didn't. I read your note.")]},
 {t:"choose",sam:"How was your marinera class?",q:"Ask your partner about the class. What do you say?",o:[
  C("Did you dance a lot today?"),
  C("Do you danced a lot today?","Almost. With did, use the base verb: Did you dance?"),
  C("You will dance yesterday?","No. Ask: Did you dance a lot today?")]}]}];
const LW_LQ=[
{s:"The washer is next to the dryer.",q:"Where is the washer?",o:["Next to the dryer.","Under the sink.","Next to the window."],k:"washer"},
{s:"My partner has folded the towels.",q:"What has your partner folded?",o:["The towels.","The shirts.","The socks."],k:"towels"},
{s:"Tomorrow I will iron the shirts.",q:"What will the person do tomorrow?",o:["Iron the shirts.","Wash the towels.","Clean the floor."],k:"iron"},
{s:"Please put the dirty clothes in the laundry basket.",q:"Where should the dirty clothes go?",o:["In the laundry basket.","In the dryer.","On the clothes rack."],k:"laundry basket"},
{s:"I washed my white shirts with a red sock.",q:"What did the person wash with the white shirts?",o:["A red sock.","A blue towel.","A black jacket."],k:"shirts"},
{s:"The clock is above the mop.",q:"Where is the clock?",o:["Above the mop.","Next to the window.","On the dryer."],k:"clock"},
{s:"Use bleach only for white clothes.",q:"When do you use bleach?",o:["Only for white clothes.","For all clothes.","For colors."],k:"bleach"},
{s:"I'm going to put one detergent pod in the washer.",q:"How many detergent pods?",o:["One.","Two.","Three."],k:"detergent pods"},
{s:"Hang the shirts on the clothes rack.",q:"Where should the shirts go?",o:["On the clothes rack.","In the washer.","On the drying rack."],k:"clothes rack"},
{s:"The iron is above the ironing board.",q:"Where is the iron?",o:["Above the ironing board.","In the sink.","On the washer."],k:"iron"},
{s:"I have already added the fabric softener.",q:"Did the person add the fabric softener?",o:["Yes, already.","Not yet.","Tomorrow."],k:"fabric softener"},
{s:"I was ironing when my partner came home.",q:"What was the person doing?",o:["Ironing.","Sleeping.","Cooking."],k:"ironing board"}];
const LW_SQ=[
{s:"We do the laundry every Saturday.",k:"washer"},{s:"Put the dirty clothes in the laundry basket.",k:"laundry basket"},{s:"I have added the fabric softener.",k:"fabric softener"},
{s:"Use bleach only for white clothes.",k:"bleach"},{s:"I'm going to iron my shirts.",k:"iron"},{s:"Where are the clean towels?",k:"towels"},
{s:"Put the wet clothes in the dryer.",k:"dryer"},{s:"I washed my shirts with a red sock.",k:"shirts"},{s:"I will fold the clean clothes.",k:"clean clothes"},
{s:"I was ironing when my partner came home.",k:"ironing board"},{s:"Hang the shirts on the clothes rack.",k:"clothes rack"},{s:"My partner loves a clean laundry room.",k:"mop"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"in the sink":"en el lavaplatos",
"In the trash can":"En el basurero",
"In the bucket":"En el balde",
"In the laundry basket":"En la canasta de ropa",
"Put the dirty clothes in the laundry basket.":"Pon la ropa sucia en la canasta de ropa.",
"Where do you put the dirty clothes?":"¿Dónde pones la ropa sucia?",
"Put the dirty clothes in the laundry basket":"Pon la ropa sucia en la canasta de ropa",
"In the sink":"En el lavamanos",
"In the dryer":"En la secadora",
"Wash the clothes in the washer with detergent.":"Lava la ropa en la lavadora con detergente.",
"What machine washes the clothes?":"¿Qué máquina lava la ropa?",
"Put one detergent pod in the washer.":"Pon una cápsula de detergente en la lavadora.",
"What do you put in the washer to clean the clothes?":"¿Qué pones en la lavadora para limpiar la ropa?",
"Tap the dryer.":"Toca la secadora.",
"Put the wet clothes in the dryer.":"Pon la ropa mojada en la secadora.",
"What machine dries the clothes?":"¿Qué máquina seca la ropa?",
"Use bleach only for white clothes.":"Usa lejía solo para la ropa blanca.",
"What do you use to make white clothes whiter?":"¿Qué usas para que la ropa blanca quede más blanca?",
"Wash the clothes in the washer with detergent":"Lava la ropa en la lavadora con detergente",
"Add fabric softener to make the clothes soft.":"Agrega suavizante para que la ropa quede suave.",
"What makes the clothes soft?":"¿Qué hace suave la ropa?",
"Iron the shirts on the ironing board.":"Plancha las camisas en la tabla de planchar.",
"What do you use to iron a shirt?":"¿Qué usas para planchar una camisa?",
"Hang the clean shirts on hangers on the clothes rack.":"Cuelga las camisas limpias en ganchos en el perchero.",
"Where do you hang the clean shirts?":"¿Dónde cuelgas las camisas limpias?",
"On the clothes rack":"En el perchero",
"Dry the delicate clothes on the drying rack.":"Seca la ropa delicada en el tendedero.",
"Where do you dry delicate clothes?":"¿Dónde secas la ropa delicada?",
"On the drying rack":"En el tendedero",
"In the washer":"En la lavadora",
"Use the lint roller to clean your jacket.":"Usa el rodillo quitapelusas para limpiar tu chaqueta.",
"What do you use to remove lint from a jacket?":"¿Qué usas para quitar las pelusas de una chaqueta?",
"Tap the mop.":"Toca el trapeador.",
"Clean the floor with the mop and the bucket.":"Limpia el piso con el trapeador y el balde.",
"What do you use to clean the floor with water?":"¿Qué usas para limpiar el piso con agua?",
"Sweep with the broom and pick up the dirt with the dustpan.":"Barre con la escoba y recoge la suciedad con el recogedor.",
"What do you use to pick up the dirt?":"¿Qué usas para recoger la suciedad?",
"Fold the clean clothes and the towels.":"Dobla la ropa limpia y las toallas.",
"What do you fold after you dry them?":"¿Qué doblas después de secarlas?",
"Iron the shirts on the ironing board":"Plancha las camisas en la tabla de planchar"});

SCENES.laundry={name:"Laundry room",img:"laundry.jpg",W:1448,H:1086,K:LW_K,L2:LW_L2,L3:LW_L3,LQ:LW_LQ,SQ:LW_SQ,TB:LW_TB,SING:LW_SING,l3t:"Laundry day with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["laundry"]={
"0.0":[["present_simple", "Every Saturday indica rutina: presente simple. We do the laundry. Do es el verbo principal aquí (hacer)."], ["error", "Falta are: sería We are doing. Pero para una rutina se usa presente simple: we do."], ["error", "Did es pasado y \"every tomorrow\" no existe. Para una rutina: we do the laundry every Saturday."]],
"0.2":[["present_continuous", "\"What are you doing...?\" pregunta por ahora: I'm (I am) + putting. Put duplica la t: putting."], ["error", "Tomorrow es futuro y la pregunta es sobre ahora. Además, la ropa sucia va primero a la lavadora."], ["error", "Falta am. El presente continuo necesita am / is / are + -ing: I'm putting."]],
"0.4":[["present_perfect", "\"Have you added...?\" es presente perfecto: I have + added (add es regular)."], ["error", "Después de have va el participio: added, no add."], ["error", "Falta el auxiliar. Adding sin am no forma un tiempo. Aquí: I have added it."]],
"0.5":[["be_present", "It's (it is) + lugar. Next to significa \"al lado de\"."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Being sin is no forma un verbo. Se dice It's (it is)."]],
"1.0":[["past_simple", "\"What happened...?\" está en pasado simple (happen, happened). Respuesta en pasado: I washed them..."], ["error", "Yesterday pide pasado: washed. Wash es la forma base."], ["future_will", "Will wash está bien formado, pero es futuro. Esto ya pasó."]],
"1.2":[["past_continuous", "Pasado continuo para la acción en progreso (I was talking) y pasado simple para la acción corta: the sock went in. Luego I didn't see it: did + not + verbo en forma base."], ["error", "Am talking es presente y yesterday es pasado. Para el pasado: I was talking."], ["error", "Con I se usa was, no were."]],
"1.3":[["should", "\"What should you use?\" Respuesta: You should use + cosa. Should + verbo en forma base."], ["error", "Después de should va la forma base: use. Used es pasado."], ["error", "Después de should va la forma base, no -ing: use."]],
"1.5":[["short_answer", "\"Have you ever...?\" se contesta con have: Yes, I have. Luego I will never do it again es una promesa con will."], ["error", "Después de have va el participio: washed, no wash."], ["error", "Never va antes del verbo, y para experiencias se usa presente perfecto: I have never washed."]],
"2.0":[["going_to", "La pregunta usa going to (What are you going to do tonight?). Respuesta: I'm going to + iron."], ["error", "Ironed es pasado, pero tonight aquí es un plan futuro."], ["error", "Am + iron no existe. Falta going to: I'm going to iron."]],
"2.2":[["future_will", "Te advierten y prometes en el momento: will + be (forma base de to be). I will be careful."], ["error", "Was es pasado y tomorrow es futuro. No combinan."], ["error", "Después de will va be (forma base), no being."]],
"2.4":[["future_will", "\"Will you fold...?\" usa will. Respuesta: I will fold them... Will + verbo en forma base."], ["error", "Folded es pasado y tomorrow es futuro. No combinan."], ["error", "Después de will va la forma base: will fold, no will folding."]],
"2.5":[["be_present", "Towels es plural: They are + lugar."], ["be_past", "Were es pasado. La pregunta usa are (ahora): They are."], ["error", "They siempre va con are, nunca con is."]],
"3.0":[["present_simple", "\"What do you use...?\" está en presente simple: es lo que se hace siempre. Respuesta: I use... Con I sin -s."], ["past_simple", "Used y yesterday son pasado. La pregunta usa do (presente): I use."], ["error", "Using sin am no forma un tiempo. Aquí va presente simple: I use."]],
"3.1":[["imperative", "\"What should you do?\" se responde en imperativo: Hang them right away. Right away significa \"enseguida\"."], ["error", "Hung es pasado (hang, hung, hung). Una instrucción va en imperativo: Hang them."], ["error", "Con -ing no se dan instrucciones. Imperativo: Hang them."]],
"3.3":[["present_perfect", "\"Have you finished...?\" es presente perfecto: I have washed..., I have hung... Hang (colgar ropa) es irregular: hang, hung, hung."], ["error", "Will va con forma base (will wash), nunca con -ed. Para lo que ya hiciste se usa have + participio."], ["present_simple", "Doesn't care es presente simple correcto, pero no responde lo que tu pareja preguntó."]],
"3.4":[["short_answer", "\"Did you put...?\" se contesta con did: No, I didn't. Luego I read your note es pasado: read se escribe igual pero se pronuncia \"red\"."], ["past_simple", "I didn't read es pasado negativo correcto (didn't + read), pero dice lo contrario: que no leíste la nota."], ["error", "Don't es presente y yesterday es pasado. La pregunta usa did, así que se responde I didn't."]],
"3.5":[["past_simple", "Para preguntar en pasado: Did + sujeto + verbo en forma base. Did you dance...? Después de did el verbo nunca va en pasado."], ["error", "Do es presente y danced es pasado. Para preguntar en pasado: Did you dance?"], ["error", "Will (futuro) y yesterday (pasado) no combinan. Y en inglés las preguntas empiezan con el auxiliar: Did you dance?"]]};
