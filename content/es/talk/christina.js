/* English at Home · content (help language: Spanish) · Talk to the people · town · Christina's house (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* Mark is in mall/common.js. Christina also works in police.js; this only covers the case when that file isn't loaded. */
SH_CAST.christina=SH_CAST.christina||{name:"Officer Christina Brooks",short:"Christina",job:"Police officer",rate:1,pitch:1,f:1};
SH_GREET.christina=SH_GREET.christina||{happy:["Hey, neighbor! Good to see you.","¡Hola! ¡Qué gusto ver a alguien de mi calle!"],busy:["Hi! I'm on duty, but I always have a minute for you.","¡Hola! Estoy de servicio, pero siempre tengo un minuto para usted."],tired:["Hi, neighbor. Double shift today!","Hola. ¡Hoy me tocó turno doble!"]};
SH_RUDE.christina=SH_RUDE.christina||["Whoa, neighbor. Take a breath and try again.","Epa. Respire e intente otra vez."];
Object.assign(SH_CAST,{lily:{name:"Lily Brooks",short:"Lily",job:"Eight years old",rate:1.05,pitch:1.5,f:1}});
Object.assign(SH_GREET,{lily:{happy:["Hi, hi, hi! Guess what!","¡Hola, hola, hola! ¡Adivina qué!"],busy:["Hi! Shh! I'm working!","¡Hola! ¡Shh! ¡Estoy trabajando!"],tired:["Hi. I'm NOT tired. (She yawns.)","Hola. NO tengo sueño. (Bosteza.)"]}});
Object.assign(SH_RUDE,{lily:["That wasn't nice. My mom has handcuffs.","Eso no estuvo bien. Mi mamá tiene esposas."]});
Object.assign(SH_ID,{
 lemons:["When life gives you lemons, make lemonade","Make something good from a bad situation.","He lost his job and opened a bakery. When life gives you lemons, make lemonade!","Al mal tiempo, buena cara."],
 hotcakes:["Sell like hotcakes","Sell very fast.","The new phones are selling like hotcakes.","Venderse como pan caliente."],
 sleeptight:["Sleep tight!","Sleep very well.","Good night, honey. Sleep tight!","¡Que duermas bien!"],
 hithay:["Hit the hay","Go to bed.","It's eleven. I'm going to hit the hay.","Irse a la cama, a dormir."],
 closecall:["A close call","Something bad almost happened.","The car stopped just in time. That was a close call!","Por poco, estuvo cerca."],
 peacemind:["Peace of mind","Feeling calm because everything is safe.","I check the door twice, for my peace of mind.","Tranquilidad."],
 curiocat:["Curiosity killed the cat","It can be dangerous to ask or look too much.","Don't open that box! Curiosity killed the cat.","La curiosidad mató al gato."],
 babes:["Out of the mouths of babes","Children sometimes say very wise things.","“Why don't you just say sorry?” Out of the mouths of babes!","Los niños dicen las verdades."],
 growon:["Grow on someone","You like it more and more with time.","I hated this song, but it's growing on me.","Ir gustando poco a poco."],
 littlefinger:["Wrapped around her little finger","He does everything that she wants.","The baby has her dad wrapped around her little finger.","Tener a alguien comiendo de la mano."],
 domath:["Do the math","Use the numbers to see the truth.","Three coffees a day, five dollars each. Do the math!","Saque la cuenta."],
 teacherpet:["Teacher's pet","The teacher's favorite student.","She cleans the board every day. She's the teacher's pet!","El consentido de la maestra."],
 cutitout:["Cut it out!","Stop doing that!","Cut it out! That tickles!","¡Ya basta!, ¡para ya!"],
 crackup:["Crack someone up","Make a person laugh a lot.","Your dog's face cracks me up!","Matar de risa a alguien."],
 burnout:["Burn out","Be so tired from work that you can't continue.","Take a vacation before you burn out.","Agotarse, quemarse por el trabajo."],
 takevillage:["It takes a village","Everybody helps to raise a child.","My neighbors took my son to school. It takes a village!","A los niños los cría toda la comunidad."],
 pullteeth:["Like pulling teeth","Very difficult to get.","Getting him to talk is like pulling teeth.","Como sacar una muela, dificilísimo."],
 playalong:["Play along","Pretend that you believe or agree.","I knew the surprise, but I played along.","Seguir la corriente."],
 underhat:["Keep it under your hat","Keep it secret.","They're getting married. Keep it under your hat!","Guárdate el secreto."],
 offguard:["Catch someone off guard","Surprise a person who isn't ready.","The question caught me off guard.","Tomar por sorpresa."]});
