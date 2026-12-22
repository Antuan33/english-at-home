/* English at Home · content (help language: Spanish) · shopping center · what the six stores share: moods, greetings, idioms, paying at the register, "help me" questions
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 raj:{name:"Raj Patel",short:"Raj",job:"Owner",rate:1.05,pitch:.95},
 ethan:{name:"Ethan Cole",short:"Ethan",job:"Phones and computers",rate:1.15,pitch:1.1},
 mark:{name:"Mark Brooks",short:"Mark",job:"Repairs",rate:.88,pitch:.85},
 bet:{name:"Bet Walker",short:"Bet",job:"Your neighbor",rate:.78,pitch:1.05,f:1}});

const SH_MOOD={happy:["in a good mood","de buen humor"],busy:["very busy","muy ocupado"],tired:["tired","cansado"]};
Object.assign(SH_GREET,{
 raj:{happy:["Welcome, welcome, my friend! What a beautiful day!","¡Bienvenido, bienvenido, amigo! ¡Qué día tan bonito!"],
  busy:["Hi there! Make it quick, my friend, it's a busy day.","¡Hola! Rápido, amigo, hoy hay mucho trabajo."],
  tired:["Hello, my friend. Long day today.","Hola, amigo. Hoy fue un día largo."]},
 ethan:{happy:["Hey! Oh, cool, a customer!","¡Hola! ¡Qué bien, un cliente!"],
  busy:["Hi! Sorry, it's crazy today, but I've got a minute.","¡Hola! Perdón, hoy es una locura, pero tengo un minuto."],
  tired:["Hey... sorry, I was up all night writing code.","Hola... perdón, estuve toda la noche programando."]},
 mark:{happy:["Hey, neighbor! Good to see you.","¡Hola, vecino! Qué gusto verte."],
  busy:["Hey, neighbor! I've got three TVs on my table, but I'm all yours.","¡Hola, vecino! Tengo tres televisores en la mesa, pero soy todo tuyo."],
  tired:["Hey, neighbor. It's been a long morning.","Hola, vecino. Ha sido una mañana larga."]}});
Object.assign(SH_RUDE,{raj:["Hmm. No need to be rude, my friend.","Hmm. No hace falta ser descortés, amigo."],
 bet:["Old? Oh my. That is not a nice thing to say, dear.","¿Vieja? Ay, por favor. Eso no se dice, querido."],
 ethan:["Oh... um, okay. Sure.","Ah... eh, bueno. Claro."],mark:["Easy there, neighbor.","Tranquilo, vecino."]});

/* idioms: what it means in simple English, another example, and Spanish */
Object.assign(SH_ID,{
 rightway:["Right this way","Follow me. I'll show you where it is.","Your table is ready. Right this way.","Por aquí, sígame."],
 goodone:["Have a good one","Have a good day. People say it when they say goodbye.","Thanks for coming in. Have a good one!","Que te vaya bien. Que tengas un buen día."],
 fritz:["On the fritz","Not working well. Broken.","My car radio is on the fritz again.","Fallando, descompuesto."],
 running:["Up and running","Working again.","The internet is up and running again.","Funcionando otra vez."],
 lastlegs:["On its last legs","Very old and almost dead.","My old car is on its last legs.","En las últimas, a punto de morir."],
 bells:["Bells and whistles","Extra features that you don't really need.","I want a simple phone, no bells and whistles.","Funciones extra, lujos que no necesitas."],
 goodcall:["Good call","Good decision.","You took an umbrella? Good call. It's raining.","Buena decisión."],
 steal:["It's a steal","It's very cheap. It's a great price.","Only ten dollars for these shoes? It's a steal!","Es una ganga."],
 bank:["Break the bank","Cost too much money.","A nice dinner doesn't have to break the bank.","Costar una fortuna."],
 halfway:["Meet me halfway","Let's both give a little and agree in the middle.","You want twenty dollars and I want ten. Can you meet me halfway, at fifteen?","Lleguemos a un punto medio."],
 pass:["I'll pass","No, thank you. It is a polite way to say no.","More cake? Thanks, but I'll pass.","Paso, no gracias."],
 fineprint:["Read the fine print","Read the small, important details of a contract.","Read the fine print before you sign.","Leer la letra chica (la letra pequeña)."],
 lemon:["A lemon","A product that has problems again and again.","I bought a used car, but it was a lemon.","Un producto que salió malo."],
 straw:["The last straw","The last problem. Now I can't accept any more.","He was late again. That's the last straw!","La gota que rebalsó el vaso."],
 bear:["Bear with me","Please be patient. Wait a moment.","Bear with me, I'm looking for your file.","Tenme paciencia, espera un momento."],
 outdoor:["Just in case","To be ready if something happens.","Take an umbrella, just in case.","Por si acaso."],
 shift:["Count me in","I want to join. Include me.","Pizza on Friday? Count me in!","Cuenta conmigo."],
 yourself:["Just bring yourself","Don't bring anything. Only come.","It's my party. Just bring yourself!","No traigas nada, solo ven tú."],
 throwin:["Throw in","To give something extra for free when you buy.","Buy the TV and I'll throw in the cable.","Regalar algo extra con la compra."],
 giftrec:["Gift receipt","A receipt without the price, to return or exchange a gift.","Put a gift receipt in the box, please.","Recibo de regalo (sin precio)."],
 myth:["It's a myth","Many people believe it, but it isn't true.","Rice for a wet phone? It's a myth.","Es un mito, no es verdad."],
 fromnow:["From now on","Starting now and always in the future.","From now on, I'll back up my photos.","De ahora en adelante."],
 offon:["Turn it off and on again","Restart a machine. The first thing every technician asks.","Did you turn it off and on again?","Apagarlo y volver a prenderlo."],
 getit:["Get it?","Do you understand the joke?","I don't get it. Can you explain?","¿Lo captas? ¿Entiendes el chiste?"],
 nobig:["No big deal","It's not a problem. It's not important.","You forgot the receipt? No big deal.","No pasa nada, no es problema."],
 speakup:["Speak up","Talk louder, please.","Speak up, dear. I can't hear you.","Habla más fuerte."],
 backinmyday:["Back in my day","When I was young, many years ago.","Back in my day, we wrote letters.","En mis tiempos."],
 lifesaver:["You're a lifesaver","Thank you, you helped me a lot.","You brought me an umbrella? You're a lifesaver!","¡Me salvaste! Me ayudaste muchísimo."]});

/* A situation returns {task, turns}. A turn: {by, npc:[en,es], hint?:[en,es], opts:[{t:[en,es], k:"ok"|"rude"|"bad", fb?, out?, re?}]}
   ok = right answer, rude = it works but sounds rude (the clerk reacts), bad = wrong (correction, try again).
   An option with "out" ends the visit (good, fair or poor result) and the clerk answers with "re". */
