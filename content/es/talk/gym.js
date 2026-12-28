/* English at Home · content (help language: Spanish) · Talk to the people · town · gym (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 chloe:{name:"Chloe Bennett",short:"Chloe",job:"Front desk",rate:1.08,pitch:1.25,f:1},
 jake:{name:"Jake Morrison",short:"Jake",job:"Owner",rate:1.05,pitch:.9},
 lexi:{name:"Lexi Rivera",short:"Lexi",job:"Zumba and yoga",rate:1.08,pitch:1.15,f:1},
 andre:{name:"Andre Thomas",short:"Andre",job:"Personal trainer",rate:1.05,pitch:.85},
 kyle:{name:"Kyle Kowalski",short:"Kyle",job:"Running coach",rate:.95,pitch:1}});
Object.assign(SH_GREET,{
 chloe:{happy:["Hi! Welcome to the gym!","¡Hola! ¡Qué gusto verle en el gimnasio!"],busy:["Hi! One second, the phone, the door, the towels... okay, hi!","¡Hola! Un segundo: el teléfono, la puerta, las toallas... listo, ¡hola!"],tired:["Hi! Sorry, I had an anatomy test this morning.","¡Hola! Perdón, hoy tuve examen de anatomía."]},
 jake:{happy:["Hey, champ! Good to see you!","¡Hola! ¡Qué gusto verle!"],busy:["Hey! Catch! ...Sorry. It's just a towel.","¡Hola! ¡Atrape! ...Perdón. Es solo una toalla."],tired:["Hey! The baby comes in a month. I'm practicing not sleeping.","¡Hola! El bebé llega en un mes. Estoy practicando no dormir."]},
 lexi:{happy:["Hola, hola! Ready to move?","¡Hola, hola! ¿A moverse?"],busy:["Hola! Help me with the speaker, please!","¡Hola! ¡Ayúdeme con la bocina, por favor!"],tired:["Hola! Three classes today. My feet are asking for a divorce.","¡Hola! Hoy llevo tres clases. Mis pies piden el divorcio."]},
 andre:{happy:["What's up! Looking good!","¿Qué tal? ¡Qué bien se le ve!"],busy:["What's up! Nine more... ten! Okay, I'm yours.","¿Qué tal? Nueve... ¡diez! Listo, le escucho."],tired:["What's up. It's leg day. Don't ask me to walk.","¿Qué tal? Hoy tocaron piernas. No me pida caminar."]},
 kyle:{happy:["Oh, hi. Nice day for a run.","Ah, hola. Buen día para correr."],busy:["Hi. Two more minutes on the clock.","Hola. Faltan dos minutos en el reloj."],tired:["Hi. I ran eighteen miles. I'm fine. Can I sit down?","Hola. Corrí dieciocho millas. Estoy bien. ¿Me puedo sentar?"]}});
Object.assign(SH_RUDE,{
 chloe:["Oh. I'm smiling, but that hurt.","Uy. Sigo sonriendo, pero eso dolió."],
 jake:["Hey, hey. In my gym, we respect everybody.","Ey, ey. En mi gimnasio se respeta a todos."],
 lexi:["Ay, no! Bad energy! Breathe, and try again.","¡Ay, no! ¡Mala energía! Respire y otra vez."],
 andre:["Whoa. Do ten squats and say it nicely.","Epa. Haga diez sentadillas y dígalo bonito."],
 kyle:["...Okay. I'm going to look at my shoes now.","...Bueno. Voy a mirarme los zapatos."]});
/* Frank also works in warehouse.js; this only covers the case when that file isn't loaded. */
SH_CAST.frank=SH_CAST.frank||{name:"Frank Kowalski",short:"Frank",job:"Manager",rate:1.02,pitch:.75};
SH_GREET.frank=SH_GREET.frank||{happy:["Morning! Come in, come in!","¡Buenas! ¡Pase, pase!"],busy:["Yeah? Talk fast, I've got two trucks waiting!","¿Sí? ¡Hable rápido, tengo dos camiones esperando!"],tired:["Hey. What a day.","Hola. Qué día."]};
SH_RUDE.frank=SH_RUDE.frank||["HEY! I'm the only one who shouts here!","¡EH! ¡Aquí solo grito yo!"];
Object.assign(SH_ID,{
 nostrings:["No strings attached","With no hidden conditions.","It's a free week, no strings attached.","Sin compromiso, sin letra chica."],
 getshape:["Get in shape","Make your body strong and healthy.","I walk every morning to get in shape.","Ponerse en forma."],
 nopain:["No pain, no gain","You must work hard to get results.","My legs hurt, but no pain, no gain!","El que quiere azul celeste, que le cueste."],
 warmup:["Warm up","Move softly before you exercise.","Warm up for five minutes before you run.","Calentar antes del ejercicio."],
 leftfeet:["Have two left feet","Dance very badly.","I love music, but I have two left feet.","Tener dos pies izquierdos, bailar fatal."],
 goflow:["Go with the flow","Relax and accept what happens.","We have no plan for Sunday. Let's go with the flow.","Dejarse llevar."],
 listenbody:["Listen to your body","Stop or rest when your body needs it.","If your back hurts, stop. Listen to your body.","Escuchar a su cuerpo."],
 bendback:["Bend over backwards","Try very hard to help somebody.","My neighbor bent over backwards to find us an apartment.","Desvivirse por ayudar."],
 youeat:["You are what you eat","Good food makes a healthy body.","Eat your vegetables. You are what you eat!","Somos lo que comemos."],
 fallwagon:["Fall off the wagon","Go back to a bad habit.","I didn't eat sugar for a month, but I fell off the wagon at the party.","Recaer, romper la dieta."],
 pushluck:["Push your luck","Take one risk too many.","You already got a discount. Don't push your luck!","Tentar a la suerte."],
 backfeet:["Back on your feet","Healthy or okay again after a problem.","Rest this week, and you'll be back on your feet soon.","Recuperarse, volver a estar bien."],
 marathon:["It's a marathon, not a sprint","It takes a long time, so go slowly.","Learning English is a marathon, not a sprint.","Es de resistencia, no de velocidad."],
 secondwind:["Get a second wind","Have new energy when you were tired.","At ten p.m. I got a second wind and cleaned the kitchen.","Agarrar un segundo aire."],
 throwtowel:["Throw in the towel","Stop trying, give up.","The test is hard, but don't throw in the towel!","Tirar la toalla."],
 onhold:["Put on hold","Stop something for some time.","We put our trip on hold until summer.","Dejar en pausa."],
 breakice:["Break the ice","Start talking with a person when it's difficult.","He told a joke to break the ice.","Romper el hielo."],
 bloodwater:["Blood is thicker than water","Family is stronger than other things.","They argue a lot, but blood is thicker than water.","La sangre llama."],
 drawblank:["Draw a blank","Not remember something at all.","She asked for my zip code, and I drew a blank.","Quedarse en blanco."],
 jumphoops:["Jump through hoops","Do many difficult things to get something.","I had to jump through hoops to get my license.","Pasar por mil trámites."]});
