/* English at Home · content (help language: Spanish) · casino: Level 1 objects, Who am I? questions, Peggy's Lost Diamond (places, witnesses, clues, Spanish help)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- casino Level 1: find the 30 objects (v3.35). Level 2 = the games. ---------- */
const CS_IMG="casino.jpg",CS_W=1448,CS_H=1086;
const CS_K=[["slot machines", "slot machines", [48, 212, 258, 225]], ["bar stools", "bar stools", [78, 430, 258, 220]], ["roulette wheel", "a roulette wheel", [368, 445, 210, 90]], ["roulette table", "a roulette table", [580, 468, 300, 80]], ["blackjack table", "a blackjack table", [650, 600, 560, 110]], ["dice", "dice", [905, 620, 80, 40]], ["casino chips", "casino chips", [840, 540, 190, 72]], ["bingo cards", "bingo cards", [110, 720, 450, 95]], ["bingo daubers", "bingo daubers", [78, 652, 112, 72]], ["bingo cage", "a bingo cage", [545, 310, 130, 115]], ["bingo balls", "bingo balls", [692, 355, 170, 70]], ["bingo board", "a bingo board", [538, 165, 375, 140]], ["microphone", "a microphone", [868, 308, 50, 172]], ["stage", "a stage", [420, 425, 610, 45]], ["cashier window", "a cashier window", [1140, 140, 240, 250]], ["ATM", "an ATM", [1322, 318, 85, 400]], ["coins", "coins", [1132, 372, 66, 40]], ["cash", "cash", [1198, 376, 70, 42]], ["wallet", "a wallet", [1255, 388, 65, 45]], ["tickets", "tickets", [1255, 433, 75, 32]], ["trophy", "a trophy", [1036, 210, 56, 58]], ["chandelier", "a chandelier", [575, 10, 295, 165]], ["carpet", "a carpet", [100, 1010, 280, 70]], ["velvet rope", "a velvet rope", [380, 835, 700, 240]], ["fire extinguisher", "a fire extinguisher", [310, 296, 36, 78]], ["popcorn", "popcorn", [1212, 692, 98, 88]], ["coffee cups", "coffee cups", [1175, 765, 165, 70]], ["tray", "a tray", [1142, 815, 232, 40]], ["security camera", "a security camera", [1140, 6, 74, 52]], ["palm tree", "a palm tree", [298, 190, 180, 270]]];
const CS_SING={"slot machines": "a slot machine", "bar stools": "a bar stool", "dice": "a die", "casino chips": "a casino chip", "bingo cards": "a bingo card", "bingo daubers": "a bingo dauber", "bingo balls": "a bingo ball", "coins": "a coin", "cash": "a dollar bill", "tickets": "a ticket", "coffee cups": "a coffee cup"};

/* Who am I? */
const WHO_Q=[{k:"g",q:"Are you a man or a woman?"},{k:"a",q:"How old are you?"},{k:"m",q:"Are you married?"},{k:"j",q:"What do you do?"}];