const O=(en,es,k="ok",x={})=>Object.assign({t:[en,es],k},x);
/* v3.42: paying at the register, with branches. Cash and card lead to different dialogues (debit: PIN and cash back; credit: sign). */
function shPay(tot,by,first){const T="$"+tot.toFixed(2),bill=tot<20?20:tot<50?50:100,ch="$"+(bill-tot).toFixed(2);
 return[
 {id:"reg",by,nt:"Did you find everything okay? = ¿Encontraste todo bien? Lo preguntan en casi todas las cajas de EE. UU. No confundas find (encontrar) con fine (bien).",
  npc:[(first?first[0]+" ":"")+"Did you find everything okay?",(first?first[1]+" ":"")+"¿Encontraste todo bien?"],opts:[
  O("Yes, thank you.","Sí, gracias."),
  O("Yes, thanks. Everything was easy to find.","Sí, gracias. Todo fue fácil de encontrar."),
  O("Yes, I'm fine, thank you.","Sí, estoy bien, gracias.","bad",{fb:["Careful: find (encontrar) is not fine (bien). He asks if you found everything. Say: Yes, thank you.","Cuidado: find (encontrar) no es fine (bien). Pregunta si encontraste todo. Di: Yes, thank you."]})]},
 {by,nt:"Your total is... = el total es... Cash or card? = ¿efectivo o tarjeta? Tú eliges: cada respuesta lleva a otra conversación.",
  npc:["Your total is "+T+". Cash or card?","El total es "+T+". ¿Efectivo o tarjeta?"],opts:[
  O("Cash.","En efectivo.","ok",{go:"cash"}),
  O("Card, please.","Con tarjeta, por favor.","ok",{go:"card"}),
  O("Yes, please.","Sí, por favor.","bad",{fb:["It's a choice: cash or card? Choose one.","Es una elección: ¿efectivo o tarjeta? Elige uno."]})]},
 {id:"cash",by,nt:"Out of twenty? = ¿de veinte? El cajero repite con qué billete pagas para calcular el vuelto. Here you go = aquí tiene.",
  npc:[T+", out of "+bill+"?",T+", ¿de "+bill+"?"],hint:["You give him a $"+bill+" bill.","Le das un billete de $"+bill+"."],opts:[
  O("Yes, here you go.","Sí, aquí tiene."),
  O("No, I'm from Peru.","No, soy de Perú.","bad",{fb:["“Out of "+bill+"” is not about where you are from. He means: you pay with a $"+bill+" bill. Say: Yes, here you go.","“Out of "+bill+"” no pregunta de dónde eres. Quiere decir: pagas con un billete de $"+bill+". Di: Yes, here you go."]})]},
 {by,nt:"Change = el vuelto. Do you need a bag? = ¿necesitas bolsa? En muchas tiendas la bolsa cuesta unos centavos. I'll carry it = lo llevo en la mano.",
  npc:["Here's your change: "+ch+". Do you need a bag?","Aquí tienes tu vuelto: "+ch+". ¿Necesitas bolsa?"],opts:[
  O("No, thanks. I'll carry it.","No, gracias. Lo llevo en la mano.","ok",{go:"end"}),
  O("Yes, please.","Sí, por favor.","ok",{go:"end"})]},
 {id:"card",by,nt:"Go ahead = adelante. Insert = meter la tarjeta. Debit = débito, sale de tu cuenta del banco. Credit = crédito, lo pagas después.",
  npc:["Go ahead and insert your card. Debit or credit?","Adelante, mete tu tarjeta. ¿Débito o crédito?"],opts:[
  O("Debit.","Débito.","ok",{go:"debit"}),
  O("Credit.","Crédito.","ok",{go:"credit"}),
  O("Yes, I have a card.","Sí, tengo tarjeta.","bad",{fb:["He knows you have a card. He asks what kind: debit or credit?","Ya sabe que tienes tarjeta. Pregunta de qué tipo: ¿débito o crédito?"]})]},
 {id:"debit",by,nt:"PIN = tu clave de 4 números. Cash back = en EE. UU., si pagas con débito puedes sacar efectivo en la caja, como en un cajero automático. No es lo mismo que money back (devolución).",
  npc:["Enter your PIN, please. Would you like any cash back?","Ingresa tu clave, por favor. ¿Quieres retirar efectivo?"],opts:[
  O("No, thanks.","No, gracias.","ok",{go:"end"}),
  O("Yes, twenty dollars, please.","Sí, veinte dólares, por favor.","ok",{go:"end"}),
  O("Yes. I want my money back.","Sí. Quiero que me devuelva mi dinero.","bad",{fb:["Money back is a refund. Cash back means taking cash from your bank account here. Say: No, thanks, or: Yes, twenty dollars, please.","Money back es una devolución. Cash back es sacar efectivo de tu cuenta aquí en la caja. Di: No, thanks, o: Yes, twenty dollars, please."]})]},
 {id:"credit",by,nt:"Approved = aprobado. Sign = firmar (la g no suena: “sain”). Sing = cantar. On the screen = en la pantalla.",
  npc:["It's approved. Please sign on the screen.","Está aprobado. Por favor, firma en la pantalla."],opts:[
  O("Sure. Done.","Claro. Listo.","ok",{go:"end"}),
  O("Sing? Here?","¿Cantar? ¿Aquí?","bad",{fb:["Sign (firmar) is not sing (cantar)! Write your name on the screen. Say: Sure. Done.","¡Sign (firmar) no es sing (cantar)! Escribe tu nombre en la pantalla. Di: Sure. Done."]})]},
 {id:"end",by,nt:"Here's your receipt = aquí está tu recibo. Have a good one = que te vaya bien. La respuesta típica es Thanks, you too! (gracias, igualmente).",
  npc:["Here's your receipt. Have a good one!","Aquí está tu recibo. ¡Que te vaya bien!"],opts:[
  O("Thanks, you too!","¡Gracias, igualmente!","ok",{out:"good",re:by==="ethan"?["Enjoy the game!","¡Disfruta el partido!"]:["Come back soon, my friend!","¡Vuelve pronto, amigo!"]}),
  O("Yes, I have a good one.","Sí, tengo uno bueno.","bad",{fb:["It's not a question. “Have a good one” means “have a good day.” Answer: Thanks, you too!","No es una pregunta. “Have a good one” significa “que tengas un buen día”. Responde: Thanks, you too!"]})]}]}
const SH_HELPQ=[["rep","Sorry, I didn't catch that. Can you say it again?","Perdón, no te entendí. ¿Lo puedes repetir?"],["slow","Could you speak more slowly, please?","¿Podrías hablar más despacio, por favor?"],["easy","Sorry, I don't understand. Can you say it in other words?","Perdón, no entiendo. ¿Lo puedes decir con otras palabras? (te da una forma formal y otra informal)"],["ask","",""]];

