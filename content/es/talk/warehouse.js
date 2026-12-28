/* English at Home · content (help language: Spanish) · Talk to the people · town · warehouse (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 frank:{name:"Frank Kowalski",short:"Frank",job:"Manager",rate:1.02,pitch:.75},
 nina:{name:"Nina Petrova",short:"Nina",job:"Safety",rate:.95,pitch:.95,f:1},
 rosa:{name:"Rosa Delgado",short:"Rosa",job:"Inventory",rate:1,pitch:1.05,f:1},
 darnell:{name:"Darnell Washington",short:"Darnell",job:"Forklift driver",rate:1.02,pitch:.85},
 brandon:{name:"Brandon Lee",short:"Brandon",job:"Helper",rate:1.08,pitch:1.05},
 walter:{name:"Walter Grimes",short:"Walter",job:"Truck driver",rate:.85,pitch:.75}});
Object.assign(SH_GREET,{
 frank:{happy:["Morning! Come in, come in!","¡Buenas! ¡Pase, pase!"],busy:["Yeah? Talk fast, I've got two trucks waiting!","¿Sí? ¡Hable rápido, tengo dos camiones esperando!"],tired:["Hey. What a day.","Hola. Qué día."]},
 nina:{happy:["Hello. I'm Nina. Welcome to the team.","Hola. Soy Nina. Qué bueno tenerle en el equipo."],busy:["Hello, I'm Nina. Put this helmet on first.","Hola, soy Nina. Primero póngase este casco."],tired:["Hello, I'm Nina. Six new workers this week!","Hola, soy Nina. ¡Seis personas nuevas esta semana!"]},
 rosa:{happy:["Hey! Good to see you!","¡Hola! ¡Qué gusto!"],busy:["Hey! Four hundred twelve, four hundred thirteen... one second!","¡Hola! Cuatrocientos doce, cuatrocientos trece... ¡un segundo!"],tired:["Hey. I studied until one in the morning.","Hola. Estudié hasta la una de la mañana."]},
 darnell:{happy:["Hey, hey! There you are!","¡Ey, ey! ¡Ahí está!"],busy:["Hey! Watch out, big box coming!","¡Ey! ¡Cuidado, viene una caja grande!"],tired:["Hey, friend. My forklift and I need a nap.","Ey. Mi montacargas y yo necesitamos una siesta."]},
 brandon:{happy:["Yo! What's up?","¡Ey! ¿Qué tal?"],busy:["Yo! I was totally working just now.","¡Ey! Yo estaba trabajando, en serio."],tired:["Yo... I slept three hours.","Ey... Dormí tres horas."]},
 walter:{happy:["Morning.","Buenas."],busy:["Hello. I leave in ten minutes.","Hola. Salgo en diez minutos."],tired:["Hello. Nine hundred miles since yesterday.","Hola. Novecientas millas desde ayer."]}});
Object.assign(SH_RUDE,{
 frank:["HEY! I'm the only one who shouts here!","¡EH! ¡Aquí solo grito yo!"],
 nina:["In my first job here, people spoke to me like that. I don't allow it now.","En mi primer trabajo aquí me hablaban así. Ahora no lo permito."],
 rosa:["Ouch. Try that again, with respect.","Ay. Otra vez, con respeto."],
 darnell:["Whoa, whoa. We're a family here.","Epa, epa. Aquí somos familia."],
 brandon:["Dude. Not cool.","Oye. Eso no."],
 walter:["Hmm. I've heard better words from a flat tire.","Mmm. He oído mejores palabras de una llanta ponchada."]});
Object.assign(SH_ID,{
 ounce:["An ounce of prevention is worth a pound of cure","It's easier to stop a problem before it starts.","Clean the filter every month. An ounce of prevention is worth a pound of cure.","Más vale prevenir que lamentar."],
 goodstart:["Get off to a good start","Begin well.","She made three friends on her first day. She got off to a good start!","Empezar con el pie derecho."],
 headsup:["Heads up!","Be careful! Something is coming. Also: an early warning.","Heads up! The boss is coming today.","¡Cuidado! También: un aviso con tiempo."],
 pullweight:["Pull your weight","Do your fair part of the work.","In this house, everybody pulls their weight.","Hacer la parte que le toca."],
 twotwo:["Put two and two together","Understand something from the facts you see.","I saw the cake and the balloons, and I put two and two together.","Atar cabos."],
 addup:["It doesn't add up","Something is strange or wrong in the story or the numbers.","He says he was home, but his car was gone. It doesn't add up.","No cuadra, algo no encaja."],
 onthedot:["On the dot","At exactly that time.","Dinner is at seven on the dot.","En punto."],
 noifs:["No ifs, ands, or buts","No excuses.","Bed at nine. No ifs, ands, or buts!","Sin peros."],
 callsick:["Call in sick","Phone your job to say you're sick and can't work.","He had a fever, so he called in sick.","Avisar que no va a trabajar por enfermedad."],
 callday:["Call it a day","Stop working for today.","It's nine o'clock. Let's call it a day.","Dar el día por terminado."],
 timemoney:["Time is money","Time is valuable. Don't waste it.","Let's take the highway. Time is money!","El tiempo es oro."],
 shortchange:["Shortchange someone","Give someone less money than is right.","The machine shortchanged me. It kept my quarter!","Dar de menos."],
 hitroad:["Hit the road","Leave, start a trip.","It's getting late. Let's hit the road.","Ponerse en camino."],
 longhaul:["In it for the long haul","Ready to stay until the end, even if it's hard.","I'm not quitting English. I'm in it for the long haul!","Comprometerse a largo plazo."],
 waterbridge:["Water under the bridge","An old problem that isn't important now.","We had a fight in 2010, but it's water under the bridge.","Agua pasada no mueve molino."],
 firststep:["Make the first move","Be the first person to act.","They both wanted to talk, but nobody made the first move.","Dar el primer paso."],
 extramile:["Go the extra mile","Do more than people expect.","She stayed late to help me. She always goes the extra mile.","Esforzarse más de lo que se pide."],
 ballcourt:["The ball is in your court","Now it's your turn to decide or act.","I made my offer. The ball is in your court.","La pelota está de su lado."],
 slowsteady:["Slow and steady wins the race","Work without hurry but without stopping, and you'll succeed.","Ten new words a day. Slow and steady wins the race!","Despacio se llega lejos."],
 secretsauce:["The secret sauce","The special thing that makes something great.","Her smile is the secret sauce of that store.","El ingrediente secreto, la clave del éxito."]});

const SH_WAREHOUSE=[
/* 1 ---------- first day: safety ---------- */
{id:"w_first",lv:2,who:["nina"],cast:["nina","darnell"],help:1,title:["First day at the warehouse","Primer día en el almacén"],
 sum:["Nina explains the safety rules: helmet, boots, vest, emergency exit. She knows what it's like to start without English.","Nina te explica las reglas de seguridad: casco, botas, chaleco, salida de emergencia. Ella sabe lo que es empezar sin inglés."],idioms:["ounce","goodstart"],
 keys:[["It's my first day.","Es mi primer día."],["Where's the emergency exit?","¿Dónde está la salida de emergencia?"],["steel-toe boots","botas con punta de acero"],["What does this sign mean?","¿Qué significa este letrero?"],["I didn't understand that part.","Esa parte no la entendí."],["Who do I tell?","¿A quién le aviso?"]],
 make(c){return{task:["You start work today at the warehouse. Before you touch one box, you must learn the safety rules with Nina.","Hoy empiezas a trabajar en el almacén. Antes de tocar una caja, tienes que aprender las reglas de seguridad con Nina."],turns:[
  {easy:[["Is today your first day of work here?","¿Hoy es su primer día de trabajo aquí?"],["First day, huh?","Primer día, ¿eh?"]],ask:["warehouse","A warehouse is a big building to keep boxes.","Warehouse = almacén, bodega."],
   nt:"Warehouse = almacén, bodega (¡no “casa de guerra”!). Shift = turno. My first day = mi primer día.",
   npc:[c.g[0]+" It's your first day, yes?",c.g[1]+" Es su primer día, ¿sí?"],opts:[
   O("Yes. I'm a little nervous, but I'm ready.","Sí. Tengo algo de nervios, pero vamos.","ok",{go:"nerv"}),
   O("Yes, and I want to get off to a good start.","Sí, y quiero empezar con el pie derecho.","ok",{go:"wear"}),
   O("Yes, I'm very exciting.","Sí, soy muy emocionante.","bad",{fb:["You feel excitED; the job is excitING. Say: I'm a little nervous, but I'm ready.","Tú estás excitED; el trabajo es excitING. Di: I'm a little nervous, but I'm ready."]})]},
  {id:"nerv",nt:"Without English = sin inglés. Nod = asentir. I nodded at everything = decía que sí a todo. ¡Peligroso!",
   npc:["Good. Nervous people are careful. When I came from Russia, I had no English. I said “yes” to everything. One day, I said “yes” to cleaning the roof. So, please, ask me questions!","Bien. La gente nerviosa tiene cuidado. Cuando llegué de Rusia no hablaba inglés. Decía “yes” a todo. Un día dije “yes” a limpiar el techo. ¡Así que pregúnteme!"],go:"wear",opts:[O("Ha! I promise. If I don't understand, I'll ask.","¡Ja! Lo prometo. Si no entiendo, pregunto.")]},
  {id:"wear",easy:[["You must always wear a helmet, a vest and strong boots.","Siempre tiene que usar casco, chaleco y botas fuertes."],["Hard hat, vest, boots. Every day.","Casco, chaleco, botas. Todos los días."]],ask:["vest","A vest is a jacket without arms. This one is bright orange.","Vest = chaleco."],
   nt:"Hard hat = casco. Safety vest = chaleco. Steel-toe boots = botas con punta de acero. Must = obligación fuerte.",
   npc:["Rule one: hard hat, orange vest, steel-toe boots. Always. Are your boots okay?","Regla uno: casco, chaleco anaranjado, botas con punta de acero. Siempre. ¿Sus botas sirven?"],opts:[
   O("Yes, they're steel-toe. Look! (Clonk.)","Sí, tienen punta de acero. ¡Mire! (Clonc.)","ok",{go:"sign"}),
   O("I only have these sneakers. Is that a problem?","Solo tengo estos tenis. ¿Es un problema?","ok",{go:"sneak"}),
   O("Yes, they're made of steal.","Sí, son de robar.","bad",{fb:["Steel = acero. Steal = robar. They sound the same! Say: Yes, they're steel-toe.","Steel = acero. Steal = robar. ¡Suenan igual! Escribe: Yes, they're steel-toe."]})]},
  {id:"sneak",nt:"Lend = prestar (yo te doy); borrow = pedir prestado (tú me das). En muchos trabajos la empresa ayuda a pagar las botas.",
   npc:["Yes. A box of forty pounds doesn't love your toes. I'll lend you a pair for today. What size?","Sí. Una caja de cuarenta libras no quiere a sus dedos. Hoy le presto un par. ¿Qué talla?"],go:"sign",opts:[O("Size nine, please. Thank you, Nina!","Talla nueve, por favor. ¡Gracias, Nina!")]},
  {id:"sign",easy:[["Look at this sign. Do you know what it means?","Mire este letrero. ¿Sabe qué significa?"],["What's this sign telling you?","¿Qué le dice este letrero?"]],ask:["blocked","Blocked = you can't pass.","Blocked = bloqueado."],
   nt:"Letreros: Keep clear = no bloquear. Watch your step = cuidado al caminar. Exit = salida (¡no “éxito”, que es success!).",
   npc:["Good. Now read this sign on the door: “EXIT. KEEP CLEAR.” What does it mean?","Bien. Ahora lea este letrero de la puerta: “EXIT. KEEP CLEAR”. ¿Qué significa?"],opts:[
   O("It's the way out, and I can't put boxes in front of it.","Es la salida y no puedo poner cajas enfrente.","ok",{go:"heads"}),
   O("I know “exit.” But what does “keep clear” mean?","Conozco “exit”. ¿Pero qué significa “keep clear”?","ok",{go:"clear"}),
   O("Success! We have to be very clear.","¡Éxito! Hay que ser muy claros.","bad",{fb:["Exit = salida. Success = éxito. Say: It's the way out, and I can't put boxes in front of it.","Exit = salida. Success = éxito. Di: It's the way out, and I can't put boxes in front of it."]})]},
  {id:"clear",nt:"Keep clear = mantener libre. Nina está contenta: ¡preguntaste!",
   npc:["You asked! Very good! It means: put nothing here. If there's a fire, everybody runs to this door.","¡Preguntó! ¡Muy bien! Quiere decir: no poner nada aquí. Si hay fuego, todos corren a esta puerta."],go:"heads",opts:[O("Nothing in front of the door. Got it.","Nada enfrente de la puerta. Entendido.")]},
  {id:"heads",by:"darnell",easy:[["Be careful! Please move! I'm coming with the machine.","¡Cuidado! ¡Muévase, por favor! Voy con la máquina."],["HEADS UP! Coming through!","¡CUIDADO! ¡Voy pasando!"]],ask:["forklift","A forklift is a small truck that lifts heavy boxes.","Forklift = montacargas."],
   nt:"Heads up! = ¡cuidado, viene algo! Quien maneja un montacargas no te ve: tú debes mirarlo a los ojos antes de cruzar.",
   npc:["(BEEP, BEEP!) HEADS UP! Forklift coming!","(¡BIP, BIP!) ¡CUIDADO! ¡Viene el montacargas!"],opts:[
   O("(You step back behind the yellow line.) Thank you!","(Das un paso atrás de la línea amarilla.) ¡Gracias!","ok",{go:"line"}),
   O("(You look up at the ceiling.) What's up there?","(Miras el techo.) ¿Qué hay arriba?","bad",{fb:["Heads up! doesn't mean “look up.” It means “be careful!” Step back behind the yellow line.","Heads up! no es “mire arriba”; es “¡cuidado!”. Da un paso atrás de la línea amarilla."]})]},
  {id:"line",by:"nina",easy:[["Walk only on this side of the yellow line. If somebody gets hurt, tell me immediately.","Camine solo de este lado de la línea amarilla. Si alguien se lastima, avíseme de inmediato."],["Stay behind the yellow line. Anybody gets hurt, you tell me right away.","Quédese detrás de la línea amarilla. Si alguien se lastima, me avisa ya."]],ask:["get hurt","Get hurt = have an accident with your body.","Get hurt = lastimarse."],
   nt:"Si te lastimas en el trabajo, avisa EL MISMO DÍA y pide que quede por escrito. Es tu derecho, tengas los papeles que tengas.",
   npc:["Perfect! People walk here, forklifts drive there. Last rule: if you get hurt, even a small cut, what do you do?","¡Perfecto! La gente camina aquí, los montacargas van allá. Última regla: si se lastima, aunque sea un cortecito, ¿qué hace?"],opts:[
   O("I tell you right away, and we write a report.","Le aviso de inmediato y escribimos un informe.","ok",{go:"end"}),
   O("I tell the manager, even if it's small.","Le aviso al encargado, aunque sea algo pequeño.","ok",{go:"end"}),
   O("Nothing. I don't want problems.","Nada. No quiero problemas.","bad",{fb:["No! You have the right to report it, and it protects you. Say: I tell you right away, and we write a report.","¡No! Tienes derecho a reportarlo, y eso te protege. Di: I tell you right away, and we write a report."]})]},
  {id:"end",nt:"An ounce of prevention is worth a pound of cure = más vale prevenir que lamentar. (Una libra son 16 onzas.)",
   npc:["Excellent. An ounce of prevention is worth a pound of cure. Here's your badge. You got off to a very good start.","Excelente. Más vale prevenir que lamentar. Aquí está su gafete. Empezó con el pie derecho."],opts:[
   O("Thank you, Nina. You're a great teacher.","Gracias, Nina. Enseña muy bien.","ok",{out:"good",re:["Somebody was patient with me once. Now it's my turn. Go! And no roofs!","Alguien tuvo paciencia conmigo una vez. Ahora me toca a mí. ¡Vaya! ¡Y nada de techos!"]}),
   O("With the right foot! In a steel-toe boot!","¡Con el pie derecho! ¡Y con punta de acero!","ok",{out:"good",re:["(She laughs. Everybody in the warehouse turns around. Nina never laughs.)","(Se ríe. Todo el almacén voltea. Nina nunca se ríe.)"]}),
   O("Okay. What time is lunch?","Bien. ¿A qué hora es el almuerzo?","ok",{out:"fair",re:["Twelve. And you wash your hands first. That's rule nine.","A las doce. Y antes se lava las manos. Es la regla nueve."]})]}]}}},