/* Peggy's Lost Diamond */
/* Places. cell = position on the 3x3 map grid (travel time). fn = what people do there (level-3 clue). acts = what Peggy did there, [text, from, to] in minutes. */
const TD_PLACES=[
 {id:"store",name:"the store",cell:[0,0],fn:"the place where people buy food and things for the home",w:["maria","agnes","marcus"],open:[480,1200],
  acts:["bought milk, bread and a dozen eggs","bought chocolate chip cookies at the bakery","bought fresh strawberries and a melon"]},
 {id:"casino",name:"the casino",cell:[1,0],fn:"the place where people play bingo and cards",w:["dottie","gene","victor"],open:[720,1320],
  acts:["played bingo with her friend Dottie","won five dollars at bingo","played cards with Harold and Ruth"]},
 {id:"hospital",name:"the hospital",cell:[2,0],fn:"the place where doctors and nurses take care of sick people",w:["gloria","sam","angela"],open:[420,1140],
  acts:["sold flowers and balloons for the patients","had her blood pressure checked by a nurse","picked up her vitamins at the pharmacy"]},
 {id:"bank",name:"the bank",cell:[0,1],fn:"the place where people save their money and cash checks",w:["sofia","doris","ben"],open:[540,1020],
  acts:["cashed a check","asked about her savings account","took out some cash for the week"]},
 {id:"police",name:"the police station",cell:[0,1],fn:"the place where people go to report a problem",w:["carlos","linda","ryan"],open:[0,1440],
  acts:["brought in a wallet that she found on the street","brought a box of cookies for the officers","asked about a lost cat in the neighborhood"]},
 {id:"warehouse",name:"the warehouse",cell:[2,1],fn:"the big building where trucks load and unload boxes",w:["walter","frank","rosa"],open:[480,1140],
  acts:["brought a birthday card for Walter, the truck driver","asked for an empty box to send a gift","waited for a ride home in Walter's truck"]},
 {id:"restaurant",name:"the restaurant",cell:[2,1],fn:"the place where people order food from a menu and leave a tip",w:["megan","shirley","tyrone"],open:[690,840],open2:[1050,1260],
  acts:["had a bowl of chicken soup and a slice of apple pie","ordered the fish special and left a big tip","shared a big salad with an old friend"]},
 {id:"post",name:"the post office",cell:[0,2],fn:"the place where people send letters and buy stamps",w:["dennis","leo","patty"],open:[540,1020],
  acts:["mailed a birthday card to her daughter in Florida","bought ten stamps","sent a little package to her great-grandson"]},
 {id:"gym",name:"the gym",cell:[2,2],fn:"the place where people exercise and lift weights",w:["chloe","lexi","jake"],open:[360,1260],
  acts:["took a chair yoga class for seniors","walked slowly around the track outside","signed up for a water exercise class"]},
 {id:"hair",name:"the hair salon",cell:[1,2],shop:0,fn:"the shop in the shopping center where people get a haircut",w:["jasmine","tony","sue"],open:[540,1140],
  acts:["had a haircut","had her hair washed and curled","had her nails painted pink"]},
 {id:"pet",name:"the pet store",cell:[1,2],shop:1,fn:"the shop in the shopping center where people buy food for their cats and dogs",w:["emily","owen","leon"],open:[540,1140],
  acts:["bought a toy for her friend's dog","bought a bag of bird seed","asked the vet about her friend's old cat"]},
 {id:"clothing",name:"the clothing store",cell:[1,2],shop:2,fn:"the shop in the shopping center where people buy shirts, dresses and pants",w:["vanessa","kayla","leon"],open:[600,1200],
  acts:["bought a little blue outfit for her great-grandson","tried on a warm winter coat","bought a pair of soft slippers"]},
 {id:"electronics",name:"the electronics store",cell:[1,2],shop:3,fn:"the shop in the shopping center where people buy phones and TVs",w:["raj","ethan","mark"],open:[600,1200],
  acts:["bought small batteries for her hearing aid","asked how to make video calls on her phone","bought a new phone charger"]},
 {id:"dry",name:"the dry cleaner",cell:[1,2],shop:4,fn:"the shop in the shopping center where people take their clothes to be cleaned",w:["soonja","danny","leon"],open:[480,1140],
  acts:["picked up her lace blouse","dropped off her winter coat to be cleaned","picked up her pink volunteer vest"]},
 {id:"hardware",name:"the hardware store",cell:[1,2],shop:5,fn:"the shop in the shopping center where people buy tools and paint",w:["earl","miguel","leon"],open:[480,1140],
  acts:["bought a new light bulb for her kitchen","had a copy of her house key made","bought a small hammer to hang a picture"]},
 {id:"bet",name:"Bet's house",cell:[1,1],house:1,fn:"the house to the right of yours, where the retired English teacher lives",w:["bet"],open:[540,1080],owner:"bet",
  acts:["had a cup of tea with Bet","helped Bet with a crossword puzzle"]},
 {id:"cordova",name:"the Córdova family's house",cell:[1,1],house:1,fn:"the house behind yours, on the left, where the old lady who makes tamales lives",w:["carmen","elena"],open:[540,1080],owner:"carmen",
  acts:["ate tamales with Doña Carmen","prayed the rosary with Doña Carmen"]},
 {id:"sue",name:"Sue's house",cell:[1,1],house:1,fn:"the house to the left of yours, where the lady with the hair salon lives",w:["tyler"],open:[540,1080],
  acts:["brought a cake for Tyler's birthday"]},
 {id:"christina",name:"Christina's house",cell:[1,1],house:1,fn:"the house behind yours, on the right, where the police officer lives",w:["christina","lily"],open:[540,1080],
  acts:["read a story to little Lily"]}];