Object.assign(SH_ID,{
 noobject:["Money is no object","Price is not important; I can pay any amount.","For my mother's birthday, money is no object.","El dinero no es problema."],
 toast:["Be toast", "Be completely ruined or finished (informal).", "The battery's toast. We need a new one.", "Estar frito, arruinado."],
 famouslast:["Famous last words", "Said as a joke when someone says something that will probably be wrong.", "“I won't drop it again.” Famous last words!", "Eso dices ahora (en broma)."],
 comeby:["Come by", "Visit a place for a short time.", "I'll come by after work and take a look.", "Pasar por un lugar un ratito."],
 shoot:["Shoot!", "Go ahead, tell me (informal).", "“Can I ask you something?” “Sure, shoot.”", "Dime, adelante (informal)."],
 haulaway:["Haul away", "Take something big and heavy away.", "We'll haul away your old fridge for free.", "Llevarse algo grande y pesado."],
 soonerbetter:["The sooner, the better", "As soon as possible is best.", "When do you need it? The sooner, the better!", "Mientras antes, mejor."],
 yourcall:["Your call", "You decide; it's your decision.", "New TV or refund? Your call.", "Tú decides."],
 makeitup:["Make it up to you", "Do something nice because you caused a problem.", "Sorry I was late. Let me make it up to you: dinner's on me.", "Compensarte."],
 murphy:["Murphy's Law", "If something can go wrong, it will go wrong.", "The TV died at the best part. Murphy's Law!", "La ley de Murphy."],
 busted:["Busted!", "Caught doing something wrong (informal).", "Tyler was using my WiFi. Busted!", "¡Pillado!"],
 kickoff:["Get kicked off", "Be removed or thrown out (of a network, a game, a team).", "Everybody got kicked off the WiFi.", "Quedar fuera, ser expulsado."],
 hang:["Get the hang of it", "Learn how to do something well after some practice.", "Computers are hard at first, but you'll get the hang of it.", "Agarrarle la mano a algo."],
 stuck:["Get stuck", "Not know how to continue; be unable to move.", "If you get stuck, call me.", "Quedarse trabado."],
 readyas:["Ready as I'll ever be", "I'm as ready as possible (maybe a little nervous).", "Are you ready for the interview? Ready as I'll ever be!", "Más listo no voy a estar."],
 nutshell:["In a nutshell", "In a few words; a short summary.", "In a nutshell: it's loud, it's easy, and it's cheap.", "En pocas palabras."],
 freecharge:["Free of charge", "Free; you don't pay anything.", "Delivery is free of charge.", "Gratis, sin costo."],
 whitelie:["A white lie", "A small lie to be nice and not hurt someone's feelings.", "I said I loved the gift. It was a white lie.", "Una mentirita piadosa."],
 regift:["Regift", "Give someone a present that somebody gave to you.", "I didn't need the coffee maker, so I regifted it.", "Volver a regalar un regalo."],
 honesty:["Honesty is the best policy", "It's always better to tell the truth.", "Tell them the truth. Honesty is the best policy.", "La honestidad es lo mejor."]/*ID+*/});

/* the people, greetings and idioms of the other five stores (all the idioms together make "My expressions") */
Object.assign(SH_CAST,{
 sue:{name:"Sue Miller",short:"Sue",job:"Owner, your neighbor",rate:1.1,pitch:1.05,f:1},
 jasmine:{name:"Jasmine Carter",short:"Jasmine",job:"Hair stylist",rate:1.12,pitch:1.15,f:1},
 tony:{name:"Tony Russo",short:"Tony",job:"Barber",rate:.95,pitch:.85}});
Object.assign(SH_GREET,{
 sue:{happy:["Oh my gosh, hi, honey! Come in, come in!","¡Ay, Dios mío, hola, cariño! ¡Pasa, pasa!"],busy:["Hi, honey! It's a crazy day, but come in!","¡Hola, cariño! Hoy es un día de locos, ¡pero pasa!"],tired:["Hi, honey. Oh, my feet hurt today. Come in.","Hola, cariño. Ay, hoy me duelen los pies. Pasa."]},
 jasmine:{happy:["Hey, girl! Oh, sorry, hey, you! Welcome!","¡Hola, amiga! Ay, perdón, ¡hola a ti! ¡Bienvenido!"],busy:["Hi! Give me one sec, okay? Hi!","¡Hola! Dame un segundo, ¿sí? ¡Hola!"],tired:["Hey... sorry, I need more coffee. Hi!","Hola... perdón, necesito más café. ¡Hola!"]},
 tony:{happy:["Hey, how you doin'? Sit down, sit down!","¡Hola! ¿Cómo estás? ¡Siéntate, siéntate!"],busy:["Hey! Three guys before you, but sit down, sit down.","¡Hola! Hay tres antes que tú, pero siéntate, siéntate."],tired:["Hey, how you doin'? Me? Eh, my back. Sit down.","¡Hola! ¿Cómo estás? ¿Yo? Eh, mi espalda. Siéntate."]}});