/* 2 ---------- a heavy box ---------- */
{id:"w_lift",lv:2,who:["darnell"],cast:["darnell","brandon"],help:1,title:["Lift with your legs","Levanta con las piernas"],
 sum:["There are sixty boxes to move before noon. Learn how to lift, ask for help... and wake up Brandon.","Hay sesenta cajas que mover antes de mediodía. Aprende a levantar, pide ayuda... y despierta a Brandon."],idioms:["headsup","pullweight"],
 keys:[["Can you give me a hand?","¿Me echa una mano?"],["This one's too heavy.","Esta pesa demasiado."],["On three!","¡A la de tres!"],["Where do you want it?","¿Dónde la pongo?"],["Bend your knees.","Doble las rodillas."],["Careful, it's fragile.","Cuidado, es frágil."]],
 make(c){return{task:["Move sixty boxes from the truck to the shelves. Darnell shows you how. Brandon is also on your team, in theory.","Lleva sesenta cajas del camión a los estantes. Darnell te enseña. Brandon también está en tu equipo, en teoría."],turns:[
  {easy:[["Are you ready to work? We have sixty boxes.","¿Empezamos? Tenemos sesenta cajas."],["Ready to sweat? Sixty boxes!","¿A sudar? ¡Sesenta cajas!"]],ask:["shelf","A shelf is a long flat place to put things. Plural: shelves.","Shelf = estante; plural: shelves."],
   nt:"Sixty (60) y sixteen (16): el acento cambia todo. SIXty / sixTEEN. Shelf, shelves = estante, estantes.",
   npc:[c.g[0]+" Ready? We've got sixty boxes, and they go on those shelves.",c.g[1]+" ¿Vamos? Hay sesenta cajas y van en esos estantes."],opts:[
   O("Ready! Where do we start?","¡Vamos! ¿Por dónde empezamos?","ok",{go:"box"}),
   O("Sixteen, or sixty?","¿Dieciséis o sesenta?","ok",{go:"six"}),
   O("I'm already.","Ya estoy.","bad",{fb:["Ready = listo. Already = ya. Say: Ready! Where do we start?","Ready = listo. Already = ya. Di: Ready! Where do we start?"]})]},
  {id:"six",nt:"SIX-ty = 60; six-TEEN = 16. Darnell ya cayó en esa trampa.",
   npc:["Ha! Good question! Six, zero. I made that mistake with pizzas once. Sixty pizzas, my friend.","¡Ja! ¡Buena pregunta! Seis, cero. Una vez cometí ese error con pizzas. Sesenta pizzas."],go:"box",opts:[O("That's a good mistake! Okay, let's start.","¡Qué lindo error! Bien, empecemos.")]},
  {id:"box",easy:[["Stop! Do not bend your back. Bend your knees.","¡Alto! No doble la espalda. Doble las rodillas."],["Whoa! Legs, not back!","¡Epa! ¡Piernas, no espalda!"]],ask:["bend","Bend = make a curve. Bend your knees.","Bend = doblar."],
   nt:"Lift with your legs, not your back = levanta con las piernas, no con la espalda. Knee: la k no suena, “ni”.",
   npc:["Whoa, whoa! Not like that! Your back is not a crane. Bend your knees, hold the box close, and go up with your legs.","¡Epa, epa! ¡Así no! Su espalda no es una grúa. Doble las rodillas, acerque la caja y suba con las piernas."],opts:[
   O("Like this? Knees, close, and up!","¿Así? Rodillas, cerca, ¡y arriba!","ok",{go:"heavy"}),
   O("Show me one more time, please.","Enséñeme una vez más, por favor.","ok",{go:"heavy"}),
   O("I break my knees?","¿Me rompo las rodillas?","bad",{fb:["BEND = doblar. BREAK = romper! Say: Like this? Knees, close, and up!","BEND = doblar. ¡BREAK = romper! Di: Like this? Knees, close, and up!"]})]},
  {id:"heavy",nt:"Weigh = pesar; weight = peso. Label = etiqueta. 80 pounds = 36 kilos: más de 50 libras se levanta en equipo o con máquina.",
   npc:["Beautiful! Now look at the label on this one: eighty pounds. What do you do?","¡Precioso! Ahora mire la etiqueta de esta: ochenta libras. ¿Qué hace?"],opts:[
   O("It's too heavy for one person. Can you give me a hand?","Pesa demasiado para una persona. ¿Me echa una mano?","ok",{go:"three"}),
   O("I ask for the forklift.","Pido el montacargas.","ok",{go:"fork"}),
   O("I lift it alone. I'm strong!","La levanto sin ayuda. ¡Tengo fuerza!","bad",{fb:["That's how backs break! Say: It's too heavy for one person. Can you give me a hand?","¡Así se lastiman las espaldas! Di: It's too heavy for one person. Can you give me a hand?"]})]},
  {id:"fork",nt:"Her name is Beyoncé = se llama Beyoncé. Los montacargas también tienen nombre. Charge = cargar la batería.",
   npc:["Smart! But Beyoncé is charging her battery. That's my forklift. So it's you and me.","¡Muy bien! Pero Beyoncé está cargando la batería. Así se llama mi montacargas. O sea que nos toca."],go:"three",opts:[O("Ha! Let the queen rest. Give me a hand!","¡Ja! Que descanse la reina. ¡Écheme una mano!")]},
  {id:"three",easy:[["We lift together when I say three. One, two...","Levantamos al mismo tiempo cuando diga tres. Uno, dos..."],["On three. One, two...","A la de tres. Uno, dos..."]],ask:["on three","On three = when I say “three.”","On three = a la de tres."],
   nt:"On three = a la de tres. Give me a hand = écheme una mano. Where do you want it? = ¿dónde la pongo?",
   npc:["You take that side. On three. One, two, THREE! ...Nice! Now, where's Brandon? He's on our team.","Usted de ese lado. A la de tres. Uno, dos, ¡TRES! ...¡Bien! ¿Y dónde está Brandon? Es de nuestro equipo."],opts:[
   O("I see two shoes behind those boxes.","Veo dos zapatos detrás de esas cajas.","ok",{go:"brand"}),
   O("I can hear somebody. Is that... snoring?","Oigo a alguien. ¿Eso es... un ronquido?","ok",{go:"brand"})]},
  {id:"brand",by:"brandon",easy:[["I was not sleeping. I was checking the floor.","No estaba durmiendo. Estaba revisando el piso."],["I wasn't asleep! I was... testing the floor.","¡No dormía! Estaba... probando el piso."]],ask:["snore","Snore = make noise when you sleep.","Snore = roncar."],
   nt:"Pull your weight = hacer la parte que le toca (literal: jalar su propio peso). Dude = oye, amigo (entre jóvenes).",
   npc:["Huh?! What?! I'm awake! I was testing the floor. It's... a good floor.","¡¿Eh?! ¡¿Qué?! ¡Estoy despierto! Estaba probando el piso. Es... un buen piso."],opts:[
   O("Brandon, we need you. Everybody has to pull their weight.","Brandon, te necesitamos. Todos tienen que hacer su parte.","ok",{go:"race"}),
   O("Good morning! There are fifty-nine boxes left.","¡Buenos días! Quedan cincuenta y nueve cajas.","ok",{go:"race"}),
   O("You're lazy! You should be fired!","¡Flojo! ¡Deberían despedirte!","rude",{go:"race"})]},
  {id:"race",by:"brandon",nt:"Level = nivel. Points = puntos. (A Brandon le gustan los videojuegos: habla su idioma.) Deal! = ¡trato hecho!",
   npc:["Sorry... I streamed until four a.m. Three people watched me. One was my mom. Boxes are so boring!","Perdón... Transmití hasta las cuatro. Me vieron tres personas. Una era mi mamá. ¡Las cajas aburren tanto!"],opts:[
   O("Then let's play. One box, one point. First to thirty wins!","Entonces juguemos. Una caja, un punto. ¡Gana quien llegue a treinta!","ok",{go:"end"}),
   O("Imagine it's a video game. Level one: sixty boxes!","Imagina que es un videojuego. Nivel uno: ¡sesenta cajas!","ok",{go:"end"})]},
  {id:"end",by:"darnell",nt:"(11:40. Sesenta cajas en su lugar. Brandon suda y sonríe.) Boss level = el jefe final del juego. Lunch is on me = yo invito.",
   npc:["(It's 11:40. The truck is empty. Brandon is sweating and smiling.) I don't believe it! He did thirty-one! What did you do to this boy?","(11:40. El camión está vacío. Brandon suda y sonríe.) ¡No lo creo! ¡Hizo treinta y una! ¿Qué le hizo a este muchacho?"],opts:[
   O("Nothing. He's good when somebody believes in him.","Nada. Es bueno cuando alguien cree en él.","ok",{out:"good",re:["(Brandon hears it. He stands up straight.) ...Level two after lunch? Heads up, sixty more are coming!","(Brandon lo oye. Se endereza.) ...¿Nivel dos después del almuerzo? ¡Aviso: vienen sesenta más!"]}),
   O("I lost by two boxes, and my legs hurt. Not my back!","Perdí por dos cajas y me duelen las piernas. ¡La espalda no!","ok",{out:"good",re:["That's how you know you did it right! Lunch is on me. I brought my sauce.","¡Así se sabe que lo hizo bien! El almuerzo va por mi cuenta. Traje mi salsa."]}),
   O("Can we go home now?","¿Ya nos podemos ir?","ok",{out:"fair",re:["Ha! It's not even noon! Sit down, drink some water. You earned ten minutes.","¡Ja! ¡No es ni mediodía! Siéntese, tome agua. Se ganó diez minutos."]})]}]}}},

