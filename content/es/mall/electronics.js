/* English at Home · content (help language: Spanish) · shopping center · electronics (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* Level 1: find the objects */
PL1.electronics={name:"Electronics store",the:"the electronics store",img:"pl_electronics.jpg",W:1448,H:1086,back:"mall",
 K:[["smart doorbell", "a smart doorbell", [288, 170, 45, 90]], ["drone", "a drone", [458, 92, 205, 75]], ["VR headset", "a VR headset", [715, 60, 165, 110]], ["walkie-talkies", "walkie-talkies", [995, 62, 95, 108]], ["camera", "a camera", [1302, 80, 135, 95]], ["game console", "a game console", [455, 185, 160, 118]], ["video games", "video games", [672, 208, 238, 95]], ["radio", "a radio", [972, 195, 152, 105]], ["webcam", "a webcam", [1322, 208, 105, 75]], ["record player", "a record player", [455, 318, 182, 108]], ["DVD player", "a DVD player", [652, 362, 220, 65]], ["router", "a router", [895, 322, 118, 100]], ["ink cartridges", "ink cartridges", [1038, 348, 108, 75]], ["earbuds", "earbuds", [1322, 312, 98, 92]], ["adapter", "an adapter", [1312, 430, 108, 78]], ["electric scooter", "an electric scooter", [152, 322, 180, 318]], ["tripod", "a tripod", [322, 305, 160, 285]], ["robot vacuum", "a robot vacuum", [988, 555, 145, 75]], ["tablet", "a tablet", [240, 630, 240, 148]], ["smartwatch", "a smartwatch", [520, 650, 82, 128]], ["e-reader", "an e-reader", [648, 628, 138, 155]], ["memory card", "a memory card", [825, 685, 72, 88]], ["flash drive", "a flash drive", [930, 695, 118, 68]], ["hard drive", "a hard drive", [1080, 690, 168, 88]], ["batteries", "batteries", [190, 795, 140, 95]], ["USB cables", "USB cables", [438, 795, 240, 100]], ["power strip", "a power strip", [762, 808, 522, 95]], ["phone cases", "phone cases", [90, 910, 372, 150]], ["screen protector", "a screen protector", [530, 905, 195, 160]], ["selfie stick", "a selfie stick", [785, 905, 535, 105]]],
 SING:{"walkie-talkies": "a walkie-talkie", "video games": "a video game", "earbuds": "an earbud", "ink cartridges": "an ink cartridge", "batteries": "a battery", "USB cables": "a USB cable", "phone cases": "a phone case"}};