Object.assign(SH_RUDE,{sue:["Well! No need to be rude, honey.","¡Vaya! No hace falta ser descortés, cariño."],jasmine:["Okay... the attitude? Not cute.","Bueno... ¿esa actitud? Nada linda."],tony:["Hey, hey! Manners, my friend.","¡Oye, oye! Modales, amigo."]});
Object.assign(SH_ID,{
 trim:["Just a trim","A small haircut. Only the ends.","Not too short, please. Just a trim.","Solo las puntas, un corte pequeño."],
 offtop:["A little off the top","Cut a little hair from the top of the head.","Can you take a little off the top?","Un poco arriba (cortar poco de arriba)."],
 booked:["Fully booked","There are no free appointments.","Sorry, we're fully booked on Saturday.","Sin citas libres, todo lleno."],
 pamper:["Pamper yourself","Do something nice and relaxing for yourself.","Take a day off and pamper yourself.","Consentirse, darse un gusto."],
 growback:["It'll grow back","Hair grows again, so it's not a big problem.","Don't cry about the haircut. It'll grow back.","Va a volver a crecer."],
 tea:["Spill the tea","Tell me the gossip, the news.","Come on, spill the tea! What happened?","Cuéntame el chisme."],
 grapevine:["I heard it through the grapevine","Somebody told somebody who told me.","Is it true? I heard it through the grapevine.","Me lo contaron, lo escuché por ahí."],
 sharp:["Look sharp","Look very nice and neat.","You look sharp in that suit!","Verse muy bien, elegante."],
 walkin:["Walk-in","A customer who comes without an appointment.","We take walk-ins on Tuesdays.","Cliente sin cita."],
 firstcome:["First come, first served","The first person who arrives gets served first.","No appointments. First come, first served.","Por orden de llegada."],
 tip:["Tip","Extra money you give for good service.","I left a twenty percent tip.","Propina."],
 knockdead:["Knock 'em dead","Good luck! Do a great job and impress them.","Big interview tomorrow? Knock 'em dead!","¡Que les vaya genial! ¡Impresiónalos!"],
 neckwoods:["This neck of the woods", "This area, this part of town.", "What brings you to this neck of the woods?", "Por estos lados, este barrio."],
 onhouse:["On the house", "Free; the business pays.", "The hot towel is on the house.", "Invita la casa, gratis."],
 squeezein:["Squeeze someone in", "Find a small space in a busy schedule for someone.", "We're busy, but I can squeeze you in at three.", "Hacerle un espacio a alguien."],
 slammed:["Slammed", "Extremely busy (informal).", "Sorry, we're slammed today.", "A full, llenísimo de trabajo."],
 notice:["Give notice", "Tell someone before something happens, so they have time.", "Please give us twenty-four hours' notice to cancel.", "Avisar con anticipación."],
 brownie:["Brownie points", "Points you win when you do something nice for someone.", "You cooked dinner? That's big brownie points!", "Puntos extra (por portarse bien)."],
 lipssealed:["My lips are sealed", "I won't tell anyone the secret.", "Don't worry. My lips are sealed.", "Mis labios están sellados."],
 mybad:["My bad", "My mistake, sorry (informal).", "Oops, I cut it too short. My bad!", "Fue mi culpa, mi error (informal)."],
 evenout:["Even out", "Make two sides the same.", "I'll even out both sides.", "Emparejar."],
 onme:["It's on me", "I'll pay for it.", "Next haircut is on me!", "Yo invito, corre por mi cuenta."],
 getthis:["Get this!", "Listen to this! (before surprising news)", "And get this: Dottie won at bingo!", "¡Escucha esto!"],
 liveandlet:["Live and let live", "Let people live their way; don't judge them.", "Six cats? Hey, live and let live.", "Vive y deja vivir."],
 lineup:["Line up (a beard)", "Make clean, straight edges with a razor.", "I'll trim your beard and line it up.", "Perfilar, marcar la línea."],
 nightaway:["Dance the night away", "Dance all night, until very late.", "At the wedding, we danced the night away.", "Bailar toda la noche."],
 safetyfirst:["Safety first", "Being careful is the most important thing.", "Safety first, let's do a patch test.", "La seguridad es lo primero."],
 slay:["Slay!", "(slang) You look amazing; you did great.", "That color? Slay!", "(jerga) ¡Te ves increíble! ¡Arrasaste!"],
 takeyears:["Take years off", "To make someone look younger.", "This color will take years off you.", "Quitarse años de encima, rejuvenecer."],
 periodt:["Periodt!", "(slang) End of discussion; that's final.", "You look amazing, periodt!", "(jerga) ¡Y punto! No hay más que hablar."],
 killtime:["Kill time", "Do something while you wait.", "Grab a coffee and kill some time.", "Matar el tiempo."],
 noshow:["No-show", "A person who has an appointment but doesn't come.", "My two o'clock is a no-show.", "Alguien que tiene cita y no aparece."],
 luckyday:["It's your lucky day", "Something good is happening to you by chance.", "A chair just opened up. It's your lucky day!", "Es tu día de suerte."],
 callahead:["Call ahead", "Phone before you go somewhere.", "Next Saturday, call ahead.", "Llamar antes (de ir)."],
 pencilin:["Pencil someone in", "Write down an appointment for someone.", "I can pencil you in for Tuesday.", "Anotar a alguien (para una cita)."],
 worthwait:["Worth the wait", "The result was so good that waiting was a good idea.", "The haircut was worth the wait.", "Valió la pena esperar."],
 fire:["It's fire", "(slang) It's amazing, really good.", "That haircut is fire!", "(jerga) Está buenísimo, increíble."],
 uptoyou:["It's up to you", "It's your decision.", "Card or cash? It's up to you.", "Depende de ti, tú decides."],
 hitsdiff:["Hits different", "(slang) It feels better or special, not like the others.", "Coffee in the morning hits different.", "(jerga) Se siente distinto, es otra cosa."],
 whenrome:["When in Rome (do as the Romans do)", "In a new place, follow the local customs.", "Here people tip. When in Rome!", "Donde fueres, haz lo que vieres."],
 butterflies:["Butterflies in your stomach", "A nervous feeling before something important.", "I always get butterflies before an interview.", "Nervios en el estómago (antes de algo importante)."],
 oldschool:["Old-school", "Traditional, from the old times.", "My boss is very old-school.", "A la antigua, tradicional."],
 sentyou:["Tell her I sent you", "Say my name, so she treats you well.", "Go see Vanessa. Tell her Sue sent you.", "Dile que yo te mandé."],
 gogetem:["Go get 'em!", "Go and succeed! Good luck!", "Big day tomorrow? Go get 'em!", "¡Ve por ellos! ¡A triunfar!"]/*ID+*/});

Object.assign(SH_CAST,{
 emily:{name:"Dr. Emily Shaw",short:"Dr. Shaw",job:"Veterinarian",rate:.9,pitch:1.05,f:1},
 owen:{name:"Owen Pierce",short:"Owen",job:"Pet store clerk, shy",rate:.95,pitch:.95}});
Object.assign(SH_GREET,{
 emily:{happy:["Hello there. Come in, take your time.","Hola. Pasa, con calma."],busy:["Hello. We're a little busy today, but come in.","Hola. Hoy estamos un poco ocupados, pero pasa."],tired:["Hi. Long night with a sick puppy. Come in.","Hola. Larga noche con un cachorro enfermo. Pasa."]},
 owen:{happy:["Oh, um, hi! Welcome to the pet store.","Ah, eh, ¡hola! Bienvenido a la tienda de mascotas."],busy:["Hi... sorry, one second... okay. Hi.","Hola... perdón, un segundo... listo. Hola."],tired:["Oh, hi. Sorry, I studied all night. Hi.","Ah, hola. Perdón, estudié toda la noche. Hola."]}});