/* 3 ---------- the missing TVs ---------- */
{id:"w_count",lv:2,who:["rosa"],cast:["rosa","brandon"],help:1,title:["The numbers don't match","Los números no cuadran"],
 sum:["The paper says 48 TVs, but Rosa counts 42. Help her find six televisions before Frank finds out.","El papel dice 48 televisores, pero Rosa cuenta 42. Ayúdala a encontrar seis televisores antes de que Frank se entere."],idioms:["twotwo","addup"],
 keys:[["Let's count again.","Contemos otra vez."],["Six are missing.","Faltan seis."],["There's one left.","Queda uno."],["How many are there?","¿Cuántos hay?"],["in the wrong place","en el lugar equivocado"],["I'll double-check.","Voy a verificar otra vez."]],
 make(c){return{task:["Rosa checks everything that comes in and goes out. Today the numbers are wrong, and the truck leaves in half an hour.","Rosa revisa todo lo que entra y sale. Hoy los números están mal y el camión sale en media hora."],turns:[
  {easy:[["Can you help me count? The number is wrong.","¿Me ayuda a contar? El número está mal."],["Got a minute? My numbers are off.","¿Tiene un minuto? No me cuadran los números."]],ask:["count","Count = one, two, three...","Count = contar números."],
   nt:"Count = contar (números). Tell = contar (una historia). My numbers are off = no me cuadran las cuentas.",
   npc:[c.g[0]+" Do you have a minute? I need two more eyes.",c.g[1]+" ¿Tiene un minuto? Necesito dos ojos más."],opts:[
   O("Of course. What's wrong?","Claro. ¿Qué pasa?","ok",{go:"paper"}),
   O("I have two, and they're awake. How can I help?","Tengo dos, y bien abiertos. ¿Cómo ayudo?","ok",{go:"paper"}),
   O("I can tell the boxes for you.","Le puedo relatar las cajas.","bad",{fb:["For numbers, say count: I can count the boxes for you.","Con números es count: I can count the boxes for you."]})]},
  {id:"paper",easy:[["The paper says forty-eight televisions. I counted forty-two.","El papel dice cuarenta y ocho televisores. Conté cuarenta y dos."],["Paper says forty-eight. I've got forty-two!","El papel dice cuarenta y ocho. ¡Tengo cuarenta y dos!"]],ask:["missing","Missing = not here, but it should be.","Missing = que falta."],
   nt:"Six are missing = faltan seis. Six are left = quedan seis. ¡Son cosas opuestas!",
   npc:["The paper says forty-eight TVs. I counted twice. Forty-two!","El papel dice cuarenta y ocho televisores. Conté dos veces. ¡Cuarenta y dos!"],opts:[
   O("So six are missing. Let's count again together.","Entonces faltan seis. Contemos otra vez en equipo.","ok",{go:"again"}),
   O("Six TVs don't walk away. It doesn't add up.","Seis televisores no se van caminando. No cuadra.","ok",{go:"add"}),
   O("So six are left.","Entonces quedan seis.","bad",{fb:["Left = quedan. Missing = faltan. Say: So six are missing.","Left = quedan. Missing = faltan. Di: So six are missing."]})]},
  {id:"add",nt:"It doesn't add up = no cuadra. Sirve para números y para historias sospechosas. Steal = robar.",
   npc:["Exactly! It doesn't add up! And if Frank sees this, he'll shout until Friday.","¡Exacto! ¡No cuadra! Y si Frank ve esto, va a gritar hasta el viernes."],go:"again",opts:[O("Then let's count again. Quickly, and quietly.","Entonces contemos otra vez. Rápido y sin ruido.")]},
  {id:"again",easy:[["You count this side. Tell me how many rows and how many in each row.","Cuente este lado. Dígame cuántas filas hay y cuántos en cada una."],["Take that side. How many rows, how many each?","Usted ese lado. ¿Cuántas filas y de a cuántos?"]],ask:["row","A row is a line of things.","Row = fila."],
   nt:"Seven rows of six = siete filas de seis: 7 × 6 = 42. Se dice “seven times six is forty-two”.",
   npc:["Okay. How many rows do you see, and how many in each row?","Bien. ¿Cuántas filas ve y cuántos hay en cada una?"],opts:[
   O("Seven rows of six. Forty-two.","Siete filas de seis. Cuarenta y dos.","ok",{go:"who"}),
   O("Seven times six is... forty-two. Again!","Siete por seis son... cuarenta y dos. ¡Otra vez!","ok",{go:"who"}),
   O("Seven rows of six. Fifty-six.","Siete filas de seis. Cincuenta y seis.","bad",{fb:["Seven times six is forty-two! (Seven times eight is fifty-six.)","¡Siete por seis son cuarenta y dos! (Siete por ocho, cincuenta y seis.)"]})]},
  {id:"who",easy:[["Who worked here last night? Let's think.","¿Quién trabajó aquí anoche? Pensemos."],["Who was on last night?","¿Quién estuvo anoche?"]],ask:["last night","Last night = yesterday at night.","Last night = anoche."],
   nt:"Put two and two together = atar cabos (literal: sumar dos más dos). Ayer: last night, nunca “yesterday night”.",
   npc:["Forty-two! Let's put two and two together. Who put the boxes here last night?","¡Cuarenta y dos! Atemos cabos. ¿Quién puso las cajas aquí anoche?"],opts:[
   O("Brandon did. And he was half asleep.","Brandon. Y estaba medio dormido.","ok",{go:"brand"}),
   O("Let's look at the schedule on the wall.","Veamos el horario de la pared.","ok",{go:"sched"})]},
  {id:"sched",nt:"Schedule = horario (“skéyul”). Night shift = turno de noche. (Junto al nombre de Brandon hay un dibujo de un dinosaurio dormido.)",
   npc:["Night shift... “Brandon.” With a drawing of a sleeping dinosaur. Now I understand everything.","Turno de noche... “Brandon”. Con el dibujo de un dinosaurio dormido. Ahora lo entiendo todo."],go:"brand",opts:[O("Let's go and talk to the dinosaur.","Vamos a hablar con el dinosaurio.")]},
  {id:"brand",by:"brandon",easy:[["Televisions? I put six of them in the bathroom goods. They were in the way.","¿Televisores? Puse seis con las cosas de baño. Estorbaban."],["Oh, THOSE? They were in my way, so I put 'em by the toilet paper.","¿ESOS? Me estorbaban, así que los puse junto al papel higiénico."]],ask:["in the way","In the way = in a place where you can't pass.","In the way = estorbando."],
   nt:"In the way = estorbando. On the way = en camino. Aisle nine = pasillo nueve (la s no suena: “áil”).",
   npc:["Oh, those six? They were in the way, so I put them in aisle nine. With the toilet paper.","Ah, ¿esos seis? Estorbaban, así que los puse en el pasillo nueve. Con el papel higiénico."],opts:[
   O("With the TOILET PAPER? Why, Brandon?","¿Con el PAPEL HIGIÉNICO? ¿Por qué, Brandon?","ok",{go:"soft"}),
   O("Six TVs in aisle nine. Mystery solved!","Seis televisores en el pasillo nueve. ¡Misterio resuelto!","ok",{go:"found"})]},
  {id:"soft",by:"brandon",nt:"Soft = suave. Break = romper. Su lógica es extrañamente buena.",
   npc:["Because TVs break... and toilet paper is soft! It's science!","Porque los televisores se rompen... ¡y el papel higiénico es suave! ¡Es ciencia!"],go:"found",opts:[O("...That's almost smart.","...Eso es casi inteligente.")]},
  {id:"found",by:"rosa",easy:[["Forty-eight! Next time, write a note when you move things.","¡Cuarenta y ocho! La próxima vez, escribe una nota cuando muevas cosas."],["Forty-eight! And leave a NOTE next time!","¡Cuarenta y ocho! ¡Y la próxima deja una NOTA!"]],ask:["leave a note","Write a short message for another person.","Leave a note = dejar una nota."],
   nt:"Leave a note = dejar una nota. Double-check = verificar dos veces. Accounting = contabilidad: lo que Rosa estudia de noche.",
   npc:["Forty-six, forty-seven... FORTY-EIGHT! (She hugs the clipboard.) You're good with numbers! Did you study accounting?","Cuarenta y seis, cuarenta y siete... ¡CUARENTA Y OCHO! (Abraza la tabla.) ¡Se le dan bien los números! ¿Estudió contabilidad?"],opts:[
   O("No, but you do! You're going to be a great accountant.","No, ¡pero usted sí! Va a ser una gran contadora.","ok",{out:"good",re:["(She smiles.) Two more exams. My son makes me flash cards. In both languages!","(Sonríe.) Dos exámenes más. Mi hijo me hace tarjetas. ¡En los dos idiomas!"]}),
   O("No. I have three cousins, and I count the pizza.","No. Tengo tres primos y cuento la pizza.","ok",{out:"good",re:["Ha! That's the best school. Come on, the truck is leaving!","¡Ja! La mejor escuela. ¡Vamos, que sale el camión!"]}),
   O("I just want to finish.","Solo quiero terminar.","ok",{out:"fair",re:["Fair enough. Sign here, next to the forty-eight. And thank you.","Es justo. Firme aquí, junto al cuarenta y ocho. Y gracias."]})]}]}}},

