/* English at Home · content (help language: Spanish) · Talk to the people · town · police station (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 linda:{name:"Linda Park",short:"Linda",job:"Front desk and 911",rate:.95,pitch:1.05,f:1},
 carlos:{name:"Officer Carlos Mendoza",short:"Officer Mendoza",job:"Police officer",rate:1,pitch:.95},
 ryan:{name:"Officer Ryan Fitzgerald",short:"Officer Ryan",job:"New officer",rate:1.08,pitch:1.05},
 christina:{name:"Officer Christina Brooks",short:"Christina",job:"Police officer",rate:1,pitch:1,f:1},
 holloway:{name:"Captain James Holloway",short:"Captain Holloway",job:"Captain",rate:.88,pitch:.8}});
Object.assign(SH_GREET,{
 linda:{happy:["Good morning. Villa Alta Police, I'm Linda.","Buenos días. Policía de Villa Alta, soy Linda."],busy:["Hello, I'm Linda. The phone is busy today, but I'm listening.","Hola, soy Linda. El teléfono no para hoy, pero le escucho."],tired:["Hello, I'm Linda. It was a long night.","Hola, soy Linda. Fue una noche larga."]},
 carlos:{happy:["Good afternoon! I'm Officer Mendoza.","¡Buenas tardes! Soy el agente Mendoza."],busy:["Good afternoon. Officer Mendoza, Villa Alta Police.","Buenas tardes. Agente Mendoza, policía de Villa Alta."],tired:["Good evening. I'm Officer Mendoza. Three kids and a night shift!","Buenas noches. Soy el agente Mendoza. ¡Tres hijos y turno de noche!"]},
 ryan:{happy:["Hello! I'm Officer Fitzgerald. Ryan! You can call me Officer Ryan!","¡Hola! Soy el agente Fitzgerald. ¡Ryan! ¡Dígame agente Ryan!"],busy:["Hi! Officer Ryan. Let me find a pen.","¡Hola! Agente Ryan. Déjeme buscar un lapicero."],tired:["Hi. Officer Ryan. I did four reports today. Four!","Hola. Agente Ryan. Hoy hice cuatro informes. ¡Cuatro!"]},
 christina:{happy:["Hey, neighbor! Good to see you.","¡Hola! ¡Qué gusto ver a alguien de mi calle!"],busy:["Hi! I'm on duty, but I always have a minute for you.","¡Hola! Estoy de servicio, pero siempre tengo un minuto para usted."],tired:["Hi, neighbor. Double shift today!","Hola. ¡Hoy me tocó turno doble!"]},
 holloway:{happy:["Good morning. I'm Captain Holloway.","Buenos días. Soy el capitán Holloway."],busy:["Come in. Captain Holloway. Please, sit down.","Pase. Capitán Holloway. Siéntese, por favor."],tired:["Good evening. Captain Holloway. Thank you for coming.","Buenas noches. Capitán Holloway. Gracias por venir."]}});
Object.assign(SH_RUDE,{
 linda:["I'm here to help you. Please speak calmly.","Estoy aquí para ayudarle. Hable con calma, por favor."],
 carlos:["Let's keep it respectful, okay? On both sides.","Con respeto, ¿sí? De los dos lados."],
 ryan:["Hey... I'm new, but I have feelings.","Oiga... soy nuevo, pero tengo sentimientos."],
 christina:["Whoa, neighbor. Take a breath and try again.","Epa. Respire e intente otra vez."],
 holloway:["In this station, everybody speaks with respect. Including me.","En esta estación todos hablan con respeto. Yo también."]});
Object.assign(SH_ID,{
 smokefire:["Where there's smoke, there's fire","If there are signs of a problem, there is a problem.","Everybody says that store is closing. Where there's smoke, there's fire.","Cuando el río suena, agua lleva."],
 stayline:["Stay on the line","Don't hang up the phone.","Please stay on the line. A person will help you soon.","No cuelgue, quédese en la línea."],
 pullover:["Pull over","Move your car to the side of the road and stop.","I'm hungry. Pull over! There's a taco truck!","Orillarse, parar el auto a un lado."],
 offhook:["Let someone off the hook","Not punish someone this time.","I was late, but my boss let me off the hook.","Dejarlo pasar, perdonarle una."],
 turnin:["Turn something in","Give it to the person or office in charge.","I found a phone and turned it in at the front desk.","Entregar algo a quien corresponde."],
 rightthing:["Do the right thing","Act in an honest and fair way.","It was hard to tell the truth, but she did the right thing.","Hacer lo correcto."],
 redhanded:["Catch someone red-handed","Find a person while they are doing something wrong.","I caught my son red-handed with the cookies.","Agarrar a alguien con las manos en la masa."],
 sorethumb:["Stick out like a sore thumb","Be very different and easy to see.","He wore a tie to the beach. He stuck out like a sore thumb.","Llamar muchísimo la atención."],
 turndown:["Turn it down","Make the sound lower.","The baby is sleeping. Please turn it down.","Bajar el volumen."],
 hitroof:["Hit the roof","Get very angry.","Dad hit the roof when he saw the phone bill.","Poner el grito en el cielo."],
 broaddaylight:["In broad daylight","During the day, when everybody can see.","They stole the bike in broad daylight!","A plena luz del día."],
 nineyards:["The whole nine yards","Everything, all of it.","The wedding had flowers, a band, the whole nine yards.","Con todo, el paquete completo."],
 cityhall:["You can't fight city hall","It's hard to win against the government or its rules.","The new tax is unfair, but you can't fight city hall.","Contra la burocracia no se puede."],
 slapwrist:["A slap on the wrist","A very small punishment.","He broke the window and got only a slap on the wrist.","Un jalón de orejas, un castigo leve."],
 numbers:["There's safety in numbers","You are safer in a group.","Let's walk home together. There's safety in numbers.","En grupo hay más seguridad."],
 eyeon:["Keep an eye on","Watch something or someone with care.","Can you keep an eye on my bag, please?","Echarle un ojo a algo."],
 keepcool:["Keep your cool","Stay calm.","The baby cried for an hour, but Dad kept his cool.","Mantener la calma."],
 allswell:["All's well that ends well","If the end is good, the problems are not important.","We missed the bus, but we met a new friend. All's well that ends well!","Bien está lo que bien acaba."],
 plotthickens:["The plot thickens","The story gets more interesting and mysterious.","The cake is gone, and the cat is hiding. The plot thickens!","La cosa se complica."],
 jumpconc:["Jump to conclusions","Decide something before you know the facts.","Don't jump to conclusions. Maybe her phone is off.","Sacar conclusiones apresuradas."]});

const SH_POLICE=[
/* 1 ---------- the 911 call ---------- */
{id:"p_911",lv:2,who:["linda"],cast:["linda","christina"],help:1,title:["“911, what's your emergency?”","“911, ¿cuál es su emergencia?”"],
 sum:["You see smoke coming out of a neighbor's window. Call 911: say where, what, and stay on the line.","Ves salir humo por la ventana de una casa vecina. Llama al 911: di dónde, qué pasa y no cuelgues."],idioms:["smokefire","stayline"],
 keys:[["There's smoke coming from a house.","Sale humo de una casa."],["The address is...","La dirección es..."],["I think somebody is inside.","Creo que hay alguien adentro."],["I need the fire department.","Necesito a los bomberos."],["Please hurry!","¡Apúrense, por favor!"],["I don't speak much English.","No hablo mucho inglés."]],
 make(c){return{task:["It's three in the afternoon. Smoke is coming out of number 48 on Main Street, a neighbor's kitchen. You're on the sidewalk with your phone. Call!","Son las tres de la tarde. Sale humo de la cocina del número 48 de Main Street. Estás en la acera con tu teléfono. ¡Llama!"],turns:[
  {easy:[["This is 911. What is the emergency, and where are you?","Aquí el 911. ¿Cuál es la emergencia y dónde está?"],["911. What's going on?","911. ¿Qué pasa?"]],ask:["emergency","An emergency is a dangerous situation that needs help now.","Emergency = emergencia."],
   nt:"911 se dice “nine-one-one” (nunca “nine-eleven”). Lo primero es DÓNDE: si se corta la llamada, ya saben adónde ir.",
   npc:["Nine-one-one. What's the address of your emergency?","Nueve-uno-uno. ¿Cuál es la dirección de su emergencia?"],opts:[
   O("Forty-eight Main Street. There's smoke coming from a house!","Main Street 48. ¡Sale humo de una casa!","ok",{go:"smoke"}),
   O("Help! There's smoke! Please hurry!","¡Auxilio! ¡Hay humo! ¡Apúrense, por favor!","ok",{go:"where"}),
   O("I'm fine, thank you. And you?","Bien, gracias. ¿Y usted?","bad",{fb:["In an emergency, start with the address: Forty-eight Main Street. There's smoke coming from a house!","En una emergencia, empieza por la dirección: Forty-eight Main Street. There's smoke coming from a house!"]})]},
  {id:"where",nt:"Take a breath = respire. Where are you? Si no sabes la dirección, da una referencia: “next to the hair salon”.",
   npc:["Okay, take a breath. I'm sending help, but I need to know where. What's the address?","Bien, respire. Mando ayuda, pero necesito saber adónde. ¿Cuál es la dirección?"],go:"smoke",opts:[O("Number forty-eight, Main Street. The yellow house.","Número cuarenta y ocho, Main Street. La casa amarilla.")]},
  {id:"smoke",easy:[["Do you see fire, or only smoke?","¿Ve fuego o solo humo?"],["Any flames, or just smoke?","¿Llamas o solo humo?"]],ask:["flames","Flames are the orange part of a fire.","Flames = llamas."],
   nt:"Smoke = humo. Flame = llama. It's coming out of = está saliendo de. Refrán: Where there's smoke, there's fire.",
   npc:["Forty-eight Main Street. The fire department is on its way. Do you see flames, or only smoke?","Main Street 48. Los bomberos van en camino. ¿Ve llamas o solo humo?"],opts:[
   O("Only smoke. It's coming out of the kitchen window.","Solo humo. Sale por la ventana de la cocina.","ok",{go:"inside"}),
   O("Smoke, a lot of it. And where there's smoke, there's fire!","Humo, muchísimo. Y donde hay humo, ¡hay fuego!","ok",{go:"inside"}),
   O("Somebody is smoking.","Alguien está fumando.","bad",{fb:["Smoking = fumar. Say: Only smoke. It's coming out of the kitchen window.","Smoking = fumando. Di: Only smoke. It's coming out of the kitchen window."]})]},
  {id:"inside",easy:[["Is there a person in the house?","¿Hay alguna persona en la casa?"],["Anybody in there?","¿Hay alguien ahí?"]],ask:["inside","Inside = in the house.","Inside = adentro."],
   nt:"Is anybody inside? = ¿hay alguien adentro? Si no estás seguro: I think so / I'm not sure. Nunca entres a buscar.",
   npc:["Good. Is anybody inside the house?","Bien. ¿Hay alguien dentro de la casa?"],opts:[
   O("I think so. The car is there, and I can hear music.","Creo que sí. El auto está ahí y oigo música.","ok",{go:"dont"}),
   O("I'm not sure. Can I go in and look?","No sé bien. ¿Puedo entrar a ver?","ok",{go:"no"})]},
  {id:"no",nt:"Do NOT go in = NO entre. Smoke is faster than you = el humo es más rápido que usted. El humo mata antes que el fuego.",
   npc:["No! Do NOT go in. Smoke is faster than you. Stay across the street.","¡No! NO entre. El humo es más rápido que usted. Quédese del otro lado de la calle."],go:"dont",opts:[O("Okay. I'm crossing the street now.","Bien. Ya estoy cruzando la calle.")]},
  {id:"dont",easy:[["Do not hang up. What is your phone number?","No cuelgue. ¿Cuál es su número de teléfono?"],["Stay with me. What's your number?","Quédese conmigo. ¿Su número?"]],ask:["stay on the line","Stay on the line = don't hang up.","Stay on the line = no cuelgue."],
   nt:"Stay on the line = no cuelgue. Si no hablas mucho inglés, di “Spanish, please”: el 911 tiene intérpretes gratis.",
   npc:["Please stay on the line. If you prefer Spanish, I can get an interpreter.","No cuelgue, por favor. Si prefiere español, puedo llamar a un intérprete."],opts:[
   O("Thank you, but I can do it. I'm staying on the line.","Gracias, pero puedo. No voy a colgar.","ok",{go:"shout"}),
   O("Please speak slowly. I understand you.","Hable despacio, por favor. Le entiendo.","ok",{go:"shout"}),
   O("I'm standing in a line.","Estoy haciendo una fila.","bad",{fb:["The line = the phone line. Say: Okay. I'm staying on the line.","The line = la línea del teléfono. Di: Okay. I'm staying on the line."]})]},
  {id:"shout",easy:[["Shout to the people in the house from where you are.","Grite a la gente de la casa desde donde está."],["Yell for them to get out!","¡Grite que salgan!"]],ask:["get out","Get out! = leave the house now!","Get out! = ¡salgan!"],
   nt:"Get out! = ¡salga! Fire! = ¡fuego! Yell / shout = gritar. Desde lejos: la voz puede entrar; tú, no.",
   npc:["Great. From where you are, shout as loud as you can. Tell them to get out!","Muy bien. Desde donde está, grite lo más fuerte que pueda. ¡Dígales que salgan!"],opts:[
   O("FIRE! GET OUT OF THE HOUSE!","¡FUEGO! ¡SALGAN DE LA CASA!","ok",{go:"man"}),
   O("HELLO! THERE'S SMOKE! COME OUTSIDE!","¡HOLA! ¡HAY HUMO! ¡SALGAN!","ok",{go:"man"}),
   O("GO OUT WITH ME!","¡SAL CONMIGO (EN UNA CITA)!","bad",{fb:["Go out with me = a romantic date! Shout: GET OUT!","Go out with me = ¡una cita romántica! Grita: GET OUT!"]})]},
  {id:"man",nt:"(Sale un señor en pijama y con audífonos.) Headphones = audífonos. That's why = por eso. Cough = toser.",
   npc:["What do you see? (A man comes out in pajamas, with big headphones, holding a black pan.)","¿Qué ve? (Sale un señor en pijama, con audífonos grandes y una sartén negra en la mano.)"],opts:[
   O("He's out! He's okay! He's coughing a little.","¡Ya salió! ¡Está bien! Tose un poco.","ok",{go:"eggs"}),
   O("A man in pajamas came out. He has a burned pan.","Salió un señor en pijama. Tiene una sartén quemada.","ok",{go:"eggs"})]},
  {id:"eggs",easy:[["Ask him if another person is in the house.","Pregúntele si hay otra persona en la casa."],["Ask him: anybody else in there?","Pregúntele: ¿alguien más ahí?"]],ask:["anybody else","Anybody else = another person.","Anybody else = alguien más."],
   nt:"Anybody else? = ¿alguien más? Neither he nor the eggs = ni él ni los huevos. (Hizo huevos con la música a todo volumen.)",
   npc:["Good. Ask him: is anybody else inside?","Bien. Pregúntele: ¿hay alguien más adentro?"],opts:[
   O("(To the man) Sir! Is anybody else in the house?","(Al señor) ¡Señor! ¿Hay alguien más en la casa?","ok",{go:"cat"}),
   O("(To the man) Are you alone?","(Al señor) ¿Está solo?","ok",{go:"cat"})]},
  {id:"cat",nt:"(El señor: “Only the eggs! I forgot the eggs!”) Sirens = sirenas. I hear them = las oigo.",
   npc:["(The man says: “Only my eggs! I forgot my eggs!”) (You hear sirens.) That's them. You can hang up when they arrive.","(El señor dice: “¡Solo mis huevos! ¡Olvidé los huevos!”) (Se oyen sirenas.) Son ellos. Puede colgar cuando lleguen."],go:"chris",opts:[O("They're here! Thank you, thank you!","¡Ya llegaron! ¡Gracias, gracias!")]},
  {id:"chris",by:"christina",easy:[["You called very fast. It was only a small kitchen fire, thanks to you.","Usted llamó muy rápido. Gracias a eso solo fue un fuego pequeño."],["Nice work! Five more minutes and it's the whole house.","¡Buen trabajo! Cinco minutos más y era toda la casa."]],ask:["thanks to you","Because of you, in a good way.","Thanks to you = gracias a usted."],
   nt:"Smoke alarm = detector de humo. Battery = pila. Revisa las pilas dos veces al año. Thanks to you = gracias a usted.",
   npc:["(Officer Christina arrives.) Neighbor! Was it you who called? Five more minutes, and we lose the whole house.","(Llega la agente Christina.) ¡Hola! ¿Fue usted quien llamó? Cinco minutos más y se pierde toda la casa."],opts:[
   O("Yes! My hands are still shaking.","¡Sí! Todavía me tiemblan las manos.","ok",{out:"good",re:["That's normal. You gave the address, you stayed outside, you stayed on the line. Perfect call.","Es normal. Dio la dirección, se quedó afuera, no colgó. Una llamada perfecta."]}),
   O("Linda helped me a lot. She's so calm!","Linda me ayudó mucho. ¡Qué calma tiene!","ok",{out:"good",re:["Twenty years on that phone! And tell your neighbor: batteries in the smoke alarm!","¡Veinte años en ese teléfono! Y dígale a su vecino: ¡pilas en el detector de humo!"]}),
   O("Are there any eggs left?","¿Quedaron huevos?","ok",{out:"fair",re:["Ha! Two. They're black, and they're evidence.","¡Ja! Dos. Son negros y son evidencia."]})]}]}}},

