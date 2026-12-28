/* English at Home · content (help language: Spanish) · Talk to the people · town · street (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 henry:{name:"Henry Wallace",short:"Henry",job:"Crossing guard",rate:.85,pitch:.85},
 gladys:{name:"Gladys Moore",short:"Gladys",job:"Bus driver",rate:.95,pitch:.9,f:1},
 ahmed:{name:"Ahmed Hassan",short:"Ahmed",job:"Taxi driver",rate:.95,pitch:.9},
 lupe:{name:"Lupe Martínez",short:"Lupe",job:"Taco truck",rate:1,pitch:1.05,f:1},
 mia:{name:"Mia Sullivan",short:"Mia",job:"Musician",rate:1.05,pitch:1.2,f:1},
 ray:{name:"Ray Collins",short:"Ray",job:"Veteran",rate:.88,pitch:.75}});
Object.assign(SH_GREET,{
 henry:{happy:["Good morning! Everybody calls me Grandpa. You can, too.","¡Buenos días! Todos me dicen Abuelo. Usted también puede."],busy:["Good morning! One moment, there's a little one crossing.","¡Buenos días! Un momento, está cruzando un pequeñito."],tired:["Good morning. These legs are seventy-eight years old.","Buenos días. Estas piernas tienen setenta y ocho años."]},
 gladys:{happy:["Good morning, baby! Come on in!","¡Buenos días, mi cielo! ¡Suba, suba!"],busy:["Morning, baby! Step up, I'm two minutes behind!","¡Buenos días, mi cielo! ¡Suba, voy dos minutos tarde!"],tired:["Morning, baby. Third time around today.","Buenos días, mi cielo. Ya es mi tercera vuelta."]},
 ahmed:{happy:["Hello, hello! Please, get in!","¡Hola, hola! ¡Suba, por favor!"],busy:["Hello! Quick, the light is green!","¡Hola! ¡Rápido, está en verde!"],tired:["Hello. Excuse the books, I have an exam tomorrow.","Hola. Perdone los libros, mañana tengo examen."]},
 lupe:{happy:["Hello, sweetheart! Are you hungry?","¡Hola, corazón! ¿Traes hambre?"],busy:["Hello, sweetheart! There's a line, but I see you!","¡Hola, corazón! ¡Hay fila, pero ya te vi!"],tired:["Hello, sweetheart. I've been cooking since five.","Hola, corazón. Cocino desde las cinco."]},
 mia:{happy:["Hey! You stopped! Thank you for stopping!","¡Hola! ¡Te paraste! ¡Gracias por pararte!"],busy:["Hey! One second, I broke a string.","¡Hola! Un segundo, se me rompió una cuerda."],tired:["Hey. Eleven songs, two dollars and a button. That's my day.","Hola. Once canciones, dos dólares y un botón. Ese es mi día."]},
 ray:{happy:["Good morning. The sun came out for us.","Buenos días. Salió el sol para nosotros."],busy:["Morning. I'm feeding the pigeons. They're very strict about time.","Buenas. Les doy de comer a las palomas. Son muy estrictas con la hora."],tired:["Morning. It was a cold night.","Buenas. Fue una noche fría."]}});
Object.assign(SH_RUDE,{
 henry:["Thirty-five years in a classroom, and I still don't like that tone.","Treinta y cinco años en un salón de clases y ese tono sigue sin gustarme."],
 gladys:["Excuse me? On MY bus, we say it nicely.","¿Perdón? En MI autobús se dice con educación."],
 ahmed:["My friend, that word is heavy. Let's leave it outside the car.","Esa palabra pesa mucho. Dejémosla fuera del carro."],
 lupe:["Ay! With that mouth you eat my tacos?","¡Ay! ¿Con esa boca te comes mis tacos?"],
 mia:["Ouch. That's going to be in a sad song.","Auch. Eso va a acabar en una canción triste."],
 ray:["I've heard worse. But not from a friend.","He oído cosas peores. Pero no de gente amiga."]});
/* Christina also works in police.js; this only covers the case when that file isn't loaded. */
SH_CAST.christina=SH_CAST.christina||{name:"Officer Christina Brooks",short:"Christina",job:"Police officer",rate:1,pitch:1,f:1};
SH_GREET.christina=SH_GREET.christina||{happy:["Hey, neighbor! Good to see you.","¡Hola! ¡Qué gusto ver a alguien de mi calle!"],busy:["Hi! I'm on duty, but I always have a minute for you.","¡Hola! Estoy de servicio, pero siempre tengo un minuto para usted."],tired:["Hi, neighbor. Double shift today!","¡Hola! ¡Hoy me tocó doble turno!"]};
SH_RUDE.christina=SH_RUDE.christina||["Whoa, neighbor. Take a breath and try again.","Epa. Respire e intente otra vez."];
Object.assign(SH_ID,{
 crowflies:["As the crow flies","In a straight line, without following the streets.","It's two miles as the crow flies, but three by car.","En línea recta."],
 cantmiss:["You can't miss it","It's very easy to find.","It's a big pink house. You can't miss it!","No tiene pérdida."],
 missboat:["Miss the boat","Be too late for a good chance.","The sale ended yesterday. I missed the boat.","Perder la oportunidad, llegar tarde."],
 hopon:["Hop on","Get on a bus, train or bike.","The bus is here! Hop on!","¡Súbase!"],
 stepit:["Step on it","Drive faster, please!","We're late for the wedding. Step on it!","¡Acelere!, ¡písele!"],
 bumper:["Bumper to bumper","So many cars that nobody can move.","It was bumper to bumper on the bridge.","Tráfico pesadísimo, un carro pegado al otro."],
 eathorse:["I could eat a horse","I'm very, very hungry.","I didn't have lunch. I could eat a horse!","Tener un hambre feroz."],
 enchilada:["The whole enchilada","Everything, the complete thing.","I want the ticket, the hotel, the tour: the whole enchilada!","Todo completo, el paquete entero."],
 musicears:["Music to my ears","Very good news.","“School is closed today.” That's music to my ears!","Música para mis oídos."],
 followheart:["Follow your heart","Do what you really love.","She left the bank and followed her heart. Now she's a baker.","Seguir al corazón."],
 bookcover:["Don't judge a book by its cover","Don't decide what a person is like by how they look.","He looks serious, but he's very funny. Don't judge a book by its cover.","Las apariencias engañan."],
 downluck:["Down on your luck","Having a bad time, often without money.","My cousin was down on his luck, so he stayed with us.","Pasando una mala racha."],
 blinkeye:["In the blink of an eye","Very, very fast.","The kids grew up in the blink of an eye.","En un abrir y cerrar de ojos."],
 holdhorses:["Hold your horses","Wait! Be patient!","Hold your horses! The cake is still hot.","¡Paciencia!, ¡espérense!"],
 paynose:["Pay through the nose","Pay much too much.","We paid through the nose for that hotel.","Pagar carísimo, un ojo de la cara."],
 catchbreak:["Catch a break","Finally have some good luck.","He found a job and a room in one week. He caught a break!","Tener por fin un golpe de suerte."],
 gobat:["Go to bat for someone","Defend and help a person.","My boss went to bat for me, and I kept my job.","Dar la cara por alguien."],
 lighttunnel:["Light at the end of the tunnel","A sign that a bad time is ending.","Two more payments. I can see the light at the end of the tunnel!","La luz al final del túnel."],
 rainparade:["Rain on someone's parade","Spoil somebody's happy plans.","I don't want to rain on your parade, but the store is closed.","Aguarle la fiesta a alguien."],
 stealshow:["Steal the show","Be the one that everybody looks at.","The little girl's dance stole the show.","Robarse el show."]});