const SH_CHRIS=[
/* 1 ---------- the lemonade stand ---------- */
{id:"h_lemon",lv:2,who:["lily"],cast:["lily","mark"],help:1,title:["The lemonade business","El negocio de la limonada"],
 sum:["Lily sells lemonade on Saturdays, but today nobody is buying. Be her customer, and then her partner.","Lily vende limonada los sábados, pero hoy nadie compra. Sé cliente suyo y luego haz sociedad con ella."],idioms:["lemons","hotcakes"],
 keys:[["How much is a cup?","¿Cuánto cuesta un vaso?"],["Two, please.","Dos, por favor."],["Do you have change for a five?","¿Tienes cambio de cinco?"],["It's a little sour.","Está un poquito ácida."],["You should write a sign.","Deberías hacer un letrero."],["Keep the change!","¡Quédate con el cambio!"]],
 make(c){return{task:["Saturday, very hot. Lily has a small table, one big jar and a very serious face. There are eleven lemons, and zero customers.","Sábado, muchísimo calor. Lily tiene una mesita, un jarrón enorme y cara muy seria. Hay once limones y cero clientes."],turns:[
  {easy:[["Do you want to buy lemonade? It is very cold.","¿Quieres comprar limonada? Está muy fría."],["Lemonade! Ice-cold! Pleeease?","¡Limonada! ¡Heladita! ¿Por favoooor?"]],ask:["lemonade","A cold drink with lemon, water and sugar.","Lemonade = limonada."],
   nt:"El puesto de limonada (lemonade stand) es un clásico: el primer “negocio” de muchos niños en EE. UU.",
   npc:[c.g[0]+" Do you want lemonade? You're my first customer. Since Thursday.",c.g[1]+" ¿Quieres limonada? Eres mi primer cliente. Desde el jueves."],opts:[
   O("Yes, please! How much is a cup?","¡Sí, por favor! ¿Cuánto cuesta un vaso?","ok",{go:"price"}),
   O("I'm so thirsty! Two cups, please.","¡Tengo muchísima sed! Dos vasos, por favor.","ok",{go:"price"}),
   O("How many costs?","¿Cuántos cuesta?","bad",{fb:["For prices: How MUCH is a cup?","Para precios: How MUCH is a cup?"]})]},
  {id:"price",easy:[["One dollar for one cup. Or two cups for three dollars!","Un dólar por un vaso. ¡O dos vasos por tres dólares!"],["A buck each! Or two for three!","¡A dólar! ¡O dos por tres!"]],ask:["each","For one.","Each = cada uno."],
   nt:"Dos por TRES dólares, si uno cuesta un dólar... Do the math = saca la cuenta. (Lily cree que es una oferta buenísima.)",
   npc:["One dollar. But I have a special offer: two cups for THREE dollars!","Un dólar. Pero tengo una oferta especial: ¡dos vasos por TRES dólares!"],opts:[
   O("Hmm. Lily, how much are two cups without the offer?","Mmm. Lily, ¿cuánto cuestan dos vasos sin la oferta?","ok",{go:"math"}),
   O("What an offer! I'll take it.","¡Qué oferta! Me la llevo.","ok",{go:"taste"})]},
  {id:"math",nt:"Lily cuenta con los dedos. Business is hard = los negocios son difíciles.",
   npc:["Two dol... (She looks at her fingers. She looks at the sign.) ...Oh. That's why Grandpa Henry laughed for ten minutes.","Dos dól... (Mira sus dedos. Mira el letrero.) ...Ah. Por eso el abuelo Henry se rió diez minutos."],go:"taste",opts:[O("It's okay! Two cups, two dollars. Let me try it!","¡No pasa nada! Dos vasos, dos dólares. ¡A ver, la pruebo!")]},
  {id:"taste",easy:[["Do you like it? I made it alone! I did not put sugar. Sugar is bad for the teeth!","¿Te gusta? ¡La hice yo sola! No le puse azúcar. ¡El azúcar es malo para los dientes!"],["Good, right? No sugar! It's healthy!","¿Verdad que está rica? ¡Sin azúcar! ¡Es sana!"]],ask:["sour","The taste of a lemon.","Sour = ácido, agrio."],
   nt:"Sour = ácido; sweet = dulce; bitter = amargo; salty = salado. A little + adjetivo suaviza cualquier crítica.",
   npc:["(You drink. One eye closes. It doesn't open again.) Do you like it? There's no sugar! It's a surprise!","(Bebes. Se te cierra un ojo. No se vuelve a abrir.) ¿Te gusta? ¡No tiene azúcar! ¡Es sorpresa!"],opts:[
   O("It's very cold! And... a little sour. How about some sugar?","¡Está muy fría! Y... un poquito ácida. ¿Y si le ponemos azúcar?","ok",{go:"idea"}),
   O("It's a strong lemonade, Lily. I can see the future.","Es una limonada fuerte, Lily. Veo el futuro.","ok",{go:"idea"}),
   O("Yuck! It's horrible!","¡Guácala! ¡Está horrible!","rude",{go:"idea"})]},
  {id:"idea",easy:[["Nobody came today. I am sad. Maybe I will close.","Hoy no vino nadie. Estoy triste. Quizás cierro."],["Zero customers. Business is OVER.","Cero clientes. El negocio se ACABÓ."]],ask:["customer","A person who buys something.","Customer = cliente."],
   nt:"When life gives you lemons, make lemonade = al mal tiempo, buena cara. ¡Y Lily tiene once limones de verdad!",
   npc:["That's why nobody comes back. (Her lip is shaking.) Mom says, “When life gives you lemons, make lemonade.” I MADE lemonade! Now what?","Por eso nadie regresa. (Le tiembla el labio.) Mamá dice: “Si la vida te da limones, haz limonada”. ¡YA HICE limonada! ¿Y ahora qué?"],opts:[
   O("Now we add sugar, and you write a big sign!","¡Ahora le ponemos azúcar y tú haces un letrero enorme!","ok",{go:"mark"}),
   O("Now you need a partner. Do you have more cups?","Ahora te hace falta alguien que te ayude. ¿Tienes más vasos?","ok",{go:"mark"})]},
  {id:"mark",by:"mark",easy:[["I can help. Why did the lemon stop in the street?","Yo puedo ayudar. ¿Por qué se paró el limón en la calle?"],["Did somebody say lemons? I've got a joke!","¿Alguien dijo limones? ¡Tengo un chiste!"]],ask:["juice","The liquid inside a fruit.","Juice = jugo."],
   nt:"Chiste: “It ran out of juice!” Run out of juice = quedarse sin jugo... y también sin pila o sin energía. ¡Doble sentido!",
   npc:["(Mark arrives with sugar and ice.) Hey, neighbor! Why did the lemon stop in the middle of the street? ...It ran out of JUICE!","(Llega Mark con azúcar y hielo.) ¡Hola! ¿Por qué se paró el limón a media calle? ...¡Se quedó sin JUGO!"],opts:[
   O("Put that joke on the sign! “Free joke with every cup!”","¡Pon ese chiste en el letrero! “¡Chiste gratis con cada vaso!”","ok",{go:"end"}),
   O("Lily, don't laugh. It makes him continue.","Lily, no te rías. Eso lo anima a seguir.","ok",{go:"end"})]},
  {id:"end",by:"lily",nt:"Sell like hotcakes = venderse como pan caliente. Sold out = agotado. (Hay fila hasta la casa de Bet.)",
   npc:["(One hour later. “ICE-COLD LEMONADE $1 + A BAD JOKE.” The line goes to Bet's house.) We're selling like HOTCAKES! What's a hotcake?","(Una hora después. “LIMONADA HELADA $1 + UN CHISTE MALO”. La fila llega a la casa de Bet.) ¡Nos la quitan de las manos como PAN CALIENTE! ¿Cuál pan?"],opts:[
   O("It's a pancake! And you've sold forty-one dollars!","¡Es un pancake! ¡Y llevas vendidos cuarenta y un dólares!","ok",{out:"good",re:["(She counts it three times.) I'm going to buy a cat! ...Don't tell my dad. (Mark is behind her.) “I heard that.”","(Lo cuenta tres veces.) ¡Me voy a comprar un gato! ...No le digas a mi papá. (Mark está detrás.) “Eso lo oí”."]}),
   O("Here's five dollars. Keep the change, boss!","Aquí van cinco dólares. ¡Quédate con el cambio, jefa!","ok",{out:"good",re:["(She gives you a pink paper: “PARTNER.”) You start at nine next Saturday. Don't be late. I'm very strict.","(Te da un papel rosado: “MI EQUIPO”.) Empiezas el próximo sábado a las nueve. No llegues tarde. Soy muy estricta."]}),
   O("My other eye still doesn't open.","El otro ojo todavía no se me abre.","ok",{out:"fair",re:["(She looks at it like a doctor.) You need sugar. That's one dollar.","(Te lo mira como doctora.) Te falta azúcar. Es un dólar."]})]}]}}},

/* 2 ---------- the babysitter ---------- */
{id:"h_sit",lv:2,who:["christina"],cast:["christina","lily"],help:1,title:["Bedtime is at eight","A dormir a las ocho"],
 sum:["Christina and Mark have a date, and you're babysitting. One rule: Lily goes to bed at eight. Lily has other plans.","Christina y Mark tienen una cita y tú cuidas a Lily. Una regla: a las ocho, a la cama. Lily tiene otros planes."],idioms:["sleeptight","hithay"],
 keys:[["What time does she go to bed?","¿A qué hora se acuesta?"],["Is she allowed to watch TV?","¿La dejan ver la tele?"],["Brush your teeth.","Lávate los dientes."],["Five more minutes.","Cinco minutos más."],["I'll leave the light on.","Te dejo la luz prendida."],["Sleep tight!","¡Que duermas bien!"]],
 make(c){return{task:["It's 6:30. Christina is wearing a red dress and her police radio. It's their first date in five months. Listen to the instructions!","Son las 6:30. Christina trae un vestido rojo y su radio de policía. Es su primera cita en cinco meses. ¡Escucha las instrucciones!"],turns:[
  {easy:[["Thank you for coming! She ate dinner. Bed is at eight. My number is on the fridge.","¡Gracias por venir! Ya cenó. A la cama a las ocho. Mi número está en el refrigerador."],["You're a hero! Dinner's done, bed at eight, numbers on the fridge.","¡Me salva la vida! Ya cenó, cama a las ocho, los números en el refri."]],ask:["babysit","Take care of children when the parents are out.","Babysit = cuidar niños."],
   nt:"Babysit = cuidar niños (¡no te sientas en ellos!). Pregunta siempre: alergias, hora de dormir, pantallas y teléfonos.",
   npc:["Thank you SO much! She's had dinner, bed is at eight, and all the numbers are on the fridge. Any questions?","¡MIL gracias! Ya cenó, a la cama a las ocho, y todos los números están en el refrigerador. ¿Alguna pregunta?"],opts:[
   O("Yes. Is she allowed to watch TV?","Sí. ¿La dejan ver la tele?","ok",{go:"tv"}),
   O("Does she have any allergies?","¿Tiene alguna alergia?","ok",{go:"all"}),
   O("Where do I sit on the baby?","¿Dónde me siento en la bebé?","bad",{fb:["Ha! Babysit = take care of. Ask: Does she have any allergies?","¡Ja! Babysit = cuidar. Pregunta: Does she have any allergies?"]})]},
  {id:"all",nt:"Allergic to peanuts = alérgica al cacahuate. EpiPen = inyección de emergencia: saber DÓNDE está antes de que se vayan.",
   npc:["Good question, that's the most important one. Peanuts. NO peanuts, ever. Her EpiPen is in the red bag, next to the door.","Buena pregunta, es la más importante. Cacahuates. NADA de cacahuate, nunca. Su inyección está en la bolsa roja, junto a la puerta."],go:"tv",opts:[O("Red bag, next to the door. Got it. And TV?","Bolsa roja, junto a la puerta. Entendido. ¿Y la tele?")]},
  {id:"tv",easy:[["One show only. And she will say: five more minutes. Do not believe her!","Un solo programa. Y va a decir: cinco minutos más. ¡No le crea!"],["One show. And don't fall for “five more minutes”!","Un programa. ¡Y no caiga con “cinco minutos más”!"]],ask:["allowed","You can do it; it's okay by the rules.","Allowed = permitido."],
   nt:"Be allowed to = tener permiso de. (Christina interroga ladrones, pero su hija le gana siempre con “cinco minutos más”.)",
   npc:["One show. And be careful: I question criminals for a living, and that child beats me every night with “five more minutes.”","Un programa. Y cuidado: yo interrogo criminales para vivir, y esa niña me gana todas las noches con “cinco minutos más”."],opts:[
   O("Don't worry. Go and have a good time!","No se preocupe. ¡Vaya y diviértase!","ok",{go:"eight"}),
   O("Go! And leave the police radio here.","¡Váyase! Y deje el radio de policía aquí.","ok",{go:"eight"})]},
  {id:"eight",by:"lily",easy:[["It is eight o'clock? No! That clock is wrong! Five more minutes!","¿Son las ocho? ¡No! ¡Ese reloj está mal! ¡Cinco minutos más!"],["Nooo! Five more minutes! Pleeease!","¡Nooo! ¡Cinco minutitos! ¡Por favoooor!"]],ask:["clock","The thing on the wall that says the time.","Clock = reloj de pared (watch = de pulsera)."],
   nt:"Hit the hay = irse a dormir (hay = paja: antes los colchones eran de paja). Negocia: una cosa por otra.",
   npc:["(8:00.) That clock is broken. It's really six. Five more minutes! I'll be VERY quiet. You won't even know that I'm here.","(8:00.) Ese reloj está descompuesto. En realidad son las seis. ¡Cinco minutos más! Me porto MUY bien. Ni vas a notar que estoy aquí."],opts:[
   O("Nice try! It's time to hit the hay. Brush your teeth.","¡Buen intento! Es hora de dormir. Lávate los dientes.","ok",{go:"teeth"}),
   O("Teeth first, and then I'll read you a story. Deal?","Primero los dientes y luego te leo un cuento. ¿Trato?","ok",{go:"teeth"}),
   O("Hit the hey!","¡Pégale al hey!","bad",{fb:["HAY (paja), not hey! It's time to hit the hay. Brush your teeth.","¡Es HAY (paja)! Di: It's time to hit the hay. Brush your teeth."]})]},
  {id:"teeth",by:"lily",easy:[["Finished! I washed them!","¡Listo! ¡Ya me los lavé!"],["Done! Super clean!","¡Ya! ¡Limpiecitos!"]],ask:["brush","Clean with a brush.","Brush = cepillar."],
   nt:"Brush your teeth = lávate (cepíllate) los dientes: en inglés con YOUR, no con “the”. Wash your hands, comb your hair.",
   npc:["(Four seconds later.) Finished!","(Cuatro segundos después.) ¡Listo!"],opts:[
   O("Lily. The brush is dry.","Lily. El cepillo está seco.","ok",{go:"mon"}),
   O("Two minutes! I'll count, and you brush.","¡Dos minutos! Yo cuento y tú te cepillas.","ok",{go:"mon"}),
   O("Wash you the teeth.","Lávate los dientes.","bad",{fb:["In English: Brush YOUR teeth!","En inglés: Brush YOUR teeth!"]})]},
  {id:"mon",by:"lily",easy:[["Wait! There is a monster under my bed. His name is Gary.","¡Espera! Hay un monstruo debajo de mi cama. Se llama Gary."],["Wait! What about Gary? Under the bed!","¡Espera! ¿Y Gary? ¡Debajo de la cama!"]],ask:["monster","A big scary thing from stories.","Monster = monstruo."],
   nt:"Under the bed = debajo de la cama. Leave the light on = dejar la luz prendida. Con los monstruos se es educado.",
   npc:["(In bed, finally.) I can't sleep. There's a monster under my bed. His name is Gary. He's not bad. He's just... big.","(Por fin en la cama.) No puedo dormir. Hay un monstruo debajo de mi cama. Se llama Gary. No es malo. Solo es... grande."],opts:[
   O("(You look under the bed.) Good evening, Gary. It's bedtime for you, too.","(Miras debajo de la cama.) Buenas noches, Gary. También es tu hora de dormir.","ok",{go:"end"}),
   O("I'll leave the light on. Gary is afraid of the dark.","Te dejo la luz prendida. A Gary le da miedo la oscuridad.","ok",{go:"end"})]},
  {id:"end",by:"lily",nt:"Sleep tight, don't let the bedbugs bite! = la rima clásica (que duermas bien y no te piquen las chinches).",
   npc:["(Very small voice, eyes closed.) Mom always says a thing. It has bugs in it.","(Vocecita, ojos cerrados.) Mamá siempre dice una cosa. Tiene bichos."],opts:[
   O("“Good night, sleep tight, don't let the bedbugs bite.”","“Good night, sleep tight, don't let the bedbugs bite”.","ok",{out:"good",re:["...That's the one. (She's asleep. At eleven, Christina finds you asleep on the floor, holding hands with Gary. It's a shoe.)","...Esa es. (Ya se durmió. A las once, Christina te encuentra durmiendo en el piso, de la mano de Gary. Es un zapato.)"]}),
   O("Sleep tight, Lily. I'm in the living room.","Que duermas bien, Lily. Estoy en la sala.","ok",{out:"good",re:["Okay. ...Can Gary have a glass of water? ...Can Gary have a cookie? ...Is it morning?","Bueno. ...¿Le das un vaso de agua a Gary? ...¿Y una galleta? ...¿Ya es de día?"]}),
   O("Good night! ...Five more minutes, okay?","¡Buenas noches! ...Cinco minutos más, ¿sí?","ok",{out:"fair",re:["(At 11:15, the door opens. You're both on the sofa, watching penguins.) Christina: “...She got you.”","(A las 11:15 se abre la puerta. Están en el sofá, viendo pingüinos.) Christina: “...Cayó”."]})]}]}}},

/* 3 ---------- the peanut ---------- */
{id:"h_nut",lv:2,who:["christina"],cast:["christina","lily"],help:1,title:["Read the label","Lee la etiqueta"],
 sum:["You baked cookies for the school party. Lily is allergic to peanuts. Read the label with Christina before anybody takes a bite.","Horneaste galletas para la fiesta de la escuela. Lily es alérgica al cacahuate. Lee la etiqueta con Christina antes de que alguien pruebe una."],idioms:["closecall","peacemind"],
 keys:[["Does it have peanuts in it?","¿Lleva cacahuate?"],["She's allergic to peanuts.","Es alérgica al cacahuate."],["Let's check the label.","Revisemos la etiqueta."],["May contain nuts.","Puede contener nueces."],["I had no idea.","No tenía idea."],["Better to ask first.","Es mejor preguntar primero."]],
 make(c){return{task:["You bring thirty cookies. They took three hours, and they're beautiful. Lily already has one in her hand.","Llevas treinta galletas. Te tomaron tres horas y están preciosas. Lily ya tiene una en la mano."],turns:[
  {easy:[["Lily, stop! Put it on the table. Excuse me, did you make these?","¡Lily, alto! Ponla en la mesa. Disculpe, ¿usted las hizo?"],["Lily! Freeze! ...Sorry. Did you make these?","¡Lily! ¡Quieta! ...Perdón. ¿Las hizo usted?"]],ask:["cookie","A small sweet thing that you bake.","Cookie = galleta."],
   nt:"Peanut = cacahuate / maní; nut = nuez. Peanut butter = crema de cacahuate: está en MUCHAS galletas de EE. UU.",
   npc:["Hey! What a surpr... LILY! STOP! Put it down! (Lily freezes. It's her police voice.) ...I'm sorry. Did you make them? Do they have peanuts?","¡Hola! ¡Qué sorpr...! ¡LILY! ¡ALTO! ¡Suéltala! (Lily se congela. Es su voz de policía.) ...Perdone. ¿Las hizo usted? ¿Llevan cacahuate?"],opts:[
   O("I don't think so, but let's check. I have the bag of chocolate.","Creo que no, pero revisemos. Traigo la bolsa del chocolate.","ok",{go:"label"}),
   O("No peanuts! But I didn't read all the labels.","¡Nada de cacahuate! Pero no leí todas las etiquetas.","ok",{go:"label"}),
   O("Only a little. It's nothing.","Solo un poquito. No es nada.","bad",{fb:["With an allergy, “a little” can be deadly! Say: Let's check. I have the bag of chocolate.","¡Con una alergia, “un poquito” puede ser mortal! Di: Let's check. I have the bag of chocolate."]})]},
  {id:"label",easy:[["Good. Read this small part, please. What does it say?","Bien. Lea esta parte chiquita, por favor. ¿Qué dice?"],["Check the bottom. The tiny print.","Mire abajo. La letrita."]],ask:["label","The paper on food that says what's inside.","Label = etiqueta."],
   nt:"En EE. UU. la etiqueta debe decir “Contains: ...” para los alérgenos principales. “May contain” (puede contener) es voluntario: ¡también cuenta!",
   npc:["Can you read me the last line? The very small one, at the bottom.","¿Me lee la última línea? La chiquitita, abajo."],opts:[
   O("“Contains milk and soy. May contain peanuts.” Oh no.","“Contiene leche y soya. Puede contener cacahuate”. Ay, no.","ok",{go:"close"}),
   O("“MAY contain peanuts.” What does “may” mean here?","“PUEDE contener cacahuate”. ¿Qué significa “may” aquí?","ok",{go:"may"}),
   O("“In May it contains peanuts.” It's December!","“En mayo contiene cacahuate”. ¡Estamos en diciembre!","bad",{fb:["May = the month, but here it's “maybe”! May contain peanuts = puede contener cacahuate. Say it: Oh no. It MAY contain peanuts.","¡May no es el mes, es “puede”! Di: Oh no. It MAY contain peanuts."]})]},
  {id:"may",nt:"Same machine = la misma máquina. Trace = rastro. Para Lily, “may” es “no”.",
   npc:["It means that they make it on the same machine. Maybe there's nothing. Maybe there's one crumb. And for Lily, one crumb is enough.","Quiere decir que lo hacen en la misma máquina. Quizás no hay nada. Quizás hay una miga. Y para Lily, una miga basta."],go:"close",opts:[O("One crumb! I had no idea.","¡Una miga! No tenía idea.")]},
  {id:"close",easy:[["That was near! She almost ate it. My hands are shaking.","¡Estuvo cerca! Casi se la come. Me tiemblan las manos."],["Phew. That was a close call.","Uf. Por poco."]],ask:["close call","Something bad almost happened.","A close call = por poco."],
   nt:"A close call = por poco (close = cerca). Bite = mordida. (Christina, que persigue ladrones, tiene que sentarse.)",
   npc:["(She sits down. Her hands are shaking.) That was a close call. When she was three, it was one bite of a sandwich. I drove to the hospital at ninety miles an hour, with the siren on.","(Se sienta. Le tiemblan las manos.) Por poco. A los tres años fue una mordida de un sándwich. Manejé al hospital a noventa millas por hora, con la sirena puesta."],opts:[
   O("I'm so sorry, Christina. I should have asked first.","Lo siento mucho, Christina. Debí preguntar primero.","ok",{go:"lily"}),
   O("That must be so hard. Every day.","Debe ser durísimo. Todos los días.","ok",{go:"lily"})]},
  {id:"lily",by:"lily",easy:[["It is okay. I know what to do. I ask: Does it have peanuts? And I have my pen.","No pasa nada. Yo sé qué hacer. Pregunto: ¿lleva cacahuate? Y tengo mi pluma."],["I'm a pro! I always ask. And this is my superhero pen!","¡Soy experta! Siempre pregunto. ¡Y esta es mi pluma de superhéroe!"]],ask:["allergic","Your body reacts badly to a food.","Allergic = alérgico."],
   nt:"EpiPen: se pone en el muslo (thigh), se cuenta hasta tres, y SIEMPRE se llama al 911 después, aunque mejore.",
   npc:["(Lily, very calm.) I was going to ask. I always ask. “Does it have peanuts?” Then I look at Mom's eyebrows. And this is my EpiPen. Blue to the sky, orange to the thigh!","(Lily, muy tranquila.) Iba a preguntar. Siempre pregunto. “¿Lleva cacahuate?” Luego miro las cejas de mamá. Y esta es mi pluma. ¡Azul al cielo, naranja a la pierna!"],opts:[
   O("Blue to the sky, orange to the thigh. I won't forget it.","Azul al cielo, naranja a la pierna. No se me olvida.","ok",{go:"end"}),
   O("And after that, 911?","¿Y después, el 911?","ok",{go:"end"})]},
  {id:"end",by:"christina",nt:"Peace of mind = tranquilidad. Bake = hornear. From scratch = desde cero.",
   npc:["Always 911. (She looks at the thirty beautiful cookies.) Three hours of work. I'm sorry, neighbor. It's for my peace of mind.","Siempre el 911. (Mira las treinta galletas preciosas.) Tres horas de trabajo. Lo siento. Es por mi tranquilidad."],opts:[
   O("The warehouse eats everything. Let's bake new ones, the three of us!","En el almacén se comen todo. ¡Horneemos otras entre todos!","ok",{out:"good",re:["(At nine: flour on the floor, on the radio and on the handcuffs.) Lily writes the sign: “NO PEANUTS. I CHECKED. LILY.”","(A las nueve: harina en el piso, en el radio y en las esposas.) Lily escribe el letrero: “SIN CACAHUATE. YO REVISÉ. LILY”."]}),
   O("Don't be sorry. A cookie is a cookie. Lily is Lily.","No se disculpe. Una galleta es una galleta. Lily es Lily.","ok",{out:"good",re:["(She doesn't say anything. She hugs you. The police radio says, “Unit four?” She lets it wait.)","(No dice nada. Te abraza. El radio de policía dice: “¿Unidad cuatro?”. Lo deja esperar.)"]}),
   O("Can I at least eat one?","¿Al menos me puedo comer una?","ok",{out:"fair",re:["Outside. On the other side of the street. And then you wash your hands. TWICE.","Afuera. Del otro lado de la calle. Y luego se lava las manos. DOS VECES."]})]}]}}},

/* 4 ---------- Lily's questions ---------- */
{id:"h_why",lv:2,who:["lily"],cast:["lily"],help:1,title:["Why, why, why?","¿Por qué, por qué, por qué?"],
 sum:["Lily has a list of questions, and Google said “ask a grown-up.” Explain the moon, money and love in simple English.","Lily tiene una lista de preguntas y Google le dijo “pregúntale a un adulto”. Explica la luna, el dinero y el amor en inglés sencillo."],idioms:["curiocat","babes"],
 keys:[["That's a good question.","Es una buena pregunta."],["Let me think.","Déjame pensar."],["I don't know. Let's find out!","No sé. ¡Vamos a averiguarlo!"],["It depends.","Depende."],["What do you think?","¿Tú qué crees?"],["When I was your age...","Cuando yo tenía tu edad..."]],
 make(c){return{task:["You're waiting for Mark on the sofa. Lily sits down very near, with a notebook. The first page says: “QUESTIONS. PART 1.”","Esperas a Mark en el sofá. Lily se sienta muy cerca, con un cuaderno. La primera página dice: “PREGUNTAS. PARTE 1”."],turns:[
  {easy:[["I have some questions. Do you have time?","Tengo unas preguntas. ¿Tienes tiempo?"],["Quick question! Well, forty-one.","¡Una preguntita! Bueno, cuarenta y una."]],ask:["question","What you say when you want to know something.","Question = pregunta."],
   nt:"Curious = curioso. Ask a question (no “make”). That's a good question = la frase para ganar tiempo en cualquier idioma.",
   npc:[c.g[0]+" I have forty-one questions. Dad says that curiosity killed the cat. WHICH cat?",c.g[1]+" Tengo cuarenta y una preguntas. Papá dice que la curiosidad mató al gato. ¿A CUÁL gato?"],opts:[
   O("No real cat! It means, “Be careful when you want to know too much.”","¡A ninguno de verdad! Quiere decir: “Cuidado con querer saber demasiado”.","ok",{go:"moon"}),
   O("That's a good question. The cat is fine. What's number two?","Buena pregunta. El gato está bien. ¿Cuál es la número dos?","ok",{go:"moon"})]},
  {id:"moon",easy:[["Why does the moon come with us in the car?","¿Por qué la luna viene con nosotros en el carro?"],["Why's the moon follow our car?","¿Por qué la luna sigue nuestro carro?"]],ask:["follow","Go behind a person.","Follow = seguir."],
   nt:"Far away = muy lejos. La luna está tan lejos que no parece moverse; los árboles, cerca, pasan volando.",
   npc:["Number two. Why does the moon follow our car? Is it a police moon?","Número dos. ¿Por qué la luna sigue nuestro carro? ¿Es una luna policía?"],opts:[
   O("Because it's very, very far away, so it looks like it's coming with you.","Porque está muy, muy lejos y parece que viene contigo.","ok",{go:"money"}),
   O("I don't know! Let's find out together.","¡No sé! ¡Vamos a averiguarlo!","ok",{go:"money"}),
   O("Because she likes your car.","Porque a ella le gusta tu carro.","bad",{fb:["Cute! But in English the moon is IT, not “she.” Say: Because it's very, very far away.","¡Qué lindo! Pero la luna en inglés es IT. Di: Because it's very, very far away."]})]},
  {id:"money",easy:[["Why do people work if they do not like it?","¿Por qué la gente trabaja si no le gusta?"],["If work's no fun, why do it?","Si el trabajo no es divertido, ¿para qué ir?"]],ask:["bill","A paper that says what you must pay.","Bill = cuenta, recibo (y billete)."],
   nt:"To pay the bills = para pagar las cuentas. It depends = depende.",
   npc:["Number nine. Why do grown-ups say “ugh, Monday”? If you don't like your work, why do you go?","Número nueve. ¿Por qué los adultos dicen “uf, lunes”? Si no te gusta tu trabajo, ¿por qué vas?"],opts:[
   O("To pay the bills. And sometimes, for the people there.","Para pagar las cuentas. Y a veces, por la gente de ahí.","ok",{go:"you"}),
   O("It depends. Your mom likes helping people. Even on Mondays.","Depende. A tu mamá le gusta ayudar a la gente. Hasta los lunes.","ok",{go:"you"})]},
  {id:"you",easy:[["What did you want to be when you were eight?","¿Qué querías ser cuando tenías ocho años?"],["When you were a kid, what'd you wanna be?","En tu infancia, ¿qué querías ser?"]],ask:["grown-up","An adult.","Grown-up = adulto."],
   nt:"When I was your age = cuando tenía tu edad. I wanted to be a/an... = quería ser... (con “a”: a vet, an astronaut).",
   npc:["Number fourteen. When you were eight, what did you want to be?","Número catorce. Cuando tenías ocho años, ¿qué querías ser?"],opts:[
   O("When I was your age, I wanted to be an astronaut.","Cuando tenía tu edad, quería ser astronauta.","ok",{go:"why"}),
   O("I wanted to be a singer. And you?","Quería cantar. ¿Y tú?","ok",{go:"why"}),
   O("When I had eight years, I wanted be astronaut.","Cuando tenía ocho años, quería ser astronauta.","bad",{fb:["Three fixes: When I WAS eight, I wanted TO be AN astronaut.","Tres arreglos: When I WAS eight, I wanted TO be AN astronaut."]})]},
  {id:"why",nt:"Give up = renunciar, dejar. (Lily no juzga. Solo quiere saber. Eso es lo peligroso.)",
   npc:["(She writes it down.) And why did you stop?","(Lo anota.) ¿Y por qué dejaste de querer?"],opts:[
   O("...That's a very good question, Lily.","...Es una muy buena pregunta, Lily.","ok",{go:"end"}),
   O("I didn't stop. I just got busy.","No dejé de querer. Solo se me llenó el tiempo.","ok",{go:"end"})]},
  {id:"end",nt:"Out of the mouths of babes = los niños dicen las verdades. (Mark lleva un rato oyendo desde la puerta.)",
   npc:["You can start again. I started piano again THREE times. (She closes the notebook.) That's all for today. Tomorrow is Part 2: Love and Dinosaurs.","Puedes empezar otra vez. Yo volví a empezar piano TRES veces. (Cierra el cuaderno.) Es todo por hoy. Mañana es la Parte 2: el amor y los dinosaurios."],opts:[
   O("Out of the mouths of babes... Thank you, Lily.","Los niños dicen las verdades... Gracias, Lily.","ok",{out:"good",re:["You're welcome. That's one dollar. ...I'm kidding! It's free. The first one is always free.","De nada. Es un dólar. ...¡Es broma! Es gratis. La primera siempre es gratis."]}),
   O("One question for you: what's the best thing in the world?","Una pregunta para ti: ¿qué es lo mejor del mundo?","ok",{out:"good",re:["(She thinks for a very long time.) ...When you wake up, and it's Saturday, and somebody is making pancakes. (You write it down.)","(Piensa muchísimo rato.) ...Cuando despiertas, y es sábado, y alguien está haciendo pancakes. (Lo anotas.)"]}),
   O("Is there a Part 3?","¿Hay Parte 3?","ok",{out:"fair",re:["There are ELEVEN parts. (From the door, Mark:) “Welcome to my life, neighbor.”","Hay ONCE partes. (Desde la puerta, Mark:) “Así es mi vida”."]})]}]}}},

/* 5 ---------- the cat ---------- */
{id:"h_cat",lv:2,who:["lily"],cast:["lily","mark","christina"],help:1,title:["Operation Cat","Operación Gato"],
 sum:["Lily has a plan, a chart and a cat in her closet. Help her convince her parents, with good reasons and no lies.","Lily tiene un plan, una cartulina y un gato en el clóset. Ayúdala a convencer a sus papás, con buenas razones y sin mentiras."],idioms:["littlefinger","growon"],
 keys:[["Where did you find it?","¿Dónde lo encontraste?"],["Who's going to feed it?","¿Quién le va a dar de comer?"],["You have to tell the truth.","Tienes que decir la verdad."],["I promise to clean the box.","Prometo limpiar la caja."],["Can we keep it?","¿Nos lo podemos quedar?"],["Let's give it a try.","Vamos a hacer la prueba."]],
 make(c){return{task:["Lily pulls you by the hand to her room. She closes the door. The closet says, “Meow.”","Lily te jala de la mano a su cuarto. Cierra la puerta. El clóset dice: “Miau”."],turns:[
  {easy:[["I have a secret. It is in the closet. It has four legs.","Tengo un secreto. Está en el clóset. Tiene cuatro patas."],["Can you keep a secret? It's furry.","¿Guardas un secreto? Es peludo."]],ask:["closet","The place in your room for clothes.","Closet = clóset, armario."],
   nt:"Un gato en inglés: meow = miau. It para animales desconocidos; he/she cuando ya es de la familia.",
   npc:[c.g[0]+" Promise you won't scream. (She opens the closet. In her tutu, there's an orange cat.) This is Pancake.",c.g[1]+" Promete que no vas a gritar. (Abre el clóset. En su tutú hay un gato anaranjado.) Este es Pancake."],opts:[
   O("Lily! Where did you find him?","¡Lily! ¿Dónde lo encontraste?","ok",{go:"find"}),
   O("Oh! Do your parents know?","¡Uy! ¿Tus papás lo saben?","ok",{go:"find"})]},
  {id:"find",easy:[["He was behind the store, in the rain. Alone! Help me with Mom and Dad!","Estaba detrás de la tienda, en la lluvia. ¡Solito! ¡Ayúdame con mamá y papá!"],["Behind the store! In the RAIN! You gotta help me!","¡Detrás de la tienda! ¡En la LLUVIA! ¡Me tienes que ayudar!"]],ask:["owner","The person that an animal belongs to.","Owner = dueño."],
   nt:"Primero: ¿tiene dueño? Un veterinario revisa el microchip gratis. Stray = callejero; collar = collar.",
   npc:["He was behind the store, in the rain, and he LOOKED at me. I need a plan. Dad is easy. Mom is a police officer.","Estaba detrás de la tienda, en la lluvia, y me MIRÓ. Necesito un plan. Papá es fácil. Mamá es policía."],opts:[
   O("First, you have to tell the truth. And maybe he has an owner.","Primero, tienes que decir la verdad. Y quizás tiene dueño.","ok",{go:"chart"}),
   O("Who's going to feed him and clean his box?","¿Quién le va a dar de comer y a limpiar su caja?","ok",{go:"chart"}),
   O("Tell them it's a small dog.","Diles que es un perro chiquito.","bad",{fb:["Lying to a police officer? Bad plan! Say: First, you have to tell the truth.","¿Mentirle a una policía? ¡Mal plan! Di: First, you have to tell the truth."]})]},
  {id:"chart",nt:"Chart = cartulina, gráfica. Feed = dar de comer; litter box = caja de arena. Allowance = mesada, domingo.",
   npc:["I made a chart! Monday: feed. Tuesday: feed. Wednesday: feed and love. The vet told me about the chip, and there's NO chip. And I have forty-one dollars!","¡Hice una cartulina! Lunes: darle de comer. Martes: darle de comer. Miércoles: comida y amor. La doctora ya me explicó lo del chip, ¡y NO tiene chip! ¡Y yo tengo cuarenta y un dólares!"],opts:[
   O("Wow. Add “clean the box” to every day, and you're ready.","Guau. Agrega “limpiar la caja” todos los días y con eso ganas.","ok",{go:"mark"}),
   O("That's a better plan than most adults have. Let's go!","Es mejor plan que el de casi cualquier adulto. ¡Vamos!","ok",{go:"mark"})]},
  {id:"mark",by:"mark",easy:[["A cat? No, Lily. We talked about it. ...Why does he look at me like that?","¿Un gato? No, Lily. Ya lo hablamos. ...¿Por qué me mira así?"],["No cats! We said... aw. Look at that face.","¡Nada de gatos! Dijimos... ay. Mira esa carita."]],ask:["wrapped around her little finger","He does everything that she wants.","Wrapped around her little finger = lo tiene comiendo de la mano."],
   nt:"Wrapped around her little finger = lo tiene comiendo de la mano (enrollado en el meñique). Duración del “no” de Mark: 9 segundos.",
   npc:["No. We said no cats. I'm serious. No is... (Pancake sits on his shoe.) ...is he hungry? He looks hungry. Do we have tuna?","No. Dijimos que gatos no. Va en serio. No es... (Pancake se sienta en su zapato.) ...¿tiene hambre? Se ve que tiene hambre. ¿Tenemos atún?"],opts:[
   O("(To Lily) You have him wrapped around your little finger.","(A Lily) Lo tienes comiendo de tu mano.","ok",{go:"mom"}),
   O("One down, one to go!","¡Uno menos, falta una!","ok",{go:"mom"})]},
  {id:"mom",by:"christina",easy:[["I am home. ...Why is everybody smiling? What is behind you?","Ya llegué. ...¿Por qué sonríen todos? ¿Qué tienen detrás?"],["I'm home. ...Okay. What did you do?","Ya llegué. ...Bueno. ¿Qué hicieron?"]],ask:["behind","At your back.","Behind = detrás."],
   nt:"(Los tres en fila, sonriendo. El clóset estornuda.) I can explain = puedo explicarlo: la frase de los culpables.",
   npc:["(The front door. The hat, the belt, the radio.) I'm home. ...You're standing in a line. You're smiling. What's behind you?","(La puerta. La gorra, el cinturón, el radio.) Ya llegué. ...Están en fila. Sonríen. ¿Qué tienen detrás?"],opts:[
   O("Lily has something to tell you. She has a chart!","Lily tiene algo que decirle. ¡Trae cartulina!","ok",{go:"case"}),
   O("I can explain! ...No. Lily can explain.","¡Puedo explicarlo! ...No. Lily puede explicarlo.","ok",{go:"case"}),
   O("Nothing! It's my stomach. Meow.","¡Nada! Es mi estómago. Miau.","bad",{fb:["She's a police officer! Say: Lily has something to tell you.","¡Es policía! Di: Lily has something to tell you."]})]},
  {id:"case",by:"christina",easy:[["You told me the truth. That is good. One week. We try for one week.","Me dijiste la verdad. Eso está bien. Una semana. Probamos una semana."],["...You didn't lie. One week. ONE. A trial.","...No mentiste. Una semana. UNA. De prueba."]],ask:["trial","A time to test something. Also: a process in court.","Trial = prueba (y también juicio)."],
   nt:"Trial = período de prueba y también juicio: ¡la palabra perfecta para una policía! Keep = quedarse con algo.",
   npc:["(Lily talks for six minutes. With the chart. Nobody breathes.) ...You told me the truth, and you did your homework. One week. It's a TRIAL. And he does NOT sleep in the beds.","(Lily habla seis minutos. Con la cartulina. Nadie respira.) ...Me dijiste la verdad e hiciste la tarea. Una semana. Es una PRUEBA. Y NO duerme en las camas."],opts:[
   O("One week! He'll grow on you, Christina.","¡Una semana! Ya verá que le va a ir gustando, Christina.","ok",{go:"end"}),
   O("Fair. Pancake, you have the right to remain silent.","Justo. Pancake, tienes derecho a guardar silencio.","ok",{go:"end"})]},
  {id:"end",by:"mark",nt:"Grow on someone = ir gustando poco a poco. The jury = el jurado. (Día siete. Son las seis de la mañana.)",
   npc:["(Day seven, 6 a.m. Mark calls you on the phone, whispering.) You have to see this. Christina is asleep on the sofa. In uniform. Guess who's on her head.","(Día siete, 6 a. m. Mark te llama por teléfono, susurrando.) Tienes que ver esto. Christina se durmió en el sofá. En uniforme. Adivina quién está en su cabeza."],opts:[
   O("Take a picture! That's evidence!","¡Tómale una foto! ¡Es evidencia!","ok",{out:"good",re:["(CLICK.) “I heard that,” says Christina, without opening her eyes. “...He can stay. Tell Lily. And nobody moves. He's comfortable.”","(CLIC.) “Eso lo oí”, dice Christina sin abrir los ojos. “...Se queda. Díganle a Lily. Y que nadie se mueva. Está cómodo”."]}),
   O("So... Pancake won his trial?","Entonces... ¿Pancake ganó su juicio?","ok",{out:"good",re:["The judge is purring. ...No, wait, that's the cat. No... it's BOTH of them.","La jueza ronronea. ...No, espera, es el gato. No... son LOS DOS."]}),
   O("It's six in the morning, Mark.","Son las seis de la mañana, Mark.","ok",{out:"fair",re:["Right! Sorry! ...Hey, what do you call a cat that eats lemons? A SOURPUSS! (You hang up.)","¡Cierto! ¡Perdón! ...Oye, ¿cómo se llama un gato que come limones? ¡Un SOURPUSS! (Cuelgas.)"]})]}]}}},
/* 6 ---------- homework ---------- */
{id:"h_math",lv:2,who:["lily"],cast:["lily","mark"],help:1,title:["Third-grade math","Matemáticas de tercer grado"],
 sum:["Lily needs help with her homework. You know the answers, but do you know the words? Plus, minus, times... and a very long problem about apples.","Lily necesita ayuda con la tarea. Tú sabes las respuestas, pero ¿sabes las palabras? Más, menos, por... y un problema larguísimo de manzanas."],idioms:["domath","teacherpet"],
 keys:[["Seven times eight is fifty-six.","Siete por ocho son cincuenta y seis."],["Ten minus four is six.","Diez menos cuatro son seis."],["How many are left?","¿Cuántos quedan?"],["Carry the one.","Llevas uno."],["Show your work.","Escribe cómo lo hiciste."],["You're getting it!","¡Ya le estás entendiendo!"]],
 make(c){return{task:["Mark says, “I fix TVs, not fractions,” and runs to the kitchen. Now you're sitting on a very small chair with a pencil.","Mark dice: “Yo arreglo teles, no fracciones”, y corre a la cocina. Ahora estás en una sillita diminuta con un lápiz."],turns:[
  {easy:[["This is my homework. It is for tomorrow. I hate the times tables!","Esta es mi tarea. Es para mañana. ¡Odio las tablas de multiplicar!"],["Homework. Times tables. BLEH!","Tarea. Las tablas. ¡GUÁCALA!"]],ask:["homework","Work that you do at home for school.","Homework = tarea."],
   nt:"2 + 2: two PLUS two; 5 − 1: five MINUS one; 3 × 4: three TIMES four; 8 ÷ 2: eight DIVIDED BY two; = : is / equals.",
   npc:[c.g[0]+" It's math. It's the times tables. Do you know the eights? NOBODY knows the eights.",c.g[1]+" Es matemáticas. Son las tablas. ¿Te sabes la del ocho? NADIE se sabe la del ocho."],opts:[
   O("Let's see. Seven times eight is fifty-six!","A ver. ¡Siete por ocho son cincuenta y seis!","ok",{go:"trick"}),
   O("I know them in my language. Let's try them in English!","Me la sé en mi idioma. ¡Probemos en inglés!","ok",{go:"trick"}),
   O("Seven for eight is fifty-six!","¡Siete por ocho son cincuenta y seis!","bad",{fb:["In math, “por” is TIMES: Seven TIMES eight is fifty-six!","En matemáticas, “por” es TIMES: Seven TIMES eight is fifty-six!"]})]},
  {id:"trick",easy:[["How did you do it so fast? Do you have a trick?","¿Cómo lo hiciste tan rápido? ¿Tienes un truco?"],["Whoa! What's the trick?","¡Órale! ¿Cuál es el truco?"]],ask:["trick","A clever way to do something.","Trick = truco."],
   nt:"El truco: 5, 6, 7, 8 > 56 = 7 × 8. ¡Funciona en todos los idiomas!",
   npc:["FAST! Is there a trick?","¡Qué RÁPIDO! ¿Hay truco?"],opts:[
   O("Yes! Five, six, seven, eight: fifty-six is seven times eight!","¡Sí! Five, six, seven, eight: ¡56 es 7 por 8!","ok",{go:"apple"}),
   O("I cried a lot in third grade. That's the trick.","Lloré mucho en tercer grado. Ese es el truco.","ok",{go:"apple"})]},
  {id:"apple",easy:[["Now the long problem. Tom has 24 apples. He gives 9 to Ana. He eats 3. How many does he have now?","Ahora el problema largo. Tom tiene 24 manzanas. Le da 9 a Ana. Se come 3. ¿Cuántas tiene ahora?"],["Ugh, a word problem. Tom, 24 apples, gives 9, eats 3. How many left?","Uf, un problema. Tom, 24 manzanas, da 9, se come 3. ¿Cuántas quedan?"]],ask:["left","How many are still there.","Left (aquí) = que quedan; también izquierda."],
   nt:"How many are left? = ¿cuántas QUEDAN? (left no es izquierda aquí). Take away = quitar. 24 − 9 − 3 = 12.",
   npc:["Number five. “Tom has twenty-four apples. He gives nine to Ana. He eats three. How many are left?” ...Why does he eat THREE? Is he okay?","Número cinco. “Tom tiene veinticuatro manzanas. Le da nueve a Ana. Se come tres. ¿Cuántas quedan?” ...¿Por qué se come TRES? ¿Está bien?"],opts:[
   O("Tom is hungry. Twenty-four minus nine, minus three... twelve are left!","Tom tiene hambre. Veinticuatro menos nueve, menos tres... ¡quedan doce!","ok",{go:"work"}),
   O("Do the math with me. What's twenty-four minus nine?","Saca la cuenta conmigo. ¿Cuánto es veinticuatro menos nueve?","ok",{go:"work"}),
   O("On the left there are none.","A la izquierda no hay ninguna.","bad",{fb:["Here “left” = still there (que quedan). Twelve are left!","Aquí “left” = que quedan. Twelve are left!"]})]},
  {id:"work",easy:[["The teacher says: show your work. It is not enough to write 12.","La maestra dice: escribe cómo lo hiciste. No basta con escribir 12."],["I can't just write twelve. “Show your work!”","No puedo poner doce y ya. “¡Escribe el procedimiento!”"]],ask:["show your work","Write all the steps.","Show your work = escribe el procedimiento."],
   nt:"Show your work = escribe el procedimiento: OJO, la división y las restas se escriben distinto en cada país. ¡No está mal, es otro camino!",
   npc:["Fifteen... twelve! But Miss Garcia says, “Show your work.” ...That's not how WE do it. What's that little line?","Quince... ¡doce! Pero la maestra García dice: “Escribe el procedimiento”. ...Así no lo hacemos NOSOTROS. ¿Qué es esa rayita?"],opts:[
   O("In my school, we did it like this. Two roads, the same house!","En mi escuela lo hacíamos así. Dos caminos, ¡la misma casa!","ok",{go:"pet"}),
   O("Show me your way. Now I'm the student.","Enséñame cómo lo hacen ustedes. Ahora te toca enseñar a ti.","ok",{go:"pet"})]},
  {id:"pet",easy:[["A boy in my class says that I am the teacher's favorite. He laughs at me.","Un niño de mi clase dice que soy la favorita de la maestra. Se burla de mí."],["Kevin calls me “teacher's pet.” I'm not a PET!","Un niño me dice “teacher's pet”. ¡Yo no soy MASCOTA!"]],ask:["teacher's pet","The teacher's favorite student.","Teacher's pet = el consentido de la maestra."],
   nt:"Teacher's pet = el consentido (literal: la mascota) de la maestra. Tease = burlarse, molestar en broma.",
   npc:["(She's quiet.) At school, a boy calls me “teacher's pet,” because I always lift my hand. I'm not a pet. I'm a PERSON.","(Se queda callada.) En la escuela un niño me dice “teacher's pet” porque siempre levanto la mano. No soy mascota. Soy PERSONA."],opts:[
   O("Never put your hand down, Lily. Questions are your superpower.","Nunca bajes la mano, Lily. Las preguntas son tu superpoder.","ok",{go:"mark"}),
   O("Maybe he doesn't understand the class, and he's embarrassed.","Quizás no entiende la clase y le da pena.","ok",{go:"mark"}),
   O("Tell me his name. I'm going to the school.","Dime su nombre. Voy a la escuela.","ok",{go:"mark"})]},
  {id:"mark",by:"mark",nt:"Chiste: 7 “ate” (8) 9 = el 7 se comió al 9. Eight y ate suenan IGUAL. El chiste de matemáticas más famoso del mundo.",
   npc:["(From the kitchen.) Hey, Lily! Why is six afraid of seven? ...Because seven EIGHT nine!","(Desde la cocina.) ¡Oye, Lily! ¿Por qué el seis le tiene miedo al siete? ...¡Porque “seven EIGHT nine”! (El siete se COMIÓ al nueve.)"],opts:[
   O("(Lily, slowly:) “Seven... ATE... nine?” HA!","(Lily, despacio:) “Seven... ATE... nine?” ¡JA!","ok",{go:"end"}),
   O("That one is actually good, Mark.","Ese sí está bueno, Mark.","ok",{go:"end"})]},
  {id:"end",by:"lily",nt:"Gold star = estrellita. Explain to = explicarle a: explain IT TO him (no “explain him”).",
   npc:["Finished! All of it! And do you know what? Tomorrow I'm going to explain the eights to that boy. With the trick. Then he can lift HIS hand.","¡Terminé! ¡Toda! ¿Y sabes qué? Mañana le voy a explicar la tabla del ocho a ese niño. Con el truco. Y así él levanta SU mano."],opts:[
   O("Lily, that's the best answer of the whole homework.","Lily, esa es la mejor respuesta de toda la tarea.","ok",{out:"good",re:["(The next day: two gold stars on two foreheads.) He's nice! He was only scared of the eights. His name is Max. He's coming on Saturday to sell lemonade.","(Al otro día: dos estrellitas en dos frentes.) ¡Es simpático! Solo le tenía miedo a la tabla del ocho. Se llama Max. El sábado viene a vender limonada."]}),
   O("And if he eats three apples, ask him if he's okay.","Y si se come tres manzanas, pregúntale si está bien.","ok",{out:"good",re:["(She writes at the bottom of the page: “P.S. Miss Garcia, please check on Tom.”)","(Escribe al final de la hoja: “P. D. Maestra García, por favor vea cómo está Tom”.)"]}),
   O("Can I get up now? This chair is part of my body.","¿Ya me puedo levantar? Esta silla ya es parte de mi cuerpo.","ok",{out:"fair",re:["(You stand up. The chair comes with you.) DAD! Bring the tools!","(Te levantas. La silla viene contigo.) ¡PAPÁ! ¡Trae las herramientas!"]})]}]}}},

/* 7 ---------- the joke contest ---------- */
{id:"h_joke",lv:2,who:["mark"],cast:["mark","lily","christina"],help:1,title:["The bad joke contest","El concurso de chistes malos"],
 sum:["Rule number one: if you laugh, you wash the dishes. Mark knows three hundred bad jokes. Learn to understand them, and tell one of your own.","Regla número uno: quien se ríe, lava los platos. Mark se sabe trescientos chistes malos. Aprende a entenderlos y cuenta uno tuyo."],idioms:["cutitout","crackup"],
 keys:[["I don't get it.","No le entiendo."],["That's so bad!","¡Qué malo!"],["Stop, my stomach hurts!","¡Para, me duele la panza!"],["Do you want to hear a joke?","¿Quieres oír un chiste?"],["It sounds like...","Suena como..."],["You laughed!","¡Te reíste!"]],
 make(c){return{task:["Sunday dinner at the Brooks house. Eleven dirty plates. Nobody wants to wash them. Mark puts on a very small hat: “Let the contest begin!”","Cena de domingo con los Brooks. Once platos sucios. Nadie los quiere lavar. Mark se pone un sombrero chiquitito: “¡Que empiece el concurso!”"],turns:[
  {easy:[["The rules: I tell a joke. If you laugh, you wash the plates!","Las reglas: yo cuento un chiste. ¡Si te ríes, lavas los platos!"],["You laugh, you lose, you wash!","¡Te ríes, pierdes y lavas!"]],ask:["joke","A short funny story.","Joke = chiste (se dice “yóuk”)."],
   nt:"Dad jokes = chistes de papá: tan malos que son buenos. Casi todos juegan con palabras que suenan igual.",
   npc:[c.g[0]+" The rules are simple: you laugh, you wash. Are you ready?",c.g[1]+" Las reglas son fáciles: quien se ríe, lava. ¿Empezamos?"],opts:[
   O("I'm ready. My face is made of stone.","Empecemos. Mi cara es de piedra.","ok",{go:"one"}),
   O("Eleven plates? I won't even smile.","¿Once platos? No voy ni a sonreír.","ok",{go:"one"})]},
  {id:"one",easy:[["What do you call a fish without eyes? ...A “fsh”!","¿Cómo se llama un “fish” sin ojos? ...¡Un “fsh”!"],["Fish, no eyes? FSH!","¿“Fish” sin ojos? ¡FSH!"]],ask:["eye","The part of your face for seeing.","Eye = ojo (suena igual que la letra I)."],
   nt:"Eye (ojo) suena como la letra “i” en inglés (“ai”). FISH sin “i” = FSH. ¡Un pez sin “ojos”!",
   npc:["What do you call a fish with no eyes?","¿Cómo se llama un “fish” (pez) sin ojos?"],opts:[
   O("I don't know. What?","No sé. ¿Cómo?","ok",{go:"fsh"}),
   O("A blind fish?","¿Un pez ciego?","ok",{go:"fsh"})]},
  {id:"fsh",nt:"I don't get it = no le entiendo (al chiste). Decirlo está bien: explicar un chiste lo mata... pero enseña inglés.",
   npc:["FSH! ...Fffsh. (Silence. He's looking at your mouth.)","¡FSH! ...Fffsh. (Silencio. Te mira la boca.)"],opts:[
   O("I don't get it. ...Oh! EYE, like the letter I!","No le entiendo. ...¡Ah! ¡EYE, como la letra I!","ok",{go:"two"}),
   O("(You bite your lip. Very hard.) ...No.","(Te muerdes el labio. Fuertísimo.) ...No.","ok",{go:"two"}),
   O("I don't take it.","No lo tomo.","bad",{fb:["For jokes: I don't GET it.","Para los chistes: I don't GET it."]})]},
  {id:"two",by:"lily",easy:[["My turn! What has four wheels and flies? ...A garbage truck!","¡Me toca! ¿Qué tiene cuatro ruedas y “flies”? ...¡Un camión de basura!"],["Me, me! Four wheels and flies? Garbage truck!","¡Yo, yo! ¿Cuatro ruedas y “flies”? ¡El camión de la basura!"]],ask:["flies","It moves in the air. Also: small black insects.","Flies = vuela; y también moscas."],
   nt:"Flies = vuela... y también MOSCAS. “Tiene cuatro ruedas y vuela / y moscas”. (Mark ya se está poniendo morado.)",
   npc:["My turn! What has four wheels and FLIES?","¡Me toca! ¿Qué tiene cuatro ruedas y FLIES?"],opts:[
   O("An airplane with four wheels?","¿Un avión con cuatro ruedas?","ok",{go:"garb"}),
   O("Oh no. I feel that this is a good one.","Ay, no. Siento que este es bueno.","ok",{go:"garb"})]},
  {id:"garb",by:"lily",nt:"Crack someone up = matar de risa a alguien. Cut it out! = ¡ya basta! (en broma o en serio).",
   npc:["A GARBAGE TRUCK! (Mark makes a noise like a balloon.) Dad laughed! DAD LAUGHED! He always cracks himself up!","¡EL CAMIÓN DE LA BASURA! (Mark hace un ruido como de globo.) ¡Papá se rió! ¡PAPÁ SE RIÓ! ¡Siempre se mata de risa solo!"],opts:[
   O("That one cracked me up inside. But my face didn't move!","Ese me mató de risa por dentro. ¡Pero mi cara no se movió!","ok",{go:"tell"}),
   O("Mark, cut it out! You sound like a duck!","¡Mark, ya basta! ¡Suenas como pato!","ok",{go:"tell"})]},
  {id:"tell",by:"mark",easy:[["That was a cough! Now you. Tell a joke!","¡Eso fue tos! Ahora tú. ¡Cuenta un chiste!"],["That was a COUGH! Your turn, neighbor!","¡Fue TOS! ¡Te toca!"]],ask:["cough","The noise when your throat is sick.","Cough = tos (se dice “cof”)."],
   nt:"Contar un chiste en otro idioma: nivel experto. Pregunta + pausa + remate (punch line). ¡La pausa es todo!",
   npc:["That was a COUGH! It doesn't count! Now you. In English. Make Christina laugh. Nobody has done it since 2016.","¡Fue TOS! ¡No cuenta! Ahora tú. En inglés. Haz reír a Christina. Nadie lo ha logrado desde 2016."],opts:[
   O("What do you call a sleeping bull? ...A bull-DOZER!","¿Cómo se llama un toro dormido? ...¡Un bull-DOZER!","ok",{go:"chris"}),
   O("Why did the tomato turn red? ...It saw the salad DRESSING!","¿Por qué el tomate se puso rojo? ...¡Vio a la ensalada “DRESSING”!","ok",{go:"chris"}),
   O("Knock, knock. ...Who is? ...I.","Toc, toc. ...¿Quién es? ...Yo.","bad",{fb:["Almost! A knock-knock joke needs “Who's there?” Try another one: What do you call a sleeping bull? A bull-DOZER!","¡Casi! Lleva “Who's there?”. Prueba otro: What do you call a sleeping bull? A bull-DOZER!"]})]},
  {id:"chris",by:"christina",nt:"Doze = dormitar: bull + dozer = toro que dormita. Dressing = aderezo Y vistiéndose. (Christina: cara de interrogatorio.)",
   npc:["(Christina looks at you. No expression. Five seconds. Ten. Then one shoulder moves. Then the other one. Then she has to hold the table.) ...No. NO. It isn't even GOOD!","(Christina te mira. Sin expresión. Cinco segundos. Diez. Se le mueve un hombro. Luego el otro. Luego se tiene que agarrar de la mesa.) ...No. ¡NO! ¡Si ni siquiera es BUENO!"],opts:[
   O("YOU LAUGHED! Eleven plates, officer!","¡SE RIÓ! ¡Once platos, oficial!","ok",{out:"good",re:["(Mark, with tears in his eyes.) Nine years I've been trying! NINE YEARS! ...Tell me the one about the bull again. Slowly. I need to write it down.","(Mark, con lágrimas en los ojos.) ¡Nueve años intentándolo! ¡NUEVE AÑOS! ...Cuéntame otra vez el del toro. Despacio. Lo tengo que anotar."]}),
   O("That was a cough, right?","Eso fue tos, ¿verdad?","ok",{out:"good",re:["A cough. Exactly. (She gives you her cookie under the table.) ...It was a very big cough.","Tos. Exacto. (Te pasa su galleta por debajo de la mesa.) ...Fue una tos muy grande."]}),
   O("(You laugh, too. You can't stop.) Oh no.","(También te da risa. No puedes parar.) Ay, no.","ok",{out:"fair",re:["(Lily, with a towel in each hand.) TWO losers! Hot water, please! And no talking!","(Lily, con un trapo en cada mano.) ¡DOS perdedores! ¡Agua caliente, por favor! ¡Y sin platicar!"]})]}]}}},

/* 8 ---------- the double shift ---------- */
{id:"h_shift",lv:2,who:["christina"],cast:["christina","mark"],help:1,title:["The double shift","El turno doble"],
 sum:["Christina comes home after sixteen hours. She says that she's fine. She isn't. Listen, don't give speeches, and organize the street.","Christina llega después de dieciséis horas. Dice que está bien. No está bien. Escucha, no des sermones y organiza a la calle."],idioms:["burnout","takevillage"],
 keys:[["Rough day?","¿Día pesado?"],["Do you want to talk about it?","¿Quiere hablar de eso?"],["You look exhausted.","Se le ve el cansancio."],["Let me take care of it.","Yo me encargo."],["Get some rest.","Descanse."],["You don't have to do it alone.","No tiene que hacerlo sin ayuda."]],
 make(c){return{task:["11 p.m. Christina's car is in front of her house. The engine is off, but she isn't getting out. She's been there for ten minutes.","11 de la noche. El carro de Christina está frente a su casa. El motor está apagado, pero ella no se baja. Lleva ahí diez minutos."],turns:[
  {easy:[["Oh. Hello. I am okay. I am only sitting for a moment.","Ah. Hola. Estoy bien. Solo me siento un momento."],["Hey. I'm fine. Just... sitting.","Hola. Estoy bien. Solo... aquí sentada."]],ask:["fine","Okay. (People say it when they aren't.)","Fine = bien (a veces, “no estoy bien”)."],
   nt:"“I'm fine” dicho despacio casi nunca es verdad. Rough day? = ¿día pesado? Dos palabras que abren la puerta.",
   npc:["(She opens the window.) Hey, neighbor. I'm fine. I'm just... sitting here until my face is normal.","(Baja la ventana.) Hola. Estoy bien. Solo... estoy aquí hasta que se me componga la cara."],opts:[
   O("Rough day?","¿Día pesado?","ok",{go:"day"}),
   O("Can I sit with you for a minute?","¿Me puedo sentar con usted un minuto?","ok",{go:"day"}),
   O("You look terrible!","¡Se ve terrible!","bad",{fb:["True, but it hurts! Softer: Rough day?","Cierto, ¡pero duele! Más suave: Rough day?"]})]},
  {id:"day",easy:[["Sixteen hours. We lost an old man, and we found him. He was very cold. But he is okay.","Dieciséis horas. Se perdió un señor mayor y lo encontramos. Tenía mucho frío. Pero está bien."],["Sixteen hours. A lost grandpa. We found him. Barely.","Dieciséis horas. Un abuelito perdido. Lo encontramos. Apenas."]],ask:["shift","The hours that you work in one day.","Shift = turno."],
   nt:"Double shift = turno doble. Aquí no hacen falta soluciones. Bastan: I'm sorry. / That sounds hard. / You found him.",
   npc:["Sixteen hours. A grandfather walked out of his house in his pajamas. We looked for him all day. He was behind the train station, holding a photo. He's okay. ...He called me by his daughter's name.","Dieciséis horas. Un abuelo salió de su casa en pijama. Lo buscamos todo el día. Estaba detrás de la estación, con una foto en la mano. Está bien. ...Me llamó con el nombre de su hija."],opts:[
   O("You found him, Christina. He's warm tonight because of you.","Usted lo encontró, Christina. Hoy duerme calientito gracias a usted.","ok",{go:"list"}),
   O("(You don't say anything. You give her a cup of tea.)","(No dices nada. Le das una taza de té.)","ok",{go:"list"})]},
  {id:"list",easy:[["And now I must wash the uniform, make Lily's lunch, and pay the electricity.","Y ahora tengo que lavar el uniforme, hacer el almuerzo de Lily y pagar la luz."],["And now the laundry, the lunch box, the bills...","Y ahora la ropa, la lonchera, las cuentas..."]],ask:["exhausted","Very, very tired.","Exhausted = agotado."],
   nt:"Burn out = agotarse, quemarse por el trabajo. Señales: no dormir, no reír, llorar en el carro. Es real, y se pide ayuda.",
   npc:["And there's the uniform, and Lily's lunch, and the light bill, and Mark has the flu. (She closes her eyes.) My captain says I'm going to burn out. I told him that I don't have time to burn out.","Y falta el uniforme, el almuerzo de Lily, el recibo de la luz, y Mark tiene gripe. (Cierra los ojos.) Mi capitán dice que me voy a quemar. Le dije que no tengo tiempo de quemarme."],opts:[
   O("Let me take care of Lily's lunch. No peanuts. I read labels now.","Yo me encargo del almuerzo de Lily. Sin cacahuate. Ya leo las etiquetas.","ok",{go:"no"}),
   O("You don't have to do it all alone.","No tiene que hacerlo todo sin ayuda.","ok",{go:"no"}),
   O("You should work less.","Debería trabajar menos.","bad",{fb:["She knows! At 11 p.m., offer something real: Let me take care of Lily's lunch.","¡Ya lo sabe! A las 11 p. m., ofrece algo concreto: Let me take care of Lily's lunch."]})]},
  {id:"no",easy:[["No, no. Thank you. I help people. People do not help me.","No, no. Gracias. Yo ayudo a la gente. A mí no me ayudan."],["No, I'm good. I'm the one who helps, remember?","No, no hace falta. La que ayuda soy yo, ¿recuerda?"]],ask:["take care of","Do what is necessary for a person or thing.","Take care of = encargarse, cuidar."],
   nt:"It takes a village (to raise a child) = a un niño lo cría toda la comunidad (proverbio atribuido a África).",
   npc:["No, no. You're very kind. But I'm the one who helps people. That's how it works.","No, no. Es muy amable. Pero la que ayuda a la gente soy yo. Así funciona."],opts:[
   O("They say it takes a village. Well, here's the village. It's wearing slippers.","Dicen que hace falta todo un pueblo. Bueno, aquí está el pueblo. Trae pantuflas.","ok",{go:"text"}),
   O("Who found my car keys? Who drove Bet to the doctor? It's your turn.","¿Quién encontró mis llaves? ¿Quién llevó a Bet al doctor? Ahora le toca a usted.","ok",{go:"text"})]},
  {id:"text",nt:"Group chat = grupo de mensajes. (Mandas UN mensaje al grupo de la calle: “Christina needs a break.” Son las 11:20 de la noche.)",
   npc:["(DING. DING. DING, DING, DING.) What is that? Is that YOUR phone?","(DING. DING. DING, DING, DING.) ¿Qué es eso? ¿Es SU teléfono?"],opts:[
   O("(You read.) “Carmen: SOUP.” “Sue: I'll take Lily to school.” “Henry: I'll cross her.”","(Lees.) “Carmen: SOUP”. “Sue: yo llevo a Lily a la escuela”. “Henry: yo la cruzo”.","ok",{go:"mark"}),
   O("It's the street. Nobody was sleeping.","Es la calle. Nadie dormía.","ok",{go:"mark"})]},
  {id:"mark",by:"mark",easy:[["Honey? Why are you in the car? Come home. I made... toast.","¿Amor? ¿Por qué estás en el carro? Ven a casa. Hice... pan tostado."],["Babe? Come in. I made toast. It's... black.","¿Amor? Entra. Hice pan tostado. Está... negro."]],ask:["toast","Hot brown bread.","Toast = pan tostado."],
   nt:"(Mark, con una cobija y la nariz roja.) Runny nose = nariz que gotea. Come on in = pasa, entra.",
   npc:["(Mark, in a blanket, with a red nose.) Honey? I washed the uniform. It's... smaller. And I made toast. It's... a joke. ACHOO!","(Mark, con una cobija y la nariz roja.) ¿Amor? Lavé el uniforme. Quedó... más chico. E hice pan tostado. Quedó... de chiste. ¡ACHÚ!"],opts:[
   O("(Christina laughs. Then she cries. Then both at the same time.)","(Christina se ríe. Luego llora. Luego las dos cosas a la vez.)","ok",{go:"end"}),
   O("Go inside, you two. I'll bring the soup.","Entren, los dos. Yo traigo la sopa.","ok",{go:"end"})]},
  {id:"end",by:"christina",nt:"Get some rest = descanse. (A la mañana siguiente: sopa, once sándwiches, Lily peinada por Sue... y Christina, dormida hasta las diez.)",
   npc:["(The next day, 10 a.m., with hair in eleven directions.) I slept TEN hours. Lily's at school with a braid like a princess. There are four soups on my table. ...I don't know how to say thank you for this.","(Al otro día, 10 a. m., con el pelo en once direcciones.) Dormí DIEZ horas. Lily está en la escuela con una trenza de princesa. Hay cuatro sopas en mi mesa. ...No sé cómo dar las gracias por esto."],opts:[
   O("You say, “I'm not fine,” next time. That's all.","La próxima vez diga “no estoy bien”. Es todo.","ok",{out:"good",re:["...Deal. (She thinks.) “I'm not fine.” Huh. It's only three words. (She takes Thursday off. The first one in two years.)","...Trato hecho. (Piensa.) “No estoy bien”. Mmm. Son solo tres palabras. (Pide el jueves libre. El primero en dos años.)"]}),
   O("Get some rest. The village is on duty.","Descanse. El pueblo está de turno.","ok",{out:"good",re:["(She looks out of the window. Henry has her police hat on. Doña Carmen is directing the traffic with a spoon.) ...God help this street.","(Mira por la ventana. Henry trae su gorra de policía. Doña Carmen dirige el tráfico con una cuchara.) ...Que Dios ampare a esta calle."]}),
   O("Can I take one of the soups?","¿Me puedo llevar una de las sopas?","ok",{out:"fair",re:["Take two! PLEASE! And the toast, if you need to fix a roof.","¡Llévese dos! ¡POR FAVOR! Y el pan tostado, por si tiene que arreglar un techo."]})]}]}}},

/* 9 ---------- the loose tooth ---------- */
{id:"h_tooth",lv:2,who:["lily"],cast:["lily","mark"],help:1,title:["The tooth fairy","El hada de los dientes"],
 sum:["Lily's tooth is hanging by a thread, and she doesn't want anybody to touch it. Then it falls out... and disappears.","A Lily le cuelga un diente de un hilito y no quiere que nadie lo toque. Luego se cae... y desaparece."],idioms:["pullteeth","playalong"],
 keys:[["I have a loose tooth.","Tengo un diente flojo."],["Does it hurt?","¿Te duele?"],["Open your mouth.","Abre la boca."],["It fell out!","¡Se cayó!"],["Put it under your pillow.","Ponlo debajo de tu almohada."],["Did she come last night?","¿Vino anoche?"]],
 make(c){return{task:["Lily comes to your door with her mouth closed and her hand on it. She writes on a paper: “I CAN'T TALK. EMERGENCY.”","Lily llega a tu puerta con la boca cerrada y tapada con la mano. Escribe en un papel: “NO PUEDO HABLAR. EMERGENCIA”."],turns:[
  {easy:[["My tooth moves! Look! Do not touch it!","¡Se me mueve un diente! ¡Mira! ¡No lo toques!"],["Ith looth! Don't TOUTH ith!","¡Eztá flojo! ¡No lo TOQUEZ!"]],ask:["loose","Not tight; it moves.","Loose = flojo, suelto."],
   nt:"Loose tooth = diente flojo. OJO: loose (lús) = flojo; lose (luuz) = perder. One tooth, two teeth.",
   npc:["Ith looth! My TOOTH! (She shows you. It moves like a small door.) Don't TOUTH ith!","¡Eztá flojo! ¡Mi DIENTE! (Te lo enseña. Se mueve como una puertita.) ¡No lo TOQUEZ!"],opts:[
   O("Wow, it's very loose! Does it hurt?","¡Guau, está flojísimo! ¿Te duele?","ok",{go:"dad"}),
   O("I won't touch it, I promise. Open your mouth a little.","No lo toco, lo prometo. Abre poquito la boca.","ok",{go:"dad"}),
   O("You have a lose teeth!","¡Tienes un diente flojo!","bad",{fb:["Two fixes: a LOOSE TOOTH (one tooth, two teeth). And ask: Does it hurt?","Dos arreglos: a LOOSE TOOTH (one tooth, two teeth). Y pregunta: Does it hurt?"]})]},
  {id:"dad",easy:[["No. But Dad wants to use a string and a door! NO!","No. ¡Pero papá quiere usar un hilo y una puerta! ¡NO!"],["Dad's got a string. And a DOOR!","Papá trae un hilo. ¡Y una PUERTA!"]],ask:["string","A thin rope.","String = hilo grueso, cordón."],
   nt:"El método del hilo y la puerta existe en todo el mundo. El mejor: esperar. Wiggle = mover de un lado a otro.",
   npc:["No. But Dad has a string, and he's looking at the DOOR. I ran away. Can I live here until it falls out?","No. Pero papá trae un hilo y está mirando la PUERTA. Me escapé. ¿Puedo vivir aquí hasta que se caiga?"],opts:[
   O("Nobody is going to pull it. It will fall out when it's ready.","Nadie te lo va a jalar. Se va a caer cuando sea su hora.","ok",{go:"apple"}),
   O("You can stay. Do you want an apple?","Te puedes quedar. ¿Quieres una manzana?","ok",{go:"apple"})]},
  {id:"apple",nt:"Like pulling teeth = dificilísimo de conseguir (literal: como sacar muelas). It fell out = se cayó (un diente, el pelo).",
   npc:["(Mark, at the door:) “Getting her to eat an apple is like pulling teeth!” (Lily, just to prove him wrong, takes a big bite. CRUNCH.) ...Oh.","(Mark, en la puerta:) “¡Que se coma una manzana es más difícil que sacar una muela!” (Lily, nada más por llevarle la contra, da una mordida enorme. ¡CRONCH!) ...Oh."],opts:[
   O("It fell out! Lily, smile! ...Where's the tooth?","¡Se cayó! ¡Lily, sonríe! ...¿Dónde está el diente?","ok",{go:"lost"}),
   O("Don't swallow! ...Did you swallow?","¡No tragues! ...¿Tragaste?","ok",{go:"lost"})]},
  {id:"lost",easy:[["I ate it! I ate my tooth! Now the fairy will not come!","¡Me lo comí! ¡Me comí mi diente! ¡Ya no va a venir el hada!"],["I SWALLOWED it! No tooth, no fairy!","¡Me lo TRAGUÉ! ¡Sin diente no hay hada!"]],ask:["tooth fairy","A fairy that brings money for a tooth.","Tooth fairy = hada de los dientes (como el Ratón Pérez)."],
   nt:"The tooth fairy = el hada de los dientes: hace el trabajo del Ratón Pérez. Deja monedas (hoy, billetes) debajo de la almohada.",
   npc:["...I ate it. I ATE MY TOOTH! (Big tears.) The tooth fairy won't come! She needs the TOOTH! Those are the RULES!","...Me lo comí. ¡ME COMÍ MI DIENTE! (Lagrimones.) ¡El hada de los dientes no va a venir! ¡Necesita el DIENTE! ¡Son las REGLAS!"],opts:[
   O("It happens all the time! You write her a letter.","¡Pasa todo el tiempo! Le escribes una carta.","ok",{go:"let"}),
   O("In my country it's a mouse, and he accepts letters, too.","En mi país es un ratón, y también acepta cartas.","ok",{go:"mouse"})]},
  {id:"mouse",nt:"(En Hispanoamérica y España: el Ratón Pérez.) Work together = trabajar en equipo.",
   npc:["(She stops crying.) A MOUSE? With money? ...Do they know each other? Do they work together?","(Deja de llorar.) ¿Un RATÓN? ¿Con dinero? ...¿Se conocen? ¿Trabajan juntos?"],go:"let",opts:[O("Of course. He does the south, and she does the north. Let's write to both.","Claro. Él hace el sur y ella el norte. Escribámosles a los dos.")]},
  {id:"let",easy:[["Help me write! How do I start?","¡Ayúdame a escribir! ¿Cómo empiezo?"],["You talk, I'll write! Go!","¡Tú dicta y yo escribo! ¡Va!"]],ask:["dear","How you start a letter.","Dear = querido, querida."],
   nt:"Dear... = Querido/a... By accident = sin querer. Sincerely = atentamente. P.S. = P. D.",
   npc:["(Paper. Pink pencil.) “Dear Tooth Fairy, and Mr. Mouse.” What do I say now?","(Papel. Lápiz rosado.) “Querida Hada de los Dientes y señor Ratón”. ¿Y ahora qué digo?"],opts:[
   O("“I ate my tooth by accident. It was with an apple.”","“Me comí mi diente sin querer. Fue con una manzana”.","ok",{go:"mark"}),
   O("“Here's a drawing of the tooth. It was very white.”","“Aquí va un dibujo del diente. Era muy blanco”.","ok",{go:"mark"}),
   O("“I ate my tooth for accident.”","“Me comí mi diente por accidente”.","bad",{fb:["BY accident: “I ate my tooth BY accident.”","BY accident: “I ate my tooth BY accident.”"]})]},
  {id:"mark",by:"mark",easy:[["(Quietly) I have no small money! Can you give me two dollars? And glitter?","(Bajito) ¡No tengo cambio! ¿Me das dos dólares? ¿Y brillantina?"],["(Whispering) Psst! Got two bucks? And glitter?","(Susurrando) ¡Pst! ¿Tienes dos dólares? ¿Y brillantina?"]],ask:["glitter","Small shiny things for art.","Glitter = brillantina, diamantina."],
   nt:"Play along = seguir la corriente (con cariño). Glitter = brillantina: aparece en tu casa durante los próximos diez años.",
   npc:["(9 p.m. Mark is at your window, whispering.) Psst! I only have a twenty! Do you have two dollars? And... glitter? And how does a MOUSE write?","(9 p. m. Mark en tu ventana, susurrando.) ¡Pst! ¡Solo tengo uno de veinte! ¿Tienes dos dólares? ¿Y... brillantina? ¿Y cómo escribe un RATÓN?"],opts:[
   O("Very small. Here, I'll play along. I'll write it.","Muy chiquito. A ver, yo te sigo la corriente. Yo la escribo.","ok",{go:"end"}),
   O("Two dollars, glitter, and a little cheese on the paper.","Dos dólares, brillantina y un poquito de queso en el papel.","ok",{go:"end"})]},
  {id:"end",by:"lily",nt:"The gap = el hueco entre los dientes. Believe in = creer en. (Lily te mira la manga. Tiene brillantina.)",
   npc:["(7 a.m. She's jumping.) SHE CAME! They BOTH came! Two dollars, and a tiny letter: “Dear Lily: apples are fine. Signed, P.” (She stops. She looks at your sleeve.) ...You have glitter on your arm.","(7 a. m. Viene saltando.) ¡VINO! ¡Vinieron LOS DOS! Dos dólares y una cartita: “Querida Lily: con manzana está bien. Firma, P.” (Se detiene. Te mira la manga.) ...Tienes brillantina en el brazo."],opts:[
   O("Really? Maybe she sat here to rest. It's a long flight.","¿De veras? Quizás se sentó aquí a descansar. Es un vuelo largo.","ok",{out:"good",re:["(She looks at you for a long time. She smiles: there's a hole.) ...Okay. I'll play along, too. (She winks. With both eyes.)","(Te mira un buen rato. Sonríe: hay un hueco.) ...Bueno. Yo también te sigo la corriente. (Guiña un ojo. Con los dos.)"]}),
   O("It was the mouse. He's very messy.","Fue el ratón. Es muy desordenado.","ok",{out:"good",re:["I KNEW it! ...Pancake was looking at the window all night. Now I have a NEW question. Number forty-two.","¡LO SABÍA! ...Pancake miró la ventana toda la noche. Ahora tengo una pregunta NUEVA. La número cuarenta y dos."]}),
   O("Your dad owes me two dollars.","Tu papá me debe dos dólares.","ok",{out:"fair",re:["Why? ...WHY? (Behind her, Mark is doing “no, no, no” with both arms.) “For... lemonade! Yes! Lemonade!”","¿Por qué? ...¿POR QUÉ? (Detrás de ella, Mark hace “no, no, no” con los brazos.) “¡Por... limonada! ¡Sí! ¡Limonada!”"]})]}]}}},

/* 10 ---------- the surprise party ---------- */
{id:"h_party",lv:2,who:["mark"],cast:["mark","lily","christina"],help:1,title:["Surprising a police officer","Sorprender a una policía"],
 sum:["It's Christina's birthday, and Mark wants a surprise party. The problem: she finds secrets for a living.","Es el cumpleaños de Christina y Mark quiere una fiesta sorpresa. El problema: ella vive de descubrir secretos."],idioms:["underhat","offguard"],
 keys:[["Keep it a secret.","Guárdalo en secreto."],["Act normal.","Actúa normal."],["She's coming!","¡Ahí viene!"],["Turn off the lights!","¡Apaguen las luces!"],["Everybody, hide!","¡Todos a esconderse!"],["Surprise!","¡Sorpresa!"]],
 make(c){return{task:["Mark arrives at your house wearing sunglasses and a false mustache. “Nobody can know that I'm here,” he says. Everybody can see that it's Mark.","Mark llega a tu casa con lentes oscuros y un bigote postizo. “Nadie puede saber que estoy aquí”, dice. Se nota perfectamente que es Mark."],turns:[
  {easy:[["It is a secret. Christina's birthday is on Saturday. I want a surprise party!","Es un secreto. El sábado es el cumpleaños de Christina. ¡Quiero una fiesta sorpresa!"],["Shh! Surprise party! Christina! Saturday!","¡Shh! ¡Fiesta sorpresa! ¡Christina! ¡El sábado!"]],ask:["secret","Something that nobody else can know.","Secret = secreto."],
   nt:"Keep it under your hat = guárdate el secreto (debajo del sombrero). A surprise party FOR Christina = para Christina.",
   npc:["Keep this under your hat. Saturday is Christina's birthday. I want a surprise party. She has discovered the last EIGHT.","Guárdate el secreto. El sábado es el cumpleaños de Christina. Quiero una fiesta sorpresa. Ya descubrió las últimas OCHO."],opts:[
   O("My hat is on! What do you need?","¡Boca cerrada! ¿Qué necesitas?","ok",{go:"how"}),
   O("EIGHT? How did she find out?","¿OCHO? ¿Cómo se enteró?","ok",{go:"eight"}),
   O("I don't have a hat.","No tengo sombrero.","bad",{fb:["It's an idiom! Keep it under your hat = keep the secret. Say: What do you need?","¡Es una expresión! = guarda el secreto. Di: What do you need?"]})]},
  {id:"eight",nt:"Find out = enterarse, descubrir. Clue = pista. Receipt = recibo: el enemigo de toda sorpresa.",
   npc:["In 2019, a receipt. In 2021, a balloon behind the sofa. Last year, I said “good morning” and she said, “How many people are coming?”","En 2019, un recibo. En 2021, un globo detrás del sofá. El año pasado dije “buenos días” y ella dijo: “¿Cuántas personas vienen?”"],go:"how",opts:[O("Okay. This year, we need a perfect plan.","Bueno. Este año hace falta un plan perfecto.")]},
  {id:"how",easy:[["Where do we do it? In my house, she sees everything.","¿Dónde la hacemos? En mi casa ella ve todo."],["Not at my place. She'd smell the cake.","En mi casa no. Olería el pastel."]],ask:["place","Where something happens. Also: your house.","Place = lugar (y “casa”: my place)."],
   nt:"My place = mi casa. Pretend = fingir (¡no “pretender”!). La mejor sorpresa: un día distinto al cumpleaños.",
   npc:["My house is impossible. She'd smell the candles. Any ideas?","En mi casa es imposible. Olería las velitas. ¿Alguna idea?"],opts:[
   O("My house! And on Friday, not on Saturday.","¡En mi casa! Y el viernes, no el sábado.","ok",{go:"lily"}),
   O("We need a reason to bring her. An “emergency” with my sink!","Hace falta un motivo para traerla. ¡Una “emergencia” con mi fregadero!","ok",{go:"lily"}),
   O("We pretend a big party.","Pretendemos una fiesta grande.","bad",{fb:["False friend! Pretend = fingir. Say: My house! And on Friday, not on Saturday.","¡Falso amigo! Pretend = fingir. Di: My house! And on Friday, not on Saturday."]})]},
  {id:"lily",by:"lily",easy:[["I know a secret! I know a secret! I cannot say it!","¡Sé un secreto! ¡Sé un secreto! ¡No lo puedo decir!"],["I know something you don't knooow!","¡Yo sé algo que tú no saaabes!"]],ask:["act normal","Do what you always do.","Act normal = actuar normal."],
   nt:"Act normal = actúa normal. (Una niña de ocho años con un secreto es una olla de presión con trenzas.)",
   npc:["(Thursday. Lily is walking like a robot.) I'm acting NORMAL. Mom asked me, “How was school?” and I said, “THERE IS NO PARTY.”","(Jueves. Lily camina como robot.) Estoy actuando NORMAL. Mamá me preguntó: “¿Cómo te fue en la escuela?”, y le dije: “NO HAY NINGUNA FIESTA”."],opts:[
   O("Oh no. Lily, from now on, you only talk about dinosaurs.","Ay, no. Lily, desde ahora solo hablas de dinosaurios.","ok",{go:"call"}),
   O("It's okay! Tell her that there's no party for PANCAKE.","¡No pasa nada! Dile que no hay fiesta para PANCAKE.","ok",{go:"call"})]},
  {id:"call",by:"mark",easy:[["It is Friday, 7:00. Everybody is in your house. Call her now. What do you say?","Es viernes, las 7:00. Todos están en tu casa. Llámale ya. ¿Qué dices?"],["Showtime! Twenty people in your kitchen. CALL her!","¡Es la hora! Veinte personas en tu cocina. ¡LLÁMALE!"]],ask:["sink","Where you wash the dishes.","Sink = fregadero, lavabo."],
   nt:"The sink is leaking = el fregadero gotea. Leak = gotera, fuga. Come over = ven a mi casa.",
   npc:["(Friday, 7 p.m. Twenty people behind your sofa. Doña Carmen is INSIDE the closet.) It's time! Call her! What's the story?","(Viernes, 7 p. m. Veinte personas detrás de tu sofá. Doña Carmen está DENTRO del clóset.) ¡Es la hora! ¡Llámale! ¿Cuál es la historia?"],opts:[
   O("“Christina? My sink is leaking! Is Mark there? Can you come over?”","“¿Christina? ¡Mi fregadero gotea! ¿Está Mark ahí? ¿Pueden venir?”","ok",{go:"dark"}),
   O("“Christina? There's a strange noise in my closet!”","“¿Christina? ¡Hay un ruido raro en mi clóset!”","ok",{go:"dark"}),
   O("“Christina? Come to your party!”","“¿Christina? ¡Ven a tu fiesta!”","bad",{fb:["Nooo! Say: “Christina? My sink is leaking! Can you come over?”","¡Nooo! Di: “Christina? My sink is leaking! Can you come over?”"]})]},
  {id:"dark",by:"mark",nt:"Hide = esconderse; whisper = susurrar. (Todos callados. Un estornudo. Es el tío de alguien. Nadie sabe de quién.)",
   npc:["She's coming! I can see her flashlight! What do we do?","¡Ahí viene! ¡Veo su linterna! ¿Qué hacemos?"],opts:[
   O("Turn off the lights! Everybody, hide! Shhh!","¡Apaguen las luces! ¡Todos a esconderse! ¡Shhh!","ok",{go:"open"}),
   O("Shhh! On three. One... two...","¡Shhh! A las tres. Uno... dos...","ok",{go:"open"})]},
  {id:"open",by:"christina",easy:[["Hello? Police! ...Why is it so dark here?","¿Hola? ¡Policía! ...¿Por qué está tan oscuro?"],["Hello? Neighbor? ...Okay, this is weird.","¿Hola? ...Bueno, esto está raro."]],ask:["surprise","Something that you didn't expect.","Surprise = sorpresa."],
   nt:"Catch someone off guard = tomar por sorpresa, con la guardia baja. ¡El momento de gritar una sola palabra!",
   npc:["(The door opens. A flashlight.) Neighbor? Are you okay? Why are the lights off? ...Why does it smell like tamales?","(Se abre la puerta. Una linterna.) ¿Hola? ¿Está bien? ¿Por qué están apagadas las luces? ...¿Por qué huele a tamales?"],opts:[
   O("SURPRISE!!!","¡¡¡SORPRESA!!!","ok",{go:"end"}),
   O("HAPPY BIRTHDAY, CHRISTINA!!!","¡¡¡FELIZ CUMPLEAÑOS, CHRISTINA!!!","ok",{go:"end"})]},
  {id:"end",by:"christina",nt:"(Christina no se mueve. Tiene la boca abierta. Mark le quita la linterna. Doña Carmen sale del clóset con dos tamales.)",
   npc:["(She doesn't move. Everybody is there: Sue, Tyler, Bet, Henry, the Córdovas, Ray, Gladys, half the police station.) ...I didn't know. (She looks at Mark.) I DIDN'T KNOW! You caught me completely off guard!","(No se mueve. Están todos: Sue, Tyler, Bet, Henry, los Córdova, Ray, Gladys, media estación de policía.) ...No sabía. (Mira a Mark.) ¡NO SABÍA! ¡Me tomaron totalmente por sorpresa!"],opts:[
   O("Eight years, Mark! You did it!","¡Ocho años, Mark! ¡Lo lograste!","ok",{out:"good",re:["(Mark is crying into his false mustache.) “NINE. It was the ninth.” (Everybody you know in this town is in your living room. And you understood every word.)","(Mark llora sobre su bigote postizo.) “NUEVE. Esta fue la novena”. (Toda la gente que conoces en este pueblo está en tu sala. Y entendiste cada palabra.)"]}),
   O("Happy birthday, neighbor. Make a wish!","Feliz cumpleaños, Christina. ¡Pida un deseo!","ok",{out:"good",re:["(She looks around: the whole street, in one small room.) ...I already have the village. (She blows out the candles. Lily eats the first flower of the cake.)","(Mira alrededor: toda la calle en un cuartito.) ...El pueblo ya lo tengo. (Sopla las velitas. Lily se come la primera flor del pastel.)"]}),
   O("Now, really: my sink IS leaking.","Ahora sí, en serio: mi fregadero SÍ gotea.","ok",{out:"fair",re:["(Mark, Miguel and Henry, at the same time, with three hammers:) “WE'LL FIX IT!” ...(Christina:) “Oh no. Everybody out.”","(Mark, Miguel y Henry, al mismo tiempo, con tres martillos:) “¡NOSOTROS LO ARREGLAMOS!” ...(Christina:) “Ay, no. Todos afuera”."]})]}]}}}
];
SH_STORES.christina={name:"The Brooks house",place:"Christina's house",back:"placeMenu",cast:["christina","mark","lily"],sit:SH_CHRIS,list:()=>SH_CHRIS,
 intro:["Welcome to the Brooks house! Lemonade, a thousand questions, bad jokes... and one orange cat.","¡A casa de los Brooks! Limonada, mil preguntas, chistes malos... y un gato anaranjado."]};