Object.assign(SH_RUDE,{emily:["Let's all stay calm, please. The animals can feel it.","Mantengamos la calma, por favor. Los animales lo sienten."],owen:["Oh... um... sorry. I'm doing my best.","Ah... eh... perdón. Hago lo que puedo."]});
Object.assign(SH_ID,{
 picky:["A picky eater","Someone (or an animal) who only eats a few things they like.","My cat is a picky eater. She only eats chicken.","Mañoso para comer, que no come de todo."],
 cleanbill:["A clean bill of health","A doctor says you are completely healthy.","The vet gave him a clean bill of health.","Sano, con todo en orden (dicho por el médico)."],
 weather:["Under the weather","A little sick, not feeling well.","I'm a little under the weather today.","Un poco enfermo, decaído."],
 handful:["A handful","A person or animal that is hard to control, with too much energy.","That puppy is a handful!","Un torbellino, difícil de controlar."],
 fishout:["Like a fish out of water","Uncomfortable in a new or strange place.","On my first day in America, I felt like a fish out of water.","Como pez fuera del agua."],
 eyeout:["Keep an eye out","Watch and look for something.","Keep an eye out for a gray cat, please.","Estar atento, fijarse por si aparece algo."],
 cake:["A piece of cake","Very easy.","Feeding the cats? That's a piece of cake.","Pan comido, muy fácil."],
 fingers:["Fingers crossed","I hope it goes well.","My exam is tomorrow. Fingers crossed!","Cruzo los dedos, ojalá salga bien."],
 armleg:["Cost an arm and a leg","Be very expensive.","The surgery cost an arm and a leg.","Costar un ojo de la cara."],
 catbag:["Let the cat out of the bag","Tell a secret by accident.","Don't let the cat out of the bag about the party!","Irse de la lengua, revelar un secreto."],
 cuddle:["Cuddle","Hold someone close with love.","My cat loves to cuddle in the morning.","Acurrucarse, hacer mimos."],
 adopt:["Adopt, don't shop","Get a pet from a shelter, don't buy one.","Our motto is: adopt, don't shop!","Adopta, no compres."],
 allatonce:["All at once", "Everything at the same time.", "Don't change the food all at once.", "Todo de una vez."],
 gocrazy:["Go crazy for", "Love something very much.", "Cats go crazy for these treats.", "Volverse loco por algo."],
 smalltalk:["Small talk", "Light, friendly conversation about simple things.", "I'm not good at small talk.", "Charla casual, conversación ligera."],
 signup:["Sign me up!", "I want to join or register.", "A free rewards card? Sign me up!", "¡Inscríbeme! ¡Anótame!"],
 letknow:["Let me know", "Tell me (later).", "Let me know if she likes it.", "Avísame."],
 heavyside:["On the heavy side", "A polite way to say a little fat.", "Your cat is a little on the heavy side.", "Un poco pasado de peso."],
 cutback:["Cut back on", "Use or eat less of something.", "I need to cut back on sugar.", "Reducir, consumir menos."],
 isthing:["Is that a thing?", "(informal) Do people really do that? Does that exist?", "Cat toothpaste? Is that a thing?", "(informal) ¿Eso existe? ¿La gente hace eso?"],
 littlepinch:["Just a little pinch", "A shot or injection that only hurts a tiny bit.", "Don't worry, it's just a little pinch.", "Solo un pinchacito."],
 nothimself:["Not himself / herself", "Acting different, not normal (often a little sick).", "He's quiet today. He's just not himself.", "No es el mismo, está raro."],
 keepdown:["Keep food down", "Eat and not vomit.", "If he can't keep food down, call us.", "Retener la comida (sin vomitar)."],
 onmend:["On the mend", "Getting better after being sick.", "Good news: he's on the mend.", "Recuperándose, mejorando."],
 outwoods:["Out of the woods", "Out of danger; the worst part is over.", "She's still sick, but she's out of the woods.", "Fuera de peligro, ya pasó lo peor."],
 puppyeyes:["Puppy dog eyes", "A sweet, sad look to get what you want.", "Don't give me those puppy dog eyes!", "Ojitos de cachorro."],
 lovefirst:["Love at first sight", "Loving someone or something the first time you see them.", "When I saw that dog, it was love at first sight.", "Amor a primera vista."],
 sleepon:["Sleep on it", "Wait until tomorrow to make an important decision.", "It's a big decision. Let me sleep on it.", "Consultarlo con la almohada."],
 getsbetter:["It gets better", "Things improve with time.", "The first year is hard, but it gets better.", "Mejora con el tiempo."],
 ibet:["I bet...", "I'm almost sure.", "I bet she'll love it.", "Apuesto a que..."],
 littlebylittle:["Little by little", "Slowly, a small amount at a time.", "My English is improving little by little.", "Poco a poco."],
 needlehay:["Like looking for a needle in a haystack", "Very hard to find.", "Finding a gray cat at night is like looking for a needle in a haystack.", "Como buscar una aguja en un pajar."],
 notscratch:["Not a scratch", "No injuries at all.", "The car hit a tree, but he didn't get a scratch.", "Ni un rasguño."],
 whatif:["What if...?", "What will happen if...?", "What if it rains tomorrow?", "¿Y si...? ¿Qué pasa si...?"],
 holdfort:["Hold down the fort", "Take care of a place while others are away.", "Go on vacation. I'll hold down the fort.", "Quedarse a cargo."],
 goodhands:["In good hands", "With someone who will take good care.", "Don't worry, your cats are in good hands.", "En buenas manos."],
 mess:["I'm a mess", "I'm very nervous or disorganized.", "My exam is tomorrow. I'm a mess!", "Estoy hecho un desastre."],
 hitme:["Hit me!", "(informal) Give me the next one, I'm ready.", "Another question? Hit me!", "(informal) ¡Dale! ¡Dame otra!"],
 onroll:["On a roll", "Having success, one thing after another.", "Three correct answers! I'm on a roll!", "En racha."],
 mindblank:["My mind went blank", "I suddenly forgot everything.", "In the exam, my mind went blank.", "Me quedé en blanco."],
 hardway:["Learn the hard way", "Learn from a bad experience.", "I learned the hard way: never leave the window open.", "Aprender a la mala."],
 cram:["Cram", "Study a lot at the last minute.", "Don't cram the night before the exam.", "Estudiar todo a última hora."],
 ace:["Ace (a test)", "Get a perfect or excellent score.", "You're gonna ace it!", "Que te vaya perfecto, sacar nota máxima."],
 walkthrough:["Walk someone through", "Explain something step by step.", "Let me walk you through the bill.", "Explicar paso a paso."],
 breakbank:["Break the bank", "Cost too much money.", "Three small payments won't break the bank.", "Arruinarse, costar demasiado."],
 lipssealed:["My lips are sealed", "I won't tell the secret.", "Don't worry, my lips are sealed.", "Soy una tumba, no diré nada."],
 slipped:["It slipped out", "I said it by accident.", "Sorry, I didn't mean to tell him. It slipped out.", "Se me escapó (decirlo)."],
 heresto:["Here's to...!", "Words to start a toast.", "Here's to Owen! Cheers!", "¡Por...! (para brindar)"]/*ID+*/});

Object.assign(SH_CAST,{
 vanessa:{name:"Vanessa Moore",short:"Vanessa",job:"Store manager",rate:1.05,pitch:1.05,f:1},
 kayla:{name:"Kayla Simmons",short:"Kayla",job:"Sales clerk, 20",rate:1.15,pitch:1.2,f:1}});
Object.assign(SH_GREET,{
 vanessa:{happy:["Welcome! Isn't the new collection gorgeous?","¡Bienvenido! ¿No es preciosa la colección nueva?"],busy:["Hi! Welcome. Excuse the mess, we're changing the windows.","¡Hola! Bienvenido. Perdona el desorden, estamos cambiando las vitrinas."],tired:["Hi there. Welcome. Inventory day, don't ask.","Hola. Bienvenido. Día de inventario, no preguntes."]},
 kayla:{happy:["Hiii! Oh my gosh, welcome!","¡Holaaa! ¡Ay, Dios mío, bienvenido!"],busy:["Hey! Literally one sec... okay, hi!","¡Hola! Literal un segundo... ya, ¡hola!"],tired:["Hey... sorry, I had a test this morning. I'm so done. Hi!","Hola... perdón, tuve prueba en la mañana. Estoy muerta. ¡Hola!"]}});