const SH_GYM=[
/* 1 ---------- the membership ---------- */
{id:"g_join",lv:2,who:["chloe"],cast:["chloe"],help:1,title:["Joining the gym","Inscribirse en el gimnasio"],
 sum:["You want to join, but you don't want surprises. Ask about the price, the contract and the famous “small print.”","Quieres inscribirte, pero sin sorpresas. Pregunta por el precio, el contrato y la famosa letra chica."],idioms:["nostrings","getshape"],
 keys:[["I'd like to join the gym.","Quisiera inscribirme en el gimnasio."],["How much is it a month?","¿Cuánto cuesta al mes?"],["Is there a contract?","¿Hay contrato?"],["Can I cancel anytime?","¿Puedo cancelar cuando quiera?"],["Are there any other fees?","¿Hay otros cargos?"],["Can I try it first?","¿Puedo probar primero?"]],
 make(c){return{task:["You have $35 a month for the gym. Find the right plan, and ask every question before you sign.","Tienes $35 al mes para el gimnasio. Encuentra el plan correcto y pregunta todo antes de firmar."],turns:[
  {easy:[["Do you want to become a member?","¿Quiere hacerse miembro?"],["You wanna join?","¿Se inscribe?"]],ask:["join","Join = become a member.","Join = inscribirse, unirse."],
   nt:"Join the gym (sin “to”) = inscribirse. Membership = membresía. Member = miembro. Gym se dice “yim”.",
   npc:[c.g[0]+" Are you a member, or is this your first time?",c.g[1]+" ¿Tiene membresía o es su primera vez?"],opts:[
   O("It's my first time. I'd like to join.","Es mi primera vez. Quisiera inscribirme.","ok",{go:"goal"}),
   O("Hi! I'm just looking. How much is it a month?","¡Hola! Solo estoy viendo. ¿Cuánto cuesta al mes?","ok",{go:"goal"}),
   O("I want to inscribe me.","Quiero inscribirme.","bad",{fb:["To inscribe is to write on stone! Say: I'd like to join.","Inscribe es grabar en piedra. Di: I'd like to join."]})]},
  {id:"goal",easy:[["Why do you want to exercise?","¿Por qué quiere hacer ejercicio?"],["What's your goal?","¿Cuál es su meta?"]],ask:["goal","What you want to do or get.","Goal = meta (y también gol)."],
   nt:"Goal = meta. Lose weight = bajar de peso; get stronger = ponerse fuerte; get in shape = ponerse en forma.",
   npc:["Great! And what's your goal?","¡Genial! ¿Y cuál es su meta?"],opts:[
   O("I want to get in shape. The stairs are winning.","Quiero ponerme en forma. Me ganan las escaleras.","ok",{go:"plans"}),
   O("I want to have more energy and sleep better.","Quiero tener más energía y dormir mejor.","ok",{go:"plans"}),
   O("I want to lose my weight. I can't find it.","Quiero perder mi peso. No lo encuentro.","bad",{fb:["Ha! Without “my”: I want to lose weight. Or: I want to get in shape.","¡Ja! Sin “my”: I want to lose weight. O bien: I want to get in shape."]})]},
  {id:"plans",easy:[["We have two plans. One is $25 a month. One is $40 a month with classes.","Hay dos planes. Uno cuesta $25 al mes. Otro cuesta $40 e incluye clases."],["Basic's twenty-five, Plus is forty, with classes.","El básico, veinticinco; el Plus, cuarenta, con clases."]],ask:["plan","A plan is one of the choices you can buy.","Plan = plan, paquete."],
   nt:"A month = al mes. $9.99 = nine ninety-nine. Per = por: per month, per class.",
   npc:["The stairs always win! We have two plans. Basic is $25 a month. Plus is $40, with all the classes.","¡Las escaleras siempre ganan! Hay dos planes. El Basic cuesta $25 al mes. El Plus, $40 con todas las clases."],opts:[
   O("Basic is better for me. Are there any other fees?","Me conviene el Basic. ¿Hay otros cargos?","ok",{go:"fees"}),
   O("Forty is too much. Can I pay for one class?","Cuarenta es mucho. ¿Puedo pagar una sola clase?","ok",{go:"one"})]},
  {id:"one",nt:"Drop-in = pagar una sola clase, sin membresía. The first one is free = la primera es gratis. Drop in = pasar sin cita.",
   npc:["Of course! It's called a “drop-in.” Eight dollars a class. And the first one is free!","¡Claro! Se llama “drop-in”. Ocho dólares la clase. ¡Y la primera es gratis!"],go:"fees",opts:[O("Perfect! Then Basic, and one class sometimes. Any other fees?","¡Perfecto! Entonces el Basic y de vez en cuando una clase. ¿Otros cargos?")]},
  {id:"fees",easy:[["Yes. You pay $30 one time, and $39 every year.","Sí. Paga $30 una vez y $39 cada año."],["Yeah... thirty to start, and thirty-nine a year.","Sí... treinta para empezar y treinta y nueve al año."]],ask:["fee","A fee is money you pay for a service.","Fee = cargo, cuota."],
   nt:"Muchos gimnasios cobran enrollment fee (inscripción) y annual fee (cargo anual). Casi nunca lo dicen si no preguntas.",
   npc:["Oh! Good question. Nobody asks that! Thirty dollars to start, and thirty-nine every January.","¡Uy! Buena pregunta. ¡Nadie la hace! Treinta dólares para empezar y treinta y nueve cada enero."],opts:[
   O("Hmm. Can you waive the thirty dollars?","Mmm. ¿Me puede perdonar los treinta dólares?","ok",{go:"waive"}),
   O("Thank you for telling me. Is there a contract?","Gracias por decírmelo. ¿Hay contrato?","ok",{go:"contract"}),
   O("Thirty dollars?! That's a robbery!","¿Treinta dólares? ¡Es un robo!","rude",{go:"contract"})]},
  {id:"waive",nt:"Waive a fee = no cobrar un cargo. Suena igual que wave (saludar con la mano). Pregúntalo siempre: funciona más de lo que crees.",
   npc:["(She looks left. She looks right.) It's the end of the month, and I need one more member. ...What thirty dollars?","(Mira a la izquierda. Mira a la derecha.) Es fin de mes y me falta un miembro. ...¿Cuáles treinta dólares?"],go:"contract",opts:[O("Thank you, Chloe! And is there a contract?","¡Gracias, Chloe! ¿Y hay contrato?")]},
  {id:"contract",easy:[["No. You pay every month. You can stop when you want.","No. Paga cada mes. Puede parar cuando quiera."],["Nope! Month to month. No strings attached!","¡No! De mes a mes. ¡Sin compromiso!"]],ask:["no strings attached","Without hidden conditions.","No strings attached = sin compromiso."],
   nt:"Month to month = de mes a mes, sin plazo fijo. No strings attached = sin compromiso (literal: sin hilos atados).",
   npc:["It's month to month. No strings attached! You only have to tell us thirty days before you leave.","Es de mes a mes. ¡Sin compromiso! Solo tiene que avisarnos treinta días antes de irse."],opts:[
   O("Thirty days before? That's one string, Chloe!","¿Treinta días antes? ¡Eso ya es un compromiso, Chloe!","ok",{go:"sign"}),
   O("Is it written here? Can I read it first?","¿Está escrito aquí? ¿Lo puedo leer primero?","ok",{go:"sign"})]},
  {id:"sign",nt:"Small print / fine print = letra chica. Sign here = firme aquí. En EE. UU. es normal pedir una copia de lo que firmas.",
   npc:["(She laughs.) True! One small string. It's here, in the small print. Take your time, and then sign here.","(Se ríe.) ¡Cierto! Uno chiquito. Está aquí, en la letra chica. Lea con calma y firme aquí."],opts:[
   O("Everything is clear. Can I have a copy, please?","Todo está claro. ¿Me da una copia, por favor?","ok",{out:"good",re:["Of course! Here's your card, and here's a towel. The towel is free. No strings... except the little ones.","¡Claro! Aquí está su tarjeta y una toalla. La toalla es gratis. Sin hilos... salvo los que cuelgan."]}),
   O("Can I try it for one day first?","¿Puedo probar un día primero?","ok",{out:"good",re:["Smart! Here's a free pass. Just one thing: don't start with Andre. You need to walk tomorrow.","¡Bien pensado! Aquí tiene un pase gratis. Solo una cosa: no empiece con Andre. Mañana hay que caminar."]}),
   O("I'll sign without reading. I'm tired.","Firmo sin leer. Tengo sueño.","ok",{out:"fair",re:["(She takes the pen away.) Nope! Read it. My mom would kill me if I let you do that.","(Le quita el lapicero.) ¡No! Léalo. Mi mamá me mata si le dejo hacer eso."]})]}]}}},

/* 2 ---------- the first day ---------- */
{id:"g_tour",lv:2,who:["jake"],cast:["jake"],help:1,title:["First day with the machines","Primer día con las máquinas"],
 sum:["There are twenty machines, and they all look like space ships. Jake shows you how they work.","Hay veinte máquinas y todas parecen naves espaciales. Jake te enseña cómo funcionan."],idioms:["nopain","warmup"],
 keys:[["How does this machine work?","¿Cómo funciona esta máquina?"],["Am I doing it right?","¿Lo estoy haciendo bien?"],["It's too heavy.","Está muy pesado."],["How many times?","¿Cuántas veces?"],["Are you using this?","¿Está usando esto?"],["Pull, push, lift, hold.","Jale, empuje, levante, aguante."]],
 make(c){return{task:["You're in front of a big black machine. You don't know if it's for legs, arms, or going to the moon. Ask Jake.","Tienes delante una máquina negra enorme. No sabes si es para piernas, para brazos o para ir a la luna. Pregúntale a Jake."],turns:[
  {easy:[["Do you need help with that machine?","¿Necesita ayuda con esa máquina?"],["You good there?","¿Todo bien ahí?"]],ask:["machine","A thing with parts that does work.","Machine = máquina (se dice “mashín”)."],
   nt:"How does it work? = ¿cómo funciona? (no “How it works?”). Machine se pronuncia “mashín”.",
   npc:[c.g[0]+" You've been looking at that machine for ten minutes. It doesn't bite!",c.g[1]+" Lleva diez minutos mirando esa máquina. ¡No muerde!"],opts:[
   O("How does it work?","¿Cómo funciona?","ok",{go:"warm"}),
   O("Is it for legs, for arms, or for the moon?","¿Es para piernas, para brazos o para la luna?","ok",{go:"warm"}),
   O("How it works?","¿Cómo funciona?","bad",{fb:["In a question you need “does”: How does it work?","En la pregunta falta “does”: How does it work?"]})]},
  {id:"warm",easy:[["First, walk for five minutes. Prepare your body.","Primero camine cinco minutos. Prepare el cuerpo."],["Whoa! Warm up first!","¡Epa! ¡Primero a calentar!"]],ask:["warm up","Move softly before you exercise.","Warm up = calentar."],
   nt:"Warm up = calentar. Treadmill = cinta de correr (se dice “trédmil”). Stretch = estirar.",
   npc:["Legs! But first, warm up. Five minutes on the treadmill. I didn't warm up in 2015, and my knee still sends me letters.","¡Piernas! Pero primero, a calentar. Cinco minutos en la cinta. En 2015 no calenté y mi rodilla todavía me manda cartas."],opts:[
   O("Your knee? What happened?","¿Su rodilla? ¿Qué le pasó?","ok",{go:"knee"}),
   O("Okay! How do I start the treadmill?","¡Bien! ¿Cómo enciendo la cinta?","ok",{go:"tread"})]},
  {id:"knee",nt:"Knee: la k no suena, “nii”. Football = fútbol americano. Career = carrera profesional; race = carrera de correr.",
   npc:["Football. College team, last game, cold night. One bad step, and my career was over. So I opened a gym!","Fútbol americano. Equipo de la universidad, último partido, noche fría. Un mal paso y se acabó mi carrera. ¡Así que abrí un gimnasio!"],go:"tread",opts:[O("I'm sorry. But it's a great gym! How do I start the treadmill?","Lo siento. ¡Pero es un gran gimnasio! ¿Cómo enciendo la cinta?")]},
  {id:"tread",easy:[["Press the green button. The red one stops it.","Oprima el botón verde. El rojo la detiene."],["Green's go, red's stop.","Verde, arranca; rojo, para."]],ask:["press","Press = push with your finger.","Press = oprimir."],
   nt:"OJO: la velocidad está en MILLAS por hora. 3 mph = caminar (unos 5 km/h). 8 mph = ¡casi 13 km/h, volando!",
   npc:["Green button to start, red button to stop. How fast? It's in miles!","Botón verde para empezar, rojo para parar. ¿A qué velocidad? ¡Está en millas!"],opts:[
   O("Three, please. I want to walk.","Tres, por favor. Quiero caminar.","ok",{go:"leg"}),
   O("Ten! I walk ten kilometers an hour!","¡Diez! ¡Yo camino a diez kilómetros por hora!","bad",{fb:["Ten MILES an hour is sixteen kilometers. You'd fly to the wall! Say: Three, please. I want to walk.","Diez MILLAS por hora son dieciséis kilómetros. ¡Saldrías volando! Di: Three, please. I want to walk."]}),
   O("Slowly, please! Where's the red button again?","¡Despacio, por favor! ¿Dónde estaba el botón rojo?","ok",{go:"leg"})]},
  {id:"leg",easy:[["Sit here. Push with your feet. How much weight do you want?","Siéntese aquí. Empuje con los pies. ¿Cuánto peso quiere?"],["Sit, push. How much weight?","Siéntese, empuje. ¿Cuánto peso?"]],ask:["weight","How heavy something is.","Weight = peso (se dice “ueit”)."],
   nt:"Pounds (lb) = libras. 1 kg = 2.2 lb. 50 libras son unos 23 kilos. Weight suena igual que wait.",
   npc:["Good! Now, sit here and push with your feet. We start with fifty pounds. Too light? Too heavy?","¡Bien! Ahora siéntese y empuje con los pies. Empezamos con cincuenta libras. ¿Muy ligero? ¿Muy pesado?"],opts:[
   O("It's okay. Am I doing it right?","Está bien. ¿Lo estoy haciendo bien?","ok",{go:"reps"}),
   O("It's too heavy. Can we take off ten?","Está muy pesado. ¿Le quitamos diez?","ok",{go:"reps"}),
   O("Give me two hundred! I'm very strong!","¡Deme doscientas! ¡Tengo mucha fuerza!","ok",{go:"ego"})]},
  {id:"ego",nt:"Leave your ego at the door = deje el ego en la puerta. Es la regla número uno de cualquier gimnasio.",
   npc:["(He points at the wall. There's a sign: “LEAVE YOUR EGO AT THE DOOR.”) I paid forty dollars for that sign. Fifty pounds!","(Señala la pared. Hay un letrero: “DEJE SU EGO EN LA PUERTA”.) Ese letrero me costó cuarenta dólares. ¡Cincuenta libras!"],go:"reps",opts:[O("(You push. Your face turns red.) ...Fifty is perfect.","(Empujas. Te pones como un tomate.) ...Cincuenta está perfecto.")]},
  {id:"reps",easy:[["Do it ten times. Rest. Then two more times.","Hágalo diez veces. Descanse. Luego dos veces más."],["Three sets of ten!","¡Tres series de diez!"]],ask:["set","A set is a group of repetitions.","Set = serie."],
   nt:"Reps = repeticiones; sets = series. Three sets of ten = tres series de diez. Breathe (respire) se dice “briid”; breath (aliento), “bred”.",
   npc:["Beautiful! Back straight. Three sets of ten. And breathe! People forget to breathe.","¡Hermoso! Espalda recta. Tres series de diez. ¡Y respire! La gente se olvida de respirar."],opts:[
   O("...eight... nine... ten! My legs are shaking!","...ocho... nueve... ¡diez! ¡Me tiemblan las piernas!","ok",{go:"man"}),
   O("How long do I rest between sets?","¿Cuánto descanso entre series?","ok",{go:"man"})]},
  {id:"man",nt:"Reglas no escritas: limpiar la máquina (wipe it down), no acaparar, y preguntar “Are you using this?”.",
   npc:["Rest one minute. No pain, no gain... but only good pain, okay? If something is sharp, STOP. And one gym rule: what do you do when you finish?","Descanse un minuto. El que quiere azul celeste, que le cueste... pero solo el dolor bueno, ¿eh? Si algo le punza, PARE. Y una regla del gimnasio: ¿qué se hace al terminar?"],opts:[
   O("I wipe the machine with my towel.","Limpio la máquina con mi toalla.","ok",{go:"end"}),
   O("I put everything back in its place.","Pongo todo en su lugar.","ok",{go:"end"}),
   O("I sleep on it.","Me duermo en ella.","bad",{fb:["That's Brandon's plan! Say: I wipe the machine with my towel.","¡Ese es el plan de Brandon! Di: I wipe the machine with my towel."]})]},
  {id:"end",nt:"Sore = adolorido por el ejercicio (dolor bueno). Pain = dolor. “I'm sore” se dice con orgullo.",
   npc:["Perfect! You're officially one of us. Tomorrow you'll be sore. The stairs will laugh at you. When are you coming back?","¡Perfecto! Ya es oficialmente de los nuestros. Mañana le va a doler todo. Las escaleras se van a reír. ¿Cuándo regresa?"],opts:[
   O("On Wednesday. If I can walk!","El miércoles. ¡Si puedo caminar!","ok",{out:"good",re:["Ha! Wednesday! And if you can't walk, roll. The door is wide.","¡Ja! ¡El miércoles! Y si no puede caminar, ruede. La puerta es ancha."]}),
   O("In two days. Thank you, Jake. Good luck with the baby!","En dos días. Gracias, Jake. ¡Suerte con el bebé!","ok",{out:"good",re:["Thanks! I can lift three hundred pounds. The baby is seven, and I'm terrified.","¡Gracias! Levanto trescientas libras. El bebé pesa siete y tengo pánico."]}),
   O("Next year.","El próximo año.","ok",{out:"fair",re:["(He throws you a towel.) That's what January people say. See you Wednesday!","(Le lanza una toalla.) Eso dice la gente de enero. ¡Nos vemos el miércoles!"]})]}]}}},

/* 3 ---------- zumba ---------- */
{id:"g_zumba",lv:2,who:["lexi"],cast:["lexi"],help:1,title:["Two left feet","Dos pies izquierdos"],
 sum:["It's your first Zumba class, and everybody else knows the steps. Follow Lexi, and survive the big turn.","Es tu primera clase de Zumba y todos los demás se saben los pasos. Sigue a Lexi y sobrevive a la vuelta."],idioms:["leftfeet","goflow"],
 keys:[["It's my first class.","Es mi primera clase."],["I can't dance.","No sé bailar."],["Can you go slower?","¿Puede ir más despacio?"],["To the left, to the right.","A la izquierda, a la derecha."],["Step, clap, turn around.","Paso, palmada, vuelta."],["I need some water.","Necesito agua."]],
 make(c){return{task:["Class starts in two minutes. There are twenty people, a big mirror and very loud music. Say hello to Lexi.","La clase empieza en dos minutos. Hay veinte personas, un espejo enorme y música a todo volumen. Saluda a Lexi."],turns:[
  {easy:[["Welcome! Is it your first time?","¡Pase! ¿Es su primera vez?"],["New face! First time?","¡Cara nueva! ¿Primera vez?"]],ask:["class","A group that learns or exercises together.","Class = clase."],
   nt:"Lexi es de Puerto Rico. “Hola” es español, pero en clase habla inglés: todos los pasos van en inglés.",
   npc:[c.g[0]+" I don't know your face! Is it your first class?",c.g[1]+" ¡No conozco esa cara! ¿Es su primera clase?"],opts:[
   O("Yes! And I have to tell you: I can't dance.","¡Sí! Y le aviso: no sé bailar.","ok",{go:"feet"}),
   O("Yes. Can I stand in the back, please?","Sí. ¿Me puedo poner atrás, por favor?","ok",{go:"back"}),
   O("I don't know to dance.","No sé bailar.","bad",{fb:["For skills, use “can”: I can't dance.","Las habilidades van con “can”: I can't dance."]})]},
  {id:"back",nt:"Truco: atrás no ves a la profesora, y en la vuelta (turn around) ¡quedas de PRIMERA fila! Mejor en medio.",
   npc:["Ha! Everybody wants the back! But when we turn around, the back is the FRONT. The middle is safer.","¡Ja! ¡Todos quieren ir atrás! Pero cuando damos la vuelta, atrás es ADELANTE. En medio es más seguro."],go:"feet",opts:[O("Oh no. The middle, then! I really can't dance.","Ay, no. ¡En medio, entonces! De verdad no sé bailar.")]},
  {id:"feet",easy:[["That is not a problem. Many people here dance badly.","No hay problema. Mucha gente aquí baila mal."],["Two left feet? Join the club!","¿Dos pies izquierdos? ¡Ya somos varios!"]],ask:["two left feet","You have two left feet = you dance badly.","Two left feet = bailar fatal."],
   nt:"One foot, two feet (plural irregular). Join the club! = ¡ya somos dos!",
   npc:["Two left feet? Jake has two left feet and a bad knee, and he comes every Tuesday! Do you know left and right?","¿Dos pies izquierdos? Jake tiene dos pies izquierdos y una rodilla mala, ¡y viene todos los martes! ¿Se sabe izquierda y derecha?"],opts:[
   O("Yes! Left... and right. I think.","¡Sí! Izquierda... y derecha. Creo.","ok",{go:"start"}),
   O("In my language, yes. In English, with music... we'll see.","En mi idioma, sí. En inglés y con música... ya veremos.","ok",{go:"start"})]},
  {id:"start",easy:[["Two steps to the left. Two steps to the right. Clap your hands.","Dos pasos a la izquierda. Dos a la derecha. Aplauda."],["Left, left! Right, right! Clap!","¡Izquierda, izquierda! ¡Derecha, derecha! ¡Palmada!"]],ask:["clap","Hit your hands together to make a sound.","Clap = aplaudir, dar una palmada."],
   nt:"Step = paso; clap = palmada; turn around = dar la vuelta; jump = saltar; shake it = ¡muévelo!",
   npc:["(MUSIC!) Five, six, seven, eight! Left, left! Right, right! CLAP!","(¡MÚSICA!) ¡Cinco, seis, siete, ocho! ¡Izquierda, izquierda! ¡Derecha, derecha! ¡PALMADA!"],opts:[
   O("(Left, left, right... clap! You did it!)","(Izquierda, izquierda, derecha... ¡palmada! ¡Te salió!)","ok",{go:"turn"}),
   O("(You go left. Everybody goes right.) Sorry! Sorry!","(Vas a la izquierda. Todos van a la derecha.) ¡Perdón! ¡Perdón!","ok",{go:"crash"})]},
  {id:"crash",nt:"Bump into = chocar con alguien. “Sorry!” y “Excuse me!” bastan. En Zumba nadie se enoja.",
   npc:["Beautiful! That's called “freestyle”! Everybody, follow our new friend!","¡Precioso! ¡Eso se llama “estilo libre”! ¡Todos, sigan a la cara nueva!"],go:"turn",opts:[O("No, no! Don't follow me! I'm lost!","¡No, no! ¡No me sigan! ¡No sé dónde estoy!")]},
  {id:"turn",easy:[["Now turn around, slowly. Do not worry. Move how you want.","Ahora dé la vuelta, despacio. No se preocupe. Muévase como quiera."],["Turn around! Go with the flow!","¡Media vuelta! ¡Déjese llevar!"]],ask:["go with the flow","Relax and follow what happens.","Go with the flow = dejarse llevar."],
   nt:"Go with the flow = dejarse llevar (flow = corriente del río). Turn around = dé la vuelta; turn off = apagar.",
   npc:["Now... TURN AROUND! Don't think! Go with the flow!","Y ahora... ¡MEDIA VUELTA! ¡No piense! ¡Déjese llevar!"],opts:[
   O("I'm flowing! I'm flowing! Where's the wall?","¡Me dejo llevar! ¡Me dejo llevar! ¿Dónde está la pared?","ok",{go:"water"}),
   O("Can you go slower, please?","¿Puede ir más despacio, por favor?","ok",{go:"slow"}),
   O("Turn off!","¡Apagar!","bad",{fb:["“Turn off” is for the lights! The step is: Turn around. Ask: Can you go slower, please?","¡“Turn off” es para la luz! El paso es turn around. Pide: Can you go slower, please?"]})]},
  {id:"slow",nt:"Slower = más despacio. Again from the top = otra vez desde el principio. Pedirlo ayuda a los demás que no se atreven.",
   npc:["Of course! Everybody, slower! From the top! (Six people say, “Thank you!”)","¡Claro! ¡Todos, más despacio! ¡Desde el principio! (Seis personas dicen: “¡Gracias!”)"],go:"water",opts:[O("Left, right, turn... I'm DANCING! Look at me!","Izquierda, derecha, vuelta... ¡estoy BAILANDO! ¡Míreme!")]},
  {id:"water",easy:[["Stop for a moment. Drink water. How do you feel?","Pare un momento. Tome agua. ¿Cómo se siente?"],["Water break! Still alive?","¡Pausa para agua! ¿Sigue con vida?"]],ask:["break","A break is a short rest.","Break = pausa, descanso."],
   nt:"Out of breath = sin aliento. Dizzy = con mareo. Si te mareas, dilo: “I feel dizzy”. Nadie se va a reír.",
   npc:["Water break! How do you feel?","¡Pausa para agua! ¿Cómo se siente?"],opts:[
   O("I'm out of breath, but I'm happy!","Me falta el aire, ¡pero qué felicidad!","ok",{go:"end"}),
   O("I feel a little dizzy. I need to sit down.","Me mareé un poco. Necesito sentarme.","ok",{go:"dizzy"}),
   O("I'm constipated of dancing.","Me constipé de bailar.","bad",{fb:["Constipated is about the bathroom! Say: I'm out of breath.","¡Constipated es de ir al baño! Di: I'm out of breath."]})]},
  {id:"dizzy",nt:"Con mareo: sentarse, cabeza baja, agua a sorbitos (small sips). Deep breaths = respiraciones profundas.",
   npc:["Sit here, mi amor. Head down, small sips. You did the right thing to tell me. Better?","Siéntese aquí, mi amor. Cabeza abajo, sorbitos. Hizo bien en decirme. ¿Mejor?"],go:"end",opts:[O("Much better. Did I miss the last song?","Mucho mejor. ¿Me perdí la última canción?")]},
  {id:"end",nt:"I used to dance = yo antes bailaba (used to = solía). Lexi fue bailarina profesional en San Juan.",
   npc:["Last song! You know, I used to dance on big stages, with perfect dancers. But this class laughs more. Are you ready?","¡La última canción! ¿Sabe? Yo antes bailaba en grandes escenarios, con bailarines perfectos. Pero esta clase se ríe más. ¿Empezamos?"],opts:[
   O("Ready! My two left feet are warm now!","¡Vamos! ¡Mis dos pies izquierdos ya se calentaron!","ok",{out:"good",re:["Five, six, seven, eight! (You go left. This time, everybody goes with you.)","¡Cinco, seis, siete, ocho! (Vas a la izquierda. Esta vez, todos van contigo.)"]}),
   O("Ready! Same time next Tuesday?","¡Vamos! ¿El martes a la misma hora?","ok",{out:"good",re:["Every Tuesday, seven o'clock! Your place in the middle is waiting for you.","¡Todos los martes a las siete! Su lugar en medio le espera."]}),
   O("I'll watch this one from the chair.","Esta la veo desde la silla.","ok",{out:"fair",re:["Then dance with your shoulders! The chair is not an excuse! Left, left!","¡Entonces baile con los hombros! ¡La silla no es excusa! ¡Izquierda, izquierda!"]})]}]}}},

/* 4 ---------- yoga ---------- */
{id:"g_yoga",lv:2,who:["lexi"],cast:["lexi","jake"],help:1,title:["Breathe in, breathe out","Inhala, exhala"],
 sum:["A quiet yoga class. The problems: the parts of the body in English, a very tight back, and your neighbor is asleep.","Una clase de yoga tranquila. Los problemas: las partes del cuerpo en inglés, una espalda tiesa y tu vecino, que se durmió."],idioms:["listenbody","bendback"],
 keys:[["My back is very tight.","Tengo la espalda muy tensa."],["Breathe in. Breathe out.","Inhale. Exhale."],["I can't reach my toes.","No alcanzo los dedos de los pies."],["Bend your knees.","Doble las rodillas."],["It hurts here.","Me duele aquí."],["I feel relaxed.","Siento mucha calma."]],
 make(c){return{task:["You sit all day, and your back hurts. Tell Lexi before the class, and then follow her instructions.","Pasas el día sentándote y te duele la espalda. Dile a Lexi antes de la clase y luego sigue sus instrucciones."],turns:[
  {easy:[["Take a mat. Do you have any pain?","Tome un tapete. ¿Tiene algún dolor?"],["Grab a mat. Anything hurt?","Agarre un tapete. ¿Le duele algo?"]],ask:["mat","A mat is a soft thing on the floor.","Mat = tapete."],
   nt:"(Lexi habla bajito en yoga.) Mat = tapete. Injury = lesión. Avisa siempre de tus dolores ANTES de empezar.",
   npc:["(Softly.) Hola. Take off your shoes, and take a mat. Does anything hurt today?","(Bajito.) Hola. Quítese los zapatos y tome un tapete. ¿Le duele algo hoy?"],opts:[
   O("My lower back. I sit all day at work.","La parte baja de la espalda. En el trabajo paso el día en una silla.","ok",{go:"listen"}),
   O("My back is very tight. Is yoga good for that?","Tengo la espalda muy tensa. ¿El yoga ayuda?","ok",{go:"listen"}),
   O("My back is very tied.","Tengo la espalda muy atada.","bad",{fb:["Tied = with a rope! Say: My back is very tight.","¡Tied es con cuerda! Di: My back is very tight."]})]},
  {id:"listen",easy:[["Move only until it feels good. Stop if it hurts.","Muévase solo hasta donde se sienta bien. Pare si duele."],["Listen to your body, okay?","Escuche a su cuerpo, ¿sí?"]],ask:["listen to your body","Rest or stop when your body asks for it.","Listen to your body = escuchar a su cuerpo."],
   nt:"Listen TO: siempre con to. Listen to music, listen to me, listen to your body.",
   npc:["Then we'll go slowly. Listen to your body. If it says “ooh,” good. If it says “OW,” stop.","Entonces vamos despacio. Escuche a su cuerpo. Si dice “uuh”, bien. Si dice “¡AY!”, pare."],opts:[
   O("My body says, “Pizza.” Is that normal?","Mi cuerpo dice: “Pizza”. ¿Es normal?","ok",{go:"pizza"}),
   O("“Ooh” good, “ow” stop. I got it.","“Uuh” bien, “ay” parar. Entendido.","ok",{go:"breathe"})]},
  {id:"pizza",nt:"Empty stomach = estómago vacío. El yoga se hace mejor dos horas después de comer.",
   npc:["Ha! Very normal. Mine says the same. After class! Now, sit down and close your eyes.","¡Ja! Muy normal. El mío dice lo mismo. ¡Después de clase! Ahora siéntese y cierre los ojos."],go:"breathe",opts:[O("Eyes closed. Goodbye, pizza.","Ojos cerrados. Adiós, pizza.")]},
  {id:"breathe",easy:[["Take air in through your nose. Let it go through your mouth.","Tome aire por la nariz. Suéltelo por la boca."],["In... and out.","Adentro... y afuera."]],ask:["breathe","Take air in and out.","Breathe = respirar (“briid”)."],
   nt:"Breathe in = inhalar; breathe out = exhalar. Through your nose = por la nariz. Hold = aguantar.",
   npc:["Breathe in through your nose. Hold... two, three. And breathe out.","Inhale por la nariz. Aguante... dos, tres. Y exhale."],opts:[
   O("(You breathe in. You breathe out. The world gets smaller.)","(Inhalas. Exhalas. El mundo se hace chiquito.)","ok",{go:"down"}),
   O("(You hold it. She doesn't say “out.” Your face turns red.)","(Aguantas. Ella no dice “exhale”. Te pones como un tomate.)","ok",{go:"hold"})]},
  {id:"hold",nt:"You can let go = ya puede soltar. No aguantes de más por cortesía.",
   npc:["...You can breathe now. Please. I said “out” a minute ago.","...Ya puede respirar. Por favor. Dije “exhale” hace un minuto."],go:"down",opts:[O("(WHOOSH!) Thank you.","(¡FUUUU!) Gracias.")]},
  {id:"down",easy:[["Lift your arms. Now go down, and try to touch your feet.","Suba los brazos. Ahora baje y trate de tocarse los pies."],["Arms up! And fold. Touch your toes!","¡Brazos arriba! Y abajo. ¡Tóquese los pies!"]],ask:["toes","Toes are the fingers of the feet.","Toes = dedos de los pies."],
   nt:"Fingers = dedos de la mano; toes = dedos del pie. “Fingers of the feet” hace reír a cualquiera. Knees = rodillas; shoulders = hombros.",
   npc:["Lift your arms... and fold down. Touch your toes, or your knees, or just say hello to them.","Suba los brazos... y baje. Tóquese los dedos de los pies, o las rodillas, o salúdelos desde lejos."],opts:[
   O("I can't reach my toes. They're in another city.","No alcanzo los dedos de los pies. Están en otra ciudad.","ok",{go:"bend"}),
   O("Ooh. That's a good “ooh.”","Uuh. Ese es un “uuh” del bueno.","ok",{go:"bend"}),
   O("I can't touch the fingers of my feet.","No alcanzo los dedos de mis pies.","bad",{fb:["In English, they're toes: I can't reach my toes.","En inglés tienen su propia palabra: I can't reach my toes."]})]},
  {id:"bend",nt:"Bend your knees = doble las rodillas. Bend over backwards = desvivirse por ayudar (literal: doblarse hacia atrás).",
   npc:["Then bend your knees. There's no prize for straight legs! I'd bend over backwards for my students. You don't have to. Really. Don't.","Entonces doble las rodillas. ¡No hay premio por tener las piernas rectas! Yo me desvivo por mi clase, hasta me doblo al revés. Usted no. En serio. No lo intente."],opts:[
   O("Oh! That's much better. Thank you.","¡Ah! Así está mucho mejor. Gracias.","ok",{go:"snore"}),
   O("Lexi... what's that noise?","Lexi... ¿qué es ese ruido?","ok",{go:"snore"})]},
  {id:"snore",by:"jake",nt:"Snore = roncar. Fall asleep = quedarse dormido. (Es Jake, el dueño: con el bebé en camino, aprovecha.)",
   npc:["Zzzzz... no, honey, YOU change the diaper... zzzz.","Zzzzz... no, amor, cámbiale TÚ el pañal... zzzz."],opts:[
   O("(Whispering) Is that Jake? Is he asleep?","(Susurrando) ¿Ese es Jake? ¿Se durmió?","ok",{go:"end"}),
   O("(You put your towel on him. He smiles.)","(Lo tapas con tu toalla. Sonríe.)","ok",{go:"end"})]},
  {id:"end",by:"lexi",nt:"Lie down = acostarse. How do you feel? = ¿cómo se siente? Namaste cierra la clase en todo el mundo.",
   npc:["Let him sleep. He's the only one doing it perfectly. Now lie down... and rest. How does your back feel?","Déjelo dormir. Es el único que lo hace perfecto. Ahora acuéstese... y descanse. ¿Cómo está su espalda?"],opts:[
   O("Like a new back! I feel so relaxed.","¡Como nueva! Qué calma siento.","ok",{out:"good",re:["That's the best sound in the world: silence... and Jake. See you Thursday.","Es el mejor sonido del mundo: el silencio... y Jake. Nos vemos el jueves."]}),
   O("Better. What can I do at work?","Mejor. ¿Qué puedo hacer en el trabajo?","ok",{out:"good",re:["Every hour, stand up and lift your arms. If your boss asks, say that you're reaching for success.","Cada hora, párese y suba los brazos. Si el jefe pregunta, diga que está alcanzando el éxito."]}),
   O("...Zzzz.","...Zzzz.","ok",{out:"fair",re:["(She turns off the light and leaves on tiptoe. Two hours later, Chloe finds you both.)","(Apaga la luz y sale de puntitas. Dos horas después, Chloe los encuentra a los dos.)"]})]}]}}},

/* 5 ---------- the diet ---------- */
{id:"g_diet",lv:2,who:["andre"],cast:["andre"],help:1,title:["Chicken, rice, broccoli","Pollo, arroz, brócoli"],
 sum:["Andre sells diet plans. Tell him what you really eat, say no to the expensive powder, and hear his story.","Andre vende planes de alimentación. Dile lo que comes de verdad, rechaza el polvo carísimo y escucha su historia."],idioms:["youeat","fallwagon"],
 keys:[["What should I eat?","¿Qué debo comer?"],["I usually skip breakfast.","Normalmente me salto el desayuno."],["I can't live without bread.","No puedo vivir sin pan."],["Do I really need this?","¿De verdad necesito esto?"],["How much does it cost?","¿Cuánto cuesta?"],["Start with small changes.","Empiece con cambios pequeños."]],
 make(c){return{task:["You want to eat better, but you love bread, and you have $20. Ask Andre for advice.","Quieres comer mejor, pero amas el pan y tienes $20. Pídele consejo a Andre."],turns:[
  {easy:[["What did you eat yesterday? Tell me the truth.","¿Qué comió ayer? Dígame la verdad."],["Okay, what'd you eat yesterday? No lies!","A ver, ¿qué comió ayer? ¡Sin mentiras!"]],ask:["diet","Your diet is the food you eat every day.","Diet = alimentación, dieta."],
   nt:"Diet = lo que comes cada día; to be on a diet = estar a dieta. Skip = saltarse. Eat, ate, eaten.",
   npc:[c.g[0]+" So you want to eat better! First, the truth. What did you eat yesterday?",c.g[1]+" ¡Así que quiere comer mejor! Primero, la verdad. ¿Qué comió ayer?"],opts:[
   O("I skipped breakfast. Then a sandwich. Then... half a cake.","Me salté el desayuno. Luego un sándwich. Luego... medio pastel.","ok",{go:"are"}),
   O("Coffee, bread, coffee, bread, and soup. With bread.","Café, pan, café, pan y sopa. Con pan.","ok",{go:"are"}),
   O("I eated a salad.","Comí una ensalada.","bad",{fb:["Two problems: it's “ate,” and it's a lie! Say: I ate half a cake.","Dos problemas: es “ate”, ¡y es mentira! Di: I ate half a cake."]})]},
  {id:"are",easy:[["Your food makes your body.","Su comida hace su cuerpo."],["You are what you eat!","¡Somos lo que comemos!"]],ask:["you are what you eat","Good food makes a healthy body.","You are what you eat = somos lo que comemos."],
   nt:"You are what you eat = somos lo que comemos. Protein se dice “próutin”. Vegetables: “véch-ta-bols”, solo 3 sílabas.",
   npc:["You are what you eat! So right now you're... a loaf of bread. I eat chicken, rice and broccoli. Six times a day!","¡Somos lo que comemos! Así que ahora mismo usted es... una barra de pan. Yo como pollo, arroz y brócoli. ¡Seis veces al día!"],opts:[
   O("Six times? When do you live?","¿Seis veces? ¿Y a qué hora vive?","ok",{go:"small"}),
   O("I can't live without bread, Andre.","No puedo vivir sin pan, Andre.","ok",{go:"small"})]},
  {id:"small",easy:[["Do not change everything. Change one thing. Drink water, for example.","No cambie todo. Cambie una cosa. Tome agua, por ejemplo."],["Baby steps. Water first.","Pasito a pasito. Primero agua."]],ask:["change","Make something different.","Change = cambio, cambiar."],
   nt:"Instead of = en lugar de: water instead of soda. Soda = refresco. Whole wheat bread = pan integral.",
   npc:["Okay, okay! Keep the bread. Start with one small change. What could you change this week?","¡Bueno, bueno! Quédese con el pan. Empiece con un cambio pequeño. ¿Qué podría cambiar esta semana?"],opts:[
   O("I can drink water instead of soda.","Puedo tomar agua en lugar de refresco.","ok",{go:"powder"}),
   O("I can eat breakfast. Two eggs, maybe.","Puedo desayunar. Dos huevos, quizás.","ok",{go:"powder"}),
   O("I can eat the other half of the cake.","Puedo comerme la otra mitad del pastel.","bad",{fb:["That's a change, but not a good one! Say: I can drink water instead of soda.","Es un cambio, ¡pero no de los buenos! Di: I can drink water instead of soda."]})]},
  {id:"powder",easy:[["This powder has protein. It costs $80. I also sell a plan for $15.","Este polvo tiene proteína. Cuesta $80. También vendo un plan por $15."],["And THIS is Mega Mass. Eighty bucks!","Y ESTO es Mega Mass. ¡Ochenta dólares!"]],ask:["powder","Very small dry pieces, like flour.","Powder = polvo."],
   nt:"Los suplementos no los aprueba la FDA antes de venderse. Con dos huevos y frijoles ya tienes proteína buena y barata.",
   npc:["Love it! Now, I also have this. Mega Mass powder! Chocolate! Only eighty dollars!","¡Me encanta! También tengo esto. ¡Polvo Mega Mass! ¡De chocolate! ¡Solo ochenta dólares!"],opts:[
   O("Eighty dollars? Do I really need it?","¿Ochenta dólares? ¿De verdad lo necesito?","ok",{go:"honest"}),
   O("No, thanks. Eggs and beans are cheaper.","No, gracias. Los huevos y los frijoles son más baratos.","ok",{go:"honest"}),
   O("You're a thief with muscles.","Usted es un ladrón con músculos.","rude",{go:"honest"})]},
  {id:"honest",easy:[["No, you do not need it. The plan for $15 is enough.","No, no lo necesita. Basta con el plan de $15."],["Honestly? Nah.","¿La verdad? No."]],ask:["honest","An honest person tells the truth.","Honest = honesto (la h no suena)."],
   nt:"Honestly = la verdad, con sinceridad: “ónestli”, sin h. (Andre baja la voz: Jake quiere que venda el polvo.)",
   npc:["...(He puts it down.) Honestly? No. My grandma's beans are better. Get the fifteen-dollar plan. It's real food, and I answer your texts.","...(Lo deja en la mesa.) ¿La verdad? No. Son mejores los frijoles de mi abuela. Llévese el plan de quince dólares. Es comida de verdad y contesto sus mensajes."],opts:[
   O("Thank you for being honest. I'll take the plan.","Gracias por la honestidad. Me llevo el plan.","ok",{go:"photo"}),
   O("How do you know so much about food?","¿Cómo sabe tanto de comida?","ok",{go:"photo"})]},
  {id:"photo",easy:[["Look at this photo. This was me. I weighed 310 pounds.","Mire esta foto. Este era yo. Pesaba 310 libras."],["See this guy? That's me.","¿Ve a este? Soy yo."]],ask:["weigh","How heavy you are: I weigh 150 pounds.","Weigh = pesar."],
   nt:"310 libras = unos 140 kilos. Used to: I used to eat alone = antes comía solo.",
   npc:["(He shows you a photo.) See this guy? Three hundred ten pounds. He ate at night, alone, so nobody saw him. That's me. Eight years ago.","(Le muestra una foto.) ¿Ve a este? Trescientas diez libras. Comía de noche, solo, para que nadie lo viera. Soy yo. Hace ocho años."],opts:[
   O("That's you? How did you do it?","¿Es usted? ¿Cómo lo logró?","ok",{go:"wagon"}),
   O("Thank you for showing me. That's brave.","Gracias por mostrármela. Hay que ser valiente.","ok",{go:"wagon"})]},
  {id:"wagon",nt:"Fall off the wagon = recaer (literal: caerse de la carreta). Get back on = volver a subirse. Lo importante es volver.",
   npc:["Slowly. I fell off the wagon a hundred times. Once, for a whole month. You know the secret? I got back on a hundred and one times.","Despacio. Me caí de la carreta cien veces. Una vez, un mes entero. ¿Sabe cuál es el secreto? Me volví a subir ciento una."],opts:[
   O("So if I eat the cake, I'm not a failure.","O sea que si me como el pastel, no es un fracaso.","ok",{go:"end"}),
   O("A hundred and one. I'm going to write that down.","Ciento una. Lo voy a anotar.","ok",{go:"end"}),
   O("Why did you travel in a wagon?","¿Por qué viajaba en carreta?","bad",{fb:["It's an idiom! Fall off the wagon = go back to a bad habit. Say: So if I eat the cake, I'm not a failure.","¡Es una expresión! Fall off the wagon = recaer. Di: So if I eat the cake, I'm not a failure."]})]},
  {id:"end",nt:"Cheat day = el día libre de la dieta. Andre lleva cuatro años sin uno; hoy es buen día.",
   npc:["Exactly! It's one cake, not your life. So... any questions?","¡Exacto! Es un pastel, no su vida. Entonces... ¿alguna pregunta?"],opts:[
   O("Yes. When was YOUR last piece of cake?","Sí. ¿Cuándo fue SU último pedazo de pastel?","ok",{out:"good",re:["...2022. (You give him a fork. He looks at Jake. He looks at the cake.) ...One bite. Oh. OH. Hello, old friend.","...En 2022. (Le das un tenedor. Mira a Jake. Mira el pastel.) ...Un bocado. Oh. OH. Hola, viejo amigo."]}),
   O("Can I text you a picture of my breakfast?","¿Le puedo mandar una foto de mi desayuno?","ok",{out:"good",re:["Every day! And I'll send you mine. Spoiler: it's chicken.","¡Todos los días! Y yo le mando la mía. Adelanto: es pollo."]}),
   O("No. I'm hungry now.","No. Ya me dio hambre.","ok",{out:"fair",re:["Ha! Me too! Always! Welcome to gym life.","¡Ja! ¡Yo también! ¡Siempre! Así es la vida de gimnasio."]})]}]}}},
/* 6 ---------- the ankle ---------- */
{id:"g_hurt",lv:2,who:["jake"],cast:["jake","chloe"],help:1,title:["I hurt my ankle","Me lastimé el tobillo"],
 sum:["You tried one more jump. It was one too many. Explain what happened, and find out how to take care of it.","Intentaste un salto más. Fue uno de más. Explica qué pasó y averigua cómo cuidarte."],idioms:["pushluck","backfeet"],
 keys:[["I hurt my ankle.","Me lastimé el tobillo."],["I twisted it.","Me lo torcí."],["It's swollen.","Está hinchado."],["Can you bring some ice?","¿Me trae hielo?"],["I can't put weight on it.","No puedo apoyarlo."],["How long will it take?","¿Cuánto va a tardar?"]],
 make(c){return{task:["You're on the floor next to a big box. Your left ankle hurts. Jake is running to you, very white.","No te puedes parar, junto a una caja enorme. Te duele el tobillo izquierdo. Jake corre hacia ti, blanco como el papel."],turns:[
  {easy:[["Do not move! What happened? Where does it hurt?","¡No se mueva! ¿Qué pasó? ¿Dónde le duele?"],["Whoa, don't move! What hurts?","¡Epa, no se mueva! ¿Qué le duele?"]],ask:["ankle","The part between your leg and your foot.","Ankle = tobillo."],
   nt:"Hurt no cambia: hurt, hurt, hurt. “I hurt my ankle” = me lastimé; “My ankle hurts” = me duele.",
   npc:["Don't move! I heard it from the office! What happened?","¡No se mueva! ¡Lo oí desde la oficina! ¿Qué pasó?"],opts:[
   O("I jumped on the box, and I twisted my ankle.","Salté a la caja y me torcí el tobillo.","ok",{go:"luck"}),
   O("I hurt my ankle. The left one.","Me lastimé el tobillo. El izquierdo.","ok",{go:"luck"}),
   O("I hurted me the ankle.","Me lastimé el tobillo.","bad",{fb:["Hurt never changes, and it's “my ankle”: I hurt my ankle.","Hurt nunca cambia, y es “my ankle”: I hurt my ankle."]})]},
  {id:"luck",easy:[["How many times did you jump?","¿Cuántas veces saltó?"],["How many jumps was that?","¿Cuántos saltos llevaba?"]],ask:["jump","Go up in the air with your legs.","Jump = saltar."],
   nt:"Push your luck = tentar a la suerte (literal: empujar tu suerte).",
   npc:["The high box? How many jumps did you do?","¿La caja alta? ¿Cuántos saltos hizo?"],opts:[
   O("Thirty. And then I said, “One more.”","Treinta. Y luego dije: “Uno más”.","ok",{go:"one"}),
   O("Too many. I pushed my luck.","Demasiados. Tenté a la suerte.","ok",{go:"one"})]},
  {id:"one",easy:[["Look at it. Is it bigger than the other one? Can you stand?","Mírelo. ¿Está más grande que el otro? ¿Puede pararse?"],["Lemme see. Is it swollen? Can you stand on it?","A ver. ¿Está hinchado? ¿Puede apoyarlo?"]],ask:["swollen","Bigger than normal because you hurt it.","Swollen = hinchado."],
   nt:"“One more” = “uno más”: las dos palabras más peligrosas del gimnasio. Put weight on it = apoyarlo.",
   npc:["“One more.” The two most dangerous words in sports. I said them in 2015. Is it swollen? Can you put weight on it?","“Uno más”. Las palabras más peligrosas del deporte. Yo las dije en 2015. ¿Está hinchado? ¿Puede apoyarlo?"],opts:[
   O("It's swollen, but I can stand a little.","Está hinchado, pero puedo apoyarlo un poco.","ok",{go:"chloe"}),
   O("Ow! No, I can't put weight on it.","¡Ay! No, no puedo apoyarlo.","ok",{go:"xray"}),
   O("It's very fat.","Está muy gordo.","bad",{fb:["Poor ankle! For an injury, say: It's swollen.","¡Pobre tobillo! Para una lesión se dice: It's swollen."]})]},
  {id:"xray",nt:"Si no puedes dar cuatro pasos, hace falta una radiografía (X-ray). Urgent care = clínica sin cita, mucho más barata que emergencias.",
   npc:["Then you need an X-ray today, to be safe. There's an urgent care two blocks from here. I'll drive you. But first, ice! Chloe!","Entonces necesita una radiografía hoy, por seguridad. Hay una clínica sin cita a dos cuadras. Yo le llevo. Pero primero, ¡hielo! ¡Chloe!"],go:"chloe",opts:[O("Okay. Thank you, Jake. Urgent care, not the emergency room.","Bueno. Gracias, Jake. A la clínica, no a emergencias.")]},
  {id:"chloe",by:"chloe",easy:[["Rest, ice, a bandage, and put your foot up high.","Reposo, hielo, una venda y el pie en alto."],["RICE! Rest, Ice, Compression, Elevation!","¡RICE! ¡Reposo, hielo, compresión, elevación!"]],ask:["bandage","A long piece of cloth for an injury.","Bandage = venda."],
   nt:"RICE = Rest, Ice, Compression, Elevation (reposo, hielo, compresión, elevación). Y rice es también arroz. ¡No es una receta!",
   npc:["(She runs in, VERY excited.) An ankle! A real ankle! I studied this! RICE! You need RICE!","(Entra corriendo, EMOCIONADÍSIMA.) ¡Un tobillo! ¡Un tobillo de verdad! ¡Eso lo estudié! ¡RICE! ¡Necesita RICE!"],opts:[
   O("Rice? With chicken?","¿Arroz? ¿Con pollo?","ok",{go:"rice"}),
   O("Rest, ice... and what else?","Reposo, hielo... ¿y qué más?","ok",{go:"rice"})]},
  {id:"rice",by:"chloe",nt:"Hielo: 20 minutos sí, 20 minutos no, siempre con una toalla en medio. Nunca directo en la piel.",
   npc:["Rest, Ice, Compression, Elevation! Ice for twenty minutes, with a towel, never on your skin. And your foot goes up, higher than your heart!","¡Reposo, hielo, compresión, elevación! Hielo por veinte minutos, con toalla, nunca directo en la piel. ¡Y el pie arriba, más alto que el corazón!"],opts:[
   O("Twenty minutes, with a towel, foot up. Got it.","Veinte minutos, con toalla y el pie arriba. Entendido.","ok",{go:"time"}),
   O("You're going to be a great nurse, Chloe.","Vas a ser una gran enfermera, Chloe.","ok",{go:"nurse"}),
   O("Ice for twenty hours.","Hielo por veinte horas.","bad",{fb:["You'd be a penguin! Say: Twenty minutes, with a towel.","¡Ni que fueras pingüino! Di: Twenty minutes, with a towel."]})]},
  {id:"nurse",by:"chloe",nt:"My first patient = mi primer paciente. Final exam = examen final. (Le tiembla la barbilla.)",
   npc:["(Her eyes get wet.) You're my first patient. Ever. Can I take a picture of your ankle for my class?","(Se le mojan los ojos.) Es mi primer paciente. En la vida. ¿Le puedo tomar una foto a su tobillo para mi clase?"],go:"time",opts:[O("Of course! Its good side is the right one.","¡Claro! Su mejor lado es el derecho.")]},
  {id:"time",by:"jake",easy:[["You must rest for two weeks. Then you will be fine.","Debe descansar dos semanas. Luego va a estar bien."],["Two weeks, and you'll be back on your feet.","Dos semanas y como si nada."]],ask:["back on your feet","Healthy again after a problem.","Back on your feet = recuperarse."],
   nt:"Back on your feet = recuperado... y aquí, ¡literalmente de pie! Sirve también para problemas de dinero o de ánimo.",
   npc:["No jumping for two weeks. You'll be back on your feet soon. ...I'm so sorry. This is my gym. It's my job to watch.","Nada de saltos por dos semanas. Pronto va a estar como si nada. ...Lo siento mucho. Es mi gimnasio. Cuidar es mi trabajo."],opts:[
   O("It's not your fault, Jake. I said “one more.”","No es culpa suya, Jake. Yo dije “uno más”.","ok",{go:"end"}),
   O("Can I still train my arms?","¿Puedo entrenar los brazos mientras tanto?","ok",{go:"end"})]},
  {id:"end",by:"jake",nt:"Crutches = muletas. Fault = culpa. Take it easy = tómelo con calma.",
   npc:["(He writes a new sign: “ONE MORE? ASK JAKE.”) There. You're famous. Can I drive you home?","(Escribe un letrero nuevo: “¿UNO MÁS? PREGÚNTELE A JAKE”.) Listo. Ya es una celebridad. ¿Le llevo a su casa?"],opts:[
   O("Yes, please. And thank you for taking care of me.","Sí, por favor. Y gracias por cuidarme.","ok",{out:"good",re:["That's what we do. Foot up on the back seat! ...That baby seat is new. You're the first to test the car!","Para eso estamos. ¡El pie arriba, en el asiento de atrás! ...Esa sillita de bebé es nueva. ¡Usted estrena el carro!"]}),
   O("Only if we stop for rice. With chicken.","Solo si paramos por arroz. Con pollo.","ok",{out:"good",re:["Ha! Doctor Chloe's orders! Let's go!","¡Ja! ¡Órdenes de la doctora Chloe! ¡Vamos!"]}),
   O("No, I'll walk. It's only a mile.","No, me voy caminando. Es solo una milla.","ok",{out:"fair",re:["(He picks you up like a bag of towels.) You're pushing your luck again! Car. Now.","(Te levanta como una bolsa de toallas.) ¡Otra vez tentando a la suerte! Al carro. Ya."]})]}]}}},

/* 7 ---------- the first 5K ---------- */
{id:"g_run",lv:2,who:["kyle"],cast:["kyle","andre"],help:1,title:["Your first 5K","Tu primera carrera de 5K"],
 sum:["You signed up for a race. You can run for exactly one minute. Kyle is quiet, but he knows how to get you to the end.","Te inscribiste en una carrera. Puedes correr exactamente un minuto. Kyle habla poco, pero sabe cómo llevarte a la meta."],idioms:["marathon","secondwind"],
 keys:[["I signed up for a race.","Me inscribí en una carrera."],["How far is it?","¿Qué distancia es?"],["I can't breathe.","No puedo respirar."],["Slow down.","Más despacio."],["Keep going!","¡Siga, siga!"],["We made it!","¡Lo logramos!"]],
 make(c){return{task:["The race is in eight weeks. You told everybody. Now you can't say no. Ask Kyle to help you.","La carrera es en ocho semanas. Se lo dijiste a todo el mundo. Ya no te puedes echar para atrás. Pídele ayuda a Kyle."],turns:[
  {easy:[["Did you run before? What race is it?","¿Ha corrido antes? ¿Qué carrera es?"],["You run? Which race?","¿Usted corre? ¿Cuál carrera?"]],ask:["race","A race is to see who is the fastest.","Race = carrera."],
   nt:"Sign up for = inscribirse en. 5K = 5 kilómetros = 3.1 millas. ¡Las carreras sí usan kilómetros en EE. UU.!",
   npc:[c.g[0]+" Chloe says you signed up for a race.",c.g[1]+" Chloe dice que se inscribió en una carrera."],opts:[
   O("Yes. A 5K, in eight weeks. Can you help me?","Sí. Una de 5K, en ocho semanas. ¿Me ayuda?","ok",{go:"far"}),
   O("I did. It was eleven at night, and I felt very brave.","Sí. Eran las once de la noche y me sentía invencible.","ok",{go:"far"}),
   O("I have a career in eight weeks.","Tengo una carrera en ocho semanas.","bad",{fb:["Career = job for life. This is a race! Say: I signed up for a race.","Career = carrera profesional. Esta es race: I signed up for a race."]})]},
  {id:"far",easy:[["How much can you run now, without stopping?","¿Cuánto puede correr ahora sin parar?"],["How far can you go right now?","¿Hasta dónde llega ahora?"]],ask:["far","How far = how much distance.","How far = qué distancia."],
   nt:"How far = qué distancia; how long = cuánto tiempo; how fast = qué velocidad.",
   npc:["Okay. How long can you run now?","Bueno. ¿Cuánto tiempo aguanta corriendo ahora?"],opts:[
   O("One minute. Then I see my grandmother, and she's calling me.","Un minuto. Luego veo a mi abuela y me llama.","ok",{go:"plan"}),
   O("One minute. Maybe two if there's a dog.","Un minuto. Quizás dos si hay un perro.","ok",{go:"plan"})]},
  {id:"plan",easy:[["Run one minute. Walk two minutes. Repeat it eight times.","Corra un minuto. Camine dos. Repítalo ocho veces."],["Run one, walk two. Eight rounds.","Corra uno, camine dos. Ocho rondas."]],ask:["repeat","Do it again.","Repeat = repetir."],
   nt:"Correr y caminar (run/walk) es el método más usado para empezar. Tres días por semana, con descanso en medio.",
   npc:["One minute is enough. Run one, walk two. Eight times. Three days a week.","Con un minuto basta. Corra uno, camine dos. Ocho veces. Tres días por semana."],opts:[
   O("Walking is allowed? Nobody told me!","¿Se vale caminar? ¡Nadie me lo había dicho!","ok",{go:"go"}),
   O("One, two, eight, three. It sounds like a phone number.","Uno, dos, ocho, tres. Parece un número de teléfono.","ok",{go:"go"}),
   O("I'll run every day, two hours!","¡Voy a correr todos los días, dos horas!","bad",{fb:["You'll hurt yourself! Rest is training, too. Say: Run one, walk two. Three days a week.","¡Te vas a lastimar! Descansar también es entrenar. Di: Run one, walk two. Three days a week."]})]},
  {id:"go",easy:[["You go too fast! You should be able to talk while you run.","¡Va muy rápido! Debe poder hablar mientras corre."],["Slow down! Can you talk?","¡Más despacio! ¿Puede hablar?"]],ask:["slow down","Go slower.","Slow down = ir más despacio."],
   nt:"La prueba de hablar (talk test): si no puedes decir una frase completa, vas muy rápido. Slow down / speed up.",
   npc:["(In the park.) Slow down. Can you say a full sentence?","(En el parque.) Más despacio. ¿Puede decir una frase completa?"],opts:[
   O("I... can't... breathe!","¡No... puedo... respirar!","ok",{go:"mara"}),
   O("Yes, I can talk, but I don't want to.","Sí, puedo hablar, pero no quiero.","ok",{go:"mara"})]},
  {id:"mara",easy:[["It takes a long time. Go slowly, and do not stop trying.","Toma tiempo. Vaya despacio y no deje de intentarlo."],["It's a marathon, not a sprint!","¡Es de resistencia, no de velocidad!"]],ask:["sprint","A sprint is a very short, fast run.","Sprint = carrera corta y rápida."],
   nt:"It's a marathon, not a sprint: sirve para el inglés, los negocios y la crianza. (Aquí, además, es casi verdad.)",
   npc:["Then walk. It's a marathon, not a sprint. Well... it's a 5K. But you understand.","Entonces camine. Es de resistencia, no de velocidad. Es un maratón... bueno, es un 5K. Pero me entiende."],opts:[
   O("Why do YOU run, Kyle?","¿Y USTED por qué corre, Kyle?","ok",{go:"why"}),
   O("I'm ready. One more minute!","Ya. ¡Un minuto más!","ok",{go:"race"})]},
  {id:"why",nt:"Shout = gritar. Quiet = callado, silencioso; quite = bastante. ¡Se confunden mucho!",
   npc:["...My house was loud. My dad shouted a lot. When I run, it's quiet.","...Mi casa era ruidosa. Mi papá gritaba mucho. Cuando corro, hay silencio."],go:"race",opts:[O("(You run next to him. You don't say anything.)","(Corres a su lado. No dices nada.)")]},
  {id:"race",nt:"Eight weeks later = ocho semanas después. Mile two = la milla dos. The finish line = la meta.",
   npc:["(Eight weeks later. RACE DAY! Mile two. Your legs say no.) One more mile. How do you feel?","(Ocho semanas después. ¡EL DÍA DE LA CARRERA! Milla dos. Tus piernas dicen que no.) Falta una milla. ¿Cómo se siente?"],opts:[
   O("I'm dying. Tell my family I love them.","Me muero. Dígale a mi familia que la quiero.","ok",{go:"wind"}),
   O("I'm tired, but I'll keep going!","Me canso, ¡pero sigo!","ok",{go:"wind"}),
   O("I'm death.","Estoy muerte.","bad",{fb:["Death is the noun: la muerte! Say: I'm dying. Or: I'm dead tired.","¡Death es la muerte misma! Di: I'm dying. O: I'm dead tired."]})]},
  {id:"wind",by:"andre",easy:[["Come on! You will feel new energy soon! Do not stop!","¡Vamos! ¡Pronto va a sentir energía nueva! ¡No pare!"],["Second wind's coming! GO, GO, GO!","¡Ya viene el segundo aire! ¡DALE, DALE!"]],ask:["second wind","New energy when you were tired.","Second wind = segundo aire."],
   nt:"Wind = viento, aliento. Second wind = segundo aire. (Andre corre a tu lado con un cartel... y un trozo de pastel.)",
   npc:["(From the sidewalk, with a big sign.) YOUR SECOND WIND IS COMING! GO! THERE'S CAKE AT THE FINISH LINE!","(Desde la acera, con un cartel enorme.) ¡YA VIENE EL SEGUNDO AIRE! ¡DALE! ¡HAY PASTEL EN LA META!"],opts:[
   O("CAKE?! (Your legs say yes.)","¡¿PASTEL?! (Tus piernas dicen que sí.)","ok",{go:"end"}),
   O("I feel it! I feel it! It's coming!","¡Lo siento! ¡Lo siento! ¡Ya viene!","ok",{go:"end"})]},
  {id:"end",by:"kyle",nt:"We made it! = ¡lo logramos! Medal = medalla. Last place = último lugar... y también tiene medalla.",
   npc:["(The finish line! 44 minutes. A lady with a baby stroller finished before you.) ...You ran the last mile without stopping. Did you notice?","(¡La meta! 44 minutos. Una señora con carriola llegó antes que tú.) ...Corrió la última milla sin parar. ¿Se dio cuenta?"],opts:[
   O("I did? ...I DID! We made it, Kyle!","¿De verdad? ...¡DE VERDAD! ¡Lo logramos, Kyle!","ok",{out:"good",re:["(He smiles. It's small, but it's there.) There's a 10K in October. I'm just saying.","(Sonríe. Poquito, pero sonríe.) Hay una de 10K en octubre. Yo solo digo."]}),
   O("That stroller was very fast. Where's the cake?","Esa carriola iba rapidísimo. ¿Dónde está el pastel?","ok",{out:"good",re:["Andre has it. ...Andre HAD it. (Andre has chocolate on his face.)","Lo tiene Andre. ...Lo TENÍA Andre. (Andre tiene chocolate en la cara.)"]}),
   O("I'm never doing this again.","No vuelvo a hacer esto jamás.","ok",{out:"fair",re:["Everybody says that. (He writes your name on the 10K list. In pencil.)","Todos dicen eso. (Anota tu nombre en la lista del 10K. Con lápiz.)"]})]}]}}},

/* 8 ---------- cancel or freeze ---------- */
{id:"g_cancel",lv:2,who:["chloe"],cast:["chloe"],help:1,title:["I want to cancel","Quiero cancelar"],
 sum:["You haven't come for two months, but you're still paying. Say no politely, five times if necessary.","Llevas dos meses sin venir, pero sigues pagando. Di que no con educación, cinco veces si hace falta."],idioms:["throwtowel","onhold"],
 keys:[["I'd like to cancel my membership.","Quisiera cancelar mi membresía."],["I'm not using it.","No la estoy usando."],["No, thank you. I'm sure.","No, gracias. Lo tengo decidido."],["Can I put it on hold?","¿Puedo dejarla en pausa?"],["When is the last payment?","¿Cuándo es el último pago?"],["Can I have that in writing?","¿Me lo da por escrito?"]],
 make(c){return{task:["You're working two jobs this month, and you have no time. You pay $25 for nothing. Cancel, or find something better.","Este mes tienes dos trabajos y nada de tiempo. Pagas $25 por nada. Cancela o encuentra algo mejor."],turns:[
  {easy:[["We did not see you for two months! How are you?","¡Dos meses sin verle! ¿Cómo está?"],["Hey, stranger! Where've you been?","¡Dichosos los ojos! ¿Dónde andaba?"]],ask:["stranger","A person you don't know. As a joke: a friend you haven't seen.","Stranger = desconocido; en broma, “¡tanto tiempo!”."],
   nt:"Hey, stranger! = ¡dichosos los ojos! Es cariño, no reproche. Stranger ≠ foreigner (extranjero).",
   npc:["Hey, stranger! Two months! Jake was going to call the police!","¡Dichosos los ojos! ¡Dos meses! ¡Jake ya iba a llamar a la policía!"],opts:[
   O("I know. I'd like to cancel my membership, please.","Ya sé. Quisiera cancelar mi membresía, por favor.","ok",{go:"why"}),
   O("Hi, Chloe. I'm very busy these days. I want to talk about my membership.","Hola, Chloe. Estos días no tengo tiempo. Quiero hablar de mi membresía.","ok",{go:"why"}),
   O("I'm not a foreigner anymore!","¡Ya no soy de afuera!","bad",{fb:["Stranger = desconocido; here it's a joke: “long time no see!” Say: I'd like to cancel my membership, please.","Stranger = desconocido; aquí es broma: “¡tanto tiempo!”. Di: I'd like to cancel my membership, please."]})]},
  {id:"why",easy:[["Oh no. Can I ask why?","Ay, no. ¿Puedo preguntar por qué?"],["Noooo! How come?","¡Nooo! ¿Y eso?"]],ask:["how come","How come? = Why?","How come? = ¿y eso?, ¿por qué?"],
   nt:"Te van a preguntar por qué: es parte del guion. Una razón corta basta. “It's personal” también es respuesta completa.",
   npc:["Nooo! (She takes a paper out of a drawer. It says: “WHAT TO SAY WHEN PEOPLE CANCEL.”) Um... can I ask why?","¡Nooo! (Saca una hoja de un cajón. Dice: “QUÉ DECIR CUANDO CANCELAN”.) Eh... ¿puedo preguntar por qué?"],opts:[
   O("I have two jobs right now. I'm not using it.","Ahora tengo dos trabajos. No la estoy usando.","ok",{go:"offer"}),
   O("No time, and I'm paying for nothing.","No hay tiempo y estoy pagando por nada.","ok",{go:"offer"}),
   O("Because your music is horrible.","Porque su música es horrible.","rude",{go:"offer"})]},
  {id:"offer",easy:[["Your health is important. We can give you one month free if you stay.","Su salud es importante. Le damos un mes gratis si se queda."],["(Reading) “What if we give you a month free?”","(Leyendo) “¿Y si le damos un mes gratis?”"]],ask:["offer","Something they want to give you or sell you.","Offer = oferta, ofrecer."],
   nt:"Te van a ofrecer algo (retention offer). Frase útil: “I appreciate it, but no, thank you.” Y repítela las veces que haga falta.",
   npc:["(She reads the paper.) “I understand. But don't throw in the towel! What if we give you one free month?”","(Lee la hoja.) “Le entiendo. ¡Pero no tire la toalla! ¿Y si le regalamos un mes?”"],opts:[
   O("I appreciate it, but no, thank you.","Se agradece, pero no, gracias.","ok",{go:"offer2"}),
   O("A free month doesn't give me free time, Chloe.","Un mes gratis no me da tiempo libre, Chloe.","ok",{go:"offer2"}),
   O("Which towel? I brought it back!","¿Cuál toalla? ¡Ya la devolví!","bad",{fb:["Ha! Throw in the towel = give up. Say: I appreciate it, but no, thank you.","¡Ja! Throw in the towel = rendirse. Di: I appreciate it, but no, thank you."]})]},
  {id:"offer2",nt:"La técnica del disco rayado (broken record): la misma frase, el mismo tono, sin enojarse.",
   npc:["(She turns the page.) “What if we give you a T-shirt AND a bottle?”","(Pasa la hoja.) “¿Y si le regalamos una camiseta Y una botella?”"],opts:[
   O("No, thank you. I'm sure.","No, gracias. Lo tengo decidido.","ok",{go:"real"}),
   O("Chloe. Put the paper down. It's me.","Chloe. Baja la hoja. Soy yo.","ok",{go:"real"})]},
  {id:"real",easy:[["You can stop for three months and pay only $5 a month. Or you can cancel.","Puede parar tres meses y pagar solo $5 al mes. O puede cancelar."],["You could freeze it! Five bucks a month.","¡La puede congelar! Cinco dólares al mes."]],ask:["freeze","Stop it for some time. Also: turn water into ice.","Freeze = congelar."],
   nt:"Freeze / put on hold = dejar en pausa. Casi todos los gimnasios lo permiten, y casi nadie lo menciona.",
   npc:["(She puts the paper down.) Thank you, I hate that paper. Listen: you can put it on hold. Five dollars a month, up to three months. Or cancel. Really, it's okay.","(Baja la hoja.) Gracias, odio esa hoja. Mire: la puede dejar en pausa. Cinco dólares al mes, hasta tres meses. O cancelar. De verdad, no pasa nada."],opts:[
   O("On hold! Why isn't that on the paper?","¡En pausa! ¿Y por qué no está en la hoja?","ok",{go:"hold"}),
   O("I prefer to cancel. When is the last payment?","Prefiero cancelar. ¿Cuándo es el último pago?","ok",{go:"last"})]},
  {id:"last",nt:"Thirty days' notice = aviso con 30 días. Siempre queda un último pago: pregunta la fecha exacta.",
   npc:["You have to tell us thirty days before, remember? So the last payment is on the first. After that, nothing.","Hay que avisar con treinta días, ¿recuerda? Así que el último pago es el día primero. Después, nada."],go:"write",opts:[O("The little string! I remember. That's fine.","¡El hilito! Ya me acuerdo. Está bien.")]},
  {id:"hold",nt:"Up to = hasta (máximo). Automatically = automáticamente: a los tres meses vuelve a cobrarse completo. ¡Anota la fecha!",
   npc:["Because Jake wrote it at four in the morning. So, three months on hold! It starts again automatically on April first.","Porque Jake la escribió a las cuatro de la mañana. Bueno, ¡tres meses en pausa! Vuelve a empezar automáticamente el primero de abril."],go:"write",opts:[O("April first. I'll put it on my calendar.","Primero de abril. Lo pongo en mi calendario.")]},
  {id:"write",easy:[["Do you need anything else?","¿Necesita algo más?"],["All set?","¿Todo listo?"]],ask:["all set","All set = everything is ready.","All set = todo listo."],
   nt:"Pide SIEMPRE la confirmación por escrito, y revisa tu cuenta el mes siguiente.",
   npc:["And... done! It's in the computer. All set?","Y... ¡listo! Ya está en la computadora. ¿Todo en orden?"],opts:[
   O("Can I have that in writing? An email is fine.","¿Me lo da por escrito? Con un correo basta.","ok",{go:"end"}),
   O("Could you email me the confirmation, please?","¿Me manda la confirmación por correo, por favor?","ok",{go:"end"}),
   O("Yes, all sat.","Sí, todo sentado.","bad",{fb:["All SET! And ask for proof: Can I have that in writing?","¡Es all SET! Y pide un comprobante: Can I have that in writing?"]})]},
  {id:"end",nt:"We'll miss you = le vamos a extrañar. Take care = cuídese.",
   npc:["Sent! You asked the right questions the first day, and the last. ...It isn't the last, is it?","¡Enviado! Hizo las preguntas correctas el primer día y también el último. ...No es el último, ¿verdad?"],opts:[
   O("No! See you soon. My place in Zumba is in the middle!","¡No! Nos vemos pronto. ¡Mi lugar en Zumba es el de en medio!","ok",{out:"good",re:["Nobody will touch it. Lexi put your name on the floor. With tape.","Nadie lo va a tocar. Lexi puso su nombre en el piso. Con cinta."]}),
   O("You were very kind, Chloe. Good luck with your exams.","Fuiste muy amable, Chloe. Suerte con tus exámenes.","ok",{out:"good",re:["Thank you! Here, take the T-shirt. It's not on the paper. It's from me.","¡Gracias! Tenga, llévese la camiseta. No es por la hoja. Es de mi parte."]}),
   O("Maybe. Bye.","Quizás. Adiós.","ok",{out:"fair",re:["“Maybe”! That's not a no! (She writes “MAYBE!” on the board, with a heart.)","¡“Quizás”! ¡Eso no es un no! (Escribe “¡QUIZÁS!” en la pizarra, con un corazón.)"]})]}]}}},

/* 9 ---------- Kyle and his father ---------- */
{id:"g_kyle",lv:2,who:["kyle"],cast:["kyle","frank"],help:1,title:["Breaking the ice","Romper el hielo"],
 sum:["Frank from the warehouse is at the gym door. He's Kyle's father. They haven't really talked for a year. You're in the middle.","Frank, el del almacén, está en la puerta del gimnasio. Es el papá de Kyle. Llevan un año sin hablar de verdad. Y tú, en medio."],idioms:["breakice","bloodwater"],
 keys:[["Your dad is here.","Está aquí tu papá."],["Give him a chance.","Dale una oportunidad."],["He's trying.","Está haciendo el intento."],["He's proud of you.","Está orgulloso de ti."],["What do I say to him?","¿Qué le digo?"],["Why don't you two sit down?","¿Por qué no se sientan los dos?"]],
 make(c){return{task:["You see Frank outside. He goes to the door, stops, and walks away. It's the fourth time. Tell Kyle.","Ves a Frank afuera. Llega a la puerta, se detiene y se va. Es la cuarta vez. Díselo a Kyle."],turns:[
  {easy:[["Who is that man outside?","¿Quién es ese hombre de afuera?"],["Who's that guy at the door?","¿Quién es ese de la puerta?"]],ask:["outside","Not inside the building.","Outside = afuera."],
   nt:"Dad = papá; father = padre (más formal). At the door = en la puerta. In the door sería ¡dentro de la madera!",
   npc:[c.g[0]+" There's somebody at the door. He comes and goes.",c.g[1]+" Hay alguien en la puerta. Va y viene."],opts:[
   O("Kyle... I think your dad is here.","Kyle... creo que está aquí tu papá.","ok",{go:"no"}),
   O("That's Frank, from the warehouse. Your father, right?","Es Frank, el del almacén. Tu papá, ¿verdad?","ok",{go:"no"})]},
  {id:"no",easy:[["We do not talk much. He only talks about work.","No hablamos mucho. Él solo habla de trabajo."],["We don't really talk.","La verdad, no hablamos."]],ask:["argue","Argue = fight with words.","Argue = discutir, pelear hablando."],
   nt:"Discuss = conversar un tema; argue = discutir (pelear). ¡Falso amigo clásico! Birthday = cumpleaños.",
   npc:["...Oh. We don't really talk. He forgot my birthday, I got angry, he shouted, I left. That was a year ago.","...Ah. La verdad, no hablamos. Olvidó mi cumpleaños, me enojé, gritó, me fui. Eso fue hace un año."],opts:[
   O("He walked to that door four times, Kyle. He's trying.","Llegó a esa puerta cuatro veces, Kyle. Está haciendo el intento.","ok",{go:"what"}),
   O("What do you want to happen?","¿Tú qué quisieras que pasara?","ok",{go:"want"}),
   O("You discussed with your father?","¿Discutiste con tu papá?","bad",{fb:["Discuss = talk calmly. For a fight: You argued with your father? Then help him: He's trying.","Discuss = conversar. Para pelear: You argued with your father? Y ayúdalo: He's trying."]})]},
  {id:"want",nt:"Invite = invitar. Finish line = meta. I just want him to... = solo quiero que él...",
   npc:["...I ran nine marathons. I always look at the people at the finish line. I just want to see him there. One time.","...He corrido nueve maratones. Siempre miro a la gente en la meta. Solo quiero verlo ahí. Una vez."],go:"what",opts:[O("Does he know that? People can't read minds.","¿Y él lo sabe? La gente no lee la mente.")]},
  {id:"what",easy:[["What do I say to him? I do not know how to start.","¿Qué le digo? No sé cómo empezar."],["How do I even break the ice?","¿Y cómo rompo el hielo?"]],ask:["break the ice","Start a difficult conversation.","Break the ice = romper el hielo."],
   nt:"Break the ice = romper el hielo. Algo sencillo funciona: una pregunta, un café, un partido.",
   npc:["I don't know what to say to him. How do you break the ice after a year?","No sé qué decirle. ¿Cómo se rompe el hielo después de un año?"],opts:[
   O("Start small. “Hi, Dad. Do you want some coffee?”","Empieza por algo pequeño: “Hola, papá. ¿Quieres un café?”","ok",{go:"frank"}),
   O("Ask him about football. The Bears won yesterday.","Pregúntale por el fútbol. Ayer ganaron los Bears.","ok",{go:"frank"}),
   O("With a hammer!","¡Con un martillo!","bad",{fb:["Only real ice! Say: Start small. “Hi, Dad. Do you want some coffee?”","¡Eso es para hielo de verdad! Di: Start small. “Hi, Dad. Do you want some coffee?”"]})]},
  {id:"frank",by:"frank",easy:[["I was only passing by. Is he... is my son here?","Solo pasaba por aquí. ¿Está... está mi hijo?"],["I was just... in the neighborhood. Is the kid here?","Yo solo... andaba por aquí. ¿Está el muchacho?"]],ask:["neighborhood","The streets near a place.","Neighborhood = barrio."],
   nt:"(Sales a la puerta. Es Frank, y NO está gritando.) I was just in the neighborhood = pasaba por aquí: la excusa universal.",
   npc:["(You open the door.) OH! I was, uh... in the neighborhood. I'm looking for... a treadmill. (He has a gift bag in his hand.)","(Abres la puerta.) ¡AH! Yo, eh... pasaba por aquí. Busco... una cinta de correr. (Trae una bolsa de regalo en la mano.)"],opts:[
   O("Frank. He's inside. And he wants to see you.","Frank. Está adentro. Y quiere verlo.","ok",{go:"gift"}),
   O("The treadmills are next to your son.","Las cintas están junto a su hijo.","ok",{go:"gift"})]},
  {id:"gift",by:"frank",easy:[["I am not good at this. I only know how to shout.","No soy bueno para esto. Solo sé gritar."],["I'm lousy at this stuff.","Soy malísimo para estas cosas."]],ask:["gift","A gift is a present.","Gift = regalo."],
   nt:"To be good at / bad at = ser bueno / malo para algo. Lousy (lauzi) = pésimo.",
   npc:["I forgot his birthday. Then I bought this the next day. It's been in my truck for a year. What if he doesn't want it?","Olvidé su cumpleaños. Le compré esto al otro día. Lleva un año en mi camioneta. ¿Y si no lo quiere?"],opts:[
   O("Tell him just that. The truth, without shouting.","Dígale justo eso. La verdad, sin gritar.","ok",{go:"meet"}),
   O("Blood is thicker than water, Frank. Come in.","La sangre llama, Frank. Pase.","ok",{go:"meet"}),
   O("Blood is water, Frank.","La sangre es agua, Frank.","bad",{fb:["The opposite! Blood is thicker than water: family is stronger.","¡Al revés! Blood is thicker than water: la familia es más fuerte."]})]},
  {id:"meet",by:"kyle",nt:"(Silencio larguísimo. Los dos se miran los zapatos: ¡el mismo gesto!) Like father, like son = de tal palo, tal astilla.",
   npc:["...Hi, Dad. Do you... want some coffee?","...Hola, papá. ¿Quieres... un café?"],opts:[
   O("(You bring two chairs, and you go very far away. Three feet.)","(Traes dos sillas y te vas lejísimos. A un metro.)","ok",{go:"open"}),
   O("Why don't you two sit down? I'll get the coffee.","¿Por qué no se sientan los dos? Yo traigo el café.","ok",{go:"open"})]},
  {id:"open",by:"frank",nt:"Size ten = talla 10 de EE. UU. (unos 28 cm). Proud of = orgulloso de. (Son zapatos de correr.)",
   npc:["Yeah. Coffee. (Kyle opens the bag. Running shoes. Size ten, the right size.) The lady at the store said marathon people like these. I have all your race numbers on my fridge, kid. All nine.","Sí. Café. (Kyle abre la bolsa. Zapatos para correr. Talla diez, la correcta.) La señora de la tienda dijo que a los de maratón les gustan estos. Tengo todos tus números en mi refrigerador, hijo. Los nueve."],opts:[
   O("(You bring the coffee. Both of them have something in their eye.)","(Traes el café. A los dos se les metió algo en el ojo.)","ok",{go:"end"}),
   O("Frank, the next marathon is in October.","Frank, el próximo maratón es en octubre.","ok",{go:"end"})]},
  {id:"end",by:"kyle",nt:"Finish line = meta. Loud = ruidoso, que grita. Por una vez, gritar va a servir de algo.",
   npc:["Dad... I run in October. Could you come? To the finish line?","Papá... corro en octubre. ¿Podrías venir? ¿A la meta?"],opts:[
   O("(You look at Frank. Say yes, Frank. Say YES.)","(Miras a Frank. Diga que sí, Frank. Diga que SÍ.)","ok",{out:"good",re:["(Frank stands up.) COULD I COME? THEY'LL HEAR ME IN CHICAGO! (Kyle laughs. For the first time, he likes the noise.)","(Frank se para.) ¿QUE SI PUEDO? ¡ME VAN A OÍR EN CHICAGO! (Kyle se ríe. Por primera vez, le gusta el ruido.)"]}),
   O("I'll make the sign with Andre.","Yo hago el cartel con Andre.","ok",{out:"good",re:["(Frank, very serious.) Big letters. K-Y-L-E. ...And no cake for Andre.","(Frank, muy serio.) Letras grandes. K-Y-L-E. ...Y nada de pastel para Andre."]}),
   O("My work here is done. (You walk into the glass door.)","Mi trabajo aquí terminó. (Chocas con la puerta de vidrio.)","ok",{out:"fair",re:["(The Kowalskis laugh together. It was worth the pain.) Are you okay? Rest, ice...","(Los dos Kowalski se ríen a la vez. Valió la pena el golpe.) ¿Está bien? Reposo, hielo..."]})]}]}}},

/* 10 ---------- the wrong bag ---------- */
{id:"g_lost",lv:2,who:["chloe"],cast:["chloe","andre"],help:1,title:["This is not my bag","Esta no es mi bolsa"],
 sum:["You open your gym bag. Inside there are six boxes of chicken and very big shoes. Describe your bag, and find it.","Abres tu bolsa del gimnasio. Adentro hay seis cajas de pollo y unos zapatos enormes. Describe la tuya y encuéntrala."],idioms:["drawblank","jumphoops"],
 keys:[["This isn't my bag.","Esta no es mi bolsa."],["Mine is black, with a red zipper.","La mía es negra, con cierre rojo."],["I forgot my locker combination.","Olvidé la combinación de mi casillero."],["Somebody took it by mistake.","Alguien se la llevó por error."],["What's inside?","¿Qué hay adentro?"],["Is there a lost and found?","¿Hay objetos perdidos?"]],
 make(c){return{task:["Your bag has your keys, your phone and your lunch. This one has chicken. A LOT of chicken. Go to the front desk.","En tu bolsa están tus llaves, tu teléfono y tu almuerzo. En esta hay pollo. MUCHO pollo. Ve a la recepción."],turns:[
  {easy:[["What is the problem?","¿Cuál es el problema?"],["What's up? You look lost.","¿Qué pasa? Trae cara de duda."]],ask:["front desk","The place where you ask for help when you come in.","Front desk = recepción."],
   nt:"By mistake = por error. Mine = la mía / el mío; yours = suyo; his, hers.",
   npc:[c.g[0]+" Leaving already?",c.g[1]+" ¿Ya se va?"],opts:[
   O("Chloe, this isn't my bag. Somebody took mine by mistake.","Chloe, esta no es mi bolsa. Alguien se llevó la mía por error.","ok",{go:"desc"}),
   O("I have a problem. My lunch is now six boxes of chicken.","Tengo un problema. Mi almuerzo ahora son seis cajas de pollo.","ok",{go:"desc"}),
   O("This is not the mine.","Esta no es la mía.","bad",{fb:["Without “the”: This isn't mine. Or: This isn't my bag.","Sin “the”: This isn't mine. O: This isn't my bag."]})]},
  {id:"desc",easy:[["What is your bag like? What color is it?","¿Cómo es su bolsa? ¿De qué color es?"],["What's it look like?","¿Cómo es?"]],ask:["look like","What does it look like? = describe it.","What does it look like? = ¿cómo es?"],
   nt:"What does it look like? = ¿cómo es (por fuera)? Zipper = cierre; strap = correa; pocket = bolsillo.",
   npc:["Oh no! Everybody has a black bag here! What does yours look like?","¡Ay, no! ¡Aquí todos tienen bolsa negra! ¿Cómo es la suya?"],opts:[
   O("It's black, with a red zipper and a broken strap.","Es negra, con cierre rojo y una correa rota.","ok",{go:"lost"}),
   O("It's black. But there's a little yellow duck on the zipper.","Es negra. Pero tiene un patito amarillo en el cierre.","ok",{go:"lost"})]},
  {id:"lost",easy:[["Look in this box. People leave many things here.","Busque en esta caja. La gente deja muchas cosas aquí."],["Check the lost and found!","¡Mire en objetos perdidos!"]],ask:["lost and found","The box for things that people forget.","Lost and found = objetos perdidos."],
   nt:"Lost and found = objetos perdidos. Single = uno solo, sin pareja (los calcetines, y a veces la gente).",
   npc:["Let's look in the lost and found. (She opens a box.) Eleven single socks... a wedding ring... teeth?! TEETH! ...No bag.","Vamos a ver en objetos perdidos. (Abre una caja.) Once calcetines sin pareja... un anillo de bodas... ¡¿dientes?! ¡DIENTES! ...Ninguna bolsa."],opts:[
   O("Whose teeth are those?!","¡¿De quién son esos dientes?!","ok",{go:"teeth"}),
   O("Maybe I put it in my locker.","Quizás la dejé en mi casillero.","ok",{go:"locker"})]},
  {id:"teeth",nt:"One tooth, two teeth (como foot, feet). False teeth = dentadura postiza. Whose? = ¿de quién?",
   npc:["I don't know! They've been smiling at me since Monday! Did you look in your locker?","¡No sé! ¡Me sonríen desde el lunes! ¿Ya buscó en su casillero?"],go:"locker",opts:[O("My locker! Good idea. And good luck with the teeth.","¡Mi casillero! Buena idea. Y suerte con los dientes.")]},
  {id:"locker",easy:[["What is the number for the lock?","¿Cuál es el número del candado?"],["What's your combination?","¿Cuál es su combinación?"]],ask:["combination","The secret numbers that open a lock.","Combination = combinación del candado."],
   nt:"Locker = casillero; lock = candado. Draw a blank = quedarse en blanco (literal: sacar un papelito vacío).",
   npc:["Locker 27. What's your combination?","Casillero 27. ¿Cuál es su combinación?"],opts:[
   O("It's... it's... I'm drawing a blank!","Es... es... ¡me quedé en blanco!","ok",{go:"hoops"}),
   O("I forgot it. It's my birthday... or my mother's.","Se me olvidó. Es mi cumpleaños... o el de mi mamá.","ok",{go:"hoops"}),
   O("I'm in white!","¡Estoy en blanco!","bad",{fb:["That means your clothes are white! Say: I'm drawing a blank.","¡Eso significa que vas de blanco! Di: I'm drawing a blank."]})]},
  {id:"hoops",easy:[["To open it I need an ID, a form, and Jake's signature.","Para abrirlo necesito una identificación, un formulario y la firma de Jake."],["Ugh. I need a form, your ID, and Jake.","Uf. Necesito un formulario, su identificación y a Jake."]],ask:["form","A paper with spaces to write your information.","Form = formulario."],
   nt:"Jump through hoops = pasar por mil trámites (como los perros del circo que saltan aros). Hoop = aro.",
   npc:["I can cut the lock, but I need a form, your ID, and Jake's signature. And your ID is...?","Puedo cortar el candado, pero necesito un formulario, su identificación y la firma de Jake. ¿Y su identificación está...?"],opts:[
   O("...In my bag. Chloe, do I have to jump through hoops for my own socks?","...En mi bolsa. Chloe, ¿mil trámites por mis propios calcetines?","ok",{go:"think"}),
   O("In the bag that we can't find.","En la bolsa que no aparece.","ok",{go:"think"})]},
  {id:"think",nt:"Who + verbo: Who eats chicken six times a day? (sin “does”: who es el sujeto). ¡Piensa como Mark Brooks!",
   npc:["Okay, let's think like detectives. Six boxes. Chicken, rice... broccoli. Size fourteen shoes. Who eats that six times a day?","Bueno, pensemos como detectives. Seis cajas. Pollo, arroz... brócoli. Zapatos talla catorce. ¿Quién come eso seis veces al día?"],opts:[
   O("ANDRE!","¡ANDRE!","ok",{go:"andre"}),
   O("Chicken, rice, broccoli... I know this song. It's Andre!","Pollo, arroz, brócoli... esa canción me la sé. ¡Es Andre!","ok",{go:"andre"}),
   O("Who does eat it?","¿Quién lo come?","bad",{fb:["Without “does”: Who eats it? And the answer is... ANDRE!","Sin “does”: Who eats it? Y la respuesta es... ANDRE!"]})]},
  {id:"andre",by:"andre",easy:[["I am sorry! I opened the bag and I found... a doughnut.","¡Perdón! Abrí la bolsa y encontré... una dona."],["My bad! I found a doughnut in there!","¡Culpa mía! ¡Había una dona ahí!"]],ask:["my bad","My bad = it was my mistake.","My bad = culpa mía."],
   nt:"My bad = culpa mía (informal). Doughnut / donut = dona. (Andre tiene azúcar en la nariz.)",
   npc:["(He comes in with a black bag and a little sugar on his nose.) My bad! I took the wrong bag. I opened it, and there was... a doughnut.","(Entra con una bolsa negra y un poco de azúcar en la nariz.) ¡Culpa mía! Me llevé la bolsa equivocada. La abrí y había... una dona."],opts:[
   O("WAS? There WAS a doughnut?","¿HABÍA? ¿HABÍA una dona?","ok",{go:"end"}),
   O("Andre. Look me in the eye. Where's my doughnut?","Andre. Míreme a los ojos. ¿Dónde está mi dona?","ok",{go:"end"})]},
  {id:"end",by:"andre",nt:"Fall off the wagon = recaer (¿te acuerdas?). Even = a mano: now we're even.",
   npc:["...I fell off the wagon. It had chocolate. I'm not made of stone! Please take some chicken. Take TWO.","...Me caí de la carreta. Tenía chocolate. ¡No soy de piedra! Por favor, llévese pollo. Llévese DOS."],opts:[
   O("Ha! Now we're even. And tomorrow you get back on the wagon.","¡Ja! Quedamos a mano. Y mañana se vuelve a subir a la carreta.","ok",{out:"good",re:["A hundred and two times! (He puts a ribbon on his bag. It's pink. No more mistakes.)","¡Ciento dos veces! (Le pone un moño a su bolsa. Es rosado. No más errores.)"]}),
   O("Keep the chicken. Tomorrow I'll bring two doughnuts.","Quédese con el pollo. Mañana traigo dos donas.","ok",{out:"good",re:["Two? One for you, and one for... (whisper) Don't tell Jake.","¿Dos? Una para usted y otra para... (susurro) No le diga a Jake."]}),
   O("Check the bag next time, okay?","La próxima vez revise la bolsa, ¿sí?","ok",{out:"fair",re:["Yes. Sorry. (To Chloe.) Hey, did anybody find my grandpa's teeth?","Sí. Perdón. (A Chloe.) Oye, ¿alguien encontró los dientes de mi abuelo?"]})]}]}}}
];
SH_STORES.gym={name:"Villa Alta Gym",place:"the gym",back:"placeMenu",cast:["chloe","jake","lexi","andre","kyle"],sit:SH_GYM,list:()=>SH_GYM,
 intro:["Welcome to the gym! Join, dance, stretch, run... and don't throw in the towel.","¡Al gimnasio! Inscríbete, baila, estírate, corre... y no tires la toalla."]};