/* 2 ---------- the traffic stop ---------- */
{id:"p_stop",lv:2,who:["carlos"],cast:["carlos"],help:1,title:["Pull over!","¡Oríllese!"],
 sum:["You see blue and red lights behind your car. Stay calm, show your papers, and answer Officer Mendoza.","Ves luces azules y rojas detrás de tu auto. Mantén la calma, muestra tus papeles y contesta al agente Mendoza."],idioms:["pullover","offhook"],
 keys:[["Good evening, officer.","Buenas noches, agente."],["license and registration","licencia y registro del vehículo"],["It's in the glove compartment.","Está en la guantera."],["May I reach for it?","¿Puedo alcanzarlo?"],["I didn't see the sign.","No vi la señal."],["Is this a ticket or a warning?","¿Es una multa o una advertencia?"]],
 make(c){return{task:["You're driving home. The sign says 25, and you're driving at 38. Police lights! You stop at the side of the road, in your car.","Vas a tu casa en auto. La señal dice 25 y tú vas a 38 millas. ¡Luces de policía! Te detienes a un lado, dentro del auto."],turns:[
  {easy:[["Please turn off the engine and stay in the car.","Apague el motor y quédese en el auto, por favor."],["Engine off, please. Stay in the car.","Apague el motor. Quédese en el auto."]],ask:["engine","The engine makes the car move.","Engine = motor."],
   nt:"En EE. UU.: quédate DENTRO del auto, motor apagado, ventana abajo y manos sobre el volante (steering wheel). No salgas a saludar.",
   npc:[c.g[0]+" Please stay in the car, and turn off the engine.",c.g[1]+" Quédese en el auto, por favor, y apague el motor."],opts:[
   O("Good evening, officer. My hands are on the wheel.","Buenas noches, agente. Tengo las manos en el volante.","ok",{go:"know"}),
   O("Of course. I'm a little nervous.","Claro. Siento un poco de nervios.","ok",{go:"calm"}),
   O("Hi! I'm going out to say hello!","¡Hola! ¡Voy a salir a saludarlo!","bad",{fb:["Don't get out of the car! Say: Good evening, officer. My hands are on the wheel.","¡No salgas del auto! Di: Good evening, officer. My hands are on the wheel."]})]},
  {id:"calm",nt:"Everybody is nervous = a todos les da nervios. Just a conversation = solo una conversación.",
   npc:["Everybody is! My own mother cried when I stopped her. It's only a conversation.","¡A todos les pasa! Mi propia mamá lloró cuando la paré. Es solo una conversación."],go:"know",opts:[O("You stopped your mother?!","¡¿Paró a su mamá?!"),O("Thank you, officer. I feel better.","Gracias, agente. Ya me siento mejor.")]},
  {id:"know",easy:[["Do you know why I stopped you?","¿Sabe por qué le paré?"],["Any idea why I pulled you over?","¿Se imagina por qué le hice orillarse?"]],ask:["pull over","Pull over = stop the car at the side of the road.","Pull over = orillarse."],
   nt:"Do you know why I pulled you over? Puedes responder sin admitir nada: I'm not sure, officer. O con honestidad.",
   npc:["Do you know why I pulled you over?","¿Sabe por qué le hice orillarse?"],opts:[
   O("I'm not sure, officer. Can you tell me?","No lo sé, agente. ¿Me lo puede decir?","ok",{go:"speed"}),
   O("I think I was going too fast. I'm sorry.","Creo que iba demasiado rápido. Lo siento.","ok",{go:"speed"}),
   O("Because you're bored?","¿Porque se aburre?","rude",{go:"speed"})]},
  {id:"speed",easy:[["The limit here is 25 miles an hour. You were at 38.","El límite aquí es 25 millas por hora. Usted iba a 38."],["You were doing 38 in a 25.","Iba a 38 en zona de 25."]],ask:["speed limit","The speed limit is the fastest you can legally drive.","Speed limit = límite de velocidad."],
   nt:"38 in a 25 = a 38 donde el límite es 25 (millas: 25 mph son 40 km/h). School zone = zona escolar.",
   npc:["You were going thirty-eight in a twenty-five. It's a school zone.","Iba a treinta y ocho en zona de veinticinco. Es una zona escolar."],opts:[
   O("I'm sorry. I didn't see the sign.","Lo siento. No vi la señal.","ok",{go:"papers"}),
   O("You're right. I should drive more slowly here.","Tiene razón. Aquí debo manejar más despacio.","ok",{go:"papers"}),
   O("Thirty-eight? No, I'm older than that!","¿Treinta y ocho? No, ¡tengo más!","bad",{fb:["It's your speed, not your age! Say: I'm sorry. I didn't see the sign.","¡Es tu velocidad, no tu edad! Di: I'm sorry. I didn't see the sign."]})]},
  {id:"papers",easy:[["Show me your driver's license, the car's paper and the insurance card.","Muéstreme la licencia, el papel del auto y la tarjeta del seguro."],["License, registration and proof of insurance, please.","Licencia, registro y seguro, por favor."]],ask:["registration","The registration is the car's official paper.","Registration = registro del vehículo."],
   nt:"Los tres papeles: driver's license, registration, proof of insurance. Glove compartment = guantera (ya nadie guarda guantes).",
   npc:["May I see your license, registration, and proof of insurance?","¿Me muestra la licencia, el registro y el comprobante del seguro?"],opts:[
   O("Yes. They're in the glove compartment. May I reach for them?","Sí. Están en la guantera. ¿Puedo alcanzarlos?","ok",{go:"reach"}),
   O("Sure. My license is in my wallet, in my right pocket.","Claro. La licencia está en mi billetera, en el bolsillo derecho.","ok",{go:"reach"}),
   O("(You put your hand under the seat, fast.)","(Metes la mano debajo del asiento, rápido.)","bad",{fb:["Never move your hands suddenly! Tell the officer first: They're in the glove compartment. May I reach for them?","¡Nunca muevas las manos de golpe! Avisa primero: They're in the glove compartment. May I reach for them?"]})]},
  {id:"reach",nt:"Thank you for telling me = gracias por avisar. Slowly = despacio. Reach for = estirar la mano para tomar algo.",
   npc:["Thank you for telling me first. Go ahead, slowly.","Gracias por avisarme primero. Adelante, despacio."],opts:[
   O("Here you are, officer.","Aquí tiene, agente.","ok",{go:"spanish"}),
   O("Here. Sorry, that's a taco receipt. THIS is the license.","Aquí. Perdón, ese es un recibo de tacos. ESTA es la licencia.","ok",{go:"taco"})]},
  {id:"taco",nt:"Good place = buen lugar. Extra salsa = salsa extra. El agente Mendoza sabe de tacos.",
   npc:["(He reads the receipt.) Four tacos with extra salsa. Good place. But I can't accept it as an ID.","(Lee el recibo.) Cuatro tacos con salsa extra. Buen lugar. Pero no lo puedo aceptar como identificación."],go:"spanish",opts:[O("Ha! Here's the real one.","¡Ja! Aquí está la de verdad.")]},
  {id:"spanish",easy:[["Wait here, please. I will return in two minutes.","Espere aquí. Regreso en dos minutos."],["Sit tight. Be right back.","Quédese ahí. Ya vuelvo."]],ask:["sit tight","Sit tight = wait and don't move.","Sit tight = espere ahí tranquilamente."],
   nt:"Sit tight = espere ahí (nada de apretado). El agente revisa tus datos en su auto. No salgas ni llames por teléfono.",
   npc:["Thank you. Sit tight. I'll be right back.","Gracias. Espere ahí. Ya regreso."],opts:[
   O("Okay, officer. I'll wait here.","Bien, agente. Espero aquí.","ok",{go:"record"}),
   O("Okay. Take your time. Please don't call my mother.","Bien. Tómese su tiempo. Por favor, no llame a mi mamá.","ok",{go:"record"}),
   O("My seat isn't tight.","Mi asiento no está apretado.","bad",{fb:["Sit tight = wait there. Say: Okay, officer. I'll wait here.","Sit tight = espere ahí. Di: Okay, officer. I'll wait here."]})]},
  {id:"record",easy:[["Your record is clean. You have no other tickets.","Su historial está limpio. No tiene otras multas."],["Clean record. Not one ticket. Nice!","Historial limpio. Ni una multa. ¡Muy bien!"]],ask:["record","Your record is the list of your past tickets and problems.","Record = historial."],
   nt:"Clean record = historial limpio. Warning = advertencia: por escrito, sin pagar. Ticket = multa.",
   npc:["(Two minutes later.) Good news. Your record is clean. Not one ticket in your life?","(Dos minutos después.) Buenas noticias. Su historial está limpio. ¿Ni una multa en la vida?"],opts:[
   O("Not one. Is this going to be the first?","Ni una. ¿Esta va a ser la primera?","ok",{go:"warn"}),
   O("I drive carefully. Well... except today.","Manejo con cuidado. Bueno... menos hoy.","ok",{go:"warn"})]},
  {id:"warn",easy:[["I will not give you a ticket today. This is only a warning.","Hoy no le doy una multa. Es solo una advertencia."],["I'm letting you off the hook this time.","Esta vez se la dejo pasar."]],ask:["off the hook","Off the hook = free from punishment.","Off the hook = librarse."],
   nt:"Let you off the hook = dejársela pasar (literal: soltar del anzuelo). This time = esta vez. ¡No habrá segunda!",
   npc:["You were honest and polite, so I'm letting you off the hook. This is a warning, not a ticket. But why were you in a hurry?","Fue honesta su respuesta y habló con respeto, así que se la dejo pasar. Es una advertencia, no una multa. ¿Pero por qué tanta prisa?"],opts:[
   O("My ice cream is melting, officer.","Se me derrite el helado, agente.","ok",{go:"ice"}),
   O("No good reason. I wasn't paying attention.","Por nada. No iba prestando atención.","ok",{go:"end"})]},
  {id:"ice",nt:"Melt = derretirse. What flavor? = ¿de qué sabor? Siempre hay tiempo para la pregunta importante.",
   npc:["...What flavor?","...¿De qué sabor?"],go:"end",opts:[O("Chocolate chip.","De chispas de chocolate."),O("It WAS vanilla. Now it's soup.","ERA de vainilla. Ahora es sopa.")]},
  {id:"end",nt:"Kids cross here = aquí cruzan niños. Get home safe = llegue bien a casa. Put on your blinker = ponga la direccional al salir.",
   npc:["My three kids cross this street every day. So, slowly, okay? Get home safe.","Mis tres hijos cruzan esta calle todos los días. Así que despacio, ¿sí? Llegue bien a casa."],opts:[
   O("I promise. Twenty-five, not one mile more. Thank you, officer.","Lo prometo. Veinticinco, ni una milla más. Gracias, agente.","ok",{out:"good",re:["That's what I like to hear. Good night! And put that ice cream in the freezer.","Eso me gusta oír. ¡Buenas noches! Y meta ese helado al congelador."]}),
   O("Your kids are lucky. Good night, officer.","Sus hijos tienen suerte. Buenas noches, agente.","ok",{out:"good",re:["Tell them that when I ask them to clean their room! Good night.","¡Dígales eso cuando les pido que ordenen el cuarto! Buenas noches."]}),
   O("Can I go now?","¿Ya me puedo ir?","ok",{out:"fair",re:["Yes, you're free to go. Slowly.","Sí, ya se puede ir. Despacio."]})]}]}}},