Object.assign(SH_RUDE,{vanessa:["Excuse me? I'm sure we can talk about this politely.","¿Perdón? Seguro que podemos hablar de esto con educación."],kayla:["Okaaay... that was kinda rude, not gonna lie.","Okeeey... eso fue medio descortés, no voy a mentir."]});
Object.assign(SH_ID,{
 glove:["Fits like a glove","Fits perfectly.","These jeans fit like a glove!","Te queda como anillo al dedo, perfecto."],
 credit:["Store credit","Money you can only spend in that store, instead of cash back.","No receipt? We can give you store credit.","Crédito de la tienda (en vez de devolver el dinero)."],
 obsessed:["I'm obsessed","I love it very, very much (young people say this a lot).","This jacket? I'm obsessed!","Me encanta, me obsesiona (muy de jóvenes)."],
 steal:["It's a steal","Very cheap for how good it is.","Twenty dollars for this coat? It's a steal!","Es una ganga, regalado."],
 bogo:["BOGO","Buy one, get one free.","Socks are BOGO this week.","Compra uno y llévate otro gratis (2x1)."],
 impress:["Dress to impress","Wear nice clothes to make a good impression.","It's a job interview. Dress to impress!","Vestirse para impresionar."],
 nocap:["No cap","No lie, I'm serious (young people's slang).","That's the best pizza in town, no cap.","En serio, sin mentir (jerga juvenil)."],
 lowkey:["Lowkey","A little, secretly (young people's slang).","I lowkey want that hat.","Medio, en secreto, un poco (jerga juvenil)."],
 mybad:["My bad","My mistake, sorry (informal).","Oh, my bad! I took your coffee.","Culpa mía, perdón (informal)."],
 oneofakind:["One of a kind","Unique, there is only one.","This bag is one of a kind. I made it by hand.","Único, no hay otro igual."],
 goforit:["Go for it","Do it! Try it! (encouragement)","You want to open your own store? Go for it!","¡Hazlo! ¡Atrévete!"],
 dontpanic:["Don't panic","Stay calm.","Don't panic. We'll find her.","No te asustes, mantén la calma."],
 fallapart:["Falling apart", "Very old and breaking into pieces.", "My old shoes are falling apart.", "Cayéndose a pedazos."],
 holler:["Holler", "(informal) Shout or call someone.", "Holler if you need anything!", "(informal) Gritar, llamar."],
 nobrainer:["A no-brainer", "A very easy decision.", "Half price? It's a no-brainer.", "Una decisión obvia."],
 wearout:["Wear it out", "Leave the store wearing the new clothes.", "Do you want to wear them out?", "Salir con la ropa nueva puesta."],
 soldout:["Sold out", "There are no more; all were sold.", "Sorry, that size is sold out.", "Agotado."],
 tellwhat:["Tell you what", "Words before an offer or idea.", "Tell you what: I'll give you forty.", "Mira, te propongo algo."],
 halfway:["Meet me halfway", "Let's both give a little and agree in the middle.", "You want fifty, I want thirty. Meet me halfway?", "Lleguemos a un punto medio."],
 thought:["It's the thought that counts", "The kind idea is more important than the gift.", "The sweater was small, but it's the thought that counts.", "Lo que cuenta es la intención."],
 into:["Be into something", "Like something a lot.", "What's she into? Music? Sports?", "Gustarle mucho algo."],
 giving:["It's giving...", "(slang) It has the feeling or style of...", "That sweater? It's giving cozy.", "(jerga) Tiene la vibra de..."],
 justincase:["Just in case", "Because something might happen.", "Take an umbrella, just in case.", "Por si acaso."],
 giftrec:["Gift receipt", "A receipt without the price, to return or exchange a gift.", "Put a gift receipt in the box, please.", "Recibo de regalo (sin precio)."],
 payoff:["Pay it off", "Pay all the money you owe.", "Use the card, but pay it off every month.", "Pagar toda la deuda."],
 lookpart:["Look the part", "Look right for a job or role.", "In that suit, you look the part.", "Verse como corresponde, verse profesional."],
 breakin:["Break in (shoes)", "Wear new shoes a little so they become comfortable.", "Break in your new shoes before the wedding.", "Amoldar (zapatos nuevos)."],
 butterflies:["Butterflies in your stomach", "A nervous feeling before something important.", "I always get butterflies before an interview.", "Nervios en el estómago."],
 vibe:["A whole vibe", "(slang) A great feeling or experience.", "That party was a whole vibe.", "(jerga) Toda una vibra, buenísimo."],
 ate:["Ate (and left no crumbs)", "(slang) Did something perfectly.", "Your presentation? You ate!", "(jerga) Se lo comió, lo hizo perfecto."],
 mid:["Mid", "(slang) Average, not good, not bad.", "The movie was mid.", "(jerga) Regular, del montón."],
 sus:["Sus", "(slang) Suspicious, not honest.", "That guy is acting sus.", "(jerga) Sospechoso."],
 bet:["Bet", "(slang) Okay, yes, deal.", "See you at six? Bet!", "(jerga) Dale, hecho."],
 meantime:["In the meantime", "During the time until something happens.", "The dress is at the cleaner's. In the meantime, no drinks!", "Mientras tanto."],
 getover:["Get it over with", "Do something unpleasant quickly so it's finished.", "Bad news first. Let's get it over with.", "Terminar de una vez (con algo desagradable)."],
 yolo:["You only live once (YOLO)", "Enjoy life and take chances.", "Skydiving? Why not! You only live once.", "Solo se vive una vez."],
 ventured:["Nothing ventured, nothing gained", "If you don't take a risk, you can't win anything.", "Open the store! Nothing ventured, nothing gained.", "El que no arriesga no gana."],
 plunge:["Take the plunge", "Finally decide to do something big or scary.", "After ten years, she took the plunge and opened her own store.", "Lanzarse, atreverse."],
 oweyou:["I owe you one", "I need to do a favor for you later.", "You helped me move? I owe you one!", "Te debo una."],
 safesound:["Safe and sound", "Not hurt, safe.", "The kids came home safe and sound.", "Sano y salvo."],
 highfive:["High five", "Hit hands in the air to celebrate.", "You did it! High five!", "Chocar los cinco."],
 hardlyever:["Hardly ever", "Almost never.", "I hardly ever buy clothes online.", "Casi nunca."],
 scale:["On a scale of one to ten", "A way to give a score from 1 to 10.", "On a scale of one to ten, how was the movie?", "En una escala del uno al diez."],
 inperson:["In person", "Being there yourself, not online or by phone.", "I prefer to shop in person.", "En persona."],
 earned:["You earned it", "You worked for it, so you deserve it.", "Take a break. You earned it!", "Te lo ganaste."]/*ID+*/});

