/* English at Home · content (help language: Spanish) · house · entry
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 12: entryway ---------- */
const EN_K=[
["front door","a front door",[555,222,270,545]],["doorknob","a doorknob",[788,472,32,66]],["doormat","a doormat",[524,772,335,68]],["rug","a rug",[315,860,905,226]],
["mirror","a mirror",[48,58,198,420]],["lamp","a lamp",[0,290,170,335]],["flowers","flowers",[150,320,195,160]],["vase","a vase",[200,480,72,102]],
["picture frame","a picture frame",[112,498,92,115]],["package","a package",[298,505,105,68]],["sunglasses","sunglasses",[270,543,68,24]],["mail","mail",[188,590,128,32]],
["table","a table",[5,565,422,170]],["basket","a basket",[192,765,148,125]],["plant","a plant",[0,682,210,385]],["alarm","an alarm",[358,303,55,57]],
["hat","a hat",[972,198,85,100]],["cap","a cap",[1083,240,52,95]],["jackets","jackets",[975,310,165,262]],["backpack","a backpack",[1155,322,98,215]],
["purse","a purse",[1240,318,80,225]],["leash","a leash",[1320,310,32,250]],["umbrellas","umbrellas",[882,515,82,125]],["umbrella stand","an umbrella stand",[878,632,72,168]],
["bench","a bench",[992,630,378,288]],["shoes","shoes",[1015,755,165,62]],["boots","boots",[1213,750,72,108]],["scarf","a scarf",[1158,637,170,105]],
["stairs","stairs",[1180,0,268,250]],["light","a light",[625,0,180,128]]];
const EN_SING={flowers:"a flower",jackets:"a jacket",umbrellas:"an umbrella",shoes:"a shoe",boots:"a boot",stairs:"a stair",sunglasses:"a pair of sunglasses"};
const EN_TB={rug:[500,900,300,186],table:[5,565,422,450],plant:[0,682,210,385],stairs:[1180,0,268,400],bench:[992,630,378,288],doorknob:[755,455,100,100],sunglasses:[255,505,100,100],mail:[200,555,110,100],leash:[1290,380,95,180]};
const EN_L2=[
{t:"learn",o:["front door","doorknob"],s:"Turn the doorknob to open the front door."},
{t:"mc",q:"What do you turn to open the door?",a:"doorknob",x:["alarm","lamp"]},
{t:"learn",o:["doormat"],s:"Clean your shoes on the doormat."},
{t:"mc",q:"Where do you clean your shoes before you come in?",a:"doormat",x:["bench","table"],lab:{doormat:"On the doormat",bench:"On the bench",table:"On the table"}},
{t:"learn",o:["jackets"],s:"Hang your jacket on the coat rack."},
{t:"mc",q:"What do you hang on the coat rack?",a:"jackets",x:["boots","mail"]},
{t:"tap",q:"Tap the umbrellas.",a:"umbrellas"},
{t:"learn",o:["umbrellas","umbrella stand"],s:"Take an umbrella when it rains. Keep it in the umbrella stand."},
{t:"mc",q:"What do you take when it rains?",a:"umbrellas",x:["sunglasses","cap"]},
{t:"learn",o:["alarm"],s:"Turn on the alarm when you leave the house."},
{t:"mc",q:"What do you turn on when you leave the house?",a:"alarm",x:["mirror","basket"]},
{t:"order",s:"Turn the doorknob to open the front door"},
{t:"learn",o:["mail","table"],s:"Put the mail on the table."},
{t:"mc",q:"Where do you put the mail?",a:"table",x:["doormat","umbrella stand"],lab:{table:"On the table",doormat:"On the doormat","umbrella stand":"In the umbrella stand"}},
{t:"learn",o:["package"],s:"The mail carrier brought a package."},
{t:"mc",q:"What did the mail carrier bring in a box?",a:"package",x:["vase","lamp"]},
{t:"learn",o:["shoes","bench"],s:"Sit on the bench and take off your shoes."},
{t:"mc",q:"Where do you sit to take off your shoes?",a:"bench",x:["table","stairs"],lab:{bench:"On the bench",table:"On the table",stairs:"On the stairs"}},
{t:"type",a:"hat"},
{t:"learn",o:["mirror"],s:"Look in the mirror before you go out."},
{t:"mc",q:"Where do you look before you go out?",a:"mirror",x:["picture frame","alarm"]},
{t:"learn",o:["backpack","purse"],s:"Take your backpack or your purse when you go out."},
{t:"mc",q:"What do you take when you go out?",a:"purse",x:["leash","doormat"]},
{t:"tap",q:"Tap the leash.",a:"leash"},
{t:"learn",o:["leash"],s:"Use the leash to walk the dog."},
{t:"mc",q:"What do you use to walk a dog?",a:"leash",x:["scarf","umbrellas"]},
{t:"learn",o:["scarf","boots"],s:"Put on a scarf and boots when it is cold."},
{t:"mc",q:"What do you wear on your neck when it is cold?",a:"scarf",x:["cap","sunglasses"]},
{t:"learn",o:["stairs"],s:"Go up the stairs to the bedrooms."},
{t:"mc",q:"What do you go up to the bedrooms?",a:"stairs",x:["rug","bench"]},
{t:"order",s:"Sit on the bench and take off your shoes"},
{t:"type",a:"mail"}];
const DELIVERY={title:"DELIVERY NOTICE",lines:["Sorry we missed you!","Your package is at the neighbor's house.","Neighbor: Pat, house number 12","Pick it up after 5 p.m.","Thank you!"]};
const EN_L3=[
{title:"Leaving home",intro:"It's eight in the morning. You and your partner are going out.",end:"The house is safe. Have a nice day!",steps:[
 {t:"choose",sam:"It's raining! What should we take?",q:"What do you answer?",o:[
  C("Let's take the umbrellas."),
  C("Let's took the umbrellas.","Almost. After let's, use the base verb: Let's take."),
  C("Let's taking the umbrellas.","Almost. After let's, use the base verb: Let's take.")]},
 {t:"tap",q:"Find the umbrellas.",a:["umbrellas"]},
 {t:"choose",sam:"What are you doing?",q:"You are putting on your jacket. What do you answer?",o:[
  C("I'm putting on my jacket."),
  C("I put on my jacket tomorrow.","No. Your partner asks about now: I'm putting on."),
  C("I am put on my jacket.","Almost. Use the -ing form: I'm putting on.")]},
 {t:"choose",sam:"What do you usually do before you leave?",q:"What do you answer?",o:[
  C("I always turn on the alarm and lock the door."),
  C("I always turning on the alarm.","Almost. For habits, say: I always turn on."),
  C("I always turned on the alarm tomorrow.","No. For habits, use the simple present: I always turn on.")]},
 {t:"fill",q:"Before you go, turn on the ___.",a:"alarm",x:{lamp:"No. You turn off the lamp when you leave. Turn on the alarm.",mirror:"No. A mirror doesn't turn on. Turn on the alarm."}},
 {t:"choose",sam:"Have you taken your backpack?",q:"What do you answer?",o:[
  C("Yes, I have taken it. Let's go!"),
  C("Yes, I have take it.","Almost. After have, use the participle: taken."),
  C("Yes, I taked it.","No. Taked is not a word. Say: I have taken it.")]}]},
{title:"A package for your partner",intro:"Ding-dong! Somebody rang the doorbell, but nobody was home. There is a notice on the door.",end:"The package is here. Your partner is so happy!",steps:[
 {t:"choose",card:DELIVERY,q:"Read the notice. Where is the package?",o:[
  C("It is at Pat's house, the neighbor's house."),
  C("It was at Pat's house, the neighbor's house.","Almost. It is there now: It is at Pat's house."),
  C("It are at Pat's house, the neighbor's house.","Almost. With it, use is.")]},
 {t:"choose",card:DELIVERY,q:"When can you pick it up?",o:[
  C("I can pick it up after 5 p.m."),
  C("I can picked it up after 5 p.m.","Almost. After can, use the base verb: I can pick it up."),
  C("I can picking it up after 5 p.m.","Almost. After can, use the base verb: I can pick it up.")]},
 {t:"choose",sam:"What were you doing when the delivery man came?",q:"What do you answer?",o:[
  C("I was working at the office."),
  C("I am working at the office yesterday.","No. Your partner asks about the past: I was working."),
  C("I were working.","Almost. With I, use was: I was working.")]},
 {t:"choose",sam:"Did you bring my package from Pat's house?",q:"What do you answer?",o:[
  C("Yes, I brought it. It's on the table."),
  C("Yes, I bringed it.","No. Bringed is not a word. The past of bring is brought."),
  C("Yes, I bring it yesterday.","Almost. Yesterday is past: I brought it.")]},
 {t:"tap",q:"Find the package.",a:["package"]},
 {t:"choose",img:true,sam:"Where is the mail?",q:"Look at the entryway. What do you answer?",o:[
  C("It's on the table, next to the picture frame."),
  C("It was on the table, next to the picture frame.","Almost. Where is it now? It's on the table."),
  C("It being on the table, next to the picture frame.","Almost. Say: It's on the table.")]}]},
{title:"Visitors are coming",intro:"Your partner's parents are coming to visit this afternoon. Let's get the entryway ready!",end:"Welcome! Your partner's parents feel at home.",steps:[
 {t:"choose",sam:"What are you going to do before they arrive?",q:"What do you answer?",o:[
  C("I'm going to clean the doormat and the mirror."),
  C("I cleaned the doormat this afternoon later.","No. That is future: I'm going to clean."),
  C("I am clean the doormat.","Almost. Say: I'm going to clean the doormat.")]},
 {t:"choose",sam:"Please put the shoes under the bench, not on the floor!",q:"What do you say?",o:[
  C("Sure, my love. I'll put them under the bench."),
  C("The shoes like the floor.","Ha ha! Your partner loves order. Put them under the bench."),
  C("I put them in the umbrella stand.","No! Shoes go under the bench.")]},
 {t:"tap",q:"Tap the shoes, then tap the bench.",a:["shoes","bench"]},
 {t:"choose",q:"Ding-dong! Your partner's parents are here. What do you say?",o:[
  C("Welcome! Please come in. Can I take your jackets?"),
  C("Welcome! Please came in. Can I take your jackets?","Almost. For an invitation, use the base verb: Please come in."),
  C("Welcome! Please coming in. Can I take your jackets?","Almost. Use the base verb: Please come in.")]},
 {t:"fill",q:"Their jackets are wet. Hang them next to the ___.",a:"jackets",x:{mail:"No. The mail is on the table. Hang them next to the other jackets.",flowers:"No. Hang them next to the other jackets."}},
 {t:"choose",q:"Your partner's father asks: Will it rain tonight?",o:[
  C("Yes, it will. Take an umbrella when you leave."),
  C("Yes, it rained tonight.","No. Tonight is future: it will rain."),
  C("Yes, it will rains.","Almost. After will, use the base verb: it will rain.")]}]},
{title:"Welcome home",intro:"You are back home after a trip to Lima. Your partner opens the front door.",end:"It's good to be home!",steps:[
 {t:"choose",sam:"Welcome home! How was your trip?",q:"What do you answer?",o:[
  C("It was great. I visited my family."),
  C("It is great. I visit my family yesterday.","Almost. The trip was in the past: it was great, I visited."),
  C("It will be great. I visited my family.","No. The trip is finished: it was great.")]},
 {t:"choose",sam:"Have you brought your boots? It's very cold here.",q:"What do you answer?",o:[
  C("Yes, I have brought them. They are under the bench."),
  C("Yes, I have bring them.","Almost. After have, use the participle: brought."),
  C("Yes, I brang them.","No. Brang is not a word. Say: I have brought them.")]},
 {t:"tap",q:"Find the boots.",a:["boots"]},
 {t:"choose",sam:"Have you ever left your keys in Lima?",q:"What do you answer?",o:[
  C("No, I have never left my keys anywhere."),
  C("No, I have never leave my keys.","Almost. After have, use the participle: left."),
  C("No, I never leaved my keys.","No. Leaved is not a word. Say: I have never left my keys.")]},
 {t:"choose",img:true,sam:"Where did you put your backpack?",q:"Look at the entryway. What do you answer?",o:[
  C("I hung it on the hook, next to the purse."),
  C("I hang it on the hook, next to the purse.","Almost. Your partner asks about the past (did): I hung it."),
  C("I am hanging it on the hook, next to the purse.","Almost. It's done. Use the past: I hung it.")]},
 {t:"choose",sam:"Tomorrow we will dance marinera to celebrate. Are you ready?",q:"What do you answer?",o:[
  C("Of course! I will put on my best shoes."),
  C("Of course! I put on my best shoes tomorrow.","No. Tomorrow is future: I will put on."),
  C("Of course! I will wearing my best shoes.","Almost. After will, use the base verb: I will wear.")]}]}];
