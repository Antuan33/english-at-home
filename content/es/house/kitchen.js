/* English at Home · content (help language: Spanish) · house · kitchen
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
const KI_K=[
["refrigerator","a refrigerator",[1300,20,148,710]],["stove","a stove",[935,410,370,85]],["oven","an oven",[935,490,345,215]],["microwave","a microwave",[803,100,170,105]],
["toaster","a toaster",[733,320,125,90]],["coffee maker","a coffee maker",[627,263,100,140]],["blender","a blender",[532,233,85,168]],["kettle","a kettle",[1208,295,102,122]],
["frying pan","a frying pan",[1108,383,142,48]],["pot","a pot",[985,340,140,80]],["sink","a sink",[172,440,138,150]],["sponge","a sponge",[36,460,104,42]],
["spatula","a spatula",[1193,185,45,135]],["whisk","a whisk",[135,805,250,135]],["knife","a knife",[958,782,250,108]],["cutting board","a cutting board",[885,780,360,128]],
["plates","plates",[172,610,192,112]],["bowl","a bowl",[360,628,158,112]],["mug","a mug",[237,715,220,120]],["milk","milk",[740,483,90,182]],
["eggs","eggs",[502,690,172,100]],["bread","bread",[742,628,182,115]],["cheese","cheese",[820,720,96,62]],["salt","salt",[1075,617,60,165]],
["pepper","pepper",[1020,645,60,135]],["bananas","bananas",[478,510,108,140]],["apples","apples",[535,540,152,92]],["carrots","carrots",[1128,780,232,180]],
["tomato","a tomato",[1310,860,116,100]],["cookies","cookies",[1160,557,176,228]]];
const KI_SING={eggs:"an egg",plates:"a plate",bananas:"a banana",apples:"an apple",carrots:"a carrot",cookies:"a cookie"};
const KI_TB={refrigerator:[1310,180,138,180],whisk:[135,780,250,190],"cutting board":[885,700,360,250],carrots:[1128,740,250,250],"frying pan":[1108,330,142,142],spatula:[1160,180,110,150],salt:[1040,610,120,170],pepper:[995,630,110,150]};
const KI_L2=[
{t:"learn",o:["frying pan","eggs"],s:"Use the frying pan to fry the eggs."},
{t:"mc",q:"What do you use to fry eggs?",a:"frying pan",x:["kettle","bowl"]},
{t:"learn",o:["refrigerator","milk"],s:"The refrigerator keeps the milk cold."},
{t:"mc",q:"What keeps the milk cold?",a:"refrigerator",x:["oven","toaster"]},
{t:"learn",o:["oven","cookies"],s:"Bake the cookies in the oven."},
{t:"mc",q:"Where do you bake cookies?",a:"oven",x:["sink","mug"]},
{t:"tap",q:"Tap the oven.",a:"oven"},
{t:"learn",o:["toaster","bread"],s:"Put the bread in the toaster."},
{t:"mc",q:"What do you put in the toaster?",a:"bread",x:["eggs","milk"]},
{t:"learn",o:["kettle"],s:"Boil water in the kettle."},
{t:"mc",q:"What do you use to boil water?",a:"kettle",x:["cutting board","plates"]},
{t:"learn",o:["knife","cutting board","tomato"],s:"Cut the tomato with the knife on the cutting board."},
{t:"mc",q:"What do you use to cut the tomato?",a:"knife",x:["whisk","mug"]},
{t:"order",s:"Cut the tomato with the knife"},
{t:"learn",o:["whisk","bowl","eggs"],s:"Mix the eggs in the bowl with the whisk."},
{t:"mc",q:"What do you use to mix the eggs?",a:"whisk",x:["knife","toaster"]},
{t:"learn",o:["coffee maker","mug"],s:"Make coffee in the coffee maker. Pour it in the mug."},
{t:"mc",q:"Where do you pour the coffee?",a:"mug",x:["plates","sink"]},
{t:"tap",q:"Tap the coffee maker.",a:"coffee maker"},
{t:"learn",o:["sink","sponge","plates"],s:"Wash the plates in the sink with the sponge."},
{t:"mc",q:"What do you use to wash the plates?",a:"sponge",x:["cheese","bread"]},
{t:"type",a:"sponge"},
{t:"learn",o:["blender","bananas"],s:"Make a banana smoothie in the blender."},
{t:"mc",q:"What do you use to make a smoothie?",a:"blender",x:["pot","oven"]},
{t:"learn",o:["pot","stove","carrots"],s:"Cook the carrots in the pot on the stove."},
{t:"mc",q:"Where do you put the pot?",a:"stove",x:["refrigerator","sink"],lab:{stove:"on the stove",refrigerator:"in the refrigerator",sink:"in the sink"}},
{t:"learn",o:["microwave","milk"],s:"Heat the milk in the microwave."},
{t:"mc",q:"What do you use to heat the milk?",a:"microwave",x:["refrigerator","cutting board"]},
{t:"order",s:"Heat the milk in the microwave"},
{t:"type",a:"toaster"}];
const MILK_LABEL={title:"WHOLE MILK",lines:["1 gallon","Keep refrigerated","Best before: December 10"]};
const RECIPE={title:"BANANA SMOOTHIE (2 glasses)",lines:["2 bananas","1 apple","1 cup of milk","1. Cut the bananas and the apple.","2. Put the fruit and the milk in the blender.","3. Blend for one minute."]};
const KI_L3=[
{title:"Make an omelet",intro:"Good morning! I'm hungry. Can you make an omelet for breakfast?",end:"Thank you! This omelet is delicious.",steps:[
 {t:"choose",q:"You want to make an omelet. What should you do?",o:[
  C("Take the eggs and the frying pan, and fry the eggs."),
  C("Took the eggs and the frying pan, and fried the eggs.","Almost. For instructions, use the base verb: Take... and fry..."),
  C("Taking the eggs and the frying pan, and frying the eggs.","Almost. Instructions don't use -ing. Say: Take the eggs... and fry the eggs."),
  C("You will took the eggs and fry them.","No. After will, use the base verb. For instructions, say: Take the eggs and fry them.")]},
 {t:"fill",q:"First, I break the eggs into the ___.",a:"bowl",x:{mug:"No. We drink coffee from a mug. Break the eggs into the bowl.",sink:"No! The eggs go down the sink. Break them into the bowl."}},
 {t:"tap",q:"Now take the whisk and mix the eggs in the bowl.",a:["whisk","bowl"]},
 {t:"choose",sam:"Can I put cheese in the omelet?",q:"What do you answer?",o:[
  C("Yes, sure. The cheese is on the table, next to the bread."),
  C("Yes, sure. The cheese was on the table, next to the bread.","Almost. The cheese is there now: The cheese is on the table."),
  C("Yes, sure. The cheese being on the table, next to the bread.","Almost. Use is, not being: The cheese is on the table.")]},
 {t:"fill",q:"Put the frying pan on the ___ and turn it on.",a:"stove",x:{refrigerator:"No. The refrigerator is cold. We cook on the stove.",sink:"No. The sink is for washing. We cook on the stove."}},
 {t:"order",q:"Put the steps in order.",lines:["Break the eggs into the bowl.","Mix the eggs with the whisk.","Fry the eggs in the frying pan.","Put the omelet on a plate."]},
 {t:"choose",sam:"The omelet is ready! What do we need to eat it?",q:"What do you answer?",o:[
  C("We need two plates."),
  C("We needed two plates.","Almost. The omelet is ready now: We need two plates."),
  C("We needing two plates.","Almost. Say: We need two plates.")]}]},
{title:"Coffee and toast",intro:"Can you make coffee and toast for me, please?",end:"Mmm, this coffee is perfect. Thank you!",steps:[
 {t:"choose",q:"How do you make coffee?",o:[
  C("Put water and coffee in the coffee maker, and turn it on."),
  C("Put water and coffee in the coffee maker, and turned it on.","Almost. Both verbs are instructions: put... and turn it on."),
  C("Putting water and coffee in the coffee maker, and turning it on.","Almost. For instructions, use the base verb: Put... and turn...")]},
 {t:"choose",you:"How do you like your coffee?",sam:"With milk, please. No sugar.",q:"What does your partner want in the coffee?",o:[
  C("My partner wants milk in the coffee."),
  C("My partner want milk in the coffee.","Almost. With one person (my partner), add -s: My partner wants."),
  C("My partner is wanting milk in the coffee.","Almost. Want doesn't use -ing: My partner wants milk.")]},
 {t:"tap",q:"Take the mug and the milk.",a:["mug","milk"]},
 {t:"fill",q:"Put two slices of bread in the ___.",a:"toaster",x:{refrigerator:"No. The refrigerator keeps bread cold. The toaster makes toast.",sink:"No. Bread in the sink is wet bread! Use the toaster."}},
 {t:"choose",sam:"Can I have cheese on my toast?",q:"What do you answer?",o:[
  C("Sure. I'll cut the cheese with the knife."),
  C("Sure. I cut the cheese with the knife yesterday.","No. Your partner asks now. Offer help: I'll cut the cheese."),
  C("Sure. I'll cutting the cheese with the knife.","Almost. After will, use the base verb: I'll cut.")]},
 {t:"choose",sam:"Oh no, the milk is cold. Can you heat it?",q:"What do you answer?",o:[
  C("Yes. I'll heat the milk in the microwave."),
  C("Yes. I heated the milk in the microwave tomorrow.","No. Heated is past and tomorrow is future. Say: I'll heat the milk."),
  C("Yes. I heating the milk in the microwave.","Almost. Say: I'll heat the milk in the microwave.")]},
 {t:"choose",sam:"Thank you! What did you make for me?",q:"What do you answer?",o:[
  C("I made coffee with milk and toast with cheese."),
  C("I make coffee with milk and toast with cheese.","Almost. Your partner asks about the past (did): I made coffee."),
  C("I am making coffee with milk and toast with cheese.","Almost. It's finished. Use the past: I made coffee.")]}]},
{title:"Clean the kitchen",intro:"Breakfast was great. But now the kitchen is dirty. Let's clean up!",end:"The kitchen is clean. You are a great cook!",steps:[
 {t:"choose",q:"The plates are dirty. What should you do?",o:[
  C("Wash the plates in the sink with the sponge."),
  C("Washed the plates in the sink with the sponge.","Almost. For instructions, use the base verb: Wash the plates."),
  C("Washing the plates in the sink with the sponge.","Almost. For instructions, use the base verb: Wash the plates.")]},
 {t:"tap",q:"Put the frying pan in the sink. Tap the frying pan, then tap the sink.",a:["frying pan","sink"]},
 {t:"choose",sam:"Where do I put the milk?",q:"What do you answer?",o:[
  C("Put it in the refrigerator, please. Milk must stay cold."),
  C("Put it in the refrigerator, please. Milk must stays cold.","Almost. After must, use the base verb: must stay."),
  C("Put it in the refrigerator, please. Milk must staying cold.","Almost. After must, use the base verb: must stay.")]},
 {t:"fill",q:"Put the eggs, the cheese and the milk in the ___.",a:"refrigerator",x:{microwave:"No. The microwave heats food. The refrigerator keeps food cold.",blender:"No. The blender mixes food. Food stays fresh in the refrigerator."}},
 {t:"order",q:"Put the steps in order.",lines:["Put the food in the refrigerator.","Wash the plates with the sponge.","Wash the frying pan and the pot.","Put the clean plates on the shelf."]},
 {t:"choose",sam:"Thank you for your help! What did we do today?",q:"What do you answer?",o:[
  C("We washed the plates and we cleaned the kitchen."),
  C("We wash the plates and we clean the kitchen.","Almost. Your partner asks about today, and it's finished: We washed... we cleaned."),
  C("We are washing the plates and cleaning the kitchen.","Almost. It's finished. Use the past: We washed the plates.")]}]},
{title:"Read the label",intro:"I bought milk at the store. Can you read the label for me? I can't find my glasses.",end:"Thank you! Now I know where everything is.",steps:[
 {t:"choose",card:MILK_LABEL,q:"Read the label. Where do you keep this milk?",o:[
  C("Keep it in the refrigerator. The label says: keep refrigerated."),
  C("Kept it in the refrigerator. The label says: keep refrigerated.","Almost. For an instruction, use the base verb: Keep it."),
  C("Keep it in the refrigerator. The label saying: keep refrigerated.","Almost. With the label (it), use says: The label says.")]},
 {t:"choose",card:MILK_LABEL,sam:"Today is December 12. Can I drink this milk?",q:"What do you answer?",o:[
  C("No. The date on the label is December 10. The milk is old."),
  C("No. The date on the label was December 10. The milk was old.","Almost. The milk is old now: The milk is old."),
  C("Yes. Milk is always good.","No. Milk gets old. Look at the date on the label.")]},
 {t:"choose",img:true,sam:"OK. Where is the other milk?",q:"Look at the kitchen. Where is the milk?",o:[
  C("The milk is on the table, behind the bread."),
  C("The milk was on the table, behind the bread.","Almost. Your partner asks where it is now: The milk is on the table."),
  C("The milk are on the table, behind the bread.","Almost. Milk is one thing: The milk is.")]},
 {t:"choose",img:true,q:"Where are the eggs?",o:[
  C("The eggs are on the table, next to the bowl."),
  C("The eggs is on the table, next to the bowl.","Almost. Eggs are many: The eggs are."),
  C("The eggs were on the table, next to the bowl.","Almost. Where are they now? The eggs are on the table.")]},
 {t:"choose",img:true,q:"Where is the kettle?",o:[
  C("The kettle is on the stove."),
  C("The kettle was on the stove.","Almost. Where is it now? The kettle is on the stove."),
  C("The kettle are on the stove.","Almost. One kettle: The kettle is.")]},
 {t:"choose",img:true,q:"Where is the knife?",o:[
  C("The knife is on the cutting board."),
  C("The knife being on the cutting board.","Almost. Use is: The knife is on the cutting board."),
  C("The knife was on the cutting board yesterday.","Almost. The question is about now: The knife is on the cutting board.")]}]},
{title:"Follow a recipe",intro:"Let's make a banana smoothie. Here is the recipe.",end:"It's delicious! You followed the recipe very well.",steps:[
 {t:"choose",card:RECIPE,q:"Read the recipe. How many bananas do you need?",o:[
  C("I need two bananas."),
  C("I needed two bananas.","Almost. You read the recipe now: I need two bananas."),
  C("I am needing two bananas.","Almost. Need doesn't use -ing: I need two bananas.")]},
 {t:"choose",card:RECIPE,q:"What do you do first?",o:[
  C("First, I cut the bananas and the apple."),
  C("First, I cutting the bananas and the apple.","Almost. Say: First, I cut the bananas."),
  C("First, I will cut the bananas yesterday.","No. Will is future and yesterday is past. Say: First, I cut the bananas.")]},
 {t:"tap",q:"Take the knife and the bananas.",a:["knife","bananas"]},
 {t:"order",q:"Put the recipe steps in order.",lines:["Cut the bananas and the apple.","Put the fruit in the blender.","Add one cup of milk.","Blend for one minute."]},
 {t:"choose",card:RECIPE,q:"How long do you blend the smoothie?",o:[
  C("I blend it for one minute."),
  C("I blended it for one minute yesterday.","Almost. The recipe is always the same: I blend it for one minute."),
  C("I blending it for one minute.","Almost. Say: I blend it for one minute.")]},
 {t:"choose",sam:"Mmm! What did you put in the smoothie?",q:"What do you answer?",o:[
  C("I put two bananas, an apple and milk."),
  C("I am putting two bananas, an apple and milk.","Almost. The smoothie is ready. Use the past: I put..."),
  C("I putted two bananas, an apple and milk.","No. Putted is not a word. The past of put is put.")]}]},
{title:"Help your neighbor",who:"Pat",intro:"Hi! I'm Pat, your neighbor. I'm making cookies, but I don't have eggs. Can I borrow two eggs, please?",end:"You're welcome! See you soon, neighbor!",steps:[
 {t:"choose",q:"What do you answer?",o:[
  C("Sure! Here are two eggs."),
  C("Sure! Here were two eggs.","Almost. You give them now: Here are two eggs."),
  C("Sure! Here is two eggs.","Almost. Two eggs are many: Here are two eggs.")]},
 {t:"choose",sam:"Thank you! Can I borrow a bowl too? My bowl is broken.",q:"What do you answer?",o:[
  C("Of course. Here is a bowl."),
  C("Of course. Here are a bowl.","Almost. One bowl: Here is a bowl."),
  C("Of course. Here was a bowl.","Almost. You give it now: Here is a bowl.")]},
 {t:"choose",you:"How long do you bake the cookies?",sam:"I bake them in the oven for twelve minutes.",q:"How long does Pat bake the cookies?",o:[
  C("Pat bakes them for twelve minutes."),
  C("Pat bake them for twelve minutes.","Almost. With one person (Pat), add -s: Pat bakes."),
  C("Pat is baking them for twelve minutes now.","Almost. Pat always does it this way: Pat bakes them.")]},
 {t:"choose",sam:"Hi again! Yesterday I baked cookies with your eggs. These cookies are for you!",q:"What did Pat do yesterday?",o:[
  C("Pat baked cookies."),
  C("Pat bakes cookies.","Almost. Yesterday is past: Pat baked cookies."),
  C("Pat was bake cookies.","Almost. Say: Pat baked cookies.")]},
 {t:"choose",q:"What do you say to Pat?",o:[
  C("Thank you, Pat! They look delicious."),
  C("Thank you, Pat! They looked delicious.","Almost. They look good now: They look delicious."),
  C("Thank you, Pat! They looking delicious.","Almost. Say: They look delicious.")]}]},
{title:"Plan a dinner",intro:"Our friends are coming for dinner tomorrow. Let's make a plan!",end:"Great plan! I'm sure the dinner will be delicious.",steps:[
 {t:"choose",sam:"What are you going to cook tomorrow?",q:"What do you answer?",o:[
  C("I'm going to cook carrots and bake cookies."),
  C("I cooked carrots and baked cookies.","No. That is the past. Your partner asked about tomorrow. Say: I'm going to cook..."),
  C("I am cooking carrots right now.","No. That is now. The dinner is tomorrow. Say: I'm going to cook...")]},
 {t:"choose",q:"Choose the correct sentence about tomorrow.",o:[
  C("Tomorrow I will clean the table."),
  C("Tomorrow I cleaned the table.","No. Cleaned is past. For tomorrow, say: I will clean."),
  C("Yesterday I will clean the table.","No. Yesterday is past. Use will with tomorrow.")]},
 {t:"choose",sam:"Have you washed the plates?",q:"What do you answer?",o:[
  C("Yes, I have washed the plates."),
  C("Yes, I will washed the plates.","Not correct. Say: I have washed the plates."),
  C("Yes, I have wash the plates.","Almost. After have, use the participle: washed. I have washed the plates.")]},
 {t:"choose",sam:"Have you bought the milk?",q:"What do you answer?",o:[
  C("No, I haven't bought it yet. I will buy it this afternoon."),
  C("No, I haven't buy it yet.","Almost. The participle of buy is bought: I haven't bought it yet."),
  C("Yes, I have buyed the milk.","No. Buyed is not a word. Say: I have bought the milk.")]},
 {t:"choose",q:"Which sentence talks about the future?",o:[
  C("We are going to eat at eight o'clock."),
  C("We ate at eight o'clock.","No. Ate is past."),
  C("We have eaten.","No. Have eaten means the action is finished.")]},
 {t:"order",q:"Put the sentences in time order: yesterday, today, tomorrow.",lines:["Yesterday I bought the eggs.","Today I have cleaned the kitchen.","Tomorrow I will cook dinner."]},
 {t:"choose",sam:"And what will you do after dinner?",q:"What do you answer?",o:[
  C("I will wash the plates and the pot."),
  C("I washed the plates and the pot.","No. That is the past. Your partner asked about after dinner. Say: I will wash..."),
  C("I have wash the plates and the pot.","No. For the future, use will: I will wash the plates.")]}]}];
const KI_LQ=[
{s:"Put the milk in the refrigerator.",q:"What did you hear?",o:["Put the milk in the refrigerator.","Put the milk in the microwave.","Put the bread in the refrigerator."],k:"milk"},
{s:"I need two eggs and a bowl.",q:"What do you need?",o:["Two eggs and a bowl.","Two apples and a bowl.","Two eggs and a mug."],k:"eggs"},
{s:"The knife is on the cutting board.",q:"Where is the knife?",o:["On the cutting board.","In the sink.","Under the table."],k:"knife"},
{s:"Yesterday I baked cookies in the oven.",q:"What did the person do yesterday?",o:["Baked cookies.","Fried eggs.","Made coffee."],k:"cookies"},
{s:"Can you pass me the salt, please?",q:"What does the person want?",o:["The salt.","The pepper.","The sponge."],k:"salt"},
{s:"The bananas are next to the apples.",q:"Where are the bananas?",o:["Next to the apples.","In the refrigerator.","On the stove."],k:"bananas"},
{s:"Please turn off the stove. The soup is ready.",q:"What should you turn off?",o:["The stove.","The toaster.","The blender."],k:"stove"},
{s:"I washed the plates and the frying pan.",q:"What did the person wash?",o:["The plates and the frying pan.","The plates and the pot.","The mugs and the frying pan."],k:"frying pan"},
{s:"Heat the milk in the microwave for one minute.",q:"How long?",o:["One minute.","Ten minutes.","One hour."],k:"microwave"},
{s:"There are three carrots and one tomato.",q:"How many carrots are there?",o:["Three.","Two.","One."],k:"carrots"},
{s:"The coffee maker is between the blender and the toaster.",q:"Where is the coffee maker?",o:["Between the blender and the toaster.","Next to the sink.","In the oven."],k:"coffee maker"},
{s:"Don't put the kettle in the sink. Put it on the stove.",q:"Where should the kettle go?",o:["On the stove.","In the sink.","In the refrigerator."],k:"kettle"},
{s:"Tomorrow I will bake a cake in the oven.",q:"When will the person bake the cake?",o:["Tomorrow.","Yesterday.","Right now."],k:"oven"},
{s:"I have already washed the frying pan.",q:"Is the frying pan clean now?",o:["Yes, it is clean.","No, it is dirty.","It will be clean tomorrow."],k:"frying pan"},
{s:"We are going to make a smoothie with two bananas.",q:"What are they going to make?",o:["A smoothie.","An omelet.","Coffee."],k:"blender"}];
const KI_SQ=[
{s:"I need a frying pan.",k:"frying pan"},{s:"Turn on the oven, please.",k:"oven"},{s:"The milk is in the refrigerator.",k:"refrigerator"},
{s:"Can you pass me the salt?",k:"salt"},{s:"I fried two eggs.",k:"eggs"},{s:"Put the bread in the toaster.",k:"toaster"},
{s:"Wash the plates in the sink.",k:"sink"},{s:"Pour the coffee in the mug.",k:"mug"},{s:"Cut the tomato with the knife.",k:"knife"},
{s:"The bananas are next to the apples.",k:"bananas"},{s:"Boil water in the kettle.",k:"kettle"},{s:"Heat the milk in the microwave.",k:"microwave"},{s:"I have cleaned the table.",k:"plates"},{s:"I will make coffee tomorrow.",k:"coffee maker"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"Use the frying pan to fry the eggs.":"Usa la sartén para freír los huevos.",
"What do you use to fry eggs?":"¿Qué usas para freír huevos?",
"The refrigerator keeps the milk cold.":"El refrigerador mantiene fría la leche.",
"What keeps the milk cold?":"¿Qué mantiene fría la leche?",
"Bake the cookies in the oven.":"Hornea las galletas en el horno.",
"Where do you bake cookies?":"¿Dónde horneas galletas?",
"Tap the oven.":"Toca el horno.",
"Put the bread in the toaster.":"Pon el pan en la tostadora.",
"What do you put in the toaster?":"¿Qué pones en la tostadora?",
"Boil water in the kettle.":"Hierve agua en la tetera.",
"What do you use to boil water?":"¿Qué usas para hervir agua?",
"Cut the tomato with the knife on the cutting board.":"Corta el tomate con el cuchillo sobre la tabla de picar.",
"What do you use to cut the tomato?":"¿Qué usas para cortar el tomate?",
"Cut the tomato with the knife":"Corta el tomate con el cuchillo",
"Mix the eggs in the bowl with the whisk.":"Mezcla los huevos en el tazón con el batidor.",
"What do you use to mix the eggs?":"¿Qué usas para mezclar los huevos?",
"Make coffee in the coffee maker. Pour it in the mug.":"Prepara café en la cafetera. Sírvelo en la taza.",
"Where do you pour the coffee?":"¿Dónde sirves el café?",
"Tap the coffee maker.":"Toca la cafetera.",
"Wash the plates in the sink with the sponge.":"Lava los platos en el lavaplatos con la esponja.",
"What do you use to wash the plates?":"¿Qué usas para lavar los platos?",
"Make a banana smoothie in the blender.":"Prepara un batido de plátano en la licuadora.",
"What do you use to make a smoothie?":"¿Qué usas para hacer un batido?",
"Cook the carrots in the pot on the stove.":"Cocina las zanahorias en la olla sobre la cocina.",
"Where do you put the pot?":"¿Dónde pones la olla?",
"on the stove":"sobre la cocina",
"in the refrigerator":"en el refrigerador",
"in the sink":"en el lavaplatos",
"Heat the milk in the microwave.":"Calienta la leche en el microondas.",
"What do you use to heat the milk?":"¿Qué usas para calentar la leche?",
"Heat the milk in the microwave":"Calienta la leche en el microondas",
"In the sink":"En el lavamanos"});

SCENES.kitchen={name:"Kitchen",img:"kitchen.jpg",W:1448,H:1086,K:KI_K,L2:KI_L2,L3:KI_L3,LQ:KI_LQ,SQ:KI_SQ,TB:KI_TB,SING:KI_SING,l3t:"Cook with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["kitchen"]={
"0.0":[["imperative", "La pregunta es \"What should you do?\", así que la respuesta es una instrucción. Se usa el imperativo: el verbo en su forma base, sin sujeto (Take, fry). Las dos acciones van unidas con and y las dos en imperativo."], ["error", "Took y fried son pasado. Para dar instrucciones se usa el imperativo, con el verbo en forma base: Take... and fry..."], ["error", "Con -ing no se dan instrucciones. El imperativo usa el verbo en forma base: Take, fry."], ["error", "Después de will nunca va el pasado (took). Y para una instrucción basta el imperativo: Take the eggs."]],
"0.3":[["be_present", "Para decir dónde está algo se usa to be en presente: The cheese is on the table. Cheese es singular (no se cuenta), por eso va is. Yes, sure acepta la petición."], ["be_past", "Was es pasado: dónde estaba antes. Tu pareja pregunta ahora, y el queso está ahí ahora: is."], ["error", "Being sin is no forma un verbo. Para decir dónde está algo: The cheese is on the table."]],
"0.6":[["want_need", "Need va en presente simple porque habla de lo que hace falta ahora: We need two plates. Con we el verbo no lleva -s."], ["past_simple", "Needed es pasado. Hablas de lo que hace falta ahora: We need."], ["error", "Needing sin are no forma un tiempo, y need casi nunca va con -ing. Se dice We need."]],
"1.0":[["imperative", "\"How do you make coffee?\" pide los pasos, y los pasos se dan en imperativo: Put... and turn it on. Verbo en forma base y sin sujeto."], ["error", "Turned es pasado. En una instrucción los dos verbos van en forma base: Put... and turn it on."], ["error", "Con -ing no se dan instrucciones. Para explicar los pasos: Put... and turn it on."]],
"1.1":[["present_simple", "La pregunta es \"What does your partner want?\", en presente simple. Con una persona (she, he, un nombre o my partner) el verbo lleva -s: My partner wants. Fíjate que en la pregunta va does + want, y en la respuesta la -s pasa al verbo."], ["error", "Con una persona (she / he) el verbo en presente lleva -s: My partner wants."], ["error", "Want casi nunca va en presente continuo. Para lo que alguien quiere se usa presente simple: My partner wants."]],
"1.4":[["future_will", "Cuando ofreces hacer algo en el momento, se usa will: I'll cut the cheese. Después de will el verbo va en su forma base (cut, sin -s ni -ed)."], ["past_simple", "Cut con yesterday es pasado. Te piden algo ahora, y para ofrecer ayuda se usa will: I'll cut."], ["error", "Después de will va la forma base: I'll cut, no I'll cutting."]],
"1.5":[["future_will", "Te piden un favor y aceptas en ese momento: eso es will. I'll heat the milk. Will + verbo en forma base (heat)."], ["error", "Heated es pasado y tomorrow es futuro. Para ofrecer ayuda ahora: I'll heat."], ["error", "Heating sin am no forma un tiempo. Para ofrecer ayuda: I'll (I will) heat."]],
"1.6":[["past_simple", "La pregunta usa did (What did you make?), que es pasado simple. En la respuesta did desaparece y el verbo va en pasado: make es irregular y su pasado es made."], ["present_simple", "Make es presente. La pregunta usa did (pasado), así que la respuesta va en pasado: I made."], ["present_continuous", "Am making es presente continuo: algo que haces ahora. El café ya está hecho: I made."]],
"2.0":[["imperative", "\"What should you do?\" se contesta con una instrucción en imperativo: Wash the plates... Verbo en forma base, sin sujeto."], ["error", "Washed es pasado. Una instrucción va en imperativo, con forma base: Wash."], ["error", "Con -ing no se dan instrucciones. Imperativo: Wash the plates."]],
"2.2":[["imperative", "\"Put it in the refrigerator, please\" es imperativo con please, una instrucción amable. Después, must + verbo en forma base (must stay) dice que es necesario: la leche tiene que estar fría."], ["error", "Después de must va la forma base, sin -s: must stay."], ["error", "Después de must va la forma base, no -ing: must stay."]],
"2.5":[["past_simple", "\"What did we do today?\" está en pasado simple (did + do). La respuesta va en pasado: washed y cleaned son verbos regulares, por eso terminan en -ed."], ["present_simple", "Wash y clean están en presente. La pregunta usa did (pasado): We washed, we cleaned."], ["present_continuous", "Are washing es presente continuo: algo que pasa ahora. Ya terminaron, así que va en pasado."]],
"3.0":[["imperative", "\"Where do you keep this milk?\" Se contesta con un imperativo: Keep it in the refrigerator. Después, the label says va en presente simple con -s, porque la etiqueta (it) siempre dice lo mismo."], ["error", "Kept es pasado. Una instrucción va en imperativo, con forma base: Keep it."], ["error", "Saying sin is no forma un tiempo. Lo que dice la etiqueta va en presente simple: The label says."]],
"3.1":[["be_present", "Se usa to be en presente: The date is December 10. The milk is old. Habla de cómo está la leche hoy."], ["be_past", "Was es pasado. Hablas de cómo está la leche hoy: The date is..., the milk is old."], ["present_simple", "Es presente simple (Milk is always good: always indica algo general), pero no es verdad: la leche se pone vieja."]],
"3.2":[["be_present", "Para decir dónde está algo: sujeto + is + lugar. The milk is on the table, behind the bread. Milk es singular, por eso is."], ["be_past", "Was es pasado: dónde estaba antes. La pregunta usa is (ahora): The milk is."], ["error", "Milk es singular (incontable): va con is, no con are."]],
"3.3":[["be_present", "Eggs es plural, por eso se usa are: The eggs are on the table. Para lugares: to be + preposición (on, next to)."], ["error", "Eggs es plural: va con are, no con is."], ["be_past", "Were es pasado. La pregunta usa are (ahora): The eggs are."]],
"3.4":[["be_present", "The kettle es una sola cosa, por eso is: The kettle is on the stove."], ["be_past", "Was es pasado. La pregunta usa is (ahora): The kettle is."], ["error", "Kettle es singular: va con is, no con are."]],
"3.5":[["be_present", "Una cosa (the knife), por eso is. Sujeto + is + preposición + lugar: on the cutting board."], ["error", "Being sin is no forma un verbo. Para decir dónde está algo: The knife is."], ["be_past", "Was y yesterday hablan del pasado. La pregunta es dónde está ahora: The knife is."]],
"4.0":[["want_need", "How many...? pregunta una cantidad. Need en presente simple: I need two bananas. Con dos o más, el sustantivo va en plural (bananas)."], ["past_simple", "Needed es pasado. La pregunta usa do you need (presente): I need."], ["error", "Need casi nunca va en presente continuo. Se dice I need."]],
"4.1":[["present_simple", "Para explicar los pasos de una receta se usa el presente simple: First, I cut... Con I el verbo no lleva -s."], ["error", "Cutting sin am no forma un tiempo. Para explicar los pasos se usa presente simple: I cut."], ["error", "Will (futuro) y yesterday (pasado) no combinan. Los pasos de una receta van en presente simple: I cut."]],
"4.4":[["present_simple", "\"How long do you blend...?\" está en presente simple: es una instrucción de la receta, siempre igual. I blend it for one minute."], ["past_simple", "Blended y yesterday son pasado. La pregunta usa do (presente): I blend it."], ["error", "Blending sin am no forma un tiempo. Aquí va presente simple: I blend it."]],
"4.5":[["past_simple", "\"What did you put...?\" está en pasado. Put es irregular y no cambia: put en presente y put en pasado. Por eso I put... es pasado aquí."], ["present_continuous", "Am putting es presente continuo. La pregunta usa did (pasado): I put (put no cambia en pasado)."], ["error", "Putted no existe. Put es igual en presente, pasado y participio."]],
"5.0":[["there_is", "Here are + plural (two eggs) es como there are: sirve para entregar algo. Con una sola cosa sería Here is."], ["error", "Here were es pasado. Para entregar algo ahora se usa presente: Here are."], ["error", "Con dos o más cosas se usa are: Here are two eggs."]],
"5.1":[["there_is", "Here is + una sola cosa (a bowl) para entregar algo. Of course acepta la petición con amabilidad."], ["error", "Con una sola cosa se usa is: Here is a bowl."], ["error", "Was es pasado. Para entregar algo ahora: Here is."]],
"5.2":[["present_simple", "Pat dijo I bake them... (presente simple, porque siempre lo hace así). Al hablar de Pat, el verbo lleva -s: Pat bakes."], ["error", "Con una persona (he / she) el verbo en presente lleva -s: Pat bakes."], ["present_continuous", "Is baking es lo que pasa ahora mismo. Pat habla de cómo lo hace siempre: presente simple, Pat bakes."]],
"5.3":[["past_simple", "\"What did Pat do yesterday?\" Yesterday pide pasado simple. Bake es regular: baked."], ["present_simple", "Bakes es presente. Yesterday pide pasado: Pat baked."], ["error", "Was + bake no existe. Para el pasado simple: Pat baked."]],
"5.4":[["present_simple", "They look delicious: look (verse) en presente simple, porque hablas de cómo se ven ahora. Con they el verbo no lleva -s."], ["past_simple", "Looked es pasado. Las galletas están frente a ti ahora: They look delicious."], ["error", "Looking sin are no forma un tiempo. Se dice They look delicious."]],
"6.0":[["going_to", "La pregunta usa going to (What are you going to cook tomorrow?), que es para planes. Se responde igual: I'm going to + verbo en forma base (cook, bake)."], ["past_simple", "Cooked y baked son pasado. La pregunta habla de mañana, así que no puede ir en pasado."], ["present_continuous", "I am cooking es presente continuo: lo que haces ahora mismo. Pero la pregunta es sobre mañana."]],
"6.1":[["future_will", "Tomorrow habla del futuro. Will + verbo en forma base: I will clean."], ["past_simple", "Cleaned es pasado. No se puede usar con tomorrow."], ["error", "Yesterday (ayer) es pasado y will es futuro. No se pueden mezclar en la misma oración."]],
"6.2":[["present_perfect", "\"Have you washed...?\" está en presente perfecto, y se responde igual: have + participio. Wash es regular, su participio es washed."], ["error", "Will va siempre con el verbo en forma base (will wash), nunca con -ed. Y la pregunta pide have + participio."], ["error", "Después de have no va la forma base (wash). Va el participio: washed."]],
"6.3":[["present_perfect", "Presente perfecto negativo con yet: I haven't bought it yet (todavía no). Buy es irregular: bought. Luego I will buy habla de un plan decidido en el momento."], ["error", "Después de haven't va el participio, no la forma base. El participio de buy es bought."], ["error", "Buyed no existe. Buy es irregular: bought."]],
"6.4":[["going_to", "Are going to + verbo (eat) habla de un plan futuro. Es la única oración que habla del futuro."], ["past_simple", "Ate es el pasado de eat (irregular). Habla del pasado, no del futuro."], ["present_perfect", "Have eaten es presente perfecto: una acción ya terminada. No es futuro."]],
"6.6":[["future_will", "La pregunta usa will (What will you do...?) y se responde con will + verbo en forma base: I will wash."], ["past_simple", "Washed es pasado. La pregunta habla de después de la cena (futuro)."], ["error", "Después de have va el participio (washed), no la forma base. Y además la pregunta pide futuro con will."]]};
