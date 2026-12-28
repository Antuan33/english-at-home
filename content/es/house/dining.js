/* English at Home · content (help language: Spanish) · house · dining
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 11: dining room ---------- */
const DN_K=[
["table","a table",[190,525,1068,535]],["chair","a chair",[10,530,525,555]],["wine glasses","wine glasses",[350,455,138,125]],["water glass","a water glass",[405,520,50,92]],
["napkin","a napkin",[210,585,165,55]],["placemat","a placemat",[212,640,340,75]],["plate","a plate",[275,620,195,52]],["bowl","a bowl",[1000,610,110,58]],
["forks","forks",[905,648,120,62]],["knife","a knife",[398,648,115,40]],["spoon","a spoon",[470,655,60,52]],["salad","salad",[500,548,160,78]],
["bread basket","a bread basket",[595,578,168,98]],["butter","butter",[718,640,135,72]],["salt and pepper","salt and pepper",[768,555,66,75]],["flowers","flowers",[590,300,245,195]],
["vase","a vase",[676,475,90,108]],["candles","candles",[560,392,40,160]],["pitcher","a pitcher",[868,442,105,148]],["wine bottle","a wine bottle",[975,410,52,190]],
["chandelier","a chandelier",[512,0,408,212]],["painting","a painting",[912,32,352,248]],["lamp","a lamp",[1340,90,62,105]],["plant","a plant",[1285,215,163,465]],
["sideboard","a sideboard",[462,340,795,190]],["fruit bowl","a fruit bowl",[512,262,150,85]],["teapot","a teapot",[1058,260,110,80]],["cups","cups",[940,305,150,40]],
["window","a window",[160,0,175,470]],["curtains","curtains",[0,0,165,760]]];
const DN_SING={"wine glasses":"a wine glass",forks:"a fork",flowers:"a flower",candles:"a candle",cups:"a cup",curtains:"a curtain"};
const DN_TB={table:[190,525,1068,300],chair:[10,530,525,400],curtains:[0,0,165,400],knife:[400,615,110,110],spoon:[445,630,100,100],"salt and pepper":[750,545,100,100],candles:[530,390,100,170],forks:[905,620,120,110]};
const DN_L2=[
{t:"learn",o:["table","chair"],s:"Sit on a chair at the table."},
{t:"mc",q:"Where do you eat dinner?",a:"table",x:["sideboard","window"],lab:{table:"At the table",sideboard:"On the sideboard",window:"At the window"}},
{t:"learn",o:["plate","placemat"],s:"Put the plate on the placemat."},
{t:"mc",q:"What do you put under the plate?",a:"placemat",x:["napkin","butter"]},
{t:"learn",o:["forks","knife"],s:"Put the fork on the left and the knife on the right."},
{t:"mc",q:"What do you use to cut the meat?",a:"knife",x:["spoon","cups"]},
{t:"tap",q:"Tap the spoon.",a:"spoon"},
{t:"learn",o:["spoon","bowl"],s:"Eat the soup from the bowl with a spoon."},
{t:"mc",q:"What do you use to eat soup?",a:"spoon",x:["forks","knife"]},
{t:"learn",o:["napkin"],s:"Clean your mouth with a napkin."},
{t:"mc",q:"What do you use to clean your mouth?",a:"napkin",x:["placemat","candles"]},
{t:"order",s:"Put the fork on the left and the knife on the right"},
{t:"learn",o:["wine glasses","wine bottle"],s:"Pour the red wine into the wine glasses."},
{t:"mc",q:"What do you drink wine from?",a:"wine glasses",x:["bowl","pitcher"],lab:{"wine glasses":"A wine glass",bowl:"A bowl",pitcher:"A pitcher"}},
{t:"learn",o:["pitcher","water glass"],s:"Pour water from the pitcher into the water glass."},
{t:"mc",q:"What has the water for the table?",a:"pitcher",x:["teapot","vase"]},
{t:"learn",o:["bread basket","butter"],s:"Take some bread from the bread basket and add butter."},
{t:"mc",q:"Where is the bread?",a:"bread basket",x:["fruit bowl","bowl"],lab:{"bread basket":"In the bread basket","fruit bowl":"In the fruit bowl",bowl:"In the bowl"}},
{t:"type",a:"plate"},
{t:"learn",o:["salt and pepper"],s:"Could you pass the salt and pepper, please?"},
{t:"mc",q:"What do you add to make the food tasty?",a:"salt and pepper",x:["flowers","candles"]},
{t:"learn",o:["flowers","vase"],s:"Put the flowers in the vase with water."},
{t:"mc",q:"Where do you put the flowers?",a:"vase",x:["pitcher","teapot"],lab:{vase:"In the vase",pitcher:"In the pitcher",teapot:"In the teapot"}},
{t:"tap",q:"Tap the candles.",a:"candles"},
{t:"learn",o:["candles"],s:"Light the candles for a special dinner."},
{t:"mc",q:"What do you light for a special dinner?",a:"candles",x:["salad","cups"]},
{t:"learn",o:["teapot","cups"],s:"Make tea in the teapot and serve it in the cups."},
{t:"mc",q:"What do you serve tea in?",a:"cups",x:["wine glasses","bowl"],lab:{cups:"In cups","wine glasses":"In wine glasses",bowl:"In a bowl"}},
{t:"learn",o:["chandelier"],s:"Turn on the chandelier above the table."},
{t:"mc",q:"What light hangs above the table?",a:"chandelier",x:["lamp","candles"]},
{t:"order",s:"Pour water from the pitcher into the glass"},
{t:"type",a:"knife"}];
const DN_MENU={title:"ANNIVERSARY DINNER MENU",lines:["Salad with fresh tomatoes","Bread and butter","Lomo saltado","Red wine","Dessert: fruit from the fruit bowl"]};
const DN_L3=[
{title:"Set the table",intro:"Guests are coming tonight! Your partner wants a perfect table.",end:"The table is beautiful. Your partner says: Perfect, my love!",steps:[
 {t:"choose",sam:"Where does the fork go?",q:"What do you answer?",o:[
  C("The fork goes on the left of the plate."),
  C("The fork go on the left of the plate.","Almost. With the fork (it), add -es: The fork goes."),
  C("The fork is going on the left of the plate.","Almost. It's a rule, always the same: The fork goes.")]},
 {t:"tap",q:"Put the plate on the placemat. Tap the plate, then tap the placemat.",a:["plate","placemat"]},
 {t:"choose",sam:"What are you doing?",q:"You are folding the napkins now. What do you answer?",o:[
  C("I'm folding the napkins."),
  C("I folded the napkins tomorrow.","No. Your partner asks about now: I'm folding."),
  C("I fold the napkins yesterday.","No. For now, use the -ing form: I'm folding.")]},
 {t:"fill",q:"The guests need water. Fill the ___.",a:"pitcher",x:{vase:"No. The vase has flowers. Fill the pitcher.",teapot:"No. The teapot is for tea. Fill the pitcher with water."}},
 {t:"choose",sam:"Have you put the wine glasses on the table?",q:"What do you answer?",o:[
  C("Yes, I have put them next to the water glasses."),
  C("Yes, I have putted them.","No. Putted is not a word. The participle of put is put."),
  C("Yes, I putting them.","No. Say: Yes, I have put them.")]},
 {t:"choose",img:true,sam:"Where is the bread basket?",q:"Look at the dining room. What do you answer?",o:[
  C("It's on the table, next to the salad."),
  C("It was on the table, next to the salad.","Almost. Where is it now? It's on the table."),
  C("It are on the table, next to the salad.","Almost. With it, use is: It's.")]}]},
{title:"Dinner with friends",intro:"Pat and Ana are having dinner with you and your partner. Everybody is hungry!",end:"What a delicious dinner! Pat says: Thank you for inviting us.",steps:[
 {t:"choose",q:"You want the salt. What do you say?",o:[
  C("Could you pass the salt and pepper, please?"),
  C("Give me salt now!","That is not polite. Say: Could you pass the salt, please?"),
  C("I passed the salt.","No. Ask politely: Could you pass the salt, please?")]},
 {t:"tap",q:"Find the salt and pepper.",a:["salt and pepper"]},
 {t:"choose",q:"Ana asks: Who made this salad? It's delicious!",o:[
  C("My partner made it. We bought the tomatoes this morning."),
  C("My partner make it yesterday.","Almost. Use the past: My partner made it."),
  C("My partner will made it.","No. The salad is ready: My partner made it.")]},
 {t:"choose",q:"Pat asks: Can I have more bread?",o:[
  C("Of course. Here is the bread basket."),
  C("Of course. Here are the bread basket.","Almost. One basket: Here is the bread basket."),
  C("Of course. Here was the bread basket.","Almost. You give it now: Here is the bread basket.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, we ate the salad.","Then, we ate the main dish.","After that, we had dessert.","Finally, we drank tea in the living room."]},
 {t:"choose",sam:"What were you talking about when I came back?",q:"What do you answer?",o:[
  C("We were talking about our trip to Peru."),
  C("We are talking about it yesterday.","No. Your partner asks about the past: we were talking."),
  C("We was talking about our trip.","Almost. With we, use were: we were talking.")]}]},
{title:"Sunday tea",intro:"On Sunday afternoon, your partner's mother is coming for tea.",end:"A lovely afternoon with tea and good conversation.",steps:[
 {t:"choose",sam:"What are you going to prepare for my mother?",q:"What do you answer?",o:[
  C("I'm going to make tea in the teapot."),
  C("I made tea on Sunday next week.","No. That is future: I'm going to make tea."),
  C("I am make tea.","Almost. Say: I'm going to make tea.")]},
 {t:"tap",q:"Find the teapot and the cups.",a:["teapot","cups"]},
 {t:"choose",sam:"Will you put fresh fruit on the table?",q:"What do you answer?",o:[
  C("Yes, I will bring the fruit bowl from the sideboard."),
  C("Yes, I brought the fruit bowl next Sunday.","No. Next Sunday is future: I will bring."),
  C("Yes, I will bringing the fruit bowl from the sideboard.","Almost. After will, use the base verb: I will bring.")]},
 {t:"fill",q:"It's getting dark. Turn on the ___.",a:"chandelier",x:{painting:"No. A painting is art. Turn on the chandelier.",plant:"No. A plant needs water, not electricity. Turn on the chandelier."}},
 {t:"choose",sam:"Have you ever met my mother's sister?",q:"What do you answer?",o:[
  C("Yes, I have met her two times."),
  C("Yes, I have meet her.","Almost. After have, use the participle: met."),
  C("Yes, I meeted her.","No. Meeted is not a word. Say: I have met her.")]},
 {t:"choose",sam:"Do you usually drink tea or coffee?",q:"What do you answer?",o:[
  C("I usually drink coffee, but today I'm drinking tea."),
  C("I usually drinking coffee.","Almost. For habits, say: I usually drink."),
  C("I usually drank coffee tomorrow.","No. For habits, use the simple present: I usually drink.")]}]},
{title:"Anniversary dinner",intro:"Today is your anniversary! You are cooking a special dinner for your partner.",end:"Happy anniversary! Your partner says: This is the best dinner ever!",steps:[
 {t:"choose",card:DN_MENU,q:"Read the menu. What is the dessert?",o:[
  C("The dessert is fruit from the fruit bowl."),
  C("The dessert was fruit from the fruit bowl.","Almost. You read the menu now: The dessert is fruit."),
  C("The dessert are fruit from the fruit bowl.","Almost. One dessert: The dessert is.")]},
 {t:"choose",card:DN_MENU,q:"What is the drink?",o:[
  C("The drink is red wine."),
  C("The drink was red wine.","Almost. You read the menu now: The drink is red wine."),
  C("The drink being red wine.","Almost. Say: The drink is red wine.")]},
 {t:"tap",q:"Make it romantic. Tap the candles, then tap the flowers.",a:["candles","flowers"]},
 {t:"choose",sam:"Have you opened the wine?",q:"What do you answer?",o:[
  C("Yes, I have opened it. Here is your glass."),
  C("Yes, I have open it.","Almost. After have, use the participle: opened."),
  C("Yes, I will opened it.","No. Say: Yes, I have opened it.")]},
 {t:"choose",sam:"Do you remember our first dinner together?",q:"What do you answer?",o:[
  C("Of course. We ate lomo saltado and we danced marinera."),
  C("Of course. We eat lomo saltado and dance.","Almost. It was in the past: we ate and we danced."),
  C("Of course. We will eat lomo saltado.","No. The first dinner was in the past: we ate.")]},
 {t:"choose",q:"Make a toast to your partner. What do you say?",o:[
  C("To you, my love! Happy anniversary!"),
  C("To the knife! Happy anniversary!","Ha ha! No. Make a toast to your partner."),
  C("Happy anniversary yesterday!","No. Say: To you, my love! Happy anniversary!")]}]}];
const DN_LQ=[
{s:"The fork goes on the left of the plate.",q:"Where does the fork go?",o:["On the left of the plate.","On the right of the plate.","In the glass."],k:"forks"},
{s:"My partner has lit the candles.",q:"What has your partner done?",o:["Lit the candles.","Opened the wine.","Made tea."],k:"candles"},
{s:"On Sunday I will drink tea with my partner's mother.",q:"What will the person drink on Sunday?",o:["Tea.","Wine.","Coffee."],k:"teapot"},
{s:"Could you pass the salt, please?",q:"What does the person want?",o:["The salt.","The bread.","The wine."],k:"salt and pepper"},
{s:"I put the fruit bowl on the sideboard.",q:"Where did the person put the fruit bowl?",o:["On the sideboard.","On the table.","On the chair."],k:"fruit bowl"},
{s:"The painting is above the sideboard.",q:"Where is the painting?",o:["Above the sideboard.","Next to the window.","Under the table."],k:"painting"},
{s:"There are four chairs at the table.",q:"How many chairs are there?",o:["Four.","Two.","Six."],k:"chair"},
{s:"I'm going to pour water from the pitcher.",q:"What is the person going to do?",o:["Pour water.","Cut the bread.","Light the candles."],k:"pitcher"},
{s:"The flowers are in a glass vase.",q:"Where are the flowers?",o:["In a glass vase.","In the bread basket.","On the chair."],k:"vase"},
{s:"The bread basket is next to the salad.",q:"Where is the bread basket?",o:["Next to the salad.","On the sideboard.","Under the chair."],k:"bread basket"},
{s:"I have already folded the napkins.",q:"Did the person fold the napkins?",o:["Yes, already.","Not yet.","Tomorrow."],k:"napkin"},
{s:"We were eating dinner when Pat called.",q:"What were they doing?",o:["Eating dinner.","Watching TV.","Sleeping."],k:"table"}];
const DN_SQ=[
{s:"Put the fork on the left.",k:"forks"},{s:"Could you pass the salt, please?",k:"salt and pepper"},{s:"I have set the table.",k:"table"},
{s:"Pour water into the glass.",k:"water glass"},{s:"I'm going to light the candles.",k:"candles"},{s:"Where is the bread basket?",k:"bread basket"},
{s:"Put the flowers in the vase.",k:"vase"},{s:"We were eating dinner.",k:"plate"},{s:"I will make tea on Sunday.",k:"teapot"},
{s:"Clean your mouth with a napkin.",k:"napkin"},{s:"Happy anniversary, my love!",k:"wine glasses"},{s:"My partner loves a beautiful table.",k:"placemat"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"In the vase":"En el florero",
"Sit on a chair at the table.":"Siéntate en una silla a la mesa.",
"Where do you eat dinner?":"¿Dónde cenas?",
"At the table":"En la mesa",
"On the sideboard":"En el aparador",
"At the window":"En la ventana",
"Put the plate on the placemat.":"Pon el plato sobre el individual.",
"What do you put under the plate?":"¿Qué pones debajo del plato?",
"Put the fork on the left and the knife on the right.":"Pon el tenedor a la izquierda y el cuchillo a la derecha.",
"What do you use to cut the meat?":"¿Qué usas para cortar la carne?",
"Tap the spoon.":"Toca la cuchara.",
"Eat the soup from the bowl with a spoon.":"Come la sopa del tazón con una cuchara.",
"What do you use to eat soup?":"¿Qué usas para tomar sopa?",
"Clean your mouth with a napkin.":"Límpiate la boca con una servilleta.",
"What do you use to clean your mouth?":"¿Qué usas para limpiarte la boca?",
"Put the fork on the left and the knife on the right":"Pon el tenedor a la izquierda y el cuchillo a la derecha",
"Pour the red wine into the wine glasses.":"Sirve el vino tinto en las copas.",
"What do you drink wine from?":"¿En qué tomas vino?",
"A wine glass":"Una copa",
"A bowl":"Un tazón",
"A pitcher":"Una jarra",
"Pour water from the pitcher into the water glass.":"Sirve agua de la jarra en el vaso para agua.",
"What has the water for the table?":"¿Qué tiene el agua para la mesa?",
"Take some bread from the bread basket and add butter.":"Saca pan de la panera y ponle mantequilla.",
"Where is the bread?":"¿Dónde está el pan?",
"In the bread basket":"En la panera",
"In the fruit bowl":"En el frutero",
"In the bowl":"En el tazón",
"Could you pass the salt and pepper, please?":"¿Me pasas la sal y la pimienta, por favor?",
"What do you add to make the food tasty?":"¿Qué agregas para que la comida tenga sabor?",
"Put the flowers in the vase with water.":"Pon las flores en el florero con agua.",
"Where do you put the flowers?":"¿Dónde pones las flores?",
"In the pitcher":"En la jarra",
"In the teapot":"En la tetera",
"Tap the candles.":"Toca las velas.",
"Light the candles for a special dinner.":"Enciende las velas para una cena especial.",
"What do you light for a special dinner?":"¿Qué enciendes para una cena especial?",
"Make tea in the teapot and serve it in the cups.":"Prepara té en la tetera y sírvelo en las tazas.",
"What do you serve tea in?":"¿En qué sirves el té?",
"In cups":"En tazas",
"In wine glasses":"En copas",
"In a bowl":"En un tazón",
"Turn on the chandelier above the table.":"Prende el candelabro que está sobre la mesa.",
"What light hangs above the table?":"¿Qué luz cuelga sobre la mesa?",
"Pour water from the pitcher into the glass":"Sirve agua de la jarra en el vaso",
"On the table":"En la mesa"});

SCENES.dining={name:"Dining room",img:"dining.jpg",W:1448,H:1086,K:DN_K,L2:DN_L2,L3:DN_L3,LQ:DN_LQ,SQ:DN_SQ,TB:DN_TB,SING:DN_SING,l3t:"Dinner time with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["dining"]={
"0.0":[["present_simple", "\"Where does the fork go?\" está en presente simple (does + go). Respuesta: The fork goes... Con una cosa (it) el verbo lleva -es: goes."], ["error", "Con it (the fork) el verbo en presente lleva -s o -es: goes."], ["present_continuous", "Is going es presente continuo: algo que pasa ahora. Para una regla de siempre se usa presente simple: The fork goes."]],
"0.2":[["present_continuous", "\"What are you doing?\" pregunta por ahora: I'm + folding."], ["error", "Folded es pasado y tomorrow es futuro. Y la pregunta es sobre ahora."], ["error", "Yesterday pide pasado y la pregunta es sobre ahora. Para ahora: I'm folding."]],
"0.4":[["present_perfect", "\"Have you put...?\" es presente perfecto. Put no cambia: I have put them... Them reemplaza a the wine glasses."], ["error", "Putted no existe. El participio de put es put."], ["error", "Falta el auxiliar. Putting sin am no forma un tiempo. Aquí: I have put them."]],
"0.5":[["be_present", "It's (it is) + lugar. It reemplaza a the bread basket."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Con it se usa is, no are."]],
"1.0":[["can", "Could you + verbo en forma base + please? es la forma más educada de pedir algo. Could es más formal que can."], ["imperative", "Es un imperativo bien formado (Give me...), pero suena grosero en la mesa."], ["past_simple", "Passed es pasado correcto, pero no pide la sal: dice que ya la pasaste."]],
"1.2":[["past_simple", "\"Who made...?\" está en pasado. Make es irregular: made. Luego bought (buy, bought) también es pasado, con this morning, que ya pasó."], ["error", "Yesterday pide pasado: made. Make es la forma base."], ["error", "Will va con forma base (will make), nunca con made. Y la ensalada ya está hecha."]],
"1.3":[["there_is", "Here is + una cosa (the bread basket) sirve para entregar algo."], ["error", "Con una sola cosa se usa is: Here is."], ["error", "Here was es pasado. Para entregar algo ahora: Here is."]],
"1.5":[["past_continuous", "\"What were you talking about when I came back?\" pide pasado continuo: We were + talking. Con we se usa were."], ["error", "Are talking es presente y yesterday es pasado. Para el pasado: we were talking."], ["error", "Con we se usa were, no was."]],
"2.0":[["going_to", "La pregunta usa going to (What are you going to prepare?). Respuesta: I'm going to + make."], ["error", "Made es pasado y next week es futuro. No combinan."], ["error", "Am + make no existe. Falta going to: I'm going to make."]],
"2.2":[["future_will", "\"Will you put...?\" usa will. Respuesta: I will bring... Will + verbo en forma base."], ["error", "Brought es pasado y next Sunday es futuro. No combinan."], ["error", "Después de will va la forma base, no -ing: will bring."]],
"2.4":[["present_perfect", "\"Have you ever met...?\" pregunta por experiencias. Meet es irregular: meet, met, met. Two times dice cuántas veces."], ["error", "Después de have va el participio: met, no meet."], ["error", "Meeted no existe. El pasado y el participio de meet son met."]],
"2.5":[["present_simple", "Usually indica un hábito: presente simple (I usually drink). Today + presente continuo (I'm drinking) muestra algo distinto que pasa hoy."], ["error", "Usually va con presente simple: I usually drink. Drinking sin am no forma un tiempo."], ["error", "Drank es pasado y tomorrow es futuro. Para un hábito: I usually drink."]],
"3.0":[["be_present", "\"What is the dessert?\" Respuesta con to be en presente: The dessert is + comida."], ["be_past", "Was es pasado. La pregunta usa is: The dessert is."], ["error", "The dessert es singular: va con is, no con are."]],
"3.1":[["be_present", "\"What is the drink?\" Respuesta con to be en presente: The drink is red wine. En inglés el adjetivo va antes: red wine."], ["be_past", "Was es pasado. La pregunta usa is: The drink is."], ["error", "Being sin is no forma un verbo: The drink is."]],
"3.3":[["present_perfect", "\"Have you opened...?\" es presente perfecto: I have + opened. Luego Here is your glass entrega la copa."], ["error", "Después de have va el participio: opened, no open."], ["error", "Will va con forma base (will open), nunca con -ed. Y la pregunta pide have + participio."]],
"3.4":[["past_simple", "La primera cena ya pasó, así que va en pasado simple: We ate (eat, ate) and we danced (dance, danced)."], ["error", "Eat y dance están en presente, pero la primera cena fue en el pasado."], ["future_will", "Will eat está bien formado, pero es futuro. La primera cena ya pasó."]],
"3.5":[["no_verb", "Un brindis: To + persona! Happy anniversary! No necesita verbo."], ["no_verb", "La forma del brindis está bien, pero se brinda por tu pareja, no por un cuchillo."], ["error", "Yesterday no va en un brindis de hoy. El aniversario es hoy."]]};