/* 4 ---------- late for work ---------- */
{id:"w_late",lv:2,who:["frank"],cast:["frank"],help:1,title:["You're late!","¡Llega tarde!"],
 sum:["You arrive twenty-five minutes late, and Frank is waiting at the door. Explain what happened, say sorry, and make a plan.","Llegas veinticinco minutos tarde y Frank te espera en la puerta. Explica qué pasó, discúlpate y propón un plan."],idioms:["onthedot","noifs"],
 keys:[["I'm sorry I'm late.","Perdón por llegar tarde."],["The bus broke down.","Se descompuso el autobús."],["I should have called.","Debí haber llamado."],["It won't happen again.","No va a volver a pasar."],["I can stay late today.","Hoy puedo quedarme más tarde."],["My phone died.","Se me murió el teléfono."]],
 make(c){return{task:["Your shift starts at seven. It's 7:25. The bus broke down, and your phone had no battery. Frank has a big watch and a loud voice.","Tu turno empieza a las siete. Son las 7:25. El autobús se descompuso y tu teléfono no tenía batería. Frank tiene un reloj grande y una voz fuerte."],turns:[
  {easy:[["Do you know what time it is?","¿Sabe qué hora es?"],["What time do you call this?!","¡¿Qué horas son estas?!"]],ask:["on the dot","Seven on the dot = exactly at seven.","On the dot = en punto."],
   nt:"What time do you call this?! no pide la hora: es un regaño. Primero discúlpate, luego explica: I'm sorry I'm late.",
   npc:["(He looks at his watch. He looks at you. He looks at his watch.) What time do you call this?!","(Mira su reloj. Te mira. Mira su reloj.) ¡¿Qué horas son estas?!"],opts:[
   O("I'm sorry I'm late, Frank. The bus broke down.","Perdón por llegar tarde, Frank. Se descompuso el autobús.","ok",{go:"bus"}),
   O("I'm very sorry. I know I'm twenty-five minutes late.","Mil disculpas. Sé que llego veinticinco minutos tarde.","ok",{go:"bus"}),
   O("I call it seven twenty-five.","Yo las llamo siete veinticinco.","bad",{fb:["He's not asking the time! Say: I'm sorry I'm late. The bus broke down.","¡No pregunta la hora! Di: I'm sorry I'm late. The bus broke down."]})]},
  {id:"bus",easy:[["The bus? Everybody says that. Why did you not call me?","¿El autobús? Todos dicen eso. ¿Por qué no me llamó?"],["The bus, huh? Ever heard of a phone?","El autobús, ¿eh? ¿Conoce el teléfono?"]],ask:["break down","Break down = stop working (cars, buses, machines).","Break down = descomponerse."],
   nt:"Break down, broke down = descomponerse (vehículos). My phone died = se quedó sin batería. Should have = debí haber.",
   npc:["The bus! Last week it was a cow! WHY DIDN'T YOU CALL ME?","¡El autobús! ¡La semana pasada fue una vaca! ¿POR QUÉ NO ME LLAMÓ?"],opts:[
   O("You're right. I should have called. My phone died.","Tiene razón. Debí haber llamado. Se me murió el teléfono.","ok",{go:"soft"}),
   O("The cow wasn't me! That was Brandon.","¡Lo de la vaca no fui yo! Fue Brandon.","ok",{go:"cow"}),
   O("My phone is dead. It was very old.","Mi teléfono falleció. Era muy viejo.","ok",{go:"soft"})]},
  {id:"cow",nt:"The cow was true = lo de la vaca era verdad (Brandon tiene foto). A real cow = una vaca de verdad.",
   npc:["...It was Brandon. And the cow was REAL. He showed me the photo. Okay. But YOU didn't call!","...Fue Brandon. Y la vaca era DE VERDAD. Me mostró la foto. Bueno. ¡Pero USTED no llamó!"],go:"soft",opts:[O("You're right. I should have called. My phone died.","Tiene razón. Debí haber llamado. Se me murió el teléfono.")]},
  {id:"soft",easy:[["When you are late, your team does your work. Do you understand?","Cuando llega tarde, su equipo hace su trabajo. ¿Entiende?"],["You're late, Darnell does your job. Get it?","Si llega tarde, Darnell hace su trabajo. ¿Me explico?"]],ask:["team","A team is a group of people who work together.","Team = equipo."],
   nt:"No ifs, ands, or buts = sin peros. En EE. UU. llegar tarde sin avisar se toma como falta de respeto al equipo.",
   npc:["Listen. When you're late, Darnell does your job AND his job. Seven means seven. No ifs, ands, or buts!","Escuche. Cuando usted llega tarde, Darnell hace su trabajo Y el de él. Las siete son las siete. ¡Sin peros!"],opts:[
   O("I understand. I'll say sorry to Darnell, too.","Entiendo. También le pido disculpas a Darnell.","ok",{go:"plan"}),
   O("Understood. Seven on the dot.","Entendido. A las siete en punto.","ok",{go:"plan"}),
   O("Yes, but...","Sí, pero...","ok",{go:"but"})]},
  {id:"but",nt:"¡Caíste! Justo dijo “no buts”. Frank casi se ríe.",
   npc:["AH! AH! What did I just say? No IFS! No ANDS! No...?","¡AH! ¡AH! ¿Qué acabo de decir? ¡Sin IFS! ¡Sin ANDS! ¡Sin...?"],go:"plan",opts:[O("...Buts. Sorry, Frank.","...Buts. Perdón, Frank.")]},
  {id:"plan",easy:[["What will you do so this does not happen again?","¿Qué va a hacer para que no pase otra vez?"],["So what's the plan for tomorrow?","¿Y cuál es el plan para mañana?"]],ask:["from now on","From now on = starting today.","From now on = de ahora en adelante."],
   nt:"Un jefe perdona más rápido si traes un plan: I'll take the earlier bus / I'll charge my phone at night.",
   npc:["Good. So what's your plan for tomorrow?","Bien. ¿Y cuál es su plan para mañana?"],opts:[
   O("I'll take the earlier bus, and charge my phone at night.","Voy a tomar el autobús anterior y a cargar el teléfono de noche.","ok",{go:"today"}),
   O("Darnell lives near me. I'll ask him for a ride.","Darnell vive cerca. Le voy a pedir que me lleve.","ok",{go:"today"}),
   O("My plan is to arrive tomorrow.","Mi plan es llegar mañana.","bad",{fb:["He wants a real plan: I'll take the earlier bus, and charge my phone at night.","Quiere un plan de verdad: I'll take the earlier bus, and charge my phone at night."]})]},
  {id:"today",nt:"Make up the time = reponer el tiempo. Stay late = quedarse más tarde. Ofrécelo tú antes de que lo pidan.",
   npc:["That's a plan. I like plans. And the twenty-five minutes?","Eso es un plan. Me gustan los planes. ¿Y los veinticinco minutos?"],opts:[
   O("I can stay late today and make up the time.","Hoy puedo quedarme más tarde y reponer el tiempo.","ok",{go:"end"}),
   O("I can work during my break.","Puedo trabajar en mi descanso.","ok",{go:"break"})]},
  {id:"break",nt:"Everybody needs a break = todos necesitan descansar. Frank grita mucho, pero cuida a su gente.",
   npc:["NO! You eat at your break. Tired people drop boxes. On feet. On MY feet. You stay twenty-five minutes at the end.","¡NO! En el descanso se come. La gente cansada tira cajas. En los pies. En MIS pies. Se queda veinticinco minutos al final."],go:"end",opts:[O("That's fair. Twenty-five minutes at the end.","Es justo. Veinticinco minutos al final.")]},
  {id:"end",easy:[["In thirty-five years, I was late one time. My son was born.","En treinta y cinco años llegué tarde una vez. Nació mi hijo."],["Thirty-five years, late once. The day Kyle was born.","Treinta y cinco años, tarde una vez. El día que nació Kyle."]],ask:["once","Once = one time.","Once = una vez (¡no 11!)."],
   nt:"Once = una vez. The day my son was born = el día que nació mi hijo. (Kyle trabaja en el gimnasio y casi no se hablan.)",
   npc:["(He looks at an old photo on the wall.) You know, in thirty-five years, I was late once. The day my son was born. ...Go on, go to work!","(Mira una foto vieja en la pared.) ¿Sabe?, en treinta y cinco años llegué tarde una vez. El día que nació mi hijo. ...¡Ande, a trabajar!"],opts:[
   O("That's the best reason in the world, Frank. Thank you.","Es la mejor razón del mundo, Frank. Gracias.","ok",{out:"good",re:["Yeah, yeah. (He cleans the photo with his sleeve.) SEVEN ON THE DOT! TOMORROW!","Sí, sí. (Limpia la foto con la manga.) ¡A LAS SIETE EN PUNTO! ¡MAÑANA!"]}),
   O("(The next day, 6:45.) Good morning, Frank! Coffee?","(Al día siguiente, 6:45.) ¡Buenos días, Frank! ¿Café?","ok",{out:"good",re:["(He looks at his watch. He looks at the coffee.) ...Six forty-five. With milk. You'll go far.","(Mira su reloj. Mira el café.) ...Seis cuarenta y cinco. Con leche. Va a llegar lejos."]}),
   O("Okay. Bye.","Bueno. Chao.","ok",{out:"fair",re:["“Bye”? The work is THAT way! HELMET!","¿“Chao”? ¡El trabajo es para ALLÁ! ¡CASCO!"]})]}]}}},

/* 5 ---------- calling in sick ---------- */
{id:"w_sick",lv:2,who:["frank"],cast:["frank","rosa"],help:1,title:["I can't come in today","Hoy no puedo ir"],
 sum:["You wake up with a fever. Phone Frank before seven, tell him you can't work, and find someone to cover your shift.","Amaneces con fiebre. Llama a Frank antes de las siete, avísale que no puedes trabajar y busca quién cubra tu turno."],idioms:["callsick","callday"],
 keys:[["I'm calling in sick.","Llamo para avisar que no voy: me siento mal."],["I have a fever.","Tengo fiebre."],["I can't come in today.","Hoy no puedo ir."],["Can someone cover my shift?","¿Alguien puede cubrir mi turno?"],["Do I need a doctor's note?","¿Necesito un justificante médico?"],["I hope to be back tomorrow.","Espero volver mañana."]],
 make(c){return{task:["It's 6:15 in the morning. You have a fever of 101, and your voice sounds like a frog. Call Frank.","Son las 6:15 de la mañana. Tienes fiebre de 101 (38.3 °C) y voz de rana. Llama a Frank."],turns:[
  {easy:[["Warehouse. Who is speaking?","Almacén. ¿Quién habla?"],["Yeah? Warehouse!","¿Sí? ¡Almacén!"]],ask:["who is this","On the phone, we say “Who is this?”","Who is this? = ¿quién habla? (por teléfono)."],
   nt:"Por teléfono: This is + tu nombre (nunca “I am...”). Who is this? = ¿quién habla?",
   npc:["(Ring, ring.) WAREHOUSE! Who is this?","(Ring, ring.) ¡ALMACÉN! ¿Quién habla?"],opts:[
   O("Good morning, Frank. This is me, from the morning shift.","Buenos días, Frank. Soy yo, del turno de la mañana.","ok",{go:"voice"}),
   O("(Cough.) Hi, Frank. It's me. I'm calling in sick.","(Cof.) Hola, Frank. Soy yo. No puedo ir, me siento mal.","ok",{go:"sick"}),
   O("Who are you?","¿Quién es usted?","bad",{fb:["YOU called HIM! Say: Good morning, Frank. This is me, from the morning shift.","¡Tú lo llamaste a ÉL! Di: Good morning, Frank. This is me, from the morning shift."]})]},
  {id:"voice",nt:"You sound terrible = se le oye fatal. Voz de rana: frog voice. Call in sick = avisar que no vas por enfermedad.",
   npc:["Is that YOU? You sound like a frog in a bucket!","¿Es USTED? ¡Suena como una rana en un balde!"],go:"sick",opts:[O("I know. I have a fever. I can't come in today.","Lo sé. Tengo fiebre. Hoy no puedo ir.")]},
  {id:"sick",easy:[["What is wrong? Do you have a fever?","¿Qué tiene? ¿Tiene fiebre?"],["Sick how? Fever-sick or Monday-sick?","¿Mal de qué? ¿De fiebre o de lunes?"]],ask:["fever","Your body is too hot.","Fever = fiebre."],
   nt:"Sé breve y directo: qué tienes y que no vas. No hace falta contar detalles del estómago. ¡Por favor!",
   npc:["Sick? Real sick, or Monday sick?","¿Mal? ¿Mal de verdad o mal de lunes?"],opts:[
   O("Real sick. I have a fever of one hundred one.","De verdad. Tengo fiebre de ciento uno.","ok",{go:"stay"}),
   O("Frank, today is Wednesday.","Frank, hoy es miércoles.","ok",{go:"wed"}),
   O("I am constipated.","Tengo estreñimiento.","bad",{fb:["Constipated = you can't go to the bathroom! Too much information! Say: I have a fever.","Constipated = ¡estreñimiento! ¡Demasiada información! Di: I have a fever."]})]},
  {id:"wed",nt:"True = cierto. Nobody gets “Wednesday sick” = nadie se enferma “de miércoles”.",
   npc:["...True. Nobody lies on a Wednesday. What do you have?","...Cierto. Nadie miente un miércoles. ¿Qué tiene?"],go:"stay",opts:[O("A fever of one hundred one, and a bad cough.","Fiebre de ciento uno y mucha tos.")]},
  {id:"stay",easy:[["Stay home. Do not come. You will make everybody sick.","Quédese en casa. No venga. Nos contagia a todos."],["Then stay home! I don't want your germs!","¡Entonces quédese en casa! ¡No quiero sus microbios!"]],ask:["cover a shift","Cover a shift = work in another person's place.","Cover a shift = cubrir un turno."],
   nt:"Cover my shift = cubrir mi turno. Give it to everybody = contagiar a todos. Germs = microbios.",
   npc:["Then STAY HOME! I don't want sixty people coughing! But it's a big day. Who's going to cover your shift?","¡Entonces QUÉDESE EN CASA! ¡No quiero a sesenta personas tosiendo! Pero hoy hay mucho trabajo. ¿Quién cubre su turno?"],opts:[
   O("I can call Rosa. She owes me a favor.","Puedo llamar a Rosa. Me debe un favor.","ok",{go:"rosa"}),
   O("I'm not sure. Can you help me find someone?","No sé. ¿Me ayuda a encontrar a alguien?","ok",{go:"rosa"}),
   O("I can come, but slowly.","Puedo ir, pero despacio.","ok",{go:"nocome"})]},
  {id:"nocome",nt:"Don't even think about it = ni lo piense. Hero = héroe. En su idioma, Frank te está cuidando.",
   npc:["DON'T EVEN THINK ABOUT IT! I don't need a hero. I need you healthy on Friday!","¡NI LO PIENSE! No necesito héroes. ¡Le necesito con salud el viernes!"],go:"rosa",opts:[O("Okay, okay! I'll call Rosa. Maybe she can cover for me.","¡Bueno, bueno! Llamo a Rosa. Quizás me cubre.")]},
  {id:"rosa",by:"rosa",easy:[["Hello? Are you okay? You sound sick.","¿Hola? ¿Está bien? Se le oye mal."],["Hey! Oh no, you sound awful!","¡Hola! ¡Ay, no, qué mal se le oye!"]],ask:["favor","Do me a favor = help me, please.","Favor = favor."],
   nt:"(Llamas a Rosa.) Pedir un favor: Could you cover my shift today? I'll cover yours next week. ¡Siempre ofrece algo a cambio!",
   npc:["(You call Rosa.) Hello? Oh no, your voice! What do you need?","(Llamas a Rosa.) ¿Hola? ¡Ay, esa voz! ¿Qué necesita?"],opts:[
   O("Could you cover my shift today? I'll cover yours next week.","¿Podría cubrir mi turno hoy? Yo cubro el suyo la próxima semana.","ok",{go:"back"}),
   O("I'm sick, Rosa. Can you work for me from seven to three?","Me siento mal, Rosa. ¿Puede trabajar por mí de siete a tres?","ok",{go:"back"}),
   O("Could you cover me? I'm cold.","¿Me tapa? Tengo frío.","bad",{fb:["That's with a blanket! Say: Could you cover my SHIFT today?","¡Eso es con una manta! Di: Could you cover my SHIFT today?"]})]},
  {id:"back",by:"rosa",nt:"I've got you = cuente conmigo. Text Frank = escríbale a Frank: así queda constancia por escrito.",
   npc:["I've got you. But text Frank, so it's in writing. And call it a day before you start: go back to bed!","Cuente conmigo. Pero escríbale a Frank, para que quede constancia. Y dé el día por terminado antes de empezar: ¡a la cama!"],go:"end",opts:[O("You're an angel, Rosa. (You text Frank.)","Es un ángel, Rosa. (Le escribes a Frank.)")]},
  {id:"end",by:"frank",easy:[["Good. Do you know if you will come tomorrow?","Bien. ¿Sabe si viene mañana?"],["Got your text. Tomorrow?","Me llegó su mensaje. ¿Y mañana?"]],ask:["doctor's note","A paper from the doctor that says you were sick.","Doctor's note = justificante médico."],
   nt:"Doctor's note = justificante médico: muchas empresas lo piden desde el tercer día. Pregunta la regla de tu trabajo.",
   npc:["(Frank calls you.) I got your message. Good. If it's more than two days, I need a doctor's note. Will you be here tomorrow?","(Te llama Frank.) Recibí su mensaje. Bien. Si pasa de dos días, necesito un justificante médico. ¿Viene mañana?"],opts:[
   O("I hope so. I'll call you tonight and tell you.","Eso espero. Le llamo esta noche y le digo.","ok",{out:"good",re:["That's how adults do it. ...And drink soup. Chicken. My mother's rule. BYE.","Así lo hacen los adultos. ...Y tome sopa. De pollo. Regla de mi mamá. ADIÓS."]}),
   O("If the fever goes away, yes. Thank you for understanding.","Si se va la fiebre, sí. Gracias por entender.","ok",{out:"good",re:["Who said I understand? (Two hours later, there's a pot of soup at your door. The note says: “FROM NOBODY. —F.”)","¿Quién dijo que entiendo? (Dos horas después hay una olla de sopa en tu puerta. La nota dice: “DE NADIE. —F.”)"]}),
   O("I don't know. Good night.","No sé. Buenas noches.","ok",{out:"fair",re:["It's six thirty in the MORNING! ...Never mind. Sleep.","¡Son las seis y media de la MAÑANA! ...Olvídelo. Duerma."]})]}]}}},