/* 3 ---------- a wallet on the street ---------- */
{id:"p_wallet",lv:2,who:["ryan"],cast:["ryan","linda"],help:1,title:["I found a wallet","Encontré una billetera"],
 sum:["You found a wallet with $200 inside. Take it to the station, answer Officer Ryan's questions, and meet the owner.","Encontraste una billetera con $200. Llévala a la estación, contesta las preguntas del agente Ryan y conoce a su dueña."],idioms:["turnin","rightthing"],
 keys:[["I found this on the street.","Encontré esto en la calle."],["I'd like to turn it in.","Quiero entregarla."],["There's money inside.","Hay dinero adentro."],["I didn't touch anything.","No toqué nada."],["next to the bus stop","junto a la parada de bus"],["Can you find the owner?","¿Pueden encontrar a la persona dueña?"]],
 make(c){return{task:["On your walk, you found a brown wallet next to the bus stop. There are $200, a photo of a dog and no ID. Do the right thing.","En tu paseo encontraste una billetera café junto a la parada de bus. Tiene $200, la foto de un perro y ninguna identificación. Haz lo correcto."],turns:[
  {easy:[["How can I help you today?","¿En qué le ayudo hoy?"],["What've you got there?","¿Qué trae ahí?"]],ask:["report","A report is a paper with all the facts.","Report = informe, denuncia."],
   nt:"Find (encontrar), found (encontré). Wallet = billetera. Purse = bolso o cartera de mujer. Turn it in = entregarla.",
   npc:[c.g[0]+" Do you want to report a crime?",c.g[1]+" ¿Quiere denunciar un delito?"],opts:[
   O("No. I found a wallet, and I'd like to turn it in.","No. Encontré una billetera y quiero entregarla.","ok",{go:"where"}),
   O("No crime! I found this on the street.","¡Ningún delito! Encontré esto en la calle.","ok",{go:"crime"}),
   O("I founded a wallet.","Fundé una billetera.","bad",{fb:["Find → found. (Founded = fundar una empresa.) Say: I found a wallet.","Find → found. (Founded = fundé.) Di: I found a wallet."]})]},
  {id:"crime",nt:"(Ryan se ve un poco decepcionado: quería un crimen.) Exciting = emocionante.",
   npc:["Oh. (He puts away his big notebook and takes out a small one.) No crime. That's... good! That's very good!","Ah. (Guarda su libreta grande y saca una chica.) Sin delito. Eso es... ¡bueno! ¡Muy bueno!"],go:"where",opts:[O("Sorry, officer. Maybe tomorrow! I'd like to turn in this wallet.","Lo siento, agente. ¡Quizás mañana! Quiero entregar esta billetera.")]},
  {id:"where",easy:[["Where did you find it, and at what time?","¿Dónde la encontró y a qué hora?"],["Where and when?","¿Dónde y cuándo?"]],ask:["bus stop","A bus stop is where you wait for the bus.","Bus stop = parada de bus."],
   nt:"Con DID el verbo va en presente: Where DID you FIND it? Respuesta en pasado: I found it next to the bus stop.",
   npc:["Where did you find it? And what time was it?","¿Dónde la encontró? ¿Y qué hora era?"],opts:[
   O("Next to the bus stop, on Main Street, at about nine.","Junto a la parada de bus, en Main Street, como a las nueve.","ok",{go:"in"}),
   O("On the ground, under the bench. Half an hour ago.","En el suelo, debajo de la banca. Hace media hora.","ok",{go:"in"}),
   O("I did found it at nine.","La encontré a las nueve.","bad",{fb:["In an answer, no did: I found it at nine, next to the bus stop.","En la respuesta va sin did: I found it at nine, next to the bus stop."]})]},
  {id:"in",easy:[["What is inside? Did you open it?","¿Qué hay adentro? ¿La abrió?"],["What's in it?","¿Qué trae?"]],ask:["owner","The owner is the person it belongs to.","Owner = dueño o dueña."],
   nt:"There's (uno) / There are (varios): There are two hundred dollars. Is it honest to look inside? Sí: para buscar un nombre.",
   npc:["Did you look inside?","¿Miró adentro?"],opts:[
   O("Yes, to find a name. There are two hundred dollars and a photo.","Sí, para buscar un nombre. Hay doscientos dólares y una foto.","ok",{go:"count"}),
   O("Yes. There's no ID. Only money, and a picture of a dog.","Sí. No hay identificación. Solo dinero y la foto de un perro.","ok",{go:"dog"})]},
  {id:"dog",nt:"Suspect = sospechoso. Ryan se emociona con facilidad.",
   npc:["A dog! (He writes.) “Suspect: small, white, one brown ear.” ...No, wait. The dog is not a suspect.","¡Un perro! (Escribe.) “Sospechoso: pequeño, blanco, una oreja café”. ...No, espere. El perro no es sospechoso."],go:"count",opts:[O("I think the dog is innocent, officer.","Creo que el perro es inocente, agente.")]},
  {id:"count",easy:[["We must count the money together. Then you sign.","Tenemos que contar el dinero en conjunto. Después usted firma."],["Let's count it together, so everybody's safe.","Lo contamos en equipo y todos tranquilos."]],ask:["sign","Sign = write your name on a paper.","Sign = firmar (también “señal”)."],
   nt:"Count it together = contarlo en conjunto. Pide siempre un recibo cuando entregues dinero o un objeto de valor.",
   npc:["We count it together: twenty, forty, sixty... two hundred. Correct? Please sign here.","Contamos: veinte, cuarenta, sesenta... doscientos. ¿Correcto? Firme aquí, por favor."],opts:[
   O("Correct. Can I have a copy of the report, please?","Correcto. ¿Me da una copia del informe, por favor?","ok",{go:"why"}),
   O("Correct. What happens now?","Correcto. ¿Qué pasa ahora?","ok",{go:"why"})]},
  {id:"why",easy:[["Many people keep the money. Why did you bring it?","Mucha gente se queda con el dinero. ¿Por qué lo trajo?"],["Can I ask you something? Why didn't you just keep it?","¿Le pregunto algo? ¿Por qué no se la quedó?"]],ask:["keep it","Keep it = not give it back.","Keep it = quedárselo."],
   nt:"Do the right thing = hacer lo correcto. If I lost mine... = si yo perdiera la mía... Honest: la h no suena.",
   npc:["Can I ask you something? There's no name in it. Nobody saw you. Why did you bring it?","¿Le pregunto algo? No tiene nombre. Nadie le vio. ¿Por qué la trajo?"],opts:[
   O("Because it's the right thing to do.","Porque es lo correcto.","ok",{go:"phone"}),
   O("Because somebody is looking for it right now, and crying.","Porque alguien la está buscando ahora mismo, llorando.","ok",{go:"phone"}),
   O("Because the dog in the photo was looking at me.","Porque el perro de la foto me estaba mirando.","ok",{go:"phone"})]},
  {id:"phone",by:"linda",nt:"(Linda se asoma con el teléfono en la mano.) Hold on = espere. She says = ella dice. Brown wallet = billetera café.",
   npc:["(Linda looks up from her desk.) Excuse me. I have a lady on the phone. She lost a brown wallet at the bus stop. Officer Ryan, what should we ask her?","(Linda levanta la vista.) Disculpen. Tengo a una señora al teléfono. Perdió una billetera café en la parada. Agente Ryan, ¿qué le preguntamos?"],opts:[
   O("Ask her what's inside! Only the owner knows.","¡Pregúntele qué hay adentro! Solo la dueña lo sabe.","ok",{go:"right"}),
   O("Ask her the color of the dog's ear.","Pregúntele de qué color es la oreja del perro.","ok",{go:"right"}),
   O("Tell her we have two hundred dollars and a dog photo!","¡Dígale que tenemos doscientos dólares y la foto de un perro!","bad",{fb:["Don't tell her the answer! Anybody could say it's theirs. Say: Ask her what's inside!","¡No le des la respuesta! Cualquiera diría que es suya. Di: Ask her what's inside!"]})]},
  {id:"right",nt:"She got it right = acertó. Medicine for the dog = medicina para el perro. Proud = con orgullo.",
   npc:["Smart. (Linda listens, and smiles.) She says: “Two hundred dollars, and my Biscuit. One brown ear.” The money is for his operation.","Muy bien pensado. (Linda escucha y sonríe.) Dice: “Doscientos dólares y mi Biscuit. Una oreja café”. El dinero es para su operación."],by:"linda",go:"lady",opts:[O("Oh, Biscuit! Now I'm the one who's crying.","¡Ay, Biscuit! Ahora quien llora soy yo.")]},
  {id:"lady",by:"ryan",easy:[["She is here. She wants to give you money as a thank-you.","Ya llegó. Quiere darle dinero para agradecerle."],["She's here, and she wants to give you a reward!","¡Está aquí y quiere darle una recompensa!"]],ask:["reward","A reward is a gift because you did something good.","Reward = recompensa."],
   nt:"Reward = recompensa. Puedes aceptarla o no: You're very kind, but I can't accept it. / Thank you, that's very generous.",
   npc:["(A lady runs in and hugs you. And hugs Ryan. And hugs the plant.) She wants to give you a reward! Fifty dollars!","(Entra corriendo una señora y te abraza. Y abraza a Ryan. Y a la planta.) ¡Quiere darle una recompensa! ¡Cincuenta dólares!"],opts:[
   O("Thank you, but keep it for Biscuit. He needs it more.","Gracias, pero guárdelos para Biscuit. Él los necesita más.","ok",{out:"good",re:["(Ryan cleans his eyes.) Six months on this job, and this is my favorite case. And there's no crime in it!","(Ryan se seca los ojos.) Seis meses en este trabajo y es mi caso favorito. ¡Y no hay ningún delito!"]}),
   O("You're very generous. Can I visit Biscuit one day?","Qué generosa. ¿Puedo visitar a Biscuit un día?","ok",{out:"good",re:["She says Sunday! With cake! ...Can I come too? Off duty?","¡Dice que el domingo! ¡Con pastel! ...¿Puedo ir yo también? ¿Sin uniforme?"]}),
   O("Fifty? Great, thanks!","¿Cincuenta? ¡Genial, gracias!","ok",{out:"fair",re:["Well... you earned it! Honest people should win sometimes.","Bueno... ¡se los ganó! La gente honrada también tiene que ganar a veces."]})]}]}}},