const TD_P=Object.fromEntries(TD_PLACES.map(p=>[p.id,p]));
/* "across from" and "next to" (both ways). Used for combination clues; the unique-clue rule rejects the ones that fit two places. */
const TD_REL=[["across from","store","bank"],["across from","hospital","warehouse"],["across from","police","post"],["across from","restaurant","gym"],
 ["across from","casino","cordova"],["across from","casino","christina"],["next to","bank","police"],["next to","warehouse","restaurant"],["next to","cordova","christina"],
 ["next to","hair","pet"],["next to","pet","clothing"],["next to","clothing","electronics"],["next to","electronics","dry"],["next to","dry","hardware"]];
/* What each witness says first ("Hi! I'm ...") */
const TD_ROLE={maria:"I'm a cashier at the store.",agnes:"I'm the baker here at the store.",marcus:"I put the products on the shelves.",
 dottie:"I play bingo here almost every day.",gene:"I'm the bingo caller.",victor:"I'm the owner of the casino.",
 gloria:"I'm the receptionist at the hospital.",sam:"I'm a security guard at the hospital.",angela:"I'm the head nurse.",
 sofia:"I'm a teller at the bank.",doris:"I'm a teller here. I count the money.",ben:"I help people get loans.",
 carlos:"I'm a police officer.",linda:"I answer the phone and help people at the front desk.",ryan:"I'm a new police officer.",
 walter:"I drive a delivery truck.",frank:"I'm the manager of the warehouse.",rosa:"I count all the boxes in the warehouse.",
 megan:"I'm a waitress here.",shirley:"I'm the hostess. I take people to their tables.",tyrone:"I wash the dishes here.",
 dennis:"I'm the boss at the post office.",leo:"I work at the window. I sell stamps.",patty:"I deliver the mail on Main Street.",
 chloe:"I work at the front desk of the gym.",lexi:"I teach yoga and dance classes.",jake:"I'm the owner of the gym.",
 jasmine:"I'm a hair stylist.",tony:"I'm the barber.",sue:"I'm the owner of the salon. I'm also your neighbor!",
 emily:"I'm the vet. I take care of sick animals.",owen:"I sell food and toys for pets.",leon:"I'm the security guard of the shopping center.",
 vanessa:"I'm the manager of the clothing store.",kayla:"I sell clothes here.",raj:"I'm the owner of the electronics store.",ethan:"I fix phones and computers.",mark:"I repair TVs and washing machines.",
 soonja:"I'm the owner of the dry cleaner.",danny:"I help my mother at the dry cleaner.",earl:"I work at the hardware store.",miguel:"I'm the owner of the hardware store. I'm your neighbor too.",
 bet:"I'm your neighbor. I was an English teacher.",henry:"I help the children cross Main Street.",ahmed:"I drive a taxi.",
 carmen:"I'm Doña Carmen. I live here with my son's family.",elena:"I'm Elena. I live here with my family.",gladys:"I drive the city bus.",
 tyler:"I'm Tyler. I live here with my mom, Sue.",lupe:"I have a taco truck on Main Street.",mia:"I play the guitar on the street.",
 christina:"I'm Christina. I live here. I'm a police officer.",ray:"I spend my days on this street.",lily:"I'm Lily. I'm eight years old!"};