/* 6 ---------- the paycheck ---------- */
{id:"w_pay",lv:2,who:["rosa"],cast:["rosa","frank"],help:1,title:["My paycheck is wrong","Mi cheque está mal"],
 sum:["You worked 45 hours, but they paid you for 40. Read the pay stub with Rosa, and ask for your overtime.","Trabajaste 45 horas, pero te pagaron 40. Lee el comprobante con Rosa y pide tus horas extra."],idioms:["timemoney","shortchange"],
 keys:[["There's a mistake on my paycheck.","Hay un error en mi cheque."],["I worked forty-five hours.","Trabajé cuarenta y cinco horas."],["overtime","horas extra"],["time and a half","tiempo y medio (pago extra)"],["What's this deduction?","¿Qué es este descuento?"],["When will it be fixed?","¿Cuándo lo corrigen?"]],
 make(c){return{task:["You earn $16 an hour. Last week you worked five extra hours, but they're not on your paycheck. Talk to Rosa.","Ganas $16 la hora. La semana pasada trabajaste cinco horas extra, pero no están en tu cheque. Habla con Rosa."],turns:[
  {easy:[["What is the matter with your paycheck?","¿Qué pasa con su cheque?"],["Uh-oh. Payday face?","Uy. ¿Cara de día de pago?"]],ask:["paycheck","The money you get for your work.","Paycheck = cheque de sueldo."],
   nt:"Paycheck = cheque o depósito de sueldo. Pay stub = el detalle. Payday = día de pago.",
   npc:[c.g[0]+" Happy payday! ...That's not a happy face.",c.g[1]+" ¡Feliz día de pago! ...Esa no es cara feliz."],opts:[
   O("I think there's a mistake on my paycheck.","Creo que hay un error en mi cheque.","ok",{go:"stub"}),
   O("Rosa, can you help me read this? The numbers look strange.","Rosa, ¿me ayuda a leer esto? Los números se ven raros.","ok",{go:"stub"}),
   O("They robbed me!","¡Me robaron!","rude",{go:"stub"})]},
  {id:"stub",easy:[["Show me the pay stub. How many hours did you work?","Muéstreme el comprobante. ¿Cuántas horas trabajó?"],["Lemme see. How many hours?","A ver. ¿Cuántas horas?"]],ask:["pay stub","The paper that shows your hours, pay and taxes.","Pay stub = comprobante de pago."],
   nt:"Anota SIEMPRE tus horas en tu propia libreta: entrada, salida y descanso. Es tu mejor prueba.",
   npc:["Let me see the stub. It says forty hours. How many did you work?","Déjeme ver el comprobante. Dice cuarenta horas. ¿Cuántas trabajó?"],opts:[
   O("Forty-five. I wrote them down every day. Look.","Cuarenta y cinco. Las anoté cada día. Mire.","ok",{go:"note"}),
   O("Forty-five. I stayed late on Monday and Tuesday.","Cuarenta y cinco. Me quedé hasta tarde el lunes y el martes.","ok",{go:"note"}),
   O("I worked forty-five years.","Trabajé cuarenta y cinco años.","bad",{fb:["Hours, not years! Say: Forty-five hours. I wrote them down.","¡Horas, no años! Di: Forty-five hours. I wrote them down."]})]},
  {id:"note",easy:[["You are right. They paid you for less time.","Tiene razón. Le pagaron menos tiempo."],["Yep, you got shortchanged.","Sí, le dieron de menos."]],ask:["shortchange","Give somebody less money than is right.","Shortchange = dar de menos."],
   nt:"Shortchange = dar de menos. Overtime = horas extra: en la mayoría de los trabajos por hora, a partir de 40 por semana.",
   npc:["Your notes are perfect. Five hours are missing. You were shortchanged! And those five hours are overtime. Do you know how much that is?","Sus notas son perfectas. Faltan cinco horas. ¡Le dieron de menos! Y esas cinco son horas extra. ¿Sabe cuánto es?"],opts:[
   O("Five hours at sixteen dollars is eighty.","Cinco horas a dieciséis dólares son ochenta.","ok",{go:"half"}),
   O("Isn't overtime more money per hour?","¿Las horas extra no se pagan más?","ok",{go:"half"})]},
  {id:"half",easy:[["Overtime is one and a half times your normal pay.","La hora extra vale una vez y media la normal."],["Overtime's time and a half!","¡La extra es tiempo y medio!"]],ask:["time and a half","Your normal pay plus half more.","Time and a half = pago y medio."],
   nt:"Time and a half = 1.5 veces. $16 + $8 = $24 la hora extra. 5 × 24 = $120.",
   npc:["More! Overtime is time and a half. Sixteen, plus half of sixteen. So, one hour is...?","¡Más! La hora extra es tiempo y medio. Dieciséis más la mitad de dieciséis. ¿Entonces una hora es...?"],opts:[
   O("Twenty-four dollars. Times five... a hundred and twenty!","Veinticuatro dólares. Por cinco... ¡ciento veinte!","ok",{go:"ded"}),
   O("Twenty-four! So they owe me one hundred twenty.","¡Veinticuatro! Entonces me deben ciento veinte.","ok",{go:"ded"}),
   O("Thirty-two dollars.","Treinta y dos dólares.","bad",{fb:["That's double. Time and a half: 16 + 8 = twenty-four dollars.","Eso es el doble. Tiempo y medio: 16 + 8 = twenty-four dollars."]})]},
  {id:"ded",nt:"Deductions = descuentos: federal tax (impuesto), Social Security, Medicare. Gross = bruto; net = neto, lo que te llega.",
   npc:["Exactly! You see? Time is money. Any other question about this paper?","¡Exacto! ¿Ve? El tiempo es oro. ¿Alguna otra pregunta sobre este papel?"],opts:[
   O("Yes. What are all these deductions?","Sí. ¿Qué son todos estos descuentos?","ok",{go:"tax"}),
   O("Who do I talk to about the five hours?","¿Con quién hablo de las cinco horas?","ok",{go:"who"})]},
  {id:"tax",nt:"FICA = Social Security + Medicare. “Who's FICA?” es un chiste clásico: ¡nadie lo conoce y se lleva tu dinero!",
   npc:["Taxes, Social Security, and Medicare. This one is called FICA. Everybody asks, “Who's FICA, and why does he have my money?”","Impuestos, Seguro Social y Medicare. Este se llama FICA. Todos preguntan: “¿Quién es FICA y por qué tiene mi dinero?”"],go:"who",opts:[O("Ha! That was my next question! And my five hours?","¡Ja! ¡Esa era mi próxima pregunta! ¿Y mis cinco horas?")]},
  {id:"who",by:"frank",easy:[["What is happening? Is there a problem with the money?","¿Qué pasa? ¿Hay un problema con el dinero?"],["What's going on here?","¿Qué pasa aquí?"]],ask:["owe","Owe = you must pay money to a person.","Owe = deber dinero."],
   nt:"(Entra Frank.) Pide con hechos, sin acusar: “Five hours are missing” es mejor que “You didn't pay me”.",
   npc:["(Frank walks in.) Why is everybody doing math?","(Entra Frank.) ¿Por qué todos hacen matemáticas?"],opts:[
   O("Frank, five hours of overtime are missing from my paycheck.","Frank, faltan cinco horas extra en mi cheque.","ok",{go:"fix"}),
   O("I worked forty-five hours, and I was paid for forty. Here are my notes.","Trabajé cuarenta y cinco horas y me pagaron cuarenta. Aquí están mis notas.","ok",{go:"fix"}),
   O("I'm missing you five hours.","Te extraño cinco horas.","bad",{fb:["Ha! That's very romantic. Say: Five hours of overtime are missing from my paycheck.","¡Ja! Qué romántico. Di: Five hours of overtime are missing from my paycheck."]})]},
  {id:"fix",by:"frank",nt:"That's on me = es culpa mía. Fix = corregir, arreglar. By Friday = a más tardar el viernes.",
   npc:["(He reads your notes. He turns red.) ...That's MY mistake. The Tuesday paper was under my sandwich. You work, you get paid. You'll have it by Friday!","(Lee tus notas. Se pone rojo.) ...Es error MÍO. La hoja del martes estaba debajo de mi sándwich. Quien trabaja, cobra. ¡Lo tiene a más tardar el viernes!"],opts:[
   O("Thank you, Frank. Could I have that in writing?","Gracias, Frank. ¿Me lo da por escrito?","ok",{out:"good",re:["(He writes: “I owe 5 hours. Frank.” There's mustard on it.) There. Official.","(Escribe: “Debo 5 horas. Frank”. Tiene mostaza.) Listo. Oficial."]}),
   O("Thank you both. Rosa, lunch is on me on Friday!","Gracias a los dos. Rosa, ¡el viernes yo invito el almuerzo!","ok",{out:"good",re:["(Rosa smiles.) With overtime? Then I want dessert!","(Rosa sonríe.) ¿Con horas extra? ¡Entonces quiero postre!"]}),
   O("And don't eat on my papers!","¡Y no coma encima de mis papeles!","ok",{out:"fair",re:["...FAIR. (The next day, there's a new box on his desk: “PAPERS. NO SANDWICHES.”)","...ES JUSTO. (Al otro día hay una caja nueva en su escritorio: “PAPELES. SIN SÁNDWICHES”.)"]})]}]}}},