/* 4 ---------- the stolen bicycle ---------- */
{id:"p_bike",lv:2,who:["ryan"],cast:["ryan","carlos"],help:1,title:["My bike is gone!","¡No está mi bicicleta!"],
 sum:["Your bicycle disappeared from the front of the café. Describe the bike and the person you saw. Every detail helps.","Tu bicicleta desapareció frente al café. Describe la bicicleta y a la persona que viste. Cada detalle ayuda."],idioms:["redhanded","sorethumb"],
 keys:[["Somebody stole my bike.","Alguien robó mi bicicleta."],["It's red, with a white basket.","Es roja, con una canasta blanca."],["He was wearing a green hat.","Llevaba un gorro verde."],["He was tall and thin.","Era alto y delgado."],["I locked it.","La aseguré con candado."],["Here's a photo.","Aquí tiene una foto."]],
 make(c){return{task:["You left your red bike in front of the café for ten minutes. When you came out, a man was riding away on it! Report it.","Dejaste tu bicicleta roja frente al café diez minutos. Al salir, ¡un hombre se iba en ella! Denúncialo."],turns:[
  {easy:[["What happened? Tell me from the start.","¿Qué pasó? Cuénteme desde el principio."],["What's wrong? You're out of breath!","¿Qué pasa? ¡Viene sin aire!"]],ask:["steal","Steal = take something that isn't yours. Steal, stole, stolen.","Steal = robar (una cosa)."],
   nt:"Steal, stole, stolen = robar una COSA: somebody stole my bike. Rob = asaltar a una PERSONA o un banco: somebody robbed the bank.",
   npc:[c.g[0]+" What happened?",c.g[1]+" ¿Qué pasó?"],opts:[
   O("Somebody stole my bike!","¡Alguien se robó mi bicicleta!","ok",{go:"when"}),
   O("My bike was in front of the café, and now it's gone!","¡Mi bicicleta estaba frente al café y ya no está!","ok",{go:"when"}),
   O("Somebody robbed my bike!","¡Alguien asaltó mi bicicleta!","bad",{fb:["Rob = a person or a bank. For things: Somebody stole my bike!","Rob = a una persona o un banco. Con cosas es steal: Somebody stole my bike!"]})]},
  {id:"when",easy:[["When did it happen? Did you lock the bike?","¿Cuándo pasó? ¿Le puso candado?"],["When? And was it locked?","¿Cuándo? ¿Y tenía candado?"]],ask:["lock","Lock a bike = close it with a chain or a key.","Lock = asegurar con candado; también “candado”."],
   nt:"Lock (verbo) = cerrar con candado; lock (sustantivo) = candado o cerradura. Unlocked = sin candado.",
   npc:["Oh no! A real crime! I mean... I'm sorry! When did it happen? Was it locked?","¡Ay, no! ¡Un delito de verdad! Digo... ¡lo siento! ¿Cuándo pasó? ¿Tenía candado?"],opts:[
   O("Ten minutes ago. And yes, I locked it. He cut the lock.","Hace diez minutos. Y sí, le puse candado. Él lo cortó.","ok",{go:"bike"}),
   O("No... I was only going to be there for ten minutes.","No... Solo iba a estar diez minutos.","ok",{go:"nolock"})]},
  {id:"nolock",nt:"Lesson learned = lección aprendida. Ryan no regaña: anota. Next time = la próxima vez.",
   npc:["Ten minutes is enough, I'm afraid. It's still not your fault. A thief is a thief!","Me temo que diez minutos alcanzan. Igual no es culpa suya. ¡Un ladrón es un ladrón!"],go:"bike",opts:[O("Lesson learned. I'll buy a big lock.","Lección aprendida. Voy a comprar un buen candado.")]},
  {id:"bike",easy:[["What does your bicycle look like?","¿Cómo es su bicicleta?"],["Describe the bike for me.","Descríbame la bicicleta."]],ask:["describe","Describe = say what it looks like.","Describe = describir."],
   nt:"What does it look like? = ¿cómo es? Orden: tamaño, edad, color: a big old red bike. With a basket = con canasta.",
   npc:["(Big notebook.) What does the bike look like?","(Libreta grande.) ¿Cómo es la bicicleta?"],opts:[
   O("It's an old red bike with a white basket and a bell.","Es una bicicleta roja vieja, con canasta blanca y timbre.","ok",{go:"man"}),
   O("Here's a photo. I call her Lupita.","Aquí hay una foto. Le digo Lupita.","ok",{go:"lupita"}),
   O("It's a bike red old.","Es una bicicleta roja vieja.","bad",{fb:["Adjectives go before the noun: It's an old red bike.","Los adjetivos van antes: It's an old red bike."]})]},
  {id:"lupita",nt:"Missing = desaparecida. Ryan escribe: “MISSING: Lupita. Red. Beautiful.”",
   npc:["Lupita! (He writes.) “Missing: Lupita. Red. Beautiful bell.” We'll find her!","¡Lupita! (Escribe.) “Desaparecida: Lupita. Roja. Lindo timbre”. ¡La vamos a encontrar!"],go:"man",opts:[O("Thank you, officer. She's part of the family.","Gracias, agente. Es parte de la familia.")]},
  {id:"man",easy:[["Did you see the person? What did they look like?","¿Vio a la persona? ¿Cómo era?"],["Did you get a look at the guy?","¿Alcanzó a verlo?"]],ask:["thief","A thief is a person who steals. Plural: thieves.","Thief = ladrón; plural: thieves."],
   nt:"Describir gente: He was tall and thin (era). He had a beard (tenía barba). He was wearing a hat (llevaba puesto).",
   npc:["Now the thief. Did you see him?","Ahora el ladrón. ¿Lo vio?"],opts:[
   O("Only from behind. He was tall and thin.","Solo de espaldas. Era alto y delgado.","ok",{go:"wear"}),
   O("Yes! He had a gray beard and long legs.","¡Sí! Tenía barba gris y piernas largas.","ok",{go:"wear"}),
   O("Yes. He was having a beard.","Sí. Estaba teniendo barba.","bad",{fb:["No -ing here: He had a beard.","Aquí no va -ing: He had a beard."]})]},
  {id:"wear",easy:[["What clothes did he have on?","¿Qué ropa llevaba?"],["What was he wearing?","¿Qué llevaba puesto?"]],ask:["wear","Wear = have clothes on your body.","Wear = llevar puesto."],
   nt:"Stick out like a sore thumb = llamar muchísimo la atención (literal: como un pulgar hinchado).",
   npc:["What was he wearing?","¿Qué llevaba puesto?"],opts:[
   O("A green hat, purple pants, and yellow boots.","Un gorro verde, pantalón morado y botas amarillas.","ok",{go:"thumb"}),
   O("I remember his boots. They were bright yellow!","Me acuerdo de las botas. ¡Eran amarillo chillón!","ok",{go:"thumb"})]},
  {id:"thumb",nt:"With those clothes = con esa ropa. He'll be easy to find = va a ser fácil encontrarlo.",
   npc:["Yellow boots?! He'll stick out like a sore thumb! Even I can find him!","¡¿Botas amarillas?! ¡Va a llamar muchísimo la atención! ¡Hasta yo puedo encontrarlo!"],opts:[
   O("I believe in you, Officer Ryan!","¡Confío en usted, agente Ryan!","ok",{go:"radio"}),
   O("Whose thumb? Is he hurt?","¿El pulgar de quién? ¿Está herido?","ok",{go:"radio"})]},
  {id:"radio",by:"carlos",easy:[["I have a man here. Yellow boots. He is on a red bicycle.","Tengo aquí a un hombre. Botas amarillas. Va en una bicicleta roja."],["Uh, Ryan? You're not gonna believe this.","Eh, ¿Ryan? No me lo vas a creer."]],ask:["red-handed","Caught red-handed = caught while doing it.","Red-handed = con las manos en la masa."],
   nt:"(Suena la radio.) Ring the bell = tocar el timbre. Caught red-handed = agarrado con las manos en la masa.",
   npc:["(The radio: it's Officer Mendoza.) Ryan? I'm at the park. I have a man in yellow boots on a red bike. He's ringing the bell at everybody.","(La radio: es el agente Mendoza.) ¿Ryan? Estoy en el parque. Tengo a un hombre de botas amarillas en una bicicleta roja. Le toca el timbre a todo el mundo."],opts:[
   O("That's him! And that's Lupita's bell!","¡Es él! ¡Y ese es el timbre de Lupita!","ok",{go:"redh"}),
   O("Caught red-handed! Is my bike okay?","¡Con las manos en la masa! ¿Está bien mi bicicleta?","ok",{go:"redh"})]},
  {id:"redh",by:"ryan",easy:[["We caught him! You will have your bicycle today.","¡Lo atrapamos! Hoy mismo tiene su bicicleta."],["Got him! Case closed!","¡Lo tenemos! ¡Caso cerrado!"]],ask:["case closed","Case closed = the problem is finished.","Case closed = caso cerrado."],
   nt:"Case closed = caso cerrado. Serial number = número de serie: anótalo y tómale una foto, así pruebas que es tuya.",
   npc:["CASE CLOSED! My first one! One more thing: do you have the serial number, to prove it's yours?","¡CASO CERRADO! ¡El primero! Una cosa más: ¿tiene el número de serie, para probar que es suya?"],opts:[
   O("Yes! It's in the photo, under the seat.","¡Sí! Está en la foto, debajo del asiento.","ok",{out:"good",re:["You're a professional! Come on, let's go get Lupita. You can turn on the siren! ...No. You can't. Sorry.","¡Qué profesional! Vamos por Lupita. ¡Puede encender la sirena! ...No. No puede. Perdón."]}),
   O("No, but she knows my voice.","No, pero reconoce mi voz.","ok",{out:"good",re:["(He writes: “The bike knows the owner's voice.”) The Captain is going to love this report.","(Escribe: “La bicicleta reconoce la voz”.) Al capitán le va a encantar este informe."]}),
   O("Can I just have my bike?","¿Me dan mi bicicleta y ya?","ok",{out:"fair",re:["Of course! Sorry. I'm just so happy!","¡Claro! Perdón. ¡Es que qué alegría!"]})]}]}}},

/* 5 ---------- too much noise ---------- */
{id:"p_noise",lv:2,who:["carlos"],cast:["carlos"],help:1,title:["The music is too loud","La música está muy alta"],
 sum:["It's 11:30 at night and your party is loud. A neighbor called the police. Officer Mendoza is at the door... and he can smell the food.","Son las 11:30 de la noche y tu fiesta hace ruido. Alguien llamó a la policía. El agente Mendoza está en la puerta... y huele la comida."],idioms:["turndown","hitroof"],
 keys:[["Is there a problem, officer?","¿Hay algún problema, agente?"],["I didn't know it was so loud.","No sabía que estaba tan fuerte."],["We'll turn it down.","Vamos a bajarla."],["It's my cousin's birthday.","Es el cumpleaños de mi primo."],["It won't happen again.","No va a volver a pasar."],["after eleven","después de las once"]],
 make(c){return{task:["It's your cousin's birthday. Thirty people are singing in your living room. The doorbell rings: it's the police.","Es el cumpleaños de tu primo. Treinta personas cantan en tu sala. Suena el timbre: es la policía."],turns:[
  {easy:[["Do you live in this house?","¿Vive en esta casa?"],["Is this your place?","¿Esta es su casa?"]],ask:["doorbell","You push it, and it rings in the house.","Doorbell = timbre."],
   nt:"Sal y cierra un poco la puerta: se oye mejor. Is there a problem, officer? = frase neutra y respetuosa para empezar.",
   npc:[c.g[0]+" Is this your house?",c.g[1]+" ¿Esta es su casa?"],opts:[
   O("Yes, it is. Is there a problem, officer?","Sí. ¿Hay algún problema, agente?","ok",{go:"loud"}),
   O("WHAT? SORRY, I CAN'T HEAR YOU! THE MUSIC!","¿QUÉ? ¡PERDÓN, NO LE OIGO! ¡LA MÚSICA!","ok",{go:"what"}),
   O("Who called you? Tell me who!","¿Quién lo llamó? ¡Dígame quién!","rude",{go:"loud"})]},
  {id:"what",nt:"That's the problem = ese es el problema. (Se lo escribe en su libreta y te la muestra.)",
   npc:["(He writes in his notebook and shows you: “THAT IS THE PROBLEM.”)","(Escribe en su libreta y te la muestra: “ESE ES EL PROBLEMA”.)"],go:"loud",opts:[O("(You close the door.) Oh! I'm so sorry, officer.","(Cierras la puerta.) ¡Ah! Perdón, agente.")]},
  {id:"loud",easy:[["A neighbor called. The music is too strong for this time.","Alguien del barrio llamó. La música está muy fuerte para esta hora."],["We got a noise complaint.","Nos llegó una queja por ruido."]],ask:["complaint","A complaint is when a person says something is bad.","Complaint = queja."],
   nt:"Noise complaint = queja por ruido. Loud = fuerte (sonido); strong es fuerza física: “loud music”, no “strong music”.",
   npc:["We got a noise complaint. It's eleven thirty, and the music is very loud.","Nos llegó una queja por ruido. Son las once y media y la música está muy fuerte."],opts:[
   O("I'm sorry. I didn't know it was so loud.","Lo siento. No sabía que estaba tan fuerte.","ok",{go:"why"}),
   O("Oh no. We'll turn it down right now.","Ay, no. La bajamos ahora mismo.","ok",{go:"why"}),
   O("I'm sorry. The music is very strong.","Lo siento. La música está muy fuerte.","bad",{fb:["For sound, use loud: I didn't know it was so loud.","Para el sonido se usa loud: I didn't know it was so loud."]})]},
  {id:"why",easy:[["What are you celebrating?","¿Qué celebran?"],["What's the occasion?","¿Cuál es el motivo?"]],ask:["celebrate","Celebrate = have a party for something special.","Celebrate = celebrar."],
   nt:"What's the occasion? = ¿qué celebran? Turn forty = cumplir cuarenta: My cousin is turning forty.",
   npc:["Thank you. What are you celebrating?","Gracias. ¿Qué celebran?"],opts:[
   O("My cousin is turning forty. He's singing. I'm sorry for that, too.","Mi primo cumple cuarenta. Está cantando. También pido perdón por eso.","ok",{go:"sing"}),
   O("It's a birthday party. Did somebody hit the roof?","Es un cumpleaños. ¿Alguien puso el grito en el cielo?","ok",{go:"roof"}),
   O("My cousin is completing forty years.","Mi primo está completando cuarenta años.","bad",{fb:["For birthdays, say turn: My cousin is turning forty.","Con la edad se usa turn: My cousin is turning forty."]})]},
  {id:"sing",nt:"Is that singing? = ¿eso es cantar? Coyote suena distinto en inglés: “kai-óu-ti”.",
   npc:["That's singing? The neighbor told us it was a coyote.","¿Eso es cantar? La persona que llamó dijo que era un coyote."],go:"rule",opts:[O("Ha! He'll be so proud. What's the rule about noise?","¡Ja! Le va a encantar. ¿Cuál es la regla del ruido?")]},
  {id:"roof",nt:"Hit the roof = poner el grito en el cielo. The baby just fell asleep = el bebé se acababa de dormir.",
   npc:["Yes. Their baby just fell asleep... and then your cousin sang. They hit the roof.","Sí. Su bebé se acababa de dormir... y entonces cantó su primo. Pusieron el grito en el cielo."],go:"rule",opts:[O("Oh, a baby! I feel terrible. What's the rule?","¡Ay, un bebé! Qué pena. ¿Cuál es la regla?")]},
  {id:"rule",easy:[["After ten at night, the neighbors must not hear your music.","Después de las diez de la noche, los vecinos no deben oír su música."],["Quiet hours start at ten.","Las horas de silencio empiezan a las diez."]],ask:["quiet hours","Quiet hours = the time when you can't make noise.","Quiet hours = horario de silencio."],
   nt:"Quiet hours = horario de silencio; en muchas ciudades de 10 p. m. a 7 a. m. (cada ciudad tiene su regla: pregunta en la tuya).",
   npc:["In this town, quiet hours are from ten at night to seven in the morning. You can have a party. The street can't hear it.","En este pueblo, el horario de silencio va de diez de la noche a siete de la mañana. Puede haber fiesta. La calle no debe oírla."],opts:[
   O("I understand. We'll close the windows and turn it down.","Entiendo. Cerramos las ventanas y la bajamos.","ok",{go:"fine"}),
   O("So we can dance, but quietly? In socks?","¿Entonces podemos bailar, pero sin ruido? ¿En calcetines?","ok",{go:"fine"}),
   O("We'll turn down.","Vamos a rechazar.","bad",{fb:["Turn IT down (el volumen). Say: We'll turn it down.","Turn IT down (bajar el volumen). Di: We'll turn it down."]})]},
  {id:"fine",easy:[["Is there a fine? Not today. But if I come back, yes.","¿Hay multa? Hoy no. Pero si vuelvo, sí."],["No fine tonight. Don't make me come back!","Hoy sin multa. ¡No me haga volver!"]],ask:["fine","A fine = money you pay because you broke a rule.","A fine = una multa (también “bien”)."],
   nt:"Fine = bien, pero A fine = una multa. “I'm fine” y “I have a fine” ¡son noticias muy distintas!",
   npc:["Exactly. No fine tonight. But if I come back, there's a fine.","Exacto. Hoy no hay multa. Pero si tengo que volver, sí."],opts:[
   O("You won't come back, I promise. It won't happen again.","No va a volver, se lo prometo. No pasa otra vez.","ok",{go:"smell"}),
   O("You can come back, but only to eat!","Puede volver, ¡pero solo a comer!","ok",{go:"smell"}),
   O("I'm fine too, thank you.","Yo también estoy bien, gracias.","bad",{fb:["A fine = multa! Say: You won't come back, I promise.","¡A fine = una multa! Di: You won't come back, I promise."]})]},
  {id:"smell",easy:[["Something smells very good. What is it?","Algo huele muy bien. ¿Qué es?"],["...Is that carnitas?","...¿Eso son carnitas?"]],ask:["smell","You smell with your nose.","Smell = oler, olor."],
   nt:"Smell = oler: It smells good (sin “like”). It smells LIKE chicken = huele A pollo. On duty = de servicio.",
   npc:["Good. (He smells the air.) ...Is that my mother's recipe? What are you cooking?","Bien. (Huele el aire.) ...¿Esa es la receta de mi mamá? ¿Qué están cocinando?"],opts:[
   O("Tamales, officer. Would you like one?","Tamales, agente. ¿Quiere uno?","ok",{go:"duty"}),
   O("My aunt's tamales. She'll be offended if you say no.","Los tamales de mi tía. Se ofende si dice que no.","ok",{go:"duty"})]},
  {id:"duty",nt:"I'm on duty = estoy de servicio. Off duty = fuera de servicio. To go = para llevar. (Tu tía ya viene con una bolsa.)",
   npc:["I can't, I'm on duty. (Your aunt is already there with a bag of six.) ...But I can't fight with an aunt.","No puedo, estoy de servicio. (Tu tía ya está ahí con una bolsa de seis.) ...Pero con una tía no se discute."],opts:[
   O("Nobody can! Good night, officer, and thank you.","¡Nadie puede! Buenas noches, agente, y gracias.","ok",{out:"good",re:["Good night! Happy birthday to the coyote! And take two tamales to that baby's parents tomorrow.","¡Buenas noches! ¡Feliz cumpleaños al coyote! Y mañana llévele dos tamales a los papás de ese bebé."]}),
   O("Tomorrow I'll say sorry to the neighbors, with tamales.","Mañana les pido perdón a los vecinos, con tamales.","ok",{out:"good",re:["That's better than any fine. You understand how a street works.","Eso es mejor que cualquier multa. Usted entiende cómo funciona una calle."]}),
   O("Bye! ...Turn it up, everybody!","¡Chao! ...¡Súbanle, todos!","ok",{out:"fair",re:["I can still hear you! (Everybody takes off their shoes. Now it's a party in socks.)","¡Todavía le oigo! (Todos se quitan los zapatos. Ahora es una fiesta en calcetines.)"]})]}]}}},
