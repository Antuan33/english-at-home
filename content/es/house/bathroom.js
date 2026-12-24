/* English at Home · content (help language: Spanish) · house · bathroom
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 7: bathroom ---------- */
const BA_K=[
["bathtub","a bathtub",[0,683,318,400]],["shower","a shower",[30,110,245,570]],["shower curtain","a shower curtain",[272,110,112,705]],["sink","a sink",[688,528,175,26]],
["faucet","a faucet",[716,465,118,63]],["mirror","a mirror",[624,165,305,290]],["medicine cabinet","a medicine cabinet",[412,155,186,240]],["toilet","a toilet",[1172,512,188,335]],
["toilet paper","toilet paper",[1365,553,62,58]],["towels","towels",[1228,250,140,190]],["bath mat","a bath mat",[490,862,557,140]],["soap","soap",[622,503,68,34]],
["shampoo","shampoo",[180,288,32,78]],["sponge","a sponge",[165,415,50,30]],["toothbrushes","toothbrushes",[868,450,44,38]],["cup","a cup",[873,488,36,50]],
["toothpaste","toothpaste",[935,483,85,32]],["hair dryer","a hair dryer",[460,485,152,65]],["comb","a comb",[530,374,42,56]],["razor","a razor",[544,280,27,62]],
["shaving cream","shaving cream",[486,358,34,72]],["cotton swabs","cotton swabs",[488,282,50,58]],["lotion","lotion",[498,188,42,70]],["scale","a scale",[1146,883,196,82]],
["laundry hamper","a laundry hamper",[349,598,142,240]],["trash can","a trash can",[1072,668,92,163]],["plant","a plant",[1022,292,145,130]],["window","a window",[962,96,236,330]],
["lights","lights",[655,68,238,82]],["drawers","drawers",[502,578,138,225]]];
const BA_SING={towels:"a towel",toothbrushes:"a toothbrush",lights:"a light",drawers:"a drawer",soap:"a bar of soap","cotton swabs":"a cotton swab","toilet paper":"a roll of toilet paper"};
const BA_TB={bathtub:[0,683,318,320],shower:[30,110,245,300],"shower curtain":[272,110,112,300],sink:[680,470,190,110],"bath mat":[490,862,300,140],soap:[605,470,100,100],shampoo:[146,277,100,100],sponge:[140,380,100,100],toothbrushes:[840,440,100,100],cup:[841,463,100,100],toothpaste:[927,449,100,100],comb:[501,352,100,100],razor:[507,261,100,100],"shaving cream":[453,344,100,100],"cotton swabs":[463,261,100,100],lotion:[469,173,100,100],"toilet paper":[1346,532,100,100],"medicine cabinet":[412,155,186,295]};
const BA_L2=[
{t:"learn",o:["toothbrushes","toothpaste"],s:"Brush your teeth with a toothbrush and toothpaste."},
{t:"mc",q:"What do you use to brush your teeth?",a:"toothbrushes",x:["comb","razor"]},
{t:"learn",o:["sink","faucet"],s:"Turn on the faucet and wash your hands in the sink."},
{t:"mc",q:"Where do you wash your hands?",a:"sink",x:["bathtub","trash can"],lab:{sink:"In the sink",bathtub:"In the bathtub","trash can":"In the trash can"}},
{t:"learn",o:["soap"],s:"Wash your hands with soap."},
{t:"mc",q:"What do you use to wash your hands?",a:"soap",x:["lotion","toothpaste"]},
{t:"tap",q:"Tap the mirror.",a:"mirror"},
{t:"learn",o:["mirror","comb"],s:"Look in the mirror and comb your hair."},
{t:"mc",q:"What do you use to comb your hair?",a:"comb",x:["sponge","cup"]},
{t:"learn",o:["razor","shaving cream"],s:"Put on shaving cream and shave with the razor."},
{t:"mc",q:"What do you use to shave?",a:"razor",x:["hair dryer","comb"]},
{t:"order",s:"Brush your teeth with a toothbrush and toothpaste"},
{t:"learn",o:["shower","shampoo"],s:"Take a shower and wash your hair with shampoo."},
{t:"mc",q:"What do you use to wash your hair?",a:"shampoo",x:["shaving cream","lotion"]},
{t:"learn",o:["bathtub","sponge"],s:"Take a bath in the bathtub with a sponge."},
{t:"mc",q:"Where do you take a bath?",a:"bathtub",x:["sink","laundry hamper"],lab:{bathtub:"In the bathtub",sink:"In the sink","laundry hamper":"In the laundry hamper"}},
{t:"learn",o:["towels"],s:"Dry your body with a towel."},
{t:"mc",q:"What do you use to dry your body?",a:"towels",x:["bath mat","shower curtain"]},
{t:"type",a:"soap"},
{t:"learn",o:["hair dryer"],s:"Dry your hair with the hair dryer."},
{t:"mc",q:"What do you use to dry your hair?",a:"hair dryer",x:["razor","scale"]},
{t:"learn",o:["laundry hamper"],s:"Put the dirty towels in the laundry hamper."},
{t:"mc",q:"Where do you put the dirty towels?",a:"laundry hamper",x:["medicine cabinet","drawers"],lab:{"laundry hamper":"In the laundry hamper","medicine cabinet":"In the medicine cabinet",drawers:"In the drawers"}},
{t:"tap",q:"Tap the scale.",a:"scale"},
{t:"learn",o:["scale"],s:"Stand on the scale to know your weight."},
{t:"mc",q:"What tells you your weight?",a:"scale",x:["mirror","cup"]},
{t:"learn",o:["medicine cabinet"],s:"Keep the cotton swabs and the razor in the medicine cabinet."},
{t:"mc",q:"Where do you keep the razor?",a:"medicine cabinet",x:["bathtub","trash can"],lab:{"medicine cabinet":"In the medicine cabinet",bathtub:"In the bathtub","trash can":"In the trash can"}},
{t:"learn",o:["shower curtain"],s:"Close the shower curtain before you take a shower."},
{t:"mc",q:"What do you close before you take a shower?",a:"shower curtain",x:["window","drawers"]},
{t:"order",s:"Put the dirty towels in the laundry hamper"},
{t:"type",a:"towels"}];
const SHOP_LIST={title:"BATHROOM SHOPPING LIST",lines:["toilet paper","toothpaste","shampoo","soap"]};
const BA_L3=[
{title:"Good morning, bathroom!",intro:"It's seven in the morning. Time to get ready for the day!",end:"You look great! You are ready for the day.",steps:[
 {t:"choose",sam:"What do you do first every morning?",q:"What do you answer?",o:[
  C("I brush my teeth and wash my face."),
  C("I brushing my teeth.","Almost. For habits, use the simple present: I brush my teeth."),
  C("I brushed my teeth tomorrow.","No. For every morning, say: I brush my teeth.")]},
 {t:"tap",q:"Find the toothbrushes and the toothpaste.",a:["toothbrushes","toothpaste"]},
 {t:"choose",sam:"What are you doing?",q:"You are shaving right now. What do you answer?",o:[
  C("I'm shaving with my razor."),
  C("I shaved with my razor tomorrow.","No. Your partner asks about now: I'm shaving."),
  C("I shave with my razor yesterday.","No. For now, use the -ing form: I'm shaving.")]},
 {t:"fill",q:"Before you shave, put on ___.",a:"shaving cream",x:{toothpaste:"No! Toothpaste is for your teeth. Use shaving cream.",lotion:"Almost, but lotion is for your skin after the shower. Use shaving cream."}},
 {t:"choose",sam:"Have you taken a shower?",q:"What do you answer?",o:[
  C("Yes, I have taken a shower."),
  C("Yes, I have take a shower.","Almost. After have, use the participle: taken."),
  C("Yes, I taked a shower.","No. Taked is not a word. Say: I have taken a shower.")]},
 {t:"choose",img:true,sam:"Where is the comb?",q:"Look at the bathroom. What do you answer?",o:[
  C("It's in the medicine cabinet, next to the shaving cream."),
  C("It was in the medicine cabinet, next to the shaving cream.","Almost. Where is it now? It's in the medicine cabinet."),
  C("It are in the medicine cabinet, next to the shaving cream.","Almost. With it, use is: It's.")]}]},
{title:"Clean the bathroom",intro:"Your partner opened the bathroom door and said: Who left the towels on the floor?",end:"The bathroom is clean and shiny. Your partner is very happy!",steps:[
 {t:"choose",q:"There are dirty towels on the floor. What should you do?",o:[
  C("Put them in the laundry hamper."),
  C("Put them in the laundry hamper yesterday.","No. Yesterday is past. It's an instruction for now: Put them in the laundry hamper."),
  C("Putting them in the laundry hamper.","Almost. For an instruction, use the base verb: Put them.")]},
 {t:"tap",q:"Tap the towels, then tap the laundry hamper.",a:["towels","laundry hamper"]},
 {t:"choose",sam:"What were you doing when I called you?",q:"What do you answer?",o:[
  C("I was cleaning the bathtub."),
  C("I am cleaning the bathtub yesterday.","No. Your partner asks about the past: I was cleaning."),
  C("I were cleaning the bathtub.","Almost. With I, use was: I was cleaning.")]},
 {t:"choose",sam:"Did you clean the mirror?",q:"What do you answer?",o:[
  C("Yes, I cleaned it this morning."),
  C("Yes, I clean it yesterday.","Almost. Yesterday is past: I cleaned it."),
  C("Yes, I will clean it yesterday.","No. Say: Yes, I cleaned it this morning.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I picked up the towels.","Then, I cleaned the sink and the mirror.","Now, I am cleaning the toilet.","Later, I will take out the trash can."]},
 {t:"choose",img:true,sam:"Where is the trash can?",q:"Look at the bathroom. What do you answer?",o:[
  C("It's next to the toilet."),
  C("It was next to the toilet.","Almost. Where is it now? It's next to the toilet."),
  C("It being next to the toilet.","Almost. Say: It's next to the toilet.")]}]},
{title:"A relaxing bath",intro:"Your partner practiced marinera for two hours. Now your partner is tired and wants to relax.",end:"Your partner feels relaxed and happy. Good night!",steps:[
 {t:"choose",sam:"I'm so tired! What should I do?",q:"What do you answer?",o:[
  C("You should take a hot bath in the bathtub."),
  C("You should took a hot bath in the bathtub.","Almost. After should, use the base verb: You should take."),
  C("You should taking a hot bath in the bathtub.","Almost. After should, use the base verb: You should take.")]},
 {t:"choose",sam:"What are you going to do while I take a bath?",q:"What do you answer?",o:[
  C("I'm going to prepare a clean towel for you."),
  C("I prepared a clean towel tomorrow.","No. That is in the future: I'm going to prepare."),
  C("I am prepare a towel.","Almost. Say: I'm going to prepare a clean towel.")]},
 {t:"tap",q:"Find the sponge.",a:["sponge"]},
 {t:"fill",q:"After the bath, your partner's hair is wet. Use the ___.",a:"hair dryer",x:{razor:"No! A razor is for shaving. Use the hair dryer.",sponge:"No. A sponge is wet. Use the hair dryer."}},
 {t:"choose",sam:"Have you ever taken a bath with flowers?",q:"What do you answer?",o:[
  C("No, I have never taken a bath with flowers."),
  C("No, I have never take a bath with flowers.","Almost. After have, use the participle: taken."),
  C("No, I never will took a bath.","No. Say: I have never taken a bath with flowers.")]},
 {t:"choose",sam:"Will you dance marinera with me tomorrow?",q:"What do you answer?",o:[
  C("Yes, I will dance with you tomorrow."),
  C("Yes, I danced with you tomorrow.","No. Tomorrow is the future: I will dance."),
  C("Yes, I dance with you yesterday.","No. Say: I will dance with you tomorrow.")]}]},
{title:"The shopping list",intro:"Look! Your partner left a shopping list on the mirror.",end:"Great! The bathroom has everything we need.",steps:[
 {t:"choose",card:SHOP_LIST,q:"Read the list. What is the first thing to buy?",o:[
  C("The first thing to buy is toilet paper."),
  C("The first thing to buy was toilet paper.","Almost. You read the list now: The first thing is toilet paper."),
  C("The first thing to buy are toilet paper.","Almost. One thing: The first thing is.")]},
 {t:"choose",card:SHOP_LIST,q:"What do you need to wash your hair?",o:[
  C("I need shampoo to wash my hair."),
  C("I needs shampoo to wash my hair.","Almost. With I, no -s: I need."),
  C("I needed shampoo to wash my hair yesterday.","Almost. The question is about always: I need shampoo.")]},
 {t:"choose",sam:"Have you bought the toothpaste?",q:"What do you answer?",o:[
  C("Yes, I have bought it. It's next to the cup."),
  C("Yes, I have buy it.","Almost. After have, use the participle: bought."),
  C("Yes, I buyed it.","No. Buyed is not a word. The past of buy is bought.")]},
 {t:"tap",q:"Put the new soap in its place. Tap the soap, then tap the sink.",a:["soap","sink"]},
 {t:"choose",sam:"Where did you put the new shampoo?",q:"What do you answer?",o:[
  C("I put it in the shower, next to the sponge."),
  C("I putted it in the shower.","No. Putted is not a word. The past of put is put."),
  C("I will put it in the shower, next to the sponge.","Almost. It already happened (did): I put it in the shower.")]},
 {t:"choose",sam:"Do we need more toilet paper?",q:"What do you answer?",o:[
  C("No, we don't. I have already bought it."),
  C("No, we doesn't.","Almost. With we, use don't: we don't."),
  C("No, we will bought it yesterday.","No. Say: I have already bought it.")]}]}];
const BA_LQ=[
{s:"The towels are next to the window.",q:"Where are the towels?",o:["Next to the window.","In the bathtub.","Under the sink."],k:"towels"},
{s:"My partner has cleaned the mirror.",q:"What has your partner cleaned?",o:["The mirror.","The bathtub.","The toilet."],k:"mirror"},
{s:"Tomorrow I will buy toilet paper.",q:"What will the person buy tomorrow?",o:["Toilet paper.","Shampoo.","A towel."],k:"toilet paper"},
{s:"Please put the dirty towels in the laundry hamper.",q:"Where should the dirty towels go?",o:["In the laundry hamper.","In the sink.","In the drawers."],k:"laundry hamper"},
{s:"I left the hair dryer on the counter.",q:"Where did the person leave the hair dryer?",o:["On the counter.","In the bathtub.","On the scale."],k:"hair dryer"},
{s:"The medicine cabinet is next to the mirror.",q:"Where is the medicine cabinet?",o:["Next to the mirror.","Above the toilet.","In the shower."],k:"medicine cabinet"},
{s:"There are two toothbrushes in the cup.",q:"How many toothbrushes are there?",o:["Two.","Three.","One."],k:"toothbrushes"},
{s:"I'm going to take a shower.",q:"What is the person going to do?",o:["Take a shower.","Take a bath.","Wash the car."],k:"shower"},
{s:"Wash your hands with soap and water.",q:"What do you wash your hands with?",o:["Soap and water.","Shampoo.","Lotion."],k:"soap"},
{s:"The scale is next to the toilet.",q:"Where is the scale?",o:["Next to the toilet.","In the shower.","Under the sink."],k:"scale"},
{s:"I have already brushed my teeth.",q:"Did the person brush their teeth?",o:["Yes, already.","Not yet.","Tomorrow."],k:"toothbrushes"},
{s:"I was shaving when the phone rang.",q:"What was the person doing?",o:["Shaving.","Taking a bath.","Cleaning the mirror."],k:"razor"}];
const BA_SQ=[
{s:"I brush my teeth every morning.",k:"toothbrushes"},{s:"Wash your hands with soap.",k:"soap"},{s:"I have taken a shower.",k:"shower"},
{s:"Put the dirty towels in the laundry hamper.",k:"laundry hamper"},{s:"I'm going to take a bath.",k:"bathtub"},{s:"Where is my comb?",k:"comb"},
{s:"Turn off the faucet, please.",k:"faucet"},{s:"I was shaving with my razor.",k:"razor"},{s:"I will buy toilet paper tomorrow.",k:"toilet paper"},
{s:"Dry your hair with the hair dryer.",k:"hair dryer"},{s:"Close the shower curtain.",k:"shower curtain"},{s:"My partner loves a clean bathroom.",k:"mirror"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"in the sink":"en el lavaplatos",
"In the trash can":"En el basurero",
"In the drawers":"En los cajones",
"Brush your teeth with a toothbrush and toothpaste.":"Lávate los dientes con un cepillo y pasta de dientes.",
"What do you use to brush your teeth?":"¿Qué usas para lavarte los dientes?",
"Turn on the faucet and wash your hands in the sink.":"Abre el grifo y lávate las manos en el lavamanos.",
"Where do you wash your hands?":"¿Dónde te lavas las manos?",
"In the sink":"En el lavamanos",
"In the bathtub":"En la tina",
"Wash your hands with soap.":"Lávate las manos con jabón.",
"What do you use to wash your hands?":"¿Qué usas para lavarte las manos?",
"Tap the mirror.":"Toca el espejo.",
"Look in the mirror and comb your hair.":"Mírate en el espejo y péinate.",
"What do you use to comb your hair?":"¿Qué usas para peinarte?",
"Put on shaving cream and shave with the razor.":"Ponte crema de afeitar y aféitate con la rasuradora.",
"What do you use to shave?":"¿Qué usas para afeitarte?",
"Brush your teeth with a toothbrush and toothpaste":"Lávate los dientes con un cepillo y pasta de dientes",
"Take a shower and wash your hair with shampoo.":"Dúchate y lávate el pelo con champú.",
"What do you use to wash your hair?":"¿Qué usas para lavarte el pelo?",
"Take a bath in the bathtub with a sponge.":"Báñate en la tina con una esponja.",
"Where do you take a bath?":"¿Dónde te bañas en tina?",
"In the laundry hamper":"En el cesto de ropa sucia",
"Dry your body with a towel.":"Sécate el cuerpo con una toalla.",
"What do you use to dry your body?":"¿Qué usas para secarte el cuerpo?",
"Dry your hair with the hair dryer.":"Sécate el pelo con la secadora.",
"What do you use to dry your hair?":"¿Qué usas para secarte el pelo?",
"Put the dirty towels in the laundry hamper.":"Pon las toallas sucias en el cesto de ropa sucia.",
"Where do you put the dirty towels?":"¿Dónde pones las toallas sucias?",
"In the medicine cabinet":"En el botiquín del baño",
"Tap the scale.":"Toca la balanza.",
"Stand on the scale to know your weight.":"Párate en la balanza para saber tu peso.",
"What tells you your weight?":"¿Qué te dice tu peso?",
"Keep the cotton swabs and the razor in the medicine cabinet.":"Guarda los hisopos y la rasuradora en el botiquín del baño.",
"Where do you keep the razor?":"¿Dónde guardas la rasuradora?",
"Close the shower curtain before you take a shower.":"Cierra la cortina de baño antes de ducharte.",
"What do you close before you take a shower?":"¿Qué cierras antes de ducharte?",
"Put the dirty towels in the laundry hamper":"Pon las toallas sucias en el cesto de ropa sucia"});

SCENES.bathroom={name:"Bathroom",img:"bathroom.jpg",W:1448,H:1086,K:BA_K,L2:BA_L2,L3:BA_L3,LQ:BA_LQ,SQ:BA_SQ,TB:BA_TB,SING:BA_SING,l3t:"A clean bathroom with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["bathroom"]={
"0.0":[["present_simple", "Every morning indica rutina: presente simple. I brush... and wash... Con I los verbos no llevan -s."], ["error", "Falta am: sería I am brushing. Pero para una rutina se usa presente simple: I brush."], ["error", "Brushed es pasado y tomorrow es futuro. Para una rutina se usa presente simple."]],
"0.2":[["present_continuous", "\"What are you doing?\" pregunta por ahora mismo. I'm + shaving (shave pierde la e)."], ["error", "Shaved es pasado y tomorrow es futuro. Y la pregunta es sobre ahora."], ["error", "Yesterday pide pasado y la pregunta es sobre ahora. Para ahora: I'm shaving."]],
"0.4":[["present_perfect", "\"Have you taken...?\" es presente perfecto. Take es irregular: take, took, taken."], ["error", "Después de have va el participio: taken, no take."], ["error", "Taked no existe. El pasado de take es took y el participio es taken."]],
"0.5":[["be_present", "Para decir dónde está algo: It's (it is) + lugar. It reemplaza a the comb."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Con it se usa is, no are."]],
"1.0":[["imperative", "\"What should you do?\" se responde en imperativo: Put them in the laundry hamper. Them reemplaza a the towels."], ["error", "Yesterday no va con una instrucción para ahora. Imperativo: Put them in the laundry hamper."], ["error", "Con -ing no se dan instrucciones. Imperativo: Put them."]],
"1.2":[["past_continuous", "\"What were you doing when I called?\" pide pasado continuo: I was + cleaning."], ["error", "Am cleaning es presente y yesterday es pasado. Para el pasado: I was cleaning."], ["error", "Con I se usa was, no were."]],
"1.3":[["past_simple", "\"Did you clean...?\" está en pasado simple. Respuesta: I cleaned it this morning (clean es regular: cleaned). This morning ya pasó."], ["error", "Yesterday pide pasado: cleaned. Clean es la forma base."], ["error", "Will clean es futuro y yesterday es pasado. No combinan."]],
"1.5":[["be_present", "It's (it is) + lugar. Next to significa \"al lado de\"."], ["be_past", "Was es pasado. La pregunta usa is (ahora): It's."], ["error", "Being sin is no forma un verbo. Se dice It's."]],
"2.0":[["should", "\"What should I do?\" pide un consejo. Respuesta: You should + verbo en forma base (take)."], ["error", "Después de should va la forma base: take. Took es pasado."], ["error", "Después de should va la forma base, no -ing: take."]],
"2.1":[["going_to", "La pregunta usa going to (What are you going to do?). Respuesta: I'm going to + prepare. While I take a bath va en presente simple aunque sea futuro: después de while y when se usa presente."], ["error", "Prepared es pasado y tomorrow es futuro. No combinan."], ["error", "Am + prepare no existe. Falta going to: I'm going to prepare."]],
"2.4":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias: I have never + taken (take, took, taken)."], ["error", "Después de have va el participio: taken, no take."], ["error", "Will va con forma base (will take), nunca con took. Para experiencias: I have never taken."]],
"2.5":[["future_will", "\"Will you dance...?\" usa will. Respuesta: I will dance... tomorrow. Will + verbo en forma base."], ["error", "Danced es pasado y tomorrow es futuro. No combinan."], ["error", "Yesterday es pasado y la pregunta es sobre mañana. Además, con yesterday el verbo iría en pasado (danced)."]],
"3.0":[["be_present", "\"What is the first thing to buy?\" Respuesta con to be en presente: The first thing to buy is toilet paper."], ["be_past", "Was es pasado. La pregunta usa is (ahora): is."], ["error", "The first thing es singular: va con is, no con are."]],
"3.1":[["want_need", "\"What do you need...?\" está en presente simple. Respuesta: I need + cosa. Con I el verbo no lleva -s."], ["error", "Con I el verbo no lleva -s: I need."], ["past_simple", "Needed y yesterday son pasado. La pregunta usa do (presente): I need."]],
"3.2":[["present_perfect", "\"Have you bought...?\" es presente perfecto: I have bought it (buy, bought, bought). Luego It's next to the cup dice dónde está ahora."], ["error", "Después de have va el participio: bought, no buy."], ["error", "Buyed no existe. Buy es irregular: bought."]],
"3.4":[["past_simple", "\"Where did you put...?\" está en pasado. Put no cambia: I put it... It reemplaza a the shampoo."], ["error", "Putted no existe. Put es igual en presente, pasado y participio."], ["future_will", "Will put es futuro. La pregunta usa did (pasado): I put it."]],
"3.5":[["short_answer", "\"Do we need...?\" se contesta con do: No, we don't. Luego I have already bought it es presente perfecto con already (ya): ya está hecho."], ["error", "Con we se usa don't. Doesn't solo va con he, she e it."], ["error", "Will va con la forma base (will buy), nunca con bought. Y yesterday es pasado."]]};