/* 7 ---------- on the road with Walter ---------- */
{id:"w_road",lv:2,who:["walter"],cast:["walter"],help:1,title:["On the road with Walter","En la carretera con Walter"],
 sum:["You ride with Walter to deliver a load. Read the map, order at a truck stop, and make a quiet man talk.","Acompañas a Walter a entregar una carga. Lee el mapa, pide en un parador y haz hablar a un hombre callado."],idioms:["hitroad","longhaul"],
 keys:[["Take the next exit.","Tome la próxima salida."],["Go straight for two miles.","Siga derecho dos millas."],["Turn left at the light.","Doble a la izquierda en el semáforo."],["We're almost there.","Ya casi llegamos."],["Are we lost?","¿Nos perdimos?"],["How long have you driven a truck?","¿Hace cuánto maneja camión?"]],
 make(c){return{task:["Walter's GPS is broken, so he needs a person with a map. It's three hours to Springfield. He hasn't said a word yet.","El GPS de Walter se descompuso y necesita a alguien con un mapa. Son tres horas a Springfield. Todavía no ha dicho una palabra."],turns:[
  {easy:[["Please get in. We must leave now.","Suba, por favor. Tenemos que salir ya."],["Get in. Let's hit the road.","Suba. En marcha."]],ask:["hit the road","Hit the road = leave, start driving.","Hit the road = ponerse en camino."],
   nt:"Hit the road = ponerse en camino (nadie golpea nada). Seat belt = cinturón. Get in the car / get on the bus.",
   npc:[c.g[0]+" Get in. Seat belt. Let's hit the road.",c.g[1]+" Suba. Cinturón. En marcha."],opts:[
   O("Ready! I have the map, water, and sandwiches.","¡Vamos! Tengo el mapa, agua y sándwiches.","ok",{go:"map"}),
   O("Good morning, Walter! It's a beautiful day!","¡Buenos días, Walter! ¡Qué lindo día!","ok",{go:"hmm"}),
   O("Why do you want to hit it?","¿Por qué la quiere golpear?","bad",{fb:["Hit the road = let's go! Say: Ready! I have the map.","Hit the road = ¡vámonos! Di: Ready! I have the map."]})]},
  {id:"hmm",nt:"Hmm es una respuesta completa para Walter. The map = el mapa.",
   npc:["Hmm. (One mile of silence.) ...Map.","Mmm. (Una milla de silencio.) ...Mapa."],go:"map",opts:[O("Yes! The map! Here it is.","¡Sí! ¡El mapa! Aquí está.")]},
  {id:"map",easy:[["Which way do I go now?","¿Por dónde voy ahora?"],["Where to?","¿Para dónde?"]],ask:["exit","An exit is where you leave the highway.","Exit = salida de la autopista."],
   nt:"Go straight = siga derecho. Right = derecha; straight = derecho. Take exit 14 = tome la salida 14. Highway = autopista.",
   npc:["Where to?","¿Para dónde?"],opts:[
   O("Go straight for ten miles, and then take exit fourteen.","Siga derecho diez millas y luego tome la salida catorce.","ok",{go:"quiet"}),
   O("Stay on the highway. The exit is in ten miles.","Siga en la autopista. La salida está en diez millas.","ok",{go:"quiet"}),
   O("Go right, right, right, always right.","Vaya a la derecha, derecha, siempre a la derecha.","bad",{fb:["“Derecho” is straight; right = derecha. You'll drive in circles! Say: Go straight for ten miles.","“Derecho” es straight; right = derecha. ¡Van a dar vueltas! Di: Go straight for ten miles."]})]},
  {id:"quiet",nt:"Preguntas abiertas para gente callada: What's the best place you've seen? Funcionan mejor que las de sí o no.",
   npc:["Hmm. (Thirty miles of silence. A cow. Another cow.)","Mmm. (Treinta millas de silencio. Una vaca. Otra vaca.)"],opts:[
   O("How long have you driven a truck, Walter?","¿Hace cuánto maneja camión, Walter?","ok",{go:"forty"}),
   O("What's the most beautiful road in the country?","¿Cuál es la carretera más linda del país?","ok",{go:"beaut"})]},
  {id:"beaut",nt:"The Pacific Coast Highway, en California = la costa del Pacífico. Sunset = atardecer. At sunset = al atardecer.",
   npc:["...The coast of California. At sunset. You turn off the radio, and the ocean talks.","...La costa de California. Al atardecer. Uno apaga la radio y habla el mar."],go:"forty",opts:[O("Walter, you're a poet! How long have you done this?","¡Walter, usted es poeta! ¿Hace cuánto hace esto?")]},
  {id:"forty",easy:[["For forty years. I never stopped.","Cuarenta años. Nunca paré."],["Forty years. I'm in it for the long haul.","Cuarenta años. Voy hasta el final."]],ask:["long haul","A long trip with a heavy load. Also: a long time.","Long haul = viaje largo; a largo plazo."],
   nt:"In it for the long haul = comprometido a largo plazo. Long-haul driver = camionero de larga distancia. ¡Juego de palabras!",
   npc:["Forty years. Three trucks. Two million miles. I'm in it for the long haul.","Cuarenta años. Tres camiones. Dos millones de millas. Voy hasta el final."],opts:[
   O("Two million! That's like going to the moon four times... and back!","¡Dos millones! ¡Es como ir a la luna cuatro veces... y volver!","ok",{go:"stop"}),
   O("Doesn't it get lonely?","¿No se siente solo?","ok",{go:"lone"})]},
  {id:"lone",nt:"Lonely = que se siente solo; alone = sin compañía. You can be alone and not lonely. Radio station = emisora.",
   npc:["Alone, yes. Lonely... sometimes. On Sundays.","Sin compañía, sí. Sentirme solo... a veces. Los domingos."],go:"stop",opts:[O("Then come and eat with us on Sunday. I'm serious.","Entonces venga a comer con nosotros el domingo. En serio.")]},
  {id:"stop",easy:[["We stop here. What do you want to eat?","Paramos aquí. ¿Qué quiere comer?"],["Truck stop. Best pie in the state.","Parador. El mejor pay del estado."]],ask:["pie","Pie is a sweet dish with fruit inside.","Pie = pay, tarta."],
   nt:"Truck stop = parador de camioneros: gasolina, duchas y buena comida. “Usual” = lo de siempre.",
   npc:["(Truck stop. The waitress smiles.) “The usual, Walter?” ...Two apple pies, please. It's on me.","(Parador. La mesera sonríe.) “¿Lo de siempre, Walter?” ...Dos pays de manzana, por favor. Yo invito."],opts:[
   O("Thank you! Mmm. This pie is worth three hours of cows.","¡Gracias! Mmm. Este pay vale tres horas de vacas.","ok",{go:"lost"}),
   O("You have a “usual”! How often do you come here?","¡Tiene su “lo de siempre”! ¿Cada cuánto viene?","ok",{go:"lost"})]},
  {id:"lost",easy:[["This road is not on the map. Did we go the wrong way?","Esta carretera no está en el mapa. ¿Nos equivocamos de camino?"],["Hmm. This ain't Springfield.","Mmm. Esto no es Springfield."]],ask:["wrong way","The wrong way = not the correct road.","Wrong way = camino equivocado."],
   nt:"Turn around = dar la vuelta. Miss an exit = pasarse una salida. Hay un Springfield en unos 30 estados: ¡revisa bien!",
   npc:["Hmm. This isn't Springfield. This is a lake.","Mmm. Esto no es Springfield. Es un lago."],opts:[
   O("Oh no. We missed the exit! Turn around and go back two miles.","Ay, no. ¡Nos pasamos la salida! Dé la vuelta y regrese dos millas.","ok",{go:"end"}),
   O("Sorry! The map was upside down.","¡Perdón! El mapa estaba al revés.","ok",{go:"end"}),
   O("We lost the exit in the lake.","Perdimos la salida en el lago.","bad",{fb:["Say miss: We missed the exit! Turn around.","Se dice miss: We missed the exit! Turn around."]})]},
  {id:"end",nt:"(Walter apaga el motor. Miran el lago. El sol baja.) There's no hurry = no hay prisa. The boxes can wait = las cajas pueden esperar.",
   npc:["(He turns off the engine. The sun is on the water.) ...Forty years, and I never saw this lake. (Silence. A good one.) The boxes can wait five minutes.","(Apaga el motor. El sol toca el agua.) ...Cuarenta años y nunca vi este lago. (Silencio. Del bueno.) Las cajas pueden esperar cinco minutos."],opts:[
   O("(You say nothing. You give him a sandwich.)","(No dices nada. Le das un sándwich.)","ok",{out:"good",re:["...You learn fast. (That's the nicest thing Walter has ever said.)","...Usted aprende rápido. (Es lo más amable que Walter ha dicho en su vida.)"]}),
   O("Getting lost isn't always bad, is it?","Perderse no siempre es malo, ¿verdad?","ok",{out:"good",re:["Hmm. (That was a “yes.” Now you know how to hear the difference.)","Mmm. (Ese fue un “sí”. Ya sabes oír la diferencia.)"]}),
   O("Walter, we're late.","Walter, vamos tarde.","ok",{out:"fair",re:["Hmm. (That was a “no.” You wait five minutes. It's beautiful.)","Mmm. (Ese fue un “no”. Esperan cinco minutos. Es precioso.)"]})]}]}}},