/* 6 ---------- the witness ---------- */
{id:"p_witness",lv:2,who:["holloway"],cast:["holloway"],help:1,title:["The witness","Testigo de un choque"],
 sum:["You saw two cars crash on Main Street. The Captain needs your statement: what happened first, and what happened next.","Viste chocar dos autos en Main Street. El capitán necesita tu declaración: qué pasó primero y qué pasó después."],idioms:["broaddaylight","nineyards"],
 keys:[["I saw the accident.","Vi el accidente."],["I was crossing the street.","Yo estaba cruzando la calle."],["The light was red.","El semáforo estaba en rojo."],["The blue car hit the van.","El auto azul chocó la camioneta."],["I'm sure about that.","De eso no tengo duda."],["I don't remember.","No me acuerdo."]],
 make(c){return{task:["Yesterday at noon, a blue car went through a red light and hit a white van. Nobody was hurt. You saw everything from the corner.","Ayer a mediodía, un auto azul se pasó la luz roja y chocó una camioneta blanca. Nadie salió herido. Lo viste todo desde la esquina."],turns:[
  {easy:[["You saw the accident. Will you tell me about it?","Usted vio el accidente. ¿Me lo cuenta?"],["So, you saw the crash?","Entonces, ¿vio el choque?"]],ask:["witness","A witness is a person who saw what happened.","Witness = testigo."],
   nt:"Witness = testigo. Statement = declaración. Crash = choque. Solo cuenta lo que viste, no lo que te contaron.",
   npc:[c.g[0]+" Thank you for being a witness. What did you see?",c.g[1]+" Gracias por ser testigo. ¿Qué vio?"],opts:[
   O("I saw the accident. A blue car hit a white van.","Vi el accidente. Un auto azul chocó una camioneta blanca.","ok",{go:"where"}),
   O("I saw everything, Captain. The whole nine yards!","Lo vi todo, capitán. ¡De principio a fin!","ok",{go:"yards"}),
   O("I seen the accident.","He visto el accidente.","bad",{fb:["See, saw, seen: I SAW the accident.","See, saw, seen: I SAW the accident."]})]},
  {id:"yards",nt:"The whole nine yards = todo completo. Bet fue su maestra: por eso el capitán ama las palabras exactas.",
   npc:["“The whole nine yards.” Mrs. Walker taught me that one when I was twelve. Good. Then give me all nine.","“The whole nine yards”. Esa me la enseñó la Sra. Walker a los doce. Bien. Entonces cuénteme todo."],go:"where",opts:[O("Bet was your teacher?! Okay. A blue car hit a white van.","¡¿Bet fue su maestra?! Bien. Un auto azul chocó una camioneta blanca.")]},
  {id:"where",easy:[["Where were you, and what were you doing?","¿Dónde estaba y qué estaba haciendo?"],["Where were you standing?","¿En qué lugar estaba?"]],ask:["corner","The corner is where two streets meet.","Corner = esquina."],
   nt:"Was/were + -ing = lo que estaba pasando: I was waiting at the corner. Pasado simple = lo que ocurrió: the car hit the van.",
   npc:["Where were you, and what were you doing?","¿Dónde estaba y qué estaba haciendo?"],opts:[
   O("I was waiting at the corner. I wanted to cross the street.","Estaba esperando en la esquina. Quería cruzar la calle.","ok",{go:"light"}),
   O("I was at the corner, eating a hot dog.","Estaba en la esquina, comiendo un hot dog.","ok",{go:"hotdog"}),
   O("I was wait at the corner.","Yo estaba espera en la esquina.","bad",{fb:["Was + -ing: I was waiting at the corner.","Was + -ing: I was waiting at the corner."]})]},
  {id:"hotdog",nt:"Is it important? = ¿es importante? Every detail = cada detalle. Mustard = mostaza.",
   npc:["(He writes: “Hot dog.”) With mustard?","(Escribe: “Hot dog”.) ¿Con mostaza?"],go:"light",opts:[O("Yes. Is it important?","Sí. ¿Es importante?"),O("With mustard. I dropped it when they crashed.","Con mostaza. Se me cayó cuando chocaron.")]},
  {id:"light",easy:[["What color was the traffic light for the blue car?","¿De qué color estaba el semáforo para el auto azul?"],["Who had the green light?","¿Quién tenía la luz verde?"]],ask:["traffic light","A traffic light is red, yellow and green.","Traffic light = semáforo."],
   nt:"Run a red light = pasarse la luz roja (run, ran). Traffic light = semáforo. Yellow light = amarilla.",
   npc:["Every detail is important. Now the traffic light. What color was it for the blue car?","Todo detalle importa. Ahora el semáforo. ¿De qué color estaba para el auto azul?"],opts:[
   O("It was red. The blue car ran the red light.","Estaba en rojo. El auto azul se pasó la luz roja.","ok",{go:"sure"}),
   O("Red. The van had the green light.","En rojo. La camioneta tenía la verde.","ok",{go:"sure"}),
   O("The red light was running.","La luz roja estaba corriendo.","bad",{fb:["The car “runs” the light: The blue car ran the red light.","El auto es el que “runs” la luz: The blue car ran the red light."]})]},
  {id:"sure",easy:[["Are you completely sure?","¿Lo puede asegurar por completo?"],["A hundred percent?","¿Al cien por ciento?"]],ask:["sure","Sure = you have no doubt.","Sure = sin duda."],
   nt:"I'm sure = no tengo duda. I think = creo. In broad daylight = a plena luz del día. Di la diferencia: a un juez le importa.",
   npc:["Are you sure? The driver says it was yellow.","¿Puede asegurarlo? Quien manejaba dice que estaba en amarillo."],opts:[
   O("I'm sure. It was noon, in broad daylight.","Sin duda. Era mediodía, a plena luz del día.","ok",{go:"after"}),
   O("I'm sure. My light said “Walk,” so his was red.","Sin duda. Mi señal decía “Walk”, así que la suya estaba en rojo.","ok",{go:"after"})]},
  {id:"after",easy:[["What happened after the crash?","¿Qué pasó después del choque?"],["Then what?","¿Y luego?"]],ask:["get out of","Get out of the car = leave the car.","Get out of the car = bajarse del auto."],
   nt:"Conectores para contar: first = primero, then = luego, after that = después, finally = al final.",
   npc:["Very clear. (He writes slowly, with beautiful letters.) What happened next?","Muy claro. (Escribe despacio, con letra preciosa.) ¿Qué pasó después?"],opts:[
   O("First, both drivers got out. Then they started to shout.","Primero, los dos se bajaron. Luego empezaron a gritar.","ok",{go:"say"}),
   O("After that, I called 911, and I stayed there.","Después de eso llamé al 911 y me quedé ahí.","ok",{go:"say"})]},
  {id:"say",nt:"Citar a otra persona: He said that he was late. What exactly? = ¿qué exactamente? On the phone = al teléfono.",
   npc:["Did the driver of the blue car say anything?","¿Dijo algo la persona del auto azul?"],opts:[
   O("He said, “I only looked at my phone for one second.”","Dijo: “Solo miré el teléfono un segundo”.","ok",{go:"one"}),
   O("Yes, but I don't remember the exact words.","Sí, pero no recuerdo las palabras exactas.","ok",{go:"exact"})]},
  {id:"exact",nt:"Don't guess = no adivine. “I don't remember” es una respuesta honesta y válida en una declaración.",
   npc:["Then don't guess. “I don't remember” is a good answer. Too many people invent.","Entonces no adivine. “No me acuerdo” es buena respuesta. Demasiada gente inventa."],go:"one",opts:[O("It was something about his phone. That's all I know.","Era algo sobre su teléfono. Es todo lo que sé.")]},
  {id:"one",easy:[["One second is enough. Thank you. Please read this and sign it.","Un segundo basta. Gracias. Lea esto y fírmelo, por favor."],["One second's all it takes. Read it, then sign.","Con un segundo basta. Léalo y luego firme."]],ask:["statement","A statement is the official story of what you saw.","Statement = declaración."],
   nt:"Lee SIEMPRE antes de firmar y pide que corrijan: “This isn't right.” Tienes derecho a un intérprete.",
   npc:["One second. That's all it takes. Now, please read your statement before you sign it.","Un segundo. Con eso basta. Ahora lea su declaración antes de firmarla, por favor."],opts:[
   O("Wait. It says the van was blue. The CAR was blue.","Espere. Dice que la camioneta era azul. El AUTO era azul.","ok",{go:"end"}),
   O("Everything is correct. But “mustard” has a T in the middle.","Todo está bien. Pero “mustard” lleva T en medio.","ok",{go:"end"}),
   O("I don't need to read it. Where do I sign?","No necesito leerla. ¿Dónde firmo?","bad",{fb:["Always read before you sign! Look: It says the van was blue. The CAR was blue.","¡Lee siempre antes de firmar! Mira: It says the van was blue. The CAR was blue."]})]},
  {id:"end",nt:"I stand corrected = tiene razón, me corrijo (frase elegante). Thirty-five years = treinta y cinco años de servicio.",
   npc:["...I stand corrected. In thirty-five years, very few people read it. Mrs. Walker would be proud of you.","...Me corrijo. En treinta y cinco años, muy poca gente la lee. La Sra. Walker sentiría orgullo de usted."],opts:[
   O("Thank you, Captain. I'll tell her you said hello.","Gracias, capitán. Le digo que usted le manda saludos.","ok",{out:"good",re:["Please do. And don't tell her about “mustard.” She'll make me write it fifty times.","Por favor. Y no le cuente lo de “mustard”. Me hace escribirlo cincuenta veces."]}),
   O("I'm glad I could help. Nobody was hurt, that's what matters.","Qué bueno poder ayudar. Nadie salió herido, eso es lo que importa.","ok",{out:"good",re:["Exactly right. A van can be fixed. Good day, and thank you.","Así es. Una camioneta se arregla. Que tenga buen día, y gracias."]}),
   O("Can the city pay for my hot dog?","¿La ciudad me paga el hot dog?","ok",{out:"fair",re:["(He looks at you for ten seconds.) ...No.","(Te mira diez segundos.) ...No."]})]}]}}},