const EN_LQ=[
{s:"The umbrellas are next to the front door.",q:"Where are the umbrellas?",o:["Next to the front door.","Under the bench.","On the table."],k:"umbrellas"},
{s:"My partner has turned on the alarm.",q:"What has your partner done?",o:["Turned on the alarm.","Opened the door.","Cleaned the mirror."],k:"alarm"},
{s:"My partner's parents will visit this afternoon.",q:"Who will visit this afternoon?",o:["Your partner's parents.","Pat.","The mail carrier."],k:"front door"},
{s:"Please put your shoes under the bench.",q:"Where should the shoes go?",o:["Under the bench.","On the table.","On the doormat."],k:"shoes"},
{s:"I left the package on the table.",q:"Where did the person leave the package?",o:["On the table.","On the stairs.","Under the rug."],k:"package"},
{s:"The mirror is above the table.",q:"Where is the mirror?",o:["Above the table.","Next to the stairs.","On the door."],k:"mirror"},
{s:"There are two umbrellas in the umbrella stand.",q:"How many umbrellas are there?",o:["Two.","Three.","One."],k:"umbrella stand"},
{s:"I'm going to hang my jacket.",q:"What is the person going to do?",o:["Hang the jacket.","Open the package.","Walk the dog."],k:"jackets"},
{s:"Clean your shoes on the doormat.",q:"Where should you clean your shoes?",o:["On the doormat.","On the rug.","On the bench."],k:"doormat"},
{s:"The backpack is next to the purse.",q:"Where is the backpack?",o:["Next to the purse.","On the stairs.","In the basket."],k:"backpack"},
{s:"I have already checked the mail.",q:"Did the person check the mail?",o:["Yes, already.","Not yet.","Tomorrow."],k:"mail"},
{s:"I was going out when the doorbell rang.",q:"What was the person doing?",o:["Going out.","Sleeping.","Cooking."],k:"front door"}];
const EN_SQ=[
{s:"Please come in.",k:"front door"},{s:"Take an umbrella. It's raining.",k:"umbrellas"},{s:"I have turned on the alarm.",k:"alarm"},
{s:"Hang your jacket, please.",k:"jackets"},{s:"I'm going to clean the doormat.",k:"doormat"},{s:"Where is the package?",k:"package"},
{s:"Put the mail on the table.",k:"mail"},{s:"I was going out when my partner called.",k:"backpack"},{s:"I will pick up the package after five.",k:"package"},
{s:"Sit on the bench and take off your shoes.",k:"bench"},{s:"Welcome home!",k:"front door"},{s:"My partner loves a tidy entryway.",k:"shoes"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"On the rug":"En la alfombra",
"Turn the doorknob to open the front door.":"Gira la perilla para abrir la puerta principal.",
"What do you turn to open the door?":"¿Qué giras para abrir la puerta?",
"Clean your shoes on the doormat.":"Limpia tus zapatos en el tapete de entrada.",
"Where do you clean your shoes before you come in?":"¿Dónde limpias tus zapatos antes de entrar?",
"On the doormat":"En el tapete de entrada",
"On the bench":"En la banca",
"On the table":"En la mesa",
"Hang your jacket on the coat rack.":"Cuelga tu chaqueta en el perchero.",
"What do you hang on the coat rack?":"¿Qué cuelgas en el perchero?",
"Tap the umbrellas.":"Toca los paraguas.",
"Take an umbrella when it rains. Keep it in the umbrella stand.":"Lleva un paraguas cuando llueve. Guárdalo en el paragüero.",
"What do you take when it rains?":"¿Qué llevas cuando llueve?",
"Turn on the alarm when you leave the house.":"Activa la alarma cuando sales de la casa.",
"What do you turn on when you leave the house?":"¿Qué activas cuando sales de la casa?",
"Turn the doorknob to open the front door":"Gira la perilla para abrir la puerta principal",
"Put the mail on the table.":"Pon el correo en la mesa.",
"Where do you put the mail?":"¿Dónde pones el correo?",
"In the umbrella stand":"En el paragüero",
"The mail carrier brought a package.":"El cartero trajo un paquete.",
"What did the mail carrier bring in a box?":"¿Qué trajo el cartero en una caja?",
"Sit on the bench and take off your shoes.":"Siéntate en la banca y quítate los zapatos.",
"Where do you sit to take off your shoes?":"¿Dónde te sientas para quitarte los zapatos?",
"On the stairs":"En la escalera",
"Look in the mirror before you go out.":"Mírate en el espejo antes de salir.",
"Where do you look before you go out?":"¿Dónde te miras antes de salir?",
"Take your backpack or your purse when you go out.":"Lleva tu mochila o tu cartera cuando salgas.",
"What do you take when you go out?":"¿Qué llevas cuando sales?",
"Tap the leash.":"Toca la correa.",
"Use the leash to walk the dog.":"Usa la correa para pasear al perro.",
"What do you use to walk a dog?":"¿Qué usas para pasear a un perro?",
"Put on a scarf and boots when it is cold.":"Ponte una bufanda y botas cuando hace frío.",
"What do you wear on your neck when it is cold?":"¿Qué te pones en el cuello cuando hace frío?",
"Go up the stairs to the bedrooms.":"Sube la escalera a los dormitorios.",
"What do you go up to the bedrooms?":"¿Qué subes para ir a los dormitorios?",
"Sit on the bench and take off your shoes":"Siéntate en la banca y quítate los zapatos"});

