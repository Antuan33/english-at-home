/* English at Home · content (help language: Spanish) · house · garage
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */

/* ---------- scenario 3: garage ---------- */
const GR_K=[
["car","a car",[398,530,462,345]],["garage door","a garage door",[80,82,1290,170]],["lights","lights",[378,208,652,34]],["shelves","shelves",[82,310,222,495]],
["boxes","boxes",[96,250,195,120]],["paint can","a paint can",[117,376,66,72]],["screwdriver","a screwdriver",[115,515,92,22]],["tape measure","a tape measure",[225,492,55,42]],
["gloves","gloves",[112,570,88,55]],["flashlight","a flashlight",[203,572,78,38]],["toolbox","a toolbox",[1118,542,126,72]],["trash can","a trash can",[85,722,175,262]],
["ladder","a ladder",[305,348,120,395]],["steering wheel","a steering wheel",[453,298,90,88]],["headlights","headlights",[580,320,195,45]],["license plate","a license plate",[806,320,93,45]],
["bicycle","a bicycle",[458,388,270,152]],["helmet","a helmet",[748,398,72,45]],["tire","a tire",[908,343,126,122]],["lawn mower","a lawn mower",[872,510,160,228]],
["broom","a broom",[998,462,60,250]],["bucket","a bucket",[1003,722,72,82]],["hose","a hose",[1086,298,78,132]],["extension cord","an extension cord",[1088,436,72,110]],
["window","a window",[1190,222,125,316]],["workbench","a workbench",[1055,602,312,378]],["drill","a drill",[1268,548,85,95]],["hammer","a hammer",[1110,610,110,28]],
["wrench","a wrench",[1180,632,98,24]],["saw","a saw",[1193,656,165,38]]];
const GR_SING={lights:"a light",shelves:"a shelf",boxes:"a box",gloves:"a pair of gloves",headlights:"a headlight"};
const GR_TB={car:[430,540,400,330],"garage door":[400,82,500,170],lights:[370,180,260,90],shelves:[82,310,222,300],workbench:[1055,590,312,250],screwdriver:[110,476,100,100],"tape measure":[205,465,95,95],hammer:[1110,575,110,100],wrench:[1175,595,110,100],saw:[1190,620,170,110],headlights:[575,280,205,120],"license plate":[800,295,105,100],helmet:[735,370,100,100],flashlight:[190,545,100,100]};
const GR_L2=[
{t:"learn",o:["car"],s:"Park the car in the garage."},
{t:"mc",q:"What do you park in the garage?",a:"car",x:["ladder","bucket"]},
{t:"learn",o:["garage door"],s:"Open the garage door to drive the car out."},
{t:"mc",q:"What do you open to drive the car out?",a:"garage door",x:["window","toolbox"]},
{t:"learn",o:["toolbox","hammer"],s:"Keep the hammer in the toolbox."},
{t:"mc",q:"Where do you keep the hammer?",a:"toolbox",x:["trash can","helmet"],lab:{toolbox:"In the toolbox","trash can":"In the trash can",helmet:"In the helmet"}},
{t:"tap",q:"Tap the bicycle.",a:"bicycle"},
{t:"learn",o:["bicycle","helmet"],s:"Wear a helmet when you ride a bicycle."},
{t:"mc",q:"What do you wear when you ride a bicycle?",a:"helmet",x:["gloves","tire"]},
{t:"learn",o:["ladder"],s:"Use the ladder to reach the high shelves."},
{t:"mc",q:"What do you use to reach high places?",a:"ladder",x:["broom","drill"]},
{t:"order",s:"Wear a helmet when you ride a bicycle"},
{t:"learn",o:["lawn mower"],s:"Use the lawn mower to cut the grass."},
{t:"mc",q:"What do you use to cut the grass?",a:"lawn mower",x:["saw","hose"]},
{t:"learn",o:["hose"],s:"Wash the car with the hose."},
{t:"mc",q:"What do you use to wash the car with water?",a:"hose",x:["extension cord","flashlight"]},
{t:"learn",o:["broom"],s:"Sweep the floor with the broom."},
{t:"mc",q:"What do you use to sweep the floor?",a:"broom",x:["wrench","ladder"]},
{t:"type",a:"car"},
{t:"learn",o:["tire"],s:"This tire is the spare tire. Use it if you get a flat tire."},
{t:"mc",q:"What do you change when it is flat?",a:"tire",x:["steering wheel","license plate"]},
{t:"learn",o:["drill","screwdriver"],s:"Use the drill or the screwdriver to put in screws."},
{t:"mc",q:"What do you use to put in screws?",a:"screwdriver",x:["broom","bucket"]},
{t:"tap",q:"Tap the flashlight.",a:"flashlight"},
{t:"learn",o:["flashlight"],s:"Use the flashlight when the power goes out."},
{t:"mc",q:"What do you use when there is no light?",a:"flashlight",x:["paint can","gloves"]},
{t:"learn",o:["saw","workbench"],s:"Cut the wood with the saw on the workbench."},
{t:"mc",q:"What do you use to cut wood?",a:"saw",x:["hammer","tape measure"]},
{t:"learn",o:["trash can"],s:"Take the trash can to the street on Monday."},
{t:"mc",q:"Where do you put the trash?",a:"trash can",x:["bucket","toolbox"],lab:{"trash can":"In the trash can",bucket:"In the bucket",toolbox:"In the toolbox"}},
{t:"order",s:"Wash the car with the hose and the bucket"},
{t:"type",a:"tire"}];
const CAR_NOTE={title:"CAR SERVICE REMINDER",lines:["Next oil change:","Saturday, 9 a.m.","Check the tires.","Check the headlights.","Bring your license plate number."]};
const GR_L3=[
{title:"Wash the car",intro:"It's a sunny day! Your partner wants a clean car. Let's wash it together.",end:"Look at that! The car is clean and shiny. Your partner is happy.",steps:[
 {t:"choose",q:"What do you need to wash the car?",o:[
  C("I need the hose and the bucket."),
  C("I needed the hose and the bucket.","Almost. The question is about now: I need."),
  C("I am needing the hose and the bucket.","Almost. Need doesn't use -ing: I need.")]},
 {t:"tap",q:"Find the hose and the bucket. Tap the hose, then tap the bucket.",a:["hose","bucket"]},
 {t:"choose",sam:"What are you doing?",q:"You are washing the car right now. What do you answer?",o:[
  C("I'm washing the car."),
  C("I washed the car tomorrow.","No. Your partner asks about now: I'm washing the car."),
  C("I wash the car yesterday.","No. Now, use the -ing form: I'm washing the car.")]},
 {t:"fill",q:"The car is wet. Open the ___ so the sun can dry it.",a:"garage door",x:{window:"Almost! But the car can't go out through the window. Open the garage door.",toolbox:"No. The toolbox has tools. Open the garage door."}},
 {t:"choose",sam:"Have you cleaned the headlights?",q:"What do you answer?",o:[
  C("Yes, I have cleaned the headlights."),
  C("Yes, I have clean the headlights.","Almost. After have, use the participle: cleaned."),
  C("Yes, I cleaning the headlights.","No. Say: Yes, I have cleaned the headlights.")]},
 {t:"choose",sam:"Please don't leave the bucket in the middle of the garage!",q:"What do you say?",o:[
  C("Sorry, my love. I'll put it next to the broom."),
  C("The bucket likes the middle.","Ha ha! Your partner loves order. Say sorry and put it away."),
  C("I put it in the car.","No! A wet bucket in the car? Put it next to the broom.")]}]},
{title:"Organize the garage",intro:"Your partner says the garage is a disaster. Every tool needs a place!",end:"Wow! A place for everything, and everything in its place.",steps:[
 {t:"choose",img:true,q:"The hammer and the wrench are on the workbench. Where should they go?",o:[
  C("They should go in the toolbox."),
  C("They should went in the toolbox.","Almost. After should, use the base verb: They should go."),
  C("They should going in the toolbox.","Almost. After should, use the base verb: They should go.")]},
 {t:"tap",q:"Tap the hammer, then tap the toolbox.",a:["hammer","toolbox"]},
 {t:"choose",sam:"Where were the gloves yesterday?",q:"What do you answer?",o:[
  C("They were on the floor, but now they are on the shelves."),
  C("They are on the floor yesterday.","No. Yesterday is past: they were on the floor."),
  C("They will be on the floor yesterday.","No. Yesterday is past: they were.")]},
 {t:"choose",img:true,sam:"Where is the flashlight now?",q:"Look at the garage. What do you answer?",o:[
  C("It's on the shelves, next to the gloves."),
  C("It was on the shelves, next to the gloves.","Almost. Your partner asks about now: It's on the shelves."),
  C("It are on the shelves, next to the gloves.","Almost. One flashlight: It's (it is).")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, I swept the floor with the broom.","Then, I put the tools in the toolbox.","Now, I am organizing the boxes.","Later, I will take out the trash can."]},
 {t:"choose",sam:"Were you working in the garage all morning?",q:"What do you answer?",o:[
  C("Yes, I was working here all morning."),
  C("Yes, I were working here all morning.","Almost. With I, use was: I was working."),
  C("Yes, I am work here all morning.","No. Your partner asks about the past: I was working here.")]}]},
{title:"A bike ride",intro:"Tomorrow is Sunday. Your partner wants to go for a bike ride in the park.",end:"Great plan! Tomorrow we will ride in the park. Safety first!",steps:[
 {t:"choose",sam:"What are you going to do tomorrow?",q:"What do you answer?",o:[
  C("I'm going to ride my bicycle in the park."),
  C("I rode my bicycle tomorrow.","No. Rode is past. For tomorrow, say: I'm going to ride."),
  C("I am riding my bicycle yesterday.","No. The plan is for tomorrow: I'm going to ride.")]},
 {t:"choose",sam:"The tire is flat! What will you do?",q:"What do you answer?",o:[
  C("Don't worry. I will fix it tonight."),
  C("Don't worry. I fixed it tomorrow.","No. Tomorrow is the future: I will fix it."),
  C("Don't worry. I fixing it tonight.","Almost. Say: I will fix it tonight.")]},
 {t:"tap",q:"Safety first! Find the helmet.",a:["helmet"]},
 {t:"choose",q:"Choose the correct sentence.",o:[
  C("Always wear a helmet when you ride a bicycle."),
  C("Always wore a helmet when you ride a bicycle.","Almost. For advice, use the base verb: Always wear."),
  C("Always wearing a helmet when you ride a bicycle.","Almost. For advice, use the base verb: Always wear.")]},
 {t:"choose",sam:"Have you ever ridden a bicycle in the rain?",q:"What do you answer?",o:[
  C("No, I have never ridden a bicycle in the rain."),
  C("No, I have never ride a bicycle in the rain.","Almost. After have, use the participle: ridden."),
  C("No, I never rided a bicycle.","No. Rided is not a word. Say: I have never ridden.")]},
 {t:"choose",sam:"Who will clean the bicycle after the ride?",q:"What do you answer?",o:[
  C("I will clean it and hang it on the wall."),
  C("I cleaned it after the ride tomorrow.","No. Cleaned is past. Say: I will clean it."),
  C("I am cleaning it yesterday and hang it on the wall.","No. Your partner asks about the future (will): I will clean it.")]}]},
{title:"Car service day",intro:"Look! There is a reminder from the car shop on the workbench.",end:"Everything is ready. The car will be in good hands on Saturday!",steps:[
 {t:"choose",card:CAR_NOTE,q:"Read the reminder. When is the next oil change?",o:[
  C("It is on Saturday at nine a.m."),
  C("It was on Saturday at nine a.m.","Almost. The oil change is in the future. Say: It is on Saturday."),
  C("It being on Saturday at nine a.m.","Almost. Say: It is on Saturday.")]},
 {t:"choose",card:CAR_NOTE,q:"What do you need to check?",o:[
  C("I need to check the tires and the headlights."),
  C("I needed to check the tires and the headlights.","Almost. The question is about now: I need to check."),
  C("I need checking the tires and the headlights.","Almost. After need, use to + verb: I need to check.")]},
 {t:"tap",q:"Find the license plate.",a:["license plate"]},
 {t:"choose",sam:"Is the car ready for Saturday?",q:"What do you answer?",o:[
  C("Yes. I have checked the tires and I have cleaned the headlights."),
  C("Yes. I will checked the tires.","Not correct. Say what you have done: I have checked the tires."),
  C("No, but the car doesn't care.","Your partner loves order! Say what you have done.")]},
 {t:"fill",q:"The garage is dark. Turn on the ___ to see the car.",a:"lights",x:{tire:"No. A tire doesn't give light. Turn on the lights.",helmet:"No. A helmet protects your head. Turn on the lights."}},
 {t:"choose",sam:"Who usually drives the car to the shop?",q:"What do you answer?",o:[
  C("I usually drive it, but this time you can drive."),
  C("I am usually driving it yesterday.","No. For habits, use the simple present: I usually drive it."),
  C("I usually drove it tomorrow.","No. Say: I usually drive it.")]}]}];
const GR_LQ=[
{s:"The car is in the garage.",q:"Where is the car?",o:["In the garage.","In the kitchen.","In the park."],k:"car"},
{s:"My partner has washed the car.",q:"What has your partner washed?",o:["The car.","The bicycle.","The bucket."],k:"car"},
{s:"Tomorrow we will ride our bicycles.",q:"What will they do tomorrow?",o:["Ride their bicycles.","Wash the car.","Cut the grass."],k:"bicycle"},
{s:"Please put the hammer in the toolbox.",q:"Where should the hammer go?",o:["In the toolbox.","On the shelves.","In the trash can."],k:"hammer"},
{s:"I left the gloves on the floor yesterday.",q:"Where did the person leave the gloves?",o:["On the floor.","In the car.","On the workbench."],k:"gloves"},
{s:"The tire is on the wall, next to the hose.",q:"Where is the tire?",o:["On the wall.","Under the car.","On the shelves."],k:"tire"},
{s:"There are two lights on the ceiling.",q:"How many lights are there?",o:["Two.","Three.","One."],k:"lights"},
{s:"I'm going to cut the grass with the lawn mower.",q:"What is the person going to do?",o:["Cut the grass.","Fix the car.","Paint the wall."],k:"lawn mower"},
{s:"Wear your helmet when you ride your bicycle.",q:"What should you wear?",o:["A helmet.","Gloves.","A hat."],k:"helmet"},
{s:"The ladder is next to the shelves.",q:"Where is the ladder?",o:["Next to the shelves.","On the car.","Next to the window."],k:"ladder"},
{s:"I have already swept the floor.",q:"Did the person sweep the floor?",o:["Yes, already.","Not yet.","Tomorrow."],k:"broom"},
{s:"Take the trash can to the street on Monday.",q:"When does the trash can go to the street?",o:["On Monday.","On Saturday.","On Friday."],k:"trash can"}];
const GR_SQ=[
{s:"Open the garage door, please.",k:"garage door"},{s:"The car is in the garage.",k:"car"},{s:"I have washed the car.",k:"car"},
{s:"Put the hammer in the toolbox.",k:"toolbox"},{s:"I will fix the tire tonight.",k:"tire"},{s:"Wear a helmet on your bicycle.",k:"helmet"},
{s:"Sweep the floor with the broom.",k:"broom"},{s:"Where is the flashlight?",k:"flashlight"},{s:"I'm going to cut the grass.",k:"lawn mower"},
{s:"I was working in the garage all morning.",k:"workbench"},{s:"Use the ladder to reach the shelves.",k:"ladder"},{s:"My partner loves a clean garage.",k:"garage door"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"Park the car in the garage.":"Estaciona el auto en el garaje.",
"What do you park in the garage?":"¿Qué estacionas en el garaje?",
"Open the garage door to drive the car out.":"Abre la puerta del garaje para sacar el auto.",
"What do you open to drive the car out?":"¿Qué abres para sacar el auto?",
"Keep the hammer in the toolbox.":"Guarda el martillo en la caja de herramientas.",
"Where do you keep the hammer?":"¿Dónde guardas el martillo?",
"In the toolbox":"En la caja de herramientas",
"In the trash can":"En el basurero",
"In the helmet":"En el casco",
"Tap the bicycle.":"Toca la bicicleta.",
"Wear a helmet when you ride a bicycle.":"Usa casco cuando montas bicicleta.",
"What do you wear when you ride a bicycle?":"¿Qué te pones cuando montas bicicleta?",
"Use the ladder to reach the high shelves.":"Usa la escalera para alcanzar los estantes altos.",
"What do you use to reach high places?":"¿Qué usas para alcanzar lugares altos?",
"Wear a helmet when you ride a bicycle":"Usa casco cuando montas bicicleta",
"Use the lawn mower to cut the grass.":"Usa la cortadora de césped para cortar el pasto.",
"What do you use to cut the grass?":"¿Qué usas para cortar el pasto?",
"Wash the car with the hose.":"Lava el auto con la manguera.",
"What do you use to wash the car with water?":"¿Qué usas para lavar el auto con agua?",
"Sweep the floor with the broom.":"Barre el piso con la escoba.",
"What do you use to sweep the floor?":"¿Qué usas para barrer el piso?",
"This tire is the spare tire. Use it if you get a flat tire.":"Esta llanta es la de repuesto. Úsala si se te pincha una llanta.",
"What do you change when it is flat?":"¿Qué cambias cuando está pinchada?",
"Use the drill or the screwdriver to put in screws.":"Usa el taladro o el destornillador para poner tornillos.",
"What do you use to put in screws?":"¿Qué usas para poner tornillos?",
"Tap the flashlight.":"Toca la linterna.",
"Use the flashlight when the power goes out.":"Usa la linterna cuando se va la luz.",
"What do you use when there is no light?":"¿Qué usas cuando no hay luz?",
"Cut the wood with the saw on the workbench.":"Corta la madera con la sierra en el banco de trabajo.",
"What do you use to cut wood?":"¿Qué usas para cortar madera?",
"Take the trash can to the street on Monday.":"Saca el basurero a la calle el lunes.",
"Where do you put the trash?":"¿Dónde pones la basura?",
"In the bucket":"En el balde",
"Wash the car with the hose and the bucket":"Lava el auto con la manguera y el balde",
"Gloves":"Guantes"});

SCENES.garage={name:"Garage",img:"garage.jpg",W:1448,H:1086,K:GR_K,L2:GR_L2,L3:GR_L3,LQ:GR_LQ,SQ:GR_SQ,TB:GR_TB,SING:GR_SING,l3t:"The garage with your partner"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["garage"]={
"0.0":[["want_need", "La pregunta usa do you need (presente simple). Respuesta: I need + cosas. Con I el verbo no lleva -s."], ["past_simple", "Needed es pasado. La pregunta usa do you need (presente): I need."], ["error", "Need casi nunca va en presente continuo: I need."]],
"0.2":[["present_continuous", "\"What are you doing?\" está en presente continuo: lo que pasa ahora mismo. Respuesta: I'm (I am) + verbo con -ing: washing."], ["error", "Washed es pasado y tomorrow es futuro. Además, la pregunta es sobre ahora."], ["error", "Yesterday pide pasado (washed), y la pregunta es sobre ahora (I'm washing). Wash en forma base no sirve aquí."]],
"0.4":[["present_perfect", "\"Have you cleaned...?\" es presente perfecto. Respuesta: I have + participio. Clean es regular: cleaned."], ["error", "Después de have va el participio (cleaned), no la forma base (clean)."], ["error", "Falta el verbo to be: sería I'm cleaning. Y la pregunta pide have + participio."]],
"0.5":[["future_will", "Pides disculpas y prometes algo en el momento: I'll (I will) + verbo en forma base (put)."], ["present_simple", "Likes es presente simple correcto (it/the bucket + verbo con -s), pero no tiene sentido y no pide disculpas."], ["past_simple", "I put puede ser pasado, y la gramática está bien. Pero un balde mojado no va en el carro, y no pides disculpas."]],
"1.0":[["should", "\"Where should they go?\" usa should. Respuesta: They should go + lugar. Should + verbo en forma base."], ["error", "Después de should va la forma base: go. Went es pasado."], ["error", "Después de should va la forma base, no -ing: go."]],
"1.2":[["be_past", "Yesterday pide pasado. Gloves es plural, por eso were (no was). Luego now they are cambia al presente para decir dónde están hoy."], ["error", "Are es presente y yesterday es pasado. Con yesterday se usa were."], ["error", "Will be es futuro y yesterday es pasado. No se pueden mezclar."]],
"1.3":[["be_present", "Where is...now? pregunta dónde está ahora: It's (it is) + lugar."], ["be_past", "Was es pasado. La pregunta dice now: It's (it is)."], ["error", "Con it se usa is, no are."]],
"1.5":[["past_continuous", "\"Were you working...?\" es pasado continuo: algo que estaba en progreso en el pasado. Respuesta: I was + verbo con -ing. Con I se usa was."], ["error", "Con I el pasado de to be es was, no were. Were va con you, we y they."], ["error", "I am work no existe: después de am va -ing (I am working). Y la pregunta es sobre el pasado (was working)."]],
"2.0":[["going_to", "La pregunta usa going to (what are you going to do tomorrow?), para planes. Respuesta: I'm going to + ride."], ["error", "Rode es pasado (ride, rode) y tomorrow es futuro. No combinan."], ["error", "Am riding con yesterday no funciona: yesterday es pasado. El plan es para mañana: I'm going to ride."]],
"2.1":[["future_will", "\"What will you do?\" usa will. Decides en el momento y respondes con will + verbo en forma base (fix)."], ["error", "Fixed es pasado y tomorrow es futuro. No combinan."], ["error", "Fixing sin am no forma un tiempo. Para una decisión en el momento: I will fix it."]],
"2.3":[["imperative", "Es un consejo en imperativo: Always wear... (verbo en forma base, sin sujeto). Después, when you ride va en presente simple porque es algo que pasa siempre."], ["error", "Wore es pasado. Un consejo va en imperativo, con forma base: Always wear."], ["error", "Con -ing no se dan consejos. Imperativo: Always wear."]],
"2.4":[["present_perfect", "\"Have you ever...?\" pregunta por experiencias de la vida: presente perfecto. Respuesta: I have never + participio. Ride es irregular: ride, rode, ridden."], ["error", "Después de have va el participio. El de ride es ridden, no ride."], ["error", "Rided no existe. El pasado de ride es rode y el participio es ridden."]],
"2.5":[["future_will", "\"Who will clean...?\" usa will. Respuesta: I will clean... and hang... Will se usa una vez y los dos verbos van en forma base."], ["error", "Cleaned es pasado y tomorrow es futuro. No combinan."], ["error", "Am cleaning es presente y yesterday es pasado. La pregunta usa will: I will clean it."]],
"3.0":[["be_present", "\"When is...?\" se contesta con to be en presente: It is on Saturday at nine a.m. On va con días y at con horas."], ["be_past", "Was es pasado. El cambio de aceite todavía no pasa. La pregunta usa is: It is on Saturday."], ["error", "Being sin is no forma un verbo: It is on Saturday."]],
"3.1":[["want_need", "\"What do you need to check?\" Respuesta: I need to + check. Need va en presente simple y después va to + verbo."], ["past_simple", "Needed es pasado. La pregunta usa do you need (presente): I need to check."], ["error", "Después de need va to + verbo: need to check."]],
"3.3":[["present_perfect", "Para mostrar que todo ya está listo ahora: I have checked..., I have cleaned... Have + participio (-ed en verbos regulares)."], ["error", "Will va con forma base (will check), nunca con -ed. Para decir lo que ya hiciste usa have + participio."], ["present_simple", "Doesn't care es presente simple correcto, pero no es lo que tu pareja quiere oír."]],
"3.5":[["present_simple", "Usually indica un hábito, y los hábitos van en presente simple: I usually drive it. Luego you can drive ofrece permiso con can + verbo en forma base."], ["error", "Usually (hábito) va con presente simple, y yesterday es pasado. Am driving no combina con ninguno."], ["error", "Drove es pasado y tomorrow es futuro. Para un hábito se dice I usually drive."]]};