/* 7 ---------- the parking ticket ---------- */
{id:"p_ticket",lv:2,who:["linda"],cast:["linda"],help:1,title:["The parking ticket","La multa de estacionamiento"],
 sum:["There's a $60 ticket on your car, but the sign was behind a tree. Ask Linda if you must pay, or if you can contest it.","Hay una multa de $60 en tu auto, pero el letrero estaba detrás de un árbol. Pregúntale a Linda si debes pagarla o puedes reclamar."],idioms:["cityhall","slapwrist"],
 keys:[["I got a parking ticket.","Me pusieron una multa de estacionamiento."],["I'd like to contest it.","Quiero impugnarla."],["I couldn't see the sign.","No se veía el letrero."],["I took a photo.","Tomé una foto."],["What's the deadline?","¿Cuál es la fecha límite?"],["Do I have to go to court?","¿Tengo que ir al juzgado?"]],
 make(c){return{task:["Yesterday you parked on Oak Street. You got a $60 ticket for “No Parking.” But the sign is behind a big tree! You have photos.","Ayer te estacionaste en Oak Street. Te pusieron una multa de $60 por “No Parking”. ¡Pero el letrero está detrás de un árbol enorme! Tienes fotos."],turns:[
  {easy:[["How can I help you today?","¿En qué le ayudo hoy?"],["What's that yellow paper, dear?","¿Y ese papelito amarillo?"]],ask:["ticket","A ticket here = a paper that says you must pay money.","Ticket = multa (también “boleto”)."],
   nt:"Ticket = multa y también boleto (de cine, de avión). Si dices “I got two tickets!”, aclara cuáles.",
   npc:[c.g[0]+" What can I do for you?",c.g[1]+" ¿En qué le ayudo?"],opts:[
   O("I got a parking ticket, but I don't think it's fair.","Me pusieron una multa de estacionamiento, pero no me parece justa.","ok",{go:"why"}),
   O("Hello, Linda. I have a question about this ticket.","Hola, Linda. Tengo una pregunta sobre esta multa.","ok",{go:"why"}),
   O("I won a ticket yesterday!","¡Ayer me gané una multa!","bad",{fb:["You don't win it; you get it: I got a parking ticket.","Una multa no se “win”, se “get”: I got a parking ticket."]})]},
  {id:"why",easy:[["Why do you think it is not fair?","¿Por qué piensa que no es justa?"],["What's the story?","¿Qué pasó?"]],ask:["fair","Fair = the same and right for everybody.","Fair = justo (también “feria”)."],
   nt:"Fair = justo. Unfair = injusto. Couldn't see = no pude ver. Behind = detrás de. Branches = ramas.",
   npc:["Let me see. Oak Street, no parking, sixty dollars. Why isn't it fair?","Veamos. Oak Street, prohibido estacionar, sesenta dólares. ¿Por qué no es justa?"],opts:[
   O("There's a sign, but it's behind a big tree. I couldn't see it.","Hay un letrero, pero está detrás de un árbol grande. No se veía.","ok",{go:"photo"}),
   O("The tree is hiding the sign! It's the tree's fault.","¡El árbol tapa el letrero! La culpa es del árbol.","ok",{go:"tree"})]},
  {id:"tree",nt:"I can't give a ticket to a tree = no puedo multar a un árbol. Fault = culpa.",
   npc:["Ha! I can't give a ticket to a tree. I asked once. But that is a real reason, you know.","¡Ja! No puedo multar a un árbol. Una vez pregunté. Pero sí es una razón de verdad."],go:"photo",opts:[O("Really? So I can do something about it?","¿En serio? ¿Entonces puedo hacer algo?")]},
  {id:"photo",easy:[["You have two choices: pay it, or contest it.","Tiene dos opciones: pagarla o impugnarla."],["Pay up, or fight it.","Pagar o pelearla."]],ask:["contest","Contest a ticket = say officially that it's a mistake.","Contest = impugnar."],
   nt:"Contest (verbo, “contést”) = impugnar. Contest (sustantivo, “cóntest”) = concurso. ¡Cambia el acento!",
   npc:["You have two choices. You can pay it, or you can contest it. Do you have proof?","Tiene dos opciones. Puede pagarla o impugnarla. ¿Tiene pruebas?"],opts:[
   O("Yes, I took photos of the tree and the sign.","Sí, tomé fotos del árbol y del letrero.","ok",{go:"show"}),
   O("What does “contest” mean? Do I win a prize?","¿Qué significa “contest”? ¿Gano un premio?","ok",{go:"prize"}),
   O("They say you can't fight city hall.","Dicen que contra la burocracia no se puede.","ok",{go:"hall"})]},
  {id:"prize",nt:"The prize is sixty dollars = el premio son sesenta dólares: los que no pagas.",
   npc:["No prize... well, sixty dollars that stay in your pocket! It means you tell a judge, “This is a mistake.”","Sin premio... bueno, ¡sesenta dólares que se quedan en su bolsillo! Es decirle a un juez: “Esto es un error”."],go:"show",opts:[O("That's my favorite prize. I have photos!","Es mi premio favorito. ¡Tengo fotos!")]},
  {id:"hall",nt:"You can't fight city hall = contra la burocracia no se puede. City hall = alcaldía, ayuntamiento. Linda no está de acuerdo.",
   npc:["People say that. But I've worked in city hall's basement for twenty years, and I've seen people win. Bring proof!","Eso dicen. Pero llevo veinte años en el sótano de la alcaldía y he visto a gente ganar. ¡Traiga pruebas!"],go:"show",opts:[O("I have photos. Look!","Tengo fotos. ¡Mire!")]},
  {id:"show",easy:[["These are good photos. I can see the tree, but not the sign.","Son buenas fotos. Veo el árbol, pero no el letrero."],["Oh, wow. What sign?","Uy. ¿Cuál letrero?"]],ask:["proof","Proof = something that shows it's true.","Proof = prueba."],
   nt:"Buena prueba: foto con fecha, de lejos y de cerca, donde se vea el nombre de la calle.",
   npc:["(She puts on her glasses.) I see a tree. I see your car. I see... a squirrel. No sign! These are excellent.","(Se pone los lentes.) Veo un árbol. Veo su auto. Veo... una ardilla. ¡Ningún letrero! Son excelentes."],opts:[
   O("The squirrel can be my witness!","¡La ardilla puede ser mi testigo!","ok",{go:"how"}),
   O("So how do I contest it?","¿Y cómo la impugno?","ok",{go:"how"})]},
  {id:"how",easy:[["Complete this form. You have 21 days. You can do it by mail or in court.","Llene este formulario. Tiene 21 días. Puede ser por correo o en el juzgado."],["Form, photos, twenty-one days. By mail or in person.","Formulario, fotos, veintiún días. Por correo o en persona."]],ask:["deadline","The deadline is the last day to do something.","Deadline = fecha límite."],
   nt:"Deadline = fecha límite. Si la dejas pasar, la multa suele subir. Hearing = audiencia: corta e informal en estos casos.",
   npc:["Fill out this form and add your photos. The deadline is in twenty-one days. What do you want: by mail, or in person with the judge?","Llene este formulario y agregue sus fotos. La fecha límite es en veintiún días. ¿Qué prefiere: por correo o en persona con la jueza?"],opts:[
   O("In person. Can I have an interpreter?","En persona. ¿Puedo tener intérprete?","ok",{go:"interp"}),
   O("By mail, please. Judges make me nervous.","Por correo, por favor. Los jueces me dan nervios.","ok",{go:"dead"}),
   O("The deadline? Who died?","¿La línea muerta? ¿Quién murió?","bad",{fb:["Nobody died! Deadline = the last day. Say: By mail, please.","¡Nadie murió! Deadline = fecha límite. Di: By mail, please."]})]},
  {id:"interp",nt:"Interpreter = intérprete (habla); translator = traductor (escribe). En los juzgados de EE. UU. se puede pedir intérprete.",
   npc:["Of course. Write it here: “Spanish interpreter.” Good question!","Por supuesto. Escríbalo aquí: “Spanish interpreter”. ¡Buena pregunta!"],go:"dead",opts:[O("Perfect. And if I lose?","Perfecto. ¿Y si pierdo?")]},
  {id:"dead",easy:[["If you lose, you pay the sixty dollars. Nothing more.","Si pierde, paga los sesenta dólares. Nada más."],["Worst case? Sixty bucks. A slap on the wrist.","¿En el peor caso? Sesenta dólares. Un jalón de orejas."]],ask:["worst case","Worst case = the worst thing that can happen.","Worst case = en el peor de los casos."],
   nt:"A slap on the wrist = castigo leve (literal: palmadita en la muñeca). Wrist: la w no suena, “rist”.",
   npc:["The worst case is sixty dollars. A slap on the wrist. But don't ignore the ticket, or it goes up to a hundred and twenty.","Lo peor son sesenta dólares. Un jalón de orejas. Pero no ignore la multa, porque sube a ciento veinte."],opts:[
   O("I'll bring the form tomorrow.","Traigo el formulario mañana.","ok",{go:"three"}),
   O("Can I fill it out right here?","¿Lo puedo llenar aquí mismo?","ok",{go:"three"})]},
  {id:"three",nt:"(Dos semanas después...) Dismissed = anulada. Cut the branches = cortar las ramas.",
   npc:["(Two weeks later, the phone rings.) Hello, this is Linda. The judge looked at your photos. Are you sitting down?","(Dos semanas después suena el teléfono.) Hola, habla Linda. La jueza vio sus fotos. ¿Está en una silla?"],opts:[
   O("Yes. Tell me! Did I win?","Sí. ¡Dígame! ¿Gané?","ok",{go:"win"}),
   O("No, but tell me anyway!","No, ¡pero dígame igual!","ok",{go:"win"})]},
  {id:"win",nt:"Your ticket is dismissed = su multa queda anulada. (¡El árbol recibió un corte de pelo!)",
   npc:["Your ticket is dismissed! And the city cut the branches this morning. That tree got a haircut because of you!","¡Su multa queda anulada! Y la ciudad cortó las ramas esta mañana. ¡A ese árbol le cortaron el pelo gracias a usted!"],opts:[
   O("So you CAN fight city hall! Thank you, Linda!","¡Entonces SÍ se puede! ¡Gracias, Linda!","ok",{out:"good",re:["With good photos and good manners, you can. Have a lovely day!","Con buenas fotos y buenos modales, se puede. ¡Que tenga un lindo día!"]}),
   O("Now nobody else will get that ticket.","Ahora a nadie más le van a poner esa multa.","ok",{out:"good",re:["That's what I like about it. You helped the whole street.","Eso es lo que más me gusta. Ayudó a toda la calle."]}),
   O("Great. And who pays for my time?","Genial. ¿Y quién me paga el tiempo?","ok",{out:"fair",re:["Ha! For that, you need a different form. A very, very long one.","¡Ja! Para eso hay otro formulario. Uno muy, muy largo."]})]}]}}},

