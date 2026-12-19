/* English at Home · content (help language: Spanish) · house · closet
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 8: walk-in closet ---------- */
const CL_K=[
["mirror","a mirror",[12,95,113,855]],["hat","a hat",[170,165,165,80]],["beanie","a beanie",[175,262,82,92]],["scarf","a scarf",[262,290,72,88]],
["sweaters","sweaters",[172,385,160,112]],["gloves","gloves",[228,516,90,45]],["drawers","drawers",[155,565,180,295]],["bedspreads","bedspreads",[362,130,230,95]],
["boxes","boxes",[612,140,258,85]],["suitcases","suitcases",[358,632,165,232]],["jackets","jackets",[355,272,152,265]],["tuxedo","a tuxedo",[507,280,128,245]],
["coat","a coat",[634,270,96,288]],["raincoat","a raincoat",[728,282,96,240]],["evening gowns","evening gowns",[810,295,182,395]],["summer dresses","summer dresses",[975,290,145,295]],
["hangers","hangers",[380,256,720,26]],["ties","ties",[1155,195,120,175]],["belts","belts",[1148,412,165,30]],["jeans","jeans",[1142,515,165,90]],
["shorts","shorts",[1345,435,95,105]],["dress shoes","dress shoes",[555,612,312,48]],["high heels","high heels",[570,670,310,62]],["boots","boots",[540,740,64,112]],
["winter boots","winter boots",[620,768,82,85]],["sneakers","sneakers",[714,785,92,66]],["sandals","sandals",[814,792,80,60]],["duffel bag","a duffel bag",[930,728,178,128]],
["bench","a bench",[468,878,500,185]],["swimsuit","a swimsuit",[1352,575,66,64]]];
const CL_SING={sweaters:"a sweater",gloves:"a pair of gloves",drawers:"a drawer",bedspreads:"a bedspread",boxes:"a box",suitcases:"a suitcase",jackets:"a jacket","evening gowns":"an evening gown","summer dresses":"a summer dress",hangers:"a hanger",ties:"a tie",belts:"a belt",jeans:"a pair of jeans",shorts:"a pair of shorts","dress shoes":"a pair of dress shoes","high heels":"a pair of high heels",boots:"a pair of boots","winter boots":"a pair of winter boots",sneakers:"a pair of sneakers",sandals:"a pair of sandals"};
const CL_TB={mirror:[12,250,113,300],bench:[468,878,500,185],drawers:[155,565,180,180],hangers:[640,240,140,100],"evening gowns":[810,295,182,300],belts:[1140,375,180,100],"dress shoes":[555,590,160,90],"high heels":[565,650,180,100],gloves:[220,490,110,100],swimsuit:[1335,560,100,100]};
const CL_L2=[
{t:"learn",o:["coat","scarf"],s:"Wear a coat and a scarf in winter."},
{t:"mc",q:"What do you wear in winter?",a:"coat",x:["swimsuit","sandals"]},
{t:"learn",o:["swimsuit","sandals"],s:"Wear a swimsuit and sandals at the beach."},
{t:"mc",q:"What do you wear at the beach?",a:"swimsuit",x:["tuxedo","beanie"]},
{t:"learn",o:["raincoat"],s:"Put on your raincoat when it rains."},
{t:"mc",q:"What do you put on when it rains?",a:"raincoat",x:["shorts","hat"]},
{t:"tap",q:"Tap the tuxedo.",a:"tuxedo"},
{t:"learn",o:["tuxedo","dress shoes"],s:"Wear a tuxedo and dress shoes to a formal party."},
{t:"mc",q:"What does a man wear to a formal party?",a:"tuxedo",x:["raincoat","shorts"]},
{t:"learn",o:["evening gowns","high heels"],s:"Rocío wears an evening gown and high heels to a wedding."},
{t:"mc",q:"What does Rocío wear to a wedding?",a:"evening gowns",x:["sweaters","jeans"],lab:{"evening gowns":"An evening gown",sweaters:"A sweater",jeans:"Jeans"}},
{t:"order",s:"Wear a coat and a scarf in winter"},
{t:"learn",o:["suitcases","duffel bag"],s:"Pack your clothes in a suitcase or a duffel bag."},
{t:"mc",q:"Where do you pack your clothes for a trip?",a:"suitcases",x:["drawers","boxes"],lab:{suitcases:"In a suitcase",drawers:"In the drawers",boxes:"In the boxes"}},
{t:"learn",o:["hangers","jackets"],s:"Hang the jackets on hangers."},
{t:"mc",q:"What do you hang the jackets on?",a:"hangers",x:["belts","ties"]},
{t:"learn",o:["ties","belts"],s:"Choose a tie and a belt for work."},
{t:"mc",q:"What do men wear around the neck with a shirt?",a:"ties",x:["belts","gloves"],lab:{ties:"A tie",belts:"A belt",gloves:"Gloves"}},
{t:"type",a:"coat"},
{t:"learn",o:["sweaters","beanie"],s:"Wear a warm sweater and a beanie when it is cold."},
{t:"mc",q:"What do you wear on your head when it is cold?",a:"beanie",x:["sandals","belts"]},
{t:"learn",o:["bedspreads"],s:"Keep the extra bedspreads on the top shelf."},
{t:"mc",q:"What do you put on the bed when it is cold?",a:"bedspreads",x:["high heels","ties"]},
{t:"tap",q:"Tap the winter boots.",a:"winter boots"},
{t:"learn",o:["winter boots","gloves"],s:"Put on winter boots and gloves when it snows."},
{t:"mc",q:"What do you wear on your hands when it snows?",a:"gloves",x:["sandals","shorts"]},
{t:"learn",o:["sneakers","jeans"],s:"Wear jeans and sneakers on the weekend."},
{t:"mc",q:"What do you wear on your feet to walk?",a:"sneakers",x:["hat","scarf"]},
{t:"learn",o:["mirror","bench"],s:"Sit on the bench and look in the mirror."},
{t:"mc",q:"Where do you look to see your clothes?",a:"mirror",x:["boxes","drawers"],lab:{mirror:"In the mirror",boxes:"In the boxes",drawers:"In the drawers"}},
{t:"order",s:"Pack your clothes in a suitcase"},
{t:"type",a:"hat"}];
const INVITE={title:"WEDDING INVITATION",lines:["Ana and Carlos are getting married!","Saturday, January 10","6 p.m., Lima Garden Hotel","Formal clothes, please.","Dinner and dancing"]};
const CL_L3=[
{title:"A trip to the beach",intro:"Good news! Next week we are going to the beach. Rocío wants to pack today.",end:"The suitcase is ready. The beach is waiting for us!",steps:[
 {t:"choose",sam:"What are you going to pack for the beach?",q:"What do you answer?",o:[
  C("I'm going to pack my swimsuit, my shorts and my sandals."),
  C("I'm going to packed my swimsuit, my shorts and my sandals.","Almost. After going to, use the base verb: going to pack."),
  C("I packed my swimsuit next week.","No. Next week is future: I'm going to pack.")]},
 {t:"tap",q:"Find the suitcases.",a:["suitcases"]},
 {t:"choose",sam:"The sun is very strong at the beach. What should I take?",q:"What do you answer?",o:[
  C("You should take your hat."),
  C("You should took your hat.","Almost. After should, use the base verb: You should take."),
  C("You should taking your hat.","Almost. After should, use the base verb: You should take.")]},
 {t:"fill",q:"Rocío wants light clothes for the beach. She packs her ___.",a:"summer dresses",x:{"evening gowns":"No. Evening gowns are for formal parties. She packs her summer dresses.",sweaters:"No. Sweaters are for winter. She packs her summer dresses."}},
 {t:"choose",sam:"Have you packed your sneakers?",q:"What do you answer?",o:[
  C("Yes, I have packed them."),
  C("Yes, I have pack them.","Almost. After have, use the participle: packed."),
  C("Yes, I packing them.","No. Say: Yes, I have packed them.")]},
 {t:"choose",sam:"Will we take the suitcase or the duffel bag?",q:"What do you answer?",o:[
  C("We will take the duffel bag. It's a short trip."),
  C("We took the duffel bag next week.","No. Next week is future: we will take."),
  C("We will taking the duffel bag. It's a short trip.","Almost. After will, use the base verb: We will take.")]}]},
{title:"Winter is coming",intro:"It's getting cold. Rocío says: Time to put away the summer clothes and take out the winter clothes!",end:"Perfect! The winter clothes are ready, and the summer clothes are in the boxes.",steps:[
 {t:"choose",img:true,q:"Where should you put the summer clothes?",o:[
  C("I should put them in the boxes on the top shelf."),
  C("I should putting them in the boxes on the top shelf.","Almost. After should, use the base verb: I should put."),
  C("I should to put them in the boxes on the top shelf.","Almost. After should, don't use to: I should put.")]},
 {t:"tap",q:"Tap the boxes.",a:["boxes"]},
 {t:"choose",sam:"What were you doing when I came in?",q:"What do you answer?",o:[
  C("I was folding the summer dresses."),
  C("I am folding the dresses yesterday.","No. Rocío asks about the past: I was folding."),
  C("I were folding the dresses.","Almost. With I, use was: I was folding.")]},
 {t:"choose",sam:"Where did you put the sweaters?",q:"What do you answer?",o:[
  C("I put them on the shelf, under the beanie."),
  C("I putted them on the shelf.","No. Putted is not a word. The past of put is put."),
  C("I will put them yesterday.","No. Yesterday is past: I put them.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I folded the summer clothes.","Then, I put them in the boxes.","Now, I am taking out the coat and the scarf.","Later, I will put the bedspreads on the bed."]},
 {t:"choose",sam:"Have you found my winter boots?",q:"What do you answer?",o:[
  C("Yes, I have found them. They are next to the boots."),
  C("Yes, I have find them.","Almost. After have, use the participle: found."),
  C("Yes, I finded them.","No. Finded is not a word. The participle is found.")]}]},
{title:"A wedding",intro:"Look! We got an invitation to a wedding.",end:"We look elegant! Let's go to the wedding and dance.",steps:[
 {t:"choose",card:INVITE,q:"Read the invitation. When is the wedding?",o:[
  C("It is on Saturday, January 10, at 6 p.m."),
  C("It was on Saturday, January 10, at 6 p.m.","Almost. The wedding is in the future: It is on Saturday."),
  C("It being on Saturday, January 10, at 6 p.m.","Almost. Say: It is on Saturday.")]},
 {t:"choose",card:INVITE,q:"What clothes should you wear?",o:[
  C("I should wear formal clothes."),
  C("I should wore formal clothes.","Almost. After should, use the base verb: I should wear."),
  C("I should wearing formal clothes.","Almost. After should, use the base verb: I should wear.")]},
 {t:"tap",q:"Get ready! Tap the tuxedo, then tap the ties.",a:["tuxedo","ties"]},
 {t:"choose",sam:"Which dress should I wear? The purple one or the green one?",q:"What do you answer?",o:[
  C("Wear the green evening gown. You will look beautiful."),
  C("Wore the green evening gown. You will look beautiful.","Almost. For advice, use the base verb: Wear the green gown."),
  C("You looked beautiful tomorrow.","No. Tomorrow is future: you will look beautiful.")]},
 {t:"choose",sam:"Are you wearing your dress shoes?",q:"What do you answer?",o:[
  C("Yes, I'm wearing my black dress shoes."),
  C("Yes, I wear my dress shoes yesterday.","No. Rocío asks about now: I'm wearing."),
  C("Yes, I wore my black dress shoes yesterday.","Almost. Rocío asks about now: I'm wearing.")]},
 {t:"choose",sam:"Have you ever danced at a wedding?",q:"What do you answer?",o:[
  C("Yes, I have danced at many weddings."),
  C("Yes, I have dance at many weddings.","Almost. After have, use the participle: danced."),
  C("Yes, I will danced yesterday.","No. Say: Yes, I have danced at many weddings.")]}]},
{title:"Rocío's perfect closet",intro:"Rocío loves order. Today she wants a perfect closet: everything in its place!",end:"Wow! This is the most organized closet in the world.",steps:[
 {t:"choose",img:true,q:"Where should the belts go?",o:[
  C("They should go in the open drawer, under the ties."),
  C("They should goes in the open drawer, under the ties.","Almost. After should, no -s: They should go."),
  C("They should going in the open drawer, under the ties.","Almost. After should, use the base verb: They should go.")]},
 {t:"tap",q:"Tap the jackets, then tap the hangers.",a:["jackets","hangers"]},
 {t:"choose",sam:"Do you usually hang your jackets?",q:"What do you answer?",o:[
  C("Yes, I always hang them after work."),
  C("Yes, I always hanging them.","Almost. For habits, say: I always hang them."),
  C("Yes, I always hanged them tomorrow.","No. For habits, use the simple present: I always hang them.")]},
 {t:"fill",q:"Rocío looks out the window. It's raining! Put on your ___.",a:"raincoat",x:{swimsuit:"Ha ha! No. A swimsuit is for the beach. Put on your raincoat.",sandals:"No. Your feet will get wet. Put on your raincoat."}},
 {t:"choose",sam:"Have you folded the bedspreads?",q:"What do you answer?",o:[
  C("Yes, I have folded them and put them on the top shelf."),
  C("Yes, I will folded them.","Not correct. Say: Yes, I have folded them."),
  C("No, but the closet doesn't care.","Rocío loves order! Tell her what you have done.")]},
 {t:"choose",img:true,sam:"Where are my high heels?",q:"Look at the closet. What do you answer?",o:[
  C("They are on the shoe shelf, under the dress shoes."),
  C("They were on the shoe shelf, under the dress shoes.","Almost. Where are they now? They are on the shoe shelf."),
  C("They is on the shoe shelf, under the dress shoes.","Almost. They always goes with are.")]}]}];
const CL_LQ=[
{s:"The coat is next to the raincoat.",q:"Where is the coat?",o:["Next to the raincoat.","In the suitcase.","Under the bench."],k:"coat"},
{s:"Rocío has packed the suitcase.",q:"What has Rocío packed?",o:["The suitcase.","The boxes.","The drawers."],k:"suitcases"},
{s:"Next week we will go to the beach.",q:"Where will they go next week?",o:["To the beach.","To the mountains.","To a wedding."],k:"swimsuit"},
{s:"Please put the summer clothes in the boxes.",q:"Where should the summer clothes go?",o:["In the boxes.","In the suitcase.","On the bench."],k:"boxes"},
{s:"I left my gloves in the open drawer.",q:"Where did the person leave the gloves?",o:["In the open drawer.","On the bench.","In the coat."],k:"gloves"},
{s:"The ties are next to the belts.",q:"Where are the ties?",o:["Next to the belts.","In the suitcase.","Under the bench."],k:"ties"},
{s:"There are two evening gowns in the closet.",q:"How many evening gowns are there?",o:["Two.","Three.","One."],k:"evening gowns"},
{s:"I'm going to wear my tuxedo to the wedding.",q:"What is the person going to wear?",o:["A tuxedo.","A raincoat.","Shorts."],k:"tuxedo"},
{s:"Wear your beanie and your scarf. It's cold.",q:"What should you wear?",o:["A beanie and a scarf.","A hat and sandals.","A swimsuit."],k:"beanie"},
{s:"The bedspreads are on the top shelf.",q:"Where are the bedspreads?",o:["On the top shelf.","On the bench.","In the drawers."],k:"bedspreads"},
{s:"I have already hung the jackets.",q:"Did the person hang the jackets?",o:["Yes, already.","Not yet.","Tomorrow."],k:"jackets"},
{s:"I was folding the sweaters when Rocío called.",q:"What was the person doing?",o:["Folding the sweaters.","Packing the suitcase.","Dancing."],k:"sweaters"}];
const CL_SQ=[
{s:"Wear a coat and a scarf in winter.",k:"coat"},{s:"I'm going to pack my swimsuit.",k:"swimsuit"},{s:"I have packed the suitcase.",k:"suitcases"},
{s:"Hang the jackets on the hangers.",k:"hangers"},{s:"I will wear my tuxedo to the wedding.",k:"tuxedo"},{s:"Where are my high heels?",k:"high heels"},
{s:"Put the summer clothes in the boxes.",k:"boxes"},{s:"I was folding the sweaters.",k:"sweaters"},{s:"Take your raincoat. It's raining.",k:"raincoat"},
{s:"Rocío loves an organized closet.",k:"drawers"},{s:"Sit on the bench and put on your boots.",k:"bench"},{s:"Choose a tie and a belt.",k:"ties"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"In the drawers":"En los cajones",
"Wear a coat and a scarf in winter.":"Usa abrigo y bufanda en invierno.",
"What do you wear in winter?":"¿Qué te pones en invierno?",
"Wear a swimsuit and sandals at the beach.":"Usa traje de baño y sandalias en la playa.",
"What do you wear at the beach?":"¿Qué te pones en la playa?",
"Put on your raincoat when it rains.":"Ponte el impermeable cuando llueve.",
"What do you put on when it rains?":"¿Qué te pones cuando llueve?",
"Tap the tuxedo.":"Toca el esmoquin.",
"Wear a tuxedo and dress shoes to a formal party.":"Usa esmoquin y zapatos de vestir para una fiesta formal.",
"What does a man wear to a formal party?":"¿Qué usa un hombre en una fiesta formal?",
"Rocío wears an evening gown and high heels to a wedding.":"Rocío usa un vestido de noche y tacones para una boda.",
"What does Rocío wear to a wedding?":"¿Qué usa Rocío para una boda?",
"An evening gown":"Un vestido de noche",
"A sweater":"Un suéter",
"Jeans":"Jeans",
"Wear a coat and a scarf in winter":"Usa abrigo y bufanda en invierno",
"Pack your clothes in a suitcase or a duffel bag.":"Empaca tu ropa en una maleta o un bolso de viaje.",
"Where do you pack your clothes for a trip?":"¿Dónde empacas tu ropa para un viaje?",
"In a suitcase":"En una maleta",
"In the boxes":"En las cajas",
"Hang the jackets on hangers.":"Cuelga las chaquetas en ganchos.",
"What do you hang the jackets on?":"¿En qué cuelgas las chaquetas?",
"Choose a tie and a belt for work.":"Escoge una corbata y un cinturón para el trabajo.",
"What do men wear around the neck with a shirt?":"¿Qué usan los hombres en el cuello con una camisa?",
"A tie":"Una corbata",
"A belt":"Un cinturón",
"Gloves":"Guantes",
"Wear a warm sweater and a beanie when it is cold.":"Usa un suéter abrigador y un gorro de lana cuando hace frío.",
"What do you wear on your head when it is cold?":"¿Qué te pones en la cabeza cuando hace frío?",
"Keep the extra bedspreads on the top shelf.":"Guarda las colchas extra en el estante de arriba.",
"What do you put on the bed when it is cold?":"¿Qué pones en la cama cuando hace frío?",
"Tap the winter boots.":"Toca las botas de invierno.",
"Put on winter boots and gloves when it snows.":"Ponte botas de invierno y guantes cuando nieva.",
"What do you wear on your hands when it snows?":"¿Qué te pones en las manos cuando nieva?",
"Wear jeans and sneakers on the weekend.":"Usa jeans y zapatillas el fin de semana.",
"What do you wear on your feet to walk?":"¿Qué te pones en los pies para caminar?",
"Sit on the bench and look in the mirror.":"Siéntate en la banca y mírate en el espejo.",
"Where do you look to see your clothes?":"¿Dónde te miras para ver tu ropa?",
"In the mirror":"En el espejo",
"Pack your clothes in a suitcase":"Empaca tu ropa en una maleta",
"On the bench":"En la banca"});

SCENES.closet={name:"Walk-in closet",img:"closet.jpg",W:1448,H:1086,K:CL_K,L2:CL_L2,L3:CL_L3,LQ:CL_LQ,SQ:CL_SQ,TB:CL_TB,SING:CL_SING,l3t:"Clothes and trips with Rocío"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["closet"]={
"0.0":[["going_to", "La pregunta usa going to (What are you going to pack?), para planes. Respuesta: I'm going to + pack."], ["error", "Después de going to va la forma base: pack. Packed es pasado."], ["error", "Packed es pasado y next week es futuro. No combinan."]],
"0.2":[["should", "\"What should I take?\" pide un consejo. Respuesta: You should + take (verbo en forma base)."], ["error", "Después de should va la forma base: take. Took es pasado."], ["error", "Después de should va la forma base, no -ing: take."]],
"0.4":[["present_perfect", "\"Have you packed...?\" es presente perfecto: I have + packed (pack es regular). Them reemplaza a the sneakers."], ["error", "Después de have va el participio: packed, no pack."], ["error", "Falta el auxiliar. Packing sin am no forma un tiempo. Aquí: I have packed them."]],
"0.5":[["future_will", "\"Will we take...?\" usa will. Respuesta: We will take... Luego It's a short trip explica por qué, en presente."], ["error", "Took es pasado y next week es futuro. No combinan."], ["error", "Después de will va la forma base, no -ing: will take."]],
"1.0":[["should", "\"Where should you put...?\" Respuesta: I should put + lugar. Should + verbo en forma base."], ["error", "Después de should va la forma base, no -ing: put."], ["error", "Después de should no va to: should put."]],
"1.2":[["past_continuous", "\"What were you doing when I came in?\" pide pasado continuo: I was + folding."], ["error", "Am folding es presente y yesterday es pasado. Para el pasado: I was folding."], ["error", "Con I se usa was, no were."]],
"1.3":[["past_simple", "\"Where did you put...?\" está en pasado. Put no cambia: I put them... Them reemplaza a the sweaters."], ["error", "Putted no existe. Put es igual en presente, pasado y participio."], ["error", "Will put es futuro y yesterday es pasado. No combinan."]],
"1.5":[["present_perfect", "\"Have you found...?\" es presente perfecto. Find es irregular: find, found, found. Luego They are next to... dice dónde están ahora."], ["error", "Después de have va el participio: found, no find."], ["error", "Finded no existe. El pasado y el participio de find son found."]],
"2.0":[["be_present", "\"When is the wedding?\" Respuesta con to be en presente: It is on Saturday... On va con días y fechas, at con horas."], ["be_past", "Was es pasado. La boda todavía no pasa. La pregunta usa is: It is."], ["error", "Being sin is no forma un verbo: It is on Saturday."]],
"2.1":[["should", "\"What clothes should you wear?\" Respuesta: I should wear + ropa. Should + verbo en forma base."], ["error", "Después de should va la forma base: wear. Wore es pasado."], ["error", "Después de should va la forma base, no -ing: wear."]],
"2.3":[["imperative", "Das un consejo con imperativo: Wear the green evening gown. Luego You will look beautiful es una predicción con will + verbo en forma base."], ["error", "Wore es pasado. Un consejo va en imperativo, con forma base: Wear."], ["error", "Looked es pasado y tomorrow es futuro. No combinan."]],
"2.4":[["present_continuous", "\"Are you wearing...?\" es presente continuo: lo que llevas puesto ahora. Respuesta: I'm (I am) + wearing."], ["error", "Yesterday es pasado y la pregunta es sobre ahora. Además, con yesterday el verbo iría en pasado (wore)."], ["past_simple", "Wore y yesterday son pasado. La pregunta usa are you wearing (ahora): I'm wearing."]],
"2.5":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias: I have + danced (dance es regular)."], ["error", "Después de have va el participio: danced, no dance."], ["error", "Will va con forma base (will dance), nunca con -ed. Y yesterday es pasado."]],
"3.0":[["should", "\"Where should the belts go?\" Respuesta: They should go + lugar. Should + verbo en forma base."], ["error", "Después de should el verbo no lleva -s: should go."], ["error", "Después de should va la forma base, no -ing: should go."]],
"3.2":[["present_simple", "\"Do you usually...?\" pregunta por un hábito: presente simple. Respuesta: I always hang them. Always va antes del verbo."], ["error", "Always va con presente simple: I always hang. Hanging sin am no forma un tiempo."], ["error", "Hanged es pasado (y para ropa se dice hung). Tomorrow es futuro. Para un hábito: I always hang them."]],
"3.4":[["present_perfect", "\"Have you folded...?\" es presente perfecto: I have folded them and put them... Put no cambia: su participio también es put."], ["error", "Will va con forma base (will fold), nunca con -ed. Y la pregunta pide have + participio."], ["present_simple", "Doesn't care es presente simple correcto, pero no responde lo que tu pareja preguntó."]],
"3.5":[["be_present", "High heels es plural, por eso They are + lugar."], ["be_past", "Were es pasado. La pregunta usa are (ahora): They are."], ["error", "They siempre va con are, nunca con is."]]};