Object.assign(SH_CAST,{
 soonja:{name:"Soon-ja Kim",short:"Mrs. Kim",job:"Owner",rate:.88,pitch:1,f:1},
 danny:{name:"Danny Kim",short:"Danny",job:"Her son, wants to be a chef",rate:1.08,pitch:.95}});
Object.assign(SH_GREET,{
 soonja:{happy:["Hello, hello. Come in.","Hola, hola. Pase."],busy:["Hello. Busy today. One minute.","Hola. Hoy ocupada. Un minuto."],tired:["Hello. Long day. Come in.","Hola. Día largo. Pase."]},
 danny:{happy:["Hey! Welcome to Kim's!","¡Hola! ¡Bienvenido a Kim's!"],busy:["Hey! Sorry, crazy morning. What's up?","¡Hola! Perdón, mañana de locos. ¿Qué tal?"],tired:["Hey. Sorry, I worked at the restaurant until two a.m. Welcome!","Hola. Perdón, trabajé en el restaurante hasta las dos de la mañana. ¡Bienvenido!"]}});
Object.assign(SH_RUDE,{soonja:["Hmm. No. Not nice. Try again.","Mmm. No. No es amable. Otra vez."],danny:["Whoa, easy! My mom works really hard, man.","¡Epa, tranquilo! Mi mamá trabaja muy duro."]});
Object.assign(SH_ID,{
 dropoff:["Drop off / pick up","Leave something at a place / go back and get it.","I dropped off my shirts on Monday. I'll pick them up on Tuesday.","Dejar algo / ir a buscarlo."],
 rules:["Rules are rules","The rules are the same for everybody.","Sorry, no ticket, no clothes. Rules are rules.","Las reglas son las reglas."],
 nopromise:["No promises","I'll try, but I can't say it will work.","I'll try to fix it, but no promises.","No prometo nada."],
 stitch:["A stitch in time saves nine","Fix a small problem now, before it becomes a big problem.","Sew that button now. A stitch in time saves nine.","Más vale prevenir que curar."],
 todiefor:["To die for","Delicious or wonderful (not about dying!).","Danny's kimchi tacos are to die for.","Para morirse de lo rico, buenísimo."],
 makeright:["Make it right","Fix a problem you caused.","We ruined your sweater. We will make it right.","Arreglarlo, compensar un error."],
 pinch:["In a pinch","In an emergency, when you need it fast.","In a pinch, we can clean it in two hours.","En un apuro."],
 hardwork:["Hard work pays off","If you work hard, you get good results.","Thirty-five years, seven days a week. Hard work pays off.","El trabajo duro rinde frutos."],
 knot:["Tie the knot","Get married.","We tied the knot twenty years ago.","Casarse."],
 candle:["Burn the candle at both ends","Work too much and rest too little.","You work day and night. You're burning the candle at both ends.","Trabajar sin descanso, quemarse."],
 cutclose:["Cutting it close","Leaving very little time; almost too late.","Friday for a Saturday wedding? You're cutting it close!","Muy justo de tiempo."],
 finders:["Finders keepers","If you find it, you can keep it (what kids say).","Finders keepers! The coin is mine.","El que lo encuentra se lo queda."],
 earlybird:["The early bird catches the worm","People who start early get the best results.","I open at six. The early bird catches the worm.","Al que madruga, Dios lo ayuda."],
 goodasnew:["Good as new","Like new again, perfect.","The stain is gone. Your suit is good as new!","Como nuevo."],
 slipmind:["It slipped my mind","I forgot.","Sorry, your birthday slipped my mind!","Se me olvidó, se me pasó."],
 nobiggie:["No biggie","No big deal, it's not a problem (informal).","You forgot? No biggie.","No pasa nada (informal)."],
 bettersafe:["Better safe than sorry","It's better to be careful now than to have problems later.","Take a photo of the ticket. Better safe than sorry.","Más vale prevenir que lamentar."],
 doghouse:["In the doghouse","Someone (usually your partner) is angry with you.","I forgot our anniversary. Now I'm in the doghouse.","Castigado, en problemas con tu pareja."],
 spilledmilk:["No use crying over spilled milk","It already happened; being sad won't change it.","The glass is broken. No use crying over spilled milk.","A lo hecho, pecho."],
 zipit:["Zip it","Be quiet! (informal, not polite with strangers)","Zip it, Danny! I'm on the phone.","¡Cállate! (informal)"],
 allnighter:["Pull an all-nighter","Stay awake all night to work or study.","I pulled an all-nighter before my exam.","Trasnochar, amanecerse trabajando."],
 spiceup:["Spice things up","Make something more exciting or interesting.","Let's spice things up with a new menu.","Darle sabor a algo, hacerlo más emocionante."],
 cookstorm:["Cook up a storm","Cook a lot of food, with energy.","For Thanksgiving, my mom cooks up a storm.","Cocinar un montón."],
 slack:["Cut someone some slack","Don't be too hard on them; be patient.","He's new. Cut him some slack.","Tenerle paciencia a alguien."],
 silverlining:["Every cloud has a silver lining","Something good can come from something bad.","The sweater shrank, but now my niece has a new one. Every cloud has a silver lining!","No hay mal que por bien no venga."],
 fishwater:["Like a fish out of water","Uncomfortable in a new or strange place.","My first week in New York, I felt like a fish out of water.","Como pez fuera del agua."],
 fromscratch:["Start from scratch","Start from zero, with nothing.","We bought an empty store and started from scratch.","Empezar desde cero."],
 nightowl:["A night owl","A person who stays up late and likes the night.","I'm a night owl. I never go to bed before one.","Un búho nocturno, alguien que trasnocha."],
 timeflies:["Time flies","Time passes very fast.","Twenty years married? Wow, time flies!","El tiempo vuela."],
 popq:["Pop the question","Ask someone to marry you.","He popped the question at the beach, at sunset.","Pedir matrimonio."],
 headheels:["Head over heels","Completely in love.","I fell head over heels the first day I saw her.","Perdidamente enamorado."],
 runempty:["Running on empty","Having no energy left, like a car with no gas.","I slept three hours. I'm running on empty.","Sin energía, en reserva."],
 roses:["Stop and smell the roses","Slow down and enjoy the simple things in life.","You work too much. Stop and smell the roses!","Disfrutar las cosas simples de la vida."],
 asap:["ASAP","As soon as possible.","I need this suit cleaned ASAP!","Lo antes posible."]});

Object.assign(SH_CAST,{
 miguel:{name:"Miguel Córdova",short:"Miguel",job:"Owner, your neighbor",rate:1.02,pitch:.92},
 earl:{name:"Earl Thompson",short:"Earl",job:"Retired carpenter, 71",rate:.82,pitch:.82}});