/* 8 ---------- neighborhood watch ---------- */
{id:"p_watch",lv:2,who:["christina"],cast:["christina","ryan"],help:1,title:["The strange van","La camioneta extraña"],
 sum:["Neighbors are worried about a van that parks on your street every night. Join Christina's neighborhood watch and find out the truth.","Tus vecinos se preocupan por una camioneta que se estaciona cada noche en tu calle. Únete al grupo de vigilancia de Christina y descubre la verdad."],idioms:["numbers","eyeon"],
 keys:[["I've noticed something strange.","He notado algo raro."],["It's parked across the street.","Está estacionada enfrente."],["Did you get the license plate?","¿Anotó la placa?"],["Call the non-emergency number.","Llame al número que no es de emergencia."],["Keep an eye on my house.","Écheme un ojo a la casa."],["I'll let you know.","Le aviso."]],
 make(c){return{task:["For three nights, a gray van has parked on your street with its lights off. Tell Christina at the neighborhood meeting.","Desde hace tres noches, una camioneta gris se estaciona en tu calle con las luces apagadas. Cuéntaselo a Christina en la reunión de vecinos."],turns:[
  {easy:[["Welcome to the meeting. Did you see something this week?","Gracias por venir a la reunión. ¿Vio algo esta semana?"],["Coffee's over there. Anything weird this week?","Ahí hay café. ¿Algo raro esta semana?"]],ask:["neighborhood watch","A group of neighbors who help keep the street safe.","Neighborhood watch = grupo de vigilancia vecinal."],
   nt:"Neighborhood watch = vecinos organizados que observan y avisan. No persiguen a nadie: solo miran y llaman.",
   npc:[c.g[0]+" Welcome to the neighborhood watch. Have you noticed anything strange?",c.g[1]+" Gracias por venir al grupo de vigilancia. ¿Ha notado algo raro?"],opts:[
   O("Yes. A gray van parks on our street every night.","Sí. Una camioneta gris se estaciona en la calle todas las noches.","ok",{go:"van"}),
   O("Is a man who eats cereal at midnight strange?","¿Un señor que come cereal a medianoche cuenta como raro?","ok",{go:"cereal"}),
   O("Yes, I have a watch. It's ten o'clock.","Sí, tengo reloj. Son las diez.","bad",{fb:["Watch here = vigilancia. Say: Yes. A gray van parks on our street every night.","Watch aquí = vigilancia. Di: Yes. A gray van parks on our street every night."]})]},
  {id:"cereal",nt:"That's my husband = ese es mi esposo. No llames a la policía por gente que solo es distinta o desconocida.",
   npc:["Ha! That's my husband! Leave him alone, he has a hard life. Anything else?","¡Ja! ¡Ese es mi esposo! Déjelo, tiene una vida difícil. ¿Algo más?"],go:"van",opts:[O("Yes, seriously. There's a gray van, every night, with its lights off.","Sí, en serio. Hay una camioneta gris, cada noche, con las luces apagadas.")]},
  {id:"van",easy:[["Tell me more. What time? Is somebody inside?","Cuénteme más. ¿A qué hora? ¿Hay alguien adentro?"],["Hmm. What time? Anybody in it?","Mmm. ¿A qué hora? ¿Alguien adentro?"]],ask:["notice","Notice = see something and think about it.","Notice = notar, darse cuenta (¡no “noticia”!)."],
   nt:"Notice = notar o aviso. “Noticia” se dice news. Reporta HECHOS (hora, color, placa), no la apariencia de una persona.",
   npc:["Interesting. Facts first. What time does it come? What does the driver do?","Interesante. Primero los hechos. ¿A qué hora llega? ¿Qué hace quien maneja?"],opts:[
   O("At about eleven. The driver stays inside for an hour.","Como a las once. Se queda adentro una hora.","ok",{go:"plate"}),
   O("At eleven. He never gets out, and there's a small blue light.","A las once. Nunca se baja, y hay una lucecita azul.","ok",{go:"plate"})]},
  {id:"plate",easy:[["Did you write the numbers on the back of the van?","¿Anotó los números de atrás de la camioneta?"],["Did you get the plate?","¿Anotó la placa?"]],ask:["license plate","The license plate is the number on the back of a car.","License plate = placa del auto."],
   nt:"License plate = placa. (Driver's license = licencia de manejar.) Anótala desde tu ventana, sin acercarte.",
   npc:["Did you get the license plate?","¿Anotó la placa?"],opts:[
   O("Yes, from my window. Here it is.","Sí, desde mi ventana. Aquí está.","ok",{go:"what"}),
   O("No. Should I go and knock on the window?","No. ¿Voy y toco la ventana?","ok",{go:"knock"}),
   O("Yes, I got a blue plate, for soup.","Sí, tengo un plato azul, para la sopa.","bad",{fb:["License plate = placa del auto. Say: Yes, from my window. Here it is.","License plate = placa del auto. Di: Yes, from my window. Here it is."]})]},
  {id:"knock",nt:"Watch, write, call = mirar, anotar, llamar. Nunca confrontes a nadie: ese es trabajo de la policía.",
   npc:["No! Three words, neighbor: watch, write, call. Never go near the car. That's my job.","¡No! Tres palabras: mirar, anotar, llamar. Nunca se acerque al auto. Ese es mi trabajo."],go:"what",opts:[O("Watch, write, call. Got it. Who do I call?","Mirar, anotar, llamar. Entendido. ¿A quién llamo?")]},
  {id:"what",easy:[["If it is not dangerous, call the other police number, not 911.","Si no es peligroso, llame al otro número de la policía, no al 911."],["Not an emergency? Use the non-emergency line.","¿No es emergencia? Use la otra línea."]],ask:["non-emergency","A problem that can wait a little.","Non-emergency = que no es urgente."],
   nt:"911 = peligro ahora. Non-emergency number = algo raro o molesto que puede esperar. Pégalo en el refrigerador.",
   npc:["Good job. If somebody is in danger, call 911. For a strange van, use the non-emergency number. Put it on your refrigerator.","Buen trabajo. Si alguien corre peligro, llame al 911. Por una camioneta rara, use el número que no es de emergencia. Péguelo en el refrigerador."],opts:[
   O("Next to the pizza menu. Done!","Junto al menú de pizza. ¡Listo!","ok",{go:"numb"}),
   O("What if I'm scared at night?","¿Y si me da miedo de noche?","ok",{go:"numb"})]},
  {id:"numb",easy:[["We are stronger when we work as a group.","Somos más fuertes cuando trabajamos en grupo."],["There's safety in numbers, neighbor.","En grupo hay más seguridad."]],ask:["safety in numbers","A group is safer than one person.","Safety in numbers = la unión hace la fuerza."],
   nt:"There's safety in numbers = en grupo hay más seguridad. Numbers aquí = cantidad de gente. Keep an eye on = vigilar, cuidar.",
   npc:["There's safety in numbers. You keep an eye on Bet's house, she keeps an eye on yours. Well, she already does. With binoculars.","En grupo hay más seguridad. Usted le echa un ojo a la casa de Bet y ella a la suya. Bueno, ella ya lo hace. Con binoculares."],opts:[
   O("Ha! I know! She told me what I ate for dinner.","¡Ja! ¡Ya sé! Me dijo lo que cené.","ok",{go:"night"}),
   O("Deal. I'll keep an eye on everybody.","Trato hecho. Les echo un ojo a todos.","ok",{go:"night"}),
   O("I put my eye on her house.","Puse mi ojo en su casa.","bad",{fb:["The phrase is KEEP an eye on: I'll keep an eye on her house.","La frase es KEEP an eye on: I'll keep an eye on her house."]})]},
  {id:"night",by:"ryan",nt:"(Esa noche, a las once. La camioneta llega. Christina y Ryan caminan hacia ella con linternas.) Flashlight = linterna.",
   npc:["(That night, eleven o'clock. The van is there. Christina and Ryan walk to it with flashlights. You're at your window. Your phone rings.) It's Ryan. I'm next to the van. The driver is... crying.","(Esa noche, a las once. Ahí está la camioneta. Christina y Ryan se acercan con linternas. Tú miras desde tu ventana. Suena tu teléfono.) Soy Ryan. Estoy junto a la camioneta. El señor está... llorando."],opts:[
   O("Crying? Is he okay?","¿Llorando? ¿Está bien?","ok",{go:"truth"}),
   O("What's the blue light?","¿Qué es la luz azul?","ok",{go:"truth"})]},
  {id:"truth",by:"christina",easy:[["He is a delivery driver. His baby is sleeping at home, so he watches his TV show here.","Es repartidor. En su casa duerme el bebé, así que ve su serie aquí."],["New baby at home. He watches his soap opera in the van!","Bebé nuevo en casa. ¡Ve su novela en la camioneta!"]],ask:["soap opera","A soap opera is a long TV story with a lot of love and tears.","Soap opera = telenovela (¡nada de jabón!)."],
   nt:"Soap opera = telenovela (las patrocinaban marcas de jabón). Season finale = final de temporada.",
   npc:["(Christina takes the phone. She's laughing.) He's the new neighbor in number fifty-two. They have a baby, so he watches his soap opera in the van. It was the last episode!","(Christina toma el teléfono. Se ríe.) Es el vecino nuevo del cincuenta y dos. Tienen bebé, así que ve su telenovela en la camioneta. ¡Era el último capítulo!"],opts:[
   O("Poor man! Let's take him some cake tomorrow.","¡Pobre! Mañana le llevamos pastel.","ok",{out:"good",re:["That's the best part of a neighborhood watch: you get to know the neighbors. See you tomorrow!","Es lo mejor de un grupo de vigilancia: se conoce a los vecinos. ¡Hasta mañana!"]}),
   O("Wait. Did Rosalinda marry the doctor?","Espere. ¿Rosalinda se casó con el doctor?","ok",{out:"good",re:["(Ryan, from far away: “SHE DID! AND HE HAS A TWIN!”) ...Good night, neighbor.","(Ryan, a lo lejos: “¡SÍ! ¡Y ÉL TIENE UN GEMELO!”) ...Buenas noches."]}),
   O("So I was scared of a soap opera.","O sea que le tuve miedo a una telenovela.","ok",{out:"fair",re:["You did the right thing. You watched, you wrote, you called. Sleep well.","Hizo lo correcto. Miró, anotó, llamó. Que duerma bien."]})]}]}}},

/* 9 ---------- a lost child ---------- */
{id:"p_child",lv:2,who:["christina"],cast:["christina","carlos"],help:1,title:["Where is Mateo?","¿Dónde está Mateo?"],
 sum:["At the summer fair, your nephew disappears. Keep your cool, describe him to Christina, and find him.","En la feria de verano se pierde tu sobrino. Mantén la calma, descríbeselo a Christina y encuéntralo."],idioms:["keepcool","allswell"],
 keys:[["I can't find my nephew.","No encuentro a mi sobrino."],["He's five years old.","Tiene cinco años."],["He's wearing a yellow T-shirt.","Lleva una camiseta amarilla."],["I last saw him by the balloons.","Lo vi por última vez junto a los globos."],["He's this tall.","Es así de alto."],["Thank goodness!","¡Gracias a Dios!"]],
 make(c){return{task:["You bought two ice creams, you turned around, and Mateo, your five-year-old nephew, wasn't there. Christina is near the music stage. Run!","Compraste dos helados, te diste vuelta y Mateo, tu sobrino de cinco años, ya no estaba. Christina está cerca del escenario. ¡Corre!"],turns:[
  {easy:[["What is wrong? Tell me.","¿Qué pasa? Dígame."],["Hey, hey. What happened?","Oiga, oiga. ¿Qué pasó?"]],ask:["nephew","Your nephew is your brother's or sister's son.","Nephew = sobrino. Niece = sobrina."],
   nt:"Lost = perdido. I lost my nephew también se usa si alguien murió; más claro: I can't find my nephew!",
   npc:["Neighbor! You look white. What happened?","¡Hola! Tiene la cara blanca. ¿Qué pasó?"],opts:[
   O("I can't find my nephew! He was right here!","¡No encuentro a mi sobrino! ¡Estaba aquí mismo!","ok",{go:"cool"}),
   O("Mateo is gone! He's only five!","¡Mateo no está! ¡Solo tiene cinco años!","ok",{go:"cool"}),
   O("My nephew lost me!","¡Mi sobrino me perdió!","bad",{fb:["Clearer: I can't find my nephew!","Más claro: I can't find my nephew!"]})]},
  {id:"cool",easy:[["Try to be calm. We will find him.","Trate de calmarse. Lo vamos a encontrar."],["Keep your cool. We've got this.","Mantenga la calma. Nosotros podemos."]],ask:["keep your cool","Keep your cool = stay calm.","Keep your cool = mantener la calma."],
   nt:"Keep your cool = mantener la calma. We'll find him = lo encontraremos. En ferias, acuerda antes un punto de encuentro.",
   npc:["Okay. Look at me. Keep your cool: he needs you calm. We find a lost child at every fair, and it takes ten minutes. What's he wearing?","Bien. Míreme. Mantenga la calma: él le necesita así. En cada feria encontramos a un niño, y toma diez minutos. ¿Qué lleva puesto?"],opts:[
   O("A yellow T-shirt, blue shorts, and dinosaur shoes.","Una camiseta amarilla, short azul y zapatos de dinosaurio.","ok",{go:"hair"}),
   O("I... I don't remember! Wait. I have a photo from today!","Yo... ¡no me acuerdo! Espere. ¡Tengo una foto de hoy!","ok",{go:"photo"}),
   O("He's using a yellow T-shirt.","Está usando una camiseta amarilla.","bad",{fb:["For clothes, say wear: He's wearing a yellow T-shirt.","Con la ropa se dice wear: He's wearing a yellow T-shirt."]})]},
  {id:"photo",nt:"Truco de papás: toma una foto de los niños al llegar a un lugar con mucha gente. Muestra ropa, zapatos y peinado del día.",
   npc:["A photo from today? That's the smartest thing you can do. Send it to me. Now every officer has it.","¿Una foto de hoy? Es lo más inteligente que se puede hacer. Mándemela. Ya la tienen todos los agentes."],go:"hair",opts:[O("Sent! Yellow T-shirt, dinosaur shoes.","¡Enviada! Camiseta amarilla, zapatos de dinosaurio.")]},
  {id:"hair",easy:[["What does he look like? How tall is he?","¿Cómo es? ¿Cuánto mide?"],["Hair? Height?","¿Pelo? ¿Estatura?"]],ask:["curly","Curly hair is not straight. It goes round and round.","Curly = rizado."],
   nt:"He HAS curly hair (tiene). He IS this tall (es así de alto; se muestra con la mano). Curly = rizado; straight = lacio.",
   npc:["Dinosaur shoes, good! What about his hair? How tall is he?","Zapatos de dinosaurio, ¡bien! ¿Y el pelo? ¿Qué tan alto es?"],opts:[
   O("He has short, curly hair. He's this tall.","Tiene el pelo corto y rizado. Es así de alto.","ok",{go:"last"}),
   O("Curly black hair, and one tooth is missing.","Pelo negro rizado, y le falta un diente.","ok",{go:"last"}),
   O("His hairs are curly.","Sus pelos son rizados.","bad",{fb:["Hair has no plural here: He has curly hair.","Hair va en singular: He has curly hair."]})]},
  {id:"last",easy:[["Where did you see him the last time?","¿Dónde lo vio la última vez?"],["Where'd you last see him?","¿Dónde lo vio por última vez?"]],ask:["last","The last time = the time before now.","Last = último, por última vez."],
   nt:"Where did you last see him? = ¿dónde lo viste por última vez? By the balloons = junto a los globos.",
   npc:["Perfect. Where did you last see him?","Perfecto. ¿Dónde lo vio por última vez?"],opts:[
   O("By the ice cream truck, five minutes ago.","Junto al camión de helados, hace cinco minutos.","ok",{go:"likes"}),
   O("Next to the balloons. I turned around for one second!","Junto a los globos. ¡Me di vuelta un segundo!","ok",{go:"second"})]},
  {id:"second",nt:"It happens to everybody = le pasa a todos. I'm a mother, I know = soy mamá, lo sé.",
   npc:["It happens to everybody. I lost Lily at the zoo once. I'm a police officer! She was talking to a penguin.","Le pasa a todo el mundo. Una vez perdí a Lily en el zoológico. ¡Y soy policía! Estaba hablando con un pingüino."],go:"likes",opts:[O("Thank you. I needed to hear that.","Gracias. Necesitaba oír eso.")]},
  {id:"likes",easy:[["What does he like? Children go to things they love.","¿Qué le gusta? Los niños van hacia lo que les encanta."],["What's he crazy about?","¿Qué lo vuelve loco?"]],ask:["crazy about","Be crazy about = love something a lot.","Crazy about = loco por algo."],
   nt:"Pregunta de experta: los niños perdidos casi siempre están junto a lo que más les gusta: perros, música, agua, trenes.",
   npc:["Now the most important question. What does Mateo love?","Ahora la pregunta más importante. ¿Qué le encanta a Mateo?"],opts:[
   O("Dogs! And fire trucks! And police cars!","¡Los perros! ¡Y los camiones de bomberos! ¡Y las patrullas!","ok",{go:"radio"}),
   O("Dinosaurs. And anything with a siren.","Los dinosaurios. Y todo lo que tenga sirena.","ok",{go:"radio"})]},
  {id:"radio",by:"carlos",nt:"(Christina sonríe y toma la radio. La patrulla de Carlos está al otro lado de la feria.) Passenger = pasajero. Badge = placa de policía.",
   npc:["(Christina smiles and picks up the radio.) “Carlos, are you at your car?” (Carlos answers:) Yes. I have a new boss here. He's five. He's wearing my hat, and he gave me a ticket.","(Christina sonríe y toma la radio.) “Carlos, ¿estás en tu patrulla?”. (Carlos contesta:) Sí. Aquí tengo a un jefe nuevo. Tiene cinco años. Lleva mi gorra y me puso una multa."],opts:[
   O("Dinosaur shoes?! Is it Mateo?!","¡¿Zapatos de dinosaurio?! ¡¿Es Mateo?!","ok",{go:"found"}),
   O("That's my nephew! Oh, thank goodness!","¡Es mi sobrino! ¡Ay, gracias a Dios!","ok",{go:"found"})]},
  {id:"found",by:"carlos",easy:[["He is fine. He told me your full name and his address.","Está bien. Me dijo el nombre completo de su familia y su dirección."],["Smart kid! He went straight to a police officer.","¡Niño listo! Se fue directo a un policía."]],ask:["straight to","Straight to = directly, without stopping.","Straight to = directo a."],
   nt:"(Corres. Mateo te saluda desde la patrulla con la gorra puesta.) Enséñale a los niños: nombre completo, teléfono y “busca a un policía”.",
   npc:["(You run. Mateo waves from the police car. The hat covers his eyes.) He said, “I'm not lost. My family is lost. Please find them.”","(Corres. Mateo te saluda desde la patrulla. La gorra le tapa los ojos.) Dijo: “Yo no me perdí. Se perdió mi familia. Encuéntrela, por favor”."],opts:[
   O("Mateo! (You hug him.) You did very well. You asked an officer!","¡Mateo! (Lo abrazas.) Muy bien hecho. ¡Buscaste a un policía!","ok",{go:"end"}),
   O("He's right! I was lost, and you found me!","¡Tiene razón! ¡Me perdí yo, y ustedes me encontraron!","ok",{go:"end"})]},
  {id:"end",by:"christina",nt:"All's well that ends well = bien está lo que bien acaba (título de una obra de Shakespeare). Melted = derretido.",
   npc:["All's well that ends well! Next time, choose a meeting point first. The big clock is perfect. ...Is that ice cream on your shirt?","¡Bien está lo que bien acaba! La próxima vez, elijan antes un punto de encuentro. El reloj grande es perfecto. ...¿Eso en su camisa es helado?"],opts:[
   O("Two of them! Come on, ice cream for everybody. I'm paying!","¡Son dos! Vamos, helado para todos. ¡Yo invito!","ok",{out:"good",re:["(Mateo says: “And one for the police car!”) See you at the clock, neighbor.","(Mateo dice: “¡Y uno para la patrulla!”) Nos vemos en el reloj."]}),
   O("The clock. Did you hear, Mateo? Thank you, Christina, from my heart.","El reloj. ¿Oíste, Mateo? Gracias, Christina, de corazón.","ok",{out:"good",re:["Always, neighbor. Lily's penguin says hello.","Siempre. El pingüino de Lily le manda saludos."]}),
   O("We're going home. Now.","Nos vamos a casa. Ya.","ok",{out:"fair",re:["I understand. Breathe. He's fine, and tonight you'll laugh about it.","Le entiendo. Respire. Está bien, y esta noche se van a reír de esto."]})]}]}}},