const SH_STREET=[
/* 1 ---------- directions ---------- */
{id:"m_way",lv:2,who:["henry"],cast:["henry"],help:1,title:["How do I get there?","¿Cómo llego?"],
 sum:["You need the library, and your phone is dead. Henry gives directions like a math teacher.","Necesitas la biblioteca y se te apagó el teléfono. Henry da indicaciones como maestro de matemáticas."],idioms:["crowflies","cantmiss"],
 keys:[["How do I get to the library?","¿Cómo llego a la biblioteca?"],["Is it far from here?","¿Queda lejos de aquí?"],["Go straight for two blocks.","Siga derecho dos cuadras."],["Turn left at the corner.","Doble a la izquierda en la esquina."],["It's across from the bank.","Está enfrente del banco."],["So, left and then right?","Entonces, ¿izquierda y luego derecha?"]],
 make(c){return{task:["The library closes in twenty minutes, and your book is late. Your phone has no battery. Ask the man with the stop sign.","La biblioteca cierra en veinte minutos y tu libro está atrasado. Tu teléfono no tiene batería. Pregúntale al señor de la señal de alto."],turns:[
  {easy:[["Good day. Do you need help?","Buen día. ¿Necesita ayuda?"],["You look lost, young one!","¡Trae cara de no saber dónde anda!"]],ask:["lost","You don't know where you are.","Lost = perdido, sin saber dónde está."],
   nt:"Para parar a alguien en la calle: “Excuse me” primero, siempre. Después la pregunta: How do I get to...?",
   npc:[c.g[0]+" Can I help you?",c.g[1]+" ¿Le puedo ayudar?"],opts:[
   O("Excuse me. How do I get to the library?","Disculpe. ¿Cómo llego a la biblioteca?","ok",{go:"far"}),
   O("Yes, please! I'm looking for the library.","¡Sí, por favor! Busco la biblioteca.","ok",{go:"far"}),
   O("Where is the bookstore? I want to return a book for free.","¿Dónde está la librería? Quiero devolver un libro gratis.","bad",{fb:["Bookstore = librería (they sell). Library = biblioteca (they lend). Say: How do I get to the library?","Bookstore = librería (venden). Library = biblioteca (prestan). Di: How do I get to the library?"]})]},
  {id:"far",easy:[["It is half a mile. Do you want to walk or take the bus?","Está a media milla. ¿Quiere caminar o tomar el autobús?"],["Half a mile as the crow flies.","A media milla en línea recta."]],ask:["as the crow flies","In a straight line, like a bird.","As the crow flies = en línea recta."],
   nt:"As the crow flies = en línea recta (como vuela el cuervo). Media milla = unos 800 metros, diez minutos a pie.",
   npc:["The library! Good choice. Half a mile as the crow flies. But you're not a crow, so we'll use the streets.","¡La biblioteca! Buena elección. A media milla en línea recta, como vuela el cuervo. Pero usted no es cuervo, así que usaremos las calles."],opts:[
   O("Can I walk there in ten minutes?","¿Puedo llegar a pie en diez minutos?","ok",{go:"dir"}),
   O("I left my wings at home. Which way?","Dejé las alas en casa. ¿Por dónde?","ok",{go:"dir"})]},
  {id:"dir",easy:[["Go straight for two streets. Turn left at the bank. It is on the right.","Siga derecho dos calles. Doble a la izquierda en el banco. Está a la derecha."],["Two blocks, left at the bank, on your right.","Dos cuadras, izquierda en el banco, a mano derecha."]],ask:["block","The space from one street to the next.","Block = cuadra."],
   nt:"Block = cuadra. Turn left AT the bank = doble EN el banco. On your right = a su derecha. Across from = enfrente de.",
   npc:["Listen. Go straight for two blocks. Turn left at the bank. Then one more block, and it's on your right.","Escuche. Siga derecho dos cuadras. Doble a la izquierda en el banco. Luego una cuadra más y está a su derecha."],opts:[
   O("So, two blocks, left at the bank, and one block. On the right?","Entonces, dos cuadras, izquierda en el banco y una cuadra. ¿A la derecha?","ok",{go:"test"}),
   O("Could you say it again, more slowly?","¿Me lo repite más despacio?","ok",{go:"again"}),
   O("Two blocks, enter the bank, and take the money.","Dos cuadras, entrar al banco y tomar el dinero.","bad",{fb:["That's a different story! Repeat: two blocks, left at the bank, and one block. On the right?","¡Esa es otra historia! Repite: two blocks, left at the bank, and one block. On the right?"]})]},
  {id:"again",nt:"Repetir en voz alta lo que entendiste es la mejor técnica para no perderte. Los números primero.",
   npc:["Of course! Numbers help. TWO blocks. LEFT. ONE block. RIGHT side. Two, left, one, right. Now you.","¡Claro! Los números ayudan. DOS cuadras. IZQUIERDA. UNA cuadra. Lado DERECHO. Dos, izquierda, una, derecha. Ahora usted."],go:"test",opts:[O("Two, left, one, right. It's like a dance!","Dos, izquierda, una, derecha. ¡Parece un baile!")]},
  {id:"test",easy:[["The building is red. There are two stone lions. It is easy to see.","El edificio es rojo. Hay dos leones de piedra. Se ve fácil."],["Red building, two lions. Can't miss it!","Edificio rojo, dos leones. ¡No tiene pérdida!"]],ask:["you can't miss it","It's very easy to see.","You can't miss it = no tiene pérdida."],
   nt:"You can't miss it = no tiene pérdida. (Dato triste: cuando te lo dicen, casi siempre te pierdes.)",
   npc:["Perfect! Ten out of ten. It's a red building with two stone lions. You can't miss it!","¡Perfecto! Diez de diez. Es un edificio rojo con dos leones de piedra. ¡No tiene pérdida!"],opts:[
   O("Thank you! Were you a teacher?","¡Gracias! ¿Usted fue maestro?","ok",{go:"math"}),
   O("I can miss anything. But I'll try!","Yo me pierdo donde sea. ¡Pero lo intento!","ok",{go:"math"})]},
  {id:"math",easy:[["Yes, of math. Now a question: you walk three miles an hour. How long is half a mile?","Sí, de matemáticas. Una pregunta: camina a tres millas por hora. ¿Cuánto tarda en media milla?"],["Math! Pop quiz: half a mile at three miles an hour?","¡Matemáticas! Examen sorpresa: ¿media milla a tres por hora?"]],ask:["mile","A mile is 1.6 kilometers.","Mile = milla, 1.6 km."],
   nt:"3 millas en 60 minutos: 1 milla en 20, y media milla en 10. (Henry no puede evitarlo.)",
   npc:["Math, thirty-five years! So: you walk three miles an hour. The library is half a mile away. How many minutes?","¡De matemáticas, treinta y cinco años! A ver: camina a tres millas por hora. La biblioteca está a media milla. ¿Cuántos minutos?"],opts:[
   O("Ten minutes! And it closes in fifteen!","¡Diez minutos! ¡Y cierra en quince!","ok",{go:"end"}),
   O("Henry, it closes in fifteen minutes!","¡Henry, cierra en quince minutos!","ok",{go:"end"}),
   O("Three hours.","Tres horas.","bad",{fb:["With those numbers you'd arrive tomorrow! Three miles = 60 minutes, so half a mile = ten minutes.","¡Llegarías mañana! Tres millas = 60 minutos, media milla = ten minutes."]})]},
  {id:"end",nt:"(Henry levanta su señal y para TODO el tráfico para ti.) Return a book = devolver un libro. Fine = multa.",
   npc:["Then why are you talking to an old man? (He lifts his sign. Six cars stop.) GO!","¿Y qué hace hablando con un viejo? (Levanta su señal. Se paran seis carros.) ¡CORRA!"],opts:[
   O("Thank you, Grandpa! Two, left, one, right!","¡Gracias, Abuelo! ¡Dos, izquierda, una, derecha!","ok",{out:"good",re:["(You arrive at 5:58. The lions look happy.) One hundred points!","(Llegas a las 5:58. Los leones parecen contentos.) ¡Cien puntos!"]}),
   O("Thank you! Do you want me to bring you a book?","¡Gracias! ¿Quiere que le traiga un libro?","ok",{out:"good",re:["Oh! How kind. Something with a detective... and big letters!","¡Ay, qué amable! Uno de detectives... ¡y con letra grande!"]}),
   O("Maybe I'll go tomorrow.","Mejor voy mañana.","ok",{out:"fair",re:["Then the fine is twenty-five cents more. Homework: how much is it in a year?","Entonces la multa sube veinticinco centavos. Tarea: ¿cuánto es en un año?"]})]}]}}},

/* 2 ---------- the bus ---------- */
{id:"m_bus",lv:2,who:["gladys"],cast:["gladys"],help:1,title:["Does this bus go to the mall?","¿Este autobús va al centro comercial?"],
 sum:["Your first time on the city bus. Pay the exact fare, ask for a transfer, and don't miss your stop.","Tu primera vez en el autobús. Paga el pasaje exacto, pide un transbordo y no te pases de parada."],idioms:["hopon","missboat"],
 keys:[["Does this bus go to the mall?","¿Este autobús va al centro comercial?"],["How much is the fare?","¿Cuánto cuesta el pasaje?"],["Can I pay by card?","¿Puedo pagar con tarjeta?"],["Where do I get off?","¿Dónde me bajo?"],["Can you tell me when we get there?","¿Me avisa cuando lleguemos?"],["Is this seat taken?","¿Está ocupado este asiento?"]],
 make(c){return{task:["The bus is here. Gladys opens the door. You have a five-dollar bill, and you're not sure it's the right bus.","Llegó el autobús. Gladys abre la puerta. Tienes un billete de cinco y no sabes si es el autobús correcto."],turns:[
  {easy:[["Get on the bus, please. Where do you want to go?","Suba al autobús, por favor. ¿Adónde quiere ir?"],["Hop on, baby! Where to?","¡Súbase, mi cielo! ¿Adónde?"]],ask:["hop on","Get on the bus.","Hop on = subirse."],
   nt:"Get ON the bus, pero get IN the car. Hop on = ¡súbase! (hop = saltito).",
   npc:[c.g[0]+" Hop on! Where are we going today?",c.g[1]+" ¿Adónde vamos hoy?"],opts:[
   O("Does this bus go to the mall?","¿Este autobús va al centro comercial?","ok",{go:"fare"}),
   O("To the mall. Is this the right bus?","Al centro comercial. ¿Es este el autobús?","ok",{go:"fare"}),
   O("Is going to the mall, this?","¿Va al centro comercial, esto?","bad",{fb:["Start with “does”: Does this bus go to the mall?","Empieza con “does”: Does this bus go to the mall?"]})]},
  {id:"fare",easy:[["Yes. You pay two dollars. Do you have the exact money?","Sí. Son dos dólares. ¿Tiene el dinero exacto?"],["Sure does! Two bucks, exact change.","¡Claro! Dos dólares, cambio exacto."]],ask:["exact change","The right amount of money, no more.","Exact change = la cantidad justa."],
   nt:"Fare = pasaje. Exact change only = la máquina NO da cambio: muy común en EE. UU. Muchas aceptan tarjeta o teléfono.",
   npc:["It sure does! It's two dollars. But the machine doesn't give change, baby.","¡Claro que sí! Son dos dólares. Pero la máquina no da cambio, mi cielo."],opts:[
   O("I only have a five. Can I pay by card?","Solo traigo uno de cinco. ¿Puedo pagar con tarjeta?","ok",{go:"trans"}),
   O("Does anybody have change for a five?","¿Alguien me cambia uno de cinco?","ok",{go:"change"}),
   O("Keep the five and give me a taco.","Quédese el de cinco y deme un taco.","bad",{fb:["Wrong truck! Ask: Can I pay by card?","¡Ese es otro camión! Pregunta: Can I pay by card?"]})]},
  {id:"change",nt:"Change for a five = cambio de un billete de cinco. Single / one = billete de un dólar.",
   npc:["(A lady in the back gives you five ones.) See? My passengers are the best in the state.","(Una señora de atrás te da cinco de a uno.) ¿Ve? Mis pasajeros son los mejores del estado."],go:"trans",opts:[O("Thank you, ma'am! Two dollars. Here you go.","¡Gracias, señora! Dos dólares. Aquí tiene.")]},
  {id:"trans",easy:[["If you take a second bus, you need this paper. You do not pay again.","Si toma un segundo autobús, necesita este papel. No paga otra vez."],["Want a transfer?","¿Quiere un transbordo?"]],ask:["transfer","A paper to take a second bus without paying.","Transfer = transbordo."],
   nt:"Transfer = boleto de transbordo: suele valer dos horas. Pídelo AL SUBIR, no al bajar.",
   npc:["You're all set! If you take another bus today, you need a transfer. Do you want one?","¡Listo! Si hoy toma otro autobús, necesita un transbordo. ¿Quiere uno?"],opts:[
   O("Yes, please. Is it free?","Sí, por favor. ¿Es gratis?","ok",{go:"off"}),
   O("What's a transfer?","¿Qué es un transfer?","ok",{go:"off"})]},
  {id:"off",easy:[["It is free for two hours. Get off at the fourth stop.","Es gratis por dos horas. Bájese en la cuarta parada."],["Free! Fourth stop. I'll holler.","¡Gratis! Cuarta parada. Yo le grito."]],ask:["stop","The place where the bus stops.","Stop = parada."],
   nt:"Get on / get off = subir / bajar. Pull the cord = jale el cordón para pedir parada.",
   npc:["Free, for two hours. It's so you don't pay on the second bus. Get off at the fourth stop.","Gratis, por dos horas. Es para que no pague en el segundo autobús. Se baja en la cuarta parada."],opts:[
   O("Could you tell me when we get there?","¿Me avisa cuando lleguemos?","ok",{go:"sit"}),
   O("Fourth stop. How do I ask you to stop?","Cuarta parada. ¿Cómo le pido que pare?","ok",{go:"sit"}),
   O("Where do I go down?","¿Dónde me bajo?","bad",{fb:["For buses, it's “get off”: Where do I get off?","En los autobuses es “get off”: Where do I get off?"]})]},
  {id:"sit",nt:"Asientos de adelante: para personas mayores o con discapacidad (priority seating). Is this seat taken? = ¿está ocupado?",
   npc:["Pull the yellow cord, or I'll shout your stop. My whole route knows my voice! Now sit down, I'm moving.","Jale el cordón amarillo, o yo le grito su parada. ¡Toda la ruta conoce mi voz! Ahora siéntese, que arranco."],opts:[
   O("(To a man) Excuse me, is this seat taken?","(A un señor) Disculpe, ¿está ocupado?","ok",{go:"story"}),
   O("I'll stand near you. How long have you driven this bus?","Me quedo cerca de usted. ¿Hace cuánto maneja este autobús?","ok",{go:"story"})]},
  {id:"story",easy:[["I have driven this bus for twenty-five years. I saw babies become doctors.","Llevo veinticinco años en este autobús. Vi a bebés hacerse doctores."],["Twenty-five years. I know everybody's business!","Veinticinco años. ¡Me sé la vida de todos!"]],ask:["route","The way that a bus always goes.","Route = ruta."],
   nt:"Miss the boat = perder la oportunidad. Miss the bus = perder el autobús (de verdad).",
   npc:["Twenty-five years, same route! You see that man? He loved the lady in seat nine for a whole year, and he never spoke. Then she moved away. He missed the boat... on my bus.","¡Veinticinco años, la misma ruta! ¿Ve a ese señor? Todo un año amó a la señora del asiento nueve y nunca le habló. Luego ella se mudó. Perdió el barco... en mi autobús."],opts:[
   O("Oh no! That's so sad.","¡Ay, no! Qué triste.","ok",{go:"end"}),
   O("Did she ever come back?","¿Y ella regresó alguna vez?","ok",{go:"end"}),
   O("A boat? In this city?","¿Un barco? ¿En esta ciudad?","bad",{fb:["It's an idiom! Miss the boat = lose your chance. Ask: Did she ever come back?","¡Es una expresión! Miss the boat = perder la oportunidad. Pregunta: Did she ever come back?"]})]},
  {id:"end",nt:"(La señora que te cambió el billete... ¡iba en el asiento nueve!) At the back = al fondo.",
   npc:["Look behind you, baby. Seat nine. She came back this morning. (She looks in the mirror.) ...THE MALL! FOURTH STOP!","Mire atrás, mi cielo. Asiento nueve. Regresó esta mañana. (Mira por el espejo.) ...¡CENTRO COMERCIAL! ¡CUARTA PARADA!"],opts:[
   O("(To the man) Sir! Seat nine! Go! ...Thank you, Gladys!","(Al señor) ¡Señor! ¡Asiento nueve! ¡Vaya! ...¡Gracias, Gladys!","ok",{out:"good",re:["(The door closes slowly. He's walking to seat nine. The whole bus is clapping.) See you tomorrow, baby!","(La puerta se cierra despacio. Él camina al asiento nueve. Todo el autobús aplaude.) ¡Hasta mañana, mi cielo!"]}),
   O("Can I stay one more stop? I need to see this.","¿Me quedo una parada más? Tengo que ver esto.","ok",{out:"good",re:["Everybody's staying, baby. Nobody got off! Sit down!","Todos se quedan, mi cielo. ¡No se bajó nadie! ¡Siéntese!"]}),
   O("Oops! I missed my stop.","¡Uy! Me pasé de parada.","ok",{out:"fair",re:["You and everybody else! Don't worry. It's a circle. I'll see you in forty minutes.","¡Usted y todo el mundo! No se preocupe. Es ruta circular. Nos vemos en cuarenta minutos."]})]}]}}},

/* 3 ---------- the taxi ---------- */
{id:"m_taxi",lv:2,who:["ahmed"],cast:["ahmed"],help:1,title:["To the airport, please!","¡Al aeropuerto, por favor!"],
 sum:["Your sister lands in forty minutes, and the highway is full. Talk about time, traffic, price... and dreams.","Tu hermana aterriza en cuarenta minutos y la autopista está llena. Habla de la hora, el tráfico, el precio... y los sueños."],idioms:["stepit","bumper"],
 keys:[["To the airport, please.","Al aeropuerto, por favor."],["How long will it take?","¿Cuánto vamos a tardar?"],["Is there another way?","¿Hay otro camino?"],["How much will it be?","¿Cuánto va a ser?"],["You can drop me off here.","Me puede dejar aquí."],["Keep the change.","Quédese con el cambio."]],
 make(c){return{task:["It's 4:20. Your sister's plane lands at 5:00. You haven't seen her for three years. Take a taxi!","Son las 4:20. El avión de tu hermana llega a las 5:00. No la ves desde hace tres años. ¡Toma un taxi!"],turns:[
  {easy:[["Where do you want to go?","¿Adónde quiere ir?"],["Where to, my friend?","¿Adónde le llevo?"]],ask:["where to","Where to? = Where do you want to go?","Where to? = ¿adónde?"],
   nt:"Al taxista: To the airport, please. / 45 Oak Street, please. No hace falta “I want to go”.",
   npc:[c.g[0]+" Where to?",c.g[1]+" ¿Adónde?"],opts:[
   O("To the airport, please. My sister lands at five!","Al aeropuerto, por favor. ¡Mi hermana llega a las cinco!","ok",{go:"time"}),
   O("The airport, please! How long will it take?","¡Al aeropuerto, por favor! ¿Cuánto tardamos?","ok",{go:"time"})]},
  {id:"time",easy:[["Normally it is twenty-five minutes. But now there are many cars.","Normalmente son veinticinco minutos. Pero ahora hay muchos carros."],["Twenty-five, usually. But it's rush hour.","Veinticinco, normalmente. Pero es hora pico."]],ask:["rush hour","The time when everybody goes to work or home.","Rush hour = hora pico."],
   nt:"Rush hour = hora pico: más o menos de 7 a 9 y de 4 a 6. Se llama rush (prisa) y nadie se mueve.",
   npc:["Normally, twenty-five minutes. But it's rush hour. Why do they call it “rush” if nobody can move?","Normalmente, veinticinco minutos. Pero es hora pico. ¿Por qué le dicen “hora de la prisa” si nadie se mueve?"],opts:[
   O("Please, step on it! I haven't seen her for three years!","¡Písele, por favor! ¡No la veo desde hace tres años!","ok",{go:"traf"}),
   O("How much will it be, more or less?","¿Cuánto va a ser, más o menos?","ok",{go:"price"}),
   O("Step on me!","¡Píseme!","bad",{fb:["Ouch! Step on IT = drive faster. Say: Please, step on it!","¡Ay! Es step on IT = acelere. Di: Please, step on it!"]})]},
  {id:"price",nt:"Meter = taxímetro. Flat rate = tarifa fija: muchas ciudades tienen una para el aeropuerto. Pregúntala antes.",
   npc:["To the airport it's a flat rate: thirty dollars. Even if we get old in the traffic.","Al aeropuerto es tarifa fija: treinta dólares. Aunque envejezcamos en el tráfico."],go:"traf",opts:[O("Perfect. Then step on it, please!","Perfecto. ¡Entonces písele, por favor!")]},
  {id:"traf",easy:[["Look. The cars cannot move. There was an accident.","Mire. Los carros no se mueven. Hubo un accidente."],["Ugh. Bumper to bumper.","Uf. Parachoques con parachoques."]],ask:["bumper to bumper","Very heavy traffic.","Bumper to bumper = tráfico pesadísimo."],
   nt:"Bumper = parachoques. Speed ticket cuesta más que llegar tarde: Ahmed no va a correr.",
   npc:["I will drive well, not fast: I have three daughters. And look: bumper to bumper! There's an accident.","Voy a manejar bien, no rápido: tengo tres hijas. Y mire: ¡parachoques con parachoques! Hay un accidente."],opts:[
   O("Oh no. Is there another way?","Ay, no. ¿Hay otro camino?","ok",{go:"way"}),
   O("Do you know a shortcut?","¿Conoce un atajo?","ok",{go:"way"}),
   O("Exists other road?","¿Existe otra ruta?","bad",{fb:["In English, start with “there”: Is there another way?","En inglés se empieza con “there”: Is there another way?"]})]},
  {id:"way",easy:[["Yes, by the river. It is longer, but there are no cars.","Sí, por el río. Es más largo, pero no hay carros."],["The river road. Longer, but empty.","La calle del río. Más larga, pero vacía."]],ask:["shortcut","A faster way to a place.","Shortcut = atajo."],
   nt:"Shortcut = atajo. Bridge = puente. Un ingeniero ve la ciudad como agua: busca por dónde corre.",
   npc:["The river road. It's longer, but it's empty. Traffic is like water. I'm an engineer, you see. In Cairo I built bridges.","La calle del río. Es más larga, pero está vacía. El tráfico es como el agua. Es que soy ingeniero. En El Cairo construí puentes."],opts:[
   O("Bridges? And now you drive a taxi?","¿Puentes? ¿Y ahora maneja un taxi?","ok",{go:"dream"}),
   O("Let's take the river! What happened after Cairo?","¡Vamos por el río! ¿Y qué pasó después de El Cairo?","ok",{go:"dream"})]},
  {id:"dream",easy:[["Here I need a license to be an engineer. So I drive, and I study at night.","Aquí necesito una licencia para ser ingeniero. Así que manejo y estudio de noche."],["My papers don't count here. Yet.","Mis papeles no valen aquí. Todavía."]],ask:["license","A paper that says you can do a job, or drive.","License = licencia."],
   nt:"Para usar un título extranjero en EE. UU.: credential evaluation (evaluación) y licencia del estado. Tarda, pero se puede.",
   npc:["My diploma isn't enough here. I need a state license. So I drive by day and study by night. The last exam is tomorrow.","Mi diploma no basta aquí. Necesito una licencia del estado. Así que manejo de día y estudio de noche. El último examen es mañana."],opts:[
   O("Tomorrow! Can I ask you questions from the book?","¡Mañana! ¿Le hago preguntas del libro?","ok",{go:"quiz"}),
   O("You're going to pass. I'm sure.","Va a aprobar. Lo sé.","ok",{go:"land"})]},
  {id:"quiz",nt:"How much weight can it hold? = ¿cuánto peso aguanta? (Lees una fórmula de media página. No entiendes nada. Él sí.)",
   npc:["Please! Page two hundred! (You read. He answers everything, with both hands on the wheel.) ...And why does the bridge not fall? Because it bends a little. Like people.","¡Por favor! ¡Página doscientos! (Lees. Responde todo, con las dos manos en el volante.) ...¿Y por qué no se cae el puente? Porque se dobla un poquito. Como la gente."],go:"land",opts:[O("Ahmed, that's beautiful. And we're at the airport!","Ahmed, qué bonito. ¡Y ya llegamos al aeropuerto!")]},
  {id:"land",easy:[["We are here. It is 4:55. Which door?","Llegamos. Son las 4:55. ¿Cuál puerta?"],["Made it! Five to five. Which terminal?","¡Lo logramos! Cinco para las cinco. ¿Cuál terminal?"]],ask:["arrivals","The airport door where people come out.","Arrivals = llegadas."],
   nt:"Arrivals = llegadas; departures = salidas. Drop off = dejar a alguien; pick up = recoger.",
   npc:["Five minutes to five! Arrivals or departures?","¡Cinco para las cinco! ¿Llegadas o salidas?"],opts:[
   O("Arrivals! You can drop me off here.","¡Llegadas! Me puede dejar aquí.","ok",{go:"end"}),
   O("Arrivals, please. I'm so nervous!","Llegadas, por favor. ¡Qué nervios!","ok",{go:"end"}),
   O("You can throw me here.","Me puede tirar aquí.","bad",{fb:["He's a careful driver! Say: You can drop me off here.","¡Él maneja con cuidado! Di: You can drop me off here."]})]},
  {id:"end",nt:"Propina de taxi: 15–20%. Keep the change = quédese con el cambio. (Pagas con dos billetes de 20.)",
   npc:["Thirty dollars, please. And run! Three years is enough waiting.","Treinta dólares, por favor. ¡Y corra! Tres años de espera ya bastan."],opts:[
   O("Here's forty. Keep the change, engineer!","Aquí tiene cuarenta. ¡Quédese con el cambio, ingeniero!","ok",{out:"good",re:["(He's quiet for a second.) ...Nobody has called me that for six years. Thank you. GO!","(Se queda callado un segundo.) ...Nadie me decía así desde hace seis años. Gracias. ¡CORRA!"]}),
   O("Can you wait for us? You have to meet her!","¿Nos espera? ¡Tiene que conocerla!","ok",{out:"good",re:["Of course! I'll study page 201. (Ten minutes later, three people are crying in a taxi. One is Ahmed.)","¡Claro! Estudio la página 201. (Diez minutos después, tres personas lloran en un taxi. Una es Ahmed.)"]}),
   O("Thirty. Here. Bye!","Treinta. Tenga. ¡Adiós!","ok",{out:"fair",re:["Goodbye! ...Your suitcase! No, wait, you don't have a suitcase. Your PHONE!","¡Adiós! ...¡Su maleta! No, espere, no trae maleta. ¡Su TELÉFONO!"]})]}]}}},

/* 4 ---------- the taco truck ---------- */
{id:"m_taco",lv:2,who:["lupe"],cast:["lupe","ray"],help:1,title:["Two tacos and a secret","Dos tacos y un secreto"],
 sum:["Lupe makes you order in English, because she had to learn the same way. Choose the meat, the salsa... and look at who eats for free.","Lupe te hace pedir en inglés, porque ella aprendió igual. Elige la carne, la salsa... y fíjate quién come gratis."],idioms:["eathorse","enchilada"],
 keys:[["Can I get two tacos, please?","¿Me da dos tacos, por favor?"],["What do you recommend?","¿Qué me recomienda?"],["Is it very spicy?","¿Pica mucho?"],["No onions, please.","Sin cebolla, por favor."],["With everything.","Con todo."],["Is that to go?","¿Es para llevar?"]],
 make(c){return{task:["Lunch time! You have $12. Lupe speaks Spanish, but on her truck there's a sign: “ORDER IN ENGLISH. WE'RE LEARNING TOGETHER!”","¡Hora de comer! Tienes $12. Lupe habla español, pero en su camión hay un letrero: “PIDA EN INGLÉS. ¡APRENDEMOS JUNTOS!”"],turns:[
  {easy:[["What would you like to eat?","¿Qué te gustaría comer?"],["What can I get you?","¿Qué te doy?"]],ask:["hungry","You want to eat.","Hungry = con hambre. Angry = enojado. ¡Cuidado!"],
   nt:"I'm hungry (jangri) = tengo hambre; I'm angry (engri) = tengo enojo. ¡Se usa el verbo BE, no HAVE!",
   npc:[c.g[0]+" Remember the sign: in English!",c.g[1]+" ¡Acuérdate del letrero: en inglés!"],opts:[
   O("Hi, Lupe! I'm so hungry, I could eat a horse!","¡Hola, Lupe! ¡Tengo tanta hambre que me como un caballo!","ok",{go:"menu"}),
   O("Hello! What do you recommend today?","¡Hola! ¿Qué recomienda hoy?","ok",{go:"menu"}),
   O("I have angry!","¡Tengo enojado!","bad",{fb:["Two surprises! Say: I'm hungry. Or better: I could eat a horse!","¡Doble sorpresa! Di: I'm hungry. O mejor: I could eat a horse!"]})]},
  {id:"menu",easy:[["I have beef, chicken, pork, and beans. Tacos are $3 each.","Tengo res, pollo, cerdo y frijoles. Los tacos cuestan $3 cada uno."],["No horse! Beef, chicken, pork, beans. Three bucks each.","¡Caballo no hay! Res, pollo, cerdo, frijoles. Tres dólares cada uno."]],ask:["each","Each = for one.","Each = cada uno."],
   nt:"Beef = res; pork = cerdo; chicken = pollo; kitchen = cocina. ¡“Kitchen tacos” no existen!",
   npc:["Ha! No horse today! I have beef, chicken, pork or beans. Three dollars each.","¡Ja! ¡Hoy no hay caballo! Tengo res, pollo, cerdo o frijoles. Tres dólares cada uno."],opts:[
   O("Can I get two pork and one chicken, please?","¿Me da dos de cerdo y uno de pollo, por favor?","ok",{go:"every"}),
   O("Three tacos, please. You choose!","Tres tacos, por favor. ¡Usted elija!","ok",{go:"every"}),
   O("Two kitchens, please.","Dos cocinas, por favor.","bad",{fb:["Kitchen = the room! Say: Can I get two chicken tacos, please?","¡Kitchen = cocina! Di: Can I get two chicken tacos, please?"]})]},
  {id:"every",easy:[["Do you want onion, cilantro, lime, radish and avocado?","¿Quieres cebolla, cilantro, limón, rábano y aguacate?"],["You want the whole enchilada?","¿Con todo?"]],ask:["the whole enchilada","Everything, the complete thing.","The whole enchilada = todo completo."],
   nt:"The whole enchilada = todo completo. ¡Expresión 100% estadounidense! Lime = limón verde; lemon = limón amarillo.",
   npc:["With onion, cilantro, avocado, lime... the whole enchilada?","¿Con cebolla, cilantro, aguacate, limón... la enchilada completa?"],opts:[
   O("The whole enchilada! But... in a taco.","¡La enchilada completa! Pero... en taco.","ok",{go:"salsa"}),
   O("Everything, but no onions, please. I have a meeting.","Con todo, pero sin cebolla, por favor. Tengo una reunión.","ok",{go:"salsa"})]},
  {id:"salsa",easy:[["The green salsa is soft. The red salsa is very strong. Careful!","La salsa verde es suave. La roja es muy fuerte. ¡Cuidado!"],["Green's mild. Red... sign here first!","La verde es suave. La roja... ¡primero firma aquí!"]],ask:["mild","Not spicy.","Mild = que no pica."],
   nt:"Mild = suave; hot = picante. Lupe tiene una frase: “If you cry, it's free.” (Si lloras, es gratis.)",
   npc:["Green salsa or red salsa? Green is mild. The red one made a firefighter cry.","¿Salsa verde o roja? La verde es suave. La roja hizo llorar a un bombero."],opts:[
   O("Green, please. I respect firefighters.","Verde, por favor. Yo respeto a los bomberos.","ok",{go:"ray"}),
   O("Red on one, and green on two. Just to try.","Roja en uno y verde en dos. Para probar.","ok",{go:"fire"})]},
  {id:"fire",nt:"I'm on fire = me quemo. Para el picante: leche, tortilla o limón. El agua lo empeora.",
   npc:["(You take a bite. Your ears ring.) Drink this! Rice milk, on the house! Breathe, sweetheart!","(Das una mordida. Te zumban los oídos.) ¡Toma esto! ¡Horchata, va por la casa! ¡Respira, corazón!"],go:"ray",opts:[O("...I can hear colors. It's delicious.","...Oigo los colores. Está deliciosa.")]},
  {id:"ray",by:"ray",easy:[["Good afternoon, Lupe. I put the chairs in their place.","Buenas tardes, Lupe. Ya puse las sillas en su lugar."],["Afternoon, Lupe. Chairs are done.","Buenas, Lupe. Ya están las sillas."]],ask:["chair","A thing to sit on.","Chair = silla."],
   nt:"(Llega Ray, que vive en la calle. Lupe le da un plato enorme y no cobra.) Deal = trato.",
   npc:["Afternoon, Lupe. The chairs are clean, and I swept the sidewalk. (She gives him a plate with four tacos.) Thank you, ma'am.","Buenas tardes, Lupe. Las sillas están limpias y barrí la acera. (Ella le da un plato con cuatro tacos.) Gracias, señora."],opts:[
   O("Hi, Ray! Would you like to sit with me?","¡Hola, Ray! ¿Se sienta conmigo?","ok",{go:"why"}),
   O("(To Lupe) He didn't pay. Is that okay?","(A Lupe) No pagó. ¿Está bien?","ok",{go:"why"})]},
  {id:"why",by:"lupe",easy:[["He works, I cook. When I started, people helped me, too.","Él trabaja, yo cocino. Cuando empecé, también me ayudaron."],["He pays. Just not with money.","Él paga. Solo que no con dinero."]],ask:["pay","Give money, or something else, for a thing.","Pay = pagar."],
   nt:"Charity = caridad; dignity = dignidad. “He pays. Not with money.” Lupe lo cuida sin quitarle la dignidad.",
   npc:["(Quietly.) He pays, sweetheart. Not with money, but he pays. When I came here with three children and no English, somebody gave me a plate, too.","(Bajito.) Él paga, corazón. No con dinero, pero paga. Cuando llegué con tres hijos y sin inglés, a mí también me dieron un plato."],opts:[
   O("How did you learn English?","¿Cómo aprendió inglés?","ok",{go:"end"}),
   O("You have a big heart, Lupe.","Tiene un corazón enorme, Lupe.","ok",{go:"end"}),
   O("You are a good cooker, Lupe.","Usted es buena cocinera, Lupe.","bad",{fb:["A cooker is a pot or a stove! The person is a cook: You are a good cook. And a big heart, too!","¡Cooker es la olla! La persona es a cook: You are a good cook. ¡Y qué corazón!"]})]},
  {id:"end",by:"lupe",nt:"One order at a time = un pedido a la vez. Total: $9 los tres tacos. Tip jar = frasco de las propinas.",
   npc:["Right here! One order at a time. My first customer asked for “no beans,” and I gave him nine beans. Nine! So... that's nine dollars. Nine, eh?","¡Aquí mismo! Un pedido a la vez. Mi primer cliente pidió “no beans” y le di nueve frijoles. ¡Nueve! Bueno... son nueve dólares. Nueve, ¿eh?"],opts:[
   O("Ha! Here's twelve. Three for the next plate.","¡Ja! Aquí van doce. Tres para el próximo plato.","ok",{out:"good",re:["(She puts it in a jar that says “THE NEXT PLATE.”) You ordered everything in English, sweetheart. Without looking at the sign!","(Los mete en un frasco que dice “EL PRÓXIMO PLATO”.) Pediste todo en inglés, corazón. ¡Y sin mirar el letrero!"]}),
   O("Nine! With zero beans. Thank you, Lupe!","¡Nueve! Con cero frijoles. ¡Gracias, Lupe!","ok",{out:"good",re:["Ha! You're a good student! Come tomorrow: we'll practice breakfast.","¡Ja! ¡Qué bien aprendes! Ven mañana: practicamos el desayuno."]}),
   O("Can I just say it in Spanish next time?","¿La próxima se lo digo en español?","ok",{out:"fair",re:["Of course. But then the tacos are four dollars. (She winks.)","Claro. Pero entonces los tacos cuestan cuatro dólares. (Guiña un ojo.)"]})]}]}}},

/* 5 ---------- the musician ---------- */
{id:"m_music",lv:2,who:["mia"],cast:["mia"],help:1,title:["The song on the corner","La canción de la esquina"],
 sum:["Mia sings on the corner. Today nobody stops. Talk about music, buy a CD, and help her with a song that has no end.","Mia canta en la esquina. Hoy no se para nadie. Habla de música, compra un CD y ayúdala con una canción sin final."],idioms:["musicears","followheart"],
 keys:[["You have a beautiful voice.","Tienes una voz preciosa."],["Did you write that song?","¿Tú escribiste esa canción?"],["What kind of music do you play?","¿Qué tipo de música tocas?"],["How much is a CD?","¿Cuánto cuesta un CD?"],["What's it about?","¿De qué trata?"],["Don't give up.","No te rindas."]],
 make(c){return{task:["You hear a guitar. The song is beautiful, and then it stops in the middle. Talk to the singer. You have $20.","Oyes una guitarra. La canción es preciosa, y de pronto se corta a la mitad. Habla con la cantante. Tienes $20."],turns:[
  {easy:[["Did you like the song?","¿Te gustó la canción?"],["So? Was it awful?","¿Y? ¿Estuvo horrible?"]],ask:["song","Music with words.","Song = canción."],
   nt:"Play the guitar = tocar la guitarra (no “touch”). Voice = voz. Sing, sang, sung.",
   npc:[c.g[0]+" Did you like the song?",c.g[1]+" ¿Te gustó la canción?"],opts:[
   O("I loved it! You have a beautiful voice.","¡Me encantó! Tienes una voz preciosa.","ok",{go:"ears"}),
   O("Very much! Did you write it?","¡Muchísimo! ¿La escribiste tú?","ok",{go:"ears"}),
   O("You touch the guitar very well.","Tocas muy bien la guitarra.","bad",{fb:["We PLAY an instrument: You play the guitar very well. And add: You have a beautiful voice!","Los instrumentos van con PLAY: You play the guitar very well. Y agrega: You have a beautiful voice!"]})]},
  {id:"ears",easy:[["Thank you! I am very happy to hear that.","¡Gracias! Me alegra mucho oír eso."],["That's music to my ears!","¡Eso es música para mis oídos!"]],ask:["music to my ears","Very good news for me.","Music to my ears = música para mis oídos."],
   nt:"Music to my ears = música para mis oídos: buena noticia. What kind of...? = ¿qué tipo de...?",
   npc:["That's music to my ears! You're the first person today. Well, a dog stopped. But he had other plans.","¡Eso es música para mis oídos! Eres la primera persona de hoy. Bueno, se paró un perro. Pero tenía otros planes."],opts:[
   O("What kind of music do you play?","¿Qué tipo de música tocas?","ok",{go:"kind"}),
   O("Why did you stop in the middle of the song?","¿Por qué paraste a media canción?","ok",{go:"half"})]},
  {id:"kind",nt:"Folk = música de raíz, con guitarra y historias. A bit of = un poco de.",
   npc:["Folk, a bit of country, and a lot of rain. I write about people who walk by. I have a song about Henry's stop sign!","Folk, un poco de country y mucha lluvia. Escribo sobre la gente que pasa. ¡Tengo una canción de la señal de alto de Henry!"],go:"half",opts:[O("I want to hear that one! And this one, why did it stop?","¡Esa la quiero oír! ¿Y esta, por qué se cortó?")]},
  {id:"half",easy:[["It is not finished. It is about my parents. They do not like my life.","No está terminada. Trata de mis papás. No les gusta mi vida."],["No ending yet. It's about my folks.","Todavía no tiene final. Es sobre mis papás."]],ask:["folks","My folks = my parents.","Folks = papás (o gente)."],
   nt:"Parents = padres (¡no parientes!); relatives = parientes. Lawyer = abogada.",
   npc:["It doesn't have an ending. It's about my parents. They wanted a lawyer. They got a guitar. They haven't called since March.","No tiene final. Trata de mis papás. Querían una abogada. Les salió una guitarra. No llaman desde marzo."],opts:[
   O("That must be hard. Are you happy here?","Debe ser difícil. ¿Eres feliz aquí?","ok",{go:"heart"}),
   O("Do they know how well you sing?","¿Saben lo bien que cantas?","ok",{go:"heart"}),
   O("Your parents, the cousins and the uncles?","¿Tus parientes, los primos y los tíos?","bad",{fb:["Parents are only mom and dad! Ask: Are you happy here?","¡Parents son solo papá y mamá! Pregunta: Are you happy here?"]})]},
  {id:"heart",easy:[["I am happy when I sing. But sometimes I think that I was wrong.","Soy feliz cuando canto. Pero a veces pienso que me equivoqué."],["“Follow your heart,” they said. My heart owes rent.","“Sigue a tu corazón”, decían. Mi corazón debe la renta."]],ask:["follow your heart","Do what you really love.","Follow your heart = seguir al corazón."],
   nt:"Follow your heart = seguir al corazón. Pay the rent = pagar la renta. Regret = arrepentirse.",
   npc:["When I sing, yes. Everybody says, “Follow your heart!” Nobody says that your heart has to pay the rent.","Cuando canto, sí. Todos dicen: “¡Sigue a tu corazón!”. Nadie dice que el corazón tiene que pagar la renta."],opts:[
   O("You can do both. Do you give guitar lessons?","Puedes hacer las dos cosas. ¿Das clases de guitarra?","ok",{go:"cd"}),
   O("Don't give up. You stopped a stranger with one song.","No te rindas. Paraste a alguien que no conoces con una canción.","ok",{go:"cd"})]},
  {id:"cd",easy:[["That is a good idea. Do you want to buy a CD? It is $10.","Buena idea. ¿Quieres comprar un CD? Cuesta $10."],["Huh. Lessons. ...You wanna buy a CD? Ten bucks.","Mmm. Clases. ...¿Me compras un CD? Diez dólares."]],ask:["CD","A disc with music.","CD = disco (se dice “si-di”)."],
   nt:"Sign = firmar; autograph = autógrafo. CD se dice “si-di”.",
   npc:["(She writes it on her hand.) Huh. That's a good idea. ...Do you want a CD? Ten dollars. It has nine songs and a mistake.","(Lo anota en su mano.) Mmm. Qué buena idea. ...¿Quieres un CD? Diez dólares. Tiene nueve canciones y un error."],opts:[
   O("Yes! And could you sign it, please?","¡Sí! ¿Y me lo firmas, por favor?","ok",{go:"line"}),
   O("I'll take two. One is for a friend who needs music.","Me llevo dos. Uno es para alguien que necesita música.","ok",{go:"line"}),
   O("I don't have a CD player. Is there a QR code?","No tengo reproductor de CD. ¿Hay código QR?","ok",{go:"line"})]},
  {id:"line",nt:"Ending = final. Rhyme = rima: phone / home / alone. ¡Ahora escribes tú!",
   npc:["You're the best! Hey, help me with the ending. The last line is: “There's a guitar in the rain, and it's calling you home...” What comes next?","¡Eres lo máximo! Oye, ayúdame con el final. La última línea es: “Hay una guitarra en la lluvia, y te llama a casa...”. ¿Qué sigue?"],opts:[
   O("“...Pick up, Mom. I don't want to sing it alone.”","“...Contesta, mamá. No quiero cantarla sola”.","ok",{go:"end"}),
   O("“...So I'm leaving this song on your telephone.”","“...Así que dejo esta canción en tu teléfono”.","ok",{go:"end"}),
   O("“...And I ate a potato.”","“...Y me comí una papa”.","bad",{fb:["Great for the B side! Try with the rhyme home / telephone: “So I'm leaving this song on your telephone.”","¡Buenísima para el lado B! Prueba con la rima: “So I'm leaving this song on your telephone.”"]})]},
  {id:"end",nt:"(Mia canta la canción completa. Se paran una señora, dos niños, un cartero y el perro.) Voicemail = buzón de voz.",
   npc:["(She sings it. When she opens her eyes, there are eleven people.) ...It's finished. The song is finished! What do I do now?","(La canta. Cuando abre los ojos, hay once personas.) ...Está terminada. ¡La canción está terminada! ¿Y ahora qué hago?"],opts:[
   O("Call your mom. Leave the song on her voicemail.","Llama a tu mamá. Déjale la canción en el buzón.","ok",{out:"good",re:["(She dials. She sings. She hangs up. Two minutes later, the phone rings: “MOM.”) ...Oh. (You take care of the guitar for one hour.)","(Marca. Canta. Cuelga. Dos minutos después, suena: “MAMÁ”.) ...Oh. (Cuidas la guitarra una hora.)"]}),
   O("Sing it again! And put out more CDs!","¡Cántala otra vez! ¡Y saca más CD!","ok",{out:"good",re:["(Eleven people, eleven CDs.) Rent! My heart paid the RENT!","(Once personas, once CD.) ¡La renta! ¡Mi corazón pagó la RENTA!"]}),
   O("I have to go. Bye, Mia!","Me tengo que ir. ¡Adiós, Mia!","ok",{out:"fair",re:["Bye! Next week you'll be in a song! What rhymes with “thank you”?","¡Adiós! ¡La próxima semana vas a salir en una canción! ¿Qué rima con “gracias”?"]})]}]}}},
/* 6 ---------- coffee with Ray ---------- */
{id:"m_ray",lv:2,who:["ray"],cast:["ray"],help:1,title:["Coffee with Ray","Un café con Ray"],
 sum:["Many people walk past Ray without looking. Today you sit down with two coffees, and you hear a good story.","Mucha gente pasa junto a Ray sin mirarlo. Hoy te sientas con dos cafés y oyes una buena historia."],idioms:["bookcover","downluck"],
 keys:[["Can I sit here?","¿Me puedo sentar aquí?"],["Would you like some coffee?","¿Gusta un café?"],["How do you take it?","¿Cómo lo toma?"],["What was your job?","¿En qué trabajaba?"],["Is there anything you need?","¿Necesita algo?"],["It was nice talking to you.","Me gustó hablar con usted."]],
 make(c){return{task:["It's a cold morning. Ray is on his bench with the pigeons. You have two hot coffees.","Es una mañana fría. Ray está en su banca con las palomas. Traes dos cafés calientes."],turns:[
  {easy:[["Hello. There is space on the bench.","Hola. Hay lugar en la banca."],["Plenty of room. The pigeons don't mind.","Hay lugar de sobra. A las palomas no les molesta."]],ask:["bench","A long seat in the street or park.","Bench = banca. Bank = banco (del dinero)."],
   nt:"Would you like...? es más respetuoso que “Do you want...?”. Con todos, tengan casa o no.",
   npc:[c.g[0]+" Nobody sits on this side. Is it Tuesday?",c.g[1]+" De este lado nadie se sienta. ¿Es martes?"],opts:[
   O("Good morning. Would you like some coffee?","Buenos días. ¿Gusta un café?","ok",{go:"take"}),
   O("Can I sit here? I have two coffees and one mouth.","¿Me puedo sentar? Tengo dos cafés y una sola boca.","ok",{go:"take"}),
   O("Take this. Don't buy anything bad.","Tenga. No se compre nada malo.","rude",{go:"take"})]},
  {id:"take",easy:[["Thank you. I like it with two sugars.","Gracias. Me gusta con dos de azúcar."],["Two sugars, no milk. Thanks.","Dos de azúcar, sin leche. Gracias."]],ask:["take","How do you take your coffee? = with milk, with sugar?","How do you take it? = ¿cómo lo toma?"],
   nt:"How do you take your coffee? = ¿cómo toma el café? Black = solo, sin leche.",
   npc:["That's very kind. I haven't had a hot one since Friday. Did you ask how I take it?","Qué amable. No tomo uno caliente desde el viernes. ¿Me preguntó cómo lo tomo?"],opts:[
   O("You're right! How do you take it?","¡Tiene razón! ¿Cómo lo toma?","ok",{go:"judge"}),
   O("No! Sorry! Milk? Sugar?","¡No! ¡Perdón! ¿Leche? ¿Azúcar?","ok",{go:"judge"}),
   O("How do you drink it, with the mouth?","¿Cómo lo bebe, con la boca?","bad",{fb:["Usually, yes! Ask: How do you take it?","¡Normalmente sí! Pregunta: How do you take it?"]})]},
  {id:"judge",easy:[["Two sugars. People look at my coat, and they think that they know me.","Dos de azúcar. La gente mira mi abrigo y cree que me conoce."],["Two sugars. Folks judge the coat.","Dos de azúcar. La gente juzga el abrigo."]],ask:["judge","Decide if a person is good or bad.","Judge = juzgar."],
   nt:"Don't judge a book by its cover = las apariencias engañan (no juzgue el libro por la tapa).",
   npc:["Two sugars. (He smiles.) People see the coat and the beard, and they cross the street. They judge the book by its cover. It's a good book, you know. A little wet.","Dos de azúcar. (Sonríe.) La gente ve el abrigo y la barba y cruza la calle. Juzgan el libro por la tapa. Es un buen libro, ¿sabe? Un poco mojado."],opts:[
   O("Then tell me chapter one. What was your job?","Entonces cuénteme el capítulo uno. ¿En qué trabajaba?","ok",{go:"army"}),
   O("I'd like to read it. Where are you from?","Me gustaría leerlo. ¿De dónde es?","ok",{go:"army"})]},
  {id:"army",easy:[["I was a soldier in the Gulf War. I repaired helicopters.","Fui soldado en la Guerra del Golfo. Reparaba helicópteros."],["Army. Helicopter mechanic. Ninety-one.","Ejército. Mecánico de helicópteros. En el 91."]],ask:["soldier","A person who works in the army.","Soldier = soldado (la d suena como y: “sóul-yer”)."],
   nt:"Veteran = alguien que sirvió en el ejército. En EE. UU. se dice mucho: “Thank you for your service”.",
   npc:["I fixed helicopters. The Gulf, 1991. I could hear a bad engine with my eyes closed. I still can. That bus needs oil.","Arreglaba helicópteros. El Golfo, 1991. Podía oír un motor malo con los ojos cerrados. Todavía puedo. A ese autobús le falta aceite."],opts:[
   O("Really? You should tell Gladys! And after the war?","¿De veras? ¡Dígale a Gladys! ¿Y después de la guerra?","ok",{go:"luck"}),
   O("Thank you for your service. What happened when you came home?","Gracias por su servicio. ¿Qué pasó cuando regresó?","ok",{go:"luck"}),
   O("Did you kill anybody?","¿Mató a alguien?","bad",{fb:["Never ask a veteran that. Ask: What happened when you came home?","Eso nunca se le pregunta a un veterano. Di: What happened when you came home?"]})]},
  {id:"luck",easy:[["I could not sleep. I lost my job, then my house, then my family. It was a bad time.","No podía dormir. Perdí el trabajo, luego la casa, luego la familia. Fue una mala época."],["I was down on my luck. For about ten years.","Una mala racha. De unos diez años."]],ask:["down on your luck","Having a bad time in life.","Down on your luck = en una mala racha."],
   nt:"Down on your luck = pasando una mala racha. No hace falta dar consejos: a veces basta con “I'm sorry. That's a lot.”",
   npc:["The war came home with me. I didn't sleep. I lost the job, the house... my wife took our girl. I was down on my luck, and the luck didn't come back.","La guerra regresó conmigo. No dormía. Perdí el trabajo, la casa... mi esposa se llevó a la niña. Entré en una mala racha y la suerte no volvió."],opts:[
   O("I'm sorry, Ray. That's a lot for one person.","Lo siento, Ray. Es mucho para una sola persona.","ok",{go:"need"}),
   O("(You don't say anything. You give him half of your doughnut.)","(No dices nada. Le das la mitad de tu dona.)","ok",{go:"donut"})]},
  {id:"donut",nt:"Half = mitad (la L no suena: “jaf”). Share = compartir.",
   npc:["(He cuts his half in two, and gives a piece to a pigeon.) That's Colonel. He eats first. Rules.","(Parte su mitad en dos y le da un pedazo a una paloma.) Ese es Coronel. Él come primero. Son las reglas."],go:"need",opts:[O("Good morning, Colonel. Sir.","Buenos días, Coronel. Señor.")]},
  {id:"need",easy:[["Do not worry. But I like it when people say my name.","No se preocupe. Pero me gusta que digan mi nombre."],["I'm okay. Just say hi next time.","Estoy bien. Solo salúdeme la próxima vez."]],ask:["name","What people call you.","Name = nombre."],
   nt:"Lo que más piden: calcetines, agua, y que los miren. Blanket = cobija; gloves = guantes; socks = calcetines.",
   npc:["You know the worst part? It's not the cold. It's that nobody says your name for days.","¿Sabe qué es lo peor? No es el frío. Es que nadie dice tu nombre en días."],opts:[
   O("Is there anything you need, Ray?","¿Necesita algo, Ray?","ok",{go:"end"}),
   O("Good morning, RAY! How are you, RAY? Nice bench, RAY!","¡Buenos días, RAY! ¿Cómo está, RAY? ¡Linda banca, RAY!","ok",{go:"end"}),
   O("Do you need medias?","¿Necesita medias?","bad",{fb:["In English, media is TV and newspapers! Say: Do you need socks? Or: Is there anything you need, Ray?","En inglés, media es la prensa. Di: Is there anything you need, Ray?"]})]},
  {id:"end",nt:"It was nice talking to you = me gustó platicar con usted. Same time tomorrow? = ¿mañana a la misma hora?",
   npc:["(He laughs until he coughs.) That's enough for a week! ...Socks. If you have socks one day. And bring the other half of that doughnut for the Colonel.","(Se ríe hasta toser.) ¡Con eso tengo para una semana! ...Calcetines. Si un día tiene calcetines. Y traiga la otra mitad de la dona para el Coronel."],opts:[
   O("Socks and a doughnut. Same time tomorrow, Ray?","Calcetines y una dona. ¿Mañana a la misma hora, Ray?","ok",{out:"good",re:["I'll check my calendar. (He looks at the pigeons.) ...I'm free.","Déjeme ver mi agenda. (Mira a las palomas.) ...Estoy libre."]}),
   O("It was nice talking to you, Ray. Really.","Me gustó mucho hablar con usted, Ray. De verdad.","ok",{out:"good",re:["You too. You read well. Come back for chapter two.","Igualmente. Usted lee bien. Vuelva por el capítulo dos."]}),
   O("Okay. Bye.","Bueno. Adiós.","ok",{out:"fair",re:["Goodbye. Thank you for the coffee. (Ten steps later, you turn around.) “Goodbye, RAY!” (He lifts his cup.)","Adiós. Gracias por el café. (A los diez pasos, volteas.) “¡Adiós, RAY!” (Levanta su vaso.)"]})]}]}}},

/* 7 ---------- crossing the children ---------- */
{id:"m_cross",lv:2,who:["henry"],cast:["henry"],help:1,title:["Look both ways","Mira a los dos lados"],
 sum:["Henry's back hurts today, so you hold the stop sign. Twenty children, one cat and one very fast car.","A Henry le duele la espalda, así que hoy tú llevas la señal de alto. Veinte niños, un gato y un carro muy rápido."],idioms:["blinkeye","holdhorses"],
 keys:[["Stop! Wait here.","¡Alto! Esperen aquí."],["Look both ways.","Miren a los dos lados."],["You can cross now.","Ya pueden cruzar."],["Hold hands, please.","Tómense de la mano, por favor."],["Don't run.","No corran."],["Watch out!","¡Cuidado!"]],
 make(c){return{task:["It's 7:50. School starts at 8:00. Henry gives you an orange vest and a big stop sign. Twenty children are looking at you.","Son las 7:50. La escuela empieza a las 8:00. Henry te da un chaleco naranja y una señal de alto. Veinte niños te miran."],turns:[
  {easy:[["My back hurts today. Can you do my job for ten minutes?","Hoy me duele la espalda. ¿Puede hacer mi trabajo diez minutos?"],["My back quit this morning. Can you cover for me?","Mi espalda renunció hoy. ¿Me cubre?"]],ask:["vest","Orange clothes so that drivers see you.","Vest = chaleco."],
   nt:"Crossing guard = la persona que ayuda a cruzar a los niños. En EE. UU., los carros DEBEN parar cuando levanta la señal.",
   npc:["Good morning. My back retired today, before me. Could you be the crossing guard for ten minutes?","Buenos días. Hoy se jubiló mi espalda, antes que yo. ¿Podría hacer de guardia escolar diez minutos?"],opts:[
   O("Of course, Henry! What do I have to do?","¡Claro, Henry! ¿Qué tengo que hacer?","ok",{go:"rule"}),
   O("Me? With real children?","¿Yo? ¿Con niños de verdad?","ok",{go:"rule"})]},
  {id:"rule",easy:[["Stand in the middle. Lift the sign. Then the children cross.","Póngase en medio. Levante la señal. Luego cruzan los niños."],["Sign up, cars stop, kids go.","Señal arriba, carros parados, niños cruzan."]],ask:["sign","A thing with words or pictures that gives information.","Sign = señal, letrero."],
   nt:"Orden: 1) mirar, 2) entrar con la señal en alto, 3) esperar a que paren TODOS, 4) que crucen.",
   npc:["Four steps. Look both ways. Walk to the middle. Lift the sign. And wait until ALL the cars stop. What's first?","Cuatro pasos. Mirar a los dos lados. Caminar al medio. Levantar la señal. Y esperar a que paren TODOS los carros. ¿Qué va primero?"],opts:[
   O("Look both ways!","¡Mirar a los dos lados!","ok",{go:"kids"}),
   O("First look, then walk, then lift, then wait.","Primero mirar, luego caminar, levantar y esperar.","ok",{go:"kids"}),
   O("Close my eyes and pray.","Cerrar los ojos y rezar.","bad",{fb:["That's step zero! Say: Look both ways!","¡Ese es el paso cero! Di: Look both ways!"]})]},
  {id:"kids",easy:[["The children want to run! Tell them to wait!","¡Los niños quieren correr! ¡Dígales que esperen!"],["Hold your horses, kids!","¡Quietos, niños!"]],ask:["hold your horses","Wait! Be patient!","Hold your horses! = ¡paciencia!, ¡espérense!"],
   nt:"Hold your horses! = ¡espérense! (literal: aguanten sus caballos). Con niños, órdenes cortas: Stop. Wait. Look.",
   npc:["Here they come! (Twenty children at full speed.) HOLD YOUR HORSES! ...Your turn. They don't listen to my back.","¡Ahí vienen! (Veinte niños a toda velocidad.) ¡QUIETOS ESOS CABALLOS! ...Le toca. A mi espalda no le hacen caso."],opts:[
   O("Stop! Everybody, wait here, please!","¡Alto! ¡Todos, esperen aquí, por favor!","ok",{go:"horse"}),
   O("Hold your horses! Nobody crosses yet!","¡Quietos esos caballos! ¡Todavía no cruza nadie!","ok",{go:"horse"})]},
  {id:"horse",nt:"Pet the horse = acariciar al caballo. (Un niño levanta la mano. Tiene seis años y una duda muy seria.)",
   npc:["(A small boy lifts his hand.) He's asking you something. “Where are the horses?”","(Un niño chiquito levanta la mano.) Le pregunta algo: “¿Y dónde están los caballos?”"],opts:[
   O("They're in the word! It means “wait.”","¡Están en la frase! Quiere decir “esperen”.","ok",{go:"cross"}),
   O("They're at school already. Let's go and see!","Ya están en la escuela. ¡Vamos a verlos!","ok",{go:"cross"})]},
  {id:"cross",easy:[["Look. The cars stopped. What do you tell the children?","Mire. Los carros pararon. ¿Qué les dice a los niños?"],["All clear! Send 'em!","¡Despejado! ¡Que pasen!"]],ask:["cross","Go from one side of the street to the other.","Cross = cruzar."],
   nt:"Hold hands = tomarse de la mano. Go ahead = adelante. Don't + verbo = no + orden: Don't run.",
   npc:["(You're in the middle. The sign is up. Three cars stop.) Beautiful! Now tell the children.","(Estás en medio. La señal en alto. Paran tres carros.) ¡Hermoso! Ahora dígales a los niños."],opts:[
   O("You can cross now! Hold hands, and don't run!","¡Ya pueden cruzar! ¡De la mano y sin correr!","ok",{go:"car"}),
   O("Go ahead! Walk, please!","¡Adelante! ¡Caminando, por favor!","ok",{go:"car"}),
   O("No run! Give the hands!","¡No correr! ¡Den las manos!","bad",{fb:["Say: Don't run! And: Hold hands!","Se dice: Don't run! Y: Hold hands!"]})]},
  {id:"car",easy:[["A car! It is going very fast! Shout!","¡Un carro! ¡Viene muy rápido! ¡Grite!"],["CAR! WATCH OUT!","¡CARRO! ¡CUIDADO!"]],ask:["watch out","Watch out! = Danger!","Watch out! = ¡cuidado!"],
   nt:"Watch out! / Look out! = ¡cuidado! Look at = mirar. In the blink of an eye = en un abrir y cerrar de ojos.",
   npc:["(A red car. The driver is looking at his phone. One little girl is still in the street, looking at a cat.) THE CAR!","(Un carro rojo. El chofer mira su teléfono. Queda una niña en la calle, mirando un gato.) ¡EL CARRO!"],opts:[
   O("WATCH OUT! STOP!","¡CUIDADO! ¡ALTO!","ok",{go:"phew"}),
   O("STOP! STOP! (You hit your sign on the ground.)","¡ALTO! ¡ALTO! (Golpeas el suelo con la señal.)","ok",{go:"phew"})]},
  {id:"phew",nt:"Phew! = ¡uf! Text = mandar mensajes. En muchos estados, usar el teléfono al manejar en una zona escolar tiene multa más alta.",
   npc:["(The car stops one meter from you. Silence. The girl is safe, with the cat.) In the blink of an eye. That's all it takes. ...He's opening the window. Tell him something. Nicely.","(El carro para a un metro de ti. Silencio. La niña está a salvo, con el gato.) En un abrir y cerrar de ojos. Con eso basta. ...Está bajando la ventana. Dígale algo. Con educación."],opts:[
   O("Sir, there are children here. Please put the phone away.","Señor, aquí hay niños. Por favor, guarde el teléfono.","ok",{go:"end"}),
   O("It was one second, sir. Look at her. One second.","Fue un segundo, señor. Mírela. Un segundo.","ok",{go:"end"}),
   O("Are you blind, you idiot?!","¡¿Está ciego, idiota?!","rude",{go:"end"})]},
  {id:"end",nt:"(El conductor llora. Apaga el teléfono y lo mete en la guantera.) Proud = orgulloso. Every child = todos los niños.",
   npc:["Thirty years, and every child went home. EVERY one. Today, too. (He gives you his whistle.) Can you come tomorrow?","Treinta años, y todos los niños volvieron a casa. TODOS. Hoy también. (Te da su silbato.) ¿Puede venir mañana?"],opts:[
   O("I'll be here at seven thirty. My legs are shaking, but I'll be here.","Aquí estaré a las siete y media. Me tiemblan las piernas, pero aquí estaré.","ok",{out:"good",re:["Mine shook for the first ten years. That's how you know that you care.","A mí me temblaron los primeros diez años. Así se sabe que a uno le importa."]}),
   O("Yes. And your back is going to see a doctor.","Sí. Y su espalda va a ir al doctor.","ok",{out:"good",re:["You sound like Mildred! ...Fine. Both of you win.","¡Suena igual que Mildred! ...Está bien. Ganaron los dos: usted y ella."]}),
   O("I think I need to sit down.","Creo que necesito sentarme.","ok",{out:"fair",re:["(The small boy brings you a paper. It's a drawing: you, a stop sign, and eleven horses.)","(El niño chiquito te trae un papel. Es un dibujo: tú, una señal de alto y once caballos.)"]})]}]}}},

/* 8 ---------- parking ---------- */
{id:"m_park",lv:2,who:["christina"],cast:["christina","ahmed"],help:1,title:["Can I park here?","¿Me puedo estacionar aquí?"],
 sum:["Four signs on the same pole, and they all say something different. Read them, pay the meter, and talk to the officer.","Cuatro letreros en el mismo poste y todos dicen cosas distintas. Léelos, paga el parquímetro y habla con la oficial."],idioms:["paynose","catchbreak"],
 keys:[["Can I park here?","¿Me puedo estacionar aquí?"],["How long can I stay?","¿Cuánto tiempo puedo quedarme?"],["The meter is broken.","El parquímetro está descompuesto."],["What does this sign mean?","¿Qué significa este letrero?"],["I'll move it right now.","Lo muevo ahora mismo."],["Could you give me a warning?","¿Me puede dar solo un aviso?"]],
 make(c){return{task:["It's Tuesday, 3:50. The pole says: “2-HOUR PARKING 8–4”, “NO PARKING 4–6”, “PERMIT ONLY AT NIGHT”, “NO PARKING TUESDAY (STREET CLEANING) 6–8 AM”. You need twenty minutes.","Es martes, 3:50. El poste dice: “2 HORAS, DE 8 A 4”, “PROHIBIDO DE 4 A 6”, “DE NOCHE, SOLO CON PERMISO”, “MARTES PROHIBIDO (LIMPIEZA) DE 6 A 8 AM”. Necesitas veinte minutos."],turns:[
  {by:"ahmed",easy:[["Do not park there! It is dangerous for your money!","¡No se estacione ahí! ¡Es un peligro para su dinero!"],["Not there! You'll pay through the nose!","¡Ahí no! ¡Le va a costar un ojo de la cara!"]],ask:["pay through the nose","Pay much too much money.","Pay through the nose = pagar carísimo."],
   nt:"Pay through the nose = pagar carísimo (literal: pagar por la nariz). Parking = estacionamiento; to park = estacionarse.",
   npc:["(Ahmed, from his taxi.) My friend! Read the pole first! I parked there once, and I paid through the nose!","(Ahmed, desde su taxi.) ¡Oiga! ¡Primero lea el poste! ¡Una vez me estacioné ahí y me salió carísimo!"],opts:[
   O("There are four signs! Can I park here or not?","¡Hay cuatro letreros! ¿Me puedo estacionar o no?","ok",{go:"read"}),
   O("Thank you, Ahmed! How much was the ticket?","¡Gracias, Ahmed! ¿De cuánto fue la multa?","ok",{go:"how"}),
   O("You paid with your nose?","¿Pagó con la nariz?","bad",{fb:["Ha! It means “pay too much.” Ask: Can I park here or not?","¡Ja! Quiere decir “pagar carísimo”. Pregunta: Can I park here or not?"]})]},
  {id:"how",by:"ahmed",nt:"Tow = llevarse con grúa. Tow truck = grúa. Rescatar el carro cuesta más que la multa.",
   npc:["The ticket: sixty dollars. The tow truck: two hundred and ten. My wife's face: no price.","La multa: sesenta dólares. La grúa: doscientos diez. La cara de mi esposa: no tiene precio."],go:"read",opts:[O("Ouch! Help me read these signs, please!","¡Ay! ¡Ayúdeme a leer estos letreros, por favor!")]},
  {id:"read",by:"ahmed",easy:[["It is Tuesday, ten minutes to four. How long can you stay?","Es martes, diez para las cuatro. ¿Cuánto puede quedarse?"],["Ten to four, Tuesday. Do the math!","Diez para las cuatro, martes. ¡Saque cuentas!"]],ask:["pole","A tall thin piece of metal in the street.","Pole = poste."],
   nt:"Se leen de arriba abajo, y manda el MÁS estricto. Son las 3:50 y a las 4:00 ya es prohibido: tienes diez minutos.",
   npc:["Read like an engineer: one by one. It's Tuesday, ten to four. How long can you stay?","Lea como ingeniero: uno por uno. Es martes, diez para las cuatro. ¿Cuánto se puede quedar?"],opts:[
   O("Only ten minutes. After four, it's not allowed.","Solo diez minutos. Después de las cuatro no se puede.","ok",{go:"meter"}),
   O("Until four o'clock. And I need twenty minutes!","Hasta las cuatro. ¡Y necesito veinte minutos!","ok",{go:"meter"}),
   O("Two hours, of course.","Dos horas, claro.","bad",{fb:["At four o'clock, the tow truck comes! Say: Only ten minutes. After four, it's not allowed.","¡A las cuatro llega la grúa! Di: Only ten minutes. After four, it's not allowed."]})]},
  {id:"meter",by:"ahmed",nt:"Quarter = moneda de 25 centavos. Out of order = fuera de servicio. Si está roto, tómale una foto: es tu prueba.",
   npc:["Exactly! Run! ...Oh. The meter ate your quarter, and it says “ERROR.”","¡Exacto! ¡Corra! ...Uy. El parquímetro se comió su moneda y dice “ERROR”."],opts:[
   O("I'll take a picture of it, just in case.","Le tomo una foto, por si acaso.","ok",{go:"cop"}),
   O("Oh no. Here comes a police officer!","Ay, no. ¡Ahí viene una oficial!","ok",{go:"cop"})]},
  {id:"cop",by:"christina",easy:[["Hello. Is this your car? It is one minute to four.","Hola. ¿Es su carro? Falta un minuto para las cuatro."],["This one yours? You've got sixty seconds.","¿Es el suyo? Le quedan sesenta segundos."]],ask:["yours","Your thing: Is this yours?","Yours = suyo."],
   nt:"Con la policía de tránsito: tranquilidad, “officer”, y los hechos. Christina vive en tu calle, pero está trabajando.",
   npc:["Hey, neighbor. Is this your car? It's 3:59, and at four I'm writing tickets.","¡Hola! Usted vive en mi calle, ¿no? ¿Es su carro? Son las 3:59 y a las cuatro empiezo a poner multas."],opts:[
   O("Yes, officer. The meter is broken. I'll move the car right now!","Sí, oficial. El parquímetro está roto. ¡Muevo el carro ahora mismo!","ok",{go:"photo"}),
   O("Hi, Christina! Could you give me just a warning?","¡Hola, Christina! ¿Me puede dar solo un aviso?","ok",{go:"photo"}),
   O("You know me! I can park where I want!","¡Usted me conoce! ¡Me estaciono donde quiera!","rude",{go:"photo"})]},
  {id:"photo",by:"christina",easy:[["Show me the photo. You are right. This time I do not give you a ticket.","Muéstreme la foto. Tiene razón. Esta vez no le pongo multa."],["Okay, okay. You caught a break today.","Bueno, bueno. Hoy tuvo suerte."]],ask:["catch a break","Have some good luck, finally.","Catch a break = tener un golpe de suerte."],
   nt:"Warning = advertencia, sin pago. Catch a break = tener por fin un golpe de suerte. Expire = vencer.",
   npc:["Broken since Monday. I know, everybody sends me that picture. Okay, you caught a break: no ticket. But it's four o'clock now.","Roto desde el lunes. Ya sé, todos me mandan esa foto. Bueno, hoy tuvo suerte: sin multa. Pero ya son las cuatro."],opts:[
   O("Thank you! Where can I park for twenty minutes?","¡Gracias! ¿Dónde me puedo estacionar veinte minutos?","ok",{go:"end"}),
   O("I'm going, I'm going! Is there a parking lot near here?","¡Ya voy, ya voy! ¿Hay un estacionamiento cerca?","ok",{go:"end"}),
   O("Is there a parking near?","¿Hay un parking cerca?","bad",{fb:["In English, the place is a parking LOT: Is there a parking lot near here?","En inglés, el lugar es a parking LOT: Is there a parking lot near here?"]})]},
  {id:"end",by:"christina",nt:"Parking lot = estacionamiento al aire libre; garage = edificio. Behind = detrás de. First hour free = primera hora gratis.",
   npc:["Behind the library. The first hour is free. Nobody knows, because the sign is behind a tree.","Detrás de la biblioteca. La primera hora es gratis. Nadie lo sabe, porque el letrero está detrás de un árbol."],opts:[
   O("Behind a tree! Thank you, Officer Brooks!","¡Detrás de un árbol! ¡Gracias, oficial Brooks!","ok",{out:"good",re:["You're welcome! And say hi to the tree for me. (A gray car parks in your place. Her pen makes a little “click.”)","¡De nada! Y salúdeme al árbol. (Un carro gris se estaciona en tu lugar. Su lapicero hace “clic”.)"]}),
   O("Ahmed! Race you to the library!","¡Ahmed! ¡A ver quién llega primero a la biblioteca!","ok",{out:"good",re:["(Christina puts her glasses on.) I heard that. BOTH of you: twenty-five miles an hour.","(Christina se pone los lentes.) Eso lo oí. LOS DOS: a veinticinco millas por hora."]}),
   O("Next time I'll take Gladys's bus.","La próxima tomo el autobús de Gladys.","ok",{out:"fair",re:["Smart. She parks wherever she wants. And I'm not going to tell her anything.","Buena idea. Ella se para donde quiere. Y yo no le voy a decir nada."]})]}]}}},

/* 9 ---------- a room for Ray ---------- */
{id:"m_form",lv:2,who:["ray"],cast:["ray","lupe"],help:1,title:["A room for Ray","Un cuarto para Ray"],
 sum:["There's a program that gives homes to veterans, but the form is nine pages long. Fill it out with Ray, line by line.","Hay un programa que da vivienda a veteranos, pero el formulario tiene nueve páginas. Llénalo con Ray, línea por línea."],idioms:["gobat","lighttunnel"],
 keys:[["Let me help you with that.","Déjeme ayudarle con eso."],["What's your date of birth?","¿Cuál es su fecha de nacimiento?"],["Leave it blank.","Déjelo en blanco."],["Sign here, please.","Firme aquí, por favor."],["I'm calling about a housing program.","Llamo por un programa de vivienda."],["When will we hear from you?","¿Cuándo nos avisan?"]],
 make(c){return{task:["Ray has a paper in his coat. It has been there for four months. Today he shows it to you.","Ray tiene un papel en el abrigo. Lleva ahí cuatro meses. Hoy te lo enseña."],turns:[
  {easy:[["I have this paper. It is for a house. But it is very long.","Tengo este papel. Es para una vivienda. Pero es muy largo."],["Got this paper. Nine pages. I froze.","Tengo este papel. Nueve páginas. Me congelé."]],ask:["housing","A place to live; homes for people.","Housing = vivienda."],
   nt:"VA = Veterans Affairs (Asuntos de Veteranos). Los veteranos sin hogar tienen programas y una línea gratis: 877-424-3838.",
   npc:["(He takes out an old paper, folded in four.) Homes for veterans. A nurse gave it to me in the summer. Nine pages. I can fix a helicopter, but this...","(Saca un papel viejo, doblado en cuatro.) Viviendas para veteranos. Me lo dio una enfermera en el verano. Nueve páginas. Yo arreglo un helicóptero, pero esto..."],opts:[
   O("Let me lend you a hand. We'll do it page by page.","Déjeme echarle una mano. Lo hacemos página por página.","ok",{go:"one"}),
   O("Nine pages, two people. That's four and a half each!","Nueve páginas, dos personas. ¡Son cuatro y media por cabeza!","ok",{go:"one"}),
   O("I'll put you a hand.","Le pongo una mano.","bad",{fb:["The verb is lend (prestar): Let me lend you a hand.","El verbo es lend (prestar): Let me lend you a hand."]})]},
  {id:"one",easy:[["Page one. They want my name and the date when I was born.","Página uno. Piden mi nombre y la fecha en que nací."],["Page one. Name, D-O-B...","Página uno. Nombre, D.O.B..."]],ask:["date of birth","The day, month and year when you were born.","Date of birth (D.O.B.) = fecha de nacimiento."],
   nt:"OJO: en EE. UU. la fecha va MES/día/año. 03/11 es 11 de marzo, no 3 de noviembre. Last name = apellido.",
   npc:["Page one: name... Raymond Collins. D-O-B. What's D-O-B? In the army, it was something different.","Página uno: nombre... Raymond Collins. D.O.B. ¿Qué es D.O.B.? En el ejército era otra cosa."],opts:[
   O("Date of birth. When were you born?","Fecha de nacimiento. ¿Cuándo nació?","ok",{go:"date"}),
   O("Date of birth: month, day, year.","Fecha de nacimiento: mes, día, año.","ok",{go:"date"})]},
  {id:"date",easy:[["March 11. Oh. They ask my address. I do not have an address.","Once de marzo. Ay. Piden mi dirección. No tengo dirección."],["March eleventh. And... “address.” Well.","Once de marzo. Y... “dirección”. Bueno."]],ask:["address","The street and number where you live.","Address = dirección."],
   nt:"Sin domicilio se puede poner: el de un albergue, una iglesia, un amigo o “General Delivery” del correo. No lo dejes en blanco.",
   npc:["March eleventh. Now... “Address.” (He puts the pen down.) See? This is where I always stop.","Once de marzo. Y ahora... “Dirección”. (Baja el lapicero.) ¿Ve? Aquí me quedo siempre."],opts:[
   O("You can use my address, Ray.","Puede usar mi dirección, Ray.","ok",{go:"lupe"}),
   O("Let's ask Lupe. She gets mail here every day.","Preguntémosle a Lupe. Ella recibe correo aquí a diario.","ok",{go:"lupe"}),
   O("Write “the bench.”","Ponga “la banca”.","bad",{fb:["The mail carrier would find him, but the office wouldn't! Say: You can use my address, Ray.","La cartera lo encontraría, ¡pero la oficina no! Di: You can use my address, Ray."]})]},
  {id:"lupe",by:"lupe",easy:[["Use the address of my truck! You work here!","¡Usa la dirección de mi camión! ¡Tú trabajas aquí!"],["Put MY address! You work here, no?","¡Pon MI dirección! ¿No trabajas aquí?"]],ask:["work","What you do for money or for food.","Work = trabajo, trabajar."],
   nt:"Reference = referencia: alguien que responde por ti. (Lupe estaba oyendo todo. Lupe SIEMPRE oye todo.)",
   npc:["(From the truck.) Lupe's Tacos, corner of Main and Third! And for “employer,” put me, too! He sweeps, he fixes my stove, he guards my truck. That's a JOB!","(Desde el camión.) ¡Tacos Lupe, esquina de Main y Tercera! ¡Y en “empleador” ponme a mí también! Barre, me arregla la estufa, me cuida el camión. ¡Eso es un TRABAJO!"],opts:[
   O("Employer: Lupe Martínez. Job: everything!","Empleadora: Lupe Martínez. Puesto: ¡todo!","ok",{go:"call"}),
   O("Did you hear that, Ray? You have an address AND a job.","¿Oyó, Ray? Tiene dirección Y trabajo.","ok",{go:"call"})]},
  {id:"call",by:"ray",easy:[["Finished! Now we must call the office. My voice shakes. Can you speak?","¡Listo! Ahora hay que llamar a la oficina. Me tiembla la voz. ¿Puede hablar usted?"],["Done! Now the call... You talk, okay?","¡Listo! Y ahora la llamada... Hable usted, ¿sí?"]],ask:["office","A place where people work with papers and phones.","Office = oficina."],
   nt:"Go to bat for = dar la cara por alguien (del béisbol). Para llamar por alguien: “I'm calling for...” / “He's here with me”. Van a querer oír su permiso: “Yes, I'm Ray, it's okay.”",
   npc:["(Two hours, one lunch and nine pages later.) Nobody has gone to bat for me in years. Now the phone. It's ringing. ...You start. Please.","(Dos horas, un almuerzo y nueve páginas después.) Hacía años que nadie daba la cara por mí. Ahora el teléfono. Está sonando. ...Empiece usted. Por favor."],opts:[
   O("Hello. I'm calling about the housing program for veterans.","Hola. Llamo por el programa de vivienda para veteranos.","ok",{go:"wait"}),
   O("Good afternoon. I'm calling for Raymond Collins. He's here with me.","Buenas tardes. Llamo de parte de Raymond Collins. Está aquí conmigo.","ok",{go:"wait"}),
   O("Hello. I want a house for free.","Hola. Quiero una casa gratis.","bad",{fb:["Say who and why: I'm calling about the housing program for veterans.","Di por qué llamas: I'm calling about the housing program for veterans."]})]},
  {id:"wait",nt:"On hold = en espera. Available = disponible. Waiting list = lista de espera. When will we hear from you? = ¿cuándo nos avisan?",
   npc:["(The lady on the phone: “I have his file. There's a list, but he's a veteran, he's over sixty, and he has a job. There's a room on Oak Street in three weeks.”) ...What did she say? A room? With a door?","(La señora del teléfono: “Tengo su expediente. Hay lista, pero es veterano, tiene más de sesenta y trabaja. Hay un cuarto en la calle Oak en tres semanas”.) ...¿Qué dijo? ¿Un cuarto? ¿Con puerta?"],opts:[
   O("With a door, Ray! And a key!","¡Con puerta, Ray! ¡Y con llave!","ok",{go:"end"}),
   O("Three weeks! There's light at the end of the tunnel!","¡Tres semanas! ¡Hay luz al final del túnel!","ok",{go:"end"})]},
  {id:"end",nt:"(Ray dobla el papel. Se quita el gorro.) Pets allowed = se permiten mascotas. ¡El Coronel también se muda!",
   npc:["So many years without a key. (He looks at the pigeons.) ...Ask her one more thing. Do they allow pets?","Tantos años sin tener una llave. (Mira a las palomas.) ...Pregúntele una cosa más. ¿Permiten mascotas?"],opts:[
   O("Ma'am, does the room have a window for a pigeon?","Señora, ¿el cuarto tiene ventana para una paloma?","ok",{out:"good",re:["(The lady laughs: “Two windows, sir.”) Two! The Colonel can choose. (He's laughing, and his beard is wet.)","(La señora se ríe: “Dos ventanas, señor”.) ¡Dos! El Coronel puede escoger. (Se ríe, con la barba mojada.)"]}),
   O("Thank you, ma'am. We'll be there. ...Lupe! TACOS!","Gracias, señora. Ahí estaremos. ...¡Lupe! ¡TACOS!","ok",{out:"good",re:["(Lupe, crying on the onions.) The whole enchilada, for everybody! It's the onions! It's the ONIONS!","(Lupe, llorando sobre la cebolla.) ¡Con todo y para todos! ¡Es la cebolla! ¡Es la CEBOLLA!"]}),
   O("One thing at a time, Ray.","Una cosa a la vez, Ray.","ok",{out:"fair",re:["You're right. First the door. Then the Colonel. ...Thank you for sitting on this side of the bench.","Tiene razón. Primero la puerta. Luego el Coronel. ...Gracias por sentarse de este lado de la banca."]})]}]}}},

/* 10 ---------- the block party ---------- */
{id:"m_fest",lv:2,who:["mia"],cast:["mia","lupe","ahmed","gladys"],help:1,title:["The block party","La fiesta de la cuadra"],
 sum:["Main Street closes for one night: tacos, music and neighbors. Then the sky turns black. Think fast!","Main Street se cierra una noche: tacos, música y vecinos. Y entonces el cielo se pone negro. ¡Piensa rápido!"],idioms:["rainparade","stealshow"],
 keys:[["Where should I put the chairs?","¿Dónde pongo las sillas?"],["It's going to rain.","Va a llover."],["What are we going to do?","¿Qué vamos a hacer?"],["Let's move everything under the awning.","Pasemos todo debajo del toldo."],["Would you like to dance?","¿Quiere bailar?"],["What a party!","¡Qué fiesta!"]],
 make(c){return{task:["You're helping to organize the block party. It's 6:30. The party starts at 7:00. Mia is looking at the sky.","Ayudas a organizar la fiesta de la cuadra. Son las 6:30. Empieza a las 7:00. Mia mira al cielo."],turns:[
  {easy:[["You are here! There is a lot of work. Can you help me with the chairs?","¡Llegaste! Hay mucho trabajo. ¿Me ayudas con las sillas?"],["You're here! Grab a chair! Or forty!","¡Llegaste! ¡Agarra una silla! ¡O cuarenta!"]],ask:["block party","A party in the street for all the neighbors.","Block party = fiesta de la cuadra."],
   nt:"Block party: los vecinos piden permiso a la ciudad, cierran la calle y cada quien lleva comida (potluck).",
   npc:["You're here! Forty chairs, one stage, thirty minutes. Henry is counting the forks. Twice.","¡Llegaste! Cuarenta sillas, un escenario, treinta minutos. Henry está contando los tenedores. Dos veces."],opts:[
   O("Where should I put the chairs?","¿Dónde pongo las sillas?","ok",{go:"where"}),
   O("I'm ready! What do you need first?","¡Manos a la obra! ¿Qué necesitas primero?","ok",{go:"where"}),
   O("Where I put the chairs?","¿Dónde pongo las sillas?","bad",{fb:["Add “should”: Where should I put the chairs?","Falta “should”: Where should I put the chairs?"]})]},
  {id:"where",easy:[["In front of the stage, in five lines. Leave space to dance.","Frente al escenario, en cinco filas. Deja espacio para bailar."],["Five rows of eight, facing the stage.","Cinco filas de ocho, mirando al escenario."]],ask:["stage","The high place where musicians play.","Stage = escenario."],
   nt:"Row = fila; in front of = delante de; behind = detrás de; between = entre; next to = junto a.",
   npc:["Five rows, in front of the stage. And leave a space between the chairs and the tacos. That's the dance floor!","Cinco filas, delante del escenario. Y deja un espacio entre las sillas y los tacos. ¡Esa es la pista de baile!"],opts:[
   O("Five rows of eight. Done! ...Mia, is that a cloud?","Cinco filas de ocho. ¡Listo! ...Mia, ¿eso es una nube?","ok",{go:"cloud"}),
   O("Done! Why are you looking at the sky?","¡Listo! ¿Por qué miras al cielo?","ok",{go:"cloud"})]},
  {id:"cloud",by:"gladys",easy:[["I do not want to be negative, but it is going to rain a lot.","No quiero ser negativa, pero va a llover mucho."],["Hate to rain on your parade, but... it's gonna rain on your parade.","No quiero aguarles la fiesta, pero... se va a aguar la fiesta."]],ask:["rain on your parade","Spoil your happy plans.","Rain on your parade = aguarte la fiesta."],
   nt:"Rain on someone's parade = aguarle la fiesta. ¡Y hoy es literal! My knee says = mi rodilla dice: el mejor pronóstico.",
   npc:["Babies, I don't want to rain on your parade. But my knee says rain in ten minutes, and my knee is never late.","Mis cielos, no quiero aguarles la fiesta. Pero mi rodilla dice que llueve en diez minutos, y mi rodilla nunca llega tarde."],opts:[
   O("Oh no! What are we going to do?","¡Ay, no! ¿Qué vamos a hacer?","ok",{go:"plan"}),
   O("How good is your knee? In percent?","¿Qué tan buena es su rodilla? ¿En porcentaje?","ok",{go:"knee"})]},
  {id:"knee",nt:"One hundred percent = cien por ciento. Weatherman = el del pronóstico del tiempo.",by:"gladys",
   npc:["One hundred percent, since 1998. The man on TV calls ME. (One drop falls on her nose.) ...See?","Cien por ciento, desde 1998. El del pronóstico me llama A MÍ. (Le cae una gota en la nariz.) ...¿Ve?"],go:"plan",opts:[O("Okay! Everybody! We need a plan!","¡Bueno! ¡Todos! ¡Necesitamos un plan!")]},
  {id:"plan",by:"ahmed",easy:[["We need a roof. What do we have? I have a rope. Lupe has a big cloth.","Necesitamos un techo. ¿Qué tenemos? Yo tengo una cuerda. Lupe tiene una lona."],["Okay. Tarp, rope, one engineer. Ideas?","Bien. Lona, cuerda y un ingeniero. ¿Ideas?"]],ask:["tarp","A big plastic cloth against the rain.","Tarp = lona."],
   nt:"Rope = cuerda; tarp = lona; awning = toldo; roof = techo. How about...? = ¿qué tal si...?",
   npc:["(Ahmed comes with a pencil behind his ear.) I passed my exam on Tuesday. I'm an engineer again! We have a rope, a tarp and a truck. Ideas?","(Llega Ahmed con un lápiz en la oreja.) Aprobé mi examen el martes. ¡Soy ingeniero otra vez! Tenemos una cuerda, una lona y un camión. ¿Ideas?"],opts:[
   O("How about a roof from the taco truck to the bus stop?","¿Qué tal un techo del camión de tacos a la parada?","ok",{go:"build"}),
   O("Let's move everything under the awning!","¡Pasemos todo debajo del toldo!","ok",{go:"build"}),
   O("Let's put the ropes on, it's cold.","Pongámonos la ropa, hace frío.","bad",{fb:["Rope = cuerda; clothes = ropa! Say: How about a roof from the truck to the bus stop?","¡Rope = cuerda; clothes = ropa! Di: How about a roof from the truck to the bus stop?"]})]},
  {id:"build",by:"lupe",nt:"Pull! = ¡jalen!; push! = ¡empujen! Hold on! = ¡aguanten!",
   npc:["Perfect! PULL! ...PUSH! No, Henry, PULL! (Five minutes later there's a roof. It's blue, and it's beautiful. BOOM! The rain.)","¡Perfecto! ¡JALEN! ...¡EMPUJEN! No, Henry, ¡JALE! (Cinco minutos después hay un techo. Es azul y es hermoso. ¡BUM! La lluvia.)"],opts:[
   O("It works! Nobody is wet!","¡Funciona! ¡Nadie se moja!","ok",{go:"dark"}),
   O("Ahmed, you built a bridge for tacos!","¡Ahmed, construyó un puente para tacos!","ok",{go:"dark"})]},
  {id:"dark",by:"mia",easy:[["The electricity stopped! There is no microphone. Nobody can hear me.","¡Se fue la luz! No hay micrófono. Nadie me va a oír."],["Power's out! No mic, no show!","¡Se fue la luz! ¡Sin micro no hay show!"]],ask:["microphone","The thing that makes your voice loud.","Microphone (mic, “máik”) = micrófono."],
   nt:"The power went out = se fue la luz. Turn on your headlights = encienda los faros.",
   npc:["(CLICK. All the lights go out.) No, no, no! No lights, no microphone! It's over.","(CLIC. Se apagan todas las luces.) ¡No, no, no! ¡Sin luz y sin micrófono! Se acabó."],opts:[
   O("Gladys! Can you turn on the lights of the bus?","¡Gladys! ¿Puede encender las luces del autobús?","ok",{go:"end"}),
   O("Sing without a microphone. We'll be quiet.","Canta sin micrófono. Nosotros guardamos silencio.","ok",{go:"end"}),
   O("The light went.","La luz se fue.","bad",{fb:["We say “the power went out.” But now, solve it: Gladys! Can you turn on the lights of the bus?","Se dice “the power went out”. Pero ahora, resuelve: Gladys! Can you turn on the lights of the bus?"]})]},
  {id:"end",by:"mia",nt:"(El autobús ilumina la calle. Mia canta. Y de la oscuridad sale Ray, con sus calcetines nuevos: baila como en 1985.) Steal the show = robarse el show.",
   npc:["(The bus lights the street like a theater. Mia sings. And then Ray walks to the middle... and he DANCES. The rain, the guitar, two hundred hands.) Look at him! He's stealing my show!","(El autobús ilumina la calle como un teatro. Mia canta. Entonces Ray camina al centro... y BAILA. La lluvia, la guitarra, doscientas manos.) ¡Míralo! ¡Me está robando el show!"],opts:[
   O("(You walk to Gladys.) Would you like to dance?","(Caminas hacia Gladys.) ¿Quiere bailar?","ok",{out:"good",re:["With this knee? ...Baby, the knee says YES. (Nobody goes home until midnight.)","¿Con esta rodilla? ...Mi cielo, la rodilla dice que SÍ. (Nadie se va a casa hasta la medianoche.)"]}),
   O("What a party! And we didn't need the microphone.","¡Qué fiesta! Y no hizo falta el micrófono.","ok",{out:"good",re:["We only needed the neighbors. ...Hey, that's a song! Give me a pencil!","Solo hacían falta los vecinos. ...¡Oye, eso es una canción! ¡Dame un lápiz!"]}),
   O("I'll count the forks with Henry.","Yo cuento los tenedores con Henry.","ok",{out:"fair",re:["(Henry, very serious.) There were eighty. Now there are seventy-nine. NOBODY LEAVES!","(Henry, muy serio.) Había ochenta. Ahora hay setenta y nueve. ¡QUE NADIE SE VAYA!"]})]}]}}}
];
SH_STORES.street={name:"Main Street",place:"Main Street",back:"placeMenu",cast:["henry","gladys","ahmed","lupe","mia","ray"],sit:SH_STREET,list:()=>SH_STREET,
 intro:["Welcome to Main Street! Ask the way, take the bus, eat tacos... and look both ways.","¡A la calle! Pregunta cómo llegar, toma el autobús, come tacos... y mira a los dos lados."]};