Object.assign(SH_GREET,{
 miguel:{happy:["¡Hola, vecino! Welcome, welcome!","¡Hola, vecino! ¡Bienvenido, bienvenido!"],busy:["Hey, neighbor! Busy day, but for you, always time.","¡Hola, vecino! Día ocupado, pero para ti siempre hay tiempo."],tired:["Hey, neighbor. Long day. My back is talking to me. Welcome.","Hola, vecino. Día largo. Mi espalda me está hablando. Bienvenido."]},
 earl:{happy:["Well, howdy! Come on in.","¡Bueno, hola! Pasa, pasa."],busy:["Howdy. Give me a minute, son... there. What can I do ya for?","Hola. Dame un minuto, hijo... listo. ¿En qué te ayudo?"],tired:["Howdy. These old bones are slow today. Come on in.","Hola. Estos huesos viejos andan lentos hoy. Pasa."]}});
Object.assign(SH_RUDE,{miguel:["Eh, eh, eh! Easy, neighbor. In this store we are family.","¡Eh, eh, eh! Tranquilo, vecino. En esta tienda somos familia."],earl:["Now, now. No need for that kind of talk, son.","Vamos, vamos. No hace falta hablar así, hijo."]});
Object.assign(SH_ID,{
 righty:["Righty tighty, lefty loosey","Turn right to close, turn left to open (screws, faucets, bolts).","Remember: righty tighty, lefty loosey!","A la derecha aprieta, a la izquierda afloja."],
 handy:["Handy","Good at fixing things with your hands.","My father was very handy. He fixed everything.","Habilidoso, bueno para arreglar cosas."],
 measure:["Measure twice, cut once","Check carefully before you do something you can't change.","Measure twice, cut once. Wood is expensive!","Mide dos veces, corta una (piensa antes de actuar)."],
 righttool:["The right tool for the job","Use the correct thing for each task.","Don't use a knife as a screwdriver. Get the right tool for the job.","La herramienta correcta para cada trabajo."],
 calmstorm:["The calm before the storm","A quiet time before something big or difficult.","The store is empty. It's the calm before the storm.","La calma antes de la tormenta."],
 makethem:["They don't make them like they used to","Old things were better and stronger.","This hammer is fifty years old. They don't make them like they used to.","Ya no los hacen como antes."],
 lockedout:["Locked out","You can't go in because you don't have the key.","I locked myself out of my house!","Quedarse afuera sin llave."],
 greenthumb:["A green thumb","Good at growing plants.","My mother has a green thumb. Her tomatoes are huge.","Buena mano para las plantas."],
 bright:["A bright idea","A very good, smart idea.","Solar lights in the garden? That's a bright idea!","Una idea brillante."],
 square:["Back to square one","Start again from the beginning.","Wrong size? Back to square one.","Volver a empezar desde cero."],
 apple:["The apple doesn't fall far from the tree","Children are like their parents.","He's funny like his dad. The apple doesn't fall far from the tree.","De tal palo, tal astilla."],
 emptynest:["Empty nest","When the children grow up and leave home.","Our kids went to college. Now we have an empty nest.","El nido vacío (cuando los hijos se van)."],
 diy:["DIY (do it yourself)", "Fix or make something yourself, without paying a professional.", "Don't call a plumber. DIY!", "Hazlo tú mismo."],
 showup:["Show up", "Arrive, appear.", "The plumber charges fifty dollars just to show up.", "Aparecer, llegar."],
 comeagain:["Come again?", "(informal) What did you say? Please repeat.", "Come again? I didn't hear you.", "¿Cómo? ¿Qué dijiste?"],
 freshcoat:["A fresh coat of paint", "New paint that makes something look new.", "The kitchen just needs a fresh coat of paint.", "Una mano de pintura nueva."],
 elbow:["Elbow grease", "Hard physical work, like cleaning or scrubbing.", "The stain will come out with a little elbow grease.", "Esfuerzo físico, empeño."],
 gobig:["Go big or go home", "Do it in a big way, or don't do it at all.", "We bought a seventy-five inch TV. Go big or go home!", "A lo grande o nada."],
 hitnail:["Hit the nail on the head", "Say exactly the right thing.", "You hit the nail on the head: the problem is the studs.", "Dar en el clavo."],
 cake:["A piece of cake", "Very easy.", "Using a drill is a piece of cake.", "Pan comido, muy fácil."],
 stockup:["Stock up", "Buy a lot of something because you will need it.", "Let's stock up on batteries before the storm.", "Abastecerse."],
 snowedin:["Snowed in", "Unable to leave home because of heavy snow.", "We were snowed in for two days.", "Aislado por la nieve."],
 takeiteasy:["Take it easy", "Relax; don't work too hard or too fast.", "Take it easy when you shovel snow.", "Tómalo con calma."],
 famouslast:["Famous last words", "Said after someone is too confident about something.", "I'm strong, no problem! Famous last words.", "Últimas palabras famosas."],
 builtlast:["Built to last", "Made very strong, so it lasts a long time.", "My grandfather's house was built to last.", "Hecho para durar."],
 oldhabits:["Old habits die hard", "It's hard to stop doing things you always did.", "I still wake up at five. Old habits die hard.", "Las viejas costumbres no se pierden."],
 longface:["Why the long face?", "Why do you look sad or worried?", "Why the long face? Did something happen?", "¿Por qué esa cara larga?"],
 byheart:["Know by heart", "Know from memory.", "I know her phone number by heart.", "Saber de memoria."],
 blessing:["A blessing in disguise", "Something that seems bad but turns out good.", "Losing that job was a blessing in disguise.", "No hay mal que por bien no venga."],
 lifesaver:["You're a lifesaver", "Thank you, you helped me a lot.", "You found my keys? You're a lifesaver!", "Me salvaste la vida."],
 jumpgun:["Jump the gun", "Do something too early.", "Don't jump the gun. Wait until May to plant.", "Adelantarse."],
 reapsow:["You reap what you sow", "What you do now decides what you get later.", "He worked hard all year. You reap what you sow.", "Cosechas lo que siembras."],
 lightbulb:["A light-bulb moment", "A moment when you suddenly understand something.", "When he explained the numbers, I had a light-bulb moment.", "Un momento de iluminación, entender de repente."],
 whatnext:["What will they think of next?", "Said with surprise about a strange new invention.", "A fridge that talks? What will they think of next?", "¿Qué se les ocurrirá ahora?"],
 likefather:["Like father, like son", "A son is similar to his father.", "Diego fixes things like Miguel. Like father, like son!", "De tal palo, tal astilla."],
 overmoon:["Over the moon", "Extremely happy.", "When she got the job, she was over the moon.", "En las nubes, feliz."],
 fullride:["A full ride", "A scholarship that pays for everything.", "She got a full ride to college.", "Una beca completa."]/*ID+*/});
