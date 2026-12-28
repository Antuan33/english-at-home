/* English at Home · content (help language: Spanish) · Talk to the people · town · restaurant (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 shirley:{name:"Shirley Adams",short:"Shirley",job:"Hostess",rate:.92,pitch:1,f:1},
 megan:{name:"Megan Hughes",short:"Megan",job:"Waitress",rate:1.05,pitch:1.15,f:1},
 antoine:{name:"Antoine Dubois",short:"Antoine",job:"Chef",rate:1,pitch:.85},
 claire:{name:"Claire Dubois",short:"Claire",job:"Manager",rate:1,pitch:1,f:1},
 coco:{name:"Jorge “Coco” Fuentes",short:"Coco",job:"Cook",rate:.95,pitch:.9},
 tyrone:{name:"Tyrone Gibbs",short:"Tyrone",job:"Dishwasher",rate:1.08,pitch:.95}});
Object.assign(SH_GREET,{
 shirley:{happy:["Good evening, and welcome!","¡Buenas noches, adelante!"],busy:["Good evening! We are very busy tonight.","¡Buenas noches! Hoy tenemos mucha gente."],tired:["Good evening. What a night!","Buenas noches. ¡Qué noche!"]},
 megan:{happy:["Hi! I'm Megan, and I'll be your server tonight.","¡Hola! Soy Megan y hoy les atiendo yo."],busy:["Hi! I'm Megan. Sorry for the wait!","¡Hola! Soy Megan. ¡Perdón por la espera!"],tired:["Hi, I'm Megan. My feet hurt, but my smile is real!","Hola, soy Megan. Me duelen los pies, ¡pero la sonrisa es de verdad!"]},
 antoine:{happy:["Bonjour! Welcome to my kitchen!","¡Bonjour! ¡Pase a mi cocina!"],busy:["Yes? Quickly! My sauce is on the fire!","¿Sí? ¡Rápido! ¡Tengo la salsa en el fuego!"],tired:["Good evening. A hundred plates tonight!","Buenas noches. ¡Cien platos esta noche!"]},
 claire:{happy:["Hello! I'm Claire. I run the restaurant.","¡Hola! Soy Claire. Dirijo el restaurante."],busy:["Hi, I'm Claire. I have five minutes before we open.","Hola, soy Claire. Tengo cinco minutos antes de abrir."],tired:["Hello. I'm Claire. Sorry, I was doing the schedule.","Hola. Soy Claire. Perdón, estaba haciendo los horarios."]},
 coco:{happy:["Hey, welcome! I'm Jorge, but everybody calls me Coco.","¡Hola, adelante! Soy Jorge, pero todos me dicen Coco."],busy:["Hey! I'm Coco. Careful, the floor is wet!","¡Hola! Soy Coco. ¡Cuidado, el piso está mojado!"],tired:["Hey. I'm Coco. Long night, my friend.","Hola. Soy Coco. Noche larga."]},
 tyrone:{happy:["Yo! What's up? I'm Tyrone.","¡Ey! ¿Qué tal? Soy Tyrone."],busy:["Hey! Watch out, hot plates!","¡Ey! ¡Cuidado, platos calientes!"],tired:["Hey. Four hundred plates, and I'm still singing.","Ey. Cuatrocientos platos y sigo cantando."]}});
Object.assign(SH_RUDE,{
 shirley:["In thirty years, I have never needed to shout. Neither do you.","En treinta años nunca he tenido que gritar. Usted tampoco."],
 megan:["Ouch. Let's start again, with a smile.","Ay. Empecemos de nuevo, con una sonrisa."],
 antoine:["Pardon?! In this kitchen, only I shout!","¡¿Pardon?! ¡En esta cocina solo grito yo!"],
 claire:["I understand, but please speak to us with respect.","Entiendo, pero háblenos con respeto, por favor."],
 coco:["Easy, my friend. We're all tired here.","Tranquilidad. Aquí a todos nos cansa el día."],
 tyrone:["Whoa. My grandma would not like that.","Epa. A mi abuela no le gustaría eso."]});
/* Danny also works at the dry cleaner (mall/dry.js): keep that one if it is already loaded */
SH_CAST.danny=SH_CAST.danny||{name:"Danny Kim",short:"Danny",job:"Weekend cook",rate:1.05,pitch:1.05};
SH_GREET.danny=SH_GREET.danny||{happy:["Hey! Welcome to the weekend kitchen!","¡Hola! ¡Pase a la cocina del fin de semana!"],busy:["Hey! Good, you're here. I need a mouth!","¡Hola! Qué bueno que llegó. ¡Necesito una boca!"],tired:["Hey. I pressed forty shirts today. Now I cook!","Hola. Hoy planché cuarenta camisas. ¡Ahora cocino!"]};
SH_RUDE.danny=SH_RUDE.danny||["Hey, be nice. I have a big spoon.","Oiga, con cariño. Tengo una cuchara grande."];
Object.assign(SH_ID,{
 merrier:["The more, the merrier","More people make it more fun.","Bring your cousins to the party. The more, the merrier!","Mientras más, mejor."],
 firstcome:["First come, first served","The first person who arrives gets served first.","No appointments. First come, first served.","Por orden de llegada."],
 eyesbig:["Your eyes are bigger than your stomach","You take more food than you can eat.","Four tacos and a burger? Your eyes are bigger than your stomach.","Comer más con los ojos que con la boca."],
 hitspot:["Hit the spot","Be exactly the food or drink you wanted.","That cold lemonade really hit the spot.","Caer de maravilla (una comida o bebida)."],
 thirdcharm:["Third time's the charm","The third try will work.","I failed the driving test twice. Third time's the charm!","La tercera es la vencida."],
 mixup:["A mix-up","A mistake because two things were confused.","There was a mix-up, and I got my neighbor's pizza.","Una confusión, un enredo."],
 toomanycooks:["Too many cooks spoil the broth","When too many people help, the work goes wrong.","Six people wrote one email. Too many cooks spoil the broth!","Muchas manos en un plato hacen mucho garabato."],
 grainsalt:["Take it with a grain of salt","Don't believe it completely.","He says he met Elvis. Take it with a grain of salt.","Tomarlo con pinzas."],
 godutch:["Go Dutch","Each person pays for their own food.","On the first date, they went Dutch.","Pagar cada uno lo suyo."],
 mytreat:["My treat","I will pay for you.","Put your wallet away. Lunch is my treat!","Yo invito."],
 heatkitchen:["If you can't stand the heat, get out of the kitchen","If the work is too hard for you, let another person do it.","The job is stressful. If you can't stand the heat, get out of the kitchen!","Quien no aguante la presión, que no se meta."],
 jacktrades:["Jack of all trades","A person who can do many different jobs.","He paints, cooks and fixes cars. He's a jack of all trades.","Persona que sabe hacer de todo."],
 fullplate:["Have a lot on your plate","Have too many things to do.","Two jobs and three kids? She has a lot on her plate.","Tener demasiadas cosas encima."],
 manyhands:["Many hands make light work","A job is easy when many people help.","Everybody washed one window. Many hands make light work!","Entre todos, el trabajo pesa menos."],
 walkrun:["You have to walk before you can run","Learn the easy things first.","Don't start with the piano concert. You have to walk before you can run.","Antes de correr hay que aprender a caminar."],
 breakleg:["Break a leg!","Good luck! We say it before a show.","Your concert is tonight? Break a leg!","¡Mucha suerte! (antes de un espectáculo)"],
 pudding:["The proof of the pudding is in the eating","You only know if it's good when you try it.","It looks strange, but the proof of the pudding is in the eating.","Solo probándolo se sabe si es bueno."],
 acquired:["An acquired taste","Something you learn to like little by little.","Black coffee is an acquired taste.","Un gusto que se adquiere con el tiempo."],
 spillbeans:["Spill the beans","Tell a secret.","It was a surprise party, but Dad spilled the beans.","Soltar la sopa."],
 savedate:["Save the date","Keep this day free for a special event.","Save the date! Our wedding is on May tenth.","Reserva la fecha."]});