/* Final clue: the reason (indirect), the room, and the objects where the diamond can be. */
const TD_REASONS=[
 {room:"bathroom",t:"Her hands were sticky after a cinnamon roll, so she went upstairs to wash them. {She took off her ring first.}",obj:["sink","soap","faucet","towels"]},
 {room:"bedroom",t:"I showed her my grandmother's pearl necklace, and she wanted to try it on {in front of the big mirror upstairs, next to my bed}.",obj:["jewelry box","dresser","nightstand","perfume"]},
 {room:"kitchen",t:"We baked cookies together. {She took off her ring because the dough was very sticky.}",obj:["bowl","cutting board","cookies","sink"]},
 {room:"dining",t:"We had tea and lemon cake {at the big table}. Her ring was loose, so {she put it next to her cup}.",obj:["teapot","cups","napkin","placemat"]},
 {room:"livingroom",t:"She was very tired, so {she took a little nap in front of the fireplace}.",obj:["cushions","sofa","blanket","armchair"]},
 {room:"closet",t:"It was cold outside, so I lent her something warm. {She tried on three scarves and two coats.}",obj:["scarf","coat","gloves","hat"]},
 {room:"laundry",t:"{Her lace blouse had a stain}, so we washed it and ironed it together.",obj:["iron","ironing board","washer","sink"]},
 {room:"gameroom",t:"{We played cards for an hour.} She shuffles the cards very fast!",obj:["cards","poker table","poker chips","coasters"]},
 {room:"entry",t:"{She took off her gloves and her scarf as soon as she came in}, and she sat down to rest.",obj:["bench","scarf","basket","umbrella stand"]},
 {room:"pantry",t:"She wanted a jar of homemade jam to take home, so {she looked on every shelf where I keep the food}.",obj:["jam","peanut butter","spices","jar"]}];