/* Talk to the people */
const SH_ELEC=[
/* ---------- Level 1 ---------- */
{id:"find",lv:1,who:["ethan"],title:["Find something small and pay","Buscar algo pequeño y pagar"],idioms:["rightway","goodone"],
 keys:[["Do you have phone chargers?","¿Tienen cargadores de teléfono?"],["No, thanks. I can follow the signs.","No, gracias. Puedo seguir los letreros."],["I'll manage.","Yo me las arreglo."],["I'll take it.","Me lo llevo."],["Debit or credit?","¿Débito o crédito?"],["cash back","sacar efectivo en la caja"]],
 make(c){const it=rp([["a phone charger","un cargador de teléfono","phone chargers","cargadores de teléfono",14.99,9.99],["batteries","pilas","batteries","pilas",8.49,5.99],
   ["an HDMI cable","un cable HDMI","HDMI cables","cables HDMI",11.99,7.99],["an extension cord","una extensión eléctrica","extension cords","extensiones eléctricas",9.99,6.49]]);
  const aisle=rp([3,4,6,7]),moved=aisle+rp([2,3]),pr="$"+it[4],ch="$"+it[5];
  return{task:["You need "+it[0]+". Find it and pay for it.","Necesitas "+it[1]+". Encuéntralo y págalo."],turns:[
  {nt:"Can I help you find something? = ¿Te ayudo a encontrar algo? Después de help el verbo va sin “to”: help you find. Puedes aceptar la ayuda o buscar solo: cada respuesta lleva a otra conversación.",
   npc:[c.g[0]+" Can I help you find something?",c.g[1]+" ¿Te ayudo a encontrar algo?"],opts:[
   O("Yes, please. Do you have "+it[2]+"?","Sí, por favor. ¿Tienen "+it[3]+"?"),
   O("Yes, I can help you.","Sí, yo te puedo ayudar.","bad",{fb:["He wants to help you. You are the customer. Say: Yes, please. Do you have "+it[2]+"?","Él quiere ayudarte a ti. Tú eres el cliente. Di: Yes, please. Do you have "+it[2]+"?"]})]},
  {nt:"Do you want me to show you? = ¿Quieres que (yo) te muestre? En inglés no se dice “want that I show”: se usa want + persona + to + verbo (I want you to come = quiero que vengas). Aisle = pasillo de tienda; la s no suena (“ail”). I'll manage = yo me las arreglo.",
   npc:["Sure! They're in aisle "+aisle+". Do you want me to show you?","¡Claro! Están en el pasillo "+aisle+". ¿Quieres que te muestre?"],opts:[
   O("Yes, please. Thank you.","Sí, por favor. Gracias.","ok",{go:"show"}),
   O("No, thanks. I can follow the signs.","No, gracias. Puedo seguir los letreros.","ok",{go:"signs"}),
   O("That's okay. I'll manage.","Está bien. Yo me las arreglo.","ok",{go:"signs"}),
   O("Yes, I'll show you.","Sí, yo te muestro.","bad",{fb:["He will show you, because he knows where it is. “Do you want me to show you?” means “¿Quieres que te muestre?”","Él te va a mostrar, porque sabe dónde está. “Do you want me to show you?” significa “¿Quieres que te muestre?”."]})]},
  {id:"show",nt:"Right this way = por aquí, sígame. No dice “follow me”, pero eso es lo que quiere decir: es una frase fija que usan vendedores, meseros y recepcionistas cuando te van a llevar a un lugar. Palabra por palabra sería “justo por este camino”. Here they are = aquí están. A cheaper one = uno más barato. Para comprar se dice I'll take it = me lo llevo.",
   npc:["Right this way. Here they are. This one is "+pr+".","Por aquí, sígueme. Aquí están. Este cuesta "+pr+"."],opts:[
   O("Great. I'll take it.","Perfecto. Me lo llevo.","ok",{go:"reg"}),
   O("Do you have a cheaper one?","¿Tiene uno más barato?","ok",{go:"cheap"}),
   O("How much is it?","¿Cuánto cuesta?","bad",{fb:["Listen again: he already said the price, "+pr+".","Escucha otra vez: ya dijo el precio, "+pr+"."]})]},
  {id:"cheap",nt:"Store brand = marca de la tienda, más barata. It works just as well = funciona igual de bien. The first one = el primero.",
   npc:["Sure. This one is the store brand. It's only "+ch+", and honestly, it works just as well.","Claro. Este es de la marca de la tienda. Cuesta solo "+ch+" y, la verdad, funciona igual de bien."],opts:[
   O("Perfect. I'll take the cheaper one.","Perfecto. Me llevo el más barato.","ok",{go:"reg"}),
   O("Thanks, but I'll take the first one.","Gracias, pero me llevo el primero.","ok",{go:"reg"})]},
  {id:"signs",nt:"No problem = no hay problema. Look for = buscar. Above = encima de. Let me know = avísame. Si no aceptas ayuda, el juego sigue por otro camino.",
   npc:["No problem! Look for the blue signs above the aisles. Let me know if you need anything.","¡No hay problema! Busca los letreros azules encima de los pasillos. Avísame si necesitas algo."],opts:[
   O("Thanks, I will.","Gracias, lo haré."),
   O("Thanks. Where is the blue?","Gracias. ¿Dónde está el azul?","bad",{fb:["The signs are blue. Look up, above the aisles. Say: Thanks, I will.","Los letreros son azules. Mira arriba, encima de los pasillos. Di: Thanks, I will."]})]},
  {by:"raj",nt:"You look lost = pareces perdido. I'm looking for... = estoy buscando... I can't find them = no los encuentro. I'm just looking = solo estoy mirando.",
   npc:["You look lost, my friend. Can I help you?","Pareces perdido, amigo. ¿Te puedo ayudar?"],hint:["You are in aisle "+aisle+", but you can't find "+it[2]+".","Estás en el pasillo "+aisle+", pero no encuentras "+it[3]+"."],opts:[
   O("Yes, please. I'm looking for "+it[2]+". I can't find them.","Sí, por favor. Busco "+it[3]+". No los encuentro.","ok",{go:"moved"}),
   O("No, thanks. I'm just looking.","No, gracias. Solo estoy mirando.","ok",{go:"alone"}),
   O("Yes, I'm lost in aisle "+aisle+". Help!","¡Sí, estoy perdido en el pasillo "+aisle+"! ¡Ayuda!","rude",{go:"moved"})]},
  {id:"alone",by:"raj",nt:"By the way = por cierto. We moved them = los cambiamos de lugar. Last week = la semana pasada. Good to know = qué bueno saberlo.",
   npc:["Okay! Oh, by the way, if you need "+it[2]+", we moved them to aisle "+moved+" last week.","¡Bueno! Ah, por cierto, si necesitas "+it[3]+", los cambiamos al pasillo "+moved+" la semana pasada."],opts:[
   O("Oh! Good to know. Thank you.","¡Ah! Qué bueno saberlo. Gracias.","ok",{go:"found"}),
   O("Last week? I wasn't here last week.","¿La semana pasada? No estuve aquí la semana pasada.","bad",{fb:["He means the store moved them to a new place. Say: Good to know. Thank you.","Quiere decir que la tienda los cambió de lugar. Di: Good to know. Thank you."]})]},
  {id:"moved",by:"raj",nt:"We moved them = los cambiamos de lugar. Follow me = sígueme. Thanks a lot = muchas gracias.",
   npc:["Ah, we moved them to aisle "+moved+" last week. Follow me.","Ah, los cambiamos al pasillo "+moved+" la semana pasada. Sígueme."],opts:[
   O("Thanks a lot.","Muchas gracias.","ok",{go:"found"}),
   O("Follow you? Are you on Instagram?","¿Seguirte? ¿Estás en Instagram?","bad",{fb:["Ha! Here “follow me” means walk behind me. Say: Thanks a lot.","¡Ja! Aquí “follow me” significa camina detrás de mí. Di: Thanks a lot."]})]},
  {id:"found",by:"raj",nt:"Here we go = aquí está. I'll take it = me lo llevo. Al terminar vas a la caja.",
   npc:["Here we go: "+it[2]+". This one is "+pr+".","Aquí está: "+it[3]+". Este cuesta "+pr+"."],opts:[
   O("Great. I'll take it.","Perfecto. Me lo llevo.","ok",{go:"reg"}),
   O("I'll take a picture.","Le voy a tomar una foto.","bad",{fb:["You need to buy it. Say: I'll take it (me lo llevo).","Necesitas comprarlo. Di: I'll take it (me lo llevo)."]})]},
  ...shPay(it[4],"raj")]}}},
{id:"pay",lv:1,who:["raj"],title:["Pay at the register","Pagar en la caja"],idioms:["goodone"],
 keys:[["Cash or card?","¿Efectivo o tarjeta?"],["Out of twenty?","¿De veinte?"],["Debit or credit?","¿Débito o crédito?"],["cash back","sacar efectivo en la caja"],["sign","firmar"],["Thanks, you too!","¡Gracias, igualmente!"]],
 make(c){const tot=rp([12.99,24.5,8.75,31.2]);
  return{task:["Pay for your things. You choose: cash or card.","Paga tus cosas. Tú eliges: efectivo o tarjeta."],turns:shPay(tot,"raj",c.g)}}},
/* ---------- Level 2 ---------- */
/* ---------- v3.42 pilot: a long conversation with branches and "help me" questions ----------
   Each turn can have: easy (the same idea in simpler words), ask (a word the player can ask about),
   nt (language note in Spanish). Options with go:"id" jump to another turn. */
{id:"game",lv:2,who:["ethan"],cast:["ethan"],help:1,pilot:1,sum:["Watch the soccer game outside. You need an extension cord, and maybe Ethan comes to the barbecue.","Ver el partido afuera. Necesitas una extensión y quizás Ethan venga a la barbacoa."],title:["The big game: an extension cord","El gran partido: una extensión"],idioms:["rightway","goodone","outdoor","shift","yourself"],
 keys:[["Sorry, I didn't catch that. Can you say it again?","Perdón, no te entendí. ¿Lo puedes repetir?"],["Could you speak more slowly, please?","¿Podrías hablar más despacio, por favor?"],["What does ... mean?","¿Qué significa...?"],["extension cord","la extensión eléctrica"],["outlet","el enchufe de la pared (tomacorriente)"],["How far is it?","¿A qué distancia está?"],["about thirty feet","unos treinta pies (unos 9 metros)"],["We're having a barbecue.","Vamos a hacer una barbacoa."],["You're invited.","Estás invitado."],["a double shift","un doble turno"]],
 make(c){const yes=c.mood==="happy",cord=[["50-foot","de 50 pies (15 metros)"],["$24.99"]];
  const why=c.mood==="busy"?["Raj needs me here. Two people called in sick today, so I'm working a double shift: from nine in the morning to nine at night.","Raj me necesita aquí. Dos personas avisaron que están enfermas, así que trabajo doble turno: de nueve de la mañana a nueve de la noche."]
   :["I'm working a double shift today, from nine to nine. I'm saving money for college, so I take all the extra hours I can.","Hoy trabajo doble turno, de nueve a nueve. Estoy ahorrando para la universidad, así que tomo todas las horas extra que puedo."];
  return{task:["The soccer game starts at four. You want to watch it outside, in the backyard, with friends. You need an extension cord for the TV.","El partido de fútbol empieza a las cuatro. Quieres verlo afuera, en el patio, con amigos. Necesitas una extensión para el televisor."],turns:[
  {easy:[["Good afternoon. May I help you with anything today?", "Buenas tardes. ¿Le puedo ayudar en algo hoy?"],["Hey! Need a hand with something?", "¡Hola! ¿Te doy una mano con algo?"]],ask:["help you find","“Help you find” means I can show you where things are in the store.","“Help you find” significa que te puedo mostrar dónde están las cosas en la tienda."],
   nt:"Can I help you find something? = ¿Te ayudo a encontrar algo? Si no sabes cómo se llama algo, descríbelo: “a long cable for my TV”. El vendedor te dirá el nombre.",
   npc:[c.g[0]+" Can I help you find something?",c.g[1]+" ¿Te ayudo a encontrar algo?"],opts:[
   O("Yes, please. I need an extension cord.","Sí, por favor. Necesito una extensión eléctrica.","ok",{go:"why"}),
   O("Yes, please. I need a long cable for my TV. I don't know the name.","Sí, por favor. Necesito un cable largo para mi tele. No sé cómo se llama.","ok",{go:"what"}),
   O("Yes, I can help you.","Sí, yo te puedo ayudar.","bad",{fb:["He wants to help you. You are the customer. Say: Yes, please. I need...","Él quiere ayudarte a ti. Tú eres el cliente. Di: Yes, please. I need..."]})]},
  {id:"what",easy:[["Is the cable for power, or is it for the image on the screen?", "¿El cable es para la corriente o para la imagen de la pantalla?"],["Is it for juice or for the picture?", "¿Es para la corriente o para la imagen? (juice = corriente, muy informal)"]],ask:["power","Power means electricity.","Power significa electricidad, corriente."],
   nt:"You mean...? = ¿Quieres decir...? Es la forma amable de confirmar lo que entendió. Power = electricidad. Picture = la imagen.",
   npc:["No problem! A long cable for power? You mean an extension cord. Or do you need an HDMI cable, for the picture?","¡No hay problema! ¿Un cable largo para la corriente? Quieres decir una extensión. ¿O necesitas un cable HDMI, para la imagen?"],opts:[
   O("An extension cord, for power.","Una extensión, para la corriente.","ok",{go:"why"}),
   O("Sorry, what's the difference?","Perdón, ¿cuál es la diferencia?","ok",{go:"diff"}),
   O("Yes.","Sí.","bad",{fb:["He asked you to choose: an extension cord or an HDMI cable? “Yes” doesn't answer. If you don't know, ask: What's the difference?","Te pidió elegir: ¿extensión o cable HDMI? “Sí” no responde. Si no sabes, pregunta: What's the difference?"]})]},
  {id:"diff",easy:[["One cable supplies electricity. The other one carries the video signal.", "Un cable suministra electricidad. El otro lleva la señal de video."],["One's for power, the other one's for the picture. That's it.", "Uno es para la corriente, el otro para la imagen. Eso es todo."]],ask:["outlet","An outlet is the place in the wall where you plug things in.","Outlet es el enchufe de la pared (tomacorriente)."],
   nt:"Brings = lleva. Outlet = el enchufe de la pared. Wall = pared. Then = entonces. Preguntar “What's the difference?” es muy normal y nadie se molesta.",
   npc:["Good question! An extension cord brings electricity from the outlet in the wall to the TV. An HDMI cable brings the picture from the cable box to the TV.","¡Buena pregunta! La extensión lleva la electricidad del enchufe de la pared al televisor. El cable HDMI lleva la imagen del decodificador al televisor."],opts:[
   O("Then I need an extension cord. Thank you!","Entonces necesito una extensión. ¡Gracias!","ok",{go:"why"})]},
  {id:"why",easy:[["May I ask what you need it for?", "¿Puedo preguntar para qué la necesita?"],["What's it for?", "¿Para qué es?"]],ask:["use it for","“What are you going to use it for?” means: why do you need it?","“What are you going to use it for?” significa: ¿para qué la vas a usar?"],
   nt:"What are you going to use it for? = ¿Para qué la vas a usar? El “for” va al final. Ojo: en EE. UU. el fútbol es soccer. Football es el fútbol americano, con casco y pelota ovalada.",
   npc:["Sure, we have lots of them. What are you going to use it for?","Claro, tenemos muchas. ¿Para qué la vas a usar?"],opts:[
   O("The soccer game starts at four. It's a sunny day, so we want to watch it outside, in the backyard.","El partido de fútbol empieza a las cuatro. Hace sol, así que queremos verlo afuera, en el patio."),
   O("For the football game. We want to watch it outside.","Para el partido de fútbol. Queremos verlo afuera.","ok",{go:"football"}),
   O("For four o'clock.","Para las cuatro.","bad",{fb:["He asks why, not when. Say what you will do with it: The soccer game starts at four...","Pregunta para qué, no cuándo. Di qué vas a hacer: The soccer game starts at four..."]})]},
  {easy:[["That sounds lovely. The weather is excellent today. Where will the TV be?", "Suena muy agradable. El clima está excelente hoy. ¿Dónde estará el televisor?"],["Sweet! Great day for it. So where's the TV gonna go?", "¡Qué bien! Buen día para eso. ¿Y dónde va a ir la tele? (gonna = going to)"]],ask:["perfect weather","Perfect weather means the sun is out, and it's not too hot or too cold.","Perfect weather significa que hay sol y no hace ni mucho calor ni mucho frío."],
   nt:"Awesome = genial. Not a cloud in the sky = ni una nube en el cielo. Perfect weather for it = el clima perfecto para eso. How far = ¿a qué distancia?",
   npc:["Awesome! Not a cloud in the sky today, perfect weather for it. So, how far is it from the outlet to the TV?","¡Genial! Hoy no hay ni una nube, el clima perfecto para eso. Entonces, ¿a qué distancia está el enchufe del televisor?"],go:"far",opts:[
   O("Let me think...","Déjame pensar...")]},
  {id:"football",easy:[["In the United States, the sport you call football is known as soccer.", "En Estados Unidos, el deporte que tú llamas fútbol se conoce como soccer."],["Here, we call your football soccer.", "Aquí a tu fútbol le decimos soccer."]],ask:["soccer","Soccer is the game with a round ball that you kick with your feet. In most countries it's called football.","Soccer es el juego con pelota redonda que se patea con los pies. En casi todos los países se llama fútbol."],
   nt:"En EE. UU. football es el fútbol americano (con casco y pelota ovalada). Para nuestro fútbol se dice soccer. Si dices football, te van a entender mal.",
   npc:["Football? Like the Dallas Cowboys? Or do you mean soccer, with the round ball?","¿Football? ¿Como los Dallas Cowboys? ¿O quieres decir soccer, con la pelota redonda?"],opts:[
   O("Soccer! Sorry, in my country we call it football.","¡Soccer! Perdón, en mi país le decimos football.","ok",{go:"far0"}),
   O("What's the difference?","¿Cuál es la diferencia?","ok",{go:"fdiff"})]},
  {id:"fdiff",easy:[["In American football, players wear helmets. Soccer is played with a round ball.", "En el fútbol americano los jugadores usan casco. El soccer se juega con pelota redonda."],["Football's got helmets. Soccer's got the round ball.", "El football tiene cascos. El soccer, la pelota redonda."]],
   nt:"Helmet = casco. Kick = patear. Most of the world = casi todo el mundo.",
   npc:["Ha! Here, football is American football: big guys with helmets, and they carry the ball. Soccer is what most of the world calls football: you kick a round ball.","¡Ja! Aquí, football es el fútbol americano: tipos grandes con casco que cargan la pelota. Soccer es lo que casi todo el mundo llama fútbol: pateas una pelota redonda."],opts:[
   O("Then it's soccer. Thanks for explaining!","Entonces es soccer. ¡Gracias por explicarme!","ok",{go:"far0"})]},
  {id:"far0",easy:[["Where will you place the television?", "¿Dónde va a colocar el televisor?"],["Where's the TV gonna be?", "¿Dónde va a estar la tele? (gonna = going to)"]],
   nt:"Got it = entendido. Watch it outside = verlo afuera. How far = ¿a qué distancia?",
   npc:["Got it, soccer! And outside, on a sunny day like this? Great idea. So, how far is it from the outlet to the TV?","¡Entendido, soccer! ¿Y afuera, en un día de sol como hoy? Gran idea. Entonces, ¿a qué distancia está el enchufe del televisor?"],go:"far",opts:[
   O("Let me think...","Déjame pensar...")]},
  {id:"far",easy:[["What length of cable will you need?", "¿Qué largo de cable va a necesitar?"],["How long's the cord gotta be?", "¿Qué tan larga tiene que ser la extensión? (gotta = got to, tener que)"]],ask:["feet","In the U.S., we measure in feet. One foot is about thirty centimeters.","En EE. UU. se mide en pies (feet). Un pie mide unos 30 centímetros."],
   nt:"How far is it? = ¿A qué distancia está? En EE. UU. se usan pies (feet), no metros: 1 foot = unos 30 cm, así que 9 metros son unos 30 feet. Foot es singular y feet es plural.",
   npc:["Okay. From the outlet to the TV: how many feet is it?","Bien. Del enchufe al televisor: ¿cuántos pies son?"],hint:["It's about 9 meters from the outlet in the garage to the TV.","Son unos 9 metros desde el enchufe del garaje hasta el televisor."],opts:[
   O("About thirty feet.","Unos treinta pies.","ok",{go:"size"}),
   O("About nine meters. Sorry, I don't know in feet.","Unos nueve metros. Perdón, no sé cuánto es en pies.","ok",{go:"meters"}),
   O("I'm not sure. I didn't measure it.","No estoy seguro. No lo medí.","ok",{go:"steps"}),
   O("About thirty dollars.","Unos treinta dólares.","bad",{fb:["He asks about distance, not price. Feet is a measure of length.","Pregunta por la distancia, no por el precio. Feet es una medida de largo."]})]},
  {id:"meters",easy:[["Nine meters is equivalent to approximately thirty feet.", "Nueve metros equivalen aproximadamente a treinta pies."],["Nine meters? That's like thirty feet.", "¿Nueve metros? Eso es como treinta pies."]],
   nt:"No worries = no te preocupes. That's about = eso es más o menos. Times = por (multiplicar).",
   npc:["No worries! Nine meters... times three is about twenty-seven, so that's about thirty feet.","¡No te preocupes! Nueve metros... por tres son unos veintisiete, así que son unos treinta pies."],go:"size",opts:[
   O("Thirty feet. Okay, thanks!","Treinta pies. ¡Bien, gracias!")]},
  {id:"steps",easy:[["You can count your steps. One large step is approximately three feet.", "Puede contar sus pasos. Un paso grande mide aproximadamente tres pies."],["Just walk it. One big step's about three feet.", "Solo camínalo. Un paso grande son como tres pies."]],ask:["step","A step is when you move one foot forward to walk.","Step es un paso, cuando mueves un pie al caminar."],
   nt:"Trick = truco. Step = paso. Roughly = más o menos. Muy útil cuando no sabes la medida.",
   npc:["No problem. Here's a trick: one big step is roughly three feet. How many big steps is it from the outlet to the TV?","No hay problema. Un truco: un paso grande son más o menos tres pies. ¿Cuántos pasos grandes hay del enchufe al televisor?"],opts:[
   O("About ten big steps.","Unos diez pasos grandes.","ok",{go:"size"}),
   O("I have two feet.","Tengo dos pies.","bad",{fb:["Ha! Here feet is a measure. He asks how many steps from the outlet to the TV. Say: About ten big steps.","¡Ja! Aquí feet es una medida. Pregunta cuántos pasos hay del enchufe al televisor. Di: About ten big steps."]})]},
  {id:"size",easy:[["I recommend the 50-foot outdoor cord. It is designed to be safe in the sun and around water.", "Le recomiendo la extensión de exteriores de 50 pies. Está diseñada para ser segura al sol y cerca del agua."],["Grab the 50-footer for outside. It can handle the sun and the water.", "Llévate la de 50 pies para afuera. Aguanta el sol y el agua. (grab = agarrar, llevarse)"]],ask:["outdoor","Outdoor means for outside. An outdoor cord is thick and safe in the sun and on wet grass.","Outdoor significa para exteriores. La extensión outdoor es gruesa y segura al sol y en el pasto mojado."],
   nt:"About thirty feet = unos 30 pies. Get the 50-foot one = llévate la de 50 pies (50-foot va con guion y sin s). Just in case = por si acaso. Outdoor = para exteriores. Indoor = para interiores.",
   npc:["Then get the 50-foot one, just in case. And it's going outside, so you need an outdoor cord, not an indoor one. The outdoor one is $24.99.","Entonces llévate la de 50 pies, por si acaso. Y va afuera, así que necesitas una extensión para exteriores, no para interiores. La de exteriores cuesta $24.99."],opts:[
   O("Okay. I'll take the outdoor one.","Bueno. Me llevo la de exteriores.","ok",{go:"party"}),
   O("Is there a cheaper one?","¿Hay una más barata?","ok",{go:"indoor"}),
   O("What does “outdoor” mean?","¿Qué significa “outdoor”?","ok",{go:"outdoor"})]},
  {id:"outdoor",
   nt:"Thick = grueso. Wet grass = pasto mojado. Sprinklers = aspersores (los regadores del jardín). It's not worth it = no vale la pena.",
   npc:["Outdoor means for outside. It's thicker, and it's safe in the sun and on wet grass. An indoor cord is only for inside the house.","Outdoor significa para afuera. Es más gruesa y es segura al sol y en el pasto mojado. La de interiores es solo para dentro de la casa."],opts:[
   O("Got it. I'll take the outdoor one.","Entendido. Me llevo la de exteriores.","ok",{go:"party"}),
   O("Is the indoor one cheaper?","¿La de interiores es más barata?","ok",{go:"indoor"})]},
  {id:"indoor",easy:[["I would not recommend the indoor cord outside. Water and electricity are a dangerous combination.", "No le recomendaría la extensión de interiores afuera. El agua y la electricidad son una combinación peligrosa."],["The cheap one's a bad idea outside. Water plus power? No way.", "La barata es mala idea afuera. ¿Agua más corriente? Ni loco."]],ask:["sprinklers","Sprinklers spray water on the grass to water it.","Sprinklers son los aspersores que riegan el pasto."],
   nt:"Honestly = sinceramente. I wouldn't do that = yo no haría eso (un consejo amable). Turn on = se prenden. It's not worth it = no vale la pena.",
   npc:["The indoor one is $15.99. But honestly, I wouldn't do that. If the sprinklers turn on, water plus electricity... it's not worth it.","La de interiores cuesta $15.99. Pero sinceramente, yo no haría eso. Si se prenden los aspersores, agua más electricidad... no vale la pena."],opts:[
   O("You're right. Safety first. I'll take the outdoor one.","Tienes razón. La seguridad primero. Me llevo la de exteriores.","ok",{go:"party"}),
   O("I don't care. Give me the cheap one.","No me importa. Dame la barata.","rude",{go:"cheapnow"})]},
  {id:"cheapnow",
   nt:"Your call = tú decides. Keep it away from water = mantenla lejos del agua.",
   npc:["Okay... it's your call. Just keep it away from the water, please.","Bueno... tú decides. Solo mantenla lejos del agua, por favor."],opts:[
   O("Actually, you're right. I'll take the outdoor one.","En realidad, tienes razón. Me llevo la de exteriores.","ok",{go:"party"}),
   O("Okay, I will. Thanks.","Bueno, lo haré. Gracias.","ok",{go:"party"})]},
  {id:"party",easy:[["Will you have guests at your home to watch the game?", "¿Tendrá invitados en su casa para ver el partido?"],["So, having people over for the game?", "¿Y vas a invitar gente para el partido? (have people over = recibir gente en casa)"]],ask:["watch party","A watch party is when friends meet to watch a game or a show together.","Watch party es cuando los amigos se juntan a ver un partido o un programa."],
   nt:"So = entonces. Watch party = reunión para ver un partido juntos. We're having a barbecue = vamos a hacer una parrillada (have + comida/fiesta = organizar).",
   npc:["Cool. So, a big watch party for the game?","Genial. Entonces, ¿una gran reunión para ver el partido?"],opts:[
   O("Yes! We're having a barbecue. Would you like to come after work? You're invited.","¡Sí! Vamos a hacer una barbacoa. ¿Quieres venir después del trabajo? Estás invitado.","ok",{go:yes?"yes":"no"}),
   O("Yes, we're having a barbecue with some friends from the neighborhood.","Sí, vamos a hacer una barbacoa con unos amigos del barrio.","ok",{go:"fun"}),
   O("No, I'm going to watch it alone with the cats.","No, lo voy a ver solo con los gatos.","ok",{go:"cats"})]},
  {id:"fun",
   nt:"Sounds fun = suena divertido. Enjoy = disfruta. Burger = hamburguesa.",
   npc:["Sounds fun! Enjoy the game, and eat a burger for me.","¡Suena divertido! Disfruta el partido y cómete una hamburguesa por mí."],opts:[
   O("Ha! I will. Would you like to come too? You're invited.","¡Ja! Lo haré. ¿Quieres venir tú también? Estás invitado.","ok",{go:yes?"yes":"no"}),
   O("Thanks, I will!","¡Gracias, lo haré!","ok",{go:"pay"})]},
  {id:"cats",nt:"Best fans = los mejores hinchas. Quiet = callados.",
   npc:["Ha! Cats are the best fans. They never yell at the TV.","¡Ja! Los gatos son los mejores hinchas. Nunca le gritan al televisor."],go:"pay",opts:[
   O("That's true!","¡Es verdad!")]},
  {id:"no",easy:[["Thank you very much for the invitation, but unfortunately I can't attend. I'm working until nine this evening.", "Muchas gracias por la invitación, pero lamentablemente no puedo asistir. Trabajo hasta las nueve de la noche."],["Thanks, man, but I can't make it. I'm stuck here till nine.", "Gracias, pero no puedo ir. Estoy atrapado aquí hasta las nueve. (make it = lograr ir)"]],ask:["double shift","A double shift is when you work two shifts in one day, sixteen or twelve hours.","Double shift es un doble turno: trabajar dos turnos el mismo día."],
   nt:"Thanks for the invitation = gracias por la invitación. I'd love to, but... = me encantaría, pero... (la forma amable de decir que no). Double shift = doble turno.",
   npc:["Oh, thanks for the invitation! I'd love to, but I can't. "+why[0],"¡Ay, gracias por la invitación! Me encantaría, pero no puedo. "+why[1]],opts:[
   O("Oh, that's too bad. Maybe next time.","Ay, qué pena. Tal vez la próxima vez.","ok",{go:"next"}),
   O("Sorry, what does “double shift” mean?","Perdón, ¿qué significa “double shift”?","ok",{go:"shift"}),
   O("Okay. Bye.","Bueno. Chao.","rude",{go:"pay"})]},
  {id:"shift",nt:"Shift = turno de trabajo. Double = doble. Twelve hours = doce horas. Tough = duro, difícil.",
   npc:["A shift is your work time. Today I work two shifts, one after the other: twelve hours. It's tough, but it's good money.","Un turno es tu horario de trabajo. Hoy trabajo dos turnos, uno después del otro: doce horas. Es duro, pero pagan bien."],opts:[
   O("Wow, that's a long day. Maybe next time, then.","Uf, es un día largo. Tal vez la próxima vez, entonces.","ok",{go:"next"})]},
  {id:"next",nt:"For sure = seguro, claro que sí. Count me in = cuenta conmigo. Next time = la próxima vez.",
   npc:["For sure! Next time, count me in.","¡Claro que sí! La próxima vez, cuenta conmigo."],go:"pay",opts:[
   O("Great. I'll let you know.","Perfecto. Te aviso.")]},
  {id:"yes",easy:[["I would be happy to come. Could you give me your address?", "Con gusto iré. ¿Me podría dar su dirección?"],["Heck yeah, I'm in! Where do you live?", "¡Claro que sí, me apunto! ¿Dónde vives? (I'm in = me apunto)"]],ask:["I'd love to","“I'd love to” means “yes, I really want to.”","“I'd love to” significa “sí, me encantaría”."],
   nt:"I'd love to = me encantaría (I would love to). Off at six = salgo a las seis. What's the address? = ¿Cuál es la dirección? Para dar direcciones: on + calle, across from = enfrente de.",
   npc:["Really? Thanks! I'd love to. I get off at six. What's the address?","¿En serio? ¡Gracias! Me encantaría. Salgo a las seis. ¿Cuál es la dirección?"],opts:[
   O("It's on Main Street, across from the shopping center. The house in the middle.","Es en Main Street, enfrente del centro comercial. La casa del medio.","ok",{go:"bring"}),
   O("It's on Main Street. Do you want me to write it down for you?","Es en Main Street. ¿Quieres que te la escriba?","ok",{go:"write"}),
   O("It's at six.","Es a las seis.","bad",{fb:["He asks where, not when. The address is the street and the house.","Pregunta dónde, no cuándo. La dirección es la calle y la casa."]})]},
  {id:"write",nt:"Text me = mándame un mensaje de texto. Write it down = anotarlo. Here's my number = aquí está mi número.",
   npc:["Sure, or just text me. Here's my number. Send me the address and I'll be there.","Claro, o mándame un mensaje. Aquí está mi número. Mándame la dirección y ahí estaré."],go:"bring",opts:[
   O("Perfect. I'll text you.","Perfecto. Te mando un mensaje.")]},
  {id:"bring",easy:[["May I bring something to the party?", "¿Puedo llevar algo a la fiesta?"],["Want me to bring something?", "¿Quieres que lleve algo?"]],ask:["bring","Bring means to carry something with you when you come.","Bring significa traer algo cuando vienes."],
   nt:"That's close = queda cerca. Should I bring anything? = ¿Llevo algo? En EE. UU. es cortés preguntarlo. Just bring yourself = solo trae tu presencia (no traigas nada).",
   npc:["Oh, that's close! Should I bring anything?","¡Ah, queda cerca! ¿Llevo algo?"],opts:[
   O("Just bring yourself!","¡Solo trae tu presencia!","ok",{go:"see"}),
   O("Can you bring some chips?","¿Puedes traer unas papitas?","ok",{go:"chips"})]},
  {id:"chips",nt:"Chips = papitas fritas de bolsa. Salsa = salsa para mojar. See you at six = nos vemos a las seis.",
   npc:["Sure! I'll bring chips and salsa. See you around six!","¡Claro! Llevo papitas y salsa. ¡Nos vemos como a las seis!"],go:"pay",opts:[
   O("See you then!","¡Nos vemos!")]},
  {id:"see",nt:"Ha = ja. I'll be there = ahí estaré. Around six = como a las seis.",
   npc:["Ha! Okay, I'll be there around six. Thanks!","¡Ja! Bueno, estaré ahí como a las seis. ¡Gracias!"],go:"pay",opts:[
   O("See you then!","¡Nos vemos!")]},
  {id:"pay",easy:[["I can process your payment right here at the register.", "Puedo procesar su pago aquí mismo, en la caja."],["Come on over, I'll ring you up here.", "Ven, te cobro aquí."]],ask:["ring you up","“Ring you up” means to make you pay at the register.","“Ring you up” significa cobrarte en la caja."],
   nt:"Let's ring you up = te cobro (ring up = registrar en la caja). I can do it right here = lo puedo hacer aquí mismo.",
   npc:["Okay, let's ring you up. I can do it right here.","Bien, te cobro. Lo puedo hacer aquí mismo."],opts:[
   O("Great, thanks.","Perfecto, gracias.")]},
  ...shPay(24.99,"ethan").slice(1)]}}},

{id:"return",lv:2,who:["raj"],title:["Return something broken","Devolver algo que está roto"],idioms:["fritz","goodone"],
 keys:[["I'd like to return this.","Quisiera devolver esto."],["receipt","el recibo"],["store credit","crédito de la tienda"],["money back","la devolución del dinero"],["return policy","la política de devoluciones"],["Can you look it up?","¿Puede buscarlo (en el sistema)?"]],
 make(c){const I=rp([{en:"blender",es:"licuadora"},{en:"toaster",es:"tostadora"},{en:"hair dryer",es:"secadora de pelo"},{en:"coffee maker",es:"cafetera"},{en:"headphones",es:"audífonos",pl:1}]);
  const pl=I.pl,it=pl?"they":"it",It=shCap(it),its=pl?"they're":"it's",them=pl?"them":"it",this_=(pl?"these ":"this ")+I.en,esThis=(pl?"estos ":"esta ")+I.es;
  const P=rp([[pl?"won't turn on":"won't turn on",pl?"no prenden":"no prende"],[pl?"make a weird noise":"makes a weird noise",pl?"hacen un ruido raro":"hace un ruido raro"],[pl?"get very hot":"gets very hot",pl?"se calientan mucho":"se calienta mucho"]]);
  const lo=pl?"los":"la",listo=pl?"listos":"lista",d=rp([5,12,20,45]),late=d>30,rec=Math.random()<.5,dw=shNum(d),cr="$"+rp([29,39,49])+".99";
  const t=[
  {nt:"How can I help you? = ¿En qué te puedo ayudar? I'd like to... (I would like to) es la forma amable de pedir algo; “I want” suena brusco con un desconocido.",npc:[c.g[0]+" How can I help you?",c.g[1]+" ¿En qué te puedo ayudar?"],opts:[
   O("Hi. I'd like to return "+this_+".","Hola. Quisiera devolver "+esThis+"."),
   O(shCap(I.en)+". Money back. Now.",shCap(I.es)+". Mi dinero. Ya.","rude"),
   O("Hi. I'd like to buy "+(pl?"some ":"a ")+I.en+".","Hola. Quisiera comprar "+(pl?"unos ":"una ")+I.es+".","bad",{fb:["You already have "+(pl?"them":"one")+"! Say: I'd like to return "+this_+".","¡Ya "+lo+" tienes! Di: I'd like to return "+this_+" (quisiera devolver "+esThis+")."]})]},
  {nt:"What's wrong with it? = ¿Qué problema tiene? No pregunta qué es, sino qué le pasa. Won't turn on = no prende (won't = will not). On the fritz = fallando.",npc:["A return, okay. What's wrong with "+them+"?","Una devolución, bien. ¿Qué tiene de malo?"],opts:[
   O(It+" "+P[0]+". I think "+its+" on the fritz.",shCap(P[1])+". Creo que está"+(pl?"n":"")+" fallando."),
   O((pl?"They're ":"It's a ")+I.en+".","Es "+(pl?"unos ":"una ")+I.es+".","bad",{fb:["He knows what it is. “What's wrong with it?” asks what the problem is. Say: "+It+" "+P[0]+".","Él ya sabe qué es. “What's wrong with it?” pregunta cuál es el problema. Di: "+It+" "+P[0]+"."]}),
   O("Nothing. "+(pl?"They're":"It's")+" new.","Nada. Es nuev"+(pl?"os":"a")+".","bad",{fb:["“What's wrong with it?” means “¿Qué problema tiene?” Something is wrong! Tell him: "+It+" "+P[0]+".","“What's wrong with it?” significa “¿Qué problema tiene?”. ¡Algo falla! Dile: "+It+" "+P[0]+"."]})]},
  {nt:"When did you buy it? se responde con ago: twelve days ago = hace doce días. Ago va después del tiempo, al revés que “hace” en español.",npc:["Hmm, on the fritz already? When did you buy "+them+"?","Mmm, ¿ya está"+(pl?"n":"")+" fallando? ¿Cuándo "+lo+" compraste?"],hint:["You bought "+them+" "+d+" days ago.",shCap(lo)+" compraste hace "+d+" días."],opts:[
   O(shCap(dw)+" days ago.","Hace "+d+" días."),
   O("Next week.","La próxima semana.","bad",{fb:["Next week is the future. He asks when you bought it. Say: "+shCap(dw)+" days ago.","La próxima semana es futuro. Pregunta cuándo "+lo+" compraste. Di: "+shCap(dw)+" days ago."]}),
   O(shCap(dw)+" dollars.",d+" dólares.","bad",{fb:["That's a price. He asks when. Say: "+shCap(dw)+" days ago.","Eso es un precio. Pregunta cuándo. Di: "+shCap(dw)+" days ago."]})]}];
  t.push({nt:"Receipt = el recibo. Return policy = política de devoluciones: cuántos días tienes para devolver algo. Here it is = aquí está.",npc:late?["Hmm, "+dw+" days... Our return policy is thirty days, my friend. Do you have the receipt?","Mmm, "+d+" días... Nuestra política de devoluciones es de treinta días, amigo. ¿Tienes el recibo?"]
    :["No problem, you have thirty days. Do you have the receipt?","No hay problema, tienes treinta días. ¿Tienes el recibo?"],
   hint:rec?["The receipt is in your bag.","El recibo está en tu bolsa."]:["You threw the receipt away.","Botaste el recibo."],
   opts:rec?[O("Yes, here it is.","Sí, aquí está."),O("Yes, I have the box.","Sí, tengo la caja.","bad",{fb:["The box is not the receipt. A receipt is the paper from the cashier. Say: Yes, here it is.","La caja no es el recibo. Receipt es el papel de la caja registradora. Di: Yes, here it is."]}),
     O("I received it.","Lo recibí.","bad",{fb:["Receipt is a paper, not the verb “receive.” Say: Yes, here it is.","Receipt es un papel, no el verbo “receive”. Di: Yes, here it is."]})]
    :[O("Sorry, I don't have it. I threw it away.","Lo siento, no lo tengo. Lo boté."),O("Yes, here it is.","Sí, aquí está.","bad",{fb:["Look at the hint: you threw the receipt away. Say: Sorry, I don't have it.","Mira la pista: botaste el recibo. Di: Sorry, I don't have it."]}),
     O("I received it.","Lo recibí.","bad",{fb:["Receipt is a paper, not the verb “receive.” Say: Sorry, I don't have it.","Receipt es un papel, no el verbo “receive”. Di: Sorry, I don't have it."]})]});
  if(!late&&rec)t.push({nt:"Money back = que te devuelvan el dinero. Brand-new = nuevo, sin usar.",npc:["Perfect. Do you want your money back, or a new "+I.en+"?","Perfecto. ¿Quieres que te devuelva el dinero o "+(pl?"unos ":"una ")+I.es+" nuev"+(pl?"os":"a")+"?"],opts:[
   O("My money back, please.","Que me devuelva el dinero, por favor.","ok",{out:"good",re:["Done. The money goes back to your card. Have a good one!","Listo. El dinero vuelve a tu tarjeta. ¡Que te vaya bien!"]}),
   O("A new one, please.","Uno nuevo, por favor.","ok",{out:"good",re:["Here you go, a brand-new "+I.en+". Have a good one!","Aquí tienes, nuev"+(pl?"os":"a")+" de paquete. ¡Que te vaya bien!"]}),
   O("I want the receipt back.","Quiero que me devuelva el recibo.","bad",{fb:["Choose: your money back or a new "+I.en+".","Elige: tu dinero o "+(pl?"unos nuevos":"una nueva")+"."]})]});
  if(!late&&!rec)t.push({nt:"Store credit = crédito para comprar en la misma tienda; no es dinero. Can you look it up? = ¿Lo puede buscar (en el sistema)? Look up = buscar información.",npc:["Without a receipt, I can't give you cash back. I can give you store credit. Is that okay?","Sin recibo no te puedo devolver el dinero. Te puedo dar crédito de la tienda. ¿Está bien?"],opts:[
   O("Can you look it up? I paid with my card.","¿Puede buscarlo? Pagué con mi tarjeta.","ok",{out:"good",re:["Smart! Let me look... Yes, here it is. Your money goes back to your card. Have a good one!","¡Bien pensado! Déjame ver... Sí, aquí está. El dinero vuelve a tu tarjeta. ¡Que te vaya bien!"]}),
   O("That's fine. Thank you.","Está bien. Gracias.","ok",{out:"fair",re:["Okay. Here's your store credit: "+cr+". Have a good one!","Bien. Aquí tienes tu crédito de la tienda: "+cr+". ¡Que te vaya bien!"]}),
   O("No.","No.","ok",{out:"poor",re:["Sorry, my friend. That's the policy.","Lo siento, amigo. Esa es la política."]})]});
  if(late&&rec)t.push({nt:"Warranty = garantía. Fix = arreglar. A one-year warranty = una garantía de un año (one-year va con guion y sin s).",npc:["It's more than thirty days, so I can't give you your money back. But "+it+" "+(pl?"have":"has")+" a one-year warranty. Mark can fix "+them+".","Pasaron más de treinta días, así que no te puedo devolver el dinero. Pero tiene"+(pl?"n":"")+" un año de garantía. Mark "+lo+" puede arreglar."],opts:[
   O("Okay. Can Mark fix "+them+" this week?","Bueno. ¿Mark "+lo+" puede arreglar esta semana?","ok",{out:"good",re:["Sure! Mark, a "+I.en+" for you! It'll be ready on Friday. Have a good one!","¡Claro! ¡Mark, "+(pl?"unos ":"una ")+I.es+" para ti! Estará"+(pl?"n ":" ")+listo+" el viernes. ¡Que te vaya bien!"]}),
   O("Can I have store credit?","¿Me puede dar crédito de la tienda?","ok",{out:"fair",re:["Okay, okay, store credit, just this time: "+cr+".","Bueno, bueno, crédito de la tienda, solo esta vez: "+cr+"."]}),
   O("That's ridiculous! Give me my money!","¡Qué ridículo! ¡Deme mi dinero!","rude",{out:"poor",re:["No, my friend. Thirty days is the policy.","No, amigo. La política es de treinta días."]})]});
  if(late&&!rec)t.push({nt:"Take it back = aceptar la devolución. Thanks anyway = gracias de todos modos. Take a look = revisar.",npc:["More than thirty days and no receipt... My friend, I can't take "+them+" back. Sorry.","Más de treinta días y sin recibo... Amigo, no "+lo+" puedo recibir. Lo siento."],opts:[
   O("I understand. Can Mark take a look? Maybe he can fix "+them+".","Entiendo. ¿Mark "+lo+" puede revisar? Tal vez "+lo+" puede arreglar.","ok",{out:"good",re:["Good idea! Mark says it's a small part. Fifteen dollars, ready tomorrow.","¡Buena idea! Mark dice que es una pieza pequeña. Quince dólares, listo mañana."]}),
   O("Okay. Thanks anyway.","Bueno. Gracias de todos modos.","ok",{out:"fair",re:["Sorry, my friend. Have a good one.","Lo siento, amigo. Que te vaya bien."]}),
   O("This store is terrible!","¡Esta tienda es terrible!","rude",{out:"poor",re:["Hmm. Then maybe try the store online, my friend.","Mmm. Entonces quizás pruebes la tienda en línea, amigo."]})]});
  return{task:["Your "+I.en+" "+P[0]+". Return "+them+" to the store.",(pl?"Tus ":"Tu ")+I.es+" "+P[1]+". Devuélve"+lo+" a la tienda."],turns:t}}},
{id:"phone",lv:2,who:["ethan"],title:["Fix a cracked phone screen","Arreglar la pantalla rota del celular"],idioms:["running"],
 keys:[["My screen is cracked.","Mi pantalla está rota (rajada)."],["I dropped it.","Se me cayó."],["replace the screen","cambiar la pantalla"],["back up your photos","guardar una copia de tus fotos"]],
 make(c){const H=rp([["I dropped it on the floor.","Se me cayó al piso."],["It fell out of my pocket in the street.","Se me cayó del bolsillo en la calle."],["My cat knocked it off the table.","Mi gato lo tiró de la mesa."]]);
  const pr=rp(["$89","$109","$129"]),W=rp([["two hours","dos horas","at five","a las cinco"],["one day","un día","tomorrow","mañana"],["three hours","tres horas","at six","a las seis"]]);
  return{task:["You dropped your phone and the screen is cracked. Ask Ethan to fix it.","Se te cayó el celular y la pantalla se rajó. Pídele a Ethan que lo arregle."],turns:[
  {nt:"What's up? = ¿Qué pasa? / ¿Qué tal? Es informal. Ethan quiere saber qué necesitas. Cracked = rajado, con grietas.",npc:[c.g[0]+" What's up?",c.g[1]+" ¿Qué pasa?"],opts:[
   O("Hi. My phone screen is cracked.","Hola. La pantalla de mi celular está rajada."),
   O("Fix my phone.","Arregla mi celular.","rude"),
   O("Hi. My phone screen is crashed.","Hola. La pantalla de mi celular está “crasheada”.","bad",{fb:["Almost! A program or a car crashes. Broken glass is cracked. Say: My phone screen is cracked.","¡Casi! Crash se usa para un programa que se cuelga o un choque de carro. El vidrio roto está cracked. Di: My phone screen is cracked."]})]},
  {nt:"What happened? = ¿Qué pasó? Responde en pasado: I dropped it (se me cayó), it fell (se cayó), my cat knocked it off (mi gato lo tiró).",npc:["Oh no! What happened?","¡Ay, no! ¿Qué pasó?"],opts:[
   O(H[0],H[1]),
   O("I drop it.","Lo dejo caer.","bad",{fb:["It already happened, so use the past: I dropped it.","Ya pasó, así que usa el pasado: I dropped it (se me cayó)."]})]},
  {nt:"Replace = cambiar por uno nuevo. It takes two hours = demora dos horas: take + tiempo = demorar. Leave it here = dejarlo aquí.",npc:["I can replace the screen. It's "+pr+", and it takes "+W[0]+".","Puedo cambiar la pantalla. Cuesta "+pr+" y demora "+W[1]+"."],opts:[
   O("Okay. Do I need to leave it here?","Bueno. ¿Tengo que dejarlo aquí?"),
   O("That's too much. Do it for free.","Es demasiado. Hazlo gratis.","rude"),
   O(shCap(W[0])+" ago?","¿Hace "+W[1]+"?","bad",{fb:["Not ago. It takes "+W[0]+": that's the time for the repair. Ask: Do I need to leave it here?","No es “hace”. Demora "+W[1]+": es el tiempo del arreglo. Pregunta: Do I need to leave it here?"]})]},
  {nt:"Back up = hacer una copia de seguridad. Have you backed up...? = ¿Ya guardaste una copia...? Responde Yes, I have o No, I haven't.",npc:["Yes. Have you backed up your photos?","Sí. ¿Guardaste una copia de tus fotos?"],opts:[
   O("No, I haven't. Can you help me?","No. ¿Me puedes ayudar?"),
   O("Yes, my photos are in the back.","Sí, mis fotos están atrás.","bad",{fb:["To back up means to save a copy. Say: No, I haven't. Can you help me?","Back up significa guardar una copia. Di: No, I haven't. Can you help me?"]})]},
  {nt:"Up and running = funcionando otra vez. It'll = it will. Come back at five = vuelve a las cinco.",npc:["Sure, I'll back them up first. Come back "+W[2]+", and it'll be up and running.","Claro, primero guardo una copia. Vuelve "+W[3]+" y estará funcionando."],opts:[
   O("Up and running? Great! See you "+W[2]+".","¿Funcionando? ¡Genial! Nos vemos "+W[3]+".","ok",{out:"good",re:["See you! Oh, and get a phone case. Seriously.","¡Nos vemos! Ah, y cómprate un estuche. En serio."]}),
   O("Running? I don't run.","¿Correr? Yo no corro.","bad",{fb:["“Up and running” means working again. It's not about running!","“Up and running” significa funcionando otra vez. ¡No es correr!"]})]}]}}},
{id:"washer",lv:2,who:["mark"],title:["A noisy appliance at home","Un electrodoméstico de casa hace ruido"],idioms:["lastlegs"],
 keys:[["It's making a strange noise.","Está haciendo un ruido raro."],["How old is it?","¿Cuántos años tiene?"],["take a look","revisar, echar un vistazo"],["Thursday works for me.","El jueves me queda bien."],["service call","la visita del técnico"]],
 make(c){const A=rp([["washing machine","lavadora"],["dryer","secadora"],["refrigerator","refrigerador"],["dishwasher","lavaplatos"]]);
  const N=rp([["a loud banging noise","un ruido fuerte, como golpes"],["a buzzing noise","un zumbido"],["a squeaking noise","un chirrido"]]);
  const y=rp([9,12,15]),D=rp([["Thursday morning","el jueves en la mañana"],["Saturday afternoon","el sábado en la tarde"],["Tuesday evening","el martes en la noche"]]),fee=rp(["$60","$75"]);
  const free=Math.random()<.5;
  return{task:["Your "+A[0]+" is making "+N[0]+". Ask Mark to come and look at it.","Tu "+A[1]+" hace "+N[1]+". Pídele a Mark que venga a revisar."],turns:[
  {nt:"What can I do for you? = ¿Qué puedo hacer por ti? Las máquinas make a noise (hacen ruido): con noise se usa make, no do.",npc:[c.g[0]+" What can I do for you?",c.g[1]+" ¿Qué puedo hacer por ti?"],opts:[
   O("Hi, Mark. My "+A[0]+" is making "+N[0]+".","Hola, Mark. Mi "+A[1]+" hace "+N[1]+"."),
   O("Mark, come and fix my "+A[0]+" now.","Mark, ven a arreglar mi "+A[1]+" ahora.","rude"),
   O("Hi, Mark. My "+A[0]+" is doing "+N[0]+".","Hola, Mark. Mi "+A[1]+" hace "+N[1]+".","bad",{fb:["In English, a machine makes a noise, not does a noise. Say: It's making "+N[0]+".","En inglés el ruido se “make”, no se “do”: make a noise. Di: It's making "+N[0]+"."]})]},
  {nt:"How old is it? = ¿Cuántos años tiene? Se usa igual para personas y cosas. Responde con It's ... years old.",npc:["Hmm. How old is it?","Mmm. ¿Cuántos años tiene?"],hint:["It's "+y+" years old.","Tiene "+y+" años."],opts:[
   O("It's about "+shNum(y)+" years old.","Tiene como "+y+" años."),
   O("I'm forty-two.","Tengo cuarenta y dos.","bad",{fb:["He asks about the "+A[0]+", not about you. Say: It's about "+shNum(y)+" years old.","Pregunta por tu "+A[1]+", no por ti. Di: It's about "+shNum(y)+" years old."]})]},
  {nt:"On its last legs = en las últimas. Take a look = revisar. Are you free on...? = ¿estás libre el...? Works for me = me queda bien (no habla de trabajo).",npc:[shCap(shNum(y))+" years? It might be on its last legs. I can come and take a look. Are you free on "+D[0]+"?","¿"+y+" años? Puede estar en las últimas. Puedo ir a revisar. ¿Estás libre "+D[1]+"?"],
   hint:free?["You are free that day.","Ese día estás libre."]:["You work that day. Saturday morning is good for you.","Ese día trabajas. El sábado en la mañana te queda bien."],opts:[
   free?O(D[0]+" works for me.",shCap(D[1])+" me queda bien."):O("Sorry, I work that day. Is Saturday morning okay?","Lo siento, ese día trabajo. ¿El sábado en la mañana está bien?"),
   free?O("Sorry, I work that day.","Lo siento, ese día trabajo.","bad",{fb:["Look at the hint: you are free that day. Say: "+D[0]+" works for me.","Mira la pista: ese día estás libre. Di: "+D[0]+" works for me."]}):O(D[0]+" works for me.",shCap(D[1])+" me queda bien.","bad",{fb:["Look at the hint: you work that day. Ask for Saturday morning.","Mira la pista: ese día trabajas. Pide el sábado en la mañana."]}),
   O("Yes, I have two legs.","Sí, tengo dos piernas.","bad",{fb:["“On its last legs” means very old and almost dead. It's about the machine, not your legs!","“On its last legs” significa muy viejo, a punto de morir. ¡Habla de la máquina, no de tus piernas!"]})]},
  {nt:"Service call = la visita del técnico a tu casa; no es una llamada. On sale = en oferta. Sounds good = me parece bien.",npc:["Great. The service call is "+fee+". If I can't fix it, Raj has new ones on sale.","Perfecto. La visita cuesta "+fee+". Si no tiene arreglo, Raj tiene modelos nuevos en oferta."],opts:[
   O("Sounds good. See you then!","Me parece bien. ¡Nos vemos!","ok",{out:"good",re:["See you! Hey, what do you call a fake noodle? An impasta! Ha!","¡Nos vemos! Oye, ¿cómo se llama un fideo falso? ¡Un impasta! (juego de palabras con impostor) ¡Ja!"]}),
   O("Can you do it for free? We're neighbors.","¿Lo puedes hacer gratis? Somos vecinos.","ok",{out:"fair",re:["Ha! Okay, neighbor, half price. But you bring the coffee.","¡Ja! Bueno, vecino, a mitad de precio. Pero tú pones el café."]}),
   O("No, thanks. I don't need a call.","No, gracias. No necesito una llamada.","bad",{fb:["A service call is not a phone call. It's the visit of the repair person to your home. Say: Sounds good. See you then!","Service call no es una llamada: es la visita del técnico a tu casa. Di: Sounds good. See you then!"]})]}]}}},
{id:"laptop",lv:2,who:["ethan"],title:["Choose a laptop for work","Elegir una laptop para el trabajo"],idioms:["bells","goodcall"],
 keys:[["What's your budget?","¿Cuál es tu presupuesto?"],["I need it for...","La necesito para..."],["the cheaper one","la más barata"],["set it up","configurarla"]],
 make(c){const U=rp([["emails and video calls","correos y videollamadas"],["spreadsheets for the warehouse","hojas de cálculo para el almacén"],["watching movies and paying bills","ver películas y pagar cuentas"]]);
  const B=rp([500,600,700]);
  return{task:["You need a laptop for "+U[0]+". You have about $"+B+".","Necesitas una laptop para "+U[1]+". Tienes como $"+B+"."],turns:[
  {nt:"Look for = buscar. Laptop = computadora portátil. Lap es el regazo (la parte de arriba de las piernas cuando estás sentado): por eso se llama laptop.",npc:[c.g[0]+" What are you looking for today?",c.g[1]+" ¿Qué buscas hoy?"],opts:[
   O("I need a laptop for work.","Necesito una laptop para el trabajo."),
   O("I need a lap.","Necesito un regazo.","bad",{fb:["A lap is a part of your body! Say: I need a laptop.","¡Lap es el regazo! Di: I need a laptop."]})]},
  {nt:"What do you need it for? = ¿Para qué la necesitas? En inglés el “for” va al final de la pregunta. Responde con For + lo que vas a hacer.",npc:["Cool, cool. What do you need it for?","Bien, bien. ¿Para qué la necesitas?"],opts:[
   O("For "+U[0]+".","Para "+U[1]+"."),
   O("For the kitchen table.","Para la mesa de la cocina.","bad",{fb:["He asks what you will do with it. Say: For "+U[0]+".","Pregunta qué vas a hacer con ella. Di: For "+U[0]+"."]})]},
  {nt:"Budget = presupuesto: cuánto dinero quieres gastar. Responde con una cantidad: About 600 dollars.",npc:["And what's your budget?","¿Y cuál es tu presupuesto?"],opts:[
   O("About "+B+" dollars.","Como "+B+" dólares."),
   O("Yes, I have a budget.","Sí, tengo presupuesto.","bad",{fb:["He asks how much money you want to spend. Say: About "+B+" dollars.","Pregunta cuánto dinero quieres gastar. Di: About "+B+" dollars."]})]},
  {nt:"Bells and whistles = funciones extra que no necesitas. The works = de todo, el paquete completo. The cheaper one = la más barata (de las dos).",npc:["Okay. This one is $899. It has all the bells and whistles: touch screen, gaming card, the works. This one is $449. It's simple, but it's great for "+U[0]+".","Bien. Esta cuesta $899. Tiene todos los lujos: pantalla táctil, tarjeta para juegos, de todo. Esta cuesta $449. Es simple, pero es perfecta para "+U[1]+"."],opts:[
   O("I don't need the bells and whistles. I'll take the cheaper one.","No necesito los lujos. Me llevo la más barata."),
   O("The expensive one is stupid.","La cara es estúpida.","rude"),
   O("I want the bells. Where are the bells?","Quiero las campanas. ¿Dónde están las campanas?","bad",{fb:["“Bells and whistles” means extra features. There are no real bells!","“Bells and whistles” significa funciones extra. ¡No hay campanas de verdad!"]})]},
  {nt:"Good call = buena decisión. Set it up = configurarla y dejarla lista para usar.",npc:["Good call. For "+U[0]+", this one is perfect. Do you want me to set it up for you?","Buena decisión. Para "+U[1]+", esta es perfecta. ¿Quieres que te la configure?"],opts:[
   O("Yes, please. Thank you, Ethan!","Sí, por favor. ¡Gracias, Ethan!","ok",{out:"good",re:["No problem! Give me twenty minutes. That's actually a really cool laptop.","¡No hay problema! Dame veinte minutos. La verdad es una laptop muy buena."]}),
   O("No, thanks. I can do it at home.","No, gracias. Lo puedo hacer en casa.","ok",{out:"good",re:["Sure! Call me if you get stuck.","¡Claro! Llámame si te trabas."]}),
   O("Call? Who is calling?","¿Llamar? ¿Quién llama?","bad",{fb:["“Good call” means good decision. Nobody is calling!","“Good call” significa buena decisión. ¡Nadie está llamando!"]})]}]}}},
/* ---------- Level 3 ---------- */
{id:"fridge",lv:3,who:["raj"],title:["Bargain for a new refrigerator","Regatear un refrigerador nuevo"],idioms:["steal","bank","halfway"],
 keys:[["That's a little expensive.","Es un poco caro."],["I saw it online for...","Lo vi en internet a..."],["free delivery","entrega gratis"],["That's my best price.","Es mi mejor precio."],["Deal!","¡Trato hecho!"]],
 make(c){const L=rp([1200,1300,1400]),a=L-100,on=L-200,b=L-150,m=L-175,fmt=n=>"$"+n.toLocaleString("en-US");
  return{task:["Your refrigerator is dead. Buy a new one, but pay as little as you can.","Tu refrigerador murió. Compra uno nuevo, pero paga lo menos posible."],turns:[
  {nt:"It's a steal = es una ganga (no tiene que ver con robar). Break the bank = costar demasiado, dejarte sin dinero.",npc:[c.g[0]+" Looking at refrigerators? This one is only "+fmt(L)+" today. It's a steal!",c.g[1]+" ¿Buscas refrigeradores? Este cuesta solo "+fmt(L)+" hoy. ¡Es una ganga!"],opts:[
   O("It's nice, but "+fmt(L)+" will break the bank.","Es bonito, pero "+fmt(L)+" me va a arruinar."),
   O("Then I'll steal it!","¡Entonces lo robo!","bad",{fb:["“It's a steal” means it's very cheap. Don't steal it! Say it's too expensive for you.","“It's a steal” significa que es muy barato. ¡No lo robes! Di que es muy caro para ti."]}),
   O("That's a rip-off!","¡Eso es un robo!","rude")]},
  {nt:"For you, my friend = para ti, amigo: un truco de vendedor para que sientas que es un precio especial. Online = en internet.",npc:["Okay, okay. For you, my friend, "+fmt(a)+".","Bueno, bueno. Para ti, amigo, "+fmt(a)+"."],opts:[
   O("I saw it online for "+fmt(on)+".","Lo vi en internet a "+fmt(on)+"."),
   O("Okay, I'll take it.","Bueno, me lo llevo.","ok",{out:"fair",re:["Deal! "+fmt(a)+", and the delivery is only $80.","¡Trato hecho! "+fmt(a)+", y la entrega cuesta solo $80."]}),
   O("No. Five hundred dollars.","No. Quinientos dólares.","bad",{fb:["That's too low. Raj will say no. Tell him a better price you saw: online.","Es muy poco. Raj dirá que no. Dile un precio mejor que viste: en internet."]})]},
  {nt:"That's my best price = no puedo bajar más. Meet me halfway = lleguemos a un punto medio. Delivery = entrega a domicilio.",npc:["Online? Hmm... but online they don't install it, and they don't take the old one. "+fmt(b)+". That's my best price.","¿En internet? Mmm... pero en internet no lo instalan ni se llevan el viejo. "+fmt(b)+". Es mi mejor precio."],opts:[
   O("Can you meet me halfway? "+fmt(m)+" with free delivery.","¿Llegamos a un punto medio? "+fmt(m)+" con entrega gratis.","ok",{out:"good",re:["You drive a hard bargain, my friend! Deal. Free delivery on Saturday.","¡Negocias duro, amigo! Trato hecho. Entrega gratis el sábado."]}),
   O("Okay. "+fmt(b)+".","Bueno. "+fmt(b)+".","ok",{out:"fair",re:["Deal! "+fmt(b)+". Delivery is $50.","¡Trato hecho! "+fmt(b)+". La entrega cuesta $50."]}),
   O("Then I'll buy it online. Goodbye!","Entonces lo compro en internet. ¡Adiós!","ok",{out:"poor",re:["Wait, my friend... Okay. Good luck with the installation!","Espera, amigo... Bueno. ¡Suerte con la instalación!"]})]}]}}},
{id:"warranty",lv:3,who:["raj"],title:["Say no to the extended warranty","Decir que no a la garantía extendida"],idioms:["pass","fineprint"],
 keys:[["extended warranty","la garantía extendida"],["Thanks, but I'll pass.","Gracias, pero paso."],["It's covered.","Está cubierto."],["I'll think about it.","Lo voy a pensar."]],
 make(c){const X=rp([["TV","televisor","$499","$89"],["laptop","laptop","$649","$129"],["microwave","microondas","$139","$39"]]);
  return{task:["You are buying a "+X[0]+" for "+X[2]+". You don't want to pay more.","Estás comprando un "+X[1]+" por "+X[2]+". No quieres pagar más."],turns:[
  {nt:"Extended warranty = garantía extendida, se paga aparte. I'll pass = paso, no gracias: la forma amable de decir que no.",npc:[c.g[0]+" Great choice! Now, do you want the extended warranty? Only "+X[3]+" for three years.",c.g[1]+" ¡Buena elección! Ahora, ¿quieres la garantía extendida? Solo "+X[3]+" por tres años."],opts:[
   O("Thanks, but I'll pass.","Gracias, pero paso."),
   O("No. Stop selling me things.","No. Deja de venderme cosas.","rude"),
   O("I'll pass the warranty to my wife.","Le paso la garantía a mi esposa.","bad",{fb:["“I'll pass” is a polite “no, thank you.” Say: Thanks, but I'll pass.","“I'll pass” es un “no, gracias” amable. Di: Thanks, but I'll pass."]})]},
  {nt:"If it breaks, you pay = si se malogra, tú pagas. If habla de algo que podría pasar; ahora no está roto.",npc:["Are you sure? If it breaks, you pay for the repair!","¿Seguro? ¡Si se malogra, tú pagas el arreglo!"],opts:[
   O("It already has a one-year warranty, right?","Ya tiene un año de garantía, ¿verdad?"),
   O("Yes. Can you repair it now?","Sí. ¿Lo puede arreglar ahora?","bad",{fb:["It isn't broken! “If it breaks” talks about the future: maybe one day. Ask: It already has a one-year warranty, right?","¡No está roto! “If it breaks” habla del futuro: si algún día se malogra. Pregunta: It already has a one-year warranty, right?"]})]},
  {nt:"The fine print = la letra chica del contrato. Covered = cubierto por la garantía. I'll think about it = lo voy a pensar.",npc:["Yes, one year from the factory. But read the fine print! Accidents are not covered.","Sí, un año de fábrica. ¡Pero lee la letra chica! Los accidentes no están cubiertos."],opts:[
   O("Okay. I'll read the fine print at home and think about it.","Bueno. Leeré la letra chica en casa y lo pensaré.","ok",{out:"good",re:["Smart. You have thirty days to add it. Have a good one!","Bien pensado. Tienes treinta días para agregarla. ¡Que te vaya bien!"]}),
   O("Okay, okay, I'll buy it.","Bueno, bueno, la compro.","ok",{out:"fair",re:["Excellent! That's "+X[3]+" more. You won't regret it!","¡Excelente! Son "+X[3]+" más. ¡No te vas a arrepentir!"]}),
   O("Fine print? Is it a printer?","¿Fine print? ¿Es una impresora?","bad",{fb:["“The fine print” is the small text in a contract, with the important details.","“The fine print” es la letra pequeña de un contrato, con los detalles importantes."]})]}]}}},
{id:"lemon",lv:3,who:["mark"],title:["The TV broke for the third time","El televisor se malogró por tercera vez"],idioms:["lemon","straw"],
 keys:[["This is the third time.","Es la tercera vez."],["Can I get a new one?","¿Me pueden dar uno nuevo?"],["a refund","un reembolso"],["a different brand","otra marca"]],
 make(c){const F=rp([["The screen goes black","La pantalla se pone negra"],["There's no sound","No tiene sonido"],["It turns off by itself","Se apaga solo"]]);
  return{task:["You bought a TV two months ago. It's broken again, for the third time.","Compraste un televisor hace dos meses. Se malogró otra vez, por tercera vez."],turns:[
  {nt:"You're back = volviste. Again = otra vez. “The TV again?” = ¿Otra vez el televisor?",npc:[c.g[0]+" Oh, you're back. The TV again?",c.g[1]+" Ah, volviste. ¿Otra vez el televisor?"],opts:[
   O("Yes. "+F[0]+" again. This is the third time.","Sí. "+F[1]+" otra vez. Es la tercera vez."),
   O("No, it's the same TV.","No, es el mismo televisor.","bad",{fb:["“The TV again?” means “¿Otra vez el televisor?” Yes, it's the same problem. Say: Yes. "+F[0]+" again.","“The TV again?” significa “¿Otra vez el televisor?”. Sí, es el mismo problema. Di: Yes. "+F[0]+" again."]})]},
  {nt:"A lemon = un producto que salió malo y falla una y otra vez (sobre todo carros y aparatos). Man! = ¡caramba! (exclamación informal).",npc:["The third time? Man, that TV is a lemon.","¿La tercera vez? Caramba, ese televisor salió malo."],opts:[
   O("A lemon? You mean it's a bad TV?","¿Un limón? ¿Quieres decir que es un mal televisor?"),
   O("No, it's not a fruit. It's a TV.","No, no es una fruta. Es un televisor.","bad",{fb:["“A lemon” is a product with problems again and again. Ask him what he means.","“A lemon” es un producto que falla una y otra vez. Pregúntale qué quiere decir."]})]},
  {nt:"Let me get Raj = voy a llamar a Raj. Get a alguien = ir a buscarlo y traerlo.",npc:["Exactly. Some TVs come out of the factory bad. Let me get Raj.","Exacto. Algunos televisores salen malos de fábrica. Voy a llamar a Raj."],opts:[
   O("Thank you, Mark.","Gracias, Mark."),
   O("No, thank you. I'll fix it.","No, gracias. Yo lo arreglo.","bad",{fb:["It broke three times. You need help. Say: Thank you, Mark.","Se malogró tres veces. Necesitas ayuda. Di: Thank you, Mark."]})]},
  {by:"raj",nt:"The last straw = la gota que rebalsó el vaso. Can I get a new one? = ¿Me pueden dar uno nuevo? Get = recibir, conseguir.",npc:["Hello, my friend. Mark told me. What can I do for you?","Hola, amigo. Mark me contó. ¿Qué puedo hacer por ti?"],opts:[
   O("It's the third repair. That's the last straw. Can I get a new one?","Es el tercer arreglo. Es la gota que rebalsó el vaso. ¿Me pueden dar uno nuevo?"),
   O("Your TVs are garbage!","¡Sus televisores son basura!","rude"),
   O("I want to repair it a fourth time.","Quiero arreglarlo una cuarta vez.","bad",{fb:["Three times is enough! Ask for a new one.","¡Tres veces es suficiente! Pide uno nuevo."]})]},
  {by:"raj",nt:"Money back = devolución del dinero (también: a refund). A different brand = otra marca.",npc:["I understand. I can give you a new TV, or your money back.","Entiendo. Te puedo dar un televisor nuevo o devolverte el dinero."],opts:[
   O("A new one, please, from a different brand.","Uno nuevo, por favor, de otra marca.","ok",{out:"good",re:["Of course. This one is better, and I'll give you the same price. Sorry, my friend.","Por supuesto. Este es mejor, y te lo dejo al mismo precio. Disculpa, amigo."]}),
   O("My money back, please.","Que me devuelva el dinero, por favor.","ok",{out:"good",re:["No problem. The money will be back on your card in three days.","No hay problema. El dinero volverá a tu tarjeta en tres días."]}),
   O("A lemon, please.","Un limón, por favor.","bad",{fb:["Ha! You don't want another lemon. Choose a new TV or your money back.","¡Ja! No quieres otro producto malo. Elige un televisor nuevo o tu dinero."]})]}]}}},
{id:"wifi",lv:3,who:["ethan"],title:["Fix the WiFi on the phone","Arreglar el WiFi por teléfono"],idioms:["bear","lifesaver"],
 keys:[["My WiFi isn't working.","Mi WiFi no funciona."],["router","el router (módem)"],["unplug / plug it back in","desenchufar / volver a enchufar"],["You're all set.","Todo listo."]],
 make(c){const Lc=rp([["red","roja"],["orange","naranja"]]);
  return{task:["Your WiFi isn't working. You call the store, and Ethan answers.","Tu WiFi no funciona. Llamas a la tienda y contesta Ethan."],turns:[
  {nt:"Al teléfono se dice This is Ethan (habla Ethan), no “I am Ethan”. Isn't working = no funciona. Ojo: “no anda” no se traduce con walk.",npc:["Patel Electronics, this is Ethan. How can I help you?","Patel Electronics, habla Ethan. ¿En qué te puedo ayudar?"],opts:[
   O("Hi, Ethan. My WiFi isn't working.","Hola, Ethan. Mi WiFi no funciona."),
   O("Hi, Ethan. My WiFi doesn't walk.","Hola, Ethan. Mi WiFi no anda.","bad",{fb:["In Spanish “no anda” works, but in English walk is only for people. Say: My WiFi isn't working.","En español “no anda” sirve, pero en inglés walk es solo caminar. Di: My WiFi isn't working."]})]},
  {nt:"Bear with me = tenme paciencia (no tiene que ver con osos). Blinking = parpadeando.",npc:["Okay, bear with me. I'm opening your account... Is there a light on the router? What color is it?","Bien, tenme paciencia. Estoy abriendo tu cuenta... ¿Hay una luz en el router? ¿De qué color es?"],hint:["The light on the router is "+Lc[0]+", and it's blinking.","La luz del router es "+Lc[1]+" y parpadea."],opts:[
   O("It's "+Lc[0]+", and it's blinking.","Es "+Lc[1]+" y está parpadeando."),
   O("A bear? Where?","¿Un oso? ¿Dónde?","bad",{fb:["“Bear with me” means: be patient, wait a moment. No bears here!","“Bear with me” significa: ten paciencia, espera un momento. ¡Aquí no hay osos!"]})]},
  {nt:"Unplug = desenchufar. Plug it back in = volver a enchufarlo; back = de vuelta. Done = listo.",npc:["Okay. Unplug the router, wait thirty seconds, and plug it back in.","Bien. Desenchufa el router, espera treinta segundos y vuelve a enchufarlo."],opts:[
   O("Okay... Done. Now the light is green.","Bueno... Listo. Ahora la luz está verde."),
   O("Okay. I'm unplugging the refrigerator.","Bueno. Estoy desenchufando el refrigerador.","bad",{fb:["Not the refrigerator! Unplug the router.","¡El refrigerador no! Desenchufa el router."]})]},
  {nt:"Password = contraseña. Symbol = un signo como ! o #. How about...? = ¿qué tal...? para proponer algo.",npc:["Awesome! Now let's change your password. Use a long one, with numbers and a symbol.","¡Genial! Ahora cambiemos tu contraseña. Usa una larga, con números y un símbolo."],opts:[
   O("How about Blue-Cats-2026, with an exclamation point?","¿Qué tal Blue-Cats-2026, con un signo de exclamación?"),
   O("My password is one, two, three, four.","Mi contraseña es uno, dos, tres, cuatro.","bad",{fb:["That's too easy! Use a long password with numbers and a symbol.","¡Es muy fácil! Usa una contraseña larga con números y un símbolo."]}),
   O("Just do it. I'm busy.","Hazlo tú. Estoy ocupado.","rude")]},
  {nt:"You're all set = todo listo. You're a lifesaver = me salvaste (me ayudaste muchísimo).",npc:["Perfect. You're all set!","Perfecto. ¡Todo listo!"],opts:[
   O("Thanks, Ethan. You're a lifesaver!","Gracias, Ethan. ¡Me salvaste!","ok",{out:"good",re:["Ha, no problem! That's actually a really cool password.","¡Ja, no hay problema! La verdad es una contraseña muy buena."]}),
   O("You're all set too.","Tú también estás listo.","bad",{fb:["“You're all set” means everything is ready. Just say thank you!","“You're all set” significa todo está listo. ¡Solo da las gracias!"]})]}]}}}];