const SH_RESTAURANT=[
/* 1 ---------- a table for two ---------- */
{id:"r_table",lv:2,who:["shirley"],cast:["shirley"],help:1,title:["A table for two","Una mesa para dos"],
 sum:["You arrive on a Saturday night without a reservation. Talk to Shirley, put your name on the list, and choose a table.","Llegas un sábado en la noche sin reserva. Habla con Shirley, anótate en la lista y elige una mesa."],idioms:["merrier","firstcome"],
 keys:[["A table for two, please.","Una mesa para dos, por favor."],["We don't have a reservation.","No tenemos reserva."],["How long is the wait?","¿Cuánto hay que esperar?"],["by the window","junto a la ventana"],["Is there a high chair?","¿Hay una silla para niños?"],["There are four of us.","Somos cuatro."]],
 make(c){return{task:["It's Saturday, seven o'clock. You want dinner with a friend, and you forgot to make a reservation.","Es sábado, las siete. Quieres cenar con alguien de confianza y olvidaste hacer la reserva."],turns:[
  {easy:[["Do you have a reservation this evening?","¿Tiene reserva esta noche?"],["Did you book a table?","¿Reservó mesa?"]],ask:["reservation","A reservation is a table that waits for you.","Reservation = reserva."],
   nt:"Make a reservation = hacer una reserva. A party of two = un grupo de dos personas (¡party no siempre es fiesta!).",
   npc:[c.g[0]+" Do you have a reservation?",c.g[1]+" ¿Tiene reserva?"],opts:[
   O("No, I'm afraid we don't. A table for two, please?","No, me temo que no. ¿Una mesa para dos, por favor?","ok",{go:"wait"}),
   O("I forgot! Is there any hope for us?","¡Se me olvidó! ¿Hay alguna esperanza?","ok",{go:"hope"}),
   O("No. We are two persons for eat.","No. Somos dos personas para comer.","bad",{fb:["More natural: A table for two, please.","Más natural: A table for two, please."]})]},
  {id:"hope",nt:"There's always hope = siempre hay esperanza. Fully booked = todo reservado.",
   npc:["There is always hope, and there is always a list. For how many people?","Siempre hay esperanza y siempre hay una lista. ¿Para cuántas personas?"],go:"wait",opts:[O("There are two of us.","Somos dos.")]},
  {id:"wait",easy:[["You must wait about thirty minutes.","Tiene que esperar unos treinta minutos."],["It's about a half-hour wait.","Es como media hora de espera."]],ask:["wait","The wait is the time before you get a table.","Wait = espera."],
   nt:"How long is the wait? = ¿cuánto hay que esperar? First come, first served = por orden de llegada.",
   npc:["A party of two. The wait is about thirty minutes. First come, first served.","Un grupo de dos. La espera es de unos treinta minutos. Por orden de llegada."],opts:[
   O("That's fine. Can you put us on the list?","Está bien. ¿Nos anota en la lista?","ok",{go:"where"}),
   O("A party? No, we only want dinner.","¿Una fiesta? No, solo queremos cenar.","ok",{go:"party"}),
   O("Thirty minutes! That table is empty! Are you blind?","¡Treinta minutos! ¡Esa mesa está vacía! ¿Está ciega?","rude",{go:"empty"})]},
  {id:"party",nt:"Party = grupo de clientes. Con la voz elegante de Shirley hasta una confusión suena bien.",
   npc:["Ha! In a restaurant, a “party” is a group of people. But if you want to dance, I won't stop you.","¡Ja! En un restaurante, “party” es un grupo de personas. Pero si quieren bailar, no los voy a detener."],go:"where",opts:[O("Ha! First dinner, then dancing. Put us on the list, please.","¡Ja! Primero la cena y después el baile. Anótenos, por favor.")]},
  {id:"empty",nt:"That one is reserved = esa está reservada. Fifty years of marriage = cincuenta años de casados.",
   npc:["That one is reserved for a couple. They are celebrating fifty years together.","Esa está reservada para una pareja. Celebran cincuenta años de casados."],go:"where",opts:[O("Oh. I'm sorry. Then we'll wait, of course.","Ah. Perdón. Entonces esperamos, por supuesto.")]},
  {id:"where",easy:[["Where do you want to sit? Inside or outside?","¿Dónde quieren sentarse? ¿Adentro o afuera?"],["Inside or out on the patio?","¿Adentro o en el patio?"]],ask:["patio","The patio is the area outside with tables.","Patio = terraza, mesas de afuera."],
   nt:"Booth = mesa con asientos fijos y respaldo alto. Patio = afuera. By the window = junto a la ventana.",
   npc:["Of course. Would you like a booth, a table by the window, or the patio?","Por supuesto. ¿Quieren una mesa con sillones, una junto a la ventana o el patio?"],opts:[
   O("By the window, please.","Junto a la ventana, por favor.","ok",{go:"text"}),
   O("What's a booth?","¿Qué es un booth?","ok",{go:"booth"}),
   O("A boot? No, I have shoes.","¿Una bota? No, tengo zapatos.","bad",{fb:["Booth (mesa con sillones) isn't boot (bota). Say: By the window, please. Or: What's a booth?","Booth (mesa con sillones) no es boot (bota). Di: By the window, please. O: What's a booth?"]})]},
  {id:"booth",nt:"Cozy = acogedor. High backs = respaldos altos. Los booths son típicos de los restaurantes de EE. UU.",
   npc:["It's a table with long, soft seats and high backs. Very cozy. Perfect for secrets.","Es una mesa con asientos largos y suaves, de respaldo alto. Muy acogedora. Perfecta para secretos."],go:"text",opts:[O("A booth, then! We have secrets.","¡Entonces un booth! Tenemos secretos."),O("Next time. The window, please.","La próxima. La ventana, por favor.")]},
  {id:"text",easy:[["Give me your phone number. I will send you a message when the table is ready.","Deme su teléfono. Le mando un mensaje cuando la mesa esté lista."],["What's your number? We'll text you.","¿Su número? Le escribimos."]],ask:["text","Text = send a message by phone.","Text = mandar un mensaje de texto."],
   nt:"I'll text you = le mando un mensaje. Text es verbo: text, texted. Pager = aparato que vibra cuando tu mesa está lista.",
   npc:["Lovely. May I have your phone number? We'll text you when it's ready.","Muy bien. ¿Me da su número de teléfono? Le mandamos un mensaje cuando esté lista."],opts:[
   O("Sure. Five, five, five, oh, one, nine, nine.","Claro. Cinco, cinco, cinco, cero, uno, nueve, nueve.","ok",{go:"friends"}),
   O("I'll write it down. Can we wait at the bar?","Se lo escribo. ¿Podemos esperar en la barra?","ok",{go:"friends"})]},
  {id:"friends",nt:"(Llega un mensaje: “We're near! Can we come too?”) There are four of us now = ahora somos cuatro.",
   npc:["Certainly. (Ten minutes later, two friends see you and run to say hello!) Oh! Is your party growing?","Claro que sí. (Diez minutos después, dos amistades te ven y corren a saludar.) ¡Ah! ¿Su grupo está creciendo?"],opts:[
   O("Yes! There are four of us now. Is that a problem?","¡Sí! Ahora somos cuatro. ¿Es un problema?","ok",{go:"more"}),
   O("I'm so sorry! Can they join us?","¡Mil disculpas! ¿Pueden acompañarnos?","ok",{go:"more"}),
   O("Yes, we are fourteen now.","Sí, ahora somos catorce.","bad",{fb:["Four, not fourteen! Say: There are four of us now.","Four (4), ¡no fourteen (14)! Di: There are four of us now."]})]},
  {id:"more",easy:[["More people, more fun! I will find a bigger table.","¡Más gente, más diversión! Busco una mesa más grande."],["The more, the merrier!","¡Mientras más, mejor!"]],ask:["merrier","Merrier = happier, more fun.","Merrier = más alegre."],
   nt:"The more, the merrier = mientras más, mejor. Merry (merrier) es la misma palabra de Merry Christmas.",
   npc:["Not at all. The more, the merrier! And you're in luck: a table for four is ready right now.","Para nada. ¡Mientras más, mejor! Y tienen suerte: hay una mesa para cuatro lista ahora mismo."],opts:[
   O("Really? So, more people, less wait!","¿En serio? O sea que con más gente se espera menos.","ok",{go:"end"}),
   O("Shirley, you're wonderful!","¡Shirley, usted es maravillosa!","ok",{go:"end"})]},
  {id:"end",nt:"Follow me = síganme. This way = por aquí. Your server will be right with you = ya les atienden.",
   npc:["Follow me, please. This way. Mind the step. Here are your menus.","Síganme, por favor. Por aquí. Cuidado con el escalón. Aquí están sus menús."],opts:[
   O("Thank you so much. What a beautiful table!","Muchas gracias. ¡Qué linda mesa!","ok",{out:"good",re:["My pleasure. Megan will be right with you. And next Saturday... call me first!","Un placer. Megan viene enseguida. Y el próximo sábado... ¡llámeme antes!"]}),
   O("Can I make a reservation for next Saturday now?","¿Puedo hacer ya la reserva para el próximo sábado?","ok",{out:"good",re:["(She takes out her gold pen.) Now you're one of my favorite people.","(Saca su lapicero dorado.) Ahora usted es de mi gente favorita."]}),
   O("Finally! We're starving.","¡Por fin! Morimos de hambre.","ok",{out:"fair",re:["The bread is coming, dear. Nobody has ever died at my tables.","Ya viene el pan. Nadie se ha muerto nunca en mis mesas."]})]}]}}},

/* 2 ---------- ordering ---------- */
{id:"r_order",lv:2,who:["megan"],cast:["megan"],help:1,title:["Are you ready to order?","¿Listos para pedir?"],
 sum:["Order a drink, a main dish and a side. Megan asks a hundred questions: soup or salad? how do you like your steak?","Pide bebida, plato principal y acompañamiento. Megan hace cien preguntas: ¿sopa o ensalada? ¿cómo quiere la carne?"],idioms:["eyesbig","hitspot"],
 keys:[["I'd like the steak, please.","Quisiera la carne, por favor."],["medium rare / well done","término medio / bien cocida"],["What comes with it?","¿Con qué viene?"],["What do you recommend?","¿Qué recomienda?"],["Could we have more time?","¿Nos da más tiempo?"],["dressing on the side","el aderezo aparte"]],
 make(c){return{task:["You're hungry, and the menu is long. Order your dinner, and answer all of Megan's questions.","Tienes hambre y el menú es largo. Pide tu cena y contesta todas las preguntas de Megan."],turns:[
  {easy:[["Would you like something to drink first?","¿Quiere algo de tomar primero?"],["Can I get you started with some drinks?","¿Empezamos con las bebidas?"]],ask:["drinks","Drinks = water, soda, juice, wine...","Drinks = bebidas."],
   nt:"Get you started = para empezar. Tap water = agua de la llave, gratis en casi todo EE. UU. Refill = rellenar gratis el vaso.",
   npc:[c.g[0]+" Can I get you started with something to drink?",c.g[1]+" ¿Le traigo algo de tomar para empezar?"],opts:[
   O("Just water for now, please.","Solo agua por ahora, por favor.","ok",{go:"water"}),
   O("I'd like a lemonade, please.","Quisiera una limonada, por favor.","ok",{go:"special"}),
   O("Give me a lemonade.","Deme una limonada.","bad",{fb:["It sounds like an order. More polite: I'd like a lemonade, please.","Suena a orden. Más amable: I'd like a lemonade, please."]})]},
  {id:"water",nt:"Still = sin gas. Sparkling = con gas. Tap = de la llave (gratis). With no ice = sin hielo: en EE. UU. ponen MUCHO hielo.",
   npc:["Still, sparkling, or tap? Tap is free!","¿Sin gas, con gas o de la llave? ¡La de la llave es gratis!"],go:"special",opts:[O("Tap water, please. With no ice.","De la llave, por favor. Sin hielo."),O("Tap, please. Free is my favorite flavor!","De la llave, por favor. ¡Gratis es mi sabor favorito!")]},
  {id:"special",easy:[["Do you want to hear today's special dishes?","¿Quiere oír los platos especiales de hoy?"],["Wanna hear the specials?","¿Le cuento los especiales?"]],ask:["specials","Specials are dishes the chef makes only today.","Specials = platos especiales del día."],
   nt:"Specials = platos del día (no siempre más baratos: pregunta el precio). Starving = muriendo de hambre.",
   npc:["Great! Are you ready to order, or would you like to hear the specials?","¡Muy bien! ¿Listo su pedido o le cuento los especiales?"],opts:[
   O("What are the specials today?","¿Cuáles son los especiales de hoy?","ok",{go:"tell"}),
   O("I'm ready. I'd like the steak, please.","Ya sé qué pedir. Quisiera la carne, por favor.","ok",{go:"steak"}),
   O("Could I have two more minutes, please?","¿Me da dos minutos más, por favor?","ok",{go:"tell"})]},
  {id:"tell",nt:"Grilled = a la parrilla. Baked = al horno. Fried = frito. Comes with = viene con.",
   npc:["Tonight we have grilled salmon for twenty-four dollars, and a steak for twenty-eight. (She whispers.) Get the steak. The chef is in a good mood.","Hoy tenemos salmón a la parrilla por veinticuatro dólares y carne por veintiocho. (Susurra.) Pida la carne. El chef está de buen humor."],go:"steak",opts:[O("The steak, then! I trust the chef's mood.","¡Entonces la carne! Confío en el humor del chef."),O("You're honest! I'd like the steak, please.","¡Qué honesta! Quisiera la carne, por favor.")]},
  {id:"steak",easy:[["How much should we cook the meat?","¿Cuánto cocinamos la carne?"],["How d'you like your steak?","¿Cómo le gusta la carne?"]],ask:["well done","Well done = cooked completely, no red inside.","Well done = bien cocida."],
   nt:"Rare = casi cruda; medium rare; medium = término medio; medium well; well done = bien cocida. (Well done! también es ¡bien hecho!)",
   npc:["Excellent choice! How would you like it cooked?","¡Excelente elección! ¿Cómo la quiere de cocida?"],opts:[
   O("Medium, please.","Término medio, por favor.","ok",{go:"side"}),
   O("Well done, please.","Bien cocida, por favor.","ok",{go:"welldone"}),
   O("With fire, please.","Con fuego, por favor.","bad",{fb:["Ha! They need the level: Medium, please. Or: Well done, please.","¡Ja! Necesitan el punto: Medium, please. O: Well done, please."]})]},
  {id:"welldone",nt:"(Desde la cocina se oye: “NON!”) He cries a little = llora un poquito. It's your steak = la carne es suya.",
   npc:["(From the kitchen: “NON!”) Don't worry. The chef cries a little, but it's YOUR steak. You decide.","(Desde la cocina: “¡NON!”) No se preocupe. El chef llora un poquito, pero la carne es SUYA. Usted decide."],go:"side",opts:[O("Tell him I'm sorry. Well done!","Dígale que lo siento. ¡Bien cocida!"),O("Okay, okay! Medium, for the chef.","¡Bueno, bueno! Término medio, por el chef.")]},
  {id:"side",easy:[["You can choose one side dish: soup or salad.","Puede elegir un acompañamiento: sopa o ensalada."],["Soup or salad?","¿Sopa o ensalada?"]],ask:["side","A side is a small dish next to the main dish.","Side = acompañamiento."],
   nt:"“Soup or salad?” dicho rápido suena a “super salad”. ¡A todo el mundo le pasa! Side = acompañamiento.",
   npc:["Perfect. Souporsalad?","Perfecto. ¿Sopaoensalada?"],opts:[
   O("Yes, please! A super salad!","¡Sí, por favor! ¡Una súper ensalada!","ok",{go:"super"}),
   O("Salad, please.","Ensalada, por favor.","ok",{go:"dress"}),
   O("The soup. What kind is it?","La sopa. ¿De qué es?","ok",{go:"soup"})]},
  {id:"super",nt:"Everybody says that = todos dicen eso. Megan habla rápido; pídele: Could you say that slowly, please?",
   npc:["Ha! Everybody says that! Soup... OR... salad?","¡Ja! ¡Todos dicen eso! ¿Sopa... O... ensalada?"],go:"dress",opts:[O("Oh! Salad. A normal one. Not super.","¡Ah! Ensalada. Una normal. Sin súper.")]},
  {id:"soup",nt:"Onion soup = sopa de cebolla. Cheese on top = queso encima. Hits the spot = cae de maravilla.",
   npc:["French onion, with cheese on top. On a cold night, it really hits the spot.","De cebolla, a la francesa, con queso encima. En una noche fría cae de maravilla."],go:"big",opts:[O("Yum. The onion soup, please.","Mmm. La sopa de cebolla, por favor.")]},
  {id:"dress",easy:[["What sauce would you like on the salad?","¿Qué salsa quiere en la ensalada?"],["What kinda dressing? Ranch, Italian, blue cheese?","¿Qué aderezo? ¿Ranch, italiano, queso azul?"]],ask:["dressing","Dressing is the sauce for a salad.","Dressing = aderezo."],
   nt:"Dressing = aderezo (dress = vestido; el aderezo “viste” la ensalada). On the side = aparte, en un platito.",
   npc:["And what dressing? Ranch, Italian, or blue cheese?","¿Y qué aderezo? ¿Ranch, italiano o queso azul?"],opts:[
   O("Italian, on the side, please.","Italiano, aparte, por favor.","ok",{go:"big"}),
   O("What's ranch?","¿Qué es ranch?","ok",{go:"ranch"}),
   O("No dress for me, thank you.","Sin vestido para mí, gracias.","bad",{fb:["Dress = vestido. Dressing = aderezo. Say: Italian, on the side, please.","Dress = vestido. Dressing = aderezo. Di: Italian, on the side, please."]})]},
  {id:"ranch",nt:"Ranch = aderezo cremoso con ajo y hierbas, el favorito de EE. UU. Se lo ponen a todo, hasta a la pizza.",
   npc:["Creamy, with garlic and herbs. Americans put it on everything. Even pizza. The chef doesn't want to talk about it.","Cremoso, con ajo y hierbas. En este país se lo ponen a todo. Hasta a la pizza. El chef no quiere hablar del tema."],go:"big",opts:[O("Now I have to try it. On the side, please!","Ahora tengo que probarlo. ¡Aparte, por favor!")]},
  {id:"big",easy:[["Would you like anything else? Fries? Dessert?","¿Quiere algo más? ¿Papas? ¿Postre?"],["Anything else? Fries? Room for dessert?","¿Algo más? ¿Papitas? ¿Lugar para el postre?"]],ask:["dessert","Dessert is the sweet food at the end.","Dessert = postre (desert = desierto)."],
   nt:"Dessert (“disért”) = postre. Desert (“désert”) = desierto. Truco: el postre lleva dos S porque uno quiere repetir.",
   npc:["Anything else? Fries, garlic bread, chocolate cake?","¿Algo más? ¿Papas fritas, pan con ajo, pastel de chocolate?"],opts:[
   O("Yes! Fries, bread, AND cake!","¡Sí! ¡Papas, pan Y pastel!","ok",{go:"eyes"}),
   O("No, thanks. That's all.","No, gracias. Eso es todo.","ok",{go:"end"})]},
  {id:"eyes",nt:"Your eyes are bigger than your stomach = comes con los ojos. To-go box = cajita para llevar.",
   npc:["Ha! I think your eyes are bigger than your stomach. But we have boxes!","¡Ja! Creo que está comiendo con los ojos. ¡Pero tenemos cajitas!"],go:"end",opts:[O("You're right. Just the cake. Cake is serious.","Tiene razón. Solo el pastel. El pastel es cosa seria."),O("I'll take the box. Tomorrow I'll thank you.","Acepto la cajita. Mañana se lo agradezco.")]},
  {id:"end",nt:"Let me read it back = se lo repito. ¡Escucha! Es tu oportunidad de corregir un error.",
   npc:["Perfect. I'll put that in, and I'll be right back with your drink. Enjoy!","Perfecto. Paso el pedido y vuelvo enseguida con su bebida. ¡Que disfrute!"],opts:[
   O("Thank you, Megan. You make it fun.","Gracias, Megan. Con usted es divertido.","ok",{out:"good",re:["That's the actress in me! Every table is a little theater.","¡Es la actriz que llevo dentro! Cada mesa es un pequeño teatro."]}),
   O("(Later) Megan, that steak really hit the spot!","(Más tarde) Megan, ¡esa carne me cayó de maravilla!","ok",{out:"good",re:["Yes! I'll tell the chef. He'll say, “Of course.” But he'll dance in the kitchen.","¡Sí! Le digo al chef. Dirá “por supuesto”. Pero va a bailar en la cocina."]}),
   O("You too!","¡Usted también!","ok",{out:"fair",re:["Ha! I'll enjoy your dinner from here. Don't worry, everybody says that.","¡Ja! Voy a disfrutar su cena desde aquí. Tranquilidad, a todos les pasa."]})]}]}}},

/* 3 ---------- wrong order ---------- */
{id:"r_wrong",lv:2,who:["megan"],cast:["megan","claire"],help:1,title:["This isn't what I ordered","Esto no es lo que pedí"],
 sum:["They bring you the wrong dish. Twice! Complain politely, and see what Claire does to fix it.","Te traen el plato equivocado. ¡Dos veces! Quéjate con amabilidad y mira cómo lo arregla Claire."],idioms:["mixup","thirdcharm"],
 keys:[["Excuse me, I think there's a mistake.","Disculpe, creo que hay un error."],["This isn't what I ordered.","Esto no es lo que pedí."],["I ordered the chicken.","Pedí el pollo."],["It's cold.","Está frío."],["Could you heat it up?","¿Lo puede calentar?"],["No hard feelings.","No pasa nada, sin rencores."]],
 make(c){return{task:["You ordered chicken with rice. Megan brings you... a fish. With its head. It's looking at you.","Pediste pollo con arroz. Megan te trae... un pescado. Con cabeza. Te está mirando."],turns:[
  {easy:[["Is everything all right with your meal?","¿Todo bien con su comida?"],["How's everything?","¿Qué tal todo?"]],ask:["meal","A meal is breakfast, lunch or dinner.","Meal = comida (desayuno, almuerzo, cena)."],
   nt:"Quejarse con cortesía: Excuse me + I think. “I think there's a mistake” suena mucho mejor que “You made a mistake”.",
   npc:["Here you go! Careful, the plate is hot. Is everything okay?","¡Aquí tiene! Cuidado, el plato está caliente. ¿Todo bien?"],opts:[
   O("Excuse me, I think there's a mistake. I ordered the chicken.","Disculpe, creo que hay un error. Pedí el pollo.","ok",{go:"sorry"}),
   O("Um... my chicken has eyes. And fins.","Eh... mi pollo tiene ojos. Y aletas.","ok",{go:"fins"}),
   O("This is wrong! Take it away!","¡Esto está mal! ¡Lléveselo!","rude",{go:"sorry"})]},
  {id:"fins",nt:"Fin = aleta. Swim = nadar. Una queja con humor siempre abre puertas.",
   npc:["(She looks at the plate.) Oh no! That chicken can swim! I'm so sorry!","(Mira el plato.) ¡Ay, no! ¡Ese pollo sabe nadar! ¡Mil disculpas!"],go:"sorry",opts:[O("No problem. I ordered the chicken with rice.","No hay problema. Yo pedí el pollo con arroz.")]},
  {id:"sorry",easy:[["I confused two tables. I will bring you the correct dish.","Confundí dos mesas. Le traigo el plato correcto."],["My bad, I mixed up the tables!","¡Culpa mía, confundí las mesas!"]],ask:["mix-up","A mix-up = a mistake because you confused two things.","Mix-up = confusión."],
   nt:"Mix up (verbo) = confundir. A mix-up (sustantivo) = una confusión. My mistake = error mío.",
   npc:["I'm so sorry! There was a mix-up with table nine. I'll bring your chicken right away.","¡Cuánto lo siento! Hubo una confusión con la mesa nueve. Le traigo su pollo enseguida."],opts:[
   O("No worries. It happens.","No se preocupe. Pasa.","ok",{go:"two"}),
   O("Thank you. Poor table nine is looking at my chicken!","Gracias. ¡La pobre mesa nueve está mirando mi pollo!","ok",{go:"nine"}),
   O("Mix up the chicken with the fish, please.","Mezcle el pollo con el pescado, por favor.","bad",{fb:["Mix-up = confusion here. Say: No worries. It happens.","Mix-up aquí es confusión. Di: No worries. It happens."]})]},
  {id:"nine",nt:"Took a bite = le dio un mordisco. Too late = demasiado tarde.",
   npc:["(She looks.) ...Not only looking. He took a bite. We'll make you a new one!","(Mira.) ...No solo lo mira. Ya le dio un mordisco. ¡Le hacemos uno nuevo!"],go:"two",opts:[O("Ha! I hope he likes it.","¡Ja! Espero que le guste.")]},
  {id:"two",nt:"(Ten minutes later...) Llega un pollo. ¡Con cabeza no, pero está helado! Freezing = helado.",
   npc:["(Ten minutes later.) Here it is! Chicken with rice! How is it?","(Diez minutos después.) ¡Aquí está! ¡Pollo con arroz! ¿Qué tal?"],opts:[
   O("I'm sorry, but it's cold in the middle.","Disculpe, pero está frío por dentro.","ok",{go:"cold"}),
   O("It's the right dish, but it's cold. Could you heat it up?","Es el plato correcto, pero está frío. ¿Lo puede calentar?","ok",{go:"cold"}),
   O("I'm cold.","Tengo frío.","bad",{fb:["I'm cold = tengo frío (tú). The chicken: It's cold in the middle.","I'm cold = tengo frío. Para el pollo: It's cold in the middle."]})]},
  {id:"cold",easy:[["That is terrible. I will call the manager.","Qué terrible. Llamo a la encargada."],["Oh my gosh, no! Let me get Claire.","¡Ay, no puede ser! Voy por Claire."]],ask:["manager","The manager is the person who runs the place.","Manager = encargada o gerente."],
   nt:"Chicken must be hot = el pollo SIEMPRE bien cocido: si está crudo o frío por dentro, no lo comas; devuélvelo.",
   npc:["Cold?! Please don't eat it. Chicken has to be hot! Let me get the manager.","¡¿Frío?! Por favor, no lo coma. ¡El pollo tiene que estar caliente! Voy por la encargada."],opts:[
   O("Okay. But please, Megan, don't get in trouble for me.","Bien. Pero no quiero que tenga problemas por mí, Megan.","ok",{go:"claire"}),
   O("Thank you. I'm not angry. I'm only hungry!","Gracias. No es enojo. ¡Es hambre!","ok",{go:"claire"})]},
  {id:"claire",by:"claire",easy:[["I am the manager. I apologize for tonight.","Soy la encargada. Le pido disculpas por lo de hoy."],["I'm Claire. We messed up. I'm sorry.","Soy Claire. Metimos la pata. Lo siento."]],ask:["apologize","Apologize = say you are sorry.","Apologize = pedir disculpas."],
   nt:"Angry (enojo) y hungry (hambre) suenan parecido: “ángri” y “jángri”. ¡Y existe hangry: enojo por hambre!",
   npc:["Good evening, I'm Claire. I apologize. First a fish, then cold chicken! What happened tonight?","Buenas noches, soy Claire. Le pido disculpas. ¡Primero un pescado y luego un pollo frío! ¿Qué pasó hoy?"],opts:[
   O("Megan was very kind. It was only a mix-up.","Megan fue muy amable. Solo fue una confusión.","ok",{go:"kind"}),
   O("I waited forty minutes, and I still haven't eaten.","Esperé cuarenta minutos y todavía no he comido.","ok",{go:"kind"}),
   O("I'm hungry with you!","¡Tengo hambre con usted!","bad",{fb:["Angry = con enojo; hungry = con hambre. And you can be polite: I waited forty minutes, and I still haven't eaten.","Angry = con enojo; hungry = con hambre. Y con cortesía: I waited forty minutes, and I still haven't eaten."]})]},
  {id:"kind",by:"claire",nt:"You're very patient = tiene mucha paciencia. Quejarse claro y sin gritar: así se consigue más en EE. UU.",
   npc:["You're very patient. Most people shout. Would you like to try once more, or choose something else?","Tiene mucha paciencia. La mayoría grita. ¿Quiere intentarlo una vez más o elige otra cosa?"],opts:[
   O("One more try. Third time's the charm!","Un intento más. ¡La tercera es la vencida!","ok",{go:"third"}),
   O("Something else, please. Something fast.","Otra cosa, por favor. Algo rápido.","ok",{go:"omelet"})]},
  {id:"omelet",by:"claire",nt:"Omelet = tortilla de huevos (la francesa). My husband's mother = la mamá de mi esposo.",
   npc:["My husband makes an omelet in three minutes. It was his mother's recipe. People cry.","Mi esposo hace una tortilla de huevos en tres minutos. Es receta de su mamá. La gente llora."],go:"free",opts:[O("Three minutes and happy tears? Yes, please!","¿Tres minutos y lágrimas de felicidad? ¡Sí, por favor!")]},
  {id:"third",by:"claire",nt:"Third time's the charm = la tercera es la vencida. I'll bring it myself = lo traigo yo misma.",
   npc:["I love it! I will watch the chicken myself. I won't even blink.","¡Me encanta! Voy a vigilar el pollo yo misma. No voy ni a parpadear."],go:"free",opts:[O("Ha! Now the chicken is nervous.","¡Ja! Ahora el que está nervioso es el pollo.")]},
  {id:"free",by:"claire",easy:[["You do not have to pay for your dinner tonight.","Hoy no tiene que pagar su cena."],["Dinner's on us tonight.","Hoy la cena va por nuestra cuenta."]],ask:["on us","It's on us = you don't pay. The restaurant pays.","On us = cortesía de la casa."],
   nt:"It's on us = on the house = cortesía de la casa. Aun así, deja propina para quien te atendió.",
   npc:["(Five minutes later, a hot, perfect plate arrives.) Here it is. And dinner is on us tonight.","(Cinco minutos después llega un plato caliente y perfecto.) Aquí está. Y hoy la cena va por nuestra cuenta."],opts:[
   O("Thank you! It's delicious. I'll come back.","¡Gracias! Está delicioso. Voy a volver.","ok",{out:"good",re:["That's the best thing you could say. And next time: no fish!","Es lo mejor que podía decir. Y la próxima vez: ¡nada de pescado!"]}),
   O("You don't have to! But thank you. I'll leave a tip for Megan.","¡No tiene que hacerlo! Pero gracias. Le dejo propina a Megan.","ok",{out:"good",re:["You're very kind. She's saving for her wedding!","Qué amable. ¡Está ahorrando para su boda!"]}),
   O("Good. I want a dessert too.","Bien. También quiero un postre.","ok",{out:"fair",re:["Ha! That's fair. One chocolate cake. Hot... I mean, cold!","¡Ja! Es justo. Un pastel de chocolate. Caliente... digo, ¡frío!"]})]}]}}},

/* 4 ---------- allergy and the chef ---------- */
{id:"r_chef",lv:2,who:["megan"],cast:["megan","antoine","coco"],help:1,title:["The chef comes out","El chef sale de la cocina"],
 sum:["You're allergic to shellfish and you ask for changes to the dish. The chef comes to your table... and he isn't smiling.","Tienes alergia a los mariscos y pides cambios en el plato. El chef viene a tu mesa... y no sonríe."],idioms:["toomanycooks","grainsalt"],
 keys:[["I'm allergic to shellfish.","Tengo alergia a los mariscos."],["Does it have shrimp in it?","¿Lleva camarones?"],["without onions","sin cebolla"],["instead of fries","en lugar de papas fritas"],["It's not that I don't like it.","No es que no me guste."],["My compliments to the chef!","¡Felicitaciones al chef!"]],
 make(c){return{task:["You want the fish of the day, but shrimp and other shellfish are dangerous for you. Ask what's in the sauce. It's important!","Quieres el pescado del día, pero los camarones y otros mariscos son peligrosos para ti. Pregunta qué lleva la salsa. ¡Es importante!"],turns:[
  {easy:[["What would you like tonight?","¿Qué le gustaría hoy?"],["What'll it be?","¿Qué va a ser?"]],ask:["shellfish","Shellfish = shrimp, crab, lobster...","Shellfish = mariscos."],
   nt:"Shellfish = mariscos (shrimp, crab, lobster). Fish = pescado: no es lo mismo. Con alergia, dilo ANTES de pedir.",
   npc:[c.g[0]+" What would you like tonight?",c.g[1]+" ¿Qué le gustaría hoy?"],opts:[
   O("The fish of the day. But I'm allergic to shellfish.","El pescado del día. Pero tengo alergia a los mariscos.","ok",{go:"note"}),
   O("Does the fish sauce have shrimp in it?","¿La salsa del pescado lleva camarones?","ok",{go:"note"}),
   O("I'm allergic of shrimps.","Tengo alergia a los camarones.","bad",{fb:["Allergic TO: I'm allergic to shellfish.","Allergic lleva TO: I'm allergic to shellfish."]})]},
  {id:"note",easy:[["Thank you for telling me. How serious is your allergy?","Gracias por decírmelo. ¿Qué tan grave es su alergia?"],["Good thing you said so! How bad is it?","¡Qué bueno que lo dijo! ¿Qué tan fuerte es?"]],ask:["serious","A serious allergy can be dangerous for your life.","Serious = grave."],
   nt:"Diferencia: I'm allergic (alergia, peligro) y I don't like it (no me gusta). La cocina los trata muy distinto.",
   npc:["Thank you for telling me! Is it serious, or do you just not like it?","¡Gracias por decírmelo! ¿Es grave o solo no le gustan?"],opts:[
   O("It's serious. My throat closes, and I can't breathe.","Es grave. Se me cierra la garganta y no puedo respirar.","ok",{go:"ask"}),
   O("Very serious. I carry an EpiPen in my bag.","Muy grave. Llevo un EpiPen en la bolsa.","ok",{go:"ask"})]},
  {id:"ask",nt:"I'll ask the chef = le pregunto al chef. EpiPen = inyección de adrenalina para alergias graves. (Se oye un plato que se rompe.)",
   npc:["Then I'll ask the chef right now. Anything else to change?","Entonces le pregunto al chef ahora mismo. ¿Algún otro cambio?"],opts:[
   O("Yes. Rice instead of fries, please.","Sí. Arroz en lugar de papas, por favor.","ok",{go:"voice"}),
   O("No onions, no garlic, no butter, and no green things.","Sin cebolla, sin ajo, sin mantequilla y sin cosas verdes.","ok",{go:"everything"}),
   O("Rice in place fries.","Arroz en lugar papas.","bad",{fb:["Say instead OF: Rice instead of fries, please.","Se dice instead OF: Rice instead of fries, please."]})]},
  {id:"everything",nt:"So... a naked fish = entonces... un pescado desnudo. Brave = valiente.",
   npc:["So... a naked fish. (She writes slowly.) You're very brave.","Entonces... un pescado desnudo. (Escribe despacio.) Es muy valiente de su parte."],go:"voice",opts:[O("Too much? Okay: only no shellfish, and rice instead of fries.","¿Es demasiado? Bueno: solo sin mariscos, y arroz en lugar de papas.")]},
  {id:"voice",nt:"(Desde la cocina: “WHO changes my fish?!”) His bark is worse than his bite = perro que ladra no muerde.",
   npc:["(From the kitchen: “WHO changes my fish?!”) Uh-oh. He's coming. Don't worry, he's a good man. Under all the noise.","(Desde la cocina: “¡¿QUIÉN cambia mi pescado?!”) Uy. Ahí viene. Tranquilidad, es buena persona. Debajo de tanto ruido."],go:"antoine",opts:[O("Should I hide under the table?","¿Me escondo debajo de la mesa?"),O("I'll explain it to him.","Se lo explico yo.")]},
  {id:"antoine",by:"antoine",easy:[["You want to change my recipe. Why?","Quiere cambiar mi receta. ¿Por qué?"],["You don't like my sauce, huh?","No le gusta mi salsa, ¿eh?"]],ask:["recipe","A recipe tells you how to cook a dish.","Recipe = receta de cocina."],
   nt:"It's not that... = no es que... Frase perfecta para calmar a alguien ofendido. Truco: primero elogia, luego explica.",
   npc:["Bonsoir. I made this sauce in Paris for ten years. Presidents ate it! And you want to change it?","Bonsoir. Hice esta salsa en París durante diez años. ¡La comieron presidentes! ¿Y usted la quiere cambiar?"],opts:[
   O("It's not that I don't like it, Chef. I'm allergic to shellfish.","No es que no me guste, chef. Tengo alergia a los mariscos.","ok",{go:"soft"}),
   O("Chef, I'm sure it's delicious. But it could kill me!","Chef, seguro es deliciosa. ¡Pero me podría matar!","ok",{go:"soft"}),
   O("Presidents? Good for them. Change it!","¿Presidentes? Qué bien por ellos. ¡Cámbiela!","rude",{go:"soft"})]},
  {id:"soft",by:"antoine",easy:[["An allergy! That is different. Your health is first.","¡Una alergia! Eso es distinto. Su salud es primero."],["Oh, an allergy! Why didn't you say so?","¡Ah, una alergia! ¿Por qué no lo dijo antes?"]],ask:["health","Health = how well your body is.","Health = salud."],
   nt:"(La cara del chef cambia.) Mon Dieu = Dios mío (francés). My daughter = mi hija. Clean pan = sartén limpia.",
   npc:["(His face changes.) An allergy? Mon Dieu, that's different! There IS shrimp in the sauce. I'll make you a new one, in a clean pan.","(Le cambia la cara.) ¿Una alergia? ¡Mon Dieu, eso es distinto! La salsa SÍ lleva camarones. Le hago una nueva, en una sartén limpia."],opts:[
   O("Thank you! A clean pan, clean knife, clean hands?","¡Gracias! ¿Sartén limpia, cuchillo limpio, manos limpias?","ok",{go:"cross"}),
   O("You're saving my life, Chef.","Me está salvando la vida, chef.","ok",{go:"idea"})]},
  {id:"cross",by:"antoine",nt:"Everything new = todo nuevo. Cross-contamination = contaminación cruzada: una gota basta. Pregunta bien hecha.",
   npc:["Everything clean. One drop is enough to make you sick, I know. You ask like a professional!","Todo limpio. Una gota basta para hacerle daño, lo sé. ¡Pregunta como profesional!"],go:"idea",opts:[O("My life depends on it!","¡Mi vida depende de eso!")]},
  {id:"idea",by:"coco",easy:[["Chef, we can use lemon and tomatoes.","Chef, podemos usar limón y tomates."],["How about lemon and tomato, Chef?","¿Y si le ponemos limón y tomate, chef?"]],ask:["instead","Instead = in its place.","Instead = en su lugar."],
   nt:"(Coco asoma la cabeza. Luego Danny. Luego Tyrone.) Too many cooks spoil the broth = muchas manos en un plato...",
   npc:["(Coco looks out of the kitchen.) Chef, what about lemon, tomato and a little chili? (Tyrone shouts: “And ketchup!”)","(Coco se asoma desde la cocina.) Chef, ¿y limón, tomate y un poquito de chile? (Tyrone grita: “¡Y kétchup!”)"],opts:[
   O("Lemon and tomato sound great! No ketchup, please.","¡Limón y tomate suena genial! Sin kétchup, por favor.","ok",{go:"cooks"}),
   O("Is the whole kitchen making my dinner?","¿Toda la cocina está haciendo mi cena?","ok",{go:"cooks"})]},
  {id:"cooks",by:"antoine",nt:"Broth = caldo. Spoil = echar a perder. Get back to work! = ¡a trabajar!",
   npc:["ENOUGH! Too many cooks spoil the broth! ...But the lemon is a good idea, Coco. The ketchup, NEVER.","¡BASTA! ¡Muchas manos en un plato hacen mucho garabato! ...Pero el limón es buena idea, Coco. El kétchup, JAMÁS."],opts:[
   O("Is he always like this, Megan?","¿Siempre es así, Megan?","ok",{go:"salt"}),
   O("I can't wait to try it!","¡No veo la hora de probarlo!","ok",{go:"taste"})]},
  {id:"salt",by:"megan",easy:[["He says he will leave every day. Do not believe it completely.","Todos los días dice que se va. No se lo crea del todo."],["He quits every night. Take it with a grain of salt!","Renuncia todas las noches. ¡Tómelo con pinzas!"]],ask:["grain of salt","Take it with a grain of salt = don't believe it 100%.","A grain of salt = una pizca de duda."],
   nt:"Take it with a grain of salt = tómalo con pinzas (literal: con un grano de sal). En un restaurante, sal nunca falta.",
   npc:["Every night he says, “I'm going back to Paris!” Take it with a grain of salt. He's been here for twenty years.","Todas las noches dice: “¡Me vuelvo a París!”. Tómelo con pinzas. Lleva veinte años aquí."],go:"taste",opts:[O("Ha! I'll remember that.","¡Ja! Lo voy a recordar.")]},
  {id:"taste",by:"antoine",easy:[["Here is your new dish. Please taste it.","Aquí está su nuevo plato. Pruébelo, por favor."],["Go on. Taste it.","Vamos. Pruébelo."]],ask:["taste","Taste = try a little food.","Taste = probar; también “sabor”."],
   nt:"(Todos te miran. Hasta la mesa nueve.) It tastes amazing = sabe increíble. Compliments = felicitaciones, elogios.",
   npc:["(The chef puts the plate on the table himself.) Fish, lemon, tomato. No shellfish. Taste. ...Well?","(El chef pone el plato en la mesa él mismo.) Pescado, limón, tomate. Sin mariscos. Pruebe. ...¿Y?"],opts:[
   O("Wow. My compliments to the chef! It's amazing.","Guau. ¡Felicitaciones al chef! Está increíble.","ok",{out:"good",re:["(He hides a tear.) Of course it is. ...I'll put it on the menu. With your allergy's name!","(Esconde una lágrima.) Por supuesto. ...Lo voy a poner en el menú. ¡Con el nombre de su alergia!"]}),
   O("It's better than Paris!","¡Es mejor que en París!","ok",{out:"good",re:["Shhh! France can hear you! (He kisses Coco's forehead and goes back to work.)","¡Shhh! ¡Francia lo oye todo! (Le da un beso en la frente a Coco y vuelve al trabajo.)"]}),
   O("It's okay.","Está bien.","ok",{out:"fair",re:["“OKAY”?! Claire! Pack my suitcase! We're going back to Paris!","¡¿“BIEN”?! ¡Claire! ¡Haz mi maleta! ¡Nos volvemos a París!"]})]}]}}},

/* 5 ---------- the check ---------- */
{id:"r_check",lv:2,who:["megan"],cast:["megan"],help:1,title:["The check, please","La cuenta, por favor"],
 sum:["Ask for the check, split it with a friend, and leave the right tip. How much is twenty percent?","Pide la cuenta, divídela con alguien y deja la propina correcta. ¿Cuánto es el veinte por ciento?"],idioms:["godutch","mytreat"],
 keys:[["Can we get the check, please?","¿Nos trae la cuenta, por favor?"],["Could you split it?","¿La puede dividir?"],["Is the tip included?","¿La propina está incluida?"],["Can I get this to go?","¿Me lo pone para llevar?"],["Keep the change.","Quédese con el cambio."],["It's on me.","Yo invito."]],
 make(c){return{task:["Dinner is over. You ate with your friend Carolina. The food was $50. You want to split it, and there's half a pizza left.","Terminó la cena. Comiste con tu amiga Carolina. La comida costó $50. Quieres dividir la cuenta, y sobró media pizza."],turns:[
  {easy:[["Did you finish? Would you like dessert?","¿Terminaron? ¿Quieren postre?"],["You still working on that?","¿Todavía van a seguir con eso?"]],ask:["working on that","Are you still working on that? = are you still eating?","Still working on that? = ¿todavía está comiendo?"],
   nt:"Are you still working on that? = ¿todavía está comiendo? (no pregunta por tu trabajo). Leftovers = sobras.",
   npc:["How was everything? Are you still working on that?","¿Qué tal todo? ¿Todavía va a seguir con eso?"],opts:[
   O("It was delicious, but I'm full. Can I get this to go?","Estuvo delicioso, pero ya no puedo más. ¿Me lo pone para llevar?","ok",{go:"box"}),
   O("No, we're done, thank you. Can we get the check?","No, ya terminamos, gracias. ¿Nos trae la cuenta?","ok",{go:"split"}),
   O("No, I work in an office.","No, trabajo en una oficina.","bad",{fb:["She asks if you're still eating. Say: No, we're done, thank you.","Pregunta si todavía estás comiendo. Di: No, we're done, thank you."]})]},
  {id:"box",nt:"To go = para llevar. Box = cajita. Pedirla es normal y bien visto. Full = con el estómago lleno.",
   npc:["Of course! Here's a box. Pizza for breakfast is the best breakfast.","¡Claro! Aquí tiene una cajita. La pizza de desayuno es el mejor desayuno."],go:"split",opts:[O("I agree! And can we get the check, please?","¡De acuerdo! ¿Y nos trae la cuenta, por favor?")]},
  {id:"split",easy:[["Do you want one check, or two?","¿Quieren una cuenta o dos?"],["Together or separate?","¿Junto o separado?"]],ask:["split","Split the check = divide it.","Split = dividir."],
   nt:"Check (EE. UU.) = bill (Reino Unido) = cuenta. Split the check = dividirla. Together or separate? = ¿juntos o separados?",
   npc:["Sure! Is this together, or separate?","¡Claro! ¿Junto o separado?"],opts:[
   O("Could you split it in two, please?","¿La puede dividir en dos, por favor?","ok",{go:"dutch"}),
   O("Together. It's my treat tonight.","Junto. Hoy invito yo.","ok",{go:"treat"}),
   O("We are together, but only friends.","Estamos juntos, pero solo de amigos.","bad",{fb:["She asks about the check! Say: Could you split it in two, please?","¡Pregunta por la cuenta! Di: Could you split it in two, please?"]})]},
  {id:"dutch",easy:[["Each person pays half. No problem.","Cada persona paga la mitad. No hay problema."],["Going Dutch! Got it.","¡Cada quien lo suyo! Entendido."]],ask:["go Dutch","Go Dutch = each person pays for their own food.","Go Dutch = cada quien paga lo suyo."],
   nt:"Go Dutch = pagar cada quien lo suyo (literal: a la holandesa). $50 entre dos = $25 cada una.",
   npc:["Going Dutch! That's twenty-five each. Kevin and I did that on our first date.","¡Cada quien lo suyo! Son veinticinco cada parte. Kevin y yo hicimos eso en nuestra primera cita."],go:"tipq",opts:[O("And the second date?","¿Y en la segunda?"),O("How romantic! And now you're engaged!","¡Qué romántico! ¡Y ahora se van a casar!")]},
  {id:"treat",nt:"It's my treat = it's on me = yo invito. (Carolina dice: “No, no, no!” y las dos pelean por la cuenta. Universal.)",
   npc:["(Carolina says: “No way! You paid last time!” You both pull the check.) Ladies and gentlemen... the fight begins!","(Carolina dice: “¡Ni hablar! ¡La última vez pagaste tú!”. Las dos jalan la cuenta.) Señoras y señores... ¡empieza la pelea!"],opts:[
   O("Carolina, please! You can pay next time.","¡Carolina, por favor! La próxima pagas tú.","ok",{go:"tipq"}),
   O("Okay, okay! Megan, split it in two!","¡Bueno, bueno! Megan, ¡divídala en dos!","ok",{go:"tipq"})]},
  {id:"tipq",easy:[["Here is the check. Do you have any questions?","Aquí está la cuenta. ¿Tiene alguna pregunta?"],["Here ya go. No rush!","Aquí tiene. ¡Sin prisa!"]],ask:["tip","A tip is extra money for the server.","Tip = propina (también “consejo”)."],
   nt:"En EE. UU. la propina normal es 18–20 %. Los meseros ganan poco sueldo: la propina ES su sueldo. En grupos grandes a veces ya viene incluida.",
   npc:["Ha! Here you are. No rush.","¡Ja! Aquí tiene. Sin prisa."],opts:[
   O("Excuse me, is the tip included?","Disculpe, ¿la propina está incluida?","ok",{go:"notinc"}),
   O("(To Carolina) How much is twenty percent of fifty?","(A Carolina) ¿Cuánto es el veinte por ciento de cincuenta?","ok",{go:"math"})]},
  {id:"notinc",nt:"Only for groups of six or more = solo para grupos de seis o más. Included = incluida. ¡Mira siempre la cuenta!",
   npc:["No, only for groups of six or more. It's good to ask. Some people pay it twice!","No, solo para grupos de seis o más. Hace bien en preguntar. ¡Hay gente que la paga dos veces!"],go:"math",opts:[O("Thank you. So, twenty percent of fifty is...","Gracias. Entonces, el veinte por ciento de cincuenta es...")]},
  {id:"math",easy:[["The easy way: ten percent is five dollars. Two times five.","La forma fácil: el diez por ciento son cinco dólares. Dos veces cinco."],["Move the dot, then double it!","¡Corra el punto y duplique!"]],ask:["percent","Percent = of each hundred.","Percent = por ciento."],
   nt:"Truco: 10 % = correr el punto un lugar ($50.00 → $5.00). El 20 % es el doble: $10.",
   npc:["(She smiles.) I didn't hear anything. But the trick is: take ten percent, and double it.","(Sonríe.) Yo no oí nada. Pero el truco es: saque el diez por ciento y duplíquelo."],opts:[
   O("Ten percent is five. Double is ten. Ten dollars!","El diez por ciento es cinco. El doble es diez. ¡Diez dólares!","ok",{go:"pay"}),
   O("So the total is sixty dollars.","Entonces el total es sesenta dólares.","ok",{go:"pay"}),
   O("Twenty dollars!","¡Veinte dólares!","bad",{fb:["That's forty percent! Megan is happy, but: ten percent is five, double is ten.","¡Eso es el cuarenta por ciento! Megan feliz, pero: ten percent is five, double is ten."]})]},
  {id:"pay",easy:[["Will you pay with cash or a card?","¿Paga en efectivo o con tarjeta?"],["Cash or card?","¿Efectivo o tarjeta?"]],ask:["cash","Cash = paper money and coins.","Cash = efectivo."],
   nt:"Con tarjeta: el recibo trae una línea “Tip” y otra “Total”: las llenas tú a mano y firmas. Keep the change = quédese con el cambio.",
   npc:["Perfect math! Cash or card?","¡Matemática perfecta! ¿Efectivo o tarjeta?"],opts:[
   O("Card, please. Where do I write the tip?","Tarjeta, por favor. ¿Dónde escribo la propina?","ok",{go:"line"}),
   O("Cash. Here's sixty. Keep the change!","Efectivo. Aquí hay sesenta. ¡Quédese con el cambio!","ok",{go:"end"}),
   O("Cash. Stay with the change.","Efectivo. Quédese con el cambio.","bad",{fb:["The phrase is: Keep the change!","La frase es: Keep the change!"]})]},
  {id:"line",nt:"Tip line = la línea de la propina. Add it up = sume. Sign = firmar. Quédate con la “customer copy”.",
   npc:["On this line. Then write the total here, and sign. The white copy is yours.","En esta línea. Luego escriba el total aquí y firme. La copia blanca es suya."],go:"end",opts:[O("Tip, ten. Total, sixty. Signed!","Propina, diez. Total, sesenta. ¡Firmado!")]},
  {id:"end",nt:"Drive safe = maneje con cuidado. Don't forget your box = no olvide su cajita. Come back soon = vuelva pronto.",
   npc:["Thank you so much! Every tip goes in my wedding shoes jar. Good night, and come back soon!","¡Muchísimas gracias! Cada propina va al frasco de mis zapatos de novia. ¡Buenas noches y vuelva pronto!"],opts:[
   O("Good night, Megan! I want to see those shoes.","¡Buenas noches, Megan! Quiero ver esos zapatos.","ok",{out:"good",re:["You will! They're white, with little stars. ...Wait! Your pizza!","¡Los verá! Son blancos, con estrellitas. ...¡Espere! ¡Su pizza!"]}),
   O("Thank you! Everything was perfect, even the math.","¡Gracias! Todo perfecto, hasta la matemática.","ok",{out:"good",re:["You two made my night! Good night, Carolina! Next time YOU pay!","¡Me alegraron la noche! ¡Buenas noches, Carolina! ¡La próxima paga USTED!"]}),
   O("Bye.","Chao.","ok",{out:"fair",re:["Bye! ...Hey! You forgot your box! (She eats one slice. Just one.)","¡Chao! ...¡Oiga! ¡Olvidó su cajita! (Se come una rebanada. Solo una.)"]})]}]}}},
/* 6 ---------- the job interview ---------- */
{id:"r_job",lv:2,who:["claire"],cast:["claire","antoine"],help:1,title:["The job interview","La entrevista de trabajo"],
 sum:["There's a sign in the window: “Help wanted.” Claire interviews you. Talk about your experience, your schedule and the pay.","Hay un cartel en la ventana: “Help wanted”. Claire te entrevista. Habla de tu experiencia, tu horario y el pago."],idioms:["heatkitchen","jacktrades"],
 keys:[["I'm here about the job.","Vengo por el trabajo."],["I have two years of experience.","Tengo dos años de experiencia."],["I'm a fast learner.","Aprendo rápido."],["I can work weekends.","Puedo trabajar los fines de semana."],["How much does it pay?","¿Cuánto pagan?"],["When can I start?","¿Cuándo puedo empezar?"]],
 make(c){return{task:["You want an evening job. In your country, you worked in your uncle's restaurant for two years. Show Claire you are the right person.","Quieres un trabajo de noche. En tu país trabajaste dos años en el restaurante de tu tío. Demuéstrale a Claire que eres la persona ideal."],turns:[
  {easy:[["Did you come for the job?","¿Viene por el trabajo?"],["You here about the sign?","¿Viene por el cartel?"]],ask:["help wanted","Help wanted = we need a new worker.","Help wanted = se necesita personal."],
   nt:"Help wanted = se busca personal (no “auxilio”). I'm here about the job = vengo por el trabajo. Apply for = solicitar un puesto.",
   npc:[c.g[0]+" How can I help you?",c.g[1]+" ¿En qué le ayudo?"],opts:[
   O("Good afternoon. I'm here about the job.","Buenas tardes. Vengo por el trabajo.","ok",{go:"exp"}),
   O("I saw the sign in the window. Are you still hiring?","Vi el cartel en la ventana. ¿Todavía contratan?","ok",{go:"exp"}),
   O("I saw “Help!” Are you okay?","Vi “¡Auxilio!”. ¿Está usted bien?","bad",{fb:["Help wanted = they need a worker. Say: I'm here about the job.","Help wanted = buscan personal. Di: I'm here about the job."]})]},
  {id:"exp",easy:[["Tell me about your experience in restaurants.","Cuénteme de su experiencia en restaurantes."],["Ever worked in a restaurant?","¿Ha trabajado en un restaurante?"]],ask:["experience","Experience = the work you did before.","Experience = experiencia."],
   nt:"Trabajo terminado: pasado simple → I worked for two years. Si todavía sigues ahí: I've worked here for two years.",
   npc:["We are! Please, sit. Have you worked in a restaurant before?","¡Sí! Siéntese, por favor. ¿Ha trabajado antes en un restaurante?"],opts:[
   O("Yes, I worked in my uncle's restaurant for two years.","Sí, trabajé en el restaurante de mi tío dos años.","ok",{go:"what"}),
   O("No, but I'm a fast learner, and I'm never late.","No, pero aprendo rápido y nunca llego tarde.","ok",{go:"learn"}),
   O("Yes, I am work two years.","Sí, soy trabajo dos años.","bad",{fb:["It's finished, so: I worked there for two years.","Ya terminó, así que: I worked there for two years."]})]},
  {id:"learn",nt:"On time = puntual. I can teach plates, I can't teach punctuality: en EE. UU. la puntualidad vale más que la experiencia.",
   npc:["Never late? I can teach anybody to carry plates. I can't teach people to come on time! What are you good at?","¿Nunca llega tarde? Puedo enseñarle a cualquiera a llevar platos. ¡No puedo enseñar puntualidad! ¿Qué sabe hacer bien?"],go:"stress",opts:[O("I'm good with people, and I stay calm.","Me llevo bien con la gente y mantengo la calma."),O("I can remember twelve orders in my head.","Puedo recordar doce pedidos de memoria.")]},
  {id:"what",easy:[["What work did you do there?","¿Qué trabajo hacía ahí?"],["So what'd you do there?","¿Y qué hacía ahí?"]],ask:["dishes","Do the dishes = wash the plates.","Do the dishes = lavar los platos."],
   nt:"Lista en pasado: I cooked, I washed dishes, I served tables. Jack of all trades = persona que sabe hacer de todo.",
   npc:["Very good. And what did you do there?","Muy bien. ¿Y qué hacía ahí?"],opts:[
   O("Everything! I cooked, washed dishes and served tables.","¡De todo! Cocinaba, lavaba platos y servía mesas.","ok",{go:"jack"}),
   O("I served tables, and I took care of the money.","Servía mesas y me encargaba del dinero.","ok",{go:"stress"})]},
  {id:"jack",nt:"Jack of all trades = sabe hacer de todo. Trade = oficio. Es un elogio cuando buscan ayuda para todo.",
   npc:["A jack of all trades! Those are my favorite people. Somebody is always sick on Saturday.","¡Alguien que sabe hacer de todo! Mi gente favorita. Los sábados siempre falta alguien."],go:"stress",opts:[O("My uncle was always sick on Saturday, too.","Mi tío también faltaba siempre los sábados.")]},
  {id:"stress",easy:[["An angry customer shouts at you. What do you do?","Un cliente furioso le grita. ¿Qué hace?"],["Somebody yells at you. Then what?","Alguien le grita. ¿Y entonces?"]],ask:["customer","A customer is a person who buys or eats here.","Customer = cliente."],
   nt:"Pregunta clásica de entrevista: What would you do if...? Respuesta: I would + verbo. Listen, apologize, solve = escuchar, disculparse, resolver.",
   npc:["Now the hard one. A customer is shouting because the soup is cold. What do you do?","Ahora la difícil. Un cliente grita porque la sopa está fría. ¿Qué hace?"],opts:[
   O("I say sorry, I bring a hot soup, and I tell you.","Pido disculpas, traigo una sopa caliente y le aviso a usted.","ok",{go:"shout"}),
   O("I listen first. People calm down when you listen.","Primero escucho. La gente se calma cuando la escuchan.","ok",{go:"shout"}),
   O("I shout louder.","Grito más fuerte.","bad",{fb:["Not in this restaurant! Say: I say sorry, I bring a hot soup, and I tell you.","¡Aquí no! Di: I say sorry, I bring a hot soup, and I tell you."]})]},
  {id:"shout",nt:"(Se oye al chef gritar en la cocina.) If you can't stand the heat, get out of the kitchen. Stand = aguantar.",
   npc:["Perfect answer. And... (From the kitchen: “WHO TOUCHED MY KNIFE?!”) ...can you work with THAT?","Respuesta perfecta. Y... (Desde la cocina: “¡¿QUIÉN TOCÓ MI CUCHILLO?!”) ...¿puede trabajar con ESO?"],opts:[
   O("My uncle was worse. He sang opera when he was angry.","Mi tío era peor. Cantaba ópera cuando se enojaba.","ok",{go:"heat"}),
   O("Is he dangerous?","¿Es peligroso?","ok",{go:"heat"})]},
  {id:"heat",easy:[["The work is difficult, and the kitchen is noisy. Are you sure?","El trabajo es difícil y la cocina es ruidosa. ¿Quiere de verdad?"],["If you can't stand the heat, get out of the kitchen!","¡Quien no aguante el calor, que salga de la cocina!"]],ask:["stand","Can't stand = not be able to tolerate.","Can't stand = no soportar."],
   nt:"I can't stand it = no lo soporto (nada que ver con estar de pie). Married to him = casada con él.",
   npc:["I'm married to him, so I can say it: he's a teddy bear with a loud voice. But it's hard work. If you can't stand the heat, get out of the kitchen!","Estoy casada con él, así que puedo decirlo: es un osito de peluche con voz fuerte. Pero el trabajo es duro. ¡Quien no aguante el calor, que salga de la cocina!"],opts:[
   O("I like the heat. I'm from a hot country!","Me gusta el calor. ¡Vengo de un país caliente!","ok",{go:"sched"}),
   O("I'm not afraid of hard work.","No me asusta el trabajo duro.","ok",{go:"sched"}),
   O("I can stand. I have good legs.","Puedo estar de pie. Tengo buenas piernas.","bad",{fb:["Ha! Can't stand the heat = no aguantar. Say: I'm not afraid of hard work.","¡Ja! Can't stand the heat = no aguantar el calor. Di: I'm not afraid of hard work."]})]},
  {id:"sched",easy:[["Which days can you work?","¿Qué días puede trabajar?"],["When are you free?","¿Cuándo puede?"]],ask:["shift","A shift is the hours you work in one day.","Shift = turno."],
   nt:"Shift = turno. ON + días: on Tuesdays. Except = excepto. Sé claro con lo que NO puedes, desde el principio.",
   npc:["Ha! The shift is from five to ten at night. Which days can you work?","¡Ja! El turno es de cinco a diez de la noche. ¿Qué días puede trabajar?"],opts:[
   O("Every day except Tuesday. I have English class on Tuesdays.","Todos los días menos el martes. Los martes tengo clase de inglés.","ok",{go:"pay"}),
   O("Thursday to Sunday. I can work weekends.","De jueves a domingo. Puedo trabajar los fines de semana.","ok",{go:"pay"})]},
  {id:"pay",nt:"Preguntar por el pago es normal y correcto: How much does it pay? En EE. UU. se habla en dólares por hora.",
   npc:["Excellent. Do you have any questions for me?","Excelente. ¿Tiene alguna pregunta para mí?"],opts:[
   O("Yes. How much does it pay?","Sí. ¿Cuánto pagan?","ok",{go:"money"}),
   O("Is dinner included?","¿La cena está incluida?","ok",{go:"dinner"})]},
  {id:"dinner",nt:"Family meal = comida que comparte todo el equipo antes de abrir. ¡Tradición de los buenos restaurantes!",
   npc:["Good question! We all eat together at four thirty. Antoine cooks. It's the best part of the job.","¡Buena pregunta! Comemos todos juntos a las cuatro y media. Cocina Antoine. Es la mejor parte del trabajo."],go:"money",opts:[O("Then I'm already in love with this job! And how much does it pay?","¡Entonces ya me encanta este trabajo! ¿Y cuánto pagan?")]},
  {id:"money",easy:[["We pay fifteen dollars each hour, and a part of the tips.","Pagamos quince dólares la hora y una parte de las propinas."],["Fifteen an hour, plus tips.","Quince la hora, más propinas."]],ask:["an hour","Fifteen dollars an hour = $15 for each hour.","An hour = por hora."],
   nt:"$15 AN hour = por hora. Plus tips = más propinas. 5 horas × $15 = $75 por turno. Paycheck = cheque de sueldo.",
   npc:["Fifteen dollars an hour, plus tips. We pay every two weeks. How does that sound?","Quince dólares la hora, más propinas. Pagamos cada dos semanas. ¿Qué le parece?"],opts:[
   O("That sounds good. When can I start?","Me parece bien. ¿Cuándo puedo empezar?","ok",{go:"chef"}),
   O("Could you do sixteen? I have experience.","¿Podrían ser dieciséis? Tengo experiencia.","ok",{go:"nego"})]},
  {id:"nego",nt:"Could you do...? = ¿podría ser...? Negociar con cortesía no ofende a nadie. After three months = después de tres meses.",
   npc:["Good for you for asking! Fifteen now, and sixteen after three months, if everybody is happy. Deal?","¡Hace bien en preguntar! Quince ahora y dieciséis después de tres meses, si todos están contentos. ¿Trato hecho?"],go:"chef",opts:[O("Deal! When can I start?","¡Trato hecho! ¿Cuándo puedo empezar?")]},
  {id:"chef",by:"antoine",easy:[["One question only. Can you cut an onion?","Una sola pregunta. ¿Sabe cortar una cebolla?"],["Onions. Can you cut 'em?","Cebollas. ¿Sabe cortarlas?"]],ask:["cut","Cut = use a knife to make small pieces.","Cut = cortar."],
   nt:"(El chef sale con una cebolla en la mano.) Onion (“ónion”) = cebolla. La entrevista más corta de Francia.",
   npc:["(The chef comes out with an onion.) One question. ONE. Can you cut this without crying?","(El chef sale con una cebolla.) Una pregunta. UNA. ¿Puede cortar esto sin llorar?"],opts:[
   O("No, Chef. Nobody can. But I cry very fast.","No, chef. Nadie puede. Pero lloro muy rápido.","ok",{out:"good",re:["HA! Honest! I like this one, Claire! Tomorrow, five o'clock. Bring comfortable shoes!","¡JA! ¡Honestidad! ¡Me gusta, Claire! Mañana a las cinco. ¡Traiga zapatos cómodos!"]}),
   O("Yes, Chef! Give me the knife.","¡Sí, chef! Deme el cuchillo.","ok",{out:"good",re:["(You cut. You cry. He cries too.) ...Beautiful. Welcome to the family. Tomorrow, at five!","(Cortas. Lloras. Él también.) ...Precioso. Ya es parte de la familia. ¡Mañana a las cinco!"]}),
   O("Is this really necessary?","¿Esto es necesario de verdad?","ok",{out:"fair",re:["Everything is necessary with an onion! ...Okay. One week, and then we'll see.","¡Con una cebolla todo es necesario! ...Está bien. Una semana, y luego vemos."]})]}]}}},

/* 7 ---------- first night in the kitchen ---------- */
{id:"r_kitchen",lv:2,who:["coco"],cast:["coco","antoine"],help:1,title:["First night in the kitchen","Primera noche en la cocina"],
 sum:["It's your first shift. Coco teaches you the language of the kitchen: “Behind!”, “Corner!”, “Hot!”... before the chef shouts.","Es tu primer turno. Coco te enseña el idioma de la cocina: “Behind!”, “Corner!”, “Hot!”... antes de que grite el chef."],idioms:["fullplate","manyhands"],
 keys:[["What should I do first?","¿Qué hago primero?"],["Behind you!","¡Voy detrás!"],["Where does this go?","¿Dónde va esto?"],["Wash your hands.","Lávese las manos."],["I cut myself.","Me corté."],["Can you show me again?","¿Me enseña otra vez?"]],
 make(c){return{task:["Five o'clock, first day. Learn the rules, cut the vegetables, and don't burn anything. Coco is your teacher.","Las cinco, primer día. Aprende las reglas, corta las verduras y no quemes nada. Coco te enseña."],turns:[
  {easy:[["Are you the new worker? Are you ready?","¿Es usted la persona nueva? ¿Vamos?"],["You're the new one, right? Let's go!","Es su primer día, ¿no? ¡Vamos!"]],ask:["apron","An apron keeps your clothes clean.","Apron = delantal."],
   nt:"Apron (“éipron”) = delantal. New here = acabo de empezar. I'm a little nervous = tengo un poco de nervios.",
   npc:[c.g[0]+" You're new, right? Put on this apron.",c.g[1]+" Es su primer día, ¿no? Póngase este delantal."],opts:[
   O("Yes, it's my first day. I'm a little nervous.","Sí, es mi primer día. Tengo un poco de nervios.","ok",{go:"nerv"}),
   O("Thanks, Coco. What should I do first?","Gracias, Coco. ¿Qué hago primero?","ok",{go:"wash"}),
   O("Yes, I'm new. I'm very nerve.","Sí, es mi primer día. Tengo mucho nervio.","bad",{fb:["Nerve is a part of the body. Say: I'm a little nervous.","Nerve es un nervio del cuerpo. Di: I'm a little nervous."]})]},
  {id:"nerv",nt:"I burned the rice = quemé el arroz. Everybody's first day = el primer día de todos. Oaxaca se pronuncia igual, casi.",
   npc:["Everybody is. On my first day, I burned forty dollars of rice. The chef threw a spoon. At the wall!","A todos nos pasa. En mi primer día quemé cuarenta dólares de arroz. El chef lanzó una cuchara. ¡A la pared!"],go:"wash",opts:[O("Ha! And you're still here. What should I do first?","¡Ja! Y sigue aquí. ¿Qué hago primero?")]},
  {id:"wash",easy:[["First, wash your hands for twenty seconds.","Primero, lávese las manos veinte segundos."],["Hands first. Twenty seconds. Sing “Happy Birthday” twice.","Primero las manos. Veinte segundos. Cante “Happy Birthday” dos veces."]],ask:["soap","Soap = what you use with water to clean.","Soap = jabón (soup = sopa)."],
   nt:"Soap (suena “sóup”, con o) = jabón. Soup (“sup”) = sopa. ¡No confundirlos en una cocina!",
   npc:["Rule one: wash your hands. Twenty seconds, hot water, soap. Sing “Happy Birthday” two times.","Regla uno: lavarse las manos. Veinte segundos, agua caliente, jabón. Cante “Happy Birthday” dos veces."],opts:[
   O("(You wash and sing.) Happy birthday to you... Done!","(Te lavas y cantas.) Happy birthday to you... ¡Listo!","ok",{go:"behind"}),
   O("Where's the soap?","¿Dónde está el jabón?","ok",{go:"behind"}),
   O("With hot water and soup?","¿Con agua caliente y sopa?","bad",{fb:["Soap = jabón. Soup = sopa. Don't wash your hands with soup! Say: Where's the soap?","Soap = jabón. Soup = sopa. ¡No te laves con sopa! Di: Where's the soap?"]})]},
  {id:"behind",easy:[["When you walk behind a person, you must say it.","Cuando pase detrás de alguien, tiene que decirlo."],["Always yell “Behind!” Or somebody gets burned.","Siempre grite “Behind!”. O alguien se quema."]],ask:["behind","Behind = at the back of.","Behind = detrás."],
   nt:"Idioma de cocina: Behind! = voy detrás. Corner! = voy por la esquina. Hot! = llevo algo caliente. Sharp! = llevo un cuchillo.",
   npc:["Rule two: here we shout. You walk behind me with a hot pan. What do you say?","Regla dos: aquí se grita. Usted pasa detrás de mí con una sartén caliente. ¿Qué dice?"],opts:[
   O("Behind! Hot!","¡Voy detrás! ¡Caliente!","ok",{go:"corner"}),
   O("Excuse me, sir, I'm walking behind you with...","Disculpe, señor, voy caminando detrás de usted con...","ok",{go:"slow"}),
   O("Surprise!","¡Sorpresa!","bad",{fb:["No surprises with hot oil! Shout: Behind! Hot!","¡Nada de sorpresas con aceite caliente! Grita: Behind! Hot!"]})]},
  {id:"slow",nt:"Too slow = demasiado lento. En la cocina la cortesía es corta: dos palabras salvan una mano.",
   npc:["Ha! Very polite. But I'm already burned. Two words: Behind! Hot!","¡Ja! Muy cortés. Pero ya me quemé. Dos palabras: Behind! Hot!"],go:"corner",opts:[O("BEHIND! HOT!","¡VOY DETRÁS! ¡CALIENTE!")]},
  {id:"corner",nt:"Peel = pelar. Chop = picar. Slice = rebanar. Dice = cortar en cubitos. Mince = picar muy fino.",
   npc:["Now you're a cook! Here are three words: peel, slice, chop. Slice the tomatoes, and chop the onions. Got it?","¡Ya habla como cocina! Tres palabras: pelar, rebanar, picar. Rebane los tomates y pique las cebollas. ¿Entendido?"],opts:[
   O("Slice the tomatoes, chop the onions. Got it.","Rebanar los tomates, picar las cebollas. Entendido.","ok",{go:"knife"}),
   O("Can you show me the difference?","¿Me enseña la diferencia?","ok",{go:"show"}),
   O("Slice the onions, chop the hands. Got it.","Rebanar las cebollas, picar las manos. Entendido.","bad",{fb:["Not the hands! Say: Slice the tomatoes, chop the onions.","¡Las manos no! Di: Slice the tomatoes, chop the onions."]})]},
  {id:"show",nt:"Slices = rebanadas, como el pan. Like a claw = como una garra: los dedos doblados se salvan del cuchillo.",
   npc:["Look. Slices are thin and flat, like bread. Chopped is small pieces. And your fingers, like a cat's claw. So you keep all ten.","Mire. Las rebanadas son finas y planas, como el pan. Picado es en pedacitos. Y los dedos, como garra de gato. Así conserva los diez."],go:"knife",opts:[O("Like a cat. I want to keep all ten!","Como un gato. ¡Quiero conservar los diez!")]},
  {id:"knife",easy:[["Be careful! Did you cut your finger?","¡Cuidado! ¿Se cortó el dedo?"],["Whoa! You okay? Let me see.","¡Epa! ¿Está bien? Déjeme ver."]],ask:["bandage","A bandage covers a cut.","Bandage = venda, curita. También Band-Aid."],
   nt:"I cut myself = me corté (cut no cambia en pasado). First aid kit = botiquín. Band-Aid = curita.",
   npc:["(Five minutes later.) Hey, is that tomato... or blood?","(Cinco minutos después.) Oiga, ¿eso es tomate... o sangre?"],opts:[
   O("I cut myself. It's small. Do you have a Band-Aid?","Me corté. Es chiquito. ¿Tiene una curita?","ok",{go:"band"}),
   O("It's tomato. I promise. I still have ten!","Es tomate. Se lo prometo. ¡Todavía tengo diez!","ok",{go:"busy"}),
   O("I cutted me.","Me corté yo.","bad",{fb:["Cut doesn't change, and we say myself: I cut myself.","Cut no cambia y se dice myself: I cut myself."]})]},
  {id:"band",nt:"Blue Band-Aid = curita azul: en las cocinas son azules para verlas si caen en la comida. Glove = guante.",
   npc:["First aid kit, on the wall. Wash it, put on a blue Band-Aid and a glove. Blue, because no food is blue!","Botiquín, en la pared. Lávelo y póngase una curita azul y un guante. ¡Azul, porque ninguna comida es azul!"],go:"busy",opts:[O("That's smart! Okay, I'm back.","¡Qué inteligente! Bien, aquí estoy.")]},
  {id:"busy",easy:[["We have many orders now. Can you help me?","Ahora tenemos muchos pedidos. ¿Me ayuda?"],["We're slammed! I've got a lot on my plate here!","¡Estamos a reventar! ¡Tengo demasiadas cosas encima!"]],ask:["a lot on my plate","I have too many things to do.","A lot on my plate = tengo demasiado que hacer."],
   nt:"A lot on my plate = demasiadas cosas encima. En una cocina, además, es literal. Grill = parrilla. Order up! = ¡sale pedido!",
   npc:["Seven thirty. Twelve orders! I have the grill, the fries, and the soup. I have a lot on my plate!","Siete y media. ¡Doce pedidos! Tengo la parrilla, las papas y la sopa. ¡Tengo demasiadas cosas encima!"],opts:[
   O("Give me the fries. I can do it.","Deme las papas. Yo puedo.","ok",{go:"many"}),
   O("I'll take the soup! You do the grill.","¡Yo tomo la sopa! Usted, la parrilla.","ok",{go:"many"}),
   O("What's on your plate? I'm hungry too.","¿Qué tiene en el plato? Yo también tengo hambre.","bad",{fb:["He means he has too much work. Say: Give me the fries. I can do it.","Quiere decir que tiene demasiado trabajo. Di: Give me the fries. I can do it."]})]},
  {id:"many",nt:"Many hands make light work = entre todos, el trabajo pesa menos. Light = ligero.",
   npc:["That's it! Many hands make light work! My mother says that in Zapotec, too.","¡Eso! ¡Entre todos, el trabajo pesa menos! Mi mamá también lo dice, en zapoteco."],opts:[
   O("Behind! Hot! Fries coming!","¡Voy detrás! ¡Caliente! ¡Salen las papas!","ok",{go:"chef"}),
   O("Is your family in Oaxaca?","¿Su familia está en Oaxaca?","ok",{go:"fam"})]},
  {id:"fam",nt:"Someday = algún día. I miss them = los extraño. (Coco revisa el teléfono: una foto de dos niños con uniforme.)",
   npc:["Yes. My wife and my two kids. I call them every Sunday. Someday they'll eat here, at table one.","Sí. Mi esposa y mis dos hijos. Los llamo todos los domingos. Algún día van a comer aquí, en la mesa uno."],go:"chef",opts:[O("And we'll cook for them. The best table in the house.","Y les vamos a cocinar. La mejor mesa de la casa.")]},
  {id:"chef",by:"antoine",easy:[["Who made these fries?","¿Quién hizo estas papas?"],["These fries. WHO?","Estas papas. ¿QUIÉN?"]],ask:["crispy","Crispy = it makes noise when you bite it.","Crispy = crujiente."],
   nt:"(Silencio total. El chef come una papa. Mastica. Crac.) Crispy = crujiente. Not bad = nada mal: en un chef francés, un poema.",
   npc:["(Silence. The chef eats one fry. Crunch.) WHO... made these?","(Silencio. El chef come una papa. Crac.) ¿QUIÉN... hizo estas?"],opts:[
   O("I did, Chef. Is there a problem?","Yo, chef. ¿Hay algún problema?","ok",{out:"good",re:["Yes. There are no more! ...Not bad. Not bad at all. Same time tomorrow.","Sí. ¡Que ya no hay más! ...Nada mal. Nada mal. Mañana a la misma hora."]}),
   O("We did, Chef. Coco is a great teacher.","Los dos, chef. Coco enseña muy bien.","ok",{out:"good",re:["(Coco smiles.) A team. Good. In my kitchen, nobody cooks alone.","(Coco sonríe.) Un equipo. Bien. En mi cocina nadie cocina a solas."]}),
   O("It was Coco!","¡Fue Coco!","ok",{out:"fair",re:["Then Coco can have the compliment. They're perfect! (Coco laughs. A lot.)","Entonces el elogio es para Coco. ¡Están perfectas! (Coco se ríe. Mucho.)"]})]}]}}},

/* 8 ---------- the rapper at the sink ---------- */
{id:"r_dish",lv:2,who:["tyrone"],cast:["tyrone"],help:1,title:["The rapper at the sink","El rapero del fregadero"],
 sum:["Tyrone writes songs while he washes dishes. Tomorrow he sings in public for the first time. Help him with a rhyme.","Tyrone escribe canciones mientras lava platos. Mañana canta en público por primera vez. Ayúdalo con una rima."],idioms:["walkrun","breakleg"],
 keys:[["What rhymes with “late”?","¿Qué rima con “late”?"],["I have stage fright.","Tengo miedo escénico."],["What time does the show start?","¿A qué hora empieza el show?"],["I'll be in the first row.","Voy a estar en la primera fila."],["Say it slowly.","Dilo despacio."],["Don't give up.","No te rindas."]],
 make(c){return{task:["You're drying dishes with Tyrone. He's quiet tonight, and that's strange. Find out why, and help him.","Estás secando platos con Tyrone. Hoy está muy callado, y eso es raro. Averigua por qué y ayúdalo."],turns:[
  {easy:[["Hello. Can you dry these plates, please?","Hola. ¿Puede secar estos platos, por favor?"],["I wash, you dry. Cool?","Yo lavo, usted seca. ¿Va?"]],ask:["dry","Dry = take the water off.","Dry = secar."],
   nt:"Wash = lavar. Dry = secar. Sink = fregadero. Towel = toalla, paño. Cool? = ¿te parece?",
   npc:[c.g[0]+" I wash, you dry. Cool?",c.g[1]+" Yo lavo, usted seca. ¿Va?"],opts:[
   O("Cool. You're quiet tonight. What's wrong?","Va. Hoy está muy callado. ¿Qué pasa?","ok",{go:"show"}),
   O("Sure. Hey, why aren't you singing?","Claro. Oiga, ¿por qué no está cantando?","ok",{go:"show"}),
   O("No, I'm not cold.","No, no tengo frío.","bad",{fb:["Cool? here means “okay?”. Say: Cool. You're quiet tonight. What's wrong?","Cool? aquí es “¿te parece?”. Di: Cool. You're quiet tonight. What's wrong?"]})]},
  {id:"show",easy:[["Tomorrow I will sing in front of people for the first time.","Mañana voy a cantar frente a la gente por primera vez."],["Tomorrow's open mic. My first time on a stage!","Mañana hay micrófono abierto. ¡Mi primera vez en un escenario!"]],ask:["open mic","Open mic = a night when anybody can sing or tell jokes.","Open mic = noche de micrófono abierto."],
   nt:"Open mic (“maik”) = noche de micrófono abierto. Stage = escenario. Stage fright = miedo escénico.",
   npc:["Tomorrow is open mic night at the café. I'm on the list. Me! On a stage! With people! With EARS!","Mañana hay micrófono abierto en el café. Estoy en la lista. ¡Yo! ¡En un escenario! ¡Con gente! ¡Con OÍDOS!"],opts:[
   O("That's amazing! Are you nervous?","¡Qué increíble! ¿Tiene nervios?","ok",{go:"fright"}),
   O("Finally! You sing better than the radio.","¡Por fin! Canta mejor que la radio.","ok",{go:"fright"})]},
  {id:"fright",nt:"Stage fright = miedo escénico. My knees are shaking = me tiemblan las rodillas. Plates don't clap = los platos no aplauden.",
   npc:["I've got stage fright, bad. Plates don't laugh at you. Plates don't leave.","Tengo un miedo escénico terrible. Los platos no se ríen de uno. Los platos no se van."],opts:[
   O("Sing it for me now. I'm a plate.","Cánteme ahora. Yo soy un plato.","ok",{go:"verse"}),
   O("What's the song about?","¿De qué trata la canción?","ok",{go:"about"})]},
  {id:"about",nt:"It's about = trata de. She raised me = ella me crió. Two buses = dos autobuses.",
   npc:["My grandma. She raised me and my sisters. Two jobs, two buses, and she still came to every school play.","Mi abuela. Nos crió a mí y a mis hermanas. Dos trabajos, dos buses, y nunca faltó a una obra de la escuela."],go:"verse",opts:[O("That's beautiful. Let me hear it.","Qué lindo. Déjeme oírla.")]},
  {id:"verse",easy:[["This is the first part. I cannot find the last word.","Esta es la primera parte. No encuentro la última palabra."],["Check this out. I'm stuck on the last word.","Escuche. Me trabo en la última palabra."]],ask:["rhyme","Rhyme = two words with the same sound at the end: cat, hat.","Rhyme = rima, rimar."],
   nt:"Late, plate, great, wait, eight: ¡todas riman (“-éit”) aunque se escriben distinto! Así es el inglés.",
   npc:["Okay... “Grandma worked early, Grandma worked late, she never sat down till we cleaned our...” What? What rhymes with “late”?","Bien... “La abuela trabajaba temprano y también tarde, nunca se sentó hasta que limpiamos el...” ¿Qué? ¿Qué rima con “late”?"],opts:[
   O("Plate! Till we cleaned our plate!","¡Plate! ¡Hasta que limpiamos el plato!","ok",{go:"yes"}),
   O("Eight? Great? Wait?","¿Eight? ¿Great? ¿Wait?","ok",{go:"many"}),
   O("Chocolate!","¡Chocolate!","bad",{fb:["It looks like it, but it sounds different: “chóklet.” Try: Plate! Till we cleaned our plate!","Se escribe parecido, pero suena “chóklet”. Prueba: Plate! Till we cleaned our plate!"]})]},
  {id:"many",nt:"You're on fire = está en racha. Clean your plate = comerse todo lo del plato.",
   npc:["Whoa, you're on fire! They all rhyme! But which one? She never sat down till we cleaned our...","¡Guau, está en racha! ¡Todas riman! ¿Pero cuál? Nunca se sentó hasta que limpiamos el..."],go:"yes",opts:[O("(You hold up a dish.) ...Plate!","(Levantas un plato.) ...¡Plate!")]},
  {id:"yes",easy:[["That is it! It was in my hands all night!","¡Eso es! ¡Lo tuve en las manos toda la noche!"],["PLATE! It was right in front of me!","¡PLATE! ¡Lo tenía enfrente!"]],ask:["right in front of me","Very near, and I didn't see it.","Right in front of me = justo enfrente de mí."],
   nt:"Right in front of me = justo enfrente (right aquí es “justo”, no “derecha”). Four hundred plates = cuatrocientos platos.",
   npc:["PLATE! I washed four hundred of them tonight, and I didn't see it! You're a genius!","¡PLATE! ¡Hoy lavé cuatrocientos y no lo vi! ¡Usted es un genio!"],opts:[
   O("Now sing it again, but slower. I couldn't understand the start.","Ahora cántela otra vez, más lento. No entendí el principio.","ok",{go:"slow"}),
   O("Now the second verse!","¡Ahora la segunda estrofa!","ok",{go:"slow"}),
   O("I'm not genius, I'm from a town.","No soy genius, soy de un pueblo.","bad",{fb:["Genius = a very smart person! Just say: Thanks! Now sing it again, but slower.","¡Genius = genio! Di: Thanks! Now sing it again, but slower."]})]},
  {id:"slow",easy:[["I want to be famous this year. I need an album and a video.","Quiero ser famoso este año. Necesito un disco y un video."],["I want it all now! Album, tour, gold teeth!","¡Lo quiero todo ya! ¡Disco, gira, dientes de oro!"]],ask:["album","An album is a group of songs.","Album = disco."],
   nt:"You have to walk before you can run = antes de correr hay que caminar. Tour = gira. Save money = ahorrar.",
   npc:["Slower, okay. I always go fast. I want the album, the tour, the big stage! And I don't even have a microphone.","Más lento, bien. Siempre voy rápido. ¡Quiero el disco, la gira, el gran escenario! Y ni siquiera tengo micrófono."],opts:[
   O("You have to walk before you can run. First, the café.","Antes de correr hay que caminar. Primero, el café.","ok",{go:"walk"}),
   O("One song, one café, one night. Then the world.","Una canción, un café, una noche. Después el mundo.","ok",{go:"walk"})]},
  {id:"walk",nt:"You sound like my grandma = habla como mi abuela. ¡Es el mejor elogio de Tyrone!",
   npc:["You sound like my grandma! She says, “Baby, wash the plate in your hand, not the whole mountain.”","¡Habla como mi abuela! Ella dice: “Mi niño, lava el plato que tienes en la mano, no toda la montaña”."],opts:[
   O("Your grandma should write songs. Is she coming tomorrow?","Su abuela debería escribir canciones. ¿Viene mañana?","ok",{go:"gran"}),
   O("Smart woman! What time does the show start?","¡Qué sabia! ¿A qué hora empieza el show?","ok",{go:"time"})]},
  {id:"gran",nt:"I didn't tell her = no le dije. What if...? = ¿y si...? Forget the words = olvidar la letra.",
   npc:["I didn't tell her. What if I forget the words?","No le dije. ¿Y si se me olvida la letra?"],go:"time",opts:[O("Then she'll love you anyway. Call her, Tyrone!","Entonces lo va a querer igual. ¡Llámela, Tyrone!")]},
  {id:"time",easy:[["It starts at nine. Will you come?","Empieza a las nueve. ¿Va a venir?"],["Nine o'clock. You coming, or what?","A las nueve. ¿Viene o qué?"]],ask:["row","A row is a line of chairs.","Row = fila."],
   nt:"Break a leg! = ¡mucha suerte! (se dice antes de un show; “good luck” trae mala suerte en el teatro). Front row = primera fila.",
   npc:["It starts at nine. I'm number four. Will you be there?","Empieza a las nueve. Soy el número cuatro. ¿Va a ir?"],opts:[
   O("Of course! Front row, with your grandma. Break a leg!","¡Por supuesto! Primera fila, con su abuela. ¡Mucha suerte!","ok",{go:"leg"}),
   O("The whole restaurant will be there. Even the chef!","Todo el restaurante va a estar. ¡Hasta el chef!","ok",{go:"leg"}),
   O("Yes! I hope you break your leg!","¡Sí! ¡Ojalá se rompa la pierna!","bad",{fb:["The phrase is fixed: Break a leg! The other one sounds like a threat!","La frase es fija: Break a leg! ¡La otra suena a amenaza!"]})]},
  {id:"leg",nt:"(La noche siguiente: la abuela en primera fila, con sombrero. Tyrone canta. Silencio... y luego aplausos.) Clap = aplaudir. Cheer = gritar de emoción.",
   npc:["(The next night. Tyrone sings. When he says “plate,” his grandma stands up, crying. Everybody cheers.) ...Did that really happen?!","(La noche siguiente. Tyrone canta. Cuando dice “plate”, su abuela se pone de pie, llorando. Todos gritan.) ...¡¿Eso pasó de verdad?!"],opts:[
   O("It happened! And I have it on video!","¡Pasó! ¡Y lo tengo en video!","ok",{out:"good",re:["Send it to me! No... send it to my grandma first. This one is hers.","¡Mándemelo! No... primero mándeselo a mi abuela. Esta es de ella."]}),
   O("You didn't break a leg. You broke the house!","No se rompió la pierna. ¡Rompió la casa!","ok",{out:"good",re:["Ha! That's my next song! I'll write your name on the album. In gold!","¡Ja! ¡Esa es mi próxima canción! Voy a poner su nombre en el disco. ¡En dorado!"]}),
   O("Yes. And tomorrow, four hundred plates.","Sí. Y mañana, cuatrocientos platos.","ok",{out:"fair",re:["Ha! True. But now I'm a singer who washes dishes. Not a dishwasher who sings.","¡Ja! Cierto. Pero ahora soy un cantante que lava platos. No un lavaplatos que canta."]})]}]}}},

/* 9 ---------- Danny's new dish ---------- */
{id:"r_danny",lv:2,who:["danny"],cast:["danny","antoine"],help:1,title:["Tell me the truth","Dime la verdad"],
 sum:["Danny invented a strange new dish. He wants your honest opinion. Describe the taste, and say what's wrong without breaking his heart.","Danny inventó un plato nuevo y raro. Quiere tu opinión sincera. Describe el sabor y di qué falla sin romperle el corazón."],idioms:["pudding","acquired"],
 keys:[["It's too salty.","Está muy salado."],["It needs more lemon.","Le falta limón."],["It's a little spicy.","Pica un poco."],["What's in it?","¿Qué lleva?"],["To be honest...","Con toda sinceridad..."],["Can I have the recipe?","¿Me da la receta?"]],
 make(c){return{task:["Danny wants to show the chef a new dish tonight: a kimchi taco with chocolate sauce. First, he needs a brave person to try it. You.","Danny quiere mostrarle al chef un plato nuevo esta noche: taco de kimchi con salsa de chocolate. Primero necesita a alguien valiente que lo pruebe. Tú."],turns:[
  {easy:[["I made a new dish. Will you taste it?","Hice un plato nuevo. ¿Lo prueba?"],["You hungry? You brave?","¿Tiene hambre? ¿Tiene valor?"]],ask:["brave","Brave = not afraid.","Brave = valiente."],
   nt:"Taste = probar comida (y sabor). Try = probar, intentar. Brave = valiente (¡no “bravo” de enojo!).",
   npc:["Hey! Perfect timing! Are you hungry? Better question: are you brave?","¡Hola! ¡Justo a tiempo! ¿Tiene hambre? Mejor pregunta: ¿tiene valor?"],opts:[
   O("I'm always hungry. What did you make?","Siempre tengo hambre. ¿Qué hizo?","ok",{go:"what"}),
   O("That question makes me nervous, Danny.","Esa pregunta me da nervios, Danny.","ok",{go:"what"}),
   O("No, I'm not angry.","No, no estoy de mal humor.","bad",{fb:["Brave isn't “enojo”! It's “valiente.” Say: I'm always hungry. What did you make?","Brave no es “bravo” de enojo; es valiente. Di: I'm always hungry. What did you make?"]})]},
  {id:"what",easy:[["It is a taco with kimchi, beef and chocolate sauce.","Es un taco con kimchi, res y salsa de chocolate."],["Kimchi taco. Chocolate sauce. Boom!","Taco de kimchi. Salsa de chocolate. ¡Bum!"]],ask:["kimchi","Kimchi is Korean cabbage with chili and salt.","Kimchi = col coreana fermentada con chile."],
   nt:"Kimchi = col coreana fermentada. Beef = res. Chocolate con chile no es tan loco: ¡piensa en el mole mexicano!",
   npc:["Ladies and gentlemen: the kimchi taco! With beef, and... chocolate sauce!","Señoras y señores: ¡el taco de kimchi! Con res y... ¡salsa de chocolate!"],opts:[
   O("Chocolate?! With kimchi?!","¡¿Chocolate?! ¡¿Con kimchi?!","ok",{go:"why"}),
   O("Coco's mole has chocolate too. It can work!","El mole de Coco también lleva chocolate. ¡Puede funcionar!","ok",{go:"mole"})]},
  {id:"mole",nt:"That's where I got the idea = de ahí saqué la idea. Mole se escribe igual en inglés, pero “mole” también es topo y lunar.",
   npc:["YES! That's where I got the idea! My mother says I'm crazy. Coco says I'm half crazy.","¡SÍ! ¡De ahí saqué la idea! Mi mamá dice que me volví loco. Coco dice que solo a medias."],go:"proof",opts:[O("Half crazy is perfect for a chef.","Medio loco es perfecto para un chef.")]},
  {id:"why",nt:"My mother's kimchi = el kimchi de mi mamá. Two families in one taco = dos familias en un taco.",
   npc:["My mother's kimchi, Coco's mole. Two families in one taco! I know it sounds strange.","El kimchi de mi mamá, el mole de Coco. ¡Dos familias en un taco! Ya sé que suena raro."],go:"proof",opts:[O("When you say it like that, it sounds beautiful.","Dicho así, suena precioso.")]},
  {id:"proof",easy:[["You can only know if you taste it.","Solo se sabe si se prueba."],["The proof is in the pudding! Eat!","¡Solo probándolo se sabe! ¡Coma!"]],ask:["proof","Proof = what shows that something is true.","Proof = prueba, demostración."],
   nt:"The proof of the pudding is in the eating (o corto: the proof is in the pudding) = solo probándolo se sabe si es bueno.",
   npc:["Well, the proof of the pudding is in the eating! Open your mouth!","Bueno, ¡solo probándolo se sabe! ¡Abra la boca!"],opts:[
   O("Is there pudding too?","¿También hay pudín?","ok",{go:"nopud"}),
   O("Okay. For science! (You take a bite.)","Bien. ¡Por la ciencia! (Le das un mordisco.)","ok",{go:"first"})]},
  {id:"nopud",nt:"Saying = dicho, refrán. Focus! = ¡concéntrese! Dessert after = el postre después.",
   npc:["No pudding! It's a saying! Focus! Taco!","¡No hay pudín! ¡Es un dicho! ¡Concéntrese! ¡Taco!"],go:"first",opts:[O("Okay, okay! (You take a big bite.)","¡Bueno, bueno! (Le das un mordiscote.)")]},
  {id:"first",easy:[["What do you taste? Tell me the truth.","¿Qué sabores siente? Dígame la verdad."],["So? SO? Be honest!","¿Y? ¿¿Y?? ¡Con sinceridad!"]],ask:["honest","Honest = saying the truth (the h is silent).","Honest = sincero (la h no suena)."],
   nt:"Sabores: sweet = dulce, salty = salado, sour = ácido, bitter = amargo, spicy = picante. TOO salty = demasiado salado.",
   npc:["(He doesn't breathe.) So? What do you think? Be honest!","(No respira.) ¿Y? ¿Qué le parece? ¡Con sinceridad!"],opts:[
   O("The beef is wonderful. But to be honest, it's too salty.","La res está maravillosa. Pero, con sinceridad, está muy salado.","ok",{go:"salty"}),
   O("It's... interesting. It's sweet, sour and spicy at the same time.","Es... interesante. Es dulce, ácido y picante a la vez.","ok",{go:"interesting"}),
   O("It's very salt.","Está muy sal.","bad",{fb:["Salt = sal. Salty = salado. Say: It's too salty.","Salt = sal. Salty = salado. Di: It's too salty."]})]},
  {id:"interesting",nt:"“Interesting” en inglés amable suele querer decir “no me gusta”. Dilo claro y con cariño.",
   npc:["“Interesting”? My mom says “interesting” about ugly babies! Tell me the truth!","¿“Interesante”? ¡Mi mamá dice “interesante” de los bebés feos! ¡Dígame la verdad!"],go:"salty",opts:[O("Okay. The beef is great, but it's too salty.","Bien. La res está genial, pero está muy salado.")]},
  {id:"salty",easy:[["Too much salt. What does it need?","Demasiada sal. ¿Qué le falta?"],["Salty, got it. What's it missing?","Salado, entendido. ¿Qué le falta?"]],ask:["it needs","It needs more lemon = put more lemon.","It needs = le falta."],
   nt:"It needs more... = le falta... It needs less... = le sobra... Así se critica un plato sin ofender.",
   npc:["Too salty. (He writes it on his hand.) Good, good. And what does it need?","Muy salado. (Se lo anota en la mano.) Bien, bien. ¿Y qué le falta?"],opts:[
   O("It needs something fresh. Lime, maybe?","Le falta algo fresco. ¿Limón verde, tal vez?","ok",{go:"lime"}),
   O("Less chocolate, and more kimchi.","Menos chocolate y más kimchi.","ok",{go:"lime"}),
   O("It needs a trash can!","¡Le falta un basurero!","rude",{go:"lime"})]},
  {id:"lime",nt:"Lime = limón verde. Lemon = limón amarillo. (Danny exprime, corta, prueba. Se le ilumina la cara.) Squeeze = exprimir.",
   npc:["(He squeezes a lime. He cuts the chocolate in half.) Again! Try it now!","(Exprime un limón. Reduce el chocolate a la mitad.) ¡Otra vez! ¡Pruébelo ahora!"],opts:[
   O("Oh! OH! Now it's delicious!","¡Oh! ¡OH! ¡Ahora está delicioso!","ok",{go:"chef"}),
   O("Much better! It's an acquired taste, but I'm acquiring it!","¡Mucho mejor! Es un gusto adquirido, ¡pero lo estoy adquiriendo!","ok",{go:"acq"})]},
  {id:"acq",nt:"An acquired taste = un gusto que se adquiere con el tiempo (café sin azúcar, queso azul, kimchi). Bite = mordisco.",
   npc:["Ha! That's what people said about coffee! And now look at everybody in the morning!","¡Ja! ¡Eso decían del café! ¡Y mire a todo el mundo en la mañana!"],go:"chef",opts:[O("Give me another one. For science.","Deme otro. Por la ciencia.")]},
  {id:"chef",by:"antoine",easy:[["What is this? Chocolate and cabbage?","¿Qué es esto? ¿Chocolate con col?"],["What is THAT on my table?","¿Qué es ESO en mi mesa?"]],ask:["cabbage","Cabbage is a green vegetable with many leaves.","Cabbage = col, repollo."],
   nt:"(El chef llega. Huele. Frunce el ceño.) Smell = oler. Ayuda a Danny: habla del plato en positivo.",
   npc:["(The chef walks in. He smells the air.) What is that? Chocolate? With CABBAGE? In MY kitchen?","(El chef entra. Huele el aire.) ¿Qué es eso? ¿Chocolate? ¿Con COL? ¿En MI cocina?"],opts:[
   O("Chef, please try it before you shout.","Chef, por favor, pruébelo antes de gritar.","ok",{go:"eat"}),
   O("It's two families in one taco. It's wonderful!","Son dos familias en un taco. ¡Es maravilloso!","ok",{go:"eat"}),
   O("It's nothing! We were cleaning!","¡No es nada! ¡Estábamos limpiando!","ok",{go:"clean"})]},
  {id:"clean",by:"danny",nt:"No more hiding = basta de esconderse. It's mine = es mío. ¡Danny se anima!",
   npc:["No. No more hiding. It's mine, Chef. I made it. Please try it.","No. Basta de esconderse. Es mío, chef. Lo hice yo. Pruébelo, por favor."],go:"eat",opts:[O("Go, Danny!","¡Vamos, Danny!")]},
  {id:"eat",by:"antoine",nt:"(El chef mastica. Un minuto entero. Danny te aprieta el brazo.) On the menu = en el menú. Saturday special = especial del sábado.",
   npc:["(He eats. One minute. Two.) ...In Paris, they would call the police. (He takes another bite.) Saturday. We put it on the menu.","(Come. Un minuto. Dos.) ...En París llamarían a la policía. (Le da otro mordisco.) El sábado. Lo ponemos en el menú."],opts:[
   O("YES! Danny, you did it!","¡SÍ! ¡Danny, lo logró!","ok",{out:"good",re:["(Danny is crying into the kimchi.) WE did it! I'm calling it “The Honest Taco”!","(Danny llora sobre el kimchi.) ¡LO LOGRAMOS! ¡Se va a llamar “The Honest Taco”!"]}),
   O("Can I have the recipe?","¿Me da la receta?","ok",{out:"good",re:["Never! ...Okay, but only the lime part, because it's yours.","¡Jamás! ...Bueno, pero solo la parte del limón, porque es suya."]}),
   O("Now can I have some water? My mouth is on fire.","¿Ahora me dan agua? Me arde la boca.","ok",{out:"fair",re:["Milk! Not water! Water makes it worse! (Danny runs.)","¡Leche! ¡Agua no! ¡El agua lo empeora! (Danny corre.)"]})]}]}}},

/* 10 ---------- the surprise party ---------- */
{id:"r_party",lv:2,who:["claire"],cast:["claire","shirley","megan"],help:1,title:["A surprise for Megan","Una sorpresa para Megan"],
 sum:["The team plans a surprise party for Megan and Kevin. Choose the date, the food and the budget... and don't tell Megan!","El equipo prepara una fiesta sorpresa para Megan y Kevin. Elige la fecha, la comida y el presupuesto... ¡y no le digas a Megan!"],idioms:["spillbeans","savedate"],
 keys:[["Can you keep a secret?","¿Puedes guardar un secreto?"],["How many people are coming?","¿Cuánta gente viene?"],["What's the budget?","¿Cuál es el presupuesto?"],["I'll bring the cake.","Yo traigo el pastel."],["Act normal!","¡Actúa normal!"],["Congratulations!","¡Felicitaciones!"]],
 make(c){return{task:["Megan is getting married in the spring. Claire wants to surprise her on Monday, when the restaurant is closed. Help her plan... in secret.","Megan se casa en la primavera. Claire quiere darle una sorpresa el lunes, cuando el restaurante está cerrado. Ayúdala a planear... en secreto."],turns:[
  {easy:[["Can you keep a secret?","¿Puede guardar un secreto?"],["Psst! Come here. Is Megan around?","¡Psst! Venga. ¿Está Megan por ahí?"]],ask:["keep a secret","Keep a secret = don't tell anybody.","Keep a secret = guardar un secreto."],
   nt:"Keep a secret = guardar un secreto. Is Megan around? = ¿anda Megan por ahí? Whisper = susurrar.",
   npc:["(She whispers.) Close the door. Is Megan here? No? Good. Can you keep a secret?","(Susurra.) Cierre la puerta. ¿Está Megan? ¿No? Bien. ¿Puede guardar un secreto?"],opts:[
   O("Of course! My lips are sealed.","¡Por supuesto! Soy una tumba.","ok",{go:"plan"}),
   O("I can try. Is it a big one?","Puedo intentarlo. ¿Es grande?","ok",{go:"plan"}),
   O("Yes, I can guard a secret in a box.","Sí, puedo vigilar un secreto en una caja.","bad",{fb:["We KEEP a secret. Say: Of course! My lips are sealed.","Los secretos se “keep”. Di: Of course! My lips are sealed."]})]},
  {id:"plan",easy:[["We want to have a surprise party for Megan and Kevin.","Queremos hacer una fiesta sorpresa para Megan y Kevin."],["We're throwing a surprise party!","¡Vamos a hacer una fiesta sorpresa!"]],ask:["throw a party","Throw a party = make a party.","Throw a party = hacer una fiesta."],
   nt:"Throw a party = hacer una fiesta (literal: lanzarla). Don't spill the beans! = ¡no sueltes la sopa!",
   npc:["We're throwing a surprise party for Megan and Kevin! Next Monday. So please, don't spill the beans!","¡Vamos a hacer una fiesta sorpresa para Megan y Kevin! El próximo lunes. Así que, por favor, ¡no suelte la sopa!"],opts:[
   O("What a great idea! How can I help?","¡Qué gran idea! ¿Cómo ayudo?","ok",{go:"many"}),
   O("What beans? I didn't touch the beans.","¿Qué frijoles? Yo no toqué los frijoles.","ok",{go:"beans"})]},
  {id:"beans",nt:"Spill the beans = soltar la sopa. Dato curioso: en español se nos cae la sopa y en inglés, los frijoles.",
   npc:["Ha! It means “don't tell the secret.” In a restaurant, I know, it's confusing.","¡Ja! Quiere decir “no cuente el secreto”. En un restaurante confunde, lo sé."],go:"many",opts:[O("Ah! In Spanish, we drop the soup! How can I help?","¡Ah! ¡En español se nos cae la sopa! ¿Cómo ayudo?")]},
  {id:"many",easy:[["First, how many people will come?","Primero, ¿cuánta gente va a venir?"],["Okay, head count. How many?","Bien, contemos cabezas. ¿Cuántos?"]],ask:["guest","A guest is a person you invite.","Guest = persona invitada."],
   nt:"Guest = invitado. People es plural: how MANY people ARE coming? Kevin tiene cuatro hermanos... y muchos bomberos.",
   npc:["First, the guests. We are eight here, plus Kevin's family. And the hospital. And his firefighters.","Primero, la gente invitada. Aquí somos ocho, más la familia de Kevin. Y el hospital. Y sus bomberos."],opts:[
   O("So how many people are coming?","¿Entonces cuánta gente viene?","ok",{go:"forty"}),
   O("Firefighters? Good. The chef uses a lot of fire.","¿Bomberos? Bien. El chef usa mucho fuego.","ok",{go:"forty"}),
   O("How much people is coming?","¿Cuánta gente viene?","bad",{fb:["People is plural: How MANY people ARE coming?","People es plural: How MANY people ARE coming?"]})]},
  {id:"forty",easy:[["About forty people. We have four hundred dollars.","Unas cuarenta personas. Tenemos cuatrocientos dólares."],["Forty-ish. And only four hundred bucks.","Como cuarenta. Y solo cuatrocientos dólares."]],ask:["budget","The budget is the money you can use.","Budget = presupuesto."],
   nt:"Budget (“bádyet”) = presupuesto. Per person = por persona. 400 ÷ 40 = 10. Bucks = dólares (informal).",
   npc:["About forty. And the budget is four hundred dollars. How much is that per person?","Unas cuarenta. Y el presupuesto es de cuatrocientos dólares. ¿Cuánto es por persona?"],opts:[
   O("Ten dollars per person. It's possible!","Diez dólares por persona. ¡Es posible!","ok",{go:"food"}),
   O("Ten each. No steak, then!","Diez cada quien. ¡Entonces nada de bistec!","ok",{go:"food"}),
   O("One hundred per person!","¡Cien por persona!","bad",{fb:["Four hundred divided by forty is ten. Say: Ten dollars per person.","Cuatrocientos entre cuarenta son diez. Di: Ten dollars per person."]})]},
  {id:"food",easy:[["What food should we make?","¿Qué comida hacemos?"],["What's on the menu?","¿Qué va en el menú?"]],ask:["potluck","A potluck = every guest brings a dish.","Potluck = comida donde cada quien lleva un plato."],
   nt:"Potluck = cada invitado lleva un plato: la solución estadounidense a cualquier presupuesto. I'll bring... = yo traigo...",
   npc:["What about the food? Antoine wants five courses. FIVE. For ten dollars!","¿Y la comida? Antoine quiere cinco platos. ¡CINCO! ¡Con diez dólares!"],opts:[
   O("What about a potluck? Everybody brings a dish.","¿Y si cada quien trae un plato?","ok",{go:"shirley"}),
   O("Tacos! Coco and Danny can make them. I'll bring the cake.","¡Tacos! Coco y Danny los hacen. Yo traigo el pastel.","ok",{go:"shirley"})]},
  {id:"shirley",by:"shirley",easy:[["I have written the invitations. Please check the date.","Escribí las invitaciones. Revise la fecha, por favor."],["Invitations are ready! “Save the date!”","¡Las invitaciones están listas! “¡Reserva la fecha!”"]],ask:["save the date","Save the date = keep this day free.","Save the date = reserva la fecha."],
   nt:"Save the date = reserva la fecha: va impreso en invitaciones. The twelfth = el día 12. (Shirley escribe con lapicero dorado.)",
   npc:["(Shirley comes in with gold cards.) “Save the date! Monday the twelfth, seven o'clock.” Shall I give them out?","(Shirley entra con tarjetas doradas.) “¡Reserva la fecha! Lunes doce, a las siete”. ¿Las reparto?"],opts:[
   O("They're beautiful! Give them to everybody except Megan!","¡Son preciosas! ¡Déselas a todos menos a Megan!","ok",{go:"steps"}),
   O("Wait! You wrote “Megan” on this one. She'll see it!","¡Espere! En esta dice “Megan”. ¡La va a ver!","ok",{go:"oops"})]},
  {id:"oops",by:"shirley",nt:"Oh my goodness = ay, Dios mío. I invited her to her own surprise = la invité a su propia sorpresa.",
   npc:["Oh my goodness! I almost invited her to her own surprise! Thirty years in this business...","¡Ay, Dios mío! ¡Casi la invito a su propia sorpresa! Treinta años en este negocio..."],go:"steps",opts:[O("Quick, hide it! I can hear somebody!","¡Rápido, escóndala! ¡Oigo a alguien!")]},
  {id:"steps",nt:"(Se abre la puerta. ES MEGAN.) Act normal! = ¡actúa normal! What's going on? = ¿qué está pasando?",
   by:"megan",easy:[["Hello. Why is everybody quiet?","Hola. ¿Por qué todos callados?"],["Hey guys! ...What's going on here?","¡Hola a todos! ...¿Qué pasa aquí?"]],ask:["going on","What's going on? = what's happening?","What's going on? = ¿qué está pasando?"],
   npc:["(The door opens. It's MEGAN.) Hey, everybody! ...Why did you all stop talking?","(Se abre la puerta. Es MEGAN.) ¡Hola a todos! ...¿Por qué dejaron de hablar?"],opts:[
   O("We were talking about... beans! The price of beans!","Hablábamos de... ¡frijoles! ¡El precio de los frijoles!","ok",{go:"sus"}),
   O("Nothing! Your hair looks great today!","¡De nada! ¡Hoy tiene el pelo precioso!","ok",{go:"sus"}),
   O("There is no party on Monday!","¡No hay ninguna fiesta el lunes!","bad",{fb:["Ay! You spilled the beans! Quick, say: We were talking about beans!","¡Ay! ¡Soltaste la sopa! Rápido, di: We were talking about beans!"]})]},
  {id:"sus",by:"megan",nt:"You're all acting weird = todos actúan raro. Weird = raro. Pick up my check = recoger mi cheque. ¡Buena excusa para el lunes!",
   npc:["...You're all acting weird. Anyway! Claire, can I pick up my paycheck on Monday?","...Todos actúan raro. ¡En fin! Claire, ¿puedo recoger mi cheque el lunes?"],opts:[
   O("(To Megan) Yes! Monday, at seven. Bring Kevin!","(A Megan) ¡Sí! El lunes a las siete. ¡Traiga a Kevin!","ok",{go:"day"}),
   O("(You look at Claire.) Monday at seven is perfect, right, Claire?","(Miras a Claire.) El lunes a las siete es perfecto, ¿verdad, Claire?","ok",{go:"day"})]},
  {id:"day",by:"megan",nt:"(Lunes, 7:00. Luces apagadas. Cuarenta personas detrás de las mesas. La puerta se abre...) Surprise! = ¡sorpresa!",
   npc:["(Monday, seven o'clock. Forty people behind the tables, no lights. The door opens.) Hello? Claire? Why is it so dark?","(Lunes, las siete. Cuarenta personas detrás de las mesas, sin luz. Se abre la puerta.) ¿Hola? ¿Claire? ¿Por qué está tan oscuro?"],opts:[
   O("SURPRISE! Congratulations, Megan and Kevin!","¡SORPRESA! ¡Felicitaciones, Megan y Kevin!","ok",{out:"good",re:["AAAH! You... the beans... the HAIR! You liars! (She hugs everybody. Twice.) I love you all!","¡AAAH! Ustedes... los frijoles... ¡el PELO! ¡Mentirosos! (Abraza a todos. Dos veces.) ¡Los quiero!"]}),
   O("SURPRISE! Nobody spilled the beans!","¡SORPRESA! ¡Nadie soltó la sopa!","ok",{out:"good",re:["(She laughs and cries.) Well... Tyrone sang about it all week. But I acted surprised. I'm an actress!","(Ríe y llora.) Bueno... Tyrone lo cantó toda la semana. Pero actué la sorpresa. ¡Soy actriz!"]}),
   O("Surprise! Where's the food?","¡Sorpresa! ¿Dónde está la comida?","ok",{out:"fair",re:["Ha! In the kitchen, behind forty firefighters. Run!","¡Ja! En la cocina, detrás de los bomberos. ¡Corra!"]})]}]}}}
];
SH_STORES.restaurant={name:"Villa Alta Restaurant",place:"the restaurant",back:"placeMenu",cast:["shirley","megan","antoine","claire","coco","tyrone","danny"],sit:SH_RESTAURANT,list:()=>SH_RESTAURANT,
 intro:["Welcome to the Villa Alta Restaurant! Get a table, order dinner, send back a cold chicken... and survive the chef.","¡Restaurante de Villa Alta! Consigue mesa, pide la cena, devuelve un pollo frío... y sobrevive al chef."]};