/* 8 ---------- a letter for Arizona ---------- */
{id:"w_arizona",lv:2,who:["walter"],cast:["walter","rosa"],help:1,title:["A call to Arizona","Una llamada a Arizona"],
 sum:["Walter and his daughter haven't talked for years. It's her birthday. Help him find the words.","Walter y su hija no se hablan desde hace años. Hoy es su cumpleaños. Ayúdalo a encontrar las palabras."],idioms:["waterbridge","firststep"],
 keys:[["We haven't talked in years.","No hablamos desde hace años."],["What happened between you?","¿Qué pasó entre ustedes?"],["I was wrong.","Me equivoqué."],["I miss you.","Te extraño."],["It's never too late.","Nunca es tarde."],["Just be honest.","Dígale la verdad y ya."]],
 make(c){return{task:["Walter is sitting in his truck. The engine is off. He's looking at his phone, and he isn't calling. Go and talk to him.","Walter está en su camión. El motor está apagado. Mira su teléfono y no llama. Acércate a hablar con él."],turns:[
  {easy:[["I am okay. I am only thinking.","Estoy bien. Solo estoy pensando."],["I'm fine. Just sitting.","Estoy bien. Aquí sentado."]],ask:["engine","The part that moves the truck.","Engine = motor."],
   nt:"Para acercarte a alguien triste: Are you okay? / Do you want to talk? / Can I sit with you? Sin presionar.",
   npc:["(He doesn't turn his head.) I'm fine. The truck is... resting.","(No voltea.) Estoy bien. El camión está... descansando."],opts:[
   O("Can I rest with you for a minute?","¿Puedo descansar un minuto con usted?","ok",{go:"bday"}),
   O("You don't look fine, Walter. Do you want to talk?","No tiene buena cara, Walter. ¿Quiere hablar?","ok",{go:"bday"}),
   O("What's your problem?","¿Cuál es su problema?","bad",{fb:["That sounds angry! Softer: You don't look fine. Do you want to talk?","¡Eso suena a pelea! Más suave: You don't look fine. Do you want to talk?"]})]},
  {id:"bday",easy:[["It is my daughter's birthday. She is thirty-six years old today.","Es el cumpleaños de mi hija. Hoy cumple treinta y seis."],["It's my girl's birthday. Thirty-six.","Es el cumpleaños de mi hija. Treinta y seis."]],ask:["daughter","Your daughter is your girl child.","Daughter = hija."],
   nt:"We haven't talked in six years = no hablamos desde hace seis años (presente perfecto: empezó antes y sigue).",
   npc:["...It's my daughter's birthday. June. She lives in Arizona. We haven't talked in six years.","...Es el cumpleaños de mi hija. June. Vive en Arizona. No hablamos desde hace seis años."],opts:[
   O("I'm sorry. What happened between you?","Lo siento. ¿Qué pasó entre ustedes?","ok",{go:"what"}),
   O("Six years is a long road, Walter.","Seis años es un camino largo, Walter.","ok",{go:"what"})]},
  {id:"what",easy:[["I did not go to her wedding. I chose to work that day.","No fui a su boda. Ese día preferí trabajar."],["I missed her wedding. For a load of refrigerators.","Me perdí su boda. Por una carga de refrigeradores."]],ask:["load","A load is what a truck carries.","Load = carga."],
   nt:"Miss (otra vez): I missed her wedding = me perdí su boda; I miss her = la extraño. La misma palabra, el mismo dolor.",
   npc:["I missed her wedding. I was bringing refrigerators to Ohio. I said it was for the money. She said, “Don't call me again.”","Me perdí su boda. Llevaba refrigeradores a Ohio. Dije que era por el dinero. Ella dijo: “No me llames más”."],opts:[
   O("And did you try to call her?","¿Y usted intentó llamarla?","ok",{go:"never"}),
   O("That was a mistake. But it's not the end.","Fue un error. Pero no es el final.","ok",{go:"never"}),
   O("I miss her wedding, too.","Yo también extraño su boda.","bad",{fb:["He missed (se perdió) the wedding. Ask: And did you try to call her?","Él “missed” = se perdió la boda. Pregunta: And did you try to call her?"]})]},
  {id:"never",easy:[["Every birthday I take the phone, but I never call.","Cada cumpleaños tomo el teléfono, pero nunca llamo."],["Every year I dial. Every year I hang up.","Cada año marco. Cada año cuelgo."]],ask:["dial","Dial = press the numbers on the phone.","Dial = marcar."],
   nt:"Dial = marcar. Hang up = colgar. Make the first move = dar el primer paso.",
   npc:["Every year, I dial her number. Every year, I hang up before it rings. I wait for her to call. She waits for me, maybe.","Cada año marco su número. Cada año cuelgo antes de que suene. Espero a que ella llame. Quizás ella me espera a mí."],opts:[
   O("Then somebody has to make the first move. You're the father.","Entonces alguien tiene que dar el primer paso. Usted es el papá.","ok",{go:"say"}),
   O("What do you want to say to her?","¿Qué quiere decirle?","ok",{go:"say"})]},
  {id:"say",easy:[["I do not know what to say. I am not good with words.","No sé qué decir. No soy bueno con las palabras."],["I drive. I don't do words.","Yo manejo. Las palabras no son lo mío."]],ask:["apologize","Say you're sorry.","Apologize = disculparse."],
   nt:"Una buena disculpa: I was wrong + I'm sorry + sin excusas. “I'm sorry, but...” no es una disculpa.",
   npc:["I'm not good with words. What do people say?","No soy bueno con las palabras. ¿Qué dice la gente?"],opts:[
   O("“Happy birthday. I was wrong. I'm sorry. I miss you.”","“Feliz cumpleaños. Me equivoqué. Perdón. Te extraño”.","ok",{go:"write"}),
   O("Just be honest. Four or five words are enough.","Dígale la verdad y ya. Cuatro o cinco palabras bastan.","ok",{go:"write"}),
   O("“I'm sorry, but the refrigerators were important.”","“Perdón, pero los refrigeradores eran importantes”.","bad",{fb:["No “but”! An apology with “but” is an excuse. Say: “I was wrong. I'm sorry. I miss you.”","¡Sin “but”! Una disculpa con “but” es una excusa. Di: “I was wrong. I'm sorry. I miss you.”"]})]},
  {id:"write",nt:"(Walter lo escribe en su mano, con lapicero.) What if she hangs up? = ¿y si cuelga? What if...? = ¿y si...?",
   npc:["(He writes it on his hand.) “I was wrong.” Hmm. Hard words. What if she hangs up?","(Se lo escribe en la mano.) “Me equivoqué”. Mmm. Palabras duras. ¿Y si cuelga?"],opts:[
   O("Then she knows that you called. That's already something.","Entonces sabe que usted llamó. Eso ya es algo.","ok",{go:"ring"}),
   O("I'll stay here with you.","Yo me quedo aquí con usted.","ok",{go:"ring"})]},
  {id:"ring",nt:"(Marca. Suena una vez. Dos. Tres.) Hello? = ¿hola? Voz de niño: “Mom! It's a man, and he's breathing!”",
   npc:["(He dials. One ring. Two. Three. A small voice: “Hello? Who is this?”) ...It's a child. (He covers the phone.) IT'S A CHILD!","(Marca. Suena una vez. Dos. Tres. Una vocecita: “¿Hola? ¿Quién habla?”) ...Es un niño. (Tapa el teléfono.) ¡ES UN NIÑO!"],opts:[
   O("Walter! You're a grandfather! Say something!","¡Walter! ¡Usted es abuelo! ¡Diga algo!","ok",{go:"june"}),
   O("Say: “Hello. I'm Walter. Is your mom there?”","Diga: “Hola. Soy Walter. ¿Está tu mamá?”","ok",{go:"june"})]},
  {id:"june",easy:[["She said: “Dad?” And then: “It is all in the past.”","Dijo: “¿Papá?”. Y luego: “Eso ya quedó atrás”."],["She said it's water under the bridge.","Dijo que es agua pasada."]],ask:["water under the bridge","An old problem that isn't important now.","Water under the bridge = agua pasada."],
   nt:"Water under the bridge = agua pasada (literal: agua debajo del puente). (Hablan cuarenta minutos. Walter usa más palabras que en diez años.)",
   npc:["(Forty minutes later. His eyes are red.) She said, “Dad?” I read my hand to her. She was quiet. Then she said it's water under the bridge. The boy's name is... Walter.","(Cuarenta minutos después. Tiene los ojos rojos.) Dijo: “¿Papá?”. Le leí mi mano. Se quedó callada. Luego dijo que es agua pasada. El niño se llama... Walter."],opts:[
   O("Oh, Walter. (You hug him. He lets you.)","Ay, Walter. (Lo abrazas. Se deja.)","ok",{out:"good",re:["...Hmm. (Then:) Rosa! I need a load to Arizona! Any load! Refrigerators, I don't care!","...Mmm. (Y luego:) ¡Rosa! ¡Necesito una carga a Arizona! ¡La que sea! ¡Refrigeradores, me da igual!"]}),
   O("How far is Arizona in your truck?","¿Qué tan lejos queda Arizona en su camión?","ok",{out:"good",re:["One thousand eight hundred miles. (He starts the engine.) It's nothing.","Mil ochocientas millas. (Enciende el motor.) No es nada."]}),
   O("I'm happy for you. See you tomorrow.","Me alegro por usted. Hasta mañana.","ok",{out:"fair",re:["Not tomorrow. Tomorrow I'll be in New Mexico. ...Thank you, friend.","Mañana no. Mañana voy a estar en Nuevo México. ...Gracias."]})]}]}}},

/* 9 ---------- asking for a raise ---------- */
{id:"w_raise",lv:2,who:["rosa"],cast:["rosa","frank"],help:1,title:["Asking for a raise","Pedir un aumento"],
 sum:["You've worked here for a year. Practice with Rosa first, and then ask Frank for more money. Without shaking!","Llevas un año aquí. Primero practica con Rosa y luego pídele más dinero a Frank. ¡Sin temblar!"],idioms:["extramile","ballcourt"],
 keys:[["Do you have a minute?","¿Tiene un minuto?"],["I'd like to talk about my pay.","Quisiera hablar de mi sueldo."],["I've been here for a year.","Llevo aquí un año."],["I trained two new workers.","Capacité a dos personas nuevas."],["I was thinking of eighteen an hour.","Pensaba en dieciocho la hora."],["Can we talk again in March?","¿Hablamos otra vez en marzo?"]],
 make(c){return{task:["You earn $16 an hour. You're never late (now), you trained two people, and you know every shelf. You want $18.","Ganas $16 la hora. Ya nunca llegas tarde, capacitaste a dos personas y conoces cada estante. Quieres $18."],turns:[
  {easy:[["Today is the day! Are you nervous?","¡Hoy es el día! ¿Siente nervios?"],["Big day! Sweaty hands?","¡Gran día! ¿Manos sudadas?"]],ask:["raise","A raise is more money for the same job.","Raise = aumento de sueldo."],
   nt:"Raise = aumento. I've been here FOR a year = llevo aquí un año (presente perfecto + for; no “I have a year here”).",
   npc:["So, today is the day? You're going to ask Frank for a raise? Practice with me. I'm Frank. (Deep voice.) WHAT DO YOU WANT?","¿Entonces hoy es el día? ¿Le va a pedir un aumento a Frank? Practique conmigo. Yo soy Frank. (Voz grave.) ¿QUÉ QUIERE?"],opts:[
   O("Do you have a minute? I'd like to talk about my pay.","¿Tiene un minuto? Quisiera hablar de mi sueldo.","ok",{go:"why"}),
   O("Ha! You sound just like him! Um... I'd like a raise.","¡Ja! ¡Suena igualito! Eh... quisiera un aumento.","ok",{go:"why"}),
   O("Give me more money.","Deme más dinero.","bad",{fb:["Start softly: Do you have a minute? I'd like to talk about my pay.","Empieza con tacto: Do you have a minute? I'd like to talk about my pay."]})]},
  {id:"why",easy:[["Why should I pay you more? Give me reasons about your work.","¿Por qué le pago más? Deme razones de su trabajo."],["(Frank voice) WHY? Convince me!","(Voz de Frank) ¿POR QUÉ? ¡Convénzame!"]],ask:["go the extra mile","Do more than your job asks.","Go the extra mile = dar más de lo que se pide."],
   nt:"Razones que funcionan: resultados (I trained..., I never miss..., I found...). Las que no: “I need money”, “My rent is high”.",
   npc:["(Frank voice.) WHY? Everybody wants a raise! The cat wants a raise!","(Voz de Frank.) ¿POR QUÉ? ¡Todos quieren un aumento! ¡Hasta el gato!"],opts:[
   O("I've been here for a year, and I trained two new workers.","Llevo un año aquí y capacité a dos personas nuevas.","ok",{go:"num"}),
   O("I always go the extra mile. I found the six lost TVs!","Siempre doy más de lo que se pide. ¡Encontré los seis televisores!","ok",{go:"num"}),
   O("I have one year here.","Tengo un año aquí.","bad",{fb:["Use the present perfect: I've been here for a year.","Va en presente perfecto: I've been here for a year."]})]},
  {id:"num",nt:"Di un número exacto y luego... silencio. Quien habla primero, pierde. Pide un poco más de lo que aceptarías.",
   npc:["(Her own voice.) Good! Now, how much? Say a number. And then close your mouth. That's the secret.","(Con su voz.) ¡Bien! ¿Cuánto? Diga un número. Y después cierre la boca. Ese es el secreto."],opts:[
   O("I was thinking of eighteen dollars an hour.","Pensaba en dieciocho dólares la hora.","ok",{go:"go"}),
   O("Eighteen. (You close your mouth. It's very difficult.)","Dieciocho. (Cierras la boca. Es dificilísimo.)","ok",{go:"go"})]},
  {id:"go",nt:"Good luck = buena suerte. He just had coffee = acaba de tomar café. El momento importa: nunca antes del café.",
   npc:["Perfect! Go now. He just had his coffee, and the Bears won yesterday. There's no better time!","¡Perfecto! Vaya ahora. Acaba de tomar café y ayer ganaron los Bears. ¡No hay mejor momento!"],go:"frank",opts:[O("Okay. Deep breath. I'm going.","Bien. Respiro hondo. Voy."),O("If I don't come back, take my sandwich.","Si no regreso, quédese con mi sándwich.")]},
  {id:"frank",by:"frank",easy:[["Come in. What can I do for you?","Pase. ¿Qué puedo hacer por usted?"],["WHAT?","¿QUÉ?"]],ask:["pay","Pay = the money for your work.","Pay = sueldo, pago."],
   nt:"(Es igualito a la imitación de Rosa. Aguanta la risa.) Mírale a los ojos, habla despacio.",
   npc:["(He looks up from his papers.) WHAT DO YOU WANT?","(Levanta la vista de sus papeles.) ¿QUÉ QUIERE?"],opts:[
   O("Do you have a minute, Frank? I'd like to talk about my pay.","¿Tiene un minuto, Frank? Quisiera hablar de mi sueldo.","ok",{go:"reason"}),
   O("I've been here for a year, and I'd like to ask for a raise.","Llevo un año aquí y quisiera pedir un aumento.","ok",{go:"reason"})]},
  {id:"reason",by:"frank",easy:[["Tell me what you did this year, and the number you want.","Dígame qué hizo este año y qué cifra quiere."],["Okay. Sell me. And how much?","Bien. Convénzame. ¿Y cuánto?"]],ask:["train","Train = teach a person to do a job.","Train = capacitar (y también tren)."],
   nt:"Train (verbo) = capacitar. Junta razón + número en una frase, y calla.",
   npc:["Hmph. A raise. Why, and how much?","Mmf. Un aumento. ¿Por qué y cuánto?"],opts:[
   O("I trained two people, and I haven't been late since May. Eighteen an hour.","Capacité a dos personas y no llego tarde desde mayo. Dieciocho la hora.","ok",{go:"sil"}),
   O("I know every shelf in this building. I was thinking of eighteen.","Conozco cada estante de este edificio. Pensaba en dieciocho.","ok",{go:"sil"}),
   O("Because the cat wants a raise, too.","Porque el gato también quiere un aumento.","bad",{fb:["That joke was for Rosa! Say: I trained two people, and I haven't been late since May. Eighteen an hour.","¡Ese chiste era con Rosa! Di: I trained two people, and I haven't been late since May. Eighteen an hour."]})]},
  {id:"sil",by:"frank",nt:"(Silencio. Tictac, tictac.) ¡No hables! Es la parte más difícil de la negociación en cualquier idioma.",
   npc:["(Silence. Tick, tock, tick, tock. He looks at you. You look at him.)","(Silencio. Tic, tac, tic, tac. Te mira. Lo miras.)"],opts:[
   O("(You say nothing.)","(No dices nada.)","ok",{go:"offer"}),
   O("Or seventeen! Seventeen is fine, too!","¡O diecisiete! ¡Diecisiete también está bien!","ok",{go:"offer17"})]},
  {id:"offer17",by:"frank",nt:"¡Hablaste primero! No pasa nada: aprendiste. Deal = trato. Starting Monday = a partir del lunes.",
   npc:["HA! You talked first! Rosa didn't teach you well. Okay: seventeen now, and eighteen in six months. The ball is in your court.","¡JA! ¡Habló primero! Rosa no le enseñó bien. Bueno: diecisiete ahora y dieciocho en seis meses. La pelota está de su lado."],go:"end",opts:[O("How did you know about Rosa?","¿Cómo supo lo de Rosa?")]},
  {id:"offer",by:"frank",easy:[["I can pay $17.50 now and $18 in three months. You decide.","Puedo pagar $17.50 ahora y $18 en tres meses. Usted decide."],["Seventeen fifty now, eighteen in three months. Ball's in your court.","Diecisiete cincuenta ahora, dieciocho en tres meses. Usted dirá."]],ask:["ball is in your court","Now you must decide.","The ball is in your court = le toca decidir."],
   nt:"The ball is in your court = la pelota está de su lado (viene del tenis). In three months = dentro de tres meses.",
   npc:["...You didn't talk. (He respects that.) Seventeen fifty now. Eighteen in three months. The ball is in your court.","...No habló. (Eso lo respeta.) Diecisiete cincuenta ahora. Dieciocho en tres meses. La pelota está de su lado."],go:"end",opts:[O("Hmm. Let me think for one second... Deal!","Mmm. Déjeme pensar un segundo... ¡Trato hecho!")]},
  {id:"end",by:"frank",nt:"(Frank señala la pared: es delgadísima.) Thin walls = paredes delgadas. She does me better than me = me imita mejor que yo.",
   npc:["(He points at the wall.) Thin walls. I heard the whole practice. Rosa sounds more like me than ME. (He gives you his hand.) You earned it.","(Señala la pared.) Paredes delgadas. Oí toda la práctica. Rosa suena más a mí que YO. (Te da la mano.) Se lo ganó."],opts:[
   O("Thank you, Frank. You won't regret it.","Gracias, Frank. No se va a arrepentir.","ok",{out:"good",re:["I know. That's why I said yes. NOW GO TO WORK! ...And tell Rosa her raise is coming, too.","Lo sé. Por eso dije que sí. ¡AHORA A TRABAJAR! ...Y dígale a Rosa que también viene su aumento."]}),
   O("And the cat?","¿Y el gato?","ok",{out:"good",re:["The cat gets tuna. HE never asked nicely.","Al gato le toca atún. ÉL nunca lo pidió con educación."]}),
   O("Can I have that in writing?","¿Me lo da por escrito?","ok",{out:"fair",re:["(He takes a paper. He moves the sandwich first.) ...You learn too fast.","(Toma un papel. Primero mueve el sándwich.) ...Usted aprende demasiado rápido."]})]}]}}},