const TD_RING_OK=["Her wedding ring? Oh yes. {The diamond was sparkling} like a star.","I remember her ring. {The diamond was shining} in the light.","She showed me her wedding ring. {The diamond was beautiful.}"];
const TD_RING_GONE=["Her ring looked strange. {There was an empty hole in the middle}, but I didn't say anything.","I noticed her ring. {It had no stone.} I told her, but she didn't hear me.","{Her ring was there, but the diamond wasn't.} I thought it was a new style."];
const TD_RING_HERE="Her ring? {She took it off while she was here}, and I didn't see her put it back on.";
const TD_NOPE=["Mrs. Dunn? No, she didn't come here yesterday. I'm sure.","I was here all day yesterday, and I didn't see Mrs. Dunn.","Peggy Dunn? Not yesterday. She didn't come in."];
/* v3.30: first ask "Did you see her yesterday?". A "no" rules the person out; a "yes" (with what she did, if they know) opens the other two questions. */
const TD_ASK=[{k:"did",q:"Did you see her yesterday?"},{k:"before",q:"Where was she before she came here?"},{k:"ring",q:"Did you notice her ring?"}];
const TD_HELLO="Hi! I'm here to ask you something about Mrs. Peggy Dunn.",TD_HELLO_ES="¡Hola! Estoy aquí para preguntarle algo sobre la señora Peggy Dunn.";
/* ---- Spanish help (v3.27): every interaction can show the English text ("Show text") and a Spanish translation ("Ayuda en español") ---- */
const TD_ES={
 places:{
  store:["la tienda","el lugar donde la gente compra comida y cosas para la casa",[["compró leche, pan y una docena de huevos","compré leche, pan y una docena de huevos"],["compró galletas de chispas de chocolate en la panadería","compré galletas de chispas de chocolate en la panadería"],["compró fresas frescas y un melón","compré fresas frescas y un melón"]]],
  casino:["el casino","el lugar donde la gente juega bingo y cartas",[["jugó bingo con su amiga Dottie","jugué bingo con mi amiga Dottie"],["ganó cinco dólares en el bingo","gané cinco dólares en el bingo"],["jugó cartas con Harold y Ruth","jugué cartas con Harold y Ruth"]]],
  hospital:["el hospital","el lugar donde los médicos y las enfermeras cuidan a los enfermos",[["vendió flores y globos para los pacientes","vendí flores y globos para los pacientes"],["una enfermera le tomó la presión","una enfermera me tomó la presión"],["recogió sus vitaminas en la farmacia","recogí mis vitaminas en la farmacia"]]],
  bank:["el banco","el lugar donde la gente guarda su dinero y cobra cheques",[["cobró un cheque","cobré un cheque"],["preguntó por su cuenta de ahorros","pregunté por mi cuenta de ahorros"],["sacó algo de dinero para la semana","saqué algo de dinero para la semana"]]],
  police:["la estación de policía","el lugar donde la gente va a reportar un problema",[["entregó una billetera que encontró en la calle","entregué una billetera que encontré en la calle"],["llevó una caja de galletas para los policías","llevé una caja de galletas para los policías"],["preguntó por un gato perdido del vecindario","pregunté por un gato perdido del vecindario"]]],
  warehouse:["el almacén","el edificio grande donde los camiones cargan y descargan cajas",[["le llevó una tarjeta de cumpleaños a Walter, el camionero","le llevé una tarjeta de cumpleaños a Walter, el camionero"],["pidió una caja vacía para enviar un regalo","pedí una caja vacía para enviar un regalo"],["esperó a que Walter la llevara a casa en su camión","esperé a que Walter me llevara a casa en su camión"]]],
  restaurant:["el restaurante","el lugar donde la gente pide comida de un menú y deja propina",[["comió un plato de sopa de pollo y un pedazo de pastel de manzana","comí un plato de sopa de pollo y un pedazo de pastel de manzana"],["pidió el pescado especial y dejó una buena propina","pedí el pescado especial y dejé una buena propina"],["compartió una ensalada grande con una vieja amiga","compartí una ensalada grande con una vieja amiga"]]],
  post:["la oficina de correos","el lugar donde la gente envía cartas y compra estampillas",[["envió una tarjeta de cumpleaños a su hija en Florida","envié una tarjeta de cumpleaños a mi hija en Florida"],["compró diez estampillas","compré diez estampillas"],["envió un paquetito a su bisnieto","envié un paquetito a mi bisnieto"]]],
  gym:["el gimnasio","el lugar donde la gente hace ejercicio y levanta pesas",[["tomó una clase de yoga en silla para mayores","tomé una clase de yoga en silla para mayores"],["caminó despacio alrededor de la pista de afuera","caminé despacio alrededor de la pista de afuera"],["se inscribió en una clase de ejercicios en el agua","me inscribí en una clase de ejercicios en el agua"]]],
  hair:["la peluquería","la tienda del centro comercial donde la gente se corta el pelo",[["se cortó el pelo","me corté el pelo"],["le lavaron y rizaron el pelo","me lavaron y rizaron el pelo"],["le pintaron las uñas de rosado","me pintaron las uñas de rosado"]]],
  pet:["la tienda de mascotas","la tienda del centro comercial donde la gente compra comida para sus gatos y perros",[["compró un juguete para el perro de su amiga","compré un juguete para el perro de mi amiga"],["compró una bolsa de alpiste","compré una bolsa de alpiste"],["le preguntó a la veterinaria por el gato viejo de su amiga","le pregunté a la veterinaria por el gato viejo de mi amiga"]]],
  clothing:["la tienda de ropa","la tienda del centro comercial donde la gente compra camisas, vestidos y pantalones",[["compró un trajecito azul para su bisnieto","compré un trajecito azul para mi bisnieto"],["se probó un abrigo de invierno","me probé un abrigo de invierno"],["compró unas pantuflas suaves","compré unas pantuflas suaves"]]],
  electronics:["la tienda de electrónica","la tienda del centro comercial donde la gente compra teléfonos y televisores",[["compró pilas pequeñas para su audífono","compré pilas pequeñas para mi audífono"],["preguntó cómo hacer videollamadas en su teléfono","pregunté cómo hacer videollamadas en mi teléfono"],["compró un cargador nuevo para el teléfono","compré un cargador nuevo para el teléfono"]]],
  dry:["la tintorería","la tienda del centro comercial donde la gente lleva su ropa a limpiar",[["recogió su blusa de encaje","recogí mi blusa de encaje"],["dejó su abrigo de invierno para que lo limpiaran","dejé mi abrigo de invierno para que lo limpiaran"],["recogió su chaleco rosado de voluntaria","recogí mi chaleco rosado de voluntaria"]]],
  hardware:["la ferretería","la tienda del centro comercial donde la gente compra herramientas y pintura",[["compró un foco nuevo para su cocina","compré un foco nuevo para mi cocina"],["mandó a hacer una copia de la llave de su casa","mandé a hacer una copia de la llave de mi casa"],["compró un martillo pequeño para colgar un cuadro","compré un martillo pequeño para colgar un cuadro"]]],
  bet:["la casa de Bet","la casa a la derecha de la tuya, donde vive la maestra de inglés jubilada",[["tomó una taza de té con Bet","tomé una taza de té con Bet"],["ayudó a Bet con un crucigrama","ayudé a Bet con un crucigrama"]]],
  cordova:["la casa de la familia Córdova","la casa detrás de la tuya, a la izquierda, donde vive la señora mayor que hace tamales",[["comió tamales con Doña Carmen","comí tamales con Doña Carmen"],["rezó el rosario con Doña Carmen","recé el rosario con Doña Carmen"]]],
  sue:["la casa de Sue","la casa a la izquierda de la tuya, donde vive la señora de la peluquería",[["llevó un pastel para el cumpleaños de Tyler","llevé un pastel para el cumpleaños de Tyler"]]],
  christina:["la casa de Christina","la casa detrás de la tuya, a la derecha, donde vive la policía",[["le leyó un cuento a la pequeña Lily","le leí un cuento a la pequeña Lily"]]]},
 rel:{"across from":"enfrente de","next to":"al lado de"},
 roles:{maria:"Soy cajera de la tienda.",agnes:"Soy la panadera de la tienda.",marcus:"Pongo los productos en los estantes.",
  dottie:"Juego bingo aquí casi todos los días.",gene:"Soy el que canta los números del bingo.",victor:"Soy el dueño del casino.",
  gloria:"Soy la recepcionista del hospital.",sam:"Soy guardia de seguridad del hospital.",angela:"Soy la jefa de enfermeras.",
  sofia:"Soy cajera del banco.",doris:"Soy cajera aquí. Cuento el dinero.",ben:"Ayudo a la gente a conseguir préstamos.",
  carlos:"Soy policía.",linda:"Contesto el teléfono y atiendo en la recepción.",ryan:"Soy un policía nuevo.",
  walter:"Manejo un camión de reparto.",frank:"Soy el gerente del almacén.",rosa:"Cuento todas las cajas del almacén.",
  megan:"Soy mesera aquí.",shirley:"Soy la anfitriona. Llevo a la gente a sus mesas.",tyrone:"Lavo los platos aquí.",
  dennis:"Soy el jefe de la oficina de correos.",leo:"Atiendo en la ventanilla. Vendo estampillas.",patty:"Reparto el correo en Main Street.",
  chloe:"Trabajo en la recepción del gimnasio.",lexi:"Enseño clases de yoga y de baile.",jake:"Soy el dueño del gimnasio.",
  jasmine:"Soy estilista.",tony:"Soy el barbero.",sue:"Soy la dueña de la peluquería. ¡También soy tu vecina!",
  emily:"Soy la veterinaria. Cuido a los animales enfermos.",owen:"Vendo comida y juguetes para mascotas.",leon:"Soy el guardia de seguridad del centro comercial.",
  vanessa:"Soy la gerente de la tienda de ropa.",kayla:"Vendo ropa aquí.",raj:"Soy el dueño de la tienda de electrónica.",ethan:"Arreglo teléfonos y computadoras.",mark:"Reparo televisores y lavadoras.",
  soonja:"Soy la dueña de la tintorería.",danny:"Ayudo a mi mamá en la tintorería.",earl:"Trabajo en la ferretería.",miguel:"Soy el dueño de la ferretería. También soy tu vecino.",
  bet:"Soy tu vecina. Fui maestra de inglés.",henry:"Ayudo a los niños a cruzar Main Street.",ahmed:"Manejo un taxi.",
  carmen:"Soy Doña Carmen. Vivo aquí con la familia de mi hijo.",elena:"Soy Elena. Vivo aquí con mi familia.",gladys:"Manejo el autobús de la ciudad.",
  tyler:"Soy Tyler. Vivo aquí con mi mamá, Sue.",lupe:"Tengo un camión de tacos en Main Street.",mia:"Toco la guitarra en la calle.",
  christina:"Soy Christina. Vivo aquí. Soy policía.",ray:"Paso mis días en esta calle.",lily:"Soy Lily. ¡Tengo ocho años!"},
 reasons:{bathroom:"Tenía las manos pegajosas por un rollo de canela, así que subió a lavárselas. Primero se quitó el anillo.",
  bedroom:"Le mostré el collar de perlas de mi abuela y quiso probárselo frente al espejo grande de arriba, al lado de mi cama.",
  kitchen:"Hicimos galletas juntas. Se quitó el anillo porque la masa estaba muy pegajosa.",
  dining:"Tomamos té y pastel de limón en la mesa grande. El anillo le quedaba flojo, así que lo puso al lado de su taza.",
  livingroom:"Estaba muy cansada, así que tomó una siestita frente a la chimenea.",
  closet:"Hacía frío afuera, así que le presté algo abrigador. Se probó tres bufandas y dos abrigos.",
  laundry:"Su blusa de encaje tenía una mancha, así que la lavamos y la planchamos juntas.",
  gameroom:"Jugamos cartas una hora. ¡Baraja las cartas muy rápido!",
  entry:"Se quitó los guantes y la bufanda apenas entró, y se sentó a descansar.",
  pantry:"Quería un frasco de mermelada casera para llevar a casa, así que buscó en todos los estantes donde guardo la comida."},
 ringOk:["¿Su anillo de bodas? Oh, sí. El diamante brillaba como una estrella.","Me acuerdo de su anillo. El diamante brillaba con la luz.","Me mostró su anillo de bodas. El diamante era precioso."],
 ringGone:["Su anillo se veía raro. Tenía un hueco vacío en el medio, pero no le dije nada.","Me fijé en su anillo. No tenía piedra. Se lo dije, pero no me oyó.","El anillo estaba, pero el diamante no. Pensé que era un estilo nuevo."],
 ringHere:"¿Su anillo? Se lo quitó mientras estaba aquí, y no la vi ponérselo otra vez.",
 nope:["¿La señora Dunn? No, ayer no vino aquí. Estoy seguro.","Estuve aquí todo el día ayer y no vi a la señora Dunn.","¿Peggy Dunn? Ayer no. No vino."],
 q:{before:"¿Dónde estuvo antes de venir aquí?",did:"¿La vio ayer?",ring:"¿Notó su anillo?"},
 home:"Me dijo que vino directamente de su casa, de la residencia de mayores cerca del casino.",
 temp:{cold:["Frío.","Brrr, aquí hace mucho frío."],warm:["Tibio.","¡Te estás acercando!"],hot:["¡Caliente!","¡Estás muy cerca!"],veryhot:["¡Muy caliente!","¡Está justo aquí!"]}};