SCENES.entry={name:"Entrance hall",img:"entry.jpg",W:1448,H:1086,K:EN_K,L2:EN_L2,L3:EN_L3,LQ:EN_LQ,SQ:EN_SQ,TB:EN_TB,SING:EN_SING,l3t:"Comings and goings with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["entry"]={
"0.0":[["lets", "Para proponer algo juntos: Let's + verbo en forma base. Let's take the umbrellas."], ["error", "Después de let's va la forma base: take. Took es pasado."], ["error", "Después de let's va la forma base, no -ing: take."]],
"0.2":[["present_continuous", "\"What are you doing?\" pregunta por ahora: I'm + putting on (put duplica la t)."], ["error", "Tomorrow es futuro y la pregunta es sobre ahora."], ["error", "Am + put no existe. Después de am va -ing: I'm putting on."]],
"0.3":[["present_simple", "\"What do you usually do...?\" pregunta por un hábito: presente simple. I always turn on... and lock... Después de before también va presente (before you leave)."], ["error", "Always va con presente simple: I always turn on. Turning sin am no forma un tiempo."], ["error", "Turned es pasado y tomorrow es futuro. Para un hábito: I always turn on."]],
"0.5":[["present_perfect", "\"Have you taken...?\" es presente perfecto. Take es irregular: take, took, taken. Luego Let's go! propone salir juntos."], ["error", "Después de have va el participio: taken, no take."], ["error", "Taked no existe. El pasado de take es took y el participio es taken."]],
"1.0":[["be_present", "\"Where is the package?\" Respuesta con to be en presente: It is at + lugar. 's indica de quién es: la casa de Pat."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It is."], ["error", "Con it se usa is, no are."]],
"1.1":[["can", "\"When can you pick it up?\" Respuesta: I can pick it up + cuándo. Can + verbo en forma base."], ["error", "Después de can va la forma base: pick. Picked es pasado."], ["error", "Después de can va la forma base, no -ing: pick."]],
"1.2":[["past_continuous", "\"What were you doing when... came?\" pide pasado continuo: I was + working."], ["error", "Am working es presente y yesterday es pasado. Para el pasado: I was working."], ["error", "Con I se usa was, no were."]],
"1.3":[["past_simple", "\"Did you bring...?\" está en pasado: I brought it (bring, brought, brought). Luego It's on the table dice dónde está ahora."], ["error", "Bringed no existe. El pasado de bring es brought."], ["error", "Yesterday pide pasado: brought. Bring es la forma base."]],
"1.5":[["be_present", "It's (it is) + lugar. It reemplaza a the mail."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Being sin is no forma un verbo. Se dice It's."]],
"2.0":[["going_to", "La pregunta usa going to (What are you going to do before they arrive?). Respuesta: I'm going to + clean. Después de before va presente: before they arrive."], ["error", "Cleaned es pasado, pero \"later\" habla del futuro. No combinan."], ["error", "Am + clean no existe. Falta going to: I'm going to clean."]],
"2.1":[["future_will", "Aceptas y prometes en el momento: I'll (I will) + put. Them reemplaza a the shoes."], ["present_simple", "Like es presente simple correcto (the shoes = they, sin -s), pero no tiene sentido y no hace lo que te pidieron."], ["past_simple", "I put puede ser pasado y está bien formado, pero los zapatos van debajo de la banca."]],
"2.3":[["imperative", "Welcome! saluda. Please come in es imperativo amable. Can I take your jackets? ofrece ayuda con can + verbo en forma base."], ["error", "Came es pasado. Una invitación va en imperativo: Please come in."], ["error", "Con -ing no se invita. Imperativo: Please come in."]],
"2.5":[["short_answer", "\"Will it rain?\" se contesta con will: Yes, it will. Luego Take an umbrella es un consejo en imperativo, y when you leave va en presente."], ["error", "Rained es pasado, pero tonight aquí es futuro (la pregunta usa will)."], ["error", "Después de will va la forma base: will rain, nunca will rains."]],
"3.0":[["be_past", "\"How was your trip?\" usa to be en pasado. Respuesta: It was great. Luego I visited (visit, visited) también va en pasado."], ["error", "Is es presente y el viaje ya terminó. Y yesterday pide visited, no visit."], ["error", "Will be es futuro, pero el viaje ya terminó: it was great."]],
"3.1":[["present_perfect", "\"Have you brought...?\" es presente perfecto. Bring es irregular: bring, brought, brought. Luego They are under the bench dice dónde están ahora."], ["error", "Después de have va el participio: brought, no bring."], ["error", "Brang no existe. El pasado y el participio de bring son brought."]],
"3.3":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias. Leave es irregular: leave, left, left. Anywhere significa \"en ningún lugar\" con never."], ["error", "Después de have va el participio: left, no leave."], ["error", "Leaved no existe. El pasado de leave es left."]],
"3.4":[["past_simple", "\"Where did you put...?\" está en pasado. Hang (colgar) es irregular: hang, hung. I hung it on the hook."], ["present_simple", "Hang es presente. La pregunta usa did (pasado): I hung it (hang, hung, hung)."], ["present_continuous", "Am hanging es presente continuo. La pregunta usa did (pasado): I hung it."]],
"3.5":[["future_will", "Tu pareja habla del futuro con will. Respondes igual: I will put on... Will + verbo en forma base."], ["error", "Put puede ser pasado, pero con tomorrow se usa will: I will put on."], ["error", "Después de will va la forma base: will wear, no will wearing."]]};
