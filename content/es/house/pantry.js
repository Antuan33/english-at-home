/* English at Home · content (help language: Spanish) · house · pantry
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 13: pantry ---------- */
const PN_K=[
["mineral water","mineral water",[148,152,170,125]],["soda","soda",[352,170,138,108]],["cereal","cereal",[538,170,202,115]],["pasta","pasta",[770,168,138,118]],
["boxes","boxes",[952,177,248,100]],["light bulbs","light bulbs",[1228,205,85,72]],["cooking oil","cooking oil",[158,302,138,115]],["canned tuna","canned tuna",[335,345,138,72]],
["flour","flour",[555,326,98,102]],["sugar","sugar",[678,326,95,102]],["first aid kit","a first aid kit",[968,320,115,95]],["medicine","medicine",[1112,345,100,70]],
["face masks","face masks",[1210,350,105,65]],["canned soup","canned soup",[143,468,182,72]],["beans","beans",[345,470,138,72]],["lentils","lentils",[552,460,103,110]],
["rice","rice",[672,460,105,110]],["spices","spices",[1118,462,195,78]],["jam","jam",[150,600,165,78]],["peanut butter","peanut butter",[347,587,125,90]],
["potatoes","potatoes",[148,712,182,100]],["onions","onions",[348,718,138,95]],["paper towels","paper towels",[152,840,160,115]],["toilet paper","toilet paper",[335,843,150,112]],
["freezer","a freezer",[538,632,372,345]],["cleaning cloths","cleaning cloths",[960,595,118,82]],["spray bottle","a spray bottle",[1088,565,50,115]],["dish soap","dish soap",[1142,565,48,115]],
["step stool","a step stool",[1128,792,212,250]],["rug","a rug",[300,1000,840,86]]];
const PN_SING={boxes:"a box","light bulbs":"a light bulb","face masks":"a face mask",beans:"a bean",lentils:"a lentil",spices:"a spice",potatoes:"a potato",onions:"an onion","cleaning cloths":"a cleaning cloth","canned tuna":"a can of tuna","canned soup":"a can of soup","mineral water":"a bottle of water",soda:"a bottle of soda","paper towels":"a roll of paper towels","toilet paper":"a roll of toilet paper"};
const PN_TB={freezer:[538,632,372,345],rug:[500,990,300,96],"step stool":[1128,792,212,250],"spray bottle":[1063,572,100,100],"dish soap":[1116,572,100,100],"light bulbs":[1220,190,100,100],medicine:[1110,325,100,100]};
const PN_L2=[
{t:"learn",o:["freezer"],s:"Keep the meat in the freezer."},
{t:"mc",q:"Where do you keep the meat?",a:"freezer",x:["boxes","step stool"],lab:{freezer:"In the freezer",boxes:"In the boxes","step stool":"On the step stool"}},
{t:"learn",o:["canned tuna","canned soup"],s:"Canned tuna and canned soup last a long time."},
{t:"mc",q:"What food comes in a can?",a:"canned tuna",x:["potatoes","onions"]},
{t:"learn",o:["mineral water","soda"],s:"Drink mineral water. Drink soda only sometimes."},
{t:"mc",q:"What is the healthy drink?",a:"mineral water",x:["soda","cooking oil"]},
{t:"tap",q:"Tap the cooking oil.",a:"cooking oil"},
{t:"learn",o:["cooking oil"],s:"Use cooking oil to fry the potatoes."},
{t:"mc",q:"What do you use to fry food?",a:"cooking oil",x:["dish soap","sugar"]},
{t:"learn",o:["rice","lentils","beans"],s:"Rice, lentils and beans are in the pantry."},
{t:"mc",q:"What do you cook with lentils for lunch?",a:"rice",x:["jam","cereal"]},
{t:"order",s:"Keep the meat in the freezer"},
{t:"learn",o:["flour","sugar"],s:"You need flour and sugar to make a cake."},
{t:"mc",q:"What makes a cake sweet?",a:"sugar",x:["flour","spices"]},
{t:"learn",o:["cereal"],s:"Eat cereal with milk for breakfast."},
{t:"mc",q:"What do you eat with milk for breakfast?",a:"cereal",x:["pasta","onions"]},
{t:"learn",o:["medicine","first aid kit"],s:"Keep the medicine and the first aid kit on the top shelf."},
{t:"mc",q:"What do you use when you cut your finger?",a:"first aid kit",x:["cleaning cloths","light bulbs"]},
{t:"type",a:"rice"},
{t:"learn",o:["face masks"],s:"Wear a face mask when you are sick."},
{t:"mc",q:"What do you wear when you are sick?",a:"face masks",x:["paper towels","spices"],lab:{"face masks":"A face mask","paper towels":"Paper towels",spices:"Spices"}},
{t:"learn",o:["cleaning cloths","spray bottle"],s:"Clean the shelves with a cleaning cloth and the spray bottle."},
{t:"mc",q:"What do you use to clean the shelves?",a:"cleaning cloths",x:["jam","peanut butter"]},
{t:"tap",q:"Tap the light bulbs.",a:"light bulbs"},
{t:"learn",o:["light bulbs","step stool"],s:"Stand on the step stool to change a light bulb."},
{t:"mc",q:"What do you stand on to reach high places?",a:"step stool",x:["freezer","rug"]},
{t:"learn",o:["potatoes","onions"],s:"Keep the potatoes and onions in baskets."},
{t:"mc",q:"What vegetables are in the baskets?",a:"potatoes",x:["pasta","flour"]},
{t:"learn",o:["paper towels","toilet paper"],s:"We have paper towels and toilet paper on the bottom shelf."},
{t:"mc",q:"What do you use to dry your hands in the kitchen?",a:"paper towels",x:["toilet paper","face masks"]},
{t:"order",s:"Use cooking oil to fry the potatoes"},
{t:"type",a:"sugar"}];
const RECEIPT={title:"GROCERY RECEIPT",lines:["6 cans of tuna ........ $9.00","4 bottles of water .... $4.00","1 bag of rice ........... $3.50","Meat for the freezer .. $25.00","TOTAL ..................... $41.50"]};
const PN_L3=[
{title:"What do we need?",intro:"Your partner is making a shopping list. Let's check the pantry together.",end:"The shopping list is ready. Let's go to the supermarket!",steps:[
 {t:"choose",sam:"How much rice do we have?",q:"Look at the pantry. What do you answer?",img:true,o:[
  C("We have two bags of rice."),
  C("We have two rices.","Almost. Rice is uncountable. Say: two bags of rice."),
  C("We having two bags of rice.","Almost. Say: We have two bags of rice.")]},
 {t:"choose",sam:"How many cans of tuna are there?",q:"What do you answer?",o:[
  C("There are six cans of tuna."),
  C("There is six cans of tuna.","Almost. With many things, use there are."),
  C("There are six tunas.","Almost. Say: six cans of tuna.")]},
 {t:"tap",q:"Find the canned tuna.",a:["canned tuna"]},
 {t:"choose",sam:"Do we need cooking oil?",q:"What do you answer?",o:[
  C("No, we don't. We have three bottles."),
  C("No, we doesn't.","Almost. With we, use don't."),
  C("No, we didn't need tomorrow.","No. Say: No, we don't. We have three bottles.")]},
 {t:"fill",q:"We are going to fry potatoes. We need ___.",a:"cooking oil",x:{"dish soap":"No! Dish soap is for cleaning. We need cooking oil.",sugar:"No. Sugar is sweet. We need cooking oil."}},
 {t:"choose",sam:"What are you writing on the list?",q:"What do you answer?",o:[
  C("I'm writing mineral water and toilet paper."),
  C("I wrote mineral water tomorrow.","No. Your partner asks about now: I'm writing."),
  C("I am write mineral water.","Almost. Use the -ing form: I'm writing.")]}]},
{title:"Back from the supermarket",intro:"You came back from the supermarket with a lot of bags. Your partner wants everything in its place!",end:"Everything is in its place. Your partner is proud of you!",steps:[
 {t:"choose",img:true,q:"Where should you put the meat?",o:[
  C("You should put it in the freezer."),
  C("You should putting it in the freezer.","Almost. After should, use the base verb: You should put."),
  C("You should puts it in the freezer.","Almost. After should, no -s: You should put.")]},
 {t:"tap",q:"Tap the freezer.",a:["freezer"]},
 {t:"choose",card:RECEIPT,q:"Read the receipt. How much was the meat?",o:[
  C("The meat was twenty-five dollars."),
  C("The meat is costing twenty-five dollars.","Almost. You already paid. Use was: The meat was twenty-five dollars."),
  C("The meat were twenty-five dollars.","Almost. The meat is one thing: The meat was.")]},
 {t:"choose",card:RECEIPT,q:"How many bottles of water did you buy?",o:[
  C("I bought four bottles."),
  C("I buy four bottles.","Almost. The question uses did (past): I bought."),
  C("I buyed four bottles.","No. Buyed is not a word. The past of buy is bought.")]},
 {t:"choose",sam:"What were you doing when I called you?",q:"What do you answer?",o:[
  C("I was paying at the supermarket."),
  C("I am paying at the supermarket yesterday.","No. Your partner asks about the past: I was paying."),
  C("I were paying.","Almost. With I, use was: I was paying.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I drove to the supermarket.","Then, I bought meat, tuna and water.","Now, I am putting the meat in the freezer.","Later, I will cook rice with lentils."]}]},
{title:"A bad cold",intro:"Achoo! Your partner is sick today and has a bad cold.",end:"With rest and water, your partner will feel better soon!",steps:[
 {t:"choose",sam:"I feel terrible. Can you help me?",q:"What do you answer?",o:[
  C("Of course. I will bring you some medicine and water."),
  C("Of course. I brought you medicine tomorrow.","No. That is future: I will bring."),
  C("Of course. I will bringing you some medicine and water.","Almost. After will, use the base verb: I will bring.")]},
 {t:"tap",q:"Find the medicine, then find the mineral water.",a:["medicine","mineral water"]},
 {t:"choose",sam:"Can you take my temperature?",q:"What do you answer?",o:[
  C("Sure. I'm going to get the thermometer from the first aid kit."),
  C("Sure. I got the thermometer tomorrow.","No. That is future: I'm going to get it."),
  C("Sure. The thermometer is in the freezer.","Ha ha! No. The thermometer is in the first aid kit.")]},
 {t:"fill",q:"You don't want to get sick. Put on one of the ___.",a:"face masks",x:{"paper towels":"No. Paper towels are for cleaning. Put on a face mask.","light bulbs":"Ha ha! No. Put on a face mask."}},
 {t:"choose",sam:"What are you going to cook for me?",q:"What do you answer?",o:[
  C("I'm going to make some hot soup."),
  C("I made some soup next hour.","No. That is future: I'm going to make."),
  C("I'm going to making some hot soup.","Almost. After going to, use the base verb: going to make.")]},
 {t:"choose",sam:"Have you ever cooked soup for me before?",q:"What do you answer?",o:[
  C("Yes, I have cooked soup for you many times."),
  C("Yes, I have cook soup for you.","Almost. After have, use the participle: cooked."),
  C("Yes, I cooking soup.","No. Say: Yes, I have cooked soup for you.")]}]},
{title:"Clean the pantry",intro:"It's Saturday. Your partner feels better and wants a clean pantry.",end:"The pantry is clean and organized. Your partner says: Perfect!",steps:[
 {t:"choose",sam:"The light is not working. What should we do?",q:"What do you answer?",o:[
  C("I will stand on the step stool and change the light bulb."),
  C("I will standing on the step stool and change the light bulb.","Almost. After will, use the base verb: I will stand."),
  C("I changed the light bulb tomorrow.","No. That is future: I will change it.")]},
 {t:"tap",q:"Tap the step stool, then tap the light bulbs.",a:["step stool","light bulbs"]},
 {t:"choose",sam:"What do we use to clean the shelves?",q:"What do you answer?",o:[
  C("We use cleaning cloths and the spray bottle."),
  C("We used cleaning cloths and the spray bottle yesterday.","Almost. Your partner asks what we always use: We use..."),
  C("We using cleaning cloths.","Almost. For habits, say: we use.")]},
 {t:"choose",sam:"Have you cleaned the freezer?",q:"What do you answer?",o:[
  C("Yes, I have cleaned it, and I have organized the meat."),
  C("Yes, I will cleaned it.","Not correct. Say: Yes, I have cleaned it."),
  C("No, but the freezer doesn't care.","Your partner loves order! Say what you have done.")]},
 {t:"choose",img:true,sam:"Where are the spices?",q:"Look at the pantry. What do you answer?",o:[
  C("They are on the right, next to the small basket."),
  C("They were on the right, next to the small basket.","Almost. Where are they now? They are on the right."),
  C("They is on the right, next to the small basket.","Almost. They always goes with are.")]},
 {t:"choose",sam:"Where did you put the cereal?",q:"What do you answer?",o:[
  C("I put it on the top shelf, next to the pasta."),
  C("I putted it on the top shelf.","No. Putted is not a word. The past of put is put."),
  C("I will put it yesterday.","No. Yesterday is past: I put it.")]}]}];
const PN_LQ=[
{s:"The meat is in the freezer.",q:"Where is the meat?",o:["In the freezer.","On the shelf.","In the basket."],k:"freezer"},
{s:"My partner has bought six cans of tuna.",q:"How many cans of tuna has your partner bought?",o:["Six.","Four.","Two."],k:"canned tuna"},
{s:"Tomorrow I will cook rice with lentils.",q:"What will the person cook tomorrow?",o:["Rice with lentils.","Pasta.","Soup."],k:"lentils"},
{s:"Please put the potatoes in the basket.",q:"Where should the potatoes go?",o:["In the basket.","In the freezer.","On the step stool."],k:"potatoes"},
{s:"I left the medicine on the top shelf.",q:"Where did the person leave the medicine?",o:["On the top shelf.","In the freezer.","On the rug."],k:"medicine"},
{s:"The mineral water is next to the soda.",q:"Where is the mineral water?",o:["Next to the soda.","Next to the jam.","In the freezer."],k:"mineral water"},
{s:"There are three bottles of cooking oil.",q:"How many bottles of cooking oil are there?",o:["Three.","Two.","Five."],k:"cooking oil"},
{s:"I'm going to change the light bulb.",q:"What is the person going to do?",o:["Change the light bulb.","Cook soup.","Clean the freezer."],k:"light bulbs"},
{s:"Wear a face mask when you are sick.",q:"When should you wear a face mask?",o:["When you are sick.","When you cook.","When you sleep."],k:"face masks"},
{s:"We don't need sugar. We have a lot.",q:"Do they need sugar?",o:["No, they don't.","Yes, they do.","They need flour."],k:"sugar"},
{s:"I have already cleaned the shelves.",q:"Did the person clean the shelves?",o:["Yes, already.","Not yet.","Tomorrow."],k:"cleaning cloths"},
{s:"I was making soup when my partner woke up.",q:"What was the person making?",o:["Soup.","A cake.","Coffee."],k:"canned soup"}];
const PN_SQ=[
{s:"Keep the meat in the freezer.",k:"freezer"},{s:"How much rice do we have?",k:"rice"},{s:"There are six cans of tuna.",k:"canned tuna"},
{s:"We need cooking oil.",k:"cooking oil"},{s:"I'm going to make some hot soup.",k:"canned soup"},{s:"Where is the medicine?",k:"medicine"},
{s:"Wear a face mask, please.",k:"face masks"},{s:"I was paying at the supermarket.",k:"mineral water"},{s:"I will change the light bulb.",k:"light bulbs"},
{s:"I have cleaned the shelves.",k:"cleaning cloths"},{s:"Drink mineral water, not soda.",k:"soda"},{s:"My partner loves an organized pantry.",k:"boxes"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"On the rug":"En la alfombra",
"In the boxes":"En las cajas",
"Keep the meat in the freezer.":"Guarda la carne en la congeladora.",
"Where do you keep the meat?":"¿Dónde guardas la carne?",
"In the freezer":"En la congeladora",
"On the step stool":"En el banquito",
"Canned tuna and canned soup last a long time.":"El atún en lata y la sopa en lata duran mucho tiempo.",
"What food comes in a can?":"¿Qué comida viene en lata?",
"Drink mineral water. Drink soda only sometimes.":"Toma agua mineral. Toma gaseosa solo a veces.",
"What is the healthy drink?":"¿Cuál es la bebida sana?",
"Tap the cooking oil.":"Toca el aceite.",
"Use cooking oil to fry the potatoes.":"Usa aceite para freír las papas.",
"What do you use to fry food?":"¿Qué usas para freír la comida?",
"Rice, lentils and beans are in the pantry.":"El arroz, las lentejas y los frijoles están en la despensa.",
"What do you cook with lentils for lunch?":"¿Qué cocinas con lentejas para el almuerzo?",
"Keep the meat in the freezer":"Guarda la carne en la congeladora",
"You need flour and sugar to make a cake.":"Necesitas harina y azúcar para hacer un pastel.",
"What makes a cake sweet?":"¿Qué hace dulce un pastel?",
"Eat cereal with milk for breakfast.":"Come cereal con leche en el desayuno.",
"What do you eat with milk for breakfast?":"¿Qué comes con leche en el desayuno?",
"Keep the medicine and the first aid kit on the top shelf.":"Guarda las medicinas y el botiquín en el estante de arriba.",
"What do you use when you cut your finger?":"¿Qué usas cuando te cortas un dedo?",
"Wear a face mask when you are sick.":"Usa mascarilla cuando estás enfermo.",
"What do you wear when you are sick?":"¿Qué usas cuando estás enfermo?",
"A face mask":"Una mascarilla",
"Paper towels":"Papel toalla",
"Spices":"Especias",
"Clean the shelves with a cleaning cloth and the spray bottle.":"Limpia los estantes con un paño y el atomizador.",
"What do you use to clean the shelves?":"¿Qué usas para limpiar los estantes?",
"Tap the light bulbs.":"Toca los focos.",
"Stand on the step stool to change a light bulb.":"Súbete al banquito para cambiar un foco.",
"What do you stand on to reach high places?":"¿A qué te subes para alcanzar lugares altos?",
"Keep the potatoes and onions in baskets.":"Guarda las papas y las cebollas en canastas.",
"What vegetables are in the baskets?":"¿Qué verduras están en las canastas?",
"We have paper towels and toilet paper on the bottom shelf.":"Tenemos papel toalla y papel higiénico en el estante de abajo.",
"What do you use to dry your hands in the kitchen?":"¿Qué usas para secarte las manos en la cocina?",
"Use cooking oil to fry the potatoes":"Usa aceite para freír las papas"});

SCENES.pantry={name:"Pantry",img:"pantry.jpg",W:1448,H:1086,K:PN_K,L2:PN_L2,L3:PN_L3,LQ:PN_LQ,SQ:PN_SQ,TB:PN_TB,SING:PN_SING,l3t:"Shopping and storing with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["pantry"]={
"0.0":[["present_simple", "\"How much rice do we have?\" está en presente simple. Respuesta: We have two bags of rice. Rice no se cuenta, por eso se cuenta en bolsas (bags of rice)."], ["error", "Rice es incontable: no lleva -s. Se dice two bags of rice."], ["error", "Having sin are no forma un tiempo, y have (tener) casi nunca va con -ing. Se dice We have."]],
"0.1":[["there_is", "\"How many... are there?\" se contesta con there are (plural): There are six cans of tuna."], ["error", "Con varias cosas se usa there are, no there is."], ["error", "There are está bien, pero tuna (atún) es incontable. Se cuenta en latas: six cans of tuna."]],
"0.3":[["short_answer", "\"Do we need...?\" se contesta con do: No, we don't. Luego We have three bottles explica por qué, en presente simple."], ["error", "Con we se usa don't. Doesn't solo va con he, she e it."], ["error", "Didn't es pasado y tomorrow es futuro. La pregunta usa do: No, we don't."]],
"0.5":[["present_continuous", "\"What are you writing?\" pregunta por ahora: I'm + writing (write pierde la e)."], ["error", "Wrote es pasado y tomorrow es futuro. Y la pregunta es sobre ahora."], ["error", "Am + write no existe. Después de am va -ing: I'm writing."]],
"1.0":[["should", "\"Where should you put the meat?\" Respuesta: You should put it + lugar. Should + verbo en forma base."], ["error", "Después de should va la forma base, no -ing: put."], ["error", "Después de should el verbo no lleva -s: put."]],
"1.2":[["be_past", "\"How much was the meat?\" está en pasado (ya lo pagaste). Respuesta con to be en pasado: The meat was..."], ["error", "Cost casi nunca va en presente continuo, y la pregunta usa was (pasado): The meat was."], ["error", "The meat es singular: el pasado de to be es was, no were."]],
"1.3":[["past_simple", "\"How many bottles did you buy?\" está en pasado (did). Respuesta: I bought... (buy, bought, bought)."], ["present_simple", "Buy es presente. La pregunta usa did (pasado): I bought."], ["error", "Buyed no existe. El pasado de buy es bought."]],
"1.4":[["past_continuous", "\"What were you doing when I called?\" pide pasado continuo: I was + paying."], ["error", "Am paying es presente y yesterday es pasado. Para el pasado: I was paying."], ["error", "Con I se usa was, no were."]],
"2.0":[["future_will", "Te piden ayuda y ofreces en el momento: I will bring... Will + verbo en forma base."], ["error", "Brought es pasado y tomorrow es futuro. No combinan."], ["error", "Después de will va la forma base, no -ing: will bring."]],
"2.2":[["going_to", "Dices lo que vas a hacer enseguida: I'm going to + get. Get es un verbo muy común: traer, conseguir."], ["error", "Got es pasado y tomorrow es futuro. No combinan."], ["be_present", "Is in the freezer está bien formado, pero el termómetro está en el botiquín."]],
"2.4":[["going_to", "La pregunta usa going to (What are you going to cook?). Respuesta: I'm going to + make."], ["error", "Made es pasado, pero \"next hour\" habla del futuro. No combinan."], ["error", "Después de going to va la forma base, no -ing: make."]],
"2.5":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias: I have + cooked (cook es regular). Many times dice cuántas veces."], ["error", "Después de have va el participio: cooked, no cook."], ["error", "Falta el auxiliar. Cooking sin am no forma un tiempo. Aquí: I have cooked."]],
"3.0":[["future_will", "Decides en el momento cómo arreglar algo: I will stand... and change... Will se usa una vez y los dos verbos van en forma base."], ["error", "Después de will va la forma base, no -ing: will stand."], ["error", "Changed es pasado y tomorrow es futuro. No combinan."]],
"3.2":[["present_simple", "\"What do we use...?\" está en presente simple. Respuesta: We use... Con we el verbo no lleva -s."], ["past_simple", "Used y yesterday son pasado. La pregunta usa do (presente): We use."], ["error", "Falta are, y para algo que siempre se hace se usa presente simple: we use."]],
"3.3":[["present_perfect", "\"Have you cleaned...?\" es presente perfecto: I have cleaned it, and I have organized... (participios regulares con -ed)."], ["error", "Will va con forma base (will clean), nunca con -ed. Y la pregunta pide have + participio."], ["present_simple", "Doesn't care es presente simple correcto, pero no responde lo que tu pareja preguntó."]],
"3.4":[["be_present", "Spices es plural: They are + lugar. On the right significa \"a la derecha\"."], ["be_past", "Were es pasado. La pregunta usa are (ahora): They are."], ["error", "They siempre va con are, nunca con is."]],
"3.5":[["past_simple", "\"Where did you put...?\" está en pasado. Put no cambia: I put it... It reemplaza a the cereal."], ["error", "Putted no existe. Put es igual en presente, pasado y participio."], ["error", "Will put es futuro y yesterday es pasado. No combinan."]]};