/* v3.29: who served Peggy for each activity (same order as acts). That person tells what she did and noticed her ring. */
const TD_SERVER={store:["maria","agnes","maria"],casino:["dottie","gene","victor"],hospital:["gloria","angela","gloria"],bank:["sofia","ben","doris"],
 police:["linda","carlos","ryan"],warehouse:["walter","rosa","frank"],restaurant:["megan","megan","shirley"],post:["leo","leo","dennis"],gym:["lexi","jake","chloe"],
 hair:["jasmine","jasmine","sue"],pet:["owen","owen","emily"],clothing:["kayla","vanessa","kayla"],electronics:["ethan","ethan","raj"],dry:["soonja","danny","soonja"],
 hardware:["earl","miguel","earl"],bet:["bet","bet"],cordova:["carmen","carmen"],sue:["tyler"],christina:["christina"]};
/* v3.29: what each place is and how it works (vocabulary). Shown with "Listen" and "Ayuda en español". */
const TD_DESC={
 store:["The store sells food and things for the home. You take a cart, choose what you need and pay the cashier at the checkout. The baker makes fresh bread and cookies every morning.","La tienda vende comida y cosas para la casa. Tomas un carrito, eliges lo que necesitas y le pagas a la cajera en la caja. La panadera hace pan y galletas frescas cada mañana."],
 casino:["The casino is a place to play games. People play bingo, cards and other games. The bingo caller says the numbers, and the winner shouts: Bingo!","El casino es un lugar para jugar. La gente juega bingo, cartas y otros juegos. El que canta el bingo dice los números, y el ganador grita: ¡Bingo!"],
 hospital:["At the hospital, doctors and nurses take care of sick people. You check in at the front desk. The hospital also has a pharmacy and a gift shop with flowers, cards and balloons.","En el hospital, los médicos y las enfermeras cuidan a los enfermos. Te registras en la recepción. El hospital también tiene una farmacia y una tienda de regalos con flores, tarjetas y globos."],
 bank:["At the bank, people save money, cash checks and take out cash. You wait in line, and a teller helps you at the window. You can also ask for a loan.","En el banco, la gente ahorra dinero, cobra cheques y saca efectivo. Haces fila y un cajero te atiende en la ventanilla. También puedes pedir un préstamo."],
 police:["At the police station, people report a problem or ask for help. Police officers keep the neighborhood safe. In an emergency, call nine one one.","En la estación de policía, la gente reporta un problema o pide ayuda. Los policías cuidan el vecindario. En una emergencia, llama al nueve uno uno."],
 warehouse:["The warehouse is a very big building full of boxes. Trucks bring boxes in and take boxes out. Workers use forklifts to move heavy things.","El almacén es un edificio muy grande lleno de cajas. Los camiones traen cajas y se llevan cajas. Los trabajadores usan montacargas para mover cosas pesadas."],
 restaurant:["At the restaurant, the hostess takes you to a table. The waitress brings the menu and takes your order. The chef cooks the food. At the end, you pay the check and leave a tip.","En el restaurante, la anfitriona te lleva a una mesa. La mesera trae el menú y toma tu pedido. El chef cocina la comida. Al final, pagas la cuenta y dejas propina."],
 post:["At the post office, people send letters and packages and buy stamps. You wait in line at the window. The mail carrier delivers the mail to every house.","En la oficina de correos, la gente envía cartas y paquetes y compra estampillas. Haces fila en la ventanilla. La cartera reparte el correo en cada casa."],
 gym:["At the gym, people exercise. They lift weights, run on the treadmill and take classes like yoga and dance. There is also a running track outside.","En el gimnasio, la gente hace ejercicio. Levantan pesas, corren en la caminadora y toman clases de yoga y baile. Afuera también hay una pista para correr."],
 hair:["At the hair salon, the stylist washes, cuts and styles women's hair. The barber cuts men's hair and shaves beards. You can also get your nails painted.","En la peluquería, la estilista lava, corta y peina el cabello de las mujeres. El barbero corta el pelo de los hombres y afeita barbas. También te pueden pintar las uñas."],
 pet:["At the pet store, people buy food, toys and beds for their pets. The vet takes care of sick animals.","En la tienda de mascotas, la gente compra comida, juguetes y camas para sus mascotas. La veterinaria cuida a los animales enfermos."],
 clothing:["At the clothing store, people buy shirts, pants, dresses, coats and shoes. You can try on clothes in the fitting room before you pay.","En la tienda de ropa, la gente compra camisas, pantalones, vestidos, abrigos y zapatos. Puedes probarte la ropa en el probador antes de pagar."],
 electronics:["At the electronics store, people buy phones, computers, TVs and batteries. The technicians also fix broken phones and appliances.","En la tienda de electrónica, la gente compra teléfonos, computadoras, televisores y pilas. Los técnicos también arreglan teléfonos y aparatos que no funcionan."],
 dry:["At the dry cleaner, people leave clothes that need special cleaning, like suits, coats and lace blouses. A few days later, they pick them up clean and ironed.","En la tintorería, la gente deja ropa que necesita una limpieza especial, como trajes, abrigos y blusas de encaje. Unos días después, la recoge limpia y planchada."],
 hardware:["At the hardware store, people buy tools, paint, light bulbs and copies of their keys. The workers help you fix things in your house.","En la ferretería, la gente compra herramientas, pintura, focos y copias de sus llaves. Los empleados te ayudan a arreglar cosas de tu casa."],
 bet:["Bet's house is on Main Street, to the right of yours. Bet lives alone. She is a retired English teacher, and she loves to have tea with her friends.","La casa de Bet está en Main Street, a la derecha de la tuya. Bet vive sola. Es maestra de inglés jubilada y le encanta tomar té con sus amigas."],
 cordova:["The Córdova family's house is behind yours, on the left. Miguel, Elena, their son Diego and Miguel's mother, Doña Carmen, live here.","La casa de la familia Córdova está detrás de la tuya, a la izquierda. Aquí viven Miguel, Elena, su hijo Diego y la mamá de Miguel, Doña Carmen."],
 sue:["Sue's house is on Main Street, to the left of yours. Sue lives here with her son, Tyler.","La casa de Sue está en Main Street, a la izquierda de la tuya. Sue vive aquí con su hijo Tyler."],
 christina:["Christina's house is behind yours, on the right. Christina lives here with her husband, Mark, and their daughter, Lily.","La casa de Christina está detrás de la tuya, a la derecha. Christina vive aquí con su esposo Mark y su hija Lily."]};
const TD_TEMP={cold:["Cold.","Brrr, it's freezing here."],warm:["Warm.","You're getting warmer!"],hot:["Hot!","You're very close!"],veryhot:["Very hot!","It's right here!"]};
