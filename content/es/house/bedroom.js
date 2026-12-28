/* English at Home · content (help language: Spanish) · house · bedroom
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 4: bedroom ---------- */
const BR_K=[
["bed","a bed",[195,520,720,390]],["pillows","pillows",[362,448,382,108]],["sheets","sheets",[290,557,530,48]],["blanket","a blanket",[195,605,712,240]],
["headboard","a headboard",[338,368,428,80]],["nightstand","a nightstand",[142,540,186,195]],["alarm clock","an alarm clock",[180,482,42,58]],["lamp","a lamp",[198,356,110,180]],
["dresser","a dresser",[790,478,358,242]],["drawers","drawers",[818,614,316,62]],["closet","a closet",[1130,480,240,235]],["hangers","hangers",[1222,280,130,42]],
["shirt","a shirt",[1205,306,92,172]],["dress","a dress",[1278,322,72,243]],["shoes","shoes",[1210,632,76,44]],["slippers","slippers",[628,866,130,44]],
["mirror","a mirror",[856,222,214,248]],["jewelry box","a jewelry box",[820,412,78,76]],["perfume","perfume",[930,436,38,48]],["hairbrush","a hairbrush",[975,464,60,22]],
["laundry basket","a laundry basket",[1300,642,140,190]],["rug","a rug",[0,770,1405,300]],["window","a window",[55,145,70,405]],["curtains","curtains",[0,60,56,750]],
["ceiling fan","a ceiling fan",[450,0,495,158]],["painting","a painting",[390,175,288,178]],["picture frame","a picture frame",[1054,412,62,70]],["book","a book",[168,533,64,18]],
["phone charger","a phone charger",[235,515,72,55]],["robe","a robe",[1348,215,95,370]]];
const BR_SING={pillows:"a pillow",sheets:"a sheet",drawers:"a drawer",hangers:"a hanger",shoes:"a shoe",slippers:"a slipper",curtains:"a curtain"};
const BR_TB={bed:[195,370,720,540],rug:[300,900,300,170],closet:[1130,190,240,520],headboard:[338,368,428,200],sheets:[290,520,250,180],drawers:[818,500,316,178],book:[150,490,100,100],"phone charger":[225,490,100,100],hairbrush:[955,425,100,100],perfume:[905,415,90,90],curtains:[0,60,190,500],"ceiling fan":[450,0,495,170],slippers:[613,820,160,110],shoes:[1195,600,105,105]};
const BR_L2=[
{t:"learn",o:["bed","pillows"],s:"Sleep in the bed. Put your head on the pillows."},
{t:"mc",q:"Where do you sleep?",a:"bed",x:["dresser","closet"],lab:{bed:"In the bed",dresser:"In the dresser",closet:"In the closet"}},
{t:"learn",o:["alarm clock"],s:"The alarm clock wakes you up in the morning."},
{t:"mc",q:"What wakes you up in the morning?",a:"alarm clock",x:["perfume","rug"]},
{t:"learn",o:["lamp","nightstand"],s:"Turn on the lamp on the nightstand to read at night."},
{t:"mc",q:"What do you turn on to read at night?",a:"lamp",x:["mirror","hairbrush"]},
{t:"tap",q:"Tap the closet.",a:"closet"},
{t:"learn",o:["shirt","hangers","closet"],s:"Hang the shirt on a hanger in the closet."},
{t:"mc",q:"What do you use to hang a shirt?",a:"hangers",x:["pillows","slippers"]},
{t:"learn",o:["sheets","blanket"],s:"Change the sheets every week. Use the blanket when it is cold."},
{t:"mc",q:"What do you use when it is cold at night?",a:"blanket",x:["book","perfume"]},
{t:"order",s:"Hang the shirt in the closet"},
{t:"learn",o:["dresser","drawers"],s:"Put your socks in the drawers of the dresser."},
{t:"mc",q:"Where do you put your socks?",a:"drawers",x:["laundry basket","jewelry box"],lab:{drawers:"In the drawers","laundry basket":"In the laundry basket","jewelry box":"In the jewelry box"}},
{t:"learn",o:["laundry basket"],s:"Put the dirty clothes in the laundry basket."},
{t:"mc",q:"Where do you put the dirty clothes?",a:"laundry basket",x:["closet","nightstand"],lab:{"laundry basket":"In the laundry basket",closet:"In the closet",nightstand:"On the nightstand"}},
{t:"learn",o:["slippers"],s:"Put on your slippers when you get out of bed."},
{t:"mc",q:"What do you put on your feet at home?",a:"slippers",x:["hangers","sheets"]},
{t:"type",a:"bed"},
{t:"learn",o:["mirror","hairbrush"],s:"Look in the mirror and brush your hair with the hairbrush."},
{t:"mc",q:"What do you use to brush your hair?",a:"hairbrush",x:["phone charger","alarm clock"]},
{t:"learn",o:["jewelry box"],s:"Keep your rings and necklaces in the jewelry box."},
{t:"mc",q:"Where do you keep your rings?",a:"jewelry box",x:["laundry basket","pillows"],lab:{"jewelry box":"In the jewelry box","laundry basket":"In the laundry basket",pillows:"Under the pillows"}},
{t:"tap",q:"Tap the phone charger.",a:"phone charger"},
{t:"learn",o:["phone charger"],s:"Charge your phone at night with the phone charger."},
{t:"mc",q:"What do you use to charge your phone?",a:"phone charger",x:["lamp","book"]},
{t:"learn",o:["ceiling fan"],s:"Turn on the ceiling fan when it is hot."},
{t:"mc",q:"What do you turn on when it is hot?",a:"ceiling fan",x:["alarm clock","painting"]},
{t:"learn",o:["robe"],s:"Put on your robe after a shower."},
{t:"mc",q:"What do you put on after a shower?",a:"robe",x:["dress","curtains"]},
{t:"order",s:"Put the dirty clothes in the laundry basket"},
{t:"type",a:"pillows"}];
const PARTNER_LIST={title:"YOUR PARTNER'S LIST",lines:["Saturday:","1. Change the sheets.","2. Wash the clothes in the laundry basket.","3. Clean the mirror.","Thank you, my love!"]};
const BR_L3=[
{title:"Good morning!",intro:"Beep, beep! It's seven o'clock. Your partner is awake. Time to get up!",end:"Good job! The bed is made and the day can start.",steps:[
 {t:"choose",sam:"Can you turn off the alarm clock, please?",q:"What do you answer?",o:[
  C("Sure. I'm turning it off now."),
  C("Sure. I turned it off tomorrow.","No. Your partner means now: I'm turning it off now."),
  C("Sure. I will turn off the lamp.","No. The noise comes from the alarm clock.")]},
 {t:"tap",q:"Find the alarm clock.",a:["alarm clock"]},
 {t:"choose",sam:"What do you do every morning?",q:"What do you answer?",o:[
  C("I get up, put on my slippers and make the bed."),
  C("I getting up and make the bed.","Almost. For habits, use the simple present: I get up."),
  C("I got up tomorrow.","No. For every morning, say: I get up.")]},
 {t:"fill",q:"The floor is cold. Put on your ___.",a:"slippers",x:{hangers:"Ha ha! No. Hangers are for clothes. Put on your slippers.",pillows:"No. Pillows are for your head. Put on your slippers."}},
 {t:"choose",sam:"Have you made the bed?",q:"What do you answer?",o:[
  C("Yes, I have made the bed."),
  C("Yes, I have make the bed.","Almost. After have, use the participle: made."),
  C("Yes, I maked the bed.","No. Maked is not a word. The participle is made.")]},
 {t:"choose",img:true,sam:"Where are the pillows?",q:"Look at the bedroom. What do you answer?",o:[
  C("They are on the bed, in front of the headboard."),
  C("They were on the bed, in front of the headboard.","Almost. Where are they now? They are on the bed."),
  C("They is on the bed, in front of the headboard.","Almost. Pillows are many: They are.")]}]},
{title:"Tidy the closet",intro:"Your partner opened the closet and said: What a mess! Let's put everything in order.",end:"Beautiful! Every shirt on a hanger and every shoe in its place.",steps:[
 {t:"choose",img:true,q:"Your shirt is on the bed. Where should it go?",o:[
  C("It should go on a hanger in the closet."),
  C("It should goes on a hanger in the closet.","Almost. After should, no -s: It should go."),
  C("It should went on a hanger in the closet.","Almost. After should, use the base verb: should go.")]},
 {t:"tap",q:"Tap the shirt, then tap the closet.",a:["shirt","closet"]},
 {t:"choose",sam:"What were you doing when I called you?",q:"What do you answer?",o:[
  C("I was hanging my shirts in the closet."),
  C("I am hanging my shirts yesterday.","No. Your partner asks about the past: I was hanging."),
  C("I were hanging my shirts.","Almost. With I, use was: I was hanging.")]},
 {t:"choose",sam:"Where did you put the dirty clothes?",q:"What do you answer?",o:[
  C("I put them in the laundry basket."),
  C("I putted them in the laundry basket.","No. Putted is not a word. The past of put is put."),
  C("I am putting them in the laundry basket.","Almost. Your partner asks about the past (did): I put them.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I took the clothes out of the closet.","Then, I put the dirty clothes in the laundry basket.","Now, I am hanging the shirts.","Later, I will put the socks in the drawers."]},
 {t:"choose",img:true,sam:"Where are your shoes?",q:"Look at the bedroom. What do you answer?",o:[
  C("They are on the floor of the closet."),
  C("They was on the floor of the closet.","Almost. Use are for now: They are on the floor."),
  C("They are being on the floor of the closet.","Almost. Say: They are on the floor of the closet.")]}]},
{title:"A party tonight",intro:"Tonight we are going to a party! Your partner wants to look great.",end:"You both look great. Have fun at the party!",steps:[
 {t:"choose",sam:"What are you going to wear tonight?",q:"What do you answer?",o:[
  C("I'm going to wear my blue shirt."),
  C("I wore my blue shirt tonight.","No. Tonight is the future: I'm going to wear."),
  C("I am wearing my blue shirt yesterday.","No. The party is tonight: I'm going to wear.")]},
 {t:"choose",sam:"And I'm going to wear these clothes. Do you like them?",q:"What do you answer?",o:[
  C("I love them. You will look great."),
  C("I love them. You looked great tomorrow.","No. Tonight is the future: you will look great."),
  C("I loving them. You will look great.","Almost. Say: I love them.")]},
 {t:"tap",q:"Find the dress, then find the jewelry box.",a:["dress","jewelry box"]},
 {t:"choose",sam:"Have you ever bought me perfume?",q:"What do you answer?",o:[
  C("Yes, I have bought you perfume many times."),
  C("Yes, I have buy you perfume.","Almost. After have, use the participle: bought."),
  C("Yes, I buyed you perfume.","No. Buyed is not a word. Say: I have bought.")]},
 {t:"fill",q:"Your partner is getting dressed and looks in the ___.",a:"mirror",x:{window:"No. You look outside through the window. Look in the mirror.",painting:"No. A painting is art. Look in the mirror."}},
 {t:"choose",sam:"Who will turn off the lamp and the ceiling fan?",q:"What do you answer?",o:[
  C("I will turn them off before we go."),
  C("I turned them off before we go.","No. Before we go is future: I will turn them off."),
  C("I am turning them off yesterday.","No. Your partner asks about the future (will): I will turn them off.")]}]},
{title:"Your partner's list",intro:"Look! Your partner left a list on the nightstand.",end:"Thank you, my love! The bedroom is clean and in order.",steps:[
 {t:"choose",card:PARTNER_LIST,q:"Read the list. What is the first thing to do?",o:[
  C("Change the sheets."),
  C("Changed the sheets.","Almost. A list of things to do uses the base verb: Change the sheets."),
  C("Changing the sheets.","Almost. A list of things to do uses the base verb: Change the sheets.")]},
 {t:"choose",card:PARTNER_LIST,q:"What will you wash?",o:[
  C("I will wash the clothes in the laundry basket."),
  C("I washed the clothes in the laundry basket.","Almost. The question is about the future (will): I will wash."),
  C("I will washing the clothes in the laundry basket.","Almost. After will, use the base verb: I will wash.")]},
 {t:"tap",q:"Change the sheets. Tap the sheets, then tap the bed.",a:["sheets","bed"]},
 {t:"choose",sam:"Have you finished my list?",q:"What do you answer?",o:[
  C("Yes. I have changed the sheets and I have cleaned the mirror."),
  C("Yes. I will changed the sheets.","Not correct. Say what you have done: I have changed the sheets."),
  C("No, but the bedroom doesn't care.","Your partner loves order! Say what you have done.")]},
 {t:"choose",sam:"Do you usually read in bed?",q:"What do you answer?",o:[
  C("Yes, I usually read a book before I sleep."),
  C("Yes, I usually reading a book.","Almost. For habits, say: I usually read."),
  C("Yes, I usually will read a book yesterday.","No. For habits, use the simple present: I usually read.")]},
 {t:"choose",img:true,sam:"Where is your book now?",q:"Look at the bedroom. What do you answer?",o:[
  C("It's on the nightstand, next to the alarm clock."),
  C("It was on the nightstand, next to the alarm clock.","Almost. Your partner asks about now: It's on the nightstand."),
  C("It were on the nightstand, next to the alarm clock.","Almost. Say: It's on the nightstand.")]}]}];
const BR_LQ=[
{s:"The alarm clock is on the nightstand.",q:"Where is the alarm clock?",o:["On the nightstand.","On the dresser.","Under the bed."],k:"alarm clock"},
{s:"My partner has made the bed.",q:"What has your partner done?",o:["Made the bed.","Cleaned the window.","Bought perfume."],k:"bed"},
{s:"Tomorrow I will change the sheets.",q:"What will the person do tomorrow?",o:["Change the sheets.","Clean the mirror.","Wash the car."],k:"sheets"},
{s:"Please put the dirty clothes in the laundry basket.",q:"Where should the dirty clothes go?",o:["In the laundry basket.","In the closet.","In the drawers."],k:"laundry basket"},
{s:"I left my slippers under the bed last night.",q:"Where did the person leave the slippers?",o:["Under the bed.","In the closet.","On the rug."],k:"slippers"},
{s:"The painting is above the bed.",q:"Where is the painting?",o:["Above the bed.","Next to the closet.","On the dresser."],k:"painting"},
{s:"There is a shirt and a dress in the closet.",q:"What is in the closet?",o:["A shirt and a dress.","Two shirts.","A robe and a blanket."],k:"shirt"},
{s:"I'm going to turn on the ceiling fan. It's hot.",q:"What is the person going to do?",o:["Turn on the ceiling fan.","Open the window.","Turn off the lamp."],k:"ceiling fan"},
{s:"My partner keeps the rings in the jewelry box.",q:"Where does your partner keep the rings?",o:["In the jewelry box.","In the drawers.","On the nightstand."],k:"jewelry box"},
{s:"The mirror is above the dresser.",q:"Where is the mirror?",o:["Above the dresser.","Next to the window.","In the closet."],k:"mirror"},
{s:"I have already hung the robe.",q:"Did the person hang the robe?",o:["Yes, already.","Not yet.","Tomorrow."],k:"robe"},
{s:"I was reading in bed when the phone rang.",q:"What was the person doing?",o:["Reading in bed.","Making the bed.","Cleaning the closet."],k:"book"}];
const BR_SQ=[
{s:"Turn off the alarm clock, please.",k:"alarm clock"},{s:"I have made the bed.",k:"bed"},{s:"Hang the shirt in the closet.",k:"closet"},
{s:"Put the dirty clothes in the laundry basket.",k:"laundry basket"},{s:"I will change the sheets tomorrow.",k:"sheets"},{s:"Where are my slippers?",k:"slippers"},
{s:"Turn on the lamp, please.",k:"lamp"},{s:"I'm going to wear my blue shirt.",k:"shirt"},{s:"The mirror is above the dresser.",k:"mirror"},
{s:"I was reading in bed.",k:"book"},{s:"Put your socks in the drawers.",k:"drawers"},{s:"My partner loves a tidy bedroom.",k:"pillows"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"Sleep in the bed. Put your head on the pillows.":"Duerme en la cama. Pon la cabeza en las almohadas.",
"Where do you sleep?":"¿Dónde duermes?",
"In the bed":"En la cama",
"In the dresser":"En la cómoda",
"In the closet":"En el clóset",
"The alarm clock wakes you up in the morning.":"El despertador te despierta en la mañana.",
"What wakes you up in the morning?":"¿Qué te despierta en la mañana?",
"Turn on the lamp on the nightstand to read at night.":"Prende la lámpara de la mesa de noche para leer en la noche.",
"What do you turn on to read at night?":"¿Qué prendes para leer en la noche?",
"Tap the closet.":"Toca el clóset.",
"Hang the shirt on a hanger in the closet.":"Cuelga la camisa en un gancho en el clóset.",
"What do you use to hang a shirt?":"¿Qué usas para colgar una camisa?",
"Change the sheets every week. Use the blanket when it is cold.":"Cambia las sábanas cada semana. Usa la manta cuando hace frío.",
"What do you use when it is cold at night?":"¿Qué usas cuando hace frío en la noche?",
"Hang the shirt in the closet":"Cuelga la camisa en el clóset",
"Put your socks in the drawers of the dresser.":"Pon tus medias en los cajones de la cómoda.",
"Where do you put your socks?":"¿Dónde pones tus medias?",
"In the drawers":"En los cajones",
"In the laundry basket":"En la canasta de ropa",
"In the jewelry box":"En el joyero",
"Put the dirty clothes in the laundry basket.":"Pon la ropa sucia en la canasta de ropa.",
"Where do you put the dirty clothes?":"¿Dónde pones la ropa sucia?",
"On the nightstand":"En la mesa de noche",
"Put on your slippers when you get out of bed.":"Ponte las pantuflas cuando te levantas de la cama.",
"What do you put on your feet at home?":"¿Qué te pones en los pies en casa?",
"Look in the mirror and brush your hair with the hairbrush.":"Mírate en el espejo y péinate con el cepillo.",
"What do you use to brush your hair?":"¿Qué usas para cepillarte el pelo?",
"Keep your rings and necklaces in the jewelry box.":"Guarda tus anillos y collares en el joyero.",
"Where do you keep your rings?":"¿Dónde guardas tus anillos?",
"Under the pillows":"Debajo de las almohadas",
"Tap the phone charger.":"Toca el cargador del teléfono.",
"Charge your phone at night with the phone charger.":"Carga tu teléfono en la noche con el cargador.",
"What do you use to charge your phone?":"¿Qué usas para cargar tu teléfono?",
"Turn on the ceiling fan when it is hot.":"Prende el ventilador de techo cuando hace calor.",
"What do you turn on when it is hot?":"¿Qué prendes cuando hace calor?",
"Put on your robe after a shower.":"Ponte la bata después de ducharte.",
"What do you put on after a shower?":"¿Qué te pones después de ducharte?",
"Put the dirty clothes in the laundry basket":"Pon la ropa sucia en la canasta de ropa",
"On the rug":"En la alfombra"});

SCENES.bedroom={name:"Master bedroom",img:"bedroom.jpg",W:1448,H:1086,K:BR_K,L2:BR_L2,L3:BR_L3,LQ:BR_LQ,SQ:BR_SQ,TB:BR_TB,SING:BR_SING,l3t:"A tidy bedroom with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["bedroom"]={
"0.0":[["present_continuous", "Te piden algo y ya lo estás haciendo en este momento: I'm (I am) turning it off now. Presente continuo: be + verbo con -ing."], ["error", "Turned es pasado y tomorrow es futuro. No combinan. Además, te lo piden para ahora."], ["future_will", "Will + turn off está bien formado, pero el ruido viene del despertador, no de la lámpara."]],
"0.2":[["present_simple", "Every morning indica una rutina, y las rutinas van en presente simple: I get up, put on... and make... Con I los verbos no llevan -s."], ["error", "Falta am: sería I am getting up. Pero para una rutina se usa el presente simple: I get up."], ["error", "Got es pasado y tomorrow es futuro. Y para una rutina se usa el presente simple."]],
"0.4":[["present_perfect", "\"Have you made...?\" es presente perfecto: have + participio. Make es irregular: make, made, made."], ["error", "Después de have va el participio: made, no make."], ["error", "Maked no existe. Make es irregular: el pasado y el participio son made."]],
"0.5":[["be_present", "Pillows es plural, por eso They are (no it is). To be + lugar: on the bed, in front of the headboard."], ["be_past", "Were es pasado. La pregunta usa are (ahora): They are."], ["error", "They siempre va con are, nunca con is."]],
"1.0":[["should", "\"Where should it go?\" Respuesta: It should go + lugar. Should + verbo en forma base."], ["error", "Después de should el verbo no lleva -s: should go."], ["error", "Después de should va la forma base: go. Went es pasado."]],
"1.2":[["past_continuous", "\"What were you doing when I called?\" es pasado continuo: lo que estabas haciendo cuando pasó otra cosa. Respuesta: I was + verbo con -ing. Con I se usa was."], ["error", "Am hanging es presente y yesterday es pasado. Para el pasado: I was hanging."], ["error", "Con I se usa was, no were. Were va con you, we y they."]],
"1.3":[["past_simple", "\"Where did you put...?\" está en pasado. Put es irregular y no cambia: I put them... Them reemplaza a the dirty clothes."], ["error", "Putted no existe. Put es igual en presente, pasado y participio: put."], ["present_continuous", "Am putting es presente continuo. La pregunta usa did (pasado): I put them."]],
"1.5":[["be_present", "Shoes es plural, por eso They are + lugar."], ["error", "They nunca va con was (sería were). Y la pregunta es sobre ahora: They are."], ["error", "Para decir dónde está algo no se usa being: They are on the floor."]],
"2.0":[["going_to", "La pregunta usa going to (What are you going to wear tonight?), para planes. Respuesta: I'm going to + wear."], ["error", "Wore es pasado (wear, wore) y tonight aquí es futuro. No combinan."], ["error", "Am wearing con yesterday no combina. La fiesta es esta noche: I'm going to wear."]],
"2.1":[["present_simple", "I love them va en presente simple: lo que sientes ahora por la ropa (clothes es plural, por eso them). You will look great es una predicción con will + verbo en forma base."], ["error", "Looked es pasado y tomorrow es futuro. No combinan."], ["error", "Loving sin am no forma un tiempo. Lo que sientes se dice en presente simple: I love them."]],
"2.3":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias: presente perfecto. Buy es irregular: buy, bought, bought. Many times dice cuántas veces."], ["error", "Después de have va el participio: bought, no buy."], ["error", "Buyed no existe. Buy es irregular: bought."]],
"2.5":[["future_will", "\"Who will turn off...?\" usa will. Respuesta: I will turn them off. Them reemplaza a la lámpara y el ventilador (dos cosas)."], ["error", "Turned es pasado, pero before we go habla de algo que todavía no pasa (futuro)."], ["error", "Am turning es presente y yesterday es pasado. La pregunta usa will: I will turn them off."]],
"3.0":[["imperative", "Las listas de tareas se escriben en imperativo: Change the sheets. Verbo en forma base, sin sujeto."], ["error", "Changed es pasado. Una lista de tareas va en imperativo, con forma base: Change."], ["error", "Con -ing no se escriben tareas. Imperativo: Change the sheets."]],
"3.1":[["future_will", "\"What will you wash?\" usa will. Respuesta: I will wash + cosa. Will + verbo en forma base."], ["past_simple", "Washed es pasado. La pregunta usa will: I will wash."], ["error", "Después de will va la forma base, no -ing: will wash."]],
"3.3":[["present_perfect", "\"Have you finished...?\" es presente perfecto. Para decir lo que ya está hecho: I have changed..., I have cleaned... (participios regulares con -ed)."], ["error", "Will va con la forma base (will change), nunca con -ed. Para lo que ya hiciste se usa have + participio."], ["present_simple", "Doesn't care es presente simple correcto, pero no responde lo que tu pareja preguntó."]],
"3.4":[["present_simple", "Usually indica un hábito: presente simple. I usually read... before I sleep. Después de before también va presente simple."], ["error", "Usually va con presente simple: I usually read. Reading sin am no forma ningún tiempo."], ["error", "Usually (hábito), will (futuro) y yesterday (pasado) no pueden ir juntos."]],
"3.5":[["be_present", "Where is...now? pide dónde está ahora: It's (it is) + lugar. It reemplaza a the book."], ["be_past", "Was es pasado. La pregunta dice now: It's."], ["error", "It nunca va con were. Y la pregunta es sobre ahora: It's (it is)."]]};