/* 10 ---------- the secret sauce ---------- */
{id:"w_bbq",lv:2,who:["darnell"],cast:["darnell","nina","brandon"],help:1,title:["The secret sauce","La salsa secreta"],
 sum:["It's the company barbecue. Darnell wants to sell his sauce, and he needs a name, a price and a brave taster.","Es la parrillada de la empresa. Darnell quiere vender su salsa y necesita un nombre, un precio y alguien valiente que la pruebe."],idioms:["slowsteady","secretsauce"],
 keys:[["It's delicious!","¡Está deliciosa!"],["What's the secret?","¿Cuál es el secreto?"],["How spicy is it?","¿Qué tanto pica?"],["How much are you selling it for?","¿A cuánto la vende?"],["Would you like some more?","¿Quiere más?"],["I'm full.","Ya no puedo más."]],
 make(c){return{task:["Saturday, noon, behind the warehouse. Smoke, music, and Darnell with a big hat. Try the ribs, and help him with his business idea.","Sábado, mediodía, detrás del almacén. Humo, música y Darnell con un sombrero enorme. Prueba las costillas y ayúdalo con su idea de negocio."],turns:[
  {easy:[["Welcome! Take a plate. Do you eat pork?","¡Pase! Tome un plato. ¿Come cerdo?"],["Grab a plate! You eat ribs?","¡Agarre un plato! ¿Come costillas?"]],ask:["ribs","Ribs are meat with long bones.","Ribs = costillas."],
   nt:"Barbecue (BBQ) = parrillada lenta con humo y salsa; grill = asar rápido. Para Darnell, confundirlas es pecado. Grab = agarrar.",
   npc:[c.g[0]+" Grab a plate! Ribs, chicken, or both?",c.g[1]+" ¡Agarre un plato! ¿Costillas, pollo o los dos?"],opts:[
   O("Both, please! It smells amazing.","¡Los dos, por favor! Huele increíble.","ok",{go:"slow"}),
   O("Ribs! Did you grill them?","¡Costillas! ¿Las asó?","ok",{go:"grill"}),
   O("It smells me good.","Me huele bien.","bad",{fb:["Just say: It smells good! Or: It smells amazing.","Se dice sin “me”: It smells good!"]})]},
  {id:"grill",nt:"Low and slow = a fuego bajo y lento: el lema del barbecue. (Darnell se lleva la mano al corazón.)",
   npc:["(He puts his hand on his heart.) GRILL? You grill a hot dog. This is BARBECUE. Nine hours! Low and slow!","(Se lleva la mano al corazón.) ¿ASAR? Se asa un hot dog. Esto es BARBECUE. ¡Nueve horas! ¡Fuego bajo y lento!"],go:"slow",opts:[O("Nine hours?! I'm sorry! I'll never say it again.","¡¿Nueve horas?! ¡Perdón! No lo vuelvo a decir.")]},
  {id:"slow",easy:[["I started at three in the morning. Good food needs time.","Empecé a las tres de la mañana. La buena comida necesita tiempo."],["Up since three a.m. Slow and steady wins the race!","En pie desde las tres. ¡Despacio se llega lejos!"]],ask:["steady","Steady = not fast, not slow, without stopping.","Steady = constante."],
   nt:"Slow and steady wins the race = despacio se llega lejos (de la fábula de la tortuga y la liebre).",
   npc:["I started at three in the morning. Slow and steady wins the race! Now, the important thing. Try the SAUCE.","Empecé a las tres de la mañana. ¡Despacio se llega lejos! Ahora lo importante. Pruebe la SALSA."],opts:[
   O("How spicy is it?","¿Qué tanto pica?","ok",{go:"spicy"}),
   O("(You taste it.) Oh. OH. What's in this?","(La pruebas.) Oh. OH. ¿Qué lleva esto?","ok",{go:"secret"})]},
  {id:"spicy",nt:"Hot = caliente Y picante. Spicy = picante. Mild = suave, que no pica. Medium = regular.",
   npc:["I've got mild, medium, and “Call Your Mother.”","Tengo suave, media y “Llame a su mamá”."],opts:[
   O("Mild, please. My mother is busy.","Suave, por favor. Mi mamá está ocupada.","ok",{go:"secret"}),
   O("“Call Your Mother”! I'm from a spicy country!","¡“Llame a su mamá”! ¡Vengo de un país picante!","ok",{go:"mother"})]},
  {id:"mother",nt:"(Silencio. Una lágrima.) Milk, not water = leche, no agua. Está rica Y duele: así son las buenas salsas.",
   npc:["(You eat. Silence. One tear.) Talk to me. Milk? Do you want milk? Nina, MILK!","(Comes. Silencio. Una lágrima.) Dígame algo. ¿Leche? ¿Quiere leche? ¡Nina, LECHE!"],go:"secret",opts:[O("(In a small voice) ...It's wonderful. What's in it?","(Con un hilito de voz) ...Está maravillosa. ¿Qué lleva?")]},
  {id:"secret",easy:[["I cannot tell you everything. It has coffee in it.","No le puedo contar todo. Lleva café."],["Can't tell ya! ...Okay, coffee. Shh!","¡No le puedo decir! ...Bueno, café. ¡Shh!"]],ask:["secret sauce","The special thing that makes something great.","Secret sauce = ingrediente secreto, la clave."],
   nt:"The secret sauce también se usa en los negocios: “Great service is our secret sauce.”",
   npc:["That's the secret sauce! My grandmother's. I can't tell you... (whisper) coffee. And one more thing. I'll take that one to my grave.","¡Esa es la salsa secreta! De mi abuela. No le puedo contar... (susurro) café. Y otra cosa. Esa me la llevo a la tumba."],opts:[
   O("You should sell this, Darnell! Seriously.","¡Debería vender esto, Darnell! En serio.","ok",{go:"sell"}),
   O("People would pay for this!","¡La gente pagaría por esto!","ok",{go:"sell"}),
   O("I'm going to take it to my bathroom.","Me la llevo al baño.","bad",{fb:["Ha! Better: You should sell this, Darnell!","¡Ja! Mejor: You should sell this, Darnell!"]})]},
  {id:"sell",easy:[["I sell some on weekends. What price is good? What name?","Vendo un poco los fines de semana. ¿Qué precio es bueno? ¿Qué nombre?"],["I do, weekends! But I need a name. And a price.","¡Los fines de semana! Pero necesito un nombre. Y un precio."]],ask:["cost","Cost = the money you spend to make it.","Cost = costo."],
   nt:"Si hacerla cuesta $3 y se vende a $8, la ganancia (profit) es $5. Label = etiqueta. Jar = frasco; bottle = botella.",
   npc:["I sell a few on Saturdays. It costs me three dollars a bottle. How much should I ask? And I need a name!","Vendo unas pocas los sábados. Me cuesta tres dólares la botella. ¿Cuánto pido? ¡Y necesito un nombre!"],opts:[
   O("Eight dollars. You make five on every bottle.","Ocho dólares. Gana cinco por botella.","ok",{go:"name"}),
   O("“Call Your Mother” IS the name! Put it on the label!","¡“Call Your Mother” ES el nombre! ¡Póngalo en la etiqueta!","ok",{go:"name"}),
   O("Two dollars!","¡Dos dólares!","bad",{fb:["It costs him three! He loses money. Say: Eight dollars. You make five on every bottle.","¡Le cuesta tres! Pierde dinero. Di: Eight dollars. You make five on every bottle."]})]},
  {id:"name",by:"brandon",easy:[["I can make a video of people who eat it. Many people will watch.","Puedo hacer un video de gente que la come. Lo va a ver mucha gente."],["Dude, let me film it! Hot sauce videos go viral!","¡Oye, déjame grabarlo! ¡Los videos de picante se hacen virales!"]],ask:["go viral","Go viral = millions of people watch it online.","Go viral = hacerse viral."],
   nt:"(Brandon levanta su teléfono: ¡por fin sirve transmitir!) Film = grabar. Go viral = hacerse viral.",
   npc:["Yo! I filmed your face when you ate it! It's already online! Four thousand people are watching you cry! They want the sauce!","¡Ey! ¡Grabé su cara cuando la comió! ¡Ya está en internet! ¡Cuatro mil personas le ven llorar! ¡Quieren la salsa!"],opts:[
   O("My FACE?! ...Four thousand? Do I look good?","¡¿Mi CARA?! ...¿Cuatro mil? ¿Salgo bien?","ok",{go:"end"}),
   O("Brandon, you're a genius! Put the price: eight dollars!","¡Brandon, eres un genio! ¡Pon el precio: ocho dólares!","ok",{go:"end"})]},
  {id:"end",by:"darnell",nt:"Business partner = socio de negocio. Permit = permiso: para vender comida, cada estado pide el suyo. Nina ya trae el formulario.",
   npc:["Eighty orders?! In ten minutes?! (Nina comes with a paper: “You need a food permit. I already filled out page one.”) I love this team! Who wants more ribs?","¡¿Ochenta pedidos?! ¡¿En diez minutos?! (Nina llega con un papel: “Necesita un permiso de alimentos. Ya llené la página uno”.) ¡Amo a este equipo! ¿Quién quiere más costillas?"],opts:[
   O("Me! And a bottle of “mild” for my mother.","¡Yo! Y una botella de la suave para mi mamá.","ok",{out:"good",re:["For her, it's free! She's on the label, in a way.","¡Para ella es gratis! De cierta forma, está en la etiqueta."]}),
   O("Slow and steady, Darnell. First, the permit!","Despacio, Darnell. ¡Primero el permiso!","ok",{out:"good",re:["(Nina nods, very proud.) An ounce of prevention! ...And a pound of ribs!","(Nina asiente con orgullo.) ¡Más vale prevenir! ...¡Y una libra de costillas!"]}),
   O("I'm full. I can't feel my mouth.","Ya no puedo más. No siento la boca.","ok",{out:"fair",re:["Ha! It comes back on Monday. Usually.","¡Ja! Regresa el lunes. Normalmente."]})]}]}}}
];
SH_STORES.warehouse={name:"Villa Alta Warehouse",place:"the warehouse",back:"placeMenu",cast:["frank","nina","rosa","darnell","brandon","walter"],sit:SH_WAREHOUSE,list:()=>SH_WAREHOUSE,
 intro:["Welcome to the warehouse! Learn the safety rules, call in sick, ask for a raise... and put on your helmet.","¡Al almacén! Aprende las reglas de seguridad, avisa que no puedes ir, pide un aumento... y ponte el casco."]};