/* ---------- v3.44: nine more long conversations for Patel Electronics (same style as "The big game") ---------- */
const SH_TEN=[
/* 2 ---------- a birthday gift (long version) ---------- */
{id:"gift",lv:2,who:["raj"],cast:["raj"],help:1,title:["A birthday gift for your partner","Un regalo de cumpleaños para tu pareja"],
 sum:["Your partner's birthday is on Saturday. Tell Raj about your partner, bargain a little, and plan the big day. Raj loves a good deal... and a good story.","El cumpleaños de tu pareja es el sábado. Cuéntale a Raj cómo es tu pareja, regatea un poco y planea el gran día. A Raj le encanta un buen trato... y una buena historia."],idioms:["throwin","giftrec","noobject","bells"],
 keys:[["What brings you in today?","¿Qué te trae por aquí hoy?"],["I'm looking for a gift for...","Busco un regalo para..."],["What does your partner like?","¿Qué le gusta a tu pareja?"],["It's over my budget.","Se pasa de mi presupuesto."],["Can you gift-wrap it?","¿Me lo puede envolver para regalo?"],["We're going to...","Vamos a..."]],
 make(c){return{task:["Your partner's birthday is on Saturday. Find a nice gift. You have about $150. Tell Raj about your partner, and talk about your plans for Saturday.","El cumpleaños de tu pareja es el sábado. Busca un buen regalo. Tienes unos $150. Cuéntale a Raj cómo es y conversen sobre los planes del sábado."],turns:[
  {easy:[["Welcome. What can I help you find today?","Bienvenido. ¿Qué le puedo ayudar a encontrar hoy?"],["Hey, my friend! What brings you in today?","¡Hola, amigo! ¿Qué te trae por aquí hoy?"]],ask:["What brings you in?","What brings you in? = Why did you come to the store today?","What brings you in? = ¿Qué lo trae por aquí?, ¿por qué vino hoy?"],
   nt:"What brings you in? = ¿qué te trae por aquí? Look for = buscar (siempre con for). Just looking = solo estoy mirando. Birthday = cumpleaños.",
   npc:[c.g[0]+" What brings you in today?",c.g[1]+" ¿Qué te trae por aquí hoy?"],opts:[
   O("I'm looking for a birthday gift for my partner.","Busco un regalo de cumpleaños para mi pareja.","ok",{go:"likes"}),
   O("I'm just looking, thanks.","Solo estoy mirando, gracias.","ok",{go:"browse"}),
   O("I'm looking a gift for my partner.","Miro un regalo para mi pareja.","bad",{fb:["“Look” needs “for” when you mean buscar: I'm looking for a gift.","“Look” necesita “for” cuando significa buscar: I'm looking for a gift."]})]},
  {id:"browse",nt:"Take your time = tómate tu tiempo. I'm right here = estoy aquí mismo. Special occasion? = ¿ocasión especial? Raj es curioso y conversador.",
   npc:["No problem, take your time. I'm right here if you need me. (Ten seconds later) So... special occasion?","No hay problema, tómate tu tiempo. Estoy aquí si me necesitas. (Diez segundos después) Entonces... ¿ocasión especial?"],go:"likes",opts:[O("Ha! Actually, yes. It's my better half's birthday on Saturday.","¡Ja! La verdad, sí. El sábado es el cumpleaños de mi media naranja.")]},
  {id:"likes",easy:[["How nice. What are your partner's hobbies?","Qué bonito. ¿Cuáles son los pasatiempos de su pareja?"],["A birthday! Wonderful. So tell me, what's your better half into?","¡Un cumpleaños! Maravilloso. A ver, cuéntame, ¿qué le gusta a tu media naranja?"]],ask:["be into","Be into something = like it a lot. What's she into? = What does she like?","Be into = gustarle mucho algo. What's she into? = ¿Qué le gusta?"],
   nt:"What's your better half into? = ¿qué le gusta a tu media naranja? (be into = gustarle algo). Responde en presente para gustos, y en pasado para lo que pasó: Last year my partner bought...",
   npc:["A birthday! Wonderful. So tell me, what's your better half into?","¡Un cumpleaños! Maravilloso. A ver, cuéntame, ¿qué le gusta a tu media naranja?"],opts:[
   O("My partner loves to cook and took a cooking class last year.","A mi pareja le encanta cocinar y el año pasado tomó una clase de cocina.","ok",{go:"cook"}),
   O("My partner's into music and listens to it all day.","A mi pareja le gusta la música y la escucha todo el día.","ok",{go:"music"}),
   O("My partner is forty-two years.","Mi pareja es cuarenta y dos años.","bad",{fb:["Raj asked what your partner likes, not the age. And for age, say: My partner is forty-two (years old).","Raj preguntó qué le gusta a tu pareja, no la edad. Y para la edad, di: My partner is forty-two (years old)."]})]},
  {id:"cook",nt:"Check this out = mira esto. Air fryer = freidora de aire. Stand mixer = batidora de pie. Game changer = algo que lo cambia todo.",
   npc:["A cook! Then check this out: an air fryer. Crispy chicken, no oil. It's a game changer, my friend.","¡Le gusta cocinar! Entonces mira esto: una freidora de aire. Pollo crujiente, sin aceite. Lo cambia todo, amigo."],go:"budget",opts:[O("Ooh, my partner mentioned that once. How much is it?","Uh, mi pareja lo mencionó una vez. ¿Cuánto cuesta?")]},
  {id:"music",nt:"Music lover = amante de la música. Wireless = inalámbrico. Noise-canceling = con cancelación de ruido. Like magic = como magia.",
   npc:["A music lover! Then look at these: wireless headphones, noise-canceling. You put them on, and the world disappears. Like magic.","¡Amante de la música! Entonces mira estos: audífonos inalámbricos, con cancelación de ruido. Te los pones y el mundo desaparece. Como magia."],go:"budget",opts:[O("Nice! My partner would love those. How much are they?","¡Qué bien! A mi pareja le encantarían. ¿Cuánto cuestan?")]},
  {id:"budget",easy:[["Before I tell you the price, how much would you like to spend?","Antes de decirle el precio, ¿cuánto le gustaría gastar?"],["Ah, first things first. What's your budget?","Ah, primero lo primero. ¿Cuál es tu presupuesto?"]],ask:["budget","Budget = the money you plan to spend.","Budget = presupuesto."],
   nt:"First things first = primero lo primero. Budget = presupuesto. Around = más o menos. Tops = como máximo (informal). Money is no object = el dinero no es problema (expresión).",
   npc:["Ah, first things first. What's your budget?","Ah, primero lo primero. ¿Cuál es tu presupuesto?"],opts:[
   O("Around a hundred and fifty.","Más o menos ciento cincuenta.","ok",{go:"price"}),
   O("Money is no object!","¡El dinero no es problema!","ok",{go:"noobject"}),
   O("I don't wanna spend more than one-fifty, tops.","No quiero gastar más de ciento cincuenta, como máximo.","ok",{go:"price"})]},
  {id:"noobject",nt:"Raj se ilusiona. Just kidding = es broma. Tops = como máximo. Raj se ríe: le gusta la gente con humor.",
   npc:["(Raj's eyes light up.) Money is no object? My favorite words! Really?","(A Raj se le iluminan los ojos.) ¿El dinero no es problema? ¡Mis palabras favoritas! ¿En serio?"],go:"price",opts:[O("Just kidding. One-fifty, tops.","Es broma. Ciento cincuenta, como máximo.")]},
  {id:"price",easy:[["This one is two hundred dollars. It is the best model.","Este cuesta doscientos dólares. Es el mejor modelo."],["Okay. This one's the top model. Two hundred. But for you, today, I'll throw in a free case.","Bueno. Este es el mejor modelo. Doscientos. Pero para ti, hoy, te regalo un estuche."]],ask:["throw in","Throw in = give something extra for free when you buy.","Throw in = regalar algo extra con la compra."],
   nt:"Throw in = regalar algo extra. Over my budget = se pasa de mi presupuesto. Cheaper = más barato (no “more cheap”). The cheapest = el más barato.",
   npc:["Okay. This one's the top model. Two hundred. But for you, today, I'll throw in a free case.","Bueno. Este es el mejor modelo. Doscientos. Pero para ti, hoy, te regalo un estuche."],opts:[
   O("It's nice, but it's over my budget.","Es lindo, pero se pasa de mi presupuesto.","ok",{go:"over"}),
   O("Do you have a cheaper one?","¿Tiene uno más barato?","ok",{go:"cheap"}),
   O("Do you have one more cheap?","¿Tiene uno más barato?","bad",{fb:["Short adjectives take -er: cheap → cheaper. Say: Do you have a cheaper one?","Los adjetivos cortos llevan -er: cheap → cheaper. Di: Do you have a cheaper one?"]})]},
  {id:"over",easy:[["I understand. I can give you a discount. It's one hundred eighty dollars.","Entiendo. Le puedo hacer un descuento. Son ciento ochenta dólares."],["Okay, okay. I hear you. One-eighty, plus the free case. Final offer... almost.","Bueno, bueno. Te entiendo. Ciento ochenta, más el estuche gratis. Oferta final... casi."]],ask:["I hear you","I hear you = I understand you (not only with my ears).","I hear you = te entiendo."],
   nt:"I hear you = te entiendo. Meet me halfway = encontrémonos a mitad de camino (cedamos los dos). Could you do...? = ¿podría dejarlo en...? Deal = trato.",
   npc:["Okay, okay. I hear you. One-eighty, plus the free case. Final offer... almost.","Bueno, bueno. Te entiendo. Ciento ochenta, más el estuche gratis. Oferta final... casi."],opts:[
   O("Could you do one-sixty?","¿Lo podría dejar en ciento sesenta?","ok",{go:"haggle"}),
   O("One-eighty is fair. Deal!","Ciento ochenta es justo. ¡Trato hecho!","ok",{go:"wrap"})]},
  {id:"haggle",nt:"You drive a hard bargain = eres duro para negociar. Let's meet halfway = encontrémonos a mitad de camino. One-seventy = ciento setenta.",
   npc:["One-sixty? Ooh, you drive a hard bargain! Let's meet halfway. One-seventy, and the case. Deal?","¿Ciento sesenta? ¡Uf, eres duro para negociar! Encontrémonos a mitad de camino. Ciento setenta, y el estuche. ¿Trato?"],go:"wrap",opts:[O("Deal!","¡Trato hecho!")]},
  {id:"cheap",easy:[["Yes. The basic model is one hundred twenty dollars. It has fewer features.","Sí. El modelo básico cuesta ciento veinte dólares. Tiene menos funciones."],["Sure. The basic one. One-twenty. It does the job. No bells and whistles.","Claro. El básico. Ciento veinte. Cumple su función. Sin lujos."]],ask:["bells and whistles","Bells and whistles = extra features that are nice but not necessary.","Bells and whistles = extras y lujos que no son necesarios."],
   nt:"It does the job = cumple su función. Bells and whistles = lujos, extras. What's the difference? = ¿cuál es la diferencia? Worth it = vale la pena.",
   npc:["Sure. The basic one. One-twenty. It does the job. No bells and whistles.","Claro. El básico. Ciento veinte. Cumple su función. Sin lujos."],opts:[
   O("What's the difference between the two?","¿Cuál es la diferencia entre los dos?","ok",{go:"diff"}),
   O("Perfect. Simple is better. I'll take it.","Perfecto. Lo simple es mejor. Me lo llevo.","ok",{go:"wrap"})]},
  {id:"diff",nt:"Battery lasts = la batería dura. Twice as long = el doble. Honestly = sinceramente. If I were you = si yo fuera tú (consejo). I'd go with... = yo elegiría...",
   npc:["The expensive one lasts twice as long. Honestly? If I were you, I'd go with the basic one and buy flowers with the difference.","El caro dura el doble. ¿Sinceramente? Si yo fuera tú, elegiría el básico y compraría flores con la diferencia."],go:"wrap",opts:[O("Ha! Good advice. I'll take the basic one.","¡Ja! Buen consejo. Me llevo el básico.")]},
  {id:"wrap",easy:[["Would you like me to wrap it for you?","¿Quiere que se lo envuelva?"],["Excellent choice! Want me to gift-wrap it? It's free.","¡Excelente elección! ¿Te lo envuelvo para regalo? Es gratis."]],ask:["gift-wrap","Gift-wrap = cover a present with nice paper.","Gift-wrap = envolver para regalo."],
   nt:"Gift-wrap = envolver para regalo. Wrapping paper = papel de regalo. Bow = moño, lazo. I'm terrible at wrapping = soy malísimo para envolver.",
   npc:["Excellent choice! Want me to gift-wrap it? It's free.","¡Excelente elección! ¿Te lo envuelvo para regalo? Es gratis."],opts:[
   O("Yes, please! I'm terrible at wrapping.","¡Sí, por favor! Soy malísimo para envolver.","ok",{go:"paper"}),
   O("No, thanks. I wanna wrap it myself. It's more personal.","No, gracias. Lo quiero envolver yo. Es más personal.","ok",{go:"kids"})]},
  {id:"paper",nt:"Which paper? = ¿qué papel? Flowers or stars = flores o estrellas. Raj envuelve muy rápido y con orgullo.",
   npc:["Ha! Everybody says that. Flowers or stars? (He wraps it in ten seconds.) Ta-da! Thirty years of practice.","¡Ja! Todos dicen eso. ¿Flores o estrellas? (Lo envuelve en diez segundos.) ¡Tarán! Treinta años de práctica."],go:"receipt",opts:[O("Wow, that's beautiful! Thanks, Raj.","¡Guau, quedó precioso! Gracias, Raj.")]},
  {id:"kids",nt:"Personal touch = toque personal. Tape = cinta adhesiva. You're gonna need it = la vas a necesitar (broma).",
   npc:["A personal touch! I like it. Here, take some extra paper. And tape. Trust me, you're gonna need it.","¡Un toque personal! Me gusta. Toma, llévate papel extra. Y cinta. Créeme, la vas a necesitar."],go:"receipt",opts:[O("Ha! That's true. Thanks.","¡Ja! Es verdad. Gracias.")]},
  {id:"receipt",easy:[["Would you like a gift receipt? It does not show the price.","¿Quiere un recibo de regalo? No muestra el precio."],["Do you want a gift receipt? So your partner can exchange it, and won't see the price.","¿Quieres un recibo de regalo? Así tu pareja lo puede cambiar y no verá el precio."]],ask:["gift receipt","Gift receipt = a receipt without the price, to return or exchange a gift.","Gift receipt = recibo de regalo, sin el precio."],
   nt:"Gift receipt = recibo de regalo (sin precio). Exchange = cambiar. Within thirty days = dentro de treinta días. What's that? = ¿qué es eso? (buena pregunta si no sabes).",
   npc:["Do you want a gift receipt? So your partner can exchange it, and won't see the price.","¿Quieres un recibo de regalo? Así tu pareja lo puede cambiar y no verá el precio."],opts:[
   O("Yes, please. Just in case.","Sí, por favor. Por si acaso.","ok",{go:"plans"}),
   O("Sorry, what's a gift receipt?","Perdón, ¿qué es un recibo de regalo?","ok",{go:"recq"})]},
  {id:"recq",nt:"Raj explica. It's like a normal receipt = es como un recibo normal. Without the price = sin el precio. Thirty days = treinta días.",
   npc:["It's like a normal receipt, but without the price. If your partner doesn't like it, you can exchange it here, within thirty days.","Es como un recibo normal, pero sin el precio. Si a tu pareja no le gusta, lo pueden cambiar aquí, dentro de treinta días."],go:"plans",opts:[O("Oh, smart! Yes, please.","¡Ah, qué buena idea! Sí, por favor.")]},
  {id:"plans",easy:[["What are your plans for the birthday?","¿Qué planes tiene para el cumpleaños?"],["So, what are you two doing on Saturday? Something special?","¿Y qué van a hacer el sábado? ¿Algo especial?"]],ask:["What are you doing on Saturday?","Present continuous (are doing) for plans: What are you doing on Saturday? = What's your plan?","Presente continuo para planes: What are you doing on Saturday? = ¿Qué van a hacer el sábado?"],
   nt:"Para planes usa presente continuo o going to: We're going out to dinner. I'm gonna cook. Surprise party = fiesta sorpresa. Throw a party = hacer una fiesta.",
   npc:["So, what are you two doing on Saturday? Something special?","¿Y qué van a hacer el sábado? ¿Algo especial?"],opts:[
   O("We're going out to dinner at a fancy restaurant.","Vamos a cenar a un restaurante elegante.","ok",{go:"rest"}),
   O("I'm gonna cook a special meal at home.","Voy a cocinar una comida especial en casa.","ok",{go:"homecook"}),
   O("Our friends are throwing a surprise party. Shh!","Nuestros amigos le van a hacer una fiesta sorpresa. ¡Shh!","ok",{go:"surprise"}),
   O("We went to dinner on Saturday.","Fuimos a cenar el sábado.","bad",{fb:["Saturday is in the future here, so don't use the past. Say: We're going out to dinner on Saturday.","Aquí el sábado es futuro, así que no uses pasado. Di: We're going out to dinner on Saturday."]})]},
  {id:"rest",nt:"Fancy = elegante. Make a reservation = hacer una reserva. Fill up fast = se llenan rápido. Raj da un consejo práctico.",
   npc:["Fancy! Did you make a reservation? On Saturdays, the good places fill up fast.","¡Elegante! ¿Hiciste reserva? Los sábados, los buenos lugares se llenan rápido."],go:"pay",opts:[O("Oh no. Not yet. I'll call them today!","Ay, no. Todavía no. ¡Los llamo hoy!")]},
  {id:"homecook",nt:"How romantic = qué romántico. What are you gonna make? = ¿qué vas a preparar? Lasagna = lasaña. Raj se ríe con su historia.",
   npc:["How romantic! What are you gonna make? (He laughs.) I tried that once. I burned the rice. My wife still talks about it.","¡Qué romántico! ¿Qué vas a preparar? (Se ríe.) Yo lo intenté una vez. Quemé el arroz. Mi esposa todavía habla de eso."],go:"pay",opts:[O("Ha! I'm gonna make lasagna. Wish me luck.","¡Ja! Voy a hacer lasaña. Deséame suerte.")]},
  {id:"surprise",nt:"My lips are sealed = mis labios están sellados (no diré nada). Don't let the cat out of the bag = no reveles el secreto.",
   npc:["A surprise party! My lips are sealed. Don't worry, I won't let the cat out of the bag.","¡Una fiesta sorpresa! Mis labios están sellados. No te preocupes, no revelaré el secreto."],go:"pay",opts:[O("Thanks, Raj. It's a big secret.","Gracias, Raj. Es un gran secreto.")]},
  {id:"pay",easy:[["How would you like to pay?","¿Cómo desea pagar?"],["Alright! Cash or card?","¡Bueno! ¿Efectivo o tarjeta?"]],ask:["Cash or card?","Cash = bills and coins. Card = debit or credit card.","Cash = efectivo. Card = tarjeta."],
   nt:"Cash = efectivo. Card = tarjeta. Tap = acercar la tarjeta. Insert = insertar. Swipe = deslizar. Anything smaller? = ¿algo más chico? (billetes).",
   npc:["Alright! Cash or card?","¡Bueno! ¿Efectivo o tarjeta?"],opts:[
   O("Card, please.","Tarjeta, por favor.","ok",{go:"card"}),
   O("Cash. Here's two hundred.","Efectivo. Aquí tiene doscientos.","ok",{go:"cash"})]},
  {id:"card",nt:"Go ahead and tap = adelante, acerca la tarjeta. Approved = aprobado. Receipt in the bag = recibo en la bolsa.",
   npc:["Go ahead and tap. ...Approved! Your receipts are in the bag.","Adelante, acerca la tarjeta. ...¡Aprobado! Los recibos están en la bolsa."],go:"bye",opts:[O("Great, thanks.","Genial, gracias.")]},
  {id:"cash",nt:"Here's your change = aquí está tu vuelto. Count it = cuéntalo. Your change = tu cambio, tu vuelto.",
   npc:["And here's your change. Count it, please. Receipts are in the bag.","Y aquí está tu vuelto. Cuéntalo, por favor. Los recibos están en la bolsa."],go:"bye",opts:[O("It's all here. Thanks.","Está todo. Gracias.")]},
  {id:"bye",easy:[["Please wish your partner a happy birthday from me.","Por favor, deséele feliz cumpleaños a su pareja de mi parte."],["Tell your better half happy birthday from me! And come back and tell me how it went.","¡Dile feliz cumpleaños a tu media naranja de mi parte! Y vuelve a contarme cómo te fue."]],ask:["from me","Happy birthday from me = Raj sends his good wishes.","From me = de mi parte."],
   nt:"From me = de mi parte. Come back and tell me = vuelve a contarme. I will = lo haré. Have a good one = que te vaya bien (despedida informal).",
   npc:["Tell your better half happy birthday from me! And come back and tell me how it went.","¡Dile feliz cumpleaños a tu media naranja de mi parte! Y vuelve a contarme cómo te fue."],opts:[
   O("I will! Thanks for everything, Raj. Have a good one!","¡Lo haré! Gracias por todo, Raj. ¡Que te vaya bien!","ok",{out:"good",re:["You too, my friend! Good luck on Saturday!","¡Igualmente, amigo! ¡Suerte el sábado!"]}),
   O("Thanks, Raj. You're the best salesman in town.","Gracias, Raj. Eres el mejor vendedor del pueblo.","ok",{out:"good",re:["(Raj laughs.) I know! Tell your friends! Happy birthday to your better half!","(Raj se ríe.) ¡Lo sé! ¡Cuéntales a tus amigos! ¡Feliz cumpleaños a tu media naranja!"]}),
   O("Okay. Bye.","Bueno. Chau.","ok",{out:"fair",re:["Oh. Okay, bye. (Raj wanted to hear more about Saturday.)","Ah. Bueno, chau. (Raj quería saber más del sábado.)"]})]}]}}},

/* 3 ---------- the phone fell in the water (long version) ---------- */
{id:"wet",lv:2,who:["ethan"],cast:["ethan"],help:1,title:["My phone fell in the water","Mi celular se cayó al agua"],
 sum:["Last night your phone fell in the water. Tell Ethan what happened, find out if rice really works, borrow a phone, and save your photos.","Anoche tu celular se cayó al agua. Cuéntale a Ethan qué pasó, averigua si el arroz de verdad sirve, pide un teléfono prestado y salva tus fotos."],idioms:["myth","fromnow","toast","famouslast"],
 keys:[["It fell in the water.","Se cayó al agua."],["I was washing the dishes.","Estaba lavando los platos."],["It doesn't turn on.","No prende."],["loaner phone","teléfono de préstamo"],["back up","hacer una copia de seguridad"],["from now on","de ahora en adelante"]],
 make(c){return{task:["Last night your phone fell in the water. Now it doesn't turn on. Take it to Ethan. Tell the story in the past: fell, was washing, put, tried.","Anoche tu celular se cayó al agua. Ahora no prende. Llévaselo a Ethan. Cuenta la historia en pasado: fell, was washing, put, tried."],turns:[
  {easy:[["Good afternoon. How may I help you?","Buenas tardes. ¿En qué le puedo ayudar?"],["Hey! What can I do for ya?","¡Hola! ¿Qué puedo hacer por ti?"]],ask:["for ya","Ya = you, in fast, informal speech.","Ya = you, al hablar rápido e informal."],
   nt:"What can I do for ya? = ¿qué puedo hacer por ti? (ya = you). Para contar algo que pasó, usa pasado: fell (se cayó, de fall). Turn on = prender.",
   npc:[c.g[0]+" What can I do for ya?",c.g[1]+" ¿Qué puedo hacer por ti?"],opts:[
   O("My phone fell in the water last night. Now it doesn't turn on.","Mi celular se cayó al agua anoche. Ahora no prende.","ok",{go:"what"}),
   O("My phone is dead.","Mi celular está muerto.","ok",{go:"dead"}),
   O("My phone fall in the water last night.","Mi celular cae al agua anoche.","bad",{fb:["It happened last night, so use the past: My phone fell in the water. (fall → fell)","Pasó anoche, así que usa pasado: My phone fell in the water. (fall → fell)"]})]},
  {id:"dead",nt:"Dead = muerto, pero también batería vacía: my battery's dead. Like = como. Ethan pregunta qué tipo de “muerto”.",
   npc:["Dead like the battery's empty, or dead like... dead dead?","¿Muerto como que la batería está vacía, o muerto como... muerto muerto?"],go:"what",opts:[O("Dead dead. It fell in the water last night.","Muerto muerto. Se cayó al agua anoche.")]},
  {id:"what",easy:[["I'm sorry to hear that. Where did it fall?","Lamento escuchar eso. ¿Dónde se cayó?"],["Oh no! What happened? Where'd it fall?","¡Ay, no! ¿Qué pasó? ¿Dónde se cayó?"]],ask:["What happened?","What happened? = Tell me the story. Answer in the past.","What happened? = ¿Qué pasó? Responde en pasado."],
   nt:"Where'd = where did. Para decir qué estabas haciendo cuando pasó algo: was + verbo-ing. I was washing the dishes = estaba lavando los platos.",
   npc:["Oh no! What happened? Where'd it fall?","¡Ay, no! ¿Qué pasó? ¿Dónde se cayó?"],opts:[
   O("In the kitchen sink. I was washing the dishes.","En el lavaplatos. Estaba lavando los platos.","ok",{go:"sink"}),
   O("In the toilet...","En el inodoro...","ok",{go:"toilet"}),
   O("In the pool. I was swimming, and it was in my pocket.","En la piscina. Estaba nadando y lo tenía en el bolsillo.","ok",{go:"pool"})]},
  {id:"sink",nt:"Classic = clásico. Combo = combinación. Dish soap = detergente de platos. Ethan lo ve todo el tiempo.",
   npc:["The sink! Classic. Dish soap plus phone? Bad combo. I see it every week.","¡El lavaplatos! Clásico. ¿Detergente más celular? Mala combinación. Lo veo cada semana."],go:"rice",opts:[O("Every week? I feel better now.","¿Cada semana? Ahora me siento mejor.")]},
  {id:"toilet",nt:"Did you clean it? = ¿lo limpiaste? Gloves = guantes. Just kidding = es broma. Ethan hace una broma.",
   npc:["Oh. Okay. Did you... clean it? Wait, lemme get some gloves. Just kidding!","Ah. Bueno. ¿Lo... limpiaste? Espera, déjame buscar guantes. ¡Es broma!"],go:"rice",opts:[O("Ha ha! Yes, I cleaned it. Twice.","¡Ja, ja! Sí, lo limpié. Dos veces.")]},
  {id:"pool",nt:"Oops = uy. Pocket = bolsillo. That happens a lot = eso pasa mucho. Summer = verano.",
   npc:["Oops! That happens a lot in summer. People jump in and forget their phones in their pockets.","¡Uy! Eso pasa mucho en verano. La gente se tira al agua y se olvida el celular en el bolsillo."],go:"rice",opts:[O("Yeah, I totally forgot. It was a bad day.","Sí, me olvidé por completo. Fue un mal día.")]},
  {id:"rice",easy:[["Did you place it in a bag of rice?","¿Lo colocó en una bolsa de arroz?"],["Okay, did you do the rice thing?","Bueno, ¿hiciste lo del arroz?"]],ask:["the rice thing","Many people put a wet phone in uncooked rice to dry it. “The rice thing” = that trick.","Mucha gente pone un celular mojado en arroz crudo para secarlo. “The rice thing” = ese truco."],
   nt:"Did you do the rice thing? = ¿hiciste lo del arroz? Pregunta en pasado: did + verbo normal. Uncooked = crudo. Should I? = ¿debería?",
   npc:["Okay, did you do the rice thing?","Bueno, ¿hiciste lo del arroz?"],opts:[
   O("Yes, I put it in a bag of rice all night.","Sí, lo puse en una bolsa de arroz toda la noche.","ok",{go:"myth"}),
   O("No. Should I?","No. ¿Debería?","ok",{go:"myth"}),
   O("Yes, I cooked it with rice.","Sí, lo cociné con arroz.","bad",{fb:["Not cook! Put it in rice = inside a bag of uncooked rice, to dry it. Say: I put it in rice.","¡No cocinar! Put it in rice = dentro de una bolsa de arroz crudo, para secarlo. Di: I put it in rice."]})]},
  {id:"myth",easy:[["To be honest, rice does not help very much. Let me open it.","Para ser sincero, el arroz no ayuda mucho. Déjeme abrirlo."],["Honestly? The rice thing's kinda a myth. Doesn't really work. Lemme pop it open.","¿Sinceramente? Lo del arroz es medio mito. No funciona de verdad. Déjame abrirlo."]],ask:["myth","A myth is something many people believe, but it isn't true.","Un mito es algo que mucha gente cree, pero no es verdad."],
   nt:"Myth = mito. Kinda = kind of (medio, un poco). Pop it open = abrirlo (informal). Everybody says = todos dicen.",
   npc:["Honestly? The rice thing's kinda a myth. Doesn't really work. Lemme pop it open.","¿Sinceramente? Lo del arroz es medio mito. No funciona de verdad. Déjame abrirlo."],opts:[
   O("Really? But everybody says it works!","¿En serio? ¡Pero todos dicen que funciona!","ok",{go:"everybody"}),
   O("Okay, go ahead. Can you see anything?","Bueno, adelante. ¿Ves algo?","ok",{go:"open"})]},
  {id:"everybody",nt:"The five-second rule = la regla de los cinco segundos (si la comida cae al piso, se puede comer si la levantas rápido). Doesn't make it true = no por eso es verdad.",
   npc:["Yeah, everybody says that. Like the five-second rule with food on the floor. Doesn't make it true.","Sí, todos dicen eso. Como la regla de los cinco segundos con la comida que cae al piso. No por eso es verdad."],go:"open",opts:[O("Ha! I believe in the five-second rule.","¡Ja! Yo creo en la regla de los cinco segundos.")]},
  {id:"open",easy:[["The battery is damaged, but the main part looks fine.","La batería está dañada, pero la parte principal se ve bien."],["Okay... the battery's toast. But the board looks fine. That's the important part.","Bueno... la batería está frita. Pero la tarjeta se ve bien. Esa es la parte importante."]],ask:["toast","Be toast = be completely ruined or finished (informal).","Be toast = estar arruinado, frito (informal)."],
   nt:"Toast = tostada, pero “it's toast” = está arruinado, frito. Board = la tarjeta principal del celular (no una tabla). Good news = buena noticia.",
   npc:["Okay... the battery's toast. But the board looks fine. That's the important part.","Bueno... la batería está frita. Pero la tarjeta se ve bien. Esa es la parte importante."],opts:[
   O("That's good news. Can you fix it?","Es una buena noticia. ¿Lo puedes arreglar?","ok",{go:"fix"}),
   O("Toast? Like bread?","¿Tostada? ¿Como el pan?","ok",{go:"toastq"}),
   O("The board? Is it for surfing?","¿La tabla? ¿Es para surfear?","bad",{fb:["Ha! Here the board is the main part inside the phone, the circuit board. Say: That's good news. Can you fix it?","¡Ja! Aquí board es la parte principal dentro del celular, la tarjeta de circuitos. Di: That's good news. Can you fix it?"]})]},
  {id:"toastq",nt:"Ethan explica. It means it's dead = significa que está muerto. Finished = acabado. Like “frito” en español.",
   npc:["Ha! No. “It's toast” means it's finished, ruined. Like, the battery's dead forever. But the rest is good!","¡Ja! No. “It's toast” significa que está acabado, arruinado. O sea, la batería murió para siempre. ¡Pero el resto está bien!"],go:"fix",opts:[O("Oh, like “frito” in Spanish! Can you fix it?","¡Ah, como “frito” en español! ¿Lo puedes arreglar?")]},
  {id:"fix",easy:[["Yes. I will dry it and put in a new battery. It will take two days and cost fifty-nine dollars.","Sí. Lo voy a secar y le pondré una batería nueva. Tomará dos días y costará cincuenta y nueve dólares."],["Yep! I'll dry it out and swap the battery. Two days, fifty-nine bucks.","¡Sí! Lo seco y le cambio la batería. Dos días, cincuenta y nueve dólares."]],ask:["swap","Swap = change one thing for another.","Swap = cambiar una cosa por otra."],
   nt:"Futuro con will: I'll dry it = lo secaré. Swap = cambiar. Bucks = dólares. Way too slow = demasiado lento (way = mucho).",
   npc:["Yep! I'll dry it out and swap the battery. It'll take two days, and it's fifty-nine bucks.","¡Sí! Lo seco y le cambio la batería. Va a demorar dos días y son cincuenta y nueve dólares."],opts:[
   O("Two days? I need my phone for work tomorrow.","¿Dos días? Necesito mi celular para el trabajo mañana.","ok",{go:"loaner"}),
   O("Okay. Will my photos be safe?","Bueno. ¿Mis fotos estarán a salvo?","ok",{go:"photos"}),
   O("Two days? That's way too slow!","¿Dos días? ¡Es demasiado lento!","rude",{go:"rudeslow"})]},
  {id:"rudeslow",nt:"Whoa = epa. I get it = te entiendo. You're stressed = estás estresado. Meanwhile = mientras tanto. Ethan es amable a pesar de todo.",
   npc:["Whoa, okay... I get it, you're stressed. I'll do my best. Do you need a phone meanwhile?","Epa, bueno... te entiendo, estás estresado. Haré lo mejor posible. ¿Necesitas un teléfono mientras tanto?"],go:"loaner",opts:[O("Sorry, Ethan. Yes, that would help a lot.","Perdón, Ethan. Sí, eso ayudaría mucho.")]},
  {id:"loaner",easy:[["I can lend you a phone while I repair yours.","Le puedo prestar un teléfono mientras reparo el suyo."],["No worries. I can give you a loaner. It's old, but it works.","Tranquilo. Te puedo dar uno de préstamo. Es viejo, pero funciona."]],ask:["loaner","A loaner is a thing the store lends you while they fix yours.","Loaner = algo que la tienda te presta mientras arregla lo tuyo."],
   nt:"Lend = prestar (yo te presto). Borrow = pedir prestado (yo te pido). Can I borrow it? = ¿me lo prestas? Can you lend me...? = ¿me prestas...?",
   npc:["No worries. I can give you a loaner. It's old, but it works.","Tranquilo. Te puedo dar uno de préstamo. Es viejo, pero funciona."],opts:[
   O("That'd be great. Thanks!","¡Sería genial! ¡Gracias!","ok",{go:"loan2"}),
   O("Can I borrow it until Friday?","¿Me lo prestas hasta el viernes?","ok",{go:"loan2"}),
   O("Can you borrow me one?","¿Me puedes pedir prestado uno?","bad",{fb:["Borrow = take. Lend = give. Say: Can you lend me one? or: Can I borrow one?","Borrow = pedir prestado. Lend = prestar. Di: Can you lend me one? o: Can I borrow one?"]})]},
  {id:"loan2",nt:"Dinosaur = dinosaurio (algo muy viejo). Kinda slow = medio lento. Don't drop it = no lo dejes caer. Ethan bromea.",
   npc:["Here. It's a dinosaur, kinda slow, but it makes calls. Just don't drop it in the water, haha.","Toma. Es un dinosaurio, medio lento, pero hace llamadas. Solo no lo dejes caer al agua, jaja."],go:"photos",opts:[O("Ha! I'll keep it far away from the sink.","¡Ja! Lo voy a tener lejos del lavaplatos.")]},
  {id:"photos",easy:[["Do you have a copy of your photos somewhere else?","¿Tiene una copia de sus fotos en otro lugar?"],["Real question: have you backed up your pics?","Pregunta seria: ¿tienes copia de tus fotos?"]],ask:["back up","Back up = save a copy, for example in the cloud.","Back up = guardar una copia, por ejemplo en la nube."],
   nt:"Have you backed up...? = ¿has hecho copia...? (presente perfecto). Pics = pictures (fotos). The cloud = la nube. Back = espalda, pero back up = hacer copia.",
   npc:["Real question: have you backed up your pics?","Pregunta seria: ¿tienes copia de tus fotos?"],opts:[
   O("Yes, they're in the cloud.","Sí, están en la nube.","ok",{go:"safe"}),
   O("No, I haven't. I never back them up.","No. Nunca hago copia.","ok",{go:"never"}),
   O("Yes, I have my back.","Sí, tengo mi espalda.","bad",{fb:["Back up is a computer word: save a copy. Say: Yes, they're in the cloud. or: No, I haven't.","Back up es de computación: guardar una copia. Di: Yes, they're in the cloud. o: No, I haven't."]})]},
  {id:"safe",nt:"Awesome = genial. Then = entonces. Safe = a salvo. You're good = estás bien, no hay problema.",
   npc:["Awesome! Then your photos are safe. You're good.","¡Genial! Entonces tus fotos están a salvo. Estás bien."],go:"case",opts:[O("Phew! That's a relief.","¡Uf! Qué alivio.")]},
  {id:"never",easy:[["I will try to recover them, but I cannot promise. Please make a copy every week from now on.","Intentaré recuperarlas, pero no puedo prometerlo. Por favor, haga una copia cada semana de ahora en adelante."],["Uh-oh. I'll try to save 'em, no promises. But from now on, back 'em up every week, okay?","Uy. Intentaré salvarlas, no prometo nada. Pero de ahora en adelante, haz copia cada semana, ¿sí?"]],ask:["from now on","From now on = starting today and always in the future.","From now on = de ahora en adelante."],
   nt:"'Em = them. No promises = no prometo nada. From now on = de ahora en adelante. Para prometer algo, usa will: I will. I promise.",
   npc:["Uh-oh. I'll try to save 'em, no promises. But from now on, back 'em up every week, okay?","Uy. Intentaré salvarlas, no prometo nada. Pero de ahora en adelante, haz copia cada semana, ¿sí?"],opts:[
   O("I will. I promise!","Lo haré. ¡Lo prometo!","ok",{go:"case"}),
   O("I back them up every week last year.","Hago copia cada semana el año pasado.","bad",{fb:["Mixed times! For a promise about the future, say: I will. I promise!","¡Tiempos mezclados! Para prometer algo en el futuro, di: I will. I promise!"]})]},
  {id:"case",easy:[["May I give you some advice? A waterproof case costs twenty-five dollars. It would have saved you fifty-nine.","¿Le puedo dar un consejo? Un estuche contra agua cuesta veinticinco dólares. Le habría ahorrado cincuenta y nueve."],["Can I give you a tip? Get a waterproof case. Twenty-five bucks. Would've saved you fifty-nine.","¿Te doy un consejo? Cómprate un estuche contra agua. Veinticinco dólares. Te habría ahorrado cincuenta y nueve."]],ask:["would've","Would've = would have. It talks about a different past: what could have happened.","Would've = would have: habría. Habla de un pasado distinto, lo que pudo pasar."],
   nt:"Would've saved you = te habría ahorrado (would have + participio). Waterproof = a prueba de agua. Famous last words = palabras famosas (cuando alguien dice algo que seguro no se va a cumplir).",
   npc:["Can I give you a tip? Get a waterproof case. Twenty-five bucks. Would've saved you fifty-nine.","¿Te doy un consejo? Cómprate un estuche contra agua. Veinticinco dólares. Te habría ahorrado cincuenta y nueve."],opts:[
   O("You're right. I'll take one.","Tienes razón. Me llevo uno.","ok",{go:"caseyes"}),
   O("Nah. I'll just be more careful from now on.","Nah. De ahora en adelante solo voy a tener más cuidado.","ok",{go:"careful"})]},
  {id:"caseyes",nt:"Smart move = buena jugada. Black or clear? = ¿negro o transparente? Clear = transparente.",
   npc:["Smart move. Black or clear?","Buena jugada. ¿Negro o transparente?"],go:"story",opts:[O("Black, please.","Negro, por favor.")]},
  {id:"careful",nt:"Famous last words = “palabras famosas”: se dice en broma cuando alguien promete algo que probablemente no va a cumplir. Kidding = es broma.",
   npc:["Famous last words, dude! Ha! Kidding, kidding.","¡Famosas últimas palabras, amigo! ¡Ja! Es broma, es broma."],go:"story",opts:[O("Ha! Okay, maybe next time.","¡Ja! Bueno, quizás la próxima vez.")]},
  {id:"story",easy:[["Do not feel bad. Last month I dropped my phone in a bowl of soup.","No se sienta mal. El mes pasado dejé caer mi celular en un plato de sopa."],["Hey, don't feel bad. Last month I dropped MY phone... in a bowl of soup. At my grandma's.","Oye, no te sientas mal. El mes pasado se me cayó MI celular... en un plato de sopa. En casa de mi abuela."]],ask:["drop","Drop → dropped = let something fall by accident.","Drop → dropped = dejar caer algo sin querer."],
   nt:"Drop → dropped = dejar caer. At my grandma's = en casa de mi abuela (se omite “house”). Don't feel bad = no te sientas mal.",
   npc:["Hey, don't feel bad. Last month I dropped MY phone... in a bowl of soup. At my grandma's.","Oye, no te sientas mal. El mes pasado se me cayó MI celular... en un plato de sopa. En casa de mi abuela."],opts:[
   O("No way! What kind of soup?","¡No puede ser! ¿Qué sopa era?","ok",{go:"soup"}),
   O("Ha! So it happens to the experts too!","¡Ja! ¡O sea que les pasa a los expertos también!","ok",{go:"expert"})]},
  {id:"soup",nt:"Chicken noodle = sopa de pollo con fideos. Survived = sobrevivió. Not so much = no tanto. Ethan cuenta un chiste.",
   npc:["Chicken noodle. The phone survived. The soup... not so much. Grandma was not happy.","De pollo con fideos. El celular sobrevivió. La sopa... no tanto. La abuela no estaba feliz."],go:"info",opts:[O("Ha! Poor grandma.","¡Ja! Pobre abuela.")]},
  {id:"expert",nt:"Especially = especialmente. Overconfident = demasiado confiado. Ethan se ríe de sí mismo.",
   npc:["Especially to the experts! We're overconfident. We think we're too cool to drop stuff.","¡Especialmente a los expertos! Somos demasiado confiados. Creemos que somos muy cool para dejar caer cosas."],go:"info",opts:[O("Ha! Good to know.","¡Ja! Bueno saberlo.")]},
  {id:"info",easy:[["I need your name and phone number for the repair ticket.","Necesito su nombre y número de teléfono para la orden de reparación."],["Okay, I just need your name for the ticket. How do you spell that?","Bueno, solo necesito tu nombre para la orden. ¿Cómo se escribe?"]],ask:["How do you spell that?","Spell = say the letters, one by one.","Spell = deletrear, decir las letras una por una."],
   nt:"How do you spell that? = ¿cómo se escribe? Deletrea en inglés: las vocales suenan distinto. A = “ei”, E = “i”, I = “ai”, O = “ou”, U = “iu”.",
   npc:["Okay, I just need your name for the ticket. How do you spell that?","Bueno, solo necesito tu nombre para la orden. ¿Cómo se escribe?"],opts:[
   O("It's Player One. P-L-A-Y-E-R, O-N-E.","Es Player One. P-L-A-Y-E-R, O-N-E.","ok",{go:"ready"}),
   O("Sorry, can you say that again, slowly?","Perdón, ¿lo puedes repetir despacio?","ok",{go:"spell"})]},
  {id:"spell",nt:"Ethan repite despacio. Letter by letter = letra por letra. Ahora deletrea tu nombre.",
   npc:["Sure. Your name... letter... by... letter. How... do... you... spell... it?","Claro. Tu nombre... letra... por... letra. ¿Cómo... se... escribe?"],go:"ready",opts:[O("Player One. P-L-A-Y-E-R, O-N-E.","Player One. P-L-A-Y-E-R, O-N-E.")]},
  {id:"ready",easy:[["Thank you. It will be ready on Friday at noon. I will send you a message.","Gracias. Estará listo el viernes al mediodía. Le enviaré un mensaje."],["Got it! It'll be ready Friday by noon. I'll text you... on the loaner. Ha, that's funny.","¡Listo! Va a estar el viernes antes del mediodía. Te mando un mensaje... al de préstamo. Ja, qué gracioso."]],ask:["by noon","By noon = not later than 12 p.m.","By noon = antes del mediodía, a más tardar a las 12."],
   nt:"Got it = entendido. By noon = antes del mediodía. I'll text you = te mando un mensaje. Fingers crossed = crucemos los dedos.",
   npc:["Got it! It'll be ready Friday by noon. I'll text you... on the loaner. Ha, that's funny.","¡Listo! Va a estar el viernes antes del mediodía. Te mando un mensaje... al de préstamo. Ja, qué gracioso."],opts:[
   O("Thanks, Ethan. You're a lifesaver!","Gracias, Ethan. ¡Me salvaste la vida!","ok",{out:"good",re:["Ha! Not yet. Ask me again on Friday. Fingers crossed!","¡Ja! Todavía no. Pregúntame el viernes. ¡Crucemos los dedos!"]}),
   O("Perfect. See you Friday, and say hi to your grandma!","Perfecto. Nos vemos el viernes, ¡y saludos a tu abuela!","ok",{out:"good",re:["Ha! I will. She'll love that. See ya Friday!","¡Ja! Lo haré. Le va a encantar. ¡Nos vemos el viernes!"]}),
   O("Okay.","Bueno.","ok",{out:"fair",re:["Okay... see ya. (Ethan goes back to his computer.)","Bueno... nos vemos. (Ethan vuelve a su computadora.)"]})]}]}}},

/* 4 ---------- the washing machine flooded the laundry room (long version) ---------- */
{id:"flood",lv:2,who:["mark"],cast:["mark"],help:1,title:["Water everywhere in the laundry room","Agua por todo el cuarto de lavado"],
 sum:["This morning the washing machine flooded the laundry room. Explain to Mark, your neighbor, what happened and what you tried. He loves bad jokes.","Esta mañana la lavadora inundó el cuarto de lavado. Explícale a Mark, tu vecino, qué pasó y qué intentaste. Le encantan los chistes malos."],idioms:["offon","getit","comeby","shoot"],
 keys:[["It started this morning.","Empezó esta mañana."],["Water was coming out of...","Salía agua de..."],["I turned it off.","La apagué."],["Will you be home?","¿Vas a estar en casa?"],["I'll come by.","Paso por allá."],["Get it?","¿Entiendes? (el chiste)"]],
 make(c){return{task:["This morning the washing machine flooded the laundry room. Mark repairs washing machines, and he is your neighbor. Tell him what happened (past), what you did, and when he can come (future).","Esta mañana la lavadora inundó el cuarto de lavado. Mark repara lavadoras y es tu vecino. Cuéntale qué pasó (pasado), qué hiciste y cuándo puede venir (futuro)."],turns:[
  {easy:[["Hello, neighbor. How can I help you?","Hola, vecino. ¿En qué le ayudo?"],["Hey, neighbor! What's up?","¡Hola, vecino! ¿Qué hay?"]],ask:["What's up?","What's up? = What's new? What's happening? (informal greeting)","What's up? = ¿qué hay?, ¿qué pasa? (saludo informal)"],
   nt:"What's up? = ¿qué hay? Do you have a minute? = ¿tienes un minuto? Flood = inundar. Para algo que pasó esta mañana, usa pasado: flooded.",
   npc:[c.g[0]+" What's up?",c.g[1]+" ¿Qué hay?"],opts:[
   O("I have a problem. My washing machine flooded the laundry room.","Tengo un problema. Mi lavadora inundó el cuarto de lavado.","ok",{go:"when"}),
   O("Hey, Mark. Do you have a minute? I need a favor.","Hola, Mark. ¿Tienes un minuto? Necesito un favor.","ok",{go:"favor"}),
   O("My washing machine is flooding the laundry room yesterday.","Mi lavadora está inundando el cuarto de lavado ayer.","bad",{fb:["Yesterday is the past. Say: My washing machine flooded the laundry room.","Yesterday es pasado. Di: My washing machine flooded the laundry room."]})]},
  {id:"favor",nt:"For you? Always = ¿para ti? Siempre. Shoot = dispara, pero aquí significa “dime, cuéntame”.",
   npc:["For you? Always. Shoot.","¿Para ti? Siempre. Dime."],go:"when",opts:[O("My washing machine flooded the laundry room this morning.","Mi lavadora inundó el cuarto de lavado esta mañana.")]},
  {id:"when",easy:[["I'm sorry. When did it start?","Lo siento. ¿Cuándo empezó?"],["Uh-oh. Not good. When'd it start?","Uy. Nada bueno. ¿Cuándo empezó?"]],ask:["When'd","When'd = when did (fast speech).","When'd = when did, al hablar rápido."],
   nt:"When'd it start? = ¿cuándo empezó? Was coming out = salía (pasado continuo). Under = debajo. Spin cycle = el centrifugado. Loud noise = ruido fuerte.",
   npc:["Uh-oh. Not good. When'd it start?","Uy. Nada bueno. ¿Cuándo empezó?"],opts:[
   O("This morning. Water was coming out from under the machine.","Esta mañana. Salía agua de debajo de la máquina.","ok",{go:"under"}),
   O("During the spin cycle. It made a really loud noise.","Durante el centrifugado. Hizo un ruido muy fuerte.","ok",{go:"noise"})]},
  {id:"under",nt:"Probably = probablemente. Hose = manguera. Pump = bomba. Mark ya tiene una idea.",
   npc:["From under the machine? Probably the hose. Or the pump. Hoses get old and crack.","¿De debajo de la máquina? Probablemente la manguera. O la bomba. Las mangueras se ponen viejas y se rajan."],go:"tried",opts:[O("The hose? That sounds easy to fix.","¿La manguera? Eso suena fácil de arreglar.")]},
  {id:"noise",nt:"Banging = golpes fuertes. Drum = tambor (de la lavadora). Overload = sobrecargar. Too many clothes = demasiada ropa.",
   npc:["A loud noise, like banging? Hmm. Maybe the drum. Or... did you put too many clothes in there?","¿Un ruido fuerte, como golpes? Mmm. Quizás el tambor. O... ¿pusiste demasiada ropa?"],go:"tried",opts:[O("Maybe... all our towels and sheets.","Quizás... todas nuestras toallas y sábanas.")]},
  {id:"tried",easy:[["Did you turn the machine off?","¿Apagó la máquina?"],["First things first. Did you turn it off?","Primero lo primero. ¿La apagaste?"]],ask:["turn off","Turn off = stop a machine. Turn on = start it. Unplug = take the plug out of the wall.","Turn off = apagar. Turn on = prender. Unplug = desenchufar."],
   nt:"Turn off = apagar. Unplug = desenchufar. Turn it off and on again = apagarlo y prenderlo otra vez (la solución típica para todo). ¡Ojo! No es “turn out”.",
   npc:["First things first. Did you turn it off?","Primero lo primero. ¿La apagaste?"],opts:[
   O("Yes. I turned it off and unplugged it.","Sí. La apagué y la desenchufé.","ok",{go:"water"}),
   O("I turned it off and on again. It didn't help.","La apagué y la prendí otra vez. No sirvió.","ok",{go:"offon"}),
   O("Yes, I turned it out.","Sí, la saqué.","bad",{fb:["Turn out is different. For machines, say: I turned it off. (and to start it: turn on)","Turn out es otra cosa. Para máquinas, di: I turned it off. (y para prenderla: turn on)"]})]},
  {id:"offon",nt:"The answer to everything = la respuesta a todo. Works for computers = sirve para las computadoras. Not for washers = no para las lavadoras. Unplug it = desenchúfala.",
   npc:["Ha! Turn it off and on again. The answer to everything! Works for computers. Not for washers. Unplug it, okay?","¡Ja! Apagar y prender otra vez. ¡La respuesta a todo! Sirve para las computadoras. No para las lavadoras. Desenchúfala, ¿sí?"],go:"water",opts:[O("Okay, I'll unplug it. Got it.","Bueno, la desenchufo. Entendido.")]},
  {id:"water",easy:[["Did you close the water valve behind the machine?","¿Cerró la llave de agua detrás de la máquina?"],["Good. And the water? Did you shut off the valve in the back?","Bien. ¿Y el agua? ¿Cerraste la llave de atrás?"]],ask:["valve","A valve is a small handle that opens or closes the water.","Valve = llave de paso, válvula."],
   nt:"Valve = llave de paso. Shut off = cerrar, cortar (el agua, el gas). In the back = atrás. Righty tighty = a la derecha aprieta (cierra).",
   npc:["Good. And the water? Did you shut off the valve in the back?","Bien. ¿Y el agua? ¿Cerraste la llave de atrás?"],opts:[
   O("Yes, I turned off the water behind the machine.","Sí, cerré el agua detrás de la máquina.","ok",{go:"mop"}),
   O("Sorry, what's a valve?","Perdón, ¿qué es un valve?","ok",{go:"valveq"})]},
  {id:"valveq",nt:"Little handle = manija chiquita. Turn it to the right = gírala a la derecha. Righty tighty, lefty loosey = a la derecha aprieta, a la izquierda afloja (lo que aprenden los niños).",
   npc:["The little handle on the wall, behind the machine. Turn it to the right. Righty tighty, lefty loosey!","La manija chiquita en la pared, detrás de la máquina. Gírala a la derecha. ¡A la derecha aprieta, a la izquierda afloja!"],go:"mop",opts:[O("Oh, that! Yes, I closed it.","¡Ah, eso! Sí, la cerré.")]},
  {id:"mop",easy:[["How much water is on the floor?","¿Cuánta agua hay en el piso?"],["Okay. How bad is it? A puddle or a lake?","Bueno. ¿Qué tan grave es? ¿Un charco o un lago?"]],ask:["puddle","A puddle is a small pool of water on the ground.","Puddle = charco."],
   nt:"Puddle = charco. Mop up = trapear, secar con trapeador. Every towel = todas las toallas. Already = ya. Wood floor = piso de madera.",
   npc:["Okay. How bad is it? A puddle or a lake?","Bueno. ¿Qué tan grave es? ¿Un charco o un lago?"],opts:[
   O("A small lake! I used every towel in the house.","¡Un lago chico! Usé todas las toallas de la casa.","ok",{go:"towels"}),
   O("Not too bad. I already mopped it up.","No tan grave. Ya lo trapeé.","ok",{go:"mopped"})]},
  {id:"towels",nt:"Every towel = todas las toallas. Wood floor = piso de madera. Get to = llegar a. Buckled = deformado, levantado (la madera mojada).",
   npc:["Every towel! Ha! Did any water get to the kitchen? Wood floors and water don't get along.","¡Todas las toallas! ¡Ja! ¿Llegó agua a la cocina? La madera y el agua no se llevan bien."],go:"come",opts:[O("No, thank God. Only the laundry room.","No, gracias a Dios. Solo el cuarto de lavado.")]},
  {id:"mopped",nt:"Good job = buen trabajo. Fast = rápido. Water and wood = agua y madera. Big trouble = gran problema.",
   npc:["Good job. Fast thinking. Water and a wood floor? Big trouble.","Buen trabajo. Pensaste rápido. ¿Agua y piso de madera? Gran problema."],go:"come",opts:[O("Thanks. I learned that the hard way at my old house.","Gracias. Lo aprendí por las malas en mi casa anterior.")]},
  {id:"come",easy:[["I can come to your house and look at it. When will you be home?","Puedo ir a su casa a revisarla. ¿Cuándo va a estar en casa?"],["Okay. I'll come by and take a look. When are you gonna be home?","Bueno. Paso por allá a echar un vistazo. ¿Cuándo vas a estar en casa?"]],ask:["come by","Come by = visit a place for a short time.","Come by = pasar por un lugar, visitar un ratito."],
   nt:"Come by = pasar por (un lugar). Take a look = echar un vistazo. Futuro: I'll be home = voy a estar en casa. At home o home, nunca “in home”.",
   npc:["Okay. I'll come by and take a look. When are you gonna be home?","Bueno. Paso por allá a echar un vistazo. ¿Cuándo vas a estar en casa?"],opts:[
   O("I'll be home all afternoon.","Voy a estar en casa toda la tarde.","ok",{go:"after"}),
   O("I work till five. Could you come after five-thirty?","Trabajo hasta las cinco. ¿Podrías venir después de las cinco y media?","ok",{go:"late"}),
   O("I will be in home at six.","Voy a estar en casa a las seis.","bad",{fb:["Don't use “in home.” Say: I'll be home at six. or: I'll be at home at six.","No se dice “in home”. Di: I'll be home at six. o: I'll be at home at six."]})]},
  {id:"after",nt:"Around three = alrededor de las tres. Toolbox = caja de herramientas. I'll bring = traeré.",
   npc:["Perfect. I'll come by around three. I'll bring my toolbox.","Perfecto. Paso alrededor de las tres. Traigo mi caja de herramientas."],go:"age",opts:[O("Great. The door will be open.","Genial. La puerta va a estar abierta.")]},
  {id:"late",nt:"Works = me sirve, me acomoda. Five-thirty works = las cinco y media me sirve. Toolbox = caja de herramientas.",
   npc:["Five-thirty works. I'll bring my toolbox.","Las cinco y media me sirve. Traigo mi caja de herramientas."],go:"age",opts:[O("Thank you so much, Mark.","Muchísimas gracias, Mark.")]},
  {id:"age",easy:[["How old is your washing machine?","¿Cuántos años tiene su lavadora?"],["Hey, how old's your washer?","Oye, ¿cuántos años tiene tu lavadora?"]],ask:["washer","Washer = washing machine. Dryer = the machine that dries clothes.","Washer = lavadora. Dryer = secadora."],
   nt:"Washer = lavadora. Used = usada, de segunda mano. Under warranty = en garantía. Get it? = ¿lo entiendes? (después de un chiste).",
   npc:["Hey, how old's your washer?","Oye, ¿cuántos años tiene tu lavadora?"],opts:[
   O("About twelve years. We bought it used.","Unos doce años. La compramos usada.","ok",{go:"old"}),
   O("Only two years. It's still under warranty!","Solo dos años. ¡Todavía está en garantía!","ok",{go:"warranty"})]},
  {id:"old",nt:"Washer years = años de lavadora (como “años de perro”). Get it? = ¿lo entiendes?, ¿captas el chiste? Mark se ríe de su propio chiste.",
   npc:["Twelve? That's like ninety in washer years. Get it? Like dog years? (He laughs alone.)","¿Doce? Eso es como noventa en años de lavadora. ¿Entiendes? ¿Como los años de perro? (Se ríe solo.)"],go:"cost",opts:[O("Ha! I get it. That's a good one.","¡Ja! Lo entiendo. Buenísimo.")]},
  {id:"warranty",nt:"Call the company first = llama a la empresa primero. It might be free = podría ser gratis. Might = podría (posibilidad).",
   npc:["Under warranty? Then call the company first. It might be free! But I'll still take a look.","¿En garantía? Entonces llama a la empresa primero. ¡Podría ser gratis! Pero igual le echo un vistazo."],go:"cost",opts:[O("Good idea. I'll call them today.","Buena idea. Los llamo hoy.")]},
  {id:"cost",easy:[["Do not worry about the cost. If it is the hose, the part costs twenty dollars.","No se preocupe por el costo. Si es la manguera, la pieza cuesta veinte dólares."],["And don't worry about money. If it's the hose, it's a twenty-buck part. No biggie.","Y no te preocupes por la plata. Si es la manguera, es una pieza de veinte dólares. No es nada."]],ask:["no biggie","No biggie = no big deal; it's not a problem.","No biggie = no es nada, no hay problema."],
   nt:"Part = pieza, repuesto. No biggie = no es nada. Let me pay you = déjame pagarte. Instead = en vez de eso. Owe = deber.",
   npc:["And don't worry about money. If it's the hose, it's a twenty-buck part. No biggie.","Y no te preocupes por la plata. Si es la manguera, es una pieza de veinte dólares. No es nada."],opts:[
   O("Please, let me pay you for your time.","Por favor, déjame pagarte por tu tiempo.","ok",{go:"pay"}),
   O("Thanks, Mark. Can I invite you to dinner instead?","Gracias, Mark. ¿Te puedo invitar a cenar en vez de eso?","ok",{go:"dinner"})]},
  {id:"pay",nt:"Okay, okay = bueno, bueno. You pay for the part = tú pagas la pieza. You owe me a coffee = me debes un café.",
   npc:["Okay, okay. You pay for the part. And you owe me a coffee. Deal?","Bueno, bueno. Tú pagas la pieza. Y me debes un café. ¿Trato?"],go:"tip",opts:[O("Deal!","¡Trato hecho!")]},
  {id:"dinner",nt:"Now you're speaking my language = ahora sí nos entendemos (literalmente, “ahora hablas mi idioma”). Starving = muerto de hambre.",
   npc:["Dinner? Now you're speaking my language! I'll come hungry.","¿Cena? ¡Ahora sí nos entendemos! Voy a ir con hambre."],go:"tip",opts:[O("Ha! My partner will be happy to see you.","¡Ja! Mi pareja se va a alegrar de verte.")]},
  {id:"tip",easy:[["Meanwhile, open the door and use a fan, so the room dries.","Mientras tanto, abra la puerta y use un ventilador para que se seque el cuarto."],["Meantime, quick tip: leave the door open and run a fan. Dry it out, or you'll get mold.","Mientras tanto, un consejo rápido: deja la puerta abierta y prende un ventilador. Sécalo, o te va a salir moho."]],ask:["mold","Mold is green or black stuff that grows where it's wet.","Mold = moho, hongos."],
   nt:"Meantime = mientras tanto. Run a fan = prender un ventilador. Mold = moho. Or you'll get... = o te va a salir... (advertencia).",
   npc:["Meantime, quick tip: leave the door open and run a fan. Dry it out, or you'll get mold.","Mientras tanto, un consejo rápido: deja la puerta abierta y prende un ventilador. Sécalo, o te va a salir moho."],opts:[
   O("Mold? What's that?","¿Mold? ¿Qué es eso?","ok",{go:"mold"}),
   O("Good idea. I'll get a fan right now.","Buena idea. Pongo un ventilador ahora mismo.","ok",{go:"bye"})]},
  {id:"mold",nt:"Green or black stuff = cosas verdes o negras. Grows = crece. Smells bad = huele mal. Lungs = pulmones.",
   npc:["Mold is that green or black stuff that grows when it's wet. Smells bad, and it's bad for your lungs.","El moho es eso verde o negro que crece cuando hay humedad. Huele mal y es malo para los pulmones."],go:"bye",opts:[O("Oh, I know it. I'll get a fan right now.","Ah, lo conozco. Pongo un ventilador ahora mismo.")]},
  {id:"bye",easy:[["See you later. Please do not use the washing machine before I arrive.","Nos vemos más tarde. Por favor, no use la lavadora antes de que yo llegue."],["See ya later. And hey, no laundry till I get there, okay?","Nos vemos más tarde. Y oye, nada de lavar ropa hasta que llegue, ¿sí?"]],ask:["till I get there","Till = until. Till I get there = until I arrive.","Till = until. Till I get there = hasta que llegue."],
   nt:"Till = until (hasta). Get there = llegar. Thanks a million = mil gracias. You're a lifesaver = me salvaste la vida.",
   npc:["See ya later. And hey, no laundry till I get there, okay?","Nos vemos más tarde. Y oye, nada de lavar ropa hasta que llegue, ¿sí?"],opts:[
   O("Don't worry. Thanks a million, Mark!","No te preocupes. ¡Mil gracias, Mark!","ok",{out:"good",re:["Anytime, neighbor. That's what neighbors are for!","Cuando quieras, vecino. ¡Para eso están los vecinos!"]}),
   O("You're a lifesaver, Mark. I owe you one.","Me salvaste la vida, Mark. Te debo una.","ok",{out:"good",re:["Ha! A laundry-saver. Get it? Okay, see ya later.","¡Ja! Me salvaste la ropa. ¿Entiendes? Bueno, nos vemos."]}),
   O("Okay. And please don't be late.","Bueno. Y por favor no llegues tarde.","ok",{out:"fair",re:["(Mark raises an eyebrow.) ...Sure. I'm doing you a favor, but sure.","(Mark levanta una ceja.) ...Claro. Te estoy haciendo un favor, pero claro."]})]}]}}},

/* 5 ---------- the refrigerator died (long version) ---------- */
{id:"fridge2",lv:2,who:["raj"],cast:["raj"],help:1,title:["The refrigerator died on Sunday","El refrigerador murió el domingo"],
 sum:["Your refrigerator stopped working on Sunday. Tell Raj what happened, choose a new one, bargain, and arrange the delivery.","Tu refrigerador dejó de funcionar el domingo. Cuéntale a Raj qué pasó, elige uno nuevo, regatea y coordina la entrega."],idioms:["steal","bank","halfway","haulaway","soonerbetter"],
 keys:[["It stopped working.","Dejó de funcionar."],["All the food went bad.","Toda la comida se echó a perder."],["I saw it online for...","Lo vi en internet a..."],["Can you take the old one?","¿Se pueden llevar el viejo?"],["When can you deliver it?","¿Cuándo lo pueden entregar?"],["How wide is it?","¿Cuánto mide de ancho?"]],
 make(c){return{task:["Your refrigerator stopped working on Sunday. Buy a new one, but don't pay too much. You need it soon! Talk about the past (what happened), the present (your kitchen) and the future (the delivery).","Tu refrigerador dejó de funcionar el domingo. Compra uno nuevo, pero no pagues demasiado. ¡Lo necesitas pronto! Habla del pasado (qué pasó), del presente (tu cocina) y del futuro (la entrega)."],turns:[
  {easy:[["Welcome. How can I help you today?","Bienvenido. ¿En qué le puedo ayudar hoy?"],["My friend! What brings you in?","¡Amigo! ¿Qué te trae por aquí?"]],ask:["died","For machines, “it died” = it stopped working completely.","Para máquinas, “it died” = dejó de funcionar del todo."],
   nt:"My refrigerator died = mi refrigerador murió (dejó de funcionar). Die → died (pasado regular). ¡Ojo! No se dice “is died”. Fridge = refrigerador (informal).",
   npc:[c.g[0]+" What brings you in?",c.g[1]+" ¿Qué te trae por aquí?"],opts:[
   O("My refrigerator died on Sunday.","Mi refrigerador murió el domingo.","ok",{go:"sunday"}),
   O("I need a new refrigerator. Fast!","Necesito un refrigerador nuevo. ¡Rápido!","ok",{go:"fast"}),
   O("My refrigerator is died.","Mi refrigerador está murió.","bad",{fb:["Say: My refrigerator died. (past) or: My refrigerator is dead. (now)","Di: My refrigerator died. (pasado) o: My refrigerator is dead. (ahora)"]})]},
  {id:"fast",nt:"I love fast customers = me encantan los clientes rápidos (Raj bromea). The old one = el viejo.",
   npc:["Fast? I love fast customers! What happened to the old one?","¿Rápido? ¡Me encantan los clientes rápidos! ¿Qué le pasó al viejo?"],go:"sunday",opts:[O("It died on Sunday. No warning.","Murió el domingo. Sin aviso.")]},
  {id:"sunday",easy:[["That is terrible. What did you do with your food?","Qué terrible. ¿Qué hizo con su comida?"],["Oh no, on a Sunday! What happened to all your food?","¡Ay, no, un domingo! ¿Qué pasó con toda tu comida?"]],ask:["go bad","Go bad = become old and not good to eat. Past: went bad.","Go bad = echarse a perder. Pasado: went bad."],
   nt:"Go bad → went bad = echarse a perder (irregular). Throw away → threw away = botar. Cooler = hielera, cooler. Kept = guardó (de keep).",
   npc:["Oh no, on a Sunday! What happened to all your food?","¡Ay, no, un domingo! ¿Qué pasó con toda tu comida?"],opts:[
   O("Everything went bad. I had to throw away the milk, the meat, everything.","Todo se echó a perder. Tuve que botar la leche, la carne, todo.","ok",{go:"threw"}),
   O("We put everything in coolers with ice. Our neighbor kept the meat.","Pusimos todo en hieleras con hielo. Nuestro vecino nos guardó la carne.","ok",{go:"coolers"}),
   O("All the food goed bad.","Toda la comida se echó a perder.","bad",{fb:["Go is irregular: go → went. Say: All the food went bad.","Go es irregular: go → went. Di: All the food went bad."]})]},
  {id:"threw",nt:"What a waste! = ¡qué desperdicio! I'm so sorry = lo siento mucho. Raj es dramático.",
   npc:["What a waste! I'm so sorry, my friend. Food is sacred.","¡Qué desperdicio! Lo siento mucho, amigo. La comida es sagrada."],go:"old",opts:[O("I know. It hurt my heart.","Lo sé. Me dolió el alma.")]},
  {id:"coolers",nt:"Smart = inteligente. Good neighbors are worth their weight in gold = los buenos vecinos valen oro.",
   npc:["Smart! Good neighbors are worth their weight in gold.","¡Inteligente! Los buenos vecinos valen oro."],go:"old",opts:[O("That's true. We're lucky.","Es verdad. Tenemos suerte.")]},
  {id:"old",easy:[["How old was your refrigerator?","¿Cuántos años tenía su refrigerador?"],["And how old was the old one?","¿Y cuántos años tenía el viejo?"]],ask:["should've","Should've = should have. Advice about the past (too late now).","Should've = should have: deberías haber (consejo sobre el pasado, ya tarde)."],
   nt:"How old was it? = ¿cuántos años tenía? (pasado, porque ya murió). Strange noise = ruido raro. It came with the house = venía con la casa.",
   npc:["And how old was the old one?","¿Y cuántos años tenía el viejo?"],opts:[
   O("Fifteen years. It made a strange noise for weeks.","Quince años. Hizo un ruido raro por semanas.","ok",{go:"noise"}),
   O("I don't know. It came with the house.","No sé. Venía con la casa.","ok",{go:"house"})]},
  {id:"noise",nt:"Saying goodbye = despidiéndose. You should've called me = deberías haberme llamado (should have + participio: consejo tarde).",
   npc:["Ah, the noise! That was the fridge saying goodbye. You should've called me then!","¡Ah, el ruido! Era el refri despidiéndose. ¡Deberías haberme llamado en ese momento!"],go:"size",opts:[O("I know. I should've called you.","Lo sé. Debería haberte llamado.")]},
  {id:"house",nt:"Mystery fridge = el refri misterioso. Nobody knows = nadie sabe. Raj bromea.",
   npc:["Ha! The mystery fridge. Nobody knows how old. Okay, no more mysteries. Let's find you a new one.","¡Ja! El refri misterioso. Nadie sabe cuántos años tiene. Bueno, basta de misterios. Busquemos uno nuevo."],go:"size",opts:[O("Yes, please.","Sí, por favor.")]},
  {id:"size",easy:[["Do you know the size of the space in your kitchen?","¿Sabe el tamaño del espacio en su cocina?"],["First, important question: did you measure the space?","Primero, pregunta importante: ¿mediste el espacio?"]],ask:["measure","Measure = find the size with a tape measure.","Measure = medir."],
   nt:"Measure = medir. Wide = ancho. Tall = alto. Inches = pulgadas (1 pulgada = 2,5 cm). It's thirty-six inches wide = mide 36 pulgadas de ancho.",
   npc:["First, important question: did you measure the space?","Primero, pregunta importante: ¿mediste el espacio?"],opts:[
   O("Yes. It's thirty-six inches wide and seventy inches tall.","Sí. Mide treinta y seis pulgadas de ancho y setenta de alto.","ok",{go:"models"}),
   O("Oops. I didn't measure it.","Uy. No lo medí.","ok",{go:"measure"}),
   O("Yes, it measures thirty-six inches of wide.","Sí, mide treinta y seis pulgadas de ancho.","bad",{fb:["In English: It's thirty-six inches wide. (number + inches + wide)","En inglés: It's thirty-six inches wide. (número + inches + wide)"]})]},
  {id:"measure",nt:"Text me a photo = mándame una foto. Tape measure = huincha, cinta métrica. Before we deliver = antes de entregar.",
   npc:["No problem. Text me a photo with a tape measure before we deliver. But let me show you some beauties.","No hay problema. Mándame una foto con cinta métrica antes de la entrega. Pero déjame mostrarte unas bellezas."],go:"models",opts:[O("Okay. Show me.","Bueno. Muéstrame.")]},
  {id:"models",easy:[["This model has a big freezer and an ice maker. Today it costs thirteen hundred dollars. It is a very good price.","Este modelo tiene un congelador grande y máquina de hielo. Hoy cuesta mil trescientos dólares. Es un muy buen precio."],["Look at this beauty. French doors, ice maker, huge freezer. Today only thirteen hundred. It's a steal!","Mira esta belleza. Puertas dobles, máquina de hielo, congelador enorme. Hoy solo mil trescientos. ¡Es una ganga!"]],ask:["It's a steal","It's a steal = it's very cheap, a great deal (nobody is stealing!).","It's a steal = es una ganga (¡nadie está robando!)."],
   nt:"It's a steal = es una ganga. Thirteen hundred = 1.300 (se dice así). Break the bank = arruinarse, gastar demasiado. Smaller = más chico.",
   npc:["Look at this beauty. French doors, ice maker, huge freezer. Today only thirteen hundred. It's a steal!","Mira esta belleza. Puertas dobles, máquina de hielo, congelador enorme. Hoy solo mil trescientos. ¡Es una ganga!"],opts:[
   O("A steal? Is it stolen?","¿Una ganga? ¿Es robado?","ok",{go:"steal"}),
   O("That's a lot. It'll break the bank.","Es mucho. Me voy a arruinar.","ok",{go:"bank"}),
   O("What about that smaller one?","¿Y ese más chico?","ok",{go:"small"})]},
  {id:"steal",nt:"Raj explica: It's so cheap, it's almost like stealing = es tan barato que es casi como robar. Legal = legal.",
   npc:["Ha! No, no! It means it's so cheap, it's almost like you're stealing it. Everything here is legal, my friend!","¡Ja! ¡No, no! Significa que es tan barato que es casi como robarlo. ¡Aquí todo es legal, amigo!"],go:"price",opts:[O("Ha! Okay. But it's still a lot of money.","¡Ja! Bueno. Pero igual es mucha plata.")]},
  {id:"bank",nt:"You're learning fast = aprendes rápido. Break the bank = arruinarse. Raj se ríe porque usaste la expresión.",
   npc:["Break the bank! You're learning fast. Okay, okay, I don't want to break your bank.","¡Arruinarte! Aprendes rápido. Bueno, bueno, no quiero arruinarte."],go:"price",opts:[O("Thank you. So what's your best price?","Gracias. ¿Y cuál es tu mejor precio?")]},
  {id:"small",nt:"No ice maker = sin máquina de hielo. Ice trays = cubeteras. Like your grandma = como tu abuela. Raj bromea.",
   npc:["This one? Eight-fifty. No ice maker. You'll make ice in trays, like your grandma.","¿Este? Ochocientos cincuenta. Sin máquina de hielo. Vas a hacer hielo en cubeteras, como tu abuela."],go:"price",opts:[O("Ha! My grandma had no fridge at all.","¡Ja! Mi abuela ni siquiera tenía refrigerador.")]},
  {id:"price",easy:[["For you, the big one is twelve hundred fifty dollars. The small one is eight hundred fifty.","Para usted, el grande cuesta mil doscientos cincuenta dólares. El chico, ochocientos cincuenta."],["Okay. For you: the big one, twelve-fifty. The small one, eight-fifty. Whaddaya say?","Bueno. Para ti: el grande, mil doscientos cincuenta. El chico, ochocientos cincuenta. ¿Qué dices?"]],ask:["Whaddaya say?","Whaddaya say? = What do you say? = Do you agree?","Whaddaya say? = What do you say? = ¿Qué dices?"],
   nt:"Whaddaya = what do you. Twelve-fifty = 1.250. Meet me halfway = encontrémonos a mitad de camino. I saw it online for... = lo vi en internet a...",
   npc:["Okay. For you: the big one, twelve-fifty. The small one, eight-fifty. Whaddaya say?","Bueno. Para ti: el grande, mil doscientos cincuenta. El chico, ochocientos cincuenta. ¿Qué dices?"],opts:[
   O("I saw the big one online for eleven-fifty.","Vi el grande en internet a mil ciento cincuenta.","ok",{go:"online"}),
   O("Could you meet me halfway? Eleven hundred?","¿Podemos llegar a un punto medio? ¿Mil cien?","ok",{go:"halfway"}),
   O("I'll take the small one. Eight-fifty is fine.","Me llevo el chico. Ochocientos cincuenta está bien.","ok",{go:"deliver"})]},
  {id:"online",nt:"Install = instalar. Haul away = llevarse (algo grande y pesado). Best price = mejor precio. Raj defiende su tienda.",
   npc:["Online? But online, they don't install it, and they don't haul away the old one. Twelve hundred. My best price.","¿En internet? Pero en internet no lo instalan y no se llevan el viejo. Mil doscientos. Mi mejor precio."],go:"deal",opts:[O("Twelve hundred with free installation?","¿Mil doscientos con instalación gratis?")]},
  {id:"halfway",nt:"You drive a hard bargain = eres duro para negociar. Eleven seventy-five = 1.175. Haul away the old one for free = se llevan el viejo gratis.",
   npc:["Eleven hundred? You drive a hard bargain, my friend! Eleven seventy-five, and we haul away the old one for free.","¿Mil cien? ¡Eres duro para negociar, amigo! Mil ciento setenta y cinco, y nos llevamos el viejo gratis."],go:"deal",opts:[O("Hmm. Eleven seventy-five...","Mmm. Mil ciento setenta y cinco...")]},
  {id:"deal",easy:[["Do we have a deal?","¿Tenemos un trato?"],["So? Do we have a deal?","¿Y? ¿Tenemos trato?"]],ask:["deal","Deal = an agreement. “Deal!” = I agree!","Deal = trato. “Deal!” = ¡trato hecho!"],
   nt:"Deal! = ¡trato hecho! Let me think about it = déjame pensarlo (a veces es una técnica para obtener un mejor precio).",
   npc:["So? Do we have a deal?","¿Y? ¿Tenemos trato?"],opts:[
   O("Deal!","¡Trato hecho!","ok",{go:"deliver"}),
   O("Let me think about it.","Déjame pensarlo.","ok",{go:"think"})]},
  {id:"think",nt:"Wait, wait! = ¡espera, espera! Final offer = oferta final. Free installation = instalación gratis. La técnica funcionó.",
   npc:["Wait, wait! Don't go! Free installation too. Final offer. Really final!","¡Espera, espera! ¡No te vayas! Instalación gratis también. Oferta final. ¡De verdad final!"],go:"deliver",opts:[O("Okay. Now it's a deal!","Bueno. ¡Ahora sí, trato hecho!")]},
  {id:"deliver",easy:[["When would you like us to deliver it? Thursday or Saturday, from nine to twelve.","¿Cuándo quiere que lo entreguemos? El jueves o el sábado, de nueve a doce."],["Excellent! When d'you want it delivered? Our truck can come Thursday or Saturday, nine to noon.","¡Excelente! ¿Cuándo lo quieres? Nuestro camión puede ir el jueves o el sábado, de nueve a doce."]],ask:["The sooner, the better","The sooner, the better = as soon as possible is best.","The sooner, the better = mientras antes, mejor."],
   nt:"Deliver = entregar. Deliver it to me (no “deliver me it”). The sooner, the better = mientras antes, mejor. Nine to noon = de nueve a doce.",
   npc:["Excellent! When d'you want it delivered? Our truck can come Thursday or Saturday, nine to noon.","¡Excelente! ¿Cuándo lo quieres? Nuestro camión puede ir el jueves o el sábado, de nueve a doce."],opts:[
   O("Saturday morning, please.","El sábado en la mañana, por favor.","ok",{go:"sat"}),
   O("Thursday, please. The sooner, the better!","El jueves, por favor. ¡Mientras antes, mejor!","ok",{go:"thu"}),
   O("Can you deliver me it on Thursday?","¿Me lo puede entregar el jueves?","bad",{fb:["Say: Can you deliver it on Thursday? or: Can you deliver it to me on Thursday?","Di: Can you deliver it on Thursday? o: Can you deliver it to me on Thursday?"]})]},
  {id:"sat",nt:"Over eighteen = mayor de dieciocho. Has to be home = tiene que estar en casa. They'll call = van a llamar. Thirty minutes before = treinta minutos antes.",
   npc:["Saturday, nine to noon. Somebody over eighteen has to be home. The driver will call thirty minutes before.","Sábado, de nueve a doce. Tiene que haber alguien mayor de dieciocho en casa. El chofer va a llamar treinta minutos antes."],go:"haul",opts:[O("No problem. I'll be home.","No hay problema. Voy a estar en casa.")]},
  {id:"thu",nt:"Thursday it is = el jueves, entonces. The driver will call = el chofer va a llamar. Ahead = antes.",
   npc:["The sooner, the better! Thursday it is. The driver will call thirty minutes ahead.","¡Mientras antes, mejor! El jueves, entonces. El chofer va a llamar treinta minutos antes."],go:"haul",opts:[O("Perfect. I'll take the morning off.","Perfecto. Me voy a tomar la mañana libre.")]},
  {id:"haul",easy:[["Would you like us to take your old refrigerator away?","¿Quiere que nos llevemos su refrigerador viejo?"],["And the old one? We can haul it away. Usually there's a twenty-five-dollar fee. For you, free.","¿Y el viejo? Nos lo podemos llevar. Normalmente cobramos veinticinco dólares. Para ti, gratis."]],ask:["haul away","Haul away = take something big and heavy away.","Haul away = llevarse algo grande y pesado."],
   nt:"Haul away = llevarse algo pesado. Fee = cargo, tarifa. Recycle = reciclar. Take it away = llévenselo.",
   npc:["And the old one? We can haul it away. Usually there's a twenty-five-dollar fee. For you, free.","¿Y el viejo? Nos lo podemos llevar. Normalmente cobramos veinticinco dólares. Para ti, gratis."],opts:[
   O("Yes, please! Take it away.","¡Sí, por favor! Llévenselo.","ok",{go:"stairs"}),
   O("Sorry, what does “haul away” mean?","Perdón, ¿qué significa “haul away”?","ok",{go:"haulq"})]},
  {id:"haulq",nt:"Raj explica: we take it with us = nos lo llevamos. Big and heavy = grande y pesado. To the recycling center = al centro de reciclaje.",
   npc:["It means we take it with us. Big, heavy things. We take it to the recycling center. You do nothing!","Significa que nos lo llevamos. Cosas grandes y pesadas. Lo llevamos al centro de reciclaje. ¡Tú no haces nada!"],go:"stairs",opts:[O("Oh, great! Yes, please.","¡Ah, genial! Sí, por favor.")]},
  {id:"stairs",easy:[["Are there any stairs or narrow doors?","¿Hay escaleras o puertas angostas?"],["Any stairs? Narrow doors? The guys need to know.","¿Escaleras? ¿Puertas angostas? Los muchachos necesitan saber."]],ask:["narrow","Narrow = not wide; with little space.","Narrow = angosto."],
   nt:"Stairs = escaleras. Steps = escalones. Narrow = angosto. One floor = un piso. The guys = los muchachos (los repartidores).",
   npc:["Any stairs? Narrow doors? The guys need to know.","¿Escaleras? ¿Puertas angostas? Los muchachos necesitan saber."],opts:[
   O("Three steps at the front door. That's it.","Tres escalones en la puerta de entrada. Nada más.","ok",{go:"steps"}),
   O("No, it's all on one floor.","No, todo es en un piso.","ok",{go:"flat"})]},
  {id:"steps",nt:"No problem = no hay problema. Dolly = carrito de carga. Strong = fuertes. Raj presume de su equipo.",
   npc:["Three steps? Easy. They have a dolly. And they're strong. Stronger than me!","¿Tres escalones? Fácil. Tienen un carrito. Y son fuertes. ¡Más fuertes que yo!"],go:"pay",opts:[O("Ha! Great.","¡Ja! Genial.")]},
  {id:"flat",nt:"Even better = aún mejor. Fifteen minutes = quince minutos. In and out = entran y salen rápido.",
   npc:["Even better! Fifteen minutes, in and out.","¡Aún mejor! Quince minutos, entran y salen."],go:"pay",opts:[O("Perfect.","Perfecto.")]},
  {id:"pay",easy:[["How would you like to pay? We also offer financing with zero percent interest.","¿Cómo desea pagar? También ofrecemos financiamiento sin interés."],["Now, how d'you wanna pay? Card, cash, or financing? Zero percent for twelve months.","Ahora, ¿cómo quieres pagar? ¿Tarjeta, efectivo o financiamiento? Cero por ciento por doce meses."]],ask:["financing","Financing = pay a little every month, instead of all today.","Financing = financiamiento, pagar un poco cada mes."],
   nt:"Financing = financiamiento. Interest = interés. Zero percent = cero por ciento. Monthly payments = cuotas mensuales. On time = a tiempo.",
   npc:["Now, how d'you wanna pay? Card, cash, or financing? Zero percent for twelve months.","Ahora, ¿cómo quieres pagar? ¿Tarjeta, efectivo o financiamiento? Cero por ciento por doce meses."],opts:[
   O("Card, please.","Tarjeta, por favor.","ok",{go:"final"}),
   O("Financing? How does that work?","¿Financiamiento? ¿Cómo funciona?","ok",{go:"finance"})]},
  {id:"finance",nt:"A little every month = un poco cada mes. No interest = sin interés. If you pay on time = si pagas a tiempo. ¡Ojo con la letra chica (the fine print)!",
   npc:["You pay a little every month, about a hundred a month for twelve months. No interest, if you pay on time. Read the fine print, okay?","Pagas un poco cada mes, unos cien al mes por doce meses. Sin interés, si pagas a tiempo. Lee la letra chica, ¿sí?"],go:"final",opts:[O("Sounds good. Let's do financing.","Suena bien. Hagamos el financiamiento.")]},
  {id:"final",easy:[["Thank you for your purchase. Enjoy your new refrigerator.","Gracias por su compra. Disfrute su refrigerador nuevo."],["All set! Thank you, my friend. Soon you'll have cold milk again!","¡Todo listo! Gracias, amigo. ¡Pronto vas a tener leche fría otra vez!"]],ask:["All set","All set = everything is ready.","All set = todo listo."],
   nt:"All set = todo listo. Cold milk = leche fría. You've been a big help = me ayudaste mucho. Raj es feliz.",
   npc:["All set! Thank you, my friend. Soon you'll have cold milk again!","¡Todo listo! Gracias, amigo. ¡Pronto vas a tener leche fría otra vez!"],opts:[
   O("Thanks, Raj. You've been a big help.","Gracias, Raj. Me ayudaste mucho.","ok",{out:"good",re:["My pleasure! And next time it makes a strange noise, call me!","¡Un placer! ¡Y la próxima vez que haga un ruido raro, llámame!"]}),
   O("Thank you. I'm gonna tell all my friends about your store.","Gracias. Les voy a contar a todos mis amigos de tu tienda.","ok",{out:"good",re:["Ah, that's the best payment! Enjoy, my friend.","¡Ah, ese es el mejor pago! Disfrútalo, amigo."]}),
   O("Okay. Bye.","Bueno. Chau.","ok",{out:"fair",re:["Bye, bye... (Raj looks a little sad. He wanted to talk more.)","Chau, chau... (Raj se ve un poco triste. Quería conversar más.)"]})]}]}}},

/* 6 ---------- the TV is a lemon (long version) ---------- */
{id:"lemon2",lv:2,who:["mark"],cast:["mark","raj"],help:1,title:["The TV broke again","El televisor se malogró otra vez"],
 sum:["Third time! Your TV broke again, in the middle of a movie. Explain the problem to Mark, talk to Raj, and choose: a new TV or your money back. Polite or angry: you choose.","¡Tercera vez! Tu televisor se malogró otra vez, en medio de una película. Explícale el problema a Mark, habla con Raj y elige: un televisor nuevo o la devolución del dinero. Amable o enojado: tú eliges."],idioms:["lemon","straw","yourcall","makeitup","murphy"],
 keys:[["This is the third time.","Es la tercera vez."],["It has broken three times.","Se ha roto tres veces."],["the last straw","la gota que rebalsó el vaso"],["a refund","una devolución del dinero"],["I'd like to speak to the manager.","Quisiera hablar con el gerente."],["We were watching...","Estábamos viendo..."]],
 make(c){return{task:["You bought a TV two months ago. Mark has fixed it twice. Last night it broke again, in the middle of a movie. Explain the problem and get a solution. Use the present perfect: it has broken, Mark has fixed it.","Compraste un televisor hace dos meses. Mark lo ha arreglado dos veces. Anoche se malogró otra vez, en medio de una película. Explica el problema y consigue una solución. Usa el presente perfecto: it has broken, Mark has fixed it."],turns:[
  {easy:[["Hello. Is that your television again?","Hola. ¿Ese es su televisor otra vez?"],["Oh, hey. Uh-oh. Is that your TV again?","Ah, hola. Uy. ¿Ese es tu tele otra vez?"]],ask:["the third time","The third time = 1st, 2nd, 3rd. First time, second time, third time.","The third time = la tercera vez."],
   nt:"Presente perfecto para algo que ha pasado varias veces hasta hoy: It has broken three times = se ha roto tres veces (break → broke → broken). Uh-oh = uy.",
   npc:[c.g[0]+" Uh-oh. Is that your TV again?",c.g[1]+" Uy. ¿Ese es tu tele otra vez?"],opts:[
   O("Yes. It broke again. This is the third time.","Sí. Se malogró otra vez. Es la tercera vez.","ok",{go:"third"}),
   O("I can't believe it. Last night it died in the middle of a movie.","No lo puedo creer. Anoche se murió en medio de una película.","ok",{go:"movie"}),
   O("Yes. It has broke three times.","Sí. Se ha rompido tres veces.","bad",{fb:["Use the participle: break → broke → broken. Say: It has broken three times.","Usa el participio: break → broke → broken. Di: It has broken three times."]})]},
  {id:"movie",nt:"In the middle of = en medio de. We never saw the ending = nunca vimos el final (see → saw).",
   npc:["In the middle of a movie? Oh, that's the worst.","¿En medio de una película? Ay, eso es lo peor."],go:"third",opts:[O("We never saw the ending! And it's the third time.","¡Nunca vimos el final! Y es la tercera vez.")]},
  {id:"third",easy:[["What happened this time? Is it the same problem?","¿Qué pasó esta vez? ¿Es el mismo problema?"],["What happened this time? Same as before?","¿Qué pasó esta vez? ¿Igual que antes?"]],ask:["same as before","Same as before = the same thing that happened the other times.","Same as before = igual que antes."],
   nt:"Same as before = igual que antes. The screen goes black = la pantalla se pone negra. I can still hear = todavía escucho. Worse = peor. A line down the middle = una línea al medio.",
   npc:["What happened this time? Same as before?","¿Qué pasó esta vez? ¿Igual que antes?"],opts:[
   O("Same thing. The screen goes black, but I can still hear the sound.","Lo mismo. La pantalla se pone negra, pero todavía escucho el sonido.","ok",{go:"black"}),
   O("Worse. Now there's a line down the middle.","Peor. Ahora hay una línea al medio.","ok",{go:"line"})]},
  {id:"black",nt:"Backlight = luz de fondo (de la pantalla). I replaced it = la cambié. Twice = dos veces. Mark se rasca la cabeza.",
   npc:["The backlight again? I replaced it twice! (He scratches his head.)","¿La luz de fondo otra vez? ¡La cambié dos veces! (Se rasca la cabeza.)"],go:"lemon",opts:[O("I know. That's why I'm here.","Lo sé. Por eso estoy aquí.")]},
  {id:"line",nt:"A line? = ¿una línea? The panel = el panel, la pantalla. Not good = nada bueno. Expensive = caro.",
   npc:["A line? That's the panel. Not good. That's the most expensive part.","¿Una línea? Es el panel. Nada bueno. Es la pieza más cara."],go:"lemon",opts:[O("Great. Just great.","Genial. Simplemente genial.")]},
  {id:"lemon",easy:[["I have repaired it twice. This television has a factory defect.","Lo he reparado dos veces. Este televisor tiene un defecto de fábrica."],["Man, I've fixed it twice. That TV is a lemon.","Uf, lo he arreglado dos veces. Ese tele es un limón."]],ask:["a lemon","A lemon = a product that is bad from the factory and keeps breaking.","A lemon = un producto que salió malo de fábrica, que se rompe siempre."],
   nt:"A lemon = producto defectuoso (¡no es la fruta!). The last straw = la gota que rebalsó el vaso. I've fixed = he arreglado (presente perfecto).",
   npc:["Man, I've fixed it twice. That TV is a lemon.","Uf, lo he arreglado dos veces. Ese tele es un limón."],opts:[
   O("A lemon? Like the fruit?","¿Un limón? ¿Como la fruta?","ok",{go:"lemonq"}),
   O("That's the last straw. I want a new one.","Es la gota que rebalsó el vaso. Quiero uno nuevo.","ok",{go:"straw"}),
   O("You're a terrible repairman!","¡Eres un pésimo técnico!","rude",{go:"rudemark"})]},
  {id:"lemonq",nt:"Mark explica. Bad from the factory = malo de fábrica. Keeps breaking = se sigue rompiendo. Let me get Raj = déjame llamar a Raj.",
   npc:["Ha! No. A lemon is a product that's bad from the factory. It keeps breaking. Let me get Raj. He's the boss.","¡Ja! No. Un limón es un producto que salió malo de fábrica. Se sigue rompiendo. Déjame llamar a Raj. Él es el jefe."],go:"raj",opts:[O("Okay. Thanks, Mark.","Bueno. Gracias, Mark.")]},
  {id:"straw",nt:"The last straw = la gota que rebalsó el vaso (literalmente, la última paja). I get it = te entiendo. Totally fair = totalmente justo.",
   npc:["The last straw. I get it, totally fair. Let me get Raj. He's the boss.","La gota que rebalsó el vaso. Te entiendo, es totalmente justo. Déjame llamar a Raj. Él es el jefe."],go:"raj",opts:[O("Thanks, Mark.","Gracias, Mark.")]},
  {id:"rudemark",nt:"Mark se siente mal. Hey = oye. The problem is the TV, not me = el problema es el tele, no yo. Frustrated = frustrado.",
   npc:["Hey, hey. I fixed it twice. The problem is the TV, not me. Let me get Raj.","Oye, oye. Lo arreglé dos veces. El problema es el tele, no yo. Déjame llamar a Raj."],go:"raj",opts:[O("Sorry, Mark. I'm just frustrated.","Perdón, Mark. Solo estoy frustrado.")]},
  {id:"raj",by:"raj",easy:[["(Raj) Hello. Mark told me what happened. I am very sorry. How can I help you?","(Raj) Hola. Mark me contó lo que pasó. Lo siento mucho. ¿En qué le puedo ayudar?"],["(Raj) Hello, my friend. Mark told me everything. I'm so sorry. What can I do for you?","(Raj) Hola, amigo. Mark me contó todo. Lo siento mucho. ¿Qué puedo hacer por ti?"]],ask:["manager","The manager = the person in charge of the store.","The manager = el gerente, el encargado."],
   nt:"I'd like... = quisiera (educado). A refund = devolución del dinero. My money back = que me devuelvan la plata. Speak to the manager = hablar con el gerente.",
   npc:["(Raj) Hello, my friend. Mark told me everything. I'm so sorry. What can I do for you?","(Raj) Hola, amigo. Mark me contó todo. Lo siento mucho. ¿Qué puedo hacer por ti?"],opts:[
   O("I'd like a new TV, or my money back.","Quisiera un televisor nuevo, o que me devuelvan el dinero.","ok",{go:"offer"}),
   O("I'd like to speak to the manager.","Quisiera hablar con el gerente.","ok",{go:"manager"}),
   O("This store sells garbage!","¡Esta tienda vende basura!","rude",{go:"angry"})]},
  {id:"manager",by:"raj",nt:"I'm the manager = yo soy el gerente. And the owner = y el dueño. Raj se ríe.",
   npc:["(Raj) Ha! I'm the manager, my friend. And the owner. And sometimes the janitor. Tell me.","(Raj) ¡Ja! Yo soy el gerente, amigo. Y el dueño. Y a veces el conserje. Cuéntame."],go:"offer",opts:[O("Oh! Sorry. I'd like a new TV, or a refund.","¡Ah! Perdón. Quisiera un televisor nuevo, o la devolución.")]},
  {id:"angry",by:"raj",nt:"Calm down = cálmate. Let's fix this together = arreglemos esto juntos. Raj mantiene la calma.",
   npc:["(Raj) Okay, okay. I understand you're angry. Please, calm down. Let's fix this together.","(Raj) Bueno, bueno. Entiendo que estés enojado. Por favor, cálmate. Arreglemos esto juntos."],go:"offer",opts:[O("Sorry. It's just the third time.","Perdón. Es que es la tercera vez.")]},
  {id:"offer",by:"raj",easy:[["(Raj) I can give you a new and better television for the same price, or a full refund. You decide.","(Raj) Le puedo dar un televisor nuevo y mejor por el mismo precio, o la devolución completa. Usted decide."],["(Raj) You're right. Three times is too many. I can give you a new TV, a better one, same price. Or a full refund. Your call.","(Raj) Tienes razón. Tres veces es demasiado. Te puedo dar un tele nuevo, uno mejor, mismo precio. O la devolución completa. Tú decides."]],ask:["your call","Your call = you decide; it's your decision.","Your call = tú decides."],
   nt:"Your call = tú decides. Full refund = devolución completa. Better = mejor. Prefer = preferir. What's the difference? = ¿cuál es la diferencia?",
   npc:["(Raj) You're right. Three times is too many. I can give you a new TV, a better one, same price. Or a full refund. Your call.","(Raj) Tienes razón. Tres veces es demasiado. Te puedo dar un tele nuevo, uno mejor, mismo precio. O la devolución completa. Tú decides."],opts:[
   O("I'll take the new TV, please.","Me llevo el tele nuevo, por favor.","ok",{go:"newtv"}),
   O("I'd prefer a refund.","Prefiero la devolución.","ok",{go:"refund"}),
   O("What's the difference between the two TVs?","¿Cuál es la diferencia entre los dos teles?","ok",{go:"diff"})]},
  {id:"diff",by:"raj",nt:"Different brand = otra marca. 4K = mejor imagen. Warranty = garantía. Instead of = en vez de.",
   npc:["(Raj) The new one is a different brand. 4K, better picture, and a two-year warranty instead of one.","(Raj) El nuevo es de otra marca. 4K, mejor imagen y garantía de dos años en vez de uno."],go:"newtv",opts:[O("Two years? Then I'll take the new one.","¿Dos años? Entonces me llevo el nuevo.")]},
  {id:"refund",by:"raj",nt:"Receipt = recibo, boleta. Here it is = aquí está. I think I lost it = creo que lo perdí.",
   npc:["(Raj) Of course. Do you have the receipt?","(Raj) Por supuesto. ¿Tienes el recibo?"],opts:[
   O("Yes, here it is.","Sí, aquí está.","ok",{go:"refundok"}),
   O("Hmm... I think I lost it.","Mmm... creo que lo perdí.","ok",{go:"noreceipt"})]},
  {id:"noreceipt",by:"raj",nt:"No problem = no hay problema. I can find it in the computer = lo puedo buscar en la computadora. Your name = tu nombre.",
   npc:["(Raj) No problem. I can find it in the computer. ...Ah, here you are. Two months ago.","(Raj) No hay problema. Lo puedo buscar en la computadora. ...Ah, aquí estás. Hace dos meses."],go:"refundok",opts:[O("Great. Thank you.","Genial. Gracias.")]},
  {id:"refundok",by:"raj",nt:"Back on your card = de vuelta en tu tarjeta. Business days = días hábiles. Are you sure? = ¿estás seguro? Raj intenta una última vez.",
   npc:["(Raj) Okay. It goes back on your card in three to five business days. But... are you sure? The new one is beautiful.","(Raj) Bueno. Vuelve a tu tarjeta en tres a cinco días hábiles. Pero... ¿estás seguro? El nuevo es precioso."],opts:[
   O("Actually... show me the new one.","La verdad... muéstrame el nuevo.","ok",{go:"newtv"}),
   O("I'm sure. Refund, please.","Estoy seguro. La devolución, por favor.","ok",{go:"sorry"})]},
  {id:"newtv",by:"raj",easy:[["(Raj) Very good. We will deliver it tomorrow, and Mark will install it for free.","(Raj) Muy bien. Se lo entregamos mañana y Mark lo instala gratis."],["(Raj) Great choice! We'll deliver it tomorrow, and Mark'll install it for free. Right, Mark? (Mark) You bet!","(Raj) ¡Buena elección! Te lo llevamos mañana y Mark lo instala gratis. ¿Cierto, Mark? (Mark) ¡Claro que sí!"]],ask:["You bet!","You bet! = Of course! Sure!","You bet! = ¡Claro que sí!"],
   nt:"Mark'll = Mark will. You bet! = ¡claro que sí! Deliver = entregar. Install = instalar. Take away = llevarse.",
   npc:["(Raj) Great choice! We'll deliver it tomorrow, and Mark'll install it for free. Right, Mark? (Mark) You bet!","(Raj) ¡Buena elección! Te lo llevamos mañana y Mark lo instala gratis. ¿Cierto, Mark? (Mark) ¡Claro que sí!"],opts:[
   O("Tomorrow is perfect. What time?","Mañana está perfecto. ¿A qué hora?","ok",{go:"time"}),
   O("Can you take the old one away?","¿Se pueden llevar el viejo?","ok",{go:"oldtv"})]},
  {id:"time",nt:"Between two and four = entre las dos y las cuatro. On the way = en camino. I'll call you = te llamo.",
   npc:["(Mark) Between two and four. I'll call you when I'm on the way.","(Mark) Entre las dos y las cuatro. Te llamo cuando vaya en camino."],go:"sorry",opts:[O("Perfect. Thanks.","Perfecto. Gracias.")]},
  {id:"oldtv",nt:"A better place = un lugar mejor (como se dice de alguien que murió). Recycling center = centro de reciclaje. Mark hace un chiste.",
   npc:["(Mark) Sure! Don't worry, your old TV is going to a better place... the recycling center. Ha!","(Mark) ¡Claro! Tranquilo, tu tele viejo se va a un lugar mejor... el centro de reciclaje. ¡Ja!"],go:"sorry",opts:[O("Ha! Rest in peace, old TV.","¡Ja! Descansa en paz, tele viejo.")]},
  {id:"sorry",by:"raj",easy:[["(Raj) I apologize again. How can I compensate you?","(Raj) Le pido disculpas otra vez. ¿Cómo lo puedo compensar?"],["(Raj) Again, I'm sorry for all the trouble. How can I make it up to you?","(Raj) Otra vez, perdón por todas las molestias. ¿Cómo te puedo compensar?"]],ask:["make it up to you","Make it up to someone = do something nice because you caused a problem.","Make it up to someone = compensar a alguien por un problema."],
   nt:"Make it up to you = compensarte. Trouble = molestia. Things happen = son cosas que pasan. Discount = descuento. Next time = la próxima vez.",
   npc:["(Raj) Again, I'm sorry for all the trouble. How can I make it up to you?","(Raj) Otra vez, perdón por todas las molestias. ¿Cómo te puedo compensar?"],opts:[
   O("It's okay, Raj. Things happen.","Está bien, Raj. Son cosas que pasan.","ok",{go:"happens"}),
   O("Well... maybe a free HDMI cable?","Bueno... ¿quizás un cable HDMI gratis?","ok",{go:"cable"}),
   O("Could you give me a discount next time?","¿Me podrías dar un descuento la próxima vez?","ok",{go:"discount"})]},
  {id:"happens",by:"raj",nt:"You're very kind = eres muy amable. Coupon = cupón. Twenty percent off = veinte por ciento de descuento. Raj te lo da igual.",
   npc:["(Raj) You're very kind. Here, a coupon. Twenty percent off, any time. I insist!","(Raj) Eres muy amable. Toma, un cupón. Veinte por ciento de descuento, cuando quieras. ¡Insisto!"],go:"movie2",opts:[O("Thank you, Raj!","¡Gracias, Raj!")]},
  {id:"cable",by:"raj",nt:"You learn fast = aprendes rápido. It's yours = es tuyo. Free = gratis.",
   npc:["(Raj) Ha! You learn fast. The cable is yours. Free!","(Raj) ¡Ja! Aprendes rápido. El cable es tuyo. ¡Gratis!"],go:"movie2",opts:[O("Thanks, Raj!","¡Gracias, Raj!")]},
  {id:"discount",by:"raj",nt:"Done = hecho. Twenty percent off = veinte por ciento de descuento. I'll write it in the computer = lo anoto en la computadora.",
   npc:["(Raj) Done. Twenty percent off your next purchase. I'll put it in the computer.","(Raj) Hecho. Veinte por ciento de descuento en tu próxima compra. Lo anoto en la computadora."],go:"movie2",opts:[O("Thank you. That's fair.","Gracias. Es justo.")]},
  {id:"movie2",easy:[["What movie were you watching when it stopped working?","¿Qué película estaban viendo cuando dejó de funcionar?"],["So what movie were you watching when it died?","¿Y qué película estaban viendo cuando murió?"]],ask:["were watching","Past continuous: we were watching = an action in progress when something else happened.","Pasado continuo: we were watching = estábamos viendo (una acción en curso cuando pasó otra cosa)."],
   nt:"Pasado continuo: We were watching a movie when the TV died = estábamos viendo una película cuando el tele murió. Right at the best part = justo en la mejor parte.",
   npc:["(Mark) So what movie were you watching when it died?","(Mark) ¿Y qué película estaban viendo cuando murió?"],opts:[
   O("An old action movie. Right at the best part!","Una película de acción vieja. ¡Justo en la mejor parte!","ok",{go:"action"}),
   O("A romantic comedy. My honey was crying, and then... black screen!","Una comedia romántica. Mi amor estaba llorando, y de repente... ¡pantalla negra!","ok",{go:"romcom"}),
   O("We watched a movie when it was dying.","Vimos una película cuando se estaba muriendo.","bad",{fb:["Switch them: the long action is “were watching,” the short one is “died.” We were watching a movie when it died.","Al revés: la acción larga es “were watching” y la corta es “died”. We were watching a movie when it died."]})]},
  {id:"action",nt:"Murphy's Law = la ley de Murphy: si algo puede salir mal, saldrá mal. Classic = clásico.",
   npc:["(Mark) Classic. Murphy's Law: if something can go wrong, it will go wrong.","(Mark) Clásico. La ley de Murphy: si algo puede salir mal, va a salir mal."],go:"end",opts:[O("Exactly! Murphy's Law.","¡Exacto! La ley de Murphy.")]},
  {id:"romcom",nt:"Worst timing ever = el peor momento posible. You gotta = you have got to (tienen que). Watch it again = verla otra vez.",
   npc:["(Mark) Ha! Worst timing ever. Now you gotta watch it again from the beginning.","(Mark) ¡Ja! El peor momento posible. Ahora tienen que verla otra vez desde el principio."],go:"end",opts:[O("Ha! My honey will be happy to cry again.","¡Ja! Mi amor va a estar feliz de llorar otra vez.")]},
  {id:"end",by:"raj",easy:[["(Raj) Thank you for your patience. Enjoy your movie.","(Raj) Gracias por su paciencia. Disfrute su película."],["(Raj) Thank you for your patience, my friend. Tomorrow you'll see the end of that movie. With popcorn!","(Raj) Gracias por tu paciencia, amigo. Mañana vas a ver el final de esa película. ¡Con palomitas!"]],ask:["patience","Patience = staying calm when you have to wait or have problems.","Patience = paciencia."],
   nt:"Patience = paciencia. Popcorn = palomitas, cabritas. I appreciate it = te lo agradezco. Despedirse bien siempre deja una buena impresión.",
   npc:["(Raj) Thank you for your patience, my friend. Tomorrow you'll see the end of that movie. With popcorn!","(Raj) Gracias por tu paciencia, amigo. Mañana vas a ver el final de esa película. ¡Con palomitas!"],opts:[
   O("Thank you, Raj. I really appreciate it.","Gracias, Raj. De verdad te lo agradezco.","ok",{out:"good",re:["My pleasure. That's how we do it here. Customers are family!","Un placer. Así trabajamos aquí. ¡Los clientes son familia!"]}),
   O("Thanks, both of you. You made it right.","Gracias a los dos. Lo arreglaron bien.","ok",{out:"good",re:["(Mark) That's the goal! (Raj) See you soon, my friend!","(Mark) ¡Esa es la idea! (Raj) ¡Nos vemos pronto, amigo!"]}),
   O("Okay. Just make sure this one works.","Bueno. Solo asegúrense de que este funcione.","ok",{out:"fair",re:["(Raj) Of course... (He smiles, but it's not a big smile.)","(Raj) Por supuesto... (Sonríe, pero no es una gran sonrisa.)"]})]}]}}},

/* 7 ---------- slow WiFi: a neighbor is using it (long version) ---------- */
{id:"wifi2",lv:2,who:["ethan"],cast:["ethan"],help:1,title:["The WiFi is super slow","El WiFi está lentísimo"],
 sum:["You're watching a movie, but the WiFi keeps freezing. Call Ethan, follow his steps on the phone, and find out who is using your internet...","Estás viendo una película, pero el WiFi se congela a cada rato. Llama a Ethan, sigue sus pasos por teléfono y descubre quién está usando tu internet..."],idioms:["bear","lifesaver","busted","kickoff"],
 keys:[["This is ... calling.","Habla ... (por teléfono)"],["It keeps freezing.","Se congela a cada rato."],["router","el router (módem)"],["Somebody is using my WiFi.","Alguien está usando mi WiFi."],["There are eleven devices.","Hay once dispositivos."],["Hold on a second.","Espera un segundo."]],
 make(c){return{task:["You are watching a movie at home, but the WiFi is super slow. Call Patel Electronics. Ethan answers. Follow his instructions and fix the problem.","Estás viendo una película en casa, pero el WiFi está lentísimo. Llamas a Patel Electronics. Contesta Ethan. Sigue sus instrucciones y resuelve el problema."],turns:[
  {easy:[["Good evening, Patel Electronics. This is Ethan speaking. How may I help you?","Buenas noches, Patel Electronics. Habla Ethan. ¿En qué le puedo ayudar?"],["Patel Electronics, this is Ethan. What's up?","Patel Electronics, habla Ethan. ¿Qué tal?"]],ask:["This is...","On the phone, say “This is Ethan,” not “I am Ethan.”","Por teléfono se dice “This is Ethan” (habla Ethan), no “I am Ethan”."],
   nt:"Por teléfono: This is Player One = habla Player One. Do you have a minute? = ¿tienes un minuto? Super slow = lentísimo.",
   npc:["Patel Electronics, this is Ethan. How can I help you?","Patel Electronics, habla Ethan. ¿En qué te puedo ayudar?"],opts:[
   O("Hi, Ethan. This is Player One. My WiFi is super slow.","Hola, Ethan. Habla Player One. Mi WiFi está lentísimo.","ok",{go:"slow"}),
   O("Hi. I have a problem with my internet. Do you have a minute?","Hola. Tengo un problema con mi internet. ¿Tienes un minuto?","ok",{go:"minute"}),
   O("Hello, Ethan. I am Player One in the phone.","Hola, Ethan. Soy Player One en el teléfono.","bad",{fb:["On the phone, say: This is Player One. And it's “on the phone,” not “in the phone.”","Por teléfono, di: This is Player One. Y se dice “on the phone”, no “in the phone”."]})]},
  {id:"minute",nt:"Sure thing = claro que sí. Slow night = noche tranquila. What's going on? = ¿qué pasa?",
   npc:["Sure thing. It's a slow night. What's going on?","Claro que sí. Es una noche tranquila. ¿Qué pasa?"],go:"slow",opts:[O("My WiFi is super slow. I'm trying to watch a movie.","Mi WiFi está lentísimo. Estoy tratando de ver una película.")]},
  {id:"slow",easy:[["I'm sorry. Is the movie stopping to load?","Lo siento. ¿La película se detiene para cargar?"],["Oh no. Slow how? Is the movie buffering?","Ay, no. ¿Lento cómo? ¿La película se queda cargando?"]],ask:["buffering","Buffering = the video stops and a little circle spins while it loads.","Buffering = cuando el video se detiene y aparece un círculo girando mientras carga."],
   nt:"Buffering = cargando (el círculo que gira). It keeps freezing = se congela a cada rato (keep + verbo-ing = seguir haciendo algo). Every two minutes = cada dos minutos.",
   npc:["Oh no. Slow how? Is the movie buffering?","Ay, no. ¿Lento cómo? ¿La película se queda cargando?"],opts:[
   O("Yes. It keeps freezing every two minutes.","Sí. Se congela cada dos minutos.","ok",{go:"yest"}),
   O("Buffering? What's that?","¿Buffering? ¿Qué es eso?","ok",{go:"buffq"})]},
  {id:"buffq",nt:"Ethan explica. A little circle spinning = un circulito girando. While it loads = mientras carga.",
   npc:["Buffering is when the movie stops, and you see a little circle spinning while it loads.","Buffering es cuando la película se detiene y ves un circulito girando mientras carga."],go:"yest",opts:[O("Yes! That circle. Every two minutes!","¡Sí! Ese círculo. ¡Cada dos minutos!")]},
  {id:"yest",easy:[["Was it working well before?","¿Funcionaba bien antes?"],["Okay. Was it working fine before?","Bueno. ¿Antes funcionaba bien?"]],ask:["It's been slow","It's been slow for a month = it started a month ago and it's still slow.","It's been slow for a month = está lento desde hace un mes (y sigue)."],
   nt:"Was it working? = ¿funcionaba? (pasado continuo). It's been slow for a month = está lento desde hace un mes (presente perfecto). Until = hasta.",
   npc:["Okay. Was it working fine before?","Bueno. ¿Antes funcionaba bien?"],opts:[
   O("Yes. Until last week, it was perfect.","Sí. Hasta la semana pasada, estaba perfecto.","ok",{go:"week"}),
   O("No. It's been slow for about a month.","No. Está lento desde hace como un mes.","ok",{go:"month"})]},
  {id:"week",nt:"Interesting = interesante. Something changed = algo cambió. Clue = pista. Ethan juega al detective.",
   npc:["Last week? Interesting. So something changed last week. That's a clue.","¿La semana pasada? Interesante. O sea que algo cambió la semana pasada. Es una pista."],go:"restart",opts:[O("A clue? You sound like a detective.","¿Una pista? Suenas como detective.")]},
  {id:"month",nt:"A month? = ¿un mes? Way too long = demasiado tiempo. You should've called = deberías haber llamado.",
   npc:["A month? That's way too long! You should've called sooner. Okay, let's fix it.","¿Un mes? ¡Es demasiado! Deberías haber llamado antes. Bueno, arreglémoslo."],go:"restart",opts:[O("I know. Let's fix it.","Lo sé. Arreglémoslo.")]},
  {id:"restart",easy:[["First, did you try turning the router off and on again?","Primero, ¿intentó apagar y prender el router?"],["Step one, the classic: did you try turning the router off and on again?","Paso uno, el clásico: ¿probaste apagar y prender el router?"]],ask:["router","The router is the small box with lights that sends the WiFi.","El router es la cajita con luces que envía el WiFi."],
   nt:"Did you try turning...? = ¿probaste apagar...? (try + verbo-ing). Hold on = espera. Con yesterday se usa pasado simple: I tried it yesterday (no “I have tried”).",
   npc:["Step one, the classic: did you try turning the router off and on again?","Paso uno, el clásico: ¿probaste apagar y prender el router?"],opts:[
   O("Yes, twice. Nothing changed.","Sí, dos veces. No cambió nada.","ok",{go:"bear"}),
   O("No. Hold on, let me try... Okay, it's back on. Still slow.","No. Espera, déjame probar... Listo, ya prendió. Sigue lento.","ok",{go:"bear"}),
   O("Yes, I have tried it yesterday.","Sí, lo he probado ayer.","bad",{fb:["With “yesterday,” use the simple past: I tried it yesterday.","Con “yesterday” usa pasado simple: I tried it yesterday."]})]},
  {id:"bear",easy:[["Please wait a moment. Can I ask you about your WiFi password?","Espere un momento, por favor. ¿Le puedo preguntar por su contraseña de WiFi?"],["Hmm. Bear with me... Lemme ask you something. What's your WiFi password like?","Mmm. Ten paciencia... Déjame preguntarte algo. ¿Cómo es tu contraseña de WiFi?"]],ask:["bear with me","Bear with me = please be patient, give me a moment.","Bear with me = ten paciencia, dame un momento."],
   nt:"Bear with me = ten paciencia (¡no tiene nada que ver con osos!). What's it like? = ¿cómo es? Is it safe? = ¿es seguro?",
   npc:["Hmm. Bear with me... Lemme ask you something. What's your WiFi password like?","Mmm. Ten paciencia... Déjame preguntarte algo. ¿Cómo es tu contraseña de WiFi?"],opts:[
   O("It's easy. One, two, three, four.","Es fácil. Uno, dos, tres, cuatro.","ok",{go:"easy"}),
   O("Why? Is it safe to tell you?","¿Por qué? ¿Es seguro decírtela?","ok",{go:"safe"}),
   O("Bear? Like the animal?","¿Oso? ¿Como el animal?","ok",{go:"bearq"})]},
  {id:"safe",nt:"Good question = buena pregunta. You shouldn't share it = no deberías compartirla. Just tell me = solo dime. Long or short = larga o corta.",
   npc:["Good question! You shouldn't share it. Just tell me: is it long, or short and easy?","¡Buena pregunta! No deberías compartirla. Solo dime: ¿es larga, o corta y fácil?"],go:"easy",opts:[O("Short and easy. One, two, three, four.","Corta y fácil. Uno, dos, tres, cuatro.")]},
  {id:"bearq",nt:"Ethan explica: bear with me = ten paciencia, dame un segundo. Viene del verbo bear = soportar, aguantar.",
   npc:["Ha! No. “Bear with me” means be patient, gimme a second. So, your password?","¡Ja! No. “Bear with me” significa ten paciencia, dame un segundo. ¿Y tu contraseña?"],go:"easy",opts:[O("Oh! It's easy. One, two, three, four.","¡Ah! Es fácil. Uno, dos, tres, cuatro.")]},
  {id:"easy",easy:[["That password is too easy. Probably many neighbors are using your WiFi.","Esa contraseña es demasiado fácil. Probablemente muchos vecinos están usando su WiFi."],["Oh no. That's way too easy. I bet half the neighborhood's on your WiFi right now!","Ay, no. Es demasiado fácil. ¡Apuesto que medio barrio está usando tu WiFi ahora mismo!"]],ask:["I bet","I bet... = I'm almost sure that...","I bet... = apuesto que..., seguro que..."],
   nt:"I bet = apuesto que. Way too easy = demasiado fácil. Half the neighborhood = medio barrio. Without asking = sin pedir permiso.",
   npc:["Oh no. That's way too easy. I bet half the neighborhood's on your WiFi right now!","Ay, no. Es demasiado fácil. ¡Apuesto que medio barrio está usando tu WiFi ahora mismo!"],opts:[
   O("What? Can people use my WiFi without asking?","¿Qué? ¿La gente puede usar mi WiFi sin pedir permiso?","ok",{go:"steal"}),
   O("Is that why it's so slow?","¿Por eso está tan lento?","ok",{go:"steal"})]},
  {id:"steal",easy:[["Yes. Let us check. Open the router application on your phone. How many devices are connected?","Sí. Revisemos. Abra la aplicación del router en su celular. ¿Cuántos dispositivos están conectados?"],["Yep. Let's check. Open the router app on your phone. How many devices are connected?","Sí. Revisemos. Abre la app del router en tu celular. ¿Cuántos dispositivos hay conectados?"]],ask:["devices","Devices = phones, computers, TVs, tablets... things that connect to the internet.","Devices = dispositivos: celulares, computadoras, teles..."],
   nt:"Devices = dispositivos. There are = hay (plural). There is = hay (singular). How many...? = ¿cuántos...?",
   npc:["Yep. Let's check. Open the router app on your phone. How many devices are connected?","Sí. Revisemos. Abre la app del router en tu celular. ¿Cuántos dispositivos hay conectados?"],opts:[
   O("It says eleven. But we only have three!","Dice once. ¡Pero solo tenemos tres!","ok",{go:"eleven"}),
   O("There is eleven devices.","Hay once dispositivos.","bad",{fb:["Eleven is plural, so use “there are”: There are eleven devices.","Eleven es plural, así que usa “there are”: There are eleven devices."]})]},
  {id:"eleven",easy:[["Eleven! Can you read me the names?","¡Once! ¿Me puede leer los nombres?"],["Eleven?! Okay, read me the names. This is gonna be good.","¿¡Once!? Bueno, léeme los nombres. Esto se pone bueno."]],ask:["This is gonna be good","This is gonna be good = something interesting is coming.","This is gonna be good = esto se pone bueno."],
   nt:"Read me the names = léeme los nombres. Gonna = going to. Ethan está emocionado: es como una película de detectives.",
   npc:["Eleven?! Okay, read me the names. This is gonna be good.","¿¡Once!? Bueno, léeme los nombres. Esto se pone bueno."],opts:[
   O("One is called “Tyler's PlayStation.”","Uno se llama “Tyler's PlayStation”.","ok",{go:"tyler"}),
   O("“Lily's iPad,” “Kitchen TV”... and “Tyler's PlayStation.”","“Lily's iPad”, “Kitchen TV”... y “Tyler's PlayStation”.","ok",{go:"tyler"})]},
  {id:"tyler",easy:[["Tyler? Do you know someone named Tyler?","¿Tyler? ¿Conoce a alguien llamado Tyler?"],["Tyler, huh? Do you know a Tyler?","Tyler, ¿eh? ¿Conoces a algún Tyler?"]],ask:["huh","Huh? = Really? / What? (a sound of surprise or a question)","Huh? = ¿eh?, ¿ah sí? (sorpresa o pregunta)"],
   nt:"Huh = ¿eh? Do you know a Tyler? = ¿conoces a algún Tyler? Teenager = adolescente. Next door = de al lado.",
   npc:["Tyler, huh? Do you know a Tyler?","Tyler, ¿eh? ¿Conoces a algún Tyler?"],opts:[
   O("Yes! Tyler is the teenager next door.","¡Sí! Tyler es el adolescente de al lado.","ok",{go:"teen"}),
   O("Hmm. Maybe the neighbors' kid? I think his name is Tyler.","Mmm. ¿Quizás el hijo de los vecinos? Creo que se llama Tyler.","ok",{go:"teen"})]},
  {id:"teen",easy:[["That explains it. Video games use a lot of internet.","Eso lo explica. Los videojuegos usan mucho internet."],["Busted! Ha! Teenagers playing games all night? That uses a ton of data.","¡Lo pillamos! ¡Ja! ¿Adolescentes jugando toda la noche? Eso usa un montón de datos."]],ask:["busted","Busted! = caught doing something wrong (informal).","Busted! = ¡te pillé!, ¡lo atraparon! (informal)"],
   nt:"Busted! = ¡pillado! A ton of = un montón de. Should I...? = ¿debería...? He'll get the message = va a entender el mensaje.",
   npc:["Busted! Ha! A teenager playing games all night? That uses a ton of data.","¡Pillado! ¡Ja! ¿Un adolescente jugando toda la noche? Eso usa un montón de datos."],opts:[
   O("Should I talk to his parents?","¿Debería hablar con sus papás?","ok",{go:"parents"}),
   O("Let's just change the password.","Mejor cambiemos la contraseña.","ok",{go:"change"})]},
  {id:"parents",nt:"You could = podrías. He'll get the message = va a entender el mensaje. Ethan sugiere la solución fácil.",
   npc:["You could. Or just change the password, and he'll get the message. Ha!","Podrías. O solo cambia la contraseña y va a entender el mensaje. ¡Ja!"],go:"change",opts:[O("Ha! Okay, let's change it.","¡Ja! Bueno, cambiémosla.")]},
  {id:"change",easy:[["Let us change your password now. Use a long password with numbers and a symbol.","Cambiemos su contraseña ahora. Use una contraseña larga con números y un símbolo."],["Okay, new password, right now. Make it long, with numbers and a symbol. Got one?","Bueno, contraseña nueva, ahora mismo. Que sea larga, con números y un símbolo. ¿Tienes una?"]],ask:["symbol","A symbol = a sign like ! # @ $","Symbol = símbolo, como ! # @ $"],
   nt:"Got one? = ¿tienes una? Symbol = símbolo. Exclamation point = signo de exclamación (!). Hashtag o pound sign = numeral (#).",
   npc:["Okay, new password, right now. Make it long, with numbers and a symbol. Got one?","Bueno, contraseña nueva, ahora mismo. Que sea larga, con números y un símbolo. ¿Tienes una?"],opts:[
   O("How about “ILoveTacos2026!”?","¿Qué tal “ILoveTacos2026!”?","ok",{go:"tacos"}),
   O("Something like “MyHouse#2026”?","¿Algo como “MyHouse#2026”?","ok",{go:"house"}),
   O("My birthday. One, two, oh, five.","Mi cumpleaños. Uno, dos, cero, cinco.","bad",{fb:["Too short and too easy! Use letters, numbers and a symbol, like: MyHouse#2026.","¡Demasiado corta y fácil! Usa letras, números y un símbolo, como: MyHouse#2026."]})]},
  {id:"tacos",nt:"I love it = me encanta. Tyler will never guess = Tyler nunca la va a adivinar. Guess = adivinar.",
   npc:["Ha! I love it. Tyler will never guess that. Okay, type it in... Done!","¡Ja! Me encanta. Tyler nunca la va a adivinar. Bueno, escríbela... ¡Listo!"],go:"kick",opts:[O("Done!","¡Listo!")]},
  {id:"house",nt:"Solid = sólida. Type it in = escríbela. Done = listo.",
   npc:["Solid. Okay, type it in... and save. Done!","Sólida. Bueno, escríbela... y guarda. ¡Listo!"],go:"kick",opts:[O("Done!","¡Listo!")]},
  {id:"kick",easy:[["Now everyone is disconnected. Please reconnect your own devices with the new password.","Ahora todos están desconectados. Por favor, vuelva a conectar sus dispositivos con la contraseña nueva."],["Boom! Everybody got kicked off. Now reconnect your stuff: TV, phone, laptop. New password.","¡Pum! Todos quedaron fuera. Ahora vuelve a conectar tus cosas: tele, celular, laptop. Contraseña nueva."]],ask:["kicked off","Get kicked off = be removed, thrown out (of a network, a game, a team).","Get kicked off = ser expulsado, quedar fuera."],
   nt:"Got kicked off = fueron expulsados, quedaron fuera. Stuff = cosas (informal). Reconnect = volver a conectar.",
   npc:["Boom! Everybody got kicked off. Now reconnect your stuff: TV, phone, laptop. New password.","¡Pum! Todos quedaron fuera. Ahora vuelve a conectar tus cosas: tele, celular, laptop. Contraseña nueva."],opts:[
   O("Kicked off? Like in soccer?","¿Kicked off? ¿Como en el fútbol?","ok",{go:"kickq"}),
   O("Okay, I'm connecting the TV... It works! No more freezing!","Bueno, estoy conectando la tele... ¡Funciona! ¡No se congela más!","ok",{go:"works"})]},
  {id:"kickq",nt:"Kick = patear. Kick off = el saque inicial en fútbol, pero “get kicked off” = ser sacado. Same word, different meaning = misma palabra, distinto significado.",
   npc:["Ha! Kind of. In soccer, the kickoff starts the game. But “get kicked off” means somebody threw you out. Same words, different meaning!","¡Ja! Más o menos. En fútbol, el kickoff empieza el partido. Pero “get kicked off” significa que te echaron. ¡Mismas palabras, distinto significado!"],go:"works",opts:[O("English! Okay, connecting the TV... It works!","¡El inglés! Bueno, conectando la tele... ¡Funciona!")]},
  {id:"works",easy:[["Excellent! Is the movie working well now?","¡Excelente! ¿La película funciona bien ahora?"],["Awesome! Is the movie smooth now?","¡Genial! ¿La película va fluida ahora?"]],ask:["smooth","Smooth = without problems or stops.","Smooth = fluido, sin problemas."],
   nt:"Smooth = fluido. You're a lifesaver = me salvaste la vida. How much do I owe you? = ¿cuánto te debo?",
   npc:["Awesome! Is the movie smooth now?","¡Genial! ¿La película va fluida ahora?"],opts:[
   O("Super smooth! You're a lifesaver.","¡Súper fluida! Me salvaste la vida.","ok",{go:"life"}),
   O("Yes, much better. How much do I owe you?","Sí, mucho mejor. ¿Cuánto te debo?","ok",{go:"owe"})]},
  {id:"life",nt:"Happy to help = feliz de ayudar. That's what I'm here for = para eso estoy.",
   npc:["Ha! Happy to help. That's what I'm here for.","¡Ja! Feliz de ayudar. Para eso estoy."],go:"tylerq",opts:[O("Thank you so much, Ethan.","Muchísimas gracias, Ethan.")]},
  {id:"owe",nt:"Nothing = nada. Phone help is free = la ayuda por teléfono es gratis. Next phone = tu próximo celular.",
   npc:["Nothing! Phone help is free. Just buy your next phone here, okay?","¡Nada! La ayuda por teléfono es gratis. Solo compra tu próximo celular aquí, ¿sí?"],go:"tylerq",opts:[O("Deal! Thank you, Ethan.","¡Trato hecho! Gracias, Ethan.")]},
  {id:"tylerq",easy:[["One more question. What will you say to Tyler if he asks about the WiFi?","Una pregunta más. ¿Qué le dirá a Tyler si le pregunta por el WiFi?"],["Okay, last question. What are you gonna say if Tyler knocks on your door tomorrow?","Bueno, última pregunta. ¿Qué le vas a decir si Tyler te toca la puerta mañana?"]],ask:["knock","Knock = hit a door softly so people inside hear you.","Knock = golpear la puerta, tocar."],
   nt:"Futuro: I'm gonna tell him = le voy a decir. Buddy = amigo (informal). Mow the lawn = cortar el pasto. If he mows my lawn = si me corta el pasto (primer condicional).",
   npc:["Okay, last question. What are you gonna say if Tyler knocks on your door tomorrow?","Bueno, última pregunta. ¿Qué le vas a decir si Tyler te toca la puerta mañana?"],opts:[
   O("I'm gonna tell him: get your own WiFi, buddy!","Le voy a decir: ¡consíguete tu propio WiFi, amigo!","ok",{out:"good",re:["Ha! Classic. Have a good night, and enjoy the movie!","¡Ja! Clásico. ¡Que pases buena noche y disfruta la película!"]}),
   O("I'll give him the password... if he mows my lawn every week.","Le voy a dar la contraseña... si me corta el pasto cada semana.","ok",{out:"good",re:["Ha! Smart deal! You're a business genius. Enjoy the movie!","¡Ja! ¡Buen trato! Eres un genio de los negocios. ¡Disfruta la película!"]}),
   O("Nothing. Bye.","Nada. Chau.","ok",{out:"fair",re:["Oh. Okay... bye. (Ethan wanted to hear a funny answer.)","Ah. Bueno... chau. (Ethan quería escuchar una respuesta graciosa.)"]})]}]}}},

/* 8 ---------- a laptop for the warehouse job (long version) ---------- */
{id:"laptop2",lv:2,who:["ethan"],cast:["ethan"],help:1,title:["A laptop for my new job","Una laptop para mi nuevo trabajo"],
 sum:["Your boss Frank asked you to do the inventory on a computer. Choose a laptop with Ethan, understand the tech words, and get a quick lesson.","Tu jefe Frank te pidió hacer el inventario en computadora. Elige una laptop con Ethan, entiende las palabras técnicas y recibe una clase rápida."],idioms:["bells","goodcall","hang","stuck","readyas"],
 keys:[["My boss asked me to...","Mi jefe me pidió que..."],["I'm going to use it for...","La voy a usar para..."],["My old one was super slow.","La vieja era lentísima."],["What's the difference?","¿Cuál es la diferencia?"],["set it up","configurarla"],["I've never used...","Nunca he usado..."]],
 make(c){return{task:["Frank, your boss at the warehouse, asked you to do the inventory on a computer, starting next Monday. You need a laptop. You have about $600.","Frank, tu jefe en el almacén, te pidió hacer el inventario en computadora desde el próximo lunes. Necesitas una laptop. Tienes unos $600."],turns:[
  {easy:[["Hello. What are you looking for today?","Hola. ¿Qué busca hoy?"],["Hey! What are you lookin' for today?","¡Hola! ¿Qué andas buscando hoy?"]],ask:["ask someone to","Ask someone to do something: My boss asked me to do the inventory.","Ask someone to + verbo: My boss asked me to do (me pidió que hiciera)."],
   nt:"My boss asked me to... = mi jefe me pidió que... (ask + persona + to + verbo). Lookin' = looking. Inventory = inventario.",
   npc:[c.g[0]+" What are you lookin' for today?",c.g[1]+" ¿Qué andas buscando hoy?"],opts:[
   O("I need a laptop for my new job.","Necesito una laptop para mi nuevo trabajo.","ok",{go:"job"}),
   O("My boss asked me to do the inventory on a computer.","Mi jefe me pidió hacer el inventario en computadora.","ok",{go:"boss"}),
   O("My boss asked me do the inventory.","Mi jefe me pidió hacer el inventario.","bad",{fb:["Don't forget “to”: My boss asked me to do the inventory.","No olvides “to”: My boss asked me to do the inventory."]})]},
  {id:"boss",nt:"Promotion = ascenso. Kind of = más o menos. Starting Monday = a partir del lunes. Congrats = congratulations (felicitaciones).",
   npc:["Ooh, the computer guy now? Is that a promotion?","Uh, ¿ahora eres el de las computadoras? ¿Es un ascenso?"],go:"job",opts:[O("Kind of! I start on Monday.","¡Más o menos! Empiezo el lunes.")]},
  {id:"job",easy:[["Congratulations! What will you use it for?","¡Felicitaciones! ¿Para qué la va a usar?"],["Nice! Congrats! What are you gonna use it for, exactly?","¡Qué bien! ¡Felicitaciones! ¿Para qué la vas a usar, exactamente?"]],ask:["use it for","Use something for = the purpose. I'm gonna use it for spreadsheets.","Use something for = usar algo para."],
   nt:"Spreadsheets = planillas de cálculo (como Excel). Mostly = más que nada. Video calls = videollamadas. Gonna = going to.",
   npc:["Nice! Congrats! What are you gonna use it for, exactly?","¡Qué bien! ¡Felicitaciones! ¿Para qué la vas a usar, exactamente?"],opts:[
   O("Spreadsheets and emails, mostly.","Planillas y correos, más que nada.","ok",{go:"before"}),
   O("Inventory, emails, and maybe video calls with the main office.","Inventario, correos y quizás videollamadas con la oficina central.","ok",{go:"calls"})]},
  {id:"calls",nt:"Then you need a good camera = entonces necesitas una buena cámara. Mic = micrófono. Noted = anotado.",
   npc:["Video calls? Then you need a decent camera and mic. Noted.","¿Videollamadas? Entonces necesitas una cámara y un micrófono decentes. Anotado."],go:"before",opts:[O("Yes, the boss loves video calls.","Sí, al jefe le encantan las videollamadas.")]},
  {id:"before",easy:[["Have you used a laptop before?","¿Ha usado una laptop antes?"],["Cool. Have you ever had a laptop before?","Bien. ¿Alguna vez has tenido una laptop?"]],ask:["Have you ever...?","Have you ever...? = at any time in your life until now.","Have you ever...? = ¿alguna vez has...?"],
   nt:"Have you ever had...? = ¿alguna vez has tenido...? Respuesta negativa: I've never used one = nunca he usado una. It took five minutes = demoraba cinco minutos.",
   npc:["Cool. Have you ever had a laptop before?","Bien. ¿Alguna vez has tenido una laptop?"],opts:[
   O("Yes, but my old one was super slow. It took five minutes to turn on.","Sí, pero la vieja era lentísima. Demoraba cinco minutos en prender.","ok",{go:"oldone"}),
   O("Not really. Honestly, I'm a little nervous.","La verdad, no. Sinceramente, estoy un poco nervioso.","ok",{go:"nervous"}),
   O("No, I never have used one.","No, nunca he usado una.","bad",{fb:["Word order: I've never used one. (have + never + participle)","Orden de palabras: I've never used one. (have + never + participio)"]})]},
  {id:"oldone",nt:"Powered by a hamster = funcionaba con un hámster (broma). Five minutes?! = ¿¡cinco minutos!?",
   npc:["Five minutes?! Was it powered by a hamster? Ha!","¿¡Cinco minutos!? ¿Funcionaba con un hámster? ¡Ja!"],go:"budget",opts:[O("Ha! Maybe a tired hamster.","¡Ja! Quizás un hámster cansado.")]},
  {id:"nervous",nt:"Easier than it looks = más fácil de lo que parece. You'll get the hang of it = le vas a agarrar la mano. In a week = en una semana.",
   npc:["Don't worry! It's easier than it looks. You'll get the hang of it in a week, I promise.","¡No te preocupes! Es más fácil de lo que parece. Le vas a agarrar la mano en una semana, te lo prometo."],go:"budget",opts:[O("Get the hang of it? I hope so!","¿Agarrarle la mano? ¡Eso espero!")]},
  {id:"budget",easy:[["How much would you like to spend?","¿Cuánto le gustaría gastar?"],["Okay. And what's your budget?","Bueno. ¿Y cuál es tu presupuesto?"]],ask:["up to","Up to = the maximum. Up to six hundred = not more than six hundred.","Up to = hasta (como máximo)."],
   nt:"Budget = presupuesto. Up to = hasta (máximo). As cheap as possible = lo más barato posible. ¡Ojo! “Until” es para tiempo, no para dinero.",
   npc:["Okay. And what's your budget?","Bueno. ¿Y cuál es tu presupuesto?"],opts:[
   O("About six hundred dollars.","Unos seiscientos dólares.","ok",{go:"models"}),
   O("As cheap as possible, honestly.","Lo más barato posible, sinceramente.","ok",{go:"models"}),
   O("My budget is until six hundred.","Mi presupuesto es hasta seiscientos.","bad",{fb:["“Until” is for time. For money, use “up to”: My budget is up to six hundred.","“Until” es para tiempo. Para dinero, usa “up to”: My budget is up to six hundred."]})]},
  {id:"models",easy:[["This one has many extra features and costs eleven hundred dollars. This one costs five hundred forty-nine. It is simple but good for spreadsheets.","Esta tiene muchas funciones extra y cuesta mil cien dólares. Esta cuesta quinientos cuarenta y nueve. Es simple pero buena para planillas."],["Okay, look. This one has all the bells and whistles: touch screen, gaming card, eleven hundred. This one's five forty-nine. Simple, but perfect for spreadsheets.","Bueno, mira. Esta tiene todos los lujos: pantalla táctil, tarjeta para juegos, mil cien. Esta cuesta quinientos cuarenta y nueve. Simple, pero perfecta para planillas."]],ask:["bells and whistles","Bells and whistles = extra features that are nice but not necessary.","Bells and whistles = lujos y extras que no son necesarios."],
   nt:"Bells and whistles = lujos, extras. Touch screen = pantalla táctil. Way over my budget = muy por encima de mi presupuesto. Five forty-nine = 549.",
   npc:["Okay, look. This one has all the bells and whistles: touch screen, gaming card, eleven hundred. This one's five forty-nine. Simple, but perfect for spreadsheets.","Bueno, mira. Esta tiene todos los lujos: pantalla táctil, tarjeta para juegos, mil cien. Esta cuesta quinientos cuarenta y nueve. Simple, pero perfecta para planillas."],opts:[
   O("What's the difference, really?","¿Cuál es la diferencia, de verdad?","ok",{go:"diff"}),
   O("A touch screen? Cool! But it's way over my budget.","¿Pantalla táctil? ¡Genial! Pero está muy por encima de mi presupuesto.","ok",{go:"over"}),
   O("I'll take the cheaper one.","Me llevo la más barata.","ok",{go:"cheap"})]},
  {id:"diff",nt:"Honestly = sinceramente. Faster for video games = más rápida para videojuegos. You won't notice = no vas a notar.",
   npc:["Honestly? The expensive one is for video games. For spreadsheets and emails, you won't notice the difference.","¿Sinceramente? La cara es para videojuegos. Para planillas y correos, no vas a notar la diferencia."],go:"cheap",opts:[O("Then I'll take the cheaper one.","Entonces me llevo la más barata.")]},
  {id:"over",nt:"Way over = muy por encima. No touch screen for you = nada de pantalla táctil para ti. Ethan se ríe.",
   npc:["Yeah, way over. Sorry, no touch screen for you today. Ha!","Sí, muy por encima. Lo siento, hoy no hay pantalla táctil para ti. ¡Ja!"],go:"cheap",opts:[O("Ha! Okay, the cheaper one, please.","¡Ja! Bueno, la más barata, por favor.")]},
  {id:"cheap",easy:[["Good choice. It has sixteen gigabytes of memory and a fast hard drive. It will not freeze like your old one.","Buena elección. Tiene dieciséis gigas de memoria y un disco rápido. No se va a congelar como la vieja."],["Good call. It's got sixteen gigs of RAM and a fast SSD. Basically, it won't freeze on you.","Buena decisión. Tiene dieciséis gigas de RAM y un SSD rápido. Básicamente, no se te va a congelar."]],ask:["good call","Good call = good decision.","Good call = buena decisión."],
   nt:"Good call = buena decisión. Gigs = gigabytes. It won't freeze on you = no se te va a congelar. I don't speak computer = no hablo “computación” (broma).",
   npc:["Good call. It's got sixteen gigs of RAM and a fast SSD. Basically, it won't freeze on you.","Buena decisión. Tiene dieciséis gigas de RAM y un SSD rápido. Básicamente, no se te va a congelar."],opts:[
   O("Sixteen gigs of what? Sorry, I don't speak computer.","¿Dieciséis gigas de qué? Perdón, no hablo computación.","ok",{go:"ram"}),
   O("Great. How long does the battery last?","Genial. ¿Cuánto dura la batería?","ok",{go:"battery"})]},
  {id:"ram",nt:"RAM is like your desk = la RAM es como tu escritorio. Bigger desk = escritorio más grande. More things open at once = más cosas abiertas a la vez.",
   npc:["Ha! RAM is like your desk. A bigger desk, more papers open at once. Sixteen gigs is a big desk.","¡Ja! La RAM es como tu escritorio. Un escritorio más grande, más papeles abiertos a la vez. Dieciséis gigas es un escritorio grande."],go:"warranty",opts:[O("Oh, that makes sense! Thanks.","¡Ah, eso tiene sentido! Gracias.")]},
  {id:"battery",nt:"About ten hours = unas diez horas. A full work day = una jornada completa. Charger = cargador.",
   npc:["About ten hours. A full work day. But bring the charger, just in case.","Unas diez horas. Una jornada completa. Pero lleva el cargador, por si acaso."],go:"warranty",opts:[O("Ten hours! My old one died in one hour.","¡Diez horas! La vieja se moría en una hora.")]},
  {id:"warranty",easy:[["Would you like an extended warranty? It is seventy-nine dollars for two more years.","¿Quiere una garantía extendida? Son setenta y nueve dólares por dos años más."],["Wanna add the extended warranty? Two more years, seventy-nine bucks. Spill coffee on it? We replace it.","¿Quieres agregar la garantía extendida? Dos años más, setenta y nueve dólares. ¿Le echas café? La reemplazamos."]],ask:["worth it","Worth it = good enough to pay for; it has value.","Worth it = vale la pena."],
   nt:"Extended warranty = garantía extendida. Worth it = vale la pena. Clumsy = torpe. Spill = derramar.",
   npc:["Wanna add the extended warranty? Two more years, seventy-nine bucks. Spill coffee on it? We replace it.","¿Quieres agregar la garantía extendida? Dos años más, setenta y nueve dólares. ¿Le echas café? La reemplazamos."],opts:[
   O("Yes. I'm clumsy. I'll take it.","Sí. Soy torpe. La tomo.","ok",{go:"clumsy"}),
   O("No, thanks. I'll be careful.","No, gracias. Voy a tener cuidado.","ok",{go:"careful"}),
   O("Is it worth it?","¿Vale la pena?","ok",{go:"worth"})]},
  {id:"clumsy",nt:"Same here = yo igual. Honest = sincero. Ethan bromea sobre sí mismo.",
   npc:["Ha! Same here. I'm on my third phone this year. Okay, added.","¡Ja! Yo igual. Voy en mi tercer celular este año. Listo, agregada."],go:"setup",opts:[O("Your third phone? Wow.","¿Tu tercer celular? Guau.")]},
  {id:"careful",nt:"Fair enough = me parece bien. Keep drinks away = mantén las bebidas lejos.",
   npc:["Fair enough. Just keep your coffee far away from it. Trust me.","Me parece bien. Solo mantén el café lejos. Créeme."],go:"setup",opts:[O("I will. Thanks.","Lo haré. Gracias.")]},
  {id:"worth",nt:"Honestly = sinceramente. For a work laptop = para una laptop de trabajo. At a warehouse = en un almacén. Dust = polvo. Ethan es sincero.",
   npc:["Honestly? For a work laptop in a warehouse, with dust and boxes everywhere? Yeah, I'd get it.","¿Sinceramente? ¿Para una laptop de trabajo en un almacén, con polvo y cajas por todos lados? Sí, yo la tomaría."],go:"setup",opts:[O("Good point. I'll take it.","Buen punto. La tomo.")]},
  {id:"setup",easy:[["Would you like me to set it up for you? I can install the programs you need.","¿Quiere que se la configure? Puedo instalar los programas que necesita."],["Want me to set it up for you? I can install the spreadsheet program, email, everything.","¿Quieres que te la configure? Puedo instalar el programa de planillas, el correo, todo."]],ask:["set up","Set up = prepare a machine so it's ready to use.","Set up = configurar, dejar listo."],
   nt:"Set it up = configurarla. That'd be awesome = sería genial. Myself = yo mismo. Get stuck = quedarse trabado, no saber cómo seguir.",
   npc:["Want me to set it up for you? I can install the spreadsheet program, email, everything.","¿Quieres que te la configure? Puedo instalar el programa de planillas, el correo, todo."],opts:[
   O("Yes, please! That'd be awesome.","¡Sí, por favor! Sería genial.","ok",{go:"yes"}),
   O("No, thanks. I wanna try it myself.","No, gracias. Quiero intentarlo yo mismo.","ok",{go:"myself"})]},
  {id:"yes",nt:"Give me twenty minutes = dame veinte minutos. A quick lesson = una clase rápida. The important stuff = lo importante.",
   npc:["Awesome. Give me twenty minutes. And I'll give you a quick lesson. Just the important stuff.","Genial. Dame veinte minutos. Y te doy una clase rápida. Solo lo importante."],go:"lesson",opts:[O("Perfect. Thank you.","Perfecto. Gracias.")]},
  {id:"myself",nt:"Respect = respeto. If you get stuck = si te quedas trabado. Call me = llámame. Before you go = antes de que te vayas.",
   npc:["Respect! If you get stuck, call me. But before you go, a quick lesson. Two minutes.","¡Respeto! Si te quedas trabado, llámame. Pero antes de que te vayas, una clase rápida. Dos minutos."],go:"lesson",opts:[O("Okay. I'm listening.","Bueno. Te escucho.")]},
  {id:"lesson",easy:[["The three most important keys: Control C to copy, Control V to paste, and Control S to save. Save every five minutes.","Las tres teclas más importantes: Control C para copiar, Control V para pegar y Control S para guardar. Guarde cada cinco minutos."],["Lesson one. Three magic keys. Control C: copy. Control V: paste. Control S: save. And save every five minutes!","Lección uno. Tres teclas mágicas. Control C: copiar. Control V: pegar. Control S: guardar. ¡Y guarda cada cinco minutos!"]],ask:["paste","Paste = put the thing you copied in a new place.","Paste = pegar (lo que copiaste)."],
   nt:"Copy = copiar. Paste = pegar. Save = guardar. Key = tecla. Every five minutes = cada cinco minutos.",
   npc:["Lesson one. Three magic keys. Control C: copy. Control V: paste. Control S: save. And save every five minutes!","Lección uno. Tres teclas mágicas. Control C: copiar. Control V: pegar. Control S: guardar. ¡Y guarda cada cinco minutos!"],opts:[
   O("Copy, paste, save. Got it.","Copiar, pegar, guardar. Entendido.","ok",{go:"quiz"}),
   O("Why every five minutes?","¿Por qué cada cinco minutos?","ok",{go:"why"})]},
  {id:"why",nt:"I lost a whole essay = perdí un ensayo completo. Gone = se fue, desapareció. I cried = lloré. Since then = desde entonces.",
   npc:["Because in college, I lost a whole essay. Four hours. Gone. I cried. Since then, I save every five minutes.","Porque en la universidad perdí un ensayo completo. Cuatro horas. Se fue. Lloré. Desde entonces, guardo cada cinco minutos."],go:"quiz",opts:[O("Oh no! Okay, every five minutes.","¡Ay, no! Bueno, cada cinco minutos.")]},
  {id:"quiz",easy:[["Let me test you. Which keys do you press to save?","Déjeme ponerlo a prueba. ¿Qué teclas presiona para guardar?"],["Pop quiz! What do you press to save?","¡Prueba sorpresa! ¿Qué presionas para guardar?"]],ask:["pop quiz","Pop quiz = a surprise test.","Pop quiz = prueba sorpresa."],
   nt:"Pop quiz = prueba sorpresa. Press = presionar. Recuerda: C = copy, V = paste, S = save.",
   npc:["Pop quiz! What do you press to save?","¡Prueba sorpresa! ¿Qué presionas para guardar?"],opts:[
   O("Control S!","¡Control S!","ok",{go:"frank"}),
   O("Control V?","¿Control V?","bad",{fb:["Control V is paste. To save, it's Control S. (S for save!)","Control V es pegar. Para guardar es Control S. (¡S de save!)"]}),
   O("Control C?","¿Control C?","bad",{fb:["Control C is copy. To save, it's Control S. (S for save!)","Control C es copiar. Para guardar es Control S. (¡S de save!)"]})]},
  {id:"frank",easy:[["Correct! Tell me about your boss. Is he a good boss?","¡Correcto! Cuénteme de su jefe. ¿Es un buen jefe?"],["Nailed it! So, who's this Frank? Is he a good boss?","¡Lo clavaste! Y ¿quién es este Frank? ¿Es buen jefe?"]],ask:["nailed it","Nailed it! = You did it perfectly!","Nailed it! = ¡lo clavaste!, ¡perfecto!"],
   nt:"Nailed it = lo clavaste. Strict = estricto. Fair = justo. You learn by doing = se aprende haciendo. He gave me a chance = me dio una oportunidad.",
   npc:["Nailed it! So, who's this Frank? Is he a good boss?","¡Lo clavaste! Y ¿quién es este Frank? ¿Es buen jefe?"],opts:[
   O("He's strict, but fair. He gave me this chance.","Es estricto, pero justo. Me dio esta oportunidad.","ok",{go:"strict"}),
   O("He's great. He always says, “You learn by doing.”","Es genial. Siempre dice: “Se aprende haciendo”.","ok",{go:"doing"})]},
  {id:"strict",nt:"The best bosses = los mejores jefes. He believes in you = cree en ti. Don't let him down = no lo decepciones.",
   npc:["Strict but fair, those are the best bosses. And he believes in you. That's huge.","Estricto pero justo, esos son los mejores jefes. Y cree en ti. Eso es enorme."],go:"ready",opts:[O("Yeah. I don't wanna let him down.","Sí. No lo quiero decepcionar.")]},
  {id:"doing",nt:"Smart guy = tipo inteligente. That's how I learned = así aprendí yo. By breaking stuff = rompiendo cosas (broma).",
   npc:["Smart guy. That's how I learned computers. By doing... and by breaking stuff. Ha!","Tipo inteligente. Así aprendí yo de computadoras. Haciendo... y rompiendo cosas. ¡Ja!"],go:"ready",opts:[O("Ha! I'll try not to break anything.","¡Ja! Voy a tratar de no romper nada.")]},
  {id:"ready",easy:[["Are you ready for Monday?","¿Está listo para el lunes?"],["So, are you ready for Monday?","¿Y? ¿Estás listo para el lunes?"]],ask:["ready as I'll ever be","Ready as I'll ever be = I'm as ready as possible (a little nervous, but ready).","Ready as I'll ever be = más listo no voy a estar (un poco nervioso, pero listo)."],
   nt:"Ready as I'll ever be = más listo no voy a estar. If I get stuck = si me trabo. I guess = supongo.",
   npc:["So, are you ready for Monday?","¿Y? ¿Estás listo para el lunes?"],opts:[
   O("Ready as I'll ever be!","¡Más listo no voy a estar!","ok",{out:"good",re:["Ha! That's the spirit. Good luck on Monday. You got this!","¡Ja! Ese es el espíritu. Suerte el lunes. ¡Tú puedes!"]}),
   O("Yes. And if I get stuck, I'll call you!","Sí. ¡Y si me trabo, te llamo!","ok",{out:"good",re:["Anytime! That's what I'm here for. You're gonna do great.","¡Cuando quieras! Para eso estoy. Te va a ir genial."]}),
   O("I guess.","Supongo.","ok",{out:"fair",re:["Hey, you'll be fine. Really. Call me if you need help, okay?","Oye, te va a ir bien. De verdad. Llámame si necesitas ayuda, ¿sí?"]})]}]}}},

/* 9 ---------- helping Bet, who doesn't hear well (long version) ---------- */
{id:"bet",lv:2,who:["ethan"],cast:["bet","ethan"],help:1,title:["Help Bet buy a new phone","Ayuda a Bet a comprar un teléfono"],
 sum:["Your neighbor Bet is 75, doesn't hear well, and Ethan talks super fast. Be her interpreter: repeat things slowly, clearly and politely.","Tu vecina Bet tiene 75 años, no oye bien y Ethan habla rapidísimo. Sé su intérprete: repite las cosas despacio, claro y con respeto."],idioms:["speakup","backinmyday","nutshell","freecharge"],
 keys:[["Could you speak up, please?","¿Podría hablar más fuerte, por favor?"],["He said that...","Él dijo que..."],["Could you slow down?","¿Podrías ir más despacio?"],["hearing aid","audífono para sordera"],["senior discount","descuento para personas mayores"],["I'll help you set it up.","Te ayudo a configurarlo."]],
 make(c){return{task:["At the store you meet Bet, your 75-year-old neighbor. She doesn't hear well, and she wants a new phone. Help her talk to Ethan. Repeat what he says (He said that...), and be polite.","En la tienda te encuentras con Bet, tu vecina de 75 años. No oye bien y quiere un teléfono nuevo. Ayúdala a hablar con Ethan. Repite lo que él dice (He said that...) y sé respetuoso."],turns:[
  {by:"bet",easy:[["(Bet) Oh, I'm so glad to see you. This young man speaks very fast. I don't understand him.","(Bet) Ay, qué alegría verte. Este joven habla muy rápido. No le entiendo."],["(Bet) Oh, thank goodness, it's you, dear! This young man talks so fast. I can't understand a word.","(Bet) ¡Ay, gracias a Dios, eres tú, querido! Este jovencito habla tan rápido. No le entiendo ni una palabra."]],ask:["thank goodness","Thank goodness = I'm so relieved (a softer way to say “thank God”).","Thank goodness = ¡menos mal!, ¡gracias a Dios!"],
   nt:"Thank goodness = menos mal. Dear = querido/a (cariñoso, típico de personas mayores). Can't understand a word = no entiendo ni una palabra. ¡Cuidado con los comentarios sobre la edad!",
   npc:["(Bet) Oh, thank goodness, it's you, dear! This young man talks so fast. I can't understand a word.","(Bet) ¡Ay, gracias a Dios, eres tú, querido! Este jovencito habla tan rápido. No le entiendo ni una palabra."],opts:[
   O("Hi, Bet! Don't worry. I'll help you.","¡Hola, Bet! No te preocupes. Yo te ayudo.","ok",{go:"need"}),
   O("Hi, Bet. What are you looking for?","Hola, Bet. ¿Qué estás buscando?","ok",{go:"need"}),
   O("Hi, Bet. You look good for an old lady!","Hola, Bet. ¡Te ves bien para ser una viejita!","rude",{go:"need"})]},
  {id:"need",by:"bet",easy:[["(Bet) I need a new phone. I cannot hear my old phone ring. Yesterday I missed three calls from my daughter.","(Bet) Necesito un teléfono nuevo. No escucho sonar el viejo. Ayer perdí tres llamadas de mi hija."],["(Bet) I need a new phone. I can't hear my old one ring. Yesterday I missed three calls from my daughter!","(Bet) Necesito un teléfono nuevo. No escucho cuando suena el viejo. ¡Ayer perdí tres llamadas de mi hija!"]],ask:["miss a call","Miss a call = not answer it because you didn't hear it or weren't there.","Miss a call = perder una llamada."],
   nt:"Miss a call = perder una llamada (missed = pasado). Ring = sonar (el teléfono). Ringer = timbre. Loud = fuerte.",
   npc:["(Bet) I need a new phone. I can't hear my old one ring. Yesterday I missed three calls from my daughter!","(Bet) Necesito un teléfono nuevo. No escucho cuando suena el viejo. ¡Ayer perdí tres llamadas de mi hija!"],opts:[
   O("Three calls? Was she worried?","¿Tres llamadas? ¿Estaba preocupada?","ok",{go:"worried"}),
   O("Ethan, she needs a phone with a really loud ringer.","Ethan, ella necesita un teléfono con un timbre bien fuerte.","ok",{go:"ethan1"})]},
  {id:"worried",by:"bet",nt:"She called the police = llamó a la policía. Officer = policía, oficial. While I was watching my show = mientras veía mi programa (pasado continuo).",
   npc:["(Bet) Worried? She called the police! An officer knocked on my door... while I was watching my show!","(Bet) ¿Preocupada? ¡Llamó a la policía! Un policía tocó mi puerta... ¡mientras yo veía mi programa!"],go:"ethan1",opts:[O("Oh no! Ethan, she needs a phone with a loud ringer.","¡Ay, no! Ethan, ella necesita un teléfono con un timbre fuerte.")]},
  {id:"ethan1",easy:[["Certainly. This phone has a very loud ringer, the screen lights up for calls, it works with hearing aids, and the letters are big.","Por supuesto. Este teléfono tiene un timbre muy fuerte, la pantalla se ilumina con las llamadas, funciona con audífonos y las letras son grandes."],["Oh, totally! This one's great: super loud ringer, screen flashes when somebody calls, it's hearing-aid compatible, and the text is extra big.","¡Ah, claro! Este es genial: timbre súper fuerte, la pantalla parpadea cuando alguien llama, es compatible con audífonos y el texto es extra grande."]],ask:["in a nutshell","In a nutshell = in a few words; a short summary.","In a nutshell = en pocas palabras."],
   nt:"Ethan habla rapidísimo. Ringer = timbre. Flashes = parpadea. Hearing aid = audífono. Para resumir: In a nutshell = en pocas palabras. Pedir más despacio: Could you slow down?",
   npc:["Oh, totally! This one's great: super loud ringer, screen flashes when somebody calls, it's hearing-aid compatible, and the text is extra big.","¡Ah, claro! Este es genial: timbre súper fuerte, la pantalla parpadea cuando alguien llama, es compatible con audífonos y el texto es extra grande."],opts:[
   O("Bet, in a nutshell: this phone is very loud, and the screen flashes when someone calls.","Bet, en pocas palabras: este teléfono suena muy fuerte y la pantalla parpadea cuando alguien llama.","ok",{go:"bet2"}),
   O("Ethan, could you slow down a little, please?","Ethan, ¿podrías ir un poco más despacio, por favor?","ok",{go:"slow"})]},
  {id:"slow",nt:"Habit = costumbre. Ethan repite despacio, con palabras simples. One thing at a time = una cosa a la vez.",
   npc:["Oh, sorry! Bad habit. Okay. Loud... ringer. Flashing... screen. Big... text.","¡Ah, perdón! Mala costumbre. Bueno. Timbre... fuerte. Pantalla... que parpadea. Letras... grandes."],go:"bet2",opts:[O("Thanks, Ethan. Bet, it's loud, and the screen flashes for calls.","Gracias, Ethan. Bet, suena fuerte y la pantalla parpadea con las llamadas.")]},
  {id:"bet2",by:"bet",easy:[["(Bet) What did he say about my hearing aid? Please speak louder.","(Bet) ¿Qué dijo de mi audífono? Por favor, habla más fuerte."],["(Bet) And what did he say about my hearing aid? Speak up, dear!","(Bet) ¿Y qué dijo de mi audífono? ¡Habla más fuerte, querido!"]],ask:["speak up","Speak up = speak louder.","Speak up = hablar más fuerte."],
   nt:"Speak up = habla más fuerte. Compatible = que funciona con. Usa palabras simples con Bet: It works with = funciona con. He said (that)... = él dijo que...",
   npc:["(Bet) And what did he say about my hearing aid? Speak up, dear!","(Bet) ¿Y qué dijo de mi audífono? ¡Habla más fuerte, querido!"],opts:[
   O("(Louder) He said it works WITH your hearing aid!","(Más fuerte) ¡Dijo que funciona CON tu audífono!","ok",{go:"back"}),
   O("He said it's compatible with your hearing aid.","Dijo que es compatible con tu audífono.","ok",{go:"compat"})]},
  {id:"compat",by:"bet",nt:"Compa-what? = ¿compa-qué? Small words = palabras simples. Con personas mayores, frases cortas y palabras fáciles.",
   npc:["(Bet) Compa-what? Small words, dear. Small words!","(Bet) ¿Compa-qué? Palabras simples, querido. ¡Palabras simples!"],go:"back",opts:[O("(Slowly) It WORKS with your hearing aid.","(Despacio) FUNCIONA con tu audífono.")]},
  {id:"back",by:"bet",easy:[["(Bet) Wonderful! In the past, we had one phone on the kitchen wall. It was very loud. How much is this one?","(Bet) ¡Maravilloso! Antes teníamos un teléfono en la pared de la cocina. Sonaba muy fuerte. ¿Cuánto cuesta este?"],["(Bet) Oh, wonderful! Back in my day, we had one phone, on the kitchen wall, and it was as loud as a fire truck! How much is it?","(Bet) ¡Ay, maravilloso! En mis tiempos, teníamos un teléfono en la pared de la cocina, ¡y sonaba como un camión de bomberos! ¿Cuánto cuesta?"]],ask:["back in my day","Back in my day = when I was young (older people say it a lot).","Back in my day = en mis tiempos."],
   nt:"Back in my day = en mis tiempos. As loud as = tan fuerte como. Fire truck = camión de bomberos. We had = teníamos.",
   npc:["(Bet) Oh, wonderful! Back in my day, we had one phone, on the kitchen wall, and it was as loud as a fire truck! How much is it?","(Bet) ¡Ay, maravilloso! En mis tiempos, teníamos un teléfono en la pared de la cocina, ¡y sonaba como un camión de bomberos! ¿Cuánto cuesta?"],opts:[
   O("Ethan, how much is it?","Ethan, ¿cuánto cuesta?","ok",{go:"price"}),
   O("Back in your day? Tell me more, Bet!","¿En tus tiempos? ¡Cuéntame más, Bet!","ok",{go:"story"})]},
  {id:"story",by:"bet",nt:"Party line = línea compartida: varias familias usaban la misma línea telefónica. Shared = compartían. Listened to = escuchaba. Nosy = metiche, chismosa.",
   npc:["(Bet) We had a party line! Five families shared one line. And Mrs. Peterson always listened to my calls. So nosy! (She laughs.)","(Bet) ¡Teníamos una línea compartida! Cinco familias usaban una sola línea. Y la señora Peterson siempre escuchaba mis llamadas. ¡Qué metiche! (Se ríe.)"],go:"price",opts:[O("Ha! Ethan, how much is the phone?","¡Ja! Ethan, ¿cuánto cuesta el teléfono?")]},
  {id:"price",easy:[["It is one hundred forty-nine dollars. With the senior discount, it is one hundred twenty-nine. She can keep her number and plan.","Cuesta ciento cuarenta y nueve dólares. Con el descuento para mayores, ciento veintinueve. Puede mantener su número y su plan."],["It's a hundred forty-nine, but there's a senior discount, so one twenty-nine, plus she keeps her number and her plan.","Son ciento cuarenta y nueve, pero hay descuento para mayores, así que ciento veintinueve, y además mantiene su número y su plan."]],ask:["senior","Senior = a polite word for an older person (65+). Senior discount = a lower price for them.","Senior = persona mayor (palabra respetuosa). Senior discount = descuento para mayores."],
   nt:"Senior = persona mayor (respetuoso). ¡Ojo! “Old people” suena feo. Keep her number = mantener su número. One twenty-nine = 129.",
   npc:["It's a hundred forty-nine, but there's a senior discount, so one twenty-nine, plus she keeps her number and her plan.","Son ciento cuarenta y nueve, pero hay descuento para mayores, así que ciento veintinueve, y además mantiene su número y su plan."],opts:[
   O("Bet, it's a hundred twenty-nine dollars, with a senior discount.","Bet, son ciento veintinueve dólares, con descuento para mayores.","ok",{go:"discount"}),
   O("In a nutshell, Bet: one twenty-nine, and you keep your number.","En pocas palabras, Bet: ciento veintinueve, y mantienes tu número.","ok",{go:"discount"}),
   O("Bet, it's cheaper because you're old.","Bet, es más barato porque eres vieja.","rude",{go:"discount"})]},
  {id:"discount",by:"bet",nt:"Bet escuchó mal: forty-nine (49) en vez de one twenty-nine (129). Bargain = ganga. Repite claro y despacio.",
   npc:["(Bet) Did he say forty-nine? That's a bargain!","(Bet) ¿Dijo cuarenta y nueve? ¡Es una ganga!"],opts:[
   O("No, Bet. ONE... TWENTY... NINE.","No, Bet. CIENTO... VEINTI... NUEVE.","ok",{go:"nine"}),
   O("Not forty-nine. A hundred and twenty-nine.","No cuarenta y nueve. Ciento veintinueve.","ok",{go:"nine"})]},
  {id:"nine",by:"bet",easy:[["(Bet) Oh, I understand. A discount for older people. I will buy it. But who will set it up? My grandson lives in Texas.","(Bet) Ah, entiendo. Un descuento para mayores. Lo compro. ¿Pero quién lo va a configurar? Mi nieto vive en Texas."],["(Bet) Oh! A discount for old ladies. I'll take it! But who's gonna set it up? My grandson's in Texas.","(Bet) ¡Ah! Un descuento para viejitas. ¡Lo compro! ¿Pero quién lo va a configurar? Mi nieto está en Texas."]],ask:["set up","Set up = prepare a phone or machine so it's ready to use.","Set up = configurar, dejar listo."],
   nt:"Bet puede bromear sobre su edad, pero tú no. Set it up = configurarlo. Grandson = nieto. I'll help you = te ayudo.",
   npc:["(Bet) Oh! A discount for old ladies. I'll take it! But who's gonna set it up? My grandson's in Texas.","(Bet) ¡Ah! Un descuento para viejitas. ¡Lo compro! ¿Pero quién lo va a configurar? Mi nieto está en Texas."],opts:[
   O("Ethan, could you set it up for her?","Ethan, ¿se lo podrías configurar?","ok",{go:"ethset"}),
   O("Don't worry, Bet. I'll help you set it up at home.","No te preocupes, Bet. Yo te ayudo a configurarlo en tu casa.","ok",{go:"home"})]},
  {id:"ethset",nt:"Absolutely = por supuesto. Ten minutes = diez minutos. Ethan ahora habla despacio para Bet.",
   npc:["Absolutely. And Bet... I'll... speak... slowly. Ten minutes.","Por supuesto. Y Bet... voy... a hablar... despacio. Diez minutos."],go:"contacts",opts:[O("Thanks, Ethan. That's very kind.","Gracias, Ethan. Muy amable.")]},
  {id:"home",by:"bet",nt:"You would do that? = ¿harías eso? Sweetheart = cariño, encanto. Bet está muy agradecida.",
   npc:["(Bet) You would do that for me? You're a sweetheart.","(Bet) ¿Harías eso por mí? Eres un encanto."],go:"contacts",opts:[O("Of course. That's what neighbors are for.","Claro. Para eso están los vecinos.")]},
  {id:"contacts",easy:[["Does she want me to move her photos and contacts to the new phone?","¿Quiere que pase sus fotos y contactos al teléfono nuevo?"],["Does she want her contacts and pics moved over? I can do it right now.","¿Quiere que le pase los contactos y las fotos? Lo puedo hacer ahora mismo."]],ask:["move over","Move (something) over = transfer it from one place to another.","Move over = pasar, transferir."],
   nt:"Move over = pasar, transferir. Pics = fotos. Pregúntale a Bet con palabras simples.",
   npc:["Does she want her contacts and pics moved over? I can do it right now.","¿Quiere que le pase los contactos y las fotos? Lo puedo hacer ahora mismo."],opts:[
   O("Bet, do you want your photos and contacts on the new phone?","Bet, ¿quieres tus fotos y contactos en el teléfono nuevo?","ok",{go:"photos"}),
   O("Yes, please move everything.","Sí, por favor pasa todo.","ok",{go:"photos"})]},
  {id:"photos",by:"bet",nt:"Two thousand = dos mil. Mr. Whiskers = el señor Bigotes (su gato). Bet adora a su gato.",
   npc:["(Bet) My photos? Oh, yes! Two thousand photos of Mr. Whiskers, my cat. Don't lose a single one!","(Bet) ¿Mis fotos? ¡Ay, sí! Dos mil fotos del señor Bigotes, mi gato. ¡No pierdas ni una!"],go:"lesson",opts:[O("Ha! Two thousand! Ethan, be careful with the cat photos.","¡Ja! ¡Dos mil! Ethan, cuidado con las fotos del gato.")]},
  {id:"lesson",easy:[["I can also teach her how to make a video call, so she can see her daughter.","También le puedo enseñar a hacer una videollamada, para que vea a su hija."],["Oh, and I'll show her how to video call. Then she can see her daughter's face!","Ah, y le voy a enseñar a hacer videollamadas. ¡Así puede ver la cara de su hija!"]],ask:["video call","Video call = a call where you see the other person on the screen.","Video call = videollamada."],
   nt:"Futuro: He's gonna show you = te va a enseñar. He will teach you = te va a enseñar. ¡Ojo! Después de will, verbo normal: will teach (no “will teaching”).",
   npc:["Oh, and I'll show her how to video call. Then she can see her daughter's face!","Ah, y le voy a enseñar a hacer videollamadas. ¡Así puede ver la cara de su hija!"],opts:[
   O("Bet, he's gonna show you video calls. You can see your daughter's face!","Bet, te va a enseñar las videollamadas. ¡Puedes ver la cara de tu hija!","ok",{go:"video"}),
   O("Bet, he will teaching you video calls.","Bet, él va a enseñando videollamadas.","bad",{fb:["After “will,” use the base verb: He will teach you. Or: He's gonna show you.","Después de “will”, usa el verbo base: He will teach you. O: He's gonna show you."]})]},
  {id:"video",by:"bet",nt:"Oh my! = ¡ay, Dios! Like on TV = como en la tele. The future is here = el futuro llegó.",
   npc:["(Bet) See her face? On the phone? Like on TV? Oh my! The future is here!","(Bet) ¿Ver su cara? ¿En el teléfono? ¿Como en la tele? ¡Ay, Dios! ¡El futuro llegó!"],go:"pay",opts:[O("Ha! Yes, Bet. The future is here.","¡Ja! Sí, Bet. El futuro llegó.")]},
  {id:"pay",easy:[["I am sorry, we do not accept checks. Can she pay with a card or cash?","Lo siento, no aceptamos cheques. ¿Puede pagar con tarjeta o efectivo?"],["(Bet takes out a checkbook.) Oh, sorry, we don't take checks anymore. Card or cash?","(Bet saca una chequera.) Ah, perdón, ya no aceptamos cheques. ¿Tarjeta o efectivo?"]],ask:["checkbook","A checkbook = a little book of checks (paper money orders). Very few stores take them now.","Checkbook = chequera. Hoy pocas tiendas aceptan cheques."],
   nt:"We don't take checks = no aceptamos cheques. Anymore = ya no. Pay me back = devolverme el dinero.",
   npc:["(Bet takes out a checkbook.) Oh, sorry, we don't take checks anymore. Card or cash?","(Bet saca una chequera.) Ah, perdón, ya no aceptamos cheques. ¿Tarjeta o efectivo?"],opts:[
   O("Bet, they don't take checks. Do you have cash or a card?","Bet, no aceptan cheques. ¿Tienes efectivo o tarjeta?","ok",{go:"cash"}),
   O("I can pay with my card, and Bet can pay me back later.","Puedo pagar con mi tarjeta y Bet me devuelve el dinero después.","ok",{go:"payback"})]},
  {id:"cash",by:"bet",nt:"I always carry cash = siempre llevo efectivo. Old habits die hard = las viejas costumbres no se pierden.",
   npc:["(Bet) Cash! I always carry cash. Old habits die hard. (She counts very slowly.)","(Bet) ¡Efectivo! Siempre llevo efectivo. Las viejas costumbres no se pierden. (Cuenta muy despacio.)"],go:"end",opts:[O("Take your time, Bet.","Tómate tu tiempo, Bet.")]},
  {id:"payback",by:"bet",nt:"I'll pay you back = te devuelvo el dinero. Every penny = cada centavo. Plus = más.",
   npc:["(Bet) I'll pay you back, every penny. Plus cookies!","(Bet) Te devuelvo el dinero, cada centavo. ¡Más galletas!"],go:"end",opts:[O("Deal, Bet!","¡Trato hecho, Bet!")]},
  {id:"end",by:"bet",easy:[["(Bet) Thank you, dear. Please come to my house for tea and cookies on Sunday. I will help you with your English for free.","(Bet) Gracias, querido. Por favor, ven a mi casa a tomar té con galletas el domingo. Te ayudo con tu inglés gratis."],["(Bet) You're a sweetheart. Come over for tea and cookies on Sunday. And I'll correct your English, free of charge!","(Bet) Eres un encanto. Ven a tomar té con galletas el domingo. ¡Y te corrijo el inglés, sin cobrarte nada!"]],ask:["free of charge","Free of charge = free; you don't pay.","Free of charge = gratis, sin costo."],
   nt:"Come over = ven a mi casa. Free of charge = gratis. I wouldn't miss it = no me lo perdería. Bet fue profesora de inglés... ¡quizás!",
   npc:["(Bet) You're a sweetheart. Come over for tea and cookies on Sunday. And I'll correct your English, free of charge!","(Bet) Eres un encanto. Ven a tomar té con galletas el domingo. ¡Y te corrijo el inglés, sin cobrarte nada!"],opts:[
   O("I wouldn't miss it! See you Sunday, Bet.","¡No me lo perdería! Nos vemos el domingo, Bet.","ok",{out:"good",re:["(Bet) Wonderful! And bring your sweetheart! (Ethan) Bye, Bet! Bye... Mr. Whiskers' fan club!","(Bet) ¡Maravilloso! ¡Y trae a tu amor! (Ethan) ¡Chau, Bet! Chau... ¡club de fans del señor Bigotes!"]}),
   O("Thank you, Bet. I'll bring some coffee.","Gracias, Bet. Yo llevo café.","ok",{out:"good",re:["(Bet) Coffee and cookies! Now that's a party. Thank you, dear.","(Bet) ¡Café con galletas! Eso sí es una fiesta. Gracias, querido."]}),
   O("Maybe. I'm busy.","Quizás. Estoy ocupado.","ok",{out:"fair",re:["(Bet) Oh. Well... the door is always open, dear.","(Bet) Ah. Bueno... la puerta siempre está abierta, querido."]})]}]}}},

/* 10 ---------- returning a duplicate gift (long version) ---------- */
{id:"dupe",lv:2,who:["raj"],cast:["raj"],help:1,title:["Two coffee makers!","¡Dos cafeteras!"],
 sum:["At your housewarming party, Sue and Bet gave you the same coffee maker! Exchange one, tell Raj about the party, and decide: the truth or a little white lie?","En la fiesta de tu casa nueva, ¡Sue y Bet te regalaron la misma cafetera! Cambia una, cuéntale a Raj de la fiesta y decide: ¿la verdad o una mentirita piadosa?"],idioms:["giftrec","nobig","whitelie","regift","honesty"],
 keys:[["I got it as a gift.","Me lo regalaron."],["I'd like to exchange it.","Quisiera cambiarlo."],["gift receipt","recibo de regalo"],["store credit","crédito de la tienda"],["It's still in the box.","Todavía está en la caja."],["the same","el mismo, la misma"]],
 make(c){return{task:["At your housewarming party, Sue and Bet both gave you the same coffee maker! One has a gift receipt. Exchange the other one, and choose something you need.","En la fiesta de tu casa nueva, ¡Sue y Bet te regalaron la misma cafetera! Una tiene recibo de regalo. Cambia la otra y elige algo que necesites."],turns:[
  {easy:[["Welcome back. What can I do for you?","Bienvenido de nuevo. ¿Qué puedo hacer por usted?"],["Ah, my friend! Back again? What can I do for you?","¡Ah, amigo! ¿Otra vez por aquí? ¿Qué puedo hacer por ti?"]],ask:["I got it as a gift","I got it as a gift = someone gave it to me; it was a present.","I got it as a gift = me lo regalaron."],
   nt:"I got it as a gift = me lo regalaron. Exchange = cambiar. The same = el mismo (siempre con “the”). Housewarming party = fiesta de casa nueva.",
   npc:[c.g[0]+" Back again? What can I do for you?",c.g[1]+" ¿Otra vez por aquí? ¿Qué puedo hacer por ti?"],opts:[
   O("I got this coffee maker as a gift, but now I have two.","Me regalaron esta cafetera, pero ahora tengo dos.","ok",{go:"two"}),
   O("I'd like to exchange this, please.","Quisiera cambiar esto, por favor.","ok",{go:"exch"}),
   O("They gave me two same coffee makers.","Me regalaron dos mismas cafeteras.","bad",{fb:["Say: They gave me the same coffee maker. or: two identical coffee makers.","Di: They gave me the same coffee maker. o: two identical coffee makers."]})]},
  {id:"exch",nt:"Something wrong with it? = ¿tiene algo malo? Of the same = del mismo. Raj se preocupa.",
   npc:["Exchange? Is something wrong with it?","¿Cambiar? ¿Tiene algún problema?"],go:"two",opts:[O("No, it's perfect. But I got two of the same!","No, está perfecta. ¡Pero me regalaron dos iguales!")]},
  {id:"two",easy:[["Two of the same gift? How did that happen?","¿Dos regalos iguales? ¿Cómo pasó eso?"],["Two of the same? Ha! How'd that happen?","¿Dos iguales? ¡Ja! ¿Cómo pasó eso?"]],ask:["housewarming","Housewarming party = a party when you move to a new house.","Housewarming party = fiesta para estrenar casa."],
   nt:"How'd = how did. Housewarming party = fiesta de casa nueva. They didn't know = no sabían. Both = los dos, ambos.",
   npc:["Two of the same? Ha! How'd that happen?","¿Dos iguales? ¡Ja! ¿Cómo pasó eso?"],opts:[
   O("At our housewarming party, Sue and Bet both gave us the same one!","¡En nuestra fiesta de casa nueva, Sue y Bet nos regalaron la misma!","ok",{go:"party"}),
   O("Two neighbors gave me the same gift. They didn't know.","Dos vecinas me hicieron el mismo regalo. No sabían.","ok",{go:"party"})]},
  {id:"party",easy:[["Now I remember. They both bought it here on the same day. I did not say anything.","Ahora me acuerdo. Las dos la compraron aquí el mismo día. No dije nada."],["Oh, I remember now! They both bought it here, on the same day. I didn't say a word. It was a secret!","¡Ah, ahora me acuerdo! Las dos la compraron aquí, el mismo día. No dije ni una palabra. ¡Era un secreto!"]],ask:["I didn't say a word","I didn't say a word = I said nothing at all.","I didn't say a word = no dije ni una palabra."],
   nt:"Both = las dos. I didn't say a word = no dije ni una palabra. You knew?! = ¿¡sabías!? Why didn't you tell them? = ¿por qué no les dijiste? It's your fault = es tu culpa.",
   npc:["Oh, I remember now! They both bought it here, on the same day. I didn't say a word. It was a secret!","¡Ah, ahora me acuerdo! Las dos la compraron aquí, el mismo día. No dije ni una palabra. ¡Era un secreto!"],opts:[
   O("You knew?! Why didn't you tell them?","¿¡Sabías!? ¿Por qué no les dijiste?","ok",{go:"knew"}),
   O("Ha! So it's your fault!","¡Ja! ¡O sea que es tu culpa!","ok",{go:"fault"})]},
  {id:"knew",nt:"A gift is a secret = un regalo es un secreto. My lips were sealed = mis labios estaban sellados. Raj se defiende.",
   npc:["A gift is a secret, my friend! My lips were sealed. Anyway, how was the party?","¡Un regalo es un secreto, amigo! Mis labios estaban sellados. En fin, ¿cómo estuvo la fiesta?"],go:"howparty",opts:[O("Ha! The party?","¡Ja! ¿La fiesta?")]},
  {id:"fault",nt:"My fault? = ¿mi culpa? I just sell things = yo solo vendo cosas. Raj se ríe.",
   npc:["My fault? Ha! I just sell coffee makers! Anyway, how was the party?","¿Mi culpa? ¡Ja! ¡Yo solo vendo cafeteras! En fin, ¿cómo estuvo la fiesta?"],go:"howparty",opts:[O("Ha! The party?","¡Ja! ¿La fiesta?")]},
  {id:"howparty",easy:[["How was your party?","¿Cómo estuvo su fiesta?"],["Yes! The party! Tell me everything.","¡Sí! ¡La fiesta! Cuéntame todo."]],ask:["tiny","Tiny = very, very small.","Tiny = diminuto, muy chico."],
   nt:"Cuenta en pasado: It was great = estuvo genial. We had thirty people = tuvimos treinta personas. Tiny = diminuto. The dog ate the cake = el perro se comió la torta.",
   npc:["Yes! The party! Tell me everything.","¡Sí! ¡La fiesta! Cuéntame todo."],opts:[
   O("It was great! We had thirty people in our tiny house.","¡Estuvo genial! Tuvimos treinta personas en nuestra casa diminuta.","ok",{go:"great"}),
   O("Crazy! The neighbors' dog ate the cake.","¡Una locura! El perro de los vecinos se comió la torta.","ok",{go:"dog"})]},
  {id:"great",nt:"Thirty people = treinta personas. Sardines = sardinas. Like sardines = como sardinas (muy apretados).",
   npc:["Thirty people? Like sardines! That's a good party.","¿Treinta personas? ¡Como sardinas! Esa es una buena fiesta."],go:"receipt",opts:[O("Ha! Yes, very cozy.","¡Ja! Sí, muy acogedora.")]},
  {id:"dog",nt:"The whole cake? = ¿la torta entera? Every party needs a story = toda fiesta necesita una historia.",
   npc:["The whole cake?! Ha! Every good party needs a story.","¿¡La torta entera!? ¡Ja! Toda buena fiesta necesita una historia."],go:"receipt",opts:[O("Ha! Now we have a story forever.","¡Ja! Ahora tenemos una historia para siempre.")]},
  {id:"receipt",easy:[["Do you have the receipt? Is it still in the box?","¿Tiene el recibo? ¿Todavía está en la caja?"],["Okay, business. Do you have the receipt? Is it still in the box?","Bueno, a lo nuestro. ¿Tienes el recibo? ¿Todavía está en la caja?"]],ask:["still","Still = continues the same as before.","Still = todavía."],
   nt:"Still in the box = todavía en la caja. Gift receipt = recibo de regalo. We used it once = la usamos una vez.",
   npc:["Okay, business. Do you have the receipt? Is it still in the box?","Bueno, a lo nuestro. ¿Tienes el recibo? ¿Todavía está en la caja?"],opts:[
   O("Yes. Sue gave me a gift receipt, and it's still in the box.","Sí. Sue me dio un recibo de regalo, y todavía está en la caja.","ok",{go:"perfect"}),
   O("No receipt, but it's still in the box.","No tengo recibo, pero todavía está en la caja.","ok",{go:"norec"}),
   O("Well... we used it once.","Bueno... la usamos una vez.","ok",{go:"used"})]},
  {id:"perfect",nt:"Store credit = crédito para usar en la tienda. Sixty-nine = 69. Anything in the store = lo que quieras en la tienda.",
   npc:["Perfect. Then you have sixty-nine dollars in store credit. Anything in the store!","Perfecto. Entonces tienes sesenta y nueve dólares en crédito. ¡Lo que quieras de la tienda!"],go:"instead",opts:[O("Great!","¡Genial!")]},
  {id:"norec",nt:"No big deal = no hay problema. I sold it = yo la vendí. I can look it up = la puedo buscar (en la computadora).",
   npc:["No big deal. I sold it, so I can look it up. Sixty-nine dollars in store credit.","No hay problema. Yo la vendí, así que la puedo buscar. Sesenta y nueve dólares en crédito."],go:"instead",opts:[O("Thanks, Raj!","¡Gracias, Raj!")]},
  {id:"used",easy:[["If it was used, I cannot sell it as new. I can give you fifty dollars in store credit.","Si se usó, no la puedo vender como nueva. Le puedo dar cincuenta dólares en crédito."],["Hmm, you used it? Then I can't sell it as new. I can do fifty in store credit, not sixty-nine.","Mmm, ¿la usaron? Entonces no la puedo vender como nueva. Te puedo dar cincuenta en crédito, no sesenta y nueve."]],ask:["as new","Sell as new = sell it like a new product, never used.","Sell as new = vender como nuevo."],
   nt:"As new = como nuevo. Practically = prácticamente. That's fair = es justo. Could you do sixty? = ¿podrías dejarlo en sesenta?",
   npc:["Hmm, you used it? Then I can't sell it as new. I can do fifty in store credit, not sixty-nine.","Mmm, ¿la usaron? Entonces no la puedo vender como nueva. Te puedo dar cincuenta en crédito, no sesenta y nueve."],opts:[
   O("That's fair.","Es justo.","ok",{go:"instead"}),
   O("But it's practically new! Could you do sixty?","¡Pero está prácticamente nueva! ¿Podrías dejarlo en sesenta?","ok",{go:"used2"})]},
  {id:"used2",nt:"You drive a hard bargain = eres duro para negociar. Sixty it is = sesenta, entonces.",
   npc:["Sixty? Ha! You drive a hard bargain. Okay, sixty it is.","¿Sesenta? ¡Ja! Eres duro para negociar. Bueno, sesenta, entonces."],go:"instead",opts:[O("Thank you, Raj!","¡Gracias, Raj!")]},
  {id:"instead",easy:[["What would you like instead?","¿Qué le gustaría en su lugar?"],["So, what would you like instead?","Entonces, ¿qué te gustaría en su lugar?"]],ask:["instead","Instead = in place of something else.","Instead = en su lugar, en vez de."],
   nt:"Instead = en su lugar. Blender = licuadora. Toaster = tostadora. Burns everything = quema todo. What do you recommend? = ¿qué recomiendas?",
   npc:["So, what would you like instead?","Entonces, ¿qué te gustaría en su lugar?"],opts:[
   O("A blender. We love smoothies.","Una licuadora. Nos encantan los batidos.","ok",{go:"blender"}),
   O("A toaster. Our old one burns everything.","Una tostadora. La vieja quema todo.","ok",{go:"toaster"}),
   O("Hmm, I don't know. What do you recommend?","Mmm, no sé. ¿Qué recomiendas?","ok",{go:"recommend"})]},
  {id:"blender",nt:"Smoothies every morning = batidos cada mañana. Sixty-four = 64. Fits = alcanza. Fruit = fruta.",
   npc:["Good choice! This blender is sixty-four. Smoothies every morning! And it fits in your credit.","¡Buena elección! Esta licuadora cuesta sesenta y cuatro. ¡Batidos cada mañana! Y te alcanza con el crédito."],go:"more",opts:[O("Perfect. I'll take it.","Perfecto. Me la llevo.")]},
  {id:"toaster",nt:"Four slices = cuatro rebanadas. Bagel button = botón para bagels. Change = lo que sobra. Left = que queda.",
   npc:["Burns everything? Ha! This toaster is forty-five. Four slices, and a bagel button. You still have money left!","¿Quema todo? ¡Ja! Esta tostadora cuesta cuarenta y cinco. Cuatro rebanadas y botón para bagels. ¡Y todavía te sobra plata!"],go:"more",opts:[O("Great. I'll take it.","Genial. Me la llevo.")]},
  {id:"recommend",nt:"Everybody loves = a todos les encanta. Air fryer = freidora de aire. You pay the difference = pagas la diferencia.",
   npc:["Everybody loves an air fryer. It's eighty-nine. You pay the difference, and you'll thank me later.","A todos les encanta la freidora de aire. Cuesta ochenta y nueve. Pagas la diferencia y después me lo vas a agradecer."],go:"more",opts:[O("Okay, you convinced me. The air fryer!","Bueno, me convenciste. ¡La freidora!")]},
  {id:"more",easy:[["Is there anything else you need today?","¿Necesita algo más hoy?"],["Anything else today, my friend?","¿Algo más hoy, amigo?"]],ask:["smoke detector","Smoke detector = the alarm on the ceiling that beeps if there's smoke.","Smoke detector = detector de humo."],
   nt:"Batteries = pilas. Smoke detector = detector de humo. That's all = eso es todo. Beeping = pitando.",
   npc:["Anything else today, my friend?","¿Algo más hoy, amigo?"],opts:[
   O("No, that's all, thanks.","No, eso es todo, gracias.","ok",{go:"tell"}),
   O("Do you have batteries? The smoke detector keeps beeping.","¿Tienes pilas? El detector de humo no para de pitar.","ok",{go:"batteries"})]},
  {id:"batteries",nt:"Nine-volt = de nueve voltios. Beeping means low battery = el pitido significa batería baja. On the house = invita la casa (gratis).",
   npc:["Nine-volt batteries. Here. The beeping means low battery. And these are on the house. Housewarming gift!","Pilas de nueve voltios. Aquí tienes. El pitido significa batería baja. Y estas invita la casa. ¡Regalo de casa nueva!"],go:"tell",opts:[O("Thank you, Raj! That's so nice.","¡Gracias, Raj! Qué amable.")]},
  {id:"tell",easy:[["Will you tell Sue and Bet that you exchanged it?","¿Les va a decir a Sue y a Bet que la cambió?"],["So, are you gonna tell Sue and Bet? Or is it a secret?","Entonces, ¿les vas a contar a Sue y a Bet? ¿O es un secreto?"]],ask:["white lie","A white lie = a small lie to be nice and not hurt someone's feelings.","A white lie = una mentirita piadosa."],
   nt:"Responde en futuro: I'm gonna tell them = les voy a decir. A white lie = mentira piadosa. Honesty is the best policy = la honestidad es lo mejor.",
   npc:["So, are you gonna tell Sue and Bet? Or is it a secret?","Entonces, ¿les vas a contar a Sue y a Bet? ¿O es un secreto?"],opts:[
   O("Yes. I'm gonna tell them the truth. We'll laugh about it.","Sí. Les voy a decir la verdad. Nos vamos a reír.","ok",{go:"truth"}),
   O("No. A little white lie is better. I'll say I love both!","No. Una mentirita piadosa es mejor. ¡Les voy a decir que me encantan las dos!","ok",{go:"white"}),
   O("I told them yesterday.","Les dije ayer.","bad",{fb:["Raj asks about the future: are you gonna tell them? Answer with gonna or will: Yes, I'm gonna tell them.","Raj pregunta por el futuro: ¿les vas a contar? Responde con gonna o will: Yes, I'm gonna tell them."]})]},
  {id:"truth",nt:"Honesty is the best policy = la honestidad es la mejor política. Good neighbors = buenos vecinos. They'll understand = van a entender.",
   npc:["Good. Honesty is the best policy. And good neighbors always understand.","Bien. La honestidad es lo mejor. Y los buenos vecinos siempre entienden."],go:"regift",opts:[O("I think so too.","Yo también lo creo.")]},
  {id:"white",nt:"A white lie! = ¡una mentirita piadosa! Sue knows everything = Sue sabe todo. Grapevine = los rumores, el “radio pasillo”.",
   npc:["A white lie! Ha! But be careful. Sue knows everything. She hears it all through the grapevine.","¡Una mentirita piadosa! ¡Ja! Pero cuidado. Sue sabe todo. Se entera de todo por los rumores."],go:"regift",opts:[O("Oh no. You're right. Maybe the truth is better.","Ay, no. Tienes razón. Quizás la verdad es mejor.")]},
  {id:"regift",easy:[["Another idea: you could give the coffee maker as a gift to someone else.","Otra idea: podría regalar la cafetera a otra persona."],["Or... next time, you can just regift it! Ha!","O... ¡la próxima vez simplemente la regalas otra vez! ¡Ja!"]],ask:["regift","Regift = give someone a present that somebody gave to you.","Regift = volver a regalar algo que te regalaron."],
   nt:"Regift = volver a regalar un regalo. They'll find out = se van a enterar. Find out = descubrir, enterarse.",
   npc:["Or... next time, you can just regift it! Ha!","O... ¡la próxima vez simplemente la regalas otra vez! ¡Ja!"],opts:[
   O("Regift? What's that?","¿Regift? ¿Qué es eso?","ok",{go:"regq"}),
   O("Ha! Not with these neighbors. They'll find out!","¡Ja! No con estos vecinos. ¡Se van a enterar!","ok",{go:"end"})]},
  {id:"regq",nt:"Raj explica: you give it to another person = se lo das a otra persona. Everybody does it = todos lo hacen. Nobody says it = nadie lo dice.",
   npc:["You get a gift, you don't need it, you give it to another person. Everybody does it. Nobody admits it!","Te regalan algo, no lo necesitas, se lo regalas a otra persona. Todos lo hacen. ¡Nadie lo admite!"],go:"end",opts:[O("Ha! In my country too.","¡Ja! En mi país también.")]},
  {id:"end",easy:[["Thank you. Here is your new item and your receipt.","Gracias. Aquí tiene su producto nuevo y su recibo."],["There you go! Say hi to Sue and Bet for me. And welcome to your new house!","¡Aquí tienes! Saluda a Sue y a Bet de mi parte. ¡Y bienvenido a tu casa nueva!"]],ask:["say hi","Say hi to someone for me = give them my greetings.","Say hi for me = salúdalos de mi parte."],
   nt:"Say hi to... for me = saluda a... de mi parte. Have a good one = que te vaya bien. Next time = la próxima vez.",
   npc:["There you go! Say hi to Sue and Bet for me. And welcome to your new house!","¡Aquí tienes! Saluda a Sue y a Bet de mi parte. ¡Y bienvenido a tu casa nueva!"],opts:[
   O("Thanks, Raj! Next time, come to our party too.","¡Gracias, Raj! La próxima vez, ven a nuestra fiesta también.","ok",{out:"good",re:["Really? I'll bring a gift... but not a coffee maker! Ha!","¿En serio? Llevo un regalo... ¡pero no una cafetera! ¡Ja!"]}),
   O("I will. Thanks for your help. Have a good one!","Lo haré. Gracias por tu ayuda. ¡Que te vaya bien!","ok",{out:"good",re:["You too, my friend! Enjoy your new home!","¡Igualmente, amigo! ¡Disfruta tu casa nueva!"]}),
   O("Okay. Bye.","Bueno. Chau.","ok",{out:"fair",re:["Bye... (Raj wanted to hear more about the party.)","Chau... (Raj quería saber más de la fiesta.)"]})]}]}}}
];

SH_STORES.electronics={name:"Patel Electronics",place:"the electronics store",cast:["raj","ethan","mark"],sit:SH_ELEC,list:()=>[SH_ELEC.find(x=>x.id==="game"),...SH_TEN],
  intro:["Raj, Ethan and Mark work here. Every visit is different: a different problem, a different person and new expressions.","Raj, Ethan y Mark trabajan aquí. Cada visita es distinta: otro problema, otra persona y expresiones nuevas."]};