/* 10 ---------- the donut mystery ---------- */
{id:"p_donut",lv:2,who:["ryan"],cast:["ryan","linda","holloway"],help:1,title:["The donut mystery","El misterio de las donas"],
 sum:["Somebody is eating the Captain's donuts. Officer Ryan needs a partner for his first investigation. Look at the clues!","Alguien se come las donas del capitán. El agente Ryan necesita ayuda en su primera investigación. ¡Mira las pistas!"],idioms:["plotthickens","jumpconc"],
 keys:[["Who was here this morning?","¿Quién estuvo aquí esta mañana?"],["It could be anybody.","Podría ser cualquiera."],["It must be Linda.","Debe ser Linda."],["It can't be her.","No puede ser ella."],["Where were you at nine?","¿Dónde estaba a las nueve?"],["That explains everything!","¡Eso lo explica todo!"]],
 make(c){return{task:["You came to the station to say hello. Ryan closes the door, turns off the light and whispers: “I need your help.” Solve the case!","Pasaste a saludar a la estación. Ryan cierra la puerta, apaga la luz y susurra: “Necesito su ayuda”. ¡Resuelvan el caso!"],turns:[
  {easy:[["Somebody takes the Captain's donuts every morning. Will you help me?","Alguien se lleva las donas del capitán cada mañana. ¿Me ayuda?"],["We've got a donut thief. Are you in?","Tenemos un ladrón de donas. ¿Se apunta?"]],ask:["clue","A clue helps you solve a mystery.","Clue = pista."],
   nt:"Clue = pista. I don't have a clue = no tengo ni idea. Disappear = desaparecer. Solve a case = resolver un caso.",
   npc:["Shh! It's serious. Every morning, the Captain buys six donuts. Every day at ten, one is missing. I need a partner.","¡Shh! Es serio. Cada mañana el capitán compra seis donas. Todos los días a las diez falta una. Necesito a alguien que me ayude."],opts:[
   O("I'm in! Do you have any clues?","¡Me apunto! ¿Tiene alguna pista?","ok",{go:"clues"}),
   O("A donut thief in a police station? That's brave.","¿Un ladrón de donas en una estación de policía? Qué valor.","ok",{go:"clues"}),
   O("I didn't eat nothing!","¡No comí nada!","bad",{fb:["Only one negative in English: I didn't eat anything! (And I'm in!)","En inglés va una sola negación: I didn't eat anything! (Y di: I'm in!)"]})]},
  {id:"clues",easy:[["I have three clues. White powder, a gray hair, and small steps.","Tengo tres pistas. Azúcar en polvo, un pelo gris y pasos pequeños."],["Three clues: sugar, gray hair, tiny footprints.","Tres pistas: azúcar, pelo gris, huellitas."]],ask:["footprint","A footprint is the mark of a foot on the floor.","Footprint = huella de pie."],
   nt:"Powder = polvo. Footprint = huella del pie; fingerprint = huella del dedo. (Ryan las tiene en bolsitas con etiqueta.)",
   npc:["Three! Clue one: white sugar on the floor. Clue two: one gray hair. Clue three: very small footprints.","¡Tres! Pista uno: azúcar blanca en el piso. Pista dos: un pelo gris. Pista tres: huellas muy pequeñas."],opts:[
   O("A gray hair? The Captain has gray hair!","¿Un pelo gris? ¡El capitán tiene pelo gris!","ok",{go:"captain"}),
   O("Small footprints... It could be Linda!","Huellas pequeñas... ¡Podría ser Linda!","ok",{go:"jump"})]},
  {id:"captain",nt:"The plot thickens = la cosa se complica (literal: la trama se espesa). His own donuts = sus propias donas.",
   npc:["He's stealing his OWN donuts?! The plot thickens! ...No. That makes no sense. Does it?","¡¿Se roba sus PROPIAS donas?! ¡La cosa se complica! ...No. No tiene sentido. ¿O sí?"],go:"jump",opts:[O("Let's not jump to conclusions. Who has small feet?","No saquemos conclusiones apresuradas. ¿Quién tiene pies pequeños?")]},
  {id:"jump",easy:[["Do not decide too fast. First we ask questions.","No decidamos tan rápido. Primero hacemos preguntas."],["Let's not jump to conclusions. Talk to Linda first.","No nos apresuremos. Primero hable con Linda."]],ask:["jump to conclusions","Decide before you know the facts.","Jump to conclusions = sacar conclusiones apresuradas."],
   nt:"Grados de certeza: it must be (debe ser), it could be (podría ser), it can't be (no puede ser). Sin “to”.",
   npc:["Right. My teacher said: never jump to conclusions. Will you ask Linda? She's scary when she does crosswords.","Cierto. Mi instructor decía: nunca saque conclusiones apresuradas. ¿Le pregunta usted a Linda? Da miedo cuando hace crucigramas."],opts:[
   O("(To Linda) Excuse me, Linda. Where were you at nine?","(A Linda) Disculpe, Linda. ¿Dónde estaba a las nueve?","ok",{go:"linda"}),
   O("(To Linda) Hi, Linda. Do you like donuts?","(A Linda) Hola, Linda. ¿Le gustan las donas?","ok",{go:"linda"}),
   O("(To Linda) You must to be the thief!","(A Linda) ¡Usted debe ser la ladrona!","bad",{fb:["Must has no “to,” and ask first! Say: Excuse me, Linda. Where were you at nine?","Must va sin “to”, ¡y primero se pregunta! Di: Excuse me, Linda. Where were you at nine?"]})]},
  {id:"linda",by:"linda",easy:[["I was on the telephone from eight to ten. And I cannot eat sugar.","Estuve al teléfono de ocho a diez. Y no puedo comer azúcar."],["On the phone, eight to ten. And no sugar, doctor's orders.","Al teléfono, de ocho a diez. Y nada de azúcar, orden médica."]],ask:["alibi","An alibi shows you were in another place.","Alibi (“álibai”) = coartada."],
   nt:"Alibi (“álibai”) = coartada. Suspect = sospechoso. Five letters = cinco letras: hasta en el crucigrama hay pistas.",
   npc:["I was on the phone from eight to ten. And I can't eat sugar. But tell me: “small animal, loves food, five letters”?","Estuve al teléfono de ocho a diez. Y no puedo comer azúcar. Pero dígame: ¿“animal pequeño, le encanta comer, cinco letras” en inglés?"],opts:[
   O("Mouse! ...Wait. MOUSE?","¡Mouse! ...Espere. ¿¡RATÓN!?","ok",{go:"mouse"}),
   O("So it can't be you. Thank you, Linda.","Entonces no puede ser usted. Gracias, Linda.","ok",{go:"mouse"})]},
  {id:"mouse",by:"ryan",easy:[["Look! There is sugar on the floor. It goes to the door.","¡Mire! Hay azúcar en el piso. Va hasta la puerta."],["Whoa, a sugar trail! Follow it!","¡Uy, un rastro de azúcar! ¡Sígalo!"]],ask:["trail","A trail is a line of marks that you can follow.","Trail = rastro; también “sendero”."],
   nt:"Trail = rastro. Follow = seguir. Closet = armario, cuartito. Tiptoe = caminar de puntitas.",
   npc:["Look! More sugar! It's a trail! It goes to... the closet.","¡Mire! ¡Más azúcar! ¡Es un rastro! Llega hasta... el armario."],opts:[
   O("Let's follow it. Quietly.","Sigámoslo. Sin ruido.","ok",{go:"closet"}),
   O("You first. You have the badge.","Usted primero. Usted tiene la placa.","ok",{go:"closet"})]},
  {id:"closet",nt:"Something is moving = algo se mueve. On three = a la de tres. (Se oye: crunch, crunch, crunch.)",
   npc:["(You hear: crunch, crunch, crunch.) Something is moving in there! On three, we open the door. One... two...","(Se oye: crunch, crunch, crunch.) ¡Algo se mueve ahí! A la de tres abrimos la puerta. Uno... dos..."],opts:[
   O("THREE! Police! Don't move!","¡TRES! ¡Policía! ¡No se mueva!","ok",{go:"cat"}),
   O("Wait! On three, or after three?","¡Espere! ¿Al decir tres o después del tres?","ok",{go:"after"})]},
  {id:"after",nt:"La eterna pregunta de todas las películas: “On three or after three?”.",
   npc:["...I don't know. They didn't teach us that. THREE!","...No sé. Eso no nos lo enseñaron. ¡TRES!"],go:"cat",opts:[O("Aaaah!","¡Aaaah!")]},
  {id:"cat",easy:[["It is a cat! A gray cat with four babies!","¡Es una gata! ¡Una gata gris con cuatro crías!"],["It's a mama cat! With kittens!","¡Es una mamá gata! ¡Con gatitos!"]],ask:["kitten","A kitten is a baby cat.","Kitten = gatito."],
   nt:"Kitten = gatito; puppy = cachorro de perro. That explains everything = eso lo explica todo. Whiskers = bigotes.",
   npc:["(The door opens. A gray cat with sugar on her whiskers looks at you. Behind her: four kittens.) ...Oh. She's a MOTHER.","(Se abre la puerta. Una gata gris con azúcar en los bigotes les mira. Detrás de ella: cuatro gatitos.) ...Ah. Es MAMÁ."],opts:[
   O("Gray hair, small footprints, sugar. That explains everything!","Pelo gris, huellas pequeñas, azúcar. ¡Eso lo explica todo!","ok",{go:"boss"}),
   O("She was stealing for her family.","Robaba para su familia.","ok",{go:"boss"}),
   O("What a beautiful chicken!","¡Qué lindo pollo!","bad",{fb:["Kitten = gatito. Kitchen = cocina. Chicken = pollo. Say: What beautiful kittens!","Kitten = gatito. Kitchen = cocina. Chicken = pollo. Di: What beautiful kittens!"]})]},
  {id:"boss",by:"holloway",nt:"(El capitán está en la puerta. Silencio. Mira a la gata. La gata lo mira a él.) Guilty = culpable.",
   npc:["(The Captain is standing behind you.) So. This is our criminal. (The cat walks to him and sits on his shoe.) ...What's the punishment for donuts, Officer Fitzgerald?","(El capitán está detrás de ustedes.) Bien. Esta es nuestra criminal. (La gata camina y se sienta en su zapato.) ...¿Cuál es el castigo por las donas, agente Fitzgerald?"],opts:[
   O("Captain, she has four kids! Let her off the hook!","Capitán, ¡tiene cuatro hijos! ¡Perdónela!","ok",{out:"good",re:["...Very well. From tomorrow, I buy six donuts, and one can of tuna. Good work, both of you. Her name is Sugar.","...Muy bien. Desde mañana compro seis donas y una lata de atún. Buen trabajo de su parte y del agente. Se llama Sugar."]}),
   O("I think she needs a job. Do you have a small uniform?","Creo que necesita trabajo. ¿Tienen un uniforme chiquito?","ok",{out:"good",re:["(Ryan is already making a tiny badge from paper.) ...Officer Sugar. Night shift. Approved.","(Ryan ya recorta una plaquita de papel.) ...Agente Sugar. Turno de noche. Aprobado."]}),
   O("Life in prison?","¿Cadena perpetua?","ok",{out:"fair",re:["(The cat purrs. The Captain almost laughs.) In my office, then. Next to the window. With a blanket.","(La gata ronronea. El capitán casi se ríe.) En mi oficina, entonces. Junto a la ventana. Con una manta."]})]}]}}}
];
SH_STORES.police={name:"Villa Alta Police",place:"the police station",back:"placeMenu",cast:["linda","carlos","ryan","christina","holloway"],sit:SH_POLICE,list:()=>SH_POLICE,
 intro:["Welcome to the Villa Alta police station. Make a 911 call, survive a traffic stop, and help the newest officer solve a case.","Estación de policía de Villa Alta. Llama al 911, sobrevive a un control de tránsito y ayuda al agente nuevo a resolver un caso."]};
