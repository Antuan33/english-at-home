/* English at Home · content (help language: Spanish) · Talk to the people · town · post office (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 dennis:{name:"Dennis Murphy",short:"Dennis",job:"Postmaster",rate:.9,pitch:.85},
 leo:{name:"Leo Chang",short:"Leo",job:"Window clerk",rate:1.03,pitch:1},
 patty:{name:"Patty Gomez",short:"Patty",job:"Mail carrier",rate:1.08,pitch:1.05,f:1}});
Object.assign(SH_GREET,{
 dennis:{happy:["Good morning. Welcome to the post office.","Buenos días. Adelante, esta es la oficina de correos."],busy:["Good morning. One moment, I'm counting stamps.","Buenos días. Un momento, estoy contando estampillas."],tired:["Good afternoon. So many packages today!","Buenas tardes. ¡Cuántos paquetes hoy!"]},
 leo:{happy:["Hi! Next, please!","¡Hola! ¡Pase, por favor!"],busy:["Hi! Thanks for waiting in line.","¡Hola! Gracias por hacer la fila."],tired:["Hi! I took photos all night. But I'm awake!","¡Hola! Tomé fotos toda la noche. ¡Pero tengo los ojos abiertos!"]},
 patty:{happy:["Good morning, neighbor! Here comes the mail!","¡Buenos días! ¡Llegó el correo!"],busy:["Hi! I have two hundred houses to go!","¡Hola! ¡Me faltan doscientas casas!"],tired:["Hello! Eight miles today. My shoes are crying.","¡Hola! Ocho millas hoy. Mis zapatos lloran."]}});
Object.assign(SH_RUDE,{
 dennis:["I'm sorry you feel that way. Shall we start again?","Lamento que se sienta así. ¿Empezamos de nuevo?"],
 leo:["Hey, I only sell the stamps. Let's be nice.","Oiga, yo solo vendo las estampillas. Con amabilidad."],
 patty:["Hey! I walk eight miles a day. Be sweet to me!","¡Oiga! Camino ocho millas al día. ¡Con cariño!"]});
Object.assign(SH_ID,{
 snailmail:["Snail mail","Letters on paper. They are slow, like a snail.","My grandpa doesn't have email. He sends snail mail.","El correo de papel, lento como un caracol."],
 handlecare:["Handle with care","Be careful, because it can break easily.","These are my mother's glasses. Handle with care!","Frágil, trátese con cuidado."],
 thousandwords:["A picture is worth a thousand words","An image can say more than a long explanation.","He sent a photo of the beach. A picture is worth a thousand words!","Una imagen vale más que mil palabras."],
 dropline:["Drop me a line","Write me a short message.","Drop me a line when you get to Texas!","Escríbeme unas líneas."],
 goodthings:["Good things come to those who wait","Be patient, and you will get something good.","The cake needs one more hour. Good things come to those who wait.","Lo bueno se hace esperar."],
 finallymade:["Finally made it","Arrived or succeeded after a lot of time or trouble.","We finally made it to the airport!","Por fin llegar o lograrlo."],
 freshstart:["A fresh start","A new beginning.","New city, new job. It's a fresh start!","Un nuevo comienzo."],
 homeheart:["Home is where the heart is","Your home is where the people you love are.","The house is small, but home is where the heart is.","El hogar está donde está el corazón."],
 nonews:["No news is good news","If you don't hear anything, everything is probably fine.","She hasn't called, but no news is good news.","Si no hay noticias, son buenas noticias."],
 cracks:["Fall through the cracks","Be forgotten or lost by a system.","My form fell through the cracks, and nobody called me.","Perderse en el sistema, quedar en el olvido."],
 messenger:["Don't shoot the messenger","Don't be angry with the person who only brings bad news.","The game is canceled. Don't shoot the messenger!","No maten al mensajero."],
 smallworld:["It's a small world","You find a surprising connection between people.","Your dentist is my cousin? It's a small world!","El mundo es un pañuelo."],
 barkbite:["All bark and no bite","Seem dangerous, but do nothing.","Don't be afraid of my uncle. He's all bark and no bite.","Perro que ladra no muerde."],
 bestfriend:["A dog is man's best friend","Dogs are loyal and loving.","He waits for me every night. A dog is man's best friend!","El perro es el mejor amigo del hombre."],
 weightgold:["Worth its weight in gold","Very valuable or useful.","A good babysitter is worth her weight in gold.","Vale su peso en oro."],
 trashtreasure:["One man's trash is another man's treasure","Something without value for you can be special for another person.","I love old lamps. One man's trash is another man's treasure!","Lo que para uno es basura, para otro es un tesoro."],
 eleventh:["At the eleventh hour","At the last possible moment.","They found the ring at the eleventh hour, before the wedding.","A última hora."],
 betterlate:["Better late than never","It's better to do it late than not do it.","Happy birthday! It was last week, but better late than never.","Más vale tarde que nunca."],
 readlines:["Read between the lines","Understand something that is not said directly.","She says she's fine, but read between the lines.","Leer entre líneas."],
 beatbush:["Beat around the bush","Talk a lot without saying the important thing.","Don't beat around the bush. Do you like my hair or not?","Andarse por las ramas."]});

const SH_POST=[
/* 1 ---------- a package for Mom ---------- */
{id:"o_package",lv:2,who:["leo"],cast:["leo"],help:1,title:["A package for Mom","Un paquete para mamá"],
 sum:["Send a box to your mother in your country. Choose the speed, fill out the customs form, and protect the glass.","Mándale una caja a tu mamá en tu país. Elige la rapidez, llena el formulario de aduana y protege el vidrio."],idioms:["snailmail","handlecare"],
 keys:[["I'd like to send this package.","Quiero mandar este paquete."],["How long will it take?","¿Cuánto va a tardar?"],["What's the cheapest way?","¿Cuál es la forma más barata?"],["It's fragile.","Es frágil."],["customs form","formulario de aduana"],["Can I track it?","¿Puedo rastrearlo?"]],
 make(c){return{task:["You have a box for your mother: a sweater, socks, and a glass picture frame with your photo. Send it to your country.","Tienes una caja para tu mamá: un suéter, calcetines y un portarretratos de vidrio con tu foto. Mándala a tu país."],turns:[
  {easy:[["What would you like to send?","¿Qué quiere enviar?"],["Whatcha got there?","¿Qué trae ahí?"]],ask:["package","A package is a box or bag you send by mail.","Package = paquete."],
   nt:"Send = mandar (sent = mandé). Package = paquete. Mail = correo, y también “mandar por correo”: I'd like to mail this.",
   npc:[c.g[0]+" What can I do for you?",c.g[1]+" ¿En qué le ayudo?"],opts:[
   O("I'd like to send this package to my mother.","Quiero mandarle este paquete a mi mamá.","ok",{go:"where"}),
   O("I need to mail a box to another country.","Necesito mandar una caja a otro país.","ok",{go:"where"}),
   O("I want to send my mother in a box.","Quiero mandar a mi mamá en una caja.","bad",{fb:["Poor Mom! Say: I'd like to send this package TO my mother.","¡Pobre mamá! Di: I'd like to send this package TO my mother."]})]},
  {id:"where",easy:[["Put it on the scale, please. Do you want it fast or cheap?","Póngalo en la balanza, por favor. ¿Lo quiere rápido o barato?"],["Pop it on the scale. Fast or cheap?","Súbalo a la balanza. ¿Rápido o barato?"]],ask:["scale","A scale tells you how heavy something is.","Scale = balanza."],
   nt:"Five pounds (lb) = 2,3 kilos. Express = rápido. Snail mail = correo de papel, lento como caracol (snail).",
   npc:["Sure! Put it on the scale. Five pounds. Do you want it fast, or cheap?","¡Claro! Póngalo en la balanza. Cinco libras. ¿Lo quiere rápido o barato?"],opts:[
   O("How much is each one, and how long does it take?","¿Cuánto cuesta cada uno y cuánto tarda?","ok",{go:"price"}),
   O("What's the cheapest way?","¿Cuál es la forma más barata?","ok",{go:"snail"}),
   O("Fast AND cheap, please.","Rápido Y barato, por favor.","ok",{go:"both"})]},
  {id:"both",nt:"Pick one = elija uno. En inglés también existe el dicho: “Fast, cheap, good: pick two.”",
   npc:["Ha! Everybody wants that! When you find it, call me. Pick one.","¡Ja! ¡Todos quieren eso! Cuando lo encuentre, llámeme. Elija uno."],go:"price",opts:[O("I had to try! Tell me the prices.","¡Tenía que intentarlo! Dígame los precios.")]},
  {id:"snail",nt:"By boat = en barco. A turtle with a passport = una tortuga con pasaporte. Leo es fotógrafo y poeta.",
   npc:["Regular mail. It's real snail mail: three or four weeks. Imagine a turtle with a passport.","El correo normal. Lento de verdad: tres o cuatro semanas. Imagine una tortuga con pasaporte."],go:"price",opts:[O("Four weeks? Her birthday is in two! How much is the fast one?","¿Cuatro semanas? ¡Su cumpleaños es en dos! ¿Cuánto cuesta el rápido?")]},
  {id:"price",nt:"It takes + tiempo = tarda: It takes one week. Business days = días hábiles (sin sábado ni domingo).",
   npc:["Regular is forty-five dollars, three to four weeks. Priority is sixty-five, six to ten business days.","El normal cuesta cuarenta y cinco dólares, de tres a cuatro semanas. Priority cuesta sesenta y cinco, de seis a diez días hábiles."],opts:[
   O("Priority, please. It's for her birthday.","Priority, por favor. Es para su cumpleaños.","ok",{go:"customs"}),
   O("Does that include tracking?","¿Eso incluye rastreo?","ok",{go:"track"})]},
  {id:"track",nt:"Tracking = rastreo. Include = incluir. You can watch it travel = puede verlo viajar.",
   npc:["Yes! You can watch it travel. My aunt watches hers like a soccer game.","¡Sí! Puede verlo viajar. Mi tía mira el suyo como si fuera un partido de fútbol."],go:"customs",opts:[O("My mother will do that, too. Priority, please!","Mi mamá va a hacer lo mismo. ¡Priority, por favor!")]},
  {id:"customs",easy:[["What is in the box? You must write everything on this form.","¿Qué hay en la caja? Tiene que escribir todo en este formulario."],["What's inside? Every item, and what it's worth.","¿Qué lleva? Cada cosa y cuánto vale."]],ask:["customs","Customs is the office that checks things from other countries.","Customs = aduana (customs también son “costumbres”)."],
   nt:"Customs form = formulario de aduana. Worth = valor: It's worth twenty dollars. “Gift” = regalo: márcalo si lo es.",
   npc:["Great. This is the customs form. What's inside, and how much is it worth?","Muy bien. Este es el formulario de aduana. ¿Qué lleva y cuánto vale?"],opts:[
   O("A sweater, socks, and a picture frame. About sixty dollars.","Un suéter, calcetines y un portarretratos. Unos sesenta dólares.","ok",{go:"not"}),
   O("Gifts. Do I have to write everything?","Regalos. ¿Tengo que escribir todo?","ok",{go:"all"}),
   O("My customs are to eat at two and sleep at eleven.","Mis costumbres son comer a las dos y dormir a las once.","bad",{fb:["Here customs = aduana. Say: A sweater, socks, and a picture frame.","Aquí customs = aduana. Di: A sweater, socks, and a picture frame."]})]},
  {id:"all",nt:"“Gifts” no basta: la aduana pide cada artículo. Si no, abren la caja o la devuelven.",
   npc:["Yes, everything. If you only write “gifts,” they open the box, and it waits for weeks.","Sí, todo. Si solo escribe “regalos”, abren la caja y espera semanas."],go:"not",opts:[O("Okay: one sweater, two pairs of socks, one picture frame.","Bien: un suéter, dos pares de calcetines, un portarretratos.")]},
  {id:"not",easy:[["Do you have anything dangerous? Batteries, perfume, money?","¿Lleva algo peligroso? ¿Baterías, perfume, dinero?"],["No batteries, perfume or cash in there?","¿Nada de baterías, perfume ni efectivo?"]],ask:["fragile","Fragile = easy to break.","Fragile (“fráyil”) = frágil."],
   nt:"No se mandan: perfume, baterías sueltas, dinero en efectivo. Fragile = “fráyil”. Bubble wrap = plástico de burbujas.",
   npc:["Any batteries, perfume, or cash? And is anything fragile?","¿Lleva baterías, perfume o dinero? ¿Y hay algo frágil?"],opts:[
   O("No, but the picture frame is glass. It's fragile.","No, pero el portarretratos es de vidrio. Es frágil.","ok",{go:"wrap"}),
   O("My mother is fragile. She cries when she sees my photo.","Mi mamá es frágil. Llora cuando ve mi foto.","ok",{go:"wrap"})]},
  {id:"wrap",nt:"Handle with care = trátese con cuidado. Wrap = envolver. Pop = reventar (¡nadie resiste las burbujas!).",
   npc:["Then let's wrap it in the sweater, with bubble wrap. And this red sticker: “Handle with care.” Do you want to stick it?","Entonces lo envolvemos en el suéter, con plástico de burbujas. Y esta etiqueta roja: “Handle with care”. ¿Quiere pegarla?"],opts:[
   O("Yes! One on every side. And one for luck.","¡Sí! Una en cada lado. Y otra para la suerte.","ok",{go:"end"}),
   O("Can I pop one bubble first?","¿Puedo reventar una burbuja antes?","ok",{go:"end"})]},
  {id:"end",nt:"Sixty-five dollars = 65. Receipt with the tracking number = recibo con número de rastreo: ¡guárdalo!",
   npc:["(Pop!) Sixty-five dollars. The tracking number is on your receipt. She'll have it before her birthday.","(¡Pop!) Sesenta y cinco dólares. El número de rastreo está en su recibo. Le llega antes de su cumpleaños."],opts:[
   O("Thank you, Leo. I put a hug in the box, too.","Gracias, Leo. También metí un abrazo en la caja.","ok",{out:"good",re:["Hugs are free, and they don't go on the customs form.","Los abrazos son gratis y no van en el formulario de aduana."]}),
   O("Perfect! Now she's going to call me three times a day.","¡Perfecto! Ahora me va a llamar tres veces al día.","ok",{out:"good",re:["“Where's my box?” Ha! My mom does it in two languages.","“¿Dónde está mi caja?” ¡Ja! Mi mamá lo hace en dos idiomas."]}),
   O("Sixty-five! The sweater cost twenty.","¡Sesenta y cinco! El suéter costó veinte.","ok",{out:"fair",re:["I know. But the smell of your house in that sweater? No price.","Lo sé. ¿Pero el olor de su casa en ese suéter? No tiene precio."]})]}]}}},

/* 2 ---------- stamps ---------- */
{id:"o_stamps",lv:2,who:["leo"],cast:["leo","dennis"],help:1,title:["One stamp, please","Una estampilla, por favor"],
 sum:["You want to send a real letter on paper. Learn where the address goes, buy stamps, and choose a postcard photo by Leo.","Quieres mandar una carta de papel. Aprende dónde va la dirección, compra estampillas y elige una postal con foto de Leo."],idioms:["thousandwords","dropline"],
 keys:[["I'd like a book of stamps.","Quisiera una planilla de estampillas."],["Where do I write the address?","¿Dónde escribo la dirección?"],["return address","dirección del remitente"],["zip code","código postal"],["Is this enough postage?","¿Alcanza el franqueo?"],["in the top right corner","en la esquina de arriba a la derecha"]],
 make(c){return{task:["Your old friend Carmela lives in Chicago, and she doesn't use the internet. Send her a letter. It's your first letter in the US!","Tu vieja amiga Carmela vive en Chicago y no usa internet. Mándale una carta. ¡Es tu primera carta en EE. UU.!"],turns:[
  {easy:[["Do you want to buy stamps?","¿Quiere comprar estampillas?"],["Stamps?","¿Estampillas?"]],ask:["stamp","A stamp is the small paper you put on a letter to pay for it.","Stamp = estampilla, sello, timbre."],
   nt:"Stamp = estampilla. Envelope = sobre. Letter = carta (y también letra del alfabeto). A book of stamps = 20 estampillas.",
   npc:[c.g[0]+" How can I help?",c.g[1]+" ¿Cómo le ayudo?"],opts:[
   O("I'd like to send this letter to Chicago.","Quiero mandar esta carta a Chicago.","ok",{go:"env"}),
   O("One stamp, please. It's my first letter here!","Una estampilla, por favor. ¡Es mi primera carta aquí!","ok",{go:"first"}),
   O("I want to send this card of paper to Chicago.","Quiero mandar esta tarjeta de papel a Chicago.","bad",{fb:["“Carta” is letter: I'd like to send this letter to Chicago.","“Carta” se dice letter: I'd like to send this letter to Chicago."]})]},
  {id:"first",nt:"Nobody writes anymore = ya nadie escribe. (Dennis se asoma: ¡una carta de papel!)",
   npc:["A real letter?! (He shouts to the back.) Dennis! Somebody wrote a LETTER!","¡¿Una carta de verdad?! (Grita hacia atrás.) ¡Dennis! ¡Alguien escribió una CARTA!"],go:"env",opts:[O("Is it so strange? It's only two pages.","¿Tan raro es? Son solo dos páginas.")]},
  {id:"env",easy:[["The address is not in the correct place. Can I show you?","La dirección no está en el lugar correcto. ¿Le muestro?"],["Hmm, let me show you where stuff goes.","Mmm, le muestro dónde va cada cosa."]],ask:["envelope","An envelope is the paper cover of a letter.","Envelope = sobre."],
   nt:"Sobre en EE. UU.: al CENTRO, a quién va. ARRIBA A LA IZQUIERDA, quién manda. ARRIBA A LA DERECHA, la estampilla.",
   npc:["Let me see the envelope. Hmm, there's only one address, in the corner. Is it yours, or your friend's?","Déjeme ver el sobre. Mmm, solo hay una dirección, en la esquina. ¿Es la suya o la de su amiga?"],opts:[
   O("It's hers. Where do I write it?","Es la de ella. ¿Dónde la escribo?","ok",{go:"center"}),
   O("It's hers. Do I need to write mine, too?","Es la de ella. ¿Tengo que escribir también la mía?","ok",{go:"center"}),
   O("It's her.","Es ella.","bad",{fb:["Her address → hers: It's hers. Where do I write it?","Her address → hers: It's hers. Where do I write it?"]})]},
  {id:"center",easy:[["Her address goes in the center. Yours goes in the top left corner.","La de ella va en el centro. La suya, arriba a la izquierda."],["Hers in the middle, yours up here on the left.","La de ella en medio, la suya aquí arriba a la izquierda."]],ask:["return address","Your address. If there's a problem, the letter returns to you.","Return address = remitente."],
   nt:"Return address = remitente: si no la encuentran, la carta vuelve a ti. Top left = arriba a la izquierda.",
   npc:["Hers goes in the center, big and clear. Yours goes here, in the top left corner. It's the return address. Here's a new envelope.","La de ella va en el centro, grande y clara. La suya va aquí, arriba a la izquierda. Es el remitente. Tenga un sobre nuevo."],opts:[
   O("Center for her, top left for me. Got it.","Centro para ella, arriba a la izquierda para mí. Entendido.","ok",{go:"zip"}),
   O("And the stamp?","¿Y la estampilla?","ok",{go:"zip"})]},
  {id:"zip",easy:[["The stamp goes in the top right corner. What is the zip code?","La estampilla va arriba a la derecha. ¿Cuál es el código postal?"],["Stamp on the right. Got her zip?","La estampilla a la derecha. ¿Tiene su código postal?"]],ask:["zip code","The zip code is five numbers for the area.","Zip code = código postal, 5 números."],
   nt:"Zip code = código postal de 5 números. En Chicago empieza con 606. IL = Illinois: cada estado tiene dos letras.",
   npc:["The stamp goes in the top right corner. And you need the zip code. Do you know it?","La estampilla va arriba a la derecha. Y falta el código postal. ¿Lo sabe?"],opts:[
   O("Six, oh, six, oh, eight. Chicago, Illinois.","Seis, cero, seis, cero, ocho. Chicago, Illinois.","ok",{go:"many"}),
   O("No, I don't. Can you look it up?","No. ¿Lo puede buscar?","ok",{go:"many"}),
   O("Zip? My jacket is closed.","¿Zip? Mi chaqueta está cerrada.","bad",{fb:["Zip code = código postal (not zipper). Say: No, I don't. Can you look it up?","Zip code = código postal (no zipper, cremallera). Di: No, I don't. Can you look it up?"]})]},
  {id:"many",easy:[["Do you want one stamp, or a book of twenty?","¿Quiere una estampilla o una planilla de veinte?"],["Just one, or a book?","¿Solo una o la planilla?"]],ask:["book of stamps","A small sheet with twenty stamps.","A book of stamps = planilla de veinte."],
   nt:"Forever stamp = sirve siempre, aunque suba el precio. Se compran sueltas o en planillas de 20 (también en supermercados).",
   npc:["Perfect. One stamp, or a book of twenty? They're “forever” stamps. If the price goes up, they still work.","Perfecto. ¿Una estampilla o una planilla de veinte? Son “forever”. Si sube el precio, siguen sirviendo."],opts:[
   O("A book, please. I'm going to write more letters!","Una planilla, por favor. ¡Voy a escribir más cartas!","ok",{go:"which"}),
   O("Forever? Nothing is forever, Leo.","¿Para siempre? Nada es para siempre, Leo.","ok",{go:"forever"})]},
  {id:"forever",by:"dennis",nt:"(Dennis, el coleccionista, aparece.) Except stamps = excepto las estampillas. Collect = coleccionar.",
   npc:["(Dennis appears from nowhere.) Except stamps, my friend. Stamps are forever.","(Dennis aparece de la nada.) Excepto las estampillas. Las estampillas son para siempre."],go:"which",opts:[O("...You convinced me. A book, please.","...Me convenció. Una planilla, por favor.")]},
  {id:"which",by:"leo",easy:[["Do you want to add a postcard? I took these photographs.","¿Quiere agregar una postal? Yo tomé estas fotos."],["Wanna throw in a postcard? I shot these!","¿Le pone una postal? ¡Las tomé yo!"]],ask:["postcard","A postcard is a card with a picture. No envelope!","Postcard = postal."],
   nt:"Shot = tomé (una foto). A picture is worth a thousand words = una imagen vale más que mil palabras.",
   npc:["Good choice! And... would you like a postcard? They're my photos. A picture is worth a thousand words.","¡Buena elección! Y... ¿quiere una postal? Son fotos mías. Una imagen vale más que mil palabras."],opts:[
   O("They're beautiful! Is this one Main Street in the snow?","¡Son preciosas! ¿Esta es Main Street con nieve?","ok",{go:"snow"}),
   O("I'll take the one with the dog and the mail truck.","Me llevo la del perro y el camión de correo.","ok",{go:"snow"})]},
  {id:"snow",nt:"At five in the morning = a las cinco de la mañana. Freezing = helado. Now she can see = ahora puede ver.",
   npc:["I took it at five in the morning. My fingers were frozen! Now your friend can see where you live.","La tomé a las cinco de la mañana. ¡Tenía los dedos helados! Ahora su amiga puede ver dónde vive usted."],opts:[
   O("What should I write on it?","¿Qué le escribo?","ok",{go:"write"}),
   O("She'll put it on her refrigerator.","La va a poner en el refrigerador.","ok",{go:"write"})]},
  {id:"write",easy:[["Write something short: “Please write to me!”","Escriba algo corto: “¡Escríbeme!”"],["Try “Drop me a line!”","Pruebe con “Drop me a line!”"]],ask:["drop me a line","Drop me a line = write to me.","Drop me a line = escríbeme."],
   nt:"Drop me a line = escríbeme unas líneas (nada se cae). Miss you = te extraño. Love, + nombre = con cariño.",
   npc:["Something short and friendly. “Drop me a line!” It means “write to me.”","Algo corto y cariñoso. “Drop me a line!”. Quiere decir “escríbeme”."],opts:[
   O("“This is my street. Come and see it! Drop me a line.”","“Esta es mi calle. ¡Ven a verla! Escríbeme”.","ok",{out:"good",re:["Perfect! The mail leaves at five. She'll have it on Thursday.","¡Perfecto! El correo sale a las cinco. Le llega el jueves."]}),
   O("“I miss your coffee. Love, me.”","“Extraño tu café. Con cariño, yo”.","ok",{out:"good",re:["Aww! That's worth a thousand pictures.","¡Ay! Eso vale más que mil imágenes."]}),
   O("“Hi. Bye.”","“Hola. Chao”.","ok",{out:"fair",re:["Ha! Well... it's short! The photo can do the talking.","¡Ja! Bueno... ¡corto es! Que hable la foto."]})]}]}}},

/* 3 ---------- picking up a package ---------- */
{id:"o_pickup",lv:2,who:["dennis"],cast:["dennis"],help:1,title:["We missed you!","No le encontramos en casa"],
 sum:["There was an orange paper on your door. Your package is at the post office, but the name on it is wrong.","Había un papel anaranjado en tu puerta. Tu paquete está en el correo, pero el nombre está mal escrito."],idioms:["goodthings","finallymade"],
 keys:[["I got this notice.","Me dejaron este aviso."],["I wasn't home.","No estaba en casa."],["I'm here to pick up a package.","Vengo a recoger un paquete."],["They misspelled my name.","Escribieron mal mi nombre."],["Here's my ID.","Aquí está mi identificación."],["Where do I sign?","¿Dónde firmo?"]],
 make(c){return{task:["The notice says: “Sorry we missed you!” You've waited three weeks for this box from your grandmother. Get it!","El aviso dice: “Sorry we missed you!”. Llevas tres semanas esperando esta caja de tu abuela. ¡Consíguela!"],turns:[
  {easy:[["Did you receive a notice?","¿Recibió un aviso?"],["Ah, the orange slip.","Ah, el papelito anaranjado."]],ask:["notice","A notice is a short official message on paper.","Notice = aviso."],
   nt:"Sorry we missed you = no le encontramos en casa (miss = no coincidir). ¡El cartero no te extraña! O tal vez sí.",
   npc:[c.g[0]+" I see an orange paper in your hand.",c.g[1]+" Veo un papel anaranjado en su mano."],opts:[
   O("Yes, I got this notice. I wasn't home.","Sí, me dejaron este aviso. No estaba en casa.","ok",{go:"id"}),
   O("It says you missed me. That's so sweet!","Dice que me extrañaron. ¡Qué lindo!","ok",{go:"sweet"}),
   O("I didn't was home.","No estaba en casa.","bad",{fb:["With was, no did: I wasn't home.","Con was no va did: I wasn't home."]})]},
  {id:"sweet",nt:"Miss = extrañar / no encontrar a alguien. Dennis, siempre amable, responde como un caballero.",
   npc:["(He smiles.) We did, in both ways. Patty knocked twice. She said your curtains are lovely.","(Sonríe.) Sí, de las dos formas. Patty tocó dos veces. Dijo que sus cortinas son preciosas."],go:"id",opts:[O("Thank you! I was at work. I'm here to pick up the package.","¡Gracias! Yo estaba trabajando. Vengo a recoger el paquete.")]},
  {id:"id",easy:[["I need the notice and an ID with your photo.","Necesito el aviso y una identificación con foto."],["The slip and a photo ID, please.","El papelito y una identificación con foto."]],ask:["photo ID","A card with your photo: a license or a passport.","Photo ID = identificación con foto."],
   nt:"Para recoger: el aviso + identificación con foto. Si va otra persona, tiene que llevar tu firma en el aviso.",
   npc:["Certainly. May I have the notice and a photo ID?","Por supuesto. ¿Me da el aviso y una identificación con foto?"],opts:[
   O("Here you are. My passport is okay, right?","Aquí tiene. Sirve mi pasaporte, ¿verdad?","ok",{go:"look"}),
   O("Sure. I look terrible in this photo.","Claro. Salgo horrible en esta foto.","ok",{go:"photo"})]},
  {id:"photo",nt:"Everybody looks like a criminal = todos parecemos criminales. (Dennis muestra la suya: ojos cerrados.)",
   npc:["Everybody does. Look at mine. My eyes are closed. For ten years.","Todo el mundo. Mire la mía. Tengo los ojos cerrados. Desde hace diez años."],go:"look",opts:[O("Ha! Thank you. I feel much better.","¡Ja! Gracias. Ya me siento mucho mejor.")]},
  {id:"look",nt:"(Va atrás. Cinco minutos. Vuelve sin caja.) Shelf = estante; shelves = estantes. Under this name = a este nombre.",
   npc:["(He goes to the back. Five minutes. He returns without a box.) I'm sorry. There's nothing under this name.","(Va atrás. Cinco minutos. Regresa sin caja.) Lo siento. No hay nada a este nombre."],opts:[
   O("Nothing? But the notice has my address!","¿Nada? ¡Pero el aviso tiene mi dirección!","ok",{go:"spell"}),
   O("Maybe they misspelled my name. It happens a lot.","Quizás escribieron mal mi nombre. Pasa mucho.","ok",{go:"spell"}),
   O("You lost it! Three weeks! Incredible!","¡Lo perdieron! ¡Tres semanas! ¡Increíble!","rude",{go:"spell"})]},
  {id:"spell",easy:[["Perhaps the name is written in another way. Who sent it?","Quizás el nombre está escrito de otra forma. ¿Quién lo mandó?"],["Could be a typo. Who's it from?","Puede ser un error. ¿De quién es?"]],ask:["misspell","Misspell = write a word with the wrong letters.","Misspell = escribir mal."],
   nt:"Misspell = escribir mal. Typo = error de dedo. Con dos apellidos, busca por AMBOS: suelen archivar solo uno.",
   npc:["Good thinking. Let's look by address. Who is it from?","Bien pensado. Busquemos por dirección. ¿De parte de quién es?"],opts:[
   O("From my grandmother. It's a big box, and it smells like coffee.","De mi abuela. Es una caja grande y huele a café.","ok",{go:"smell"}),
   O("From my grandmother. Can you check under my other last name?","De mi abuela. ¿Puede buscar por mi otro apellido?","ok",{go:"smell"})]},
  {id:"smell",nt:"(Vuelve abrazando una caja.) The whole office smells = toda la oficina huele. Wonderful = de maravilla.",
   npc:["(He comes back with a box in his arms.) Coffee! So THIS is why the whole office smells wonderful! Look at the name.","(Regresa con una caja en brazos.) ¡Café! ¡Por ESO huele de maravilla toda la oficina! Mire el nombre."],opts:[
   O("“To my little potato.” ...That's what she calls me.","“Para mi papita”. ...Así me dice ella.","ok",{go:"potato"}),
   O("Oh no. She wrote my nickname. Please don't tell anybody.","Ay, no. Escribió mi apodo. No le cuente a nadie, por favor.","ok",{go:"potato"})]},
  {id:"potato",easy:[["I must ask: are you the little potato?","Tengo que preguntar: ¿usted es la papita?"],["For the record: you're the potato?","Para que conste: ¿la papita es usted?"]],ask:["nickname","A nickname is a short, friendly name.","Nickname = apodo."],
   nt:"Nickname = apodo. For the record = para que conste. Dennis pregunta con total seriedad oficial.",
   npc:["(Very seriously.) I have to ask, for the record. Are you the little potato?","(Muy serio.) Tengo que preguntar, para que conste. ¿Usted es la papita?"],opts:[
   O("Yes, sir. I am the little potato.","Sí, señor. Yo soy la papita.","ok",{go:"sign"}),
   O("I was. Now I'm a big potato.","Lo era. Ahora soy una papa grande.","ok",{go:"sign"}),
   O("I have the little potato.","Tengo la papita.","bad",{fb:["To say who you are: I AM the little potato.","Para decir quién eres: I AM the little potato."]})]},
  {id:"sign",easy:[["Please sign here. Tell your grandmother to write your full name next time.","Firme aquí. Dígale a su abuela que la próxima vez escriba su nombre completo."],["Sign here, Potato.","Firme aquí, papita."]],ask:["full name","First name and last names.","Full name = nombre completo."],
   nt:"Good things come to those who wait = lo bueno se hace esperar. Finally made it = por fin llegó.",
   npc:["Wonderful. Sign here. Three weeks, two airplanes, and it finally made it. Good things come to those who wait.","Maravilloso. Firme aquí. Tres semanas, dos aviones y por fin llegó. Lo bueno se hace esperar."],opts:[
   O("Dennis, do you like coffee? Let me give you a bag.","Dennis, ¿le gusta el café? Le regalo una bolsa.","ok",{out:"good",re:["I can't accept... (He smells it.) ...I'll make coffee for everybody. With your grandmother's name on the pot.","No puedo aceptar... (La huele.) ...Haré café para todos. Con el nombre de su abuela en la cafetera."]}),
   O("Thank you! I'll tell her: full name, no vegetables.","¡Gracias! Le voy a decir: nombre completo, sin verduras.","ok",{out:"good",re:["Please. Although... I'll miss the potato.","Por favor. Aunque... voy a extrañar a la papita."]}),
   O("Thanks. Bye.","Gracias. Chao.","ok",{out:"fair",re:["Goodbye, little... I mean, goodbye.","Adiós, papi... digo, adiós."]})]}]}}},

/* 4 ---------- change of address ---------- */
{id:"o_move",lv:2,who:["dennis"],cast:["dennis"],help:1,title:["A new address","Una nueva dirección"],
 sum:["Your friend Carolina is moving, and she asked you for help. Find out how her mail can follow her to the new house.","Tu amiga Carolina se muda y te pidió ayuda. Averigua cómo su correo puede seguirla a la casa nueva."],idioms:["freshstart","homeheart"],
 keys:[["My friend is moving.","Mi amiga se muda."],["a change of address","un cambio de dirección"],["the old address","la dirección anterior"],["starting on June first","a partir del primero de junio"],["Is it permanent?","¿Es permanente?"],["forward my mail","reenviar mi correo"]],
 make(c){return{task:["Carolina moves on June first, from an apartment to a small house. She's working today. Ask Dennis what she must do.","Carolina se muda el primero de junio, de un apartamento a una casita. Hoy trabaja. Pregúntale a Dennis qué tiene que hacer."],turns:[
  {easy:[["How may I help you?","¿En qué puedo ayudarle?"],["What can I do for you today?","¿Qué hago por usted hoy?"]],ask:["move","Move = change your home. Also: change position.","Move = mudarse; también “mover”."],
   nt:"Move = mudarse: She's moving = se muda. “Mudarse de ropa” es distinto: change clothes.",
   npc:[c.g[0]+" How may I help you?",c.g[1]+" ¿En qué puedo ayudarle?"],opts:[
   O("My friend is moving. What happens to her mail?","Mi amiga se muda. ¿Qué pasa con su correo?","ok",{go:"form"}),
   O("I need information about a change of address.","Necesito información sobre un cambio de dirección.","ok",{go:"form"}),
   O("My friend is mute.","Mi amiga es muda.","bad",{fb:["Mute = muda, can't speak! Say: My friend is moving.","¡Mute = que no habla! Di: My friend is moving."]})]},
  {id:"form",easy:[["She must complete a change of address. Then we send her letters to the new house.","Tiene que hacer un cambio de dirección. Entonces mandamos sus cartas a la casa nueva."],["Change of address form. We'll forward everything.","Formulario de cambio de dirección. Le reenviamos todo."]],ask:["forward","Forward mail = send it on to a new address.","Forward = reenviar."],
   nt:"Forward = reenviar (cartas y también emails: “Fwd”). Change of address form = formulario de cambio de dirección.",
   npc:["Ah, a move! She fills out a change of address, and we forward her mail to the new house.","¡Ah, una mudanza! Ella llena un cambio de dirección y le reenviamos el correo a la casa nueva."],opts:[
   O("Can I fill it out for her? She's at work.","¿Lo puedo llenar por ella? Está trabajando.","ok",{go:"self"}),
   O("Is it free?","¿Es gratis?","ok",{go:"free"})]},
  {id:"free",nt:"At the post office = en el correo, gratis; online = por internet, cobran un dólar y pico para verificar identidad. ¡Ojo con páginas falsas que cobran $40!",
   npc:["Here, on paper, it's free. Online, there's a very small charge to check her identity. But be careful: false web pages ask for forty dollars!","Aquí, en papel, es gratis. En internet hay un cobro muy pequeño para verificar la identidad. Pero cuidado: ¡hay páginas falsas que piden cuarenta dólares!"],go:"self",opts:[O("Good to know! Can I fill it out for her?","¡Qué bueno saberlo! ¿Lo puedo llenar por ella?")]},
  {id:"self",nt:"She has to do it herself = tiene que hacerlo ella misma. Imagine = imagínese. Steal her letters = robarle las cartas.",
   npc:["I'm afraid not. She has to do it herself, with her ID. Imagine if anybody could move your mail!","Me temo que no. Tiene que hacerlo ella misma, con su identificación. ¡Imagínese si cualquiera pudiera mudar su correo!"],opts:[
   O("That makes sense. Can I take the form to her?","Tiene sentido. ¿Le puedo llevar el formulario?","ok",{go:"when"}),
   O("True. My cousin would send me to Alaska.","Cierto. Mi primo me mandaría a Alaska.","ok",{go:"when"})]},
  {id:"when",easy:[["On which date does she move?","¿En qué fecha se muda?"],["When's the big day?","¿Cuándo es el gran día?"]],ask:["starting on","Starting on June 1 = from June 1.","Starting on = a partir de."],
   nt:"Fechas con ON: on June first. Se escribe “June 1”, pero se lee “June first”. Starting on = a partir de.",
   npc:["Of course. When is she moving?","Por supuesto. ¿Cuándo se muda?"],opts:[
   O("On June first.","El primero de junio.","ok",{go:"early"}),
   O("In two weeks. Is it too late?","En dos semanas. ¿Ya es tarde?","ok",{go:"early"}),
   O("In June one.","En junio uno.","bad",{fb:["Say ON with dates, and “first”: On June first.","Con fechas va ON y “first”: On June first."]})]},
  {id:"early",easy:[["She should bring the form one week before. Is it permanent or for a short time?","Debe traer el formulario una semana antes. ¿Es permanente o por poco tiempo?"],["Do it a week early. For good, or just for now?","Hágalo una semana antes. ¿Para siempre o por ahora?"]],ask:["for good","For good = forever.","For good = para siempre."],
   nt:"For good = para siempre (no “para bien”). Permanent / temporary = permanente / temporal.",
   npc:["Perfect timing. She should do it a week before. Is she moving for good, or only for some months?","Justo a tiempo. Debe hacerlo una semana antes. ¿Se muda para siempre o solo unos meses?"],opts:[
   O("For good! It's her first house.","¡Para siempre! Es su primera casa.","ok",{go:"house"}),
   O("For good? Yes, it's very good for her.","¿Para bien? Sí, le hace mucho bien.","ok",{go:"forgood"})]},
  {id:"forgood",nt:"For good and for GOOD: juego de palabras. Dennis lo celebra.",
   npc:["Ha! “For good” means “forever.” But I hope it's both!","¡Ja! “For good” quiere decir “para siempre”. ¡Pero ojalá sean las dos cosas!"],go:"house",opts:[O("Both! It's her first house.","¡Las dos! Es su primera casa.")]},
  {id:"house",easy:[["A first house is a new beginning. How wonderful.","Una primera casa es un nuevo comienzo. Qué maravilla."],["Her first house! What a fresh start!","¡Su primera casa! ¡Qué nuevo comienzo!"]],ask:["fresh start","A fresh start = a new beginning.","A fresh start = un nuevo comienzo."],
   nt:"A fresh start = un nuevo comienzo. Who else to tell: banco, trabajo, escuela, seguro, licencia de manejar.",
   npc:["Her first house! That's a real fresh start. Tell her: we only forward letters for a year. She should also tell the bank, her job, and her insurance.","¡Su primera casa! Todo un nuevo comienzo. Dígale: solo reenviamos cartas durante un año. También debe avisar al banco, al trabajo y al seguro."],opts:[
   O("The bank, her job, her insurance. And her mother!","El banco, el trabajo, el seguro. ¡Y a su mamá!","ok",{go:"gift"}),
   O("I'm writing it down. Anything else?","Lo estoy anotando. ¿Algo más?","ok",{go:"gift"})]},
  {id:"gift",nt:"(Dennis pone una estampilla en tu mano: una casita.) Home is where the heart is = el hogar está donde está el corazón.",
   npc:["One more thing. (He gives you a stamp with a little house on it.) For her first letter from home. My wife and I had only two chairs in our first house. Home is where the heart is.","Una cosa más. (Te da una estampilla con una casita.) Para su primera carta desde casa. Mi esposa y yo solo teníamos dos sillas en la primera. El hogar está donde está el corazón."],opts:[
   O("Dennis, that's beautiful. She'll cry. I'm crying.","Dennis, qué lindo. Va a llorar. Yo ya estoy llorando.","ok",{out:"good",re:["(He has a handkerchief ready.) Everybody cries at the post office. It's normal.","(Ya tiene un pañuelo listo.) Todo el mundo llora en el correo. Es normal."]}),
   O("Thank you! I'll bring her here next week. With coffee.","¡Gracias! La traigo la próxima semana. Con café.","ok",{out:"good",re:["Excellent. And with her ID!","Excelente. ¡Y con su identificación!"]}),
   O("Okay. So, form, ID, one week before.","Bien. Formulario, identificación, una semana antes.","ok",{out:"fair",re:["Exactly. Short and complete, like a good address.","Exacto. Corto y completo, como una buena dirección."]})]}]}}},

/* 5 ---------- the lost package ---------- */
{id:"o_lost",lv:2,who:["dennis"],cast:["dennis","patty"],help:1,title:["“Delivered.” Delivered where?","“Entregado”. ¿Entregado dónde?"],
 sum:["The web page says your package was delivered yesterday. But there's nothing at your door. Ask for help and find it.","La página dice que tu paquete se entregó ayer. Pero no hay nada en tu puerta. Pide ayuda y encuéntralo."],idioms:["nonews","cracks"],
 keys:[["My package never arrived.","Mi paquete nunca llegó."],["It says “delivered.”","Dice “entregado”."],["Here's the tracking number.","Aquí está el número de rastreo."],["I checked with my neighbors.","Ya les pregunté a mis vecinos."],["Can I file a claim?","¿Puedo hacer un reclamo?"],["behind the plant","detrás de la planta"]],
 make(c){return{task:["You bought new winter boots online. The tracking says “Delivered, 2:15 p.m.” But your door is empty. Be polite, and be clear.","Compraste botas de invierno por internet. El rastreo dice “Entregado, 2:15 p. m.”. Pero en tu puerta no hay nada. Con cortesía y claridad."],turns:[
  {easy:[["What is the problem?","¿Cuál es el problema?"],["You look worried. What's up?","Le veo cara de preocupación. ¿Qué pasa?"]],ask:["deliver","Deliver = bring something to a house.","Deliver = entregar."],
   nt:"Deliver, delivered = entregar, entregado. Arrive, arrived = llegar. It never arrived = nunca llegó.",
   npc:[c.g[0]+" What seems to be the problem?",c.g[1]+" ¿Cuál es el problema?"],opts:[
   O("My package never arrived, but the page says “delivered.”","Mi paquete nunca llegó, pero la página dice “entregado”.","ok",{go:"num"}),
   O("My boots are lost! And it's snowing!","¡Mis botas se perdieron! ¡Y está nevando!","ok",{go:"num"}),
   O("My package didn't arrived.","Mi paquete no llegó.","bad",{fb:["After didn't, no -ed: My package didn't arrive.","Después de didn't va sin -ed: My package didn't arrive."]})]},
  {id:"num",easy:[["May I have the tracking number, please?","¿Me da el número de rastreo?"],["Got the tracking number?","¿Tiene el número de rastreo?"]],ask:["tracking number","The number that shows where the package is.","Tracking number = número de rastreo."],
   nt:"Para reclamar ten a mano: número de rastreo, fecha, foto del recibo y qué contenía.",
   npc:["Oh dear. Let's find them. Do you have the tracking number?","Ay, caramba. Vamos a encontrarlas. ¿Tiene el número de rastreo?"],opts:[
   O("Yes, here it is. It says 2:15 yesterday.","Sí, aquí está. Dice ayer a las 2:15.","ok",{go:"check"}),
   O("Yes. It's longer than my phone number and my life.","Sí. Es más largo que mi teléfono y que mi vida.","ok",{go:"check"})]},
  {id:"check",easy:[["Did you look around the house? Did you ask your neighbors?","¿Buscó alrededor de la casa? ¿Les preguntó a sus vecinos?"],["Checked the back door? The neighbors?","¿Miró atrás? ¿Y los vecinos?"]],ask:["neighbor","A neighbor lives near you.","Neighbor = vecino o vecina."],
   nt:"Antes de reclamar: mira atrás, en el garaje, detrás de plantas, y pregunta a los vecinos. A veces lo marcan antes de entregar.",
   npc:["It says “front door.” Did you look around the house? Did you ask your neighbors?","Dice “puerta de enfrente”. ¿Buscó alrededor de la casa? ¿Les preguntó a sus vecinos?"],opts:[
   O("Yes, I looked everywhere, and I asked three neighbors.","Sí, busqué por todos lados y les pregunté a tres vecinos.","ok",{go:"nonews"}),
   O("I asked Bet. She watches the street all day. She saw nothing!","Le pregunté a Bet. Mira la calle todo el día. ¡No vio nada!","ok",{go:"bet"}),
   O("I looked for everywhere.","Busqué por todos lados.","bad",{fb:["Say: I looked everywhere (no “for”).","Se dice: I looked everywhere (sin “for”)."]})]},
  {id:"bet",nt:"If Bet didn't see it... = si Bet no lo vio... Entonces no pasó. That's serious = eso es grave.",
   npc:["(He takes off his glasses.) Bet saw NOTHING? Then this is serious.","(Se quita los lentes.) ¿Bet no vio NADA? Entonces esto es grave."],go:"nonews",opts:[O("Very serious. What can we do?","Muy grave. ¿Qué podemos hacer?")]},
  {id:"nonews",easy:[["Maybe the system lost it. I will call the mail carrier.","Quizás se perdió en el sistema. Voy a llamar a la cartera."],["It may have fallen through the cracks. Let me call Patty.","Quizás se perdió en el camino. Llamo a Patty."]],ask:["fall through the cracks","Be lost or forgotten in a system.","Fall through the cracks = perderse en el sistema."],
   nt:"Fall through the cracks = perderse en el sistema (literal: caer entre las grietas). Usually = normalmente.",
   npc:["I usually say, “No news is good news.” But not with boots, in the snow. I won't let this fall through the cracks. I'm calling Patty.","Yo suelo decir: “Si no hay noticias, son buenas noticias”. Pero no con unas botas, con nieve. No voy a dejar que esto se pierda. Llamo a Patty."],opts:[
   O("Thank you for taking it seriously.","Gracias por tomarlo en serio.","ok",{go:"patty"}),
   O("My feet thank you, too.","Mis pies también se lo agradecen.","ok",{go:"patty"})]},
  {id:"patty",by:"patty",easy:[["I remember! It was raining, so I hid the box behind the big plant.","¡Me acuerdo! Llovía, así que escondí la caja detrás de la planta grande."],["The boots! I hid 'em so they wouldn't get wet!","¡Las botas! ¡Las escondí para que no se mojaran!"]],ask:["hide","Hide = put something where nobody can see it. Hide, hid, hidden.","Hide = esconder; hid = escondí."],
   nt:"Hide, hid, hidden = esconder. So they don't get wet = para que no se mojen. Tan bien escondidas... que nadie las vio.",
   npc:["(On the phone.) The boots! Yes! It was wet, so I hid the box. Behind the big plant, under the blue plastic, next to the frog!","(Al teléfono.) ¡Las botas! ¡Sí! Estaba mojado, así que escondí la caja. ¡Detrás de la planta grande, debajo del plástico azul, junto a la rana!"],opts:[
   O("The frog? My garden frog?!","¿La rana? ¡¿La rana de mi jardín?!","ok",{go:"frog"}),
   O("You hid it too well, Patty!","¡La escondió demasiado bien, Patty!","ok",{go:"frog"})]},
  {id:"frog",by:"patty",nt:"Leave a note = dejar una nota. I forgot the note = olvidé la nota. Guilty = culpable.",
   npc:["Even Bet didn't see me! I'm so good! ...And I forgot to leave a note. I'm so sorry!","¡Ni Bet me vio! ¡Qué buena soy! ...Y olvidé dejar una nota. ¡Mil disculpas!"],opts:[
   O("It's okay! Dry boots are better than wet boots.","¡No pasa nada! Mejor botas secas que mojadas.","ok",{go:"end"}),
   O("Next time, tell the frog to call me.","La próxima vez, dígale a la rana que me llame.","ok",{go:"end"}),
   O("You should pay me!","¡Debería pagarme!","rude",{go:"end"})]},
  {id:"end",by:"dennis",easy:[["If it is not there, come back and we will file a claim.","Si no está ahí, vuelva y hacemos un reclamo."],["If the frog's lying, we'll file a claim.","Si la rana miente, hacemos un reclamo."]],ask:["file a claim","File a claim = ask officially for your money back.","File a claim = hacer un reclamo."],
   nt:"File a claim = presentar un reclamo. Instrucciones de entrega: puedes pedir “leave it at the back door”.",
   npc:["Mystery solved, I hope. If it's not there, come back, and we'll file a claim. And you can write delivery instructions: “Please leave a note.”","Misterio resuelto, espero. Si no está ahí, vuelva y hacemos un reclamo. Y puede poner instrucciones de entrega: “Dejar una nota, por favor”."],opts:[
   O("(One hour later, with boots.) Found them! The frog says hello.","(Una hora después, con botas.) ¡Las encontré! La rana manda saludos.","ok",{out:"good",re:["(He looks at your boots.) Beautiful. Patty wants to know if they come in her size.","(Mira tus botas.) Preciosas. Patty quiere saber si hay de su talla."]}),
   O("Thank you, Dennis. You're a gentleman.","Gracias, Dennis. Usted es un caballero.","ok",{out:"good",re:["I only made a phone call. But thank you. I'll tell my wife you said so.","Solo hice una llamada. Pero gracias. Se lo voy a contar a mi esposa."]}),
   O("Next time I'll buy them in a store.","La próxima vez las compro en una tienda.","ok",{out:"fair",re:["I understand. But the frog will be sad.","Entiendo. Pero la rana se va a poner triste."]})]}]}}},
/* 6 ---------- the wrong mail ---------- */
{id:"o_wrong",lv:2,who:["patty"],cast:["patty"],help:1,title:["This letter isn't mine","Esta carta no es mía"],
 sum:["Patty keeps bringing you letters for a stranger, Mr. Zimmerman. Find out who he is and what to do with his mail.","Patty te sigue trayendo cartas de un desconocido, el Sr. Zimmerman. Averigua quién es y qué hacer con su correo."],idioms:["messenger","smallworld"],
 keys:[["This isn't mine.","Esto no es mío."],["He doesn't live here.","No vive aquí."],["I opened it by mistake.","La abrí por error."],["Who used to live here?","¿Quién vivía aquí antes?"],["Return to sender","devolver al remitente"],["junk mail","correo basura, publicidad"]],
 make(c){return{task:["In your mailbox there are five letters for “Mr. H. Zimmerman.” It happens every month. Patty is at your gate right now.","En tu buzón hay cinco cartas para “Mr. H. Zimmerman”. Pasa todos los meses. Patty está en tu puerta ahora mismo."],turns:[
  {easy:[["Here is your mail. Is everything okay?","Aquí está su correo. ¿Todo bien?"],["Mail time! Why the face?","¡Llegó el correo! ¿Y esa cara?"]],ask:["mailbox","The box where the mail carrier puts your letters.","Mailbox = buzón."],
   nt:"Mail carrier = cartera o cartero. Mailbox = buzón. This isn't mine = esto no es mío (no “my”).",
   npc:[c.g[0]+" Two bills and a pizza menu. Is everything okay?",c.g[1]+" Dos cuentas y un menú de pizza. ¿Todo bien?"],opts:[
   O("Hi, Patty. These letters aren't mine. Who's Mr. Zimmerman?","Hola, Patty. Estas cartas no son mías. ¿Quién es el Sr. Zimmerman?","ok",{go:"who"}),
   O("I got mail for another person again.","Otra vez me llegó correo de otra persona.","ok",{go:"who"}),
   O("These letters aren't my.","Estas cartas no son mi.","bad",{fb:["At the end, use mine: These letters aren't mine.","Al final va mine: These letters aren't mine."]})]},
  {id:"who",easy:[["He lived in your house before you.","Vivió en su casa antes que usted."],["That's the guy who used to live here!","¡Es el señor que vivía aquí antes!"]],ask:["used to","He used to live here = he lived here before, not now.","Used to = antes hacía algo."],
   nt:"Used to + verbo = costumbre o situación del pasado: He used to live here = vivía aquí (ya no).",
   npc:["Oh! Mr. Zimmerman used to live in your house! He moved six years ago. He had a parrot.","¡Ah! ¡El Sr. Zimmerman vivía en su casa! Se mudó hace seis años. Tenía un loro."],opts:[
   O("Six years? And he still gets mail here?","¿Seis años? ¿Y todavía le llega correo aquí?","ok",{go:"what"}),
   O("A parrot? That explains the green feather in my kitchen!","¿Un loro? ¡Eso explica la pluma verde de mi cocina!","ok",{go:"parrot"})]},
  {id:"parrot",nt:"Feather = pluma. Curse = maldecir. The parrot was rude = el loro era grosero.",
   npc:["Ha! That parrot was very rude. He said bad words to me every morning. In German!","¡Ja! Ese loro era muy grosero. Me decía malas palabras cada mañana. ¡En alemán!"],go:"what",opts:[O("Ha! I'm sorry, Patty. So what do I do with his letters?","¡Ja! Lo siento, Patty. ¿Y qué hago con sus cartas?")]},
  {id:"what",easy:[["Do you open the letters?","¿Usted abre las cartas?"],["You haven't opened them, right?","No las ha abierto, ¿verdad?"]],ask:["by mistake","By mistake = not on purpose.","By mistake = por error."],
   nt:"En EE. UU. es delito federal abrir A PROPÓSITO el correo de otra persona. Por error (by mistake) no pasa nada.",
   npc:["You didn't open them, did you? It's against the law to open another person's mail.","No las abrió, ¿verdad? Es ilegal abrir el correo de otra persona."],opts:[
   O("No. I've kept all of them in a box.","No. Las tengo todas guardadas en una caja.","ok",{go:"write"}),
   O("Oh! I opened one by mistake. Am I in trouble?","¡Ay! Abrí una por error. ¿Tengo problemas?","ok",{go:"mist"}),
   O("I opened one for mistake.","Abrí una por error.","bad",{fb:["The phrase is BY mistake: I opened one by mistake.","La frase es BY mistake: I opened one by mistake."]})]},
  {id:"mist",nt:"On purpose = a propósito. Tape = cinta. Escribe “Opened by mistake” y devuélvela.",
   npc:["By mistake is okay! Only on purpose is a problem. Close it with tape and write “Opened by mistake.”","¡Por error no pasa nada! El problema es a propósito. Ciérrela con cinta y escriba “Opened by mistake”."],go:"write",opts:[O("What a relief! And the others?","¡Qué alivio! ¿Y las otras?")]},
  {id:"write",easy:[["Write on the letter: “Not at this address.” Then give it to me.","Escriba en la carta: “Not at this address”. Y me la da."],["Write “Not at this address” and hand it back.","Ponga “Not at this address” y me la devuelve."]],ask:["sender","The sender is the person who sends the letter.","Sender = remitente."],
   nt:"Escribe en el sobre: “Not at this address” (no vive aquí) o “Return to sender” (devolver al remitente).",
   npc:["Easy. Write on the envelope, “Not at this address. Return to sender.” And give it to me.","Fácil. Escriba en el sobre: “Not at this address. Return to sender”. Y me la da."],opts:[
   O("“Return to sender.” Like the Elvis song!","“Return to sender”. ¡Como la canción de Elvis!","ok",{go:"junk"}),
   O("Okay. Can I do that with my bills, too?","Bien. ¿Puedo hacer eso también con mis cuentas?","ok",{go:"shoot"})]},
  {id:"shoot",nt:"Don't shoot the messenger = no maten al mensajero. Una cartera tiene derecho a decirlo todos los días.",
   npc:["Ha! No! Everybody asks me that! I only bring them. Don't shoot the messenger!","¡Ja! ¡No! ¡Todos me lo piden! Yo solo las traigo. ¡No maten a la mensajera!"],go:"junk",opts:[O("Never! You bring good things, too.","¡Jamás! También trae cosas buenas.")]},
  {id:"junk",easy:[["This one is only advertising. You can throw it away.","Esta es solo publicidad. La puede tirar."],["This one's junk mail. Toss it!","Esta es basura. ¡Tírela!"]],ask:["junk mail","Junk mail = ads you didn't ask for.","Junk mail = publicidad que nadie pidió."],
   nt:"Junk mail = publicidad (en email se llama spam). Pero ojo: una carta escrita a mano nunca es junk mail.",
   npc:["This one is junk mail, throw it away. This one, too. But this... (She looks at the last one.) This is written by hand. From Germany!","Esta es publicidad, tírela. Esta también. Pero esta... (Mira la última.) Esta está escrita a mano. ¡De Alemania!"],opts:[
   O("Then it's important! Do you know where he lives now?","¡Entonces es importante! ¿Sabe dónde vive ahora?","ok",{go:"world"}),
   O("Maybe it's from the parrot.","Quizás es del loro.","ok",{go:"world"})]},
  {id:"world",easy:[["I know him. He lives with my aunt's neighbor now. The world is small.","Lo conozco. Ahora vive junto a mi tía. El mundo es pequeño."],["Get this: he lives next door to my aunt! Small world!","¡Escuche esto: vive al lado de mi tía! ¡El mundo es un pañuelo!"]],ask:["small world","It's a small world = people are connected in surprising ways.","It's a small world = el mundo es un pañuelo."],
   nt:"It's a small world = el mundo es un pañuelo. Next door = en la casa de al lado.",
   npc:["You won't believe it. He lives next door to my aunt! It's a small world! I'll send this to the right address today.","No me lo va a creer. ¡Vive al lado de mi tía! ¡El mundo es un pañuelo! Hoy mismo mando esta carta a la dirección correcta."],opts:[
   O("Wonderful! Tell him his house is in good hands.","¡Qué maravilla! Dígale que su casa está en buenas manos.","ok",{out:"good",re:["I will! (One week later: a card from Mr. Zimmerman, and a green feather. “Thank you. The parrot says hello. Politely.”)","¡Se lo digo! (Una semana después: una tarjeta del Sr. Zimmerman y una pluma verde. “Gracias. El loro manda saludos. Con educación”.)"]}),
   O("You know everybody, Patty!","¡Usted conoce a todo el mundo, Patty!","ok",{out:"good",re:["Fifteen years, two hundred houses, one good pair of shoes! See you tomorrow!","¡Quince años, doscientas casas y un buen par de zapatos! ¡Hasta mañana!"]}),
   O("Good. No more letters, please.","Bien. Que no lleguen más cartas, por favor.","ok",{out:"fair",re:["I'll try! But the pizza menu always finds you.","¡Lo intento! Pero el menú de pizza siempre le encuentra."]})]}]}}},

/* 7 ---------- the dog and the mail carrier ---------- */
{id:"o_dog",lv:2,who:["patty"],cast:["patty"],help:1,title:["Patty and the monster","Patty y el monstruo"],
 sum:["You're watching a friend's dog, and Patty won't come near your door. Help them become friends.","Estás cuidando el perro de una amistad y Patty no se acerca a tu puerta. Ayúdalos a hacerse amigos."],idioms:["barkbite","bestfriend"],
 keys:[["Don't worry, he's friendly.","No se preocupe, es amigable."],["He won't bite.","No muerde."],["He's on a leash.","Está con correa."],["Let him smell your hand.","Déjelo oler su mano."],["He's more scared than you.","Él tiene más miedo que usted."],["Good boy!","¡Buen chico!"]],
 make(c){return{task:["You're taking care of Tank, a friend's dog, for a week. Patty hasn't brought your mail for three days. Now you see her behind a tree.","Cuidas a Tank, el perro de una amistad, durante una semana. Patty no te trae el correo desde hace tres días. Ahora la ves detrás de un árbol."],turns:[
  {easy:[["I am here, behind the tree. Is the dog inside?","Estoy aquí, detrás del árbol. ¿El perro está adentro?"],["Psst! Is the beast inside?","¡Psst! ¿La bestia está adentro?"]],ask:["bark","Bark = the noise a dog makes.","Bark = ladrar; también “corteza de árbol”."],
   nt:"Bark = ladrar... ¡y también la corteza del árbol donde se esconde Patty! Bite, bit, bitten = morder.",
   npc:["(From behind the tree.) Hello, neighbor! Is that monster inside? He barked at me on Monday. My hat is still in your garden!","(Desde detrás del árbol.) ¡Hola! ¿Ese monstruo está adentro? El lunes me ladró. ¡Mi gorra sigue en su jardín!"],opts:[
   O("Don't worry, Patty! He's friendly. He won't bite.","¡No se preocupe, Patty! Es amigable. No muerde.","ok",{go:"say"}),
   O("I'm so sorry! His name is Tank. I'm only watching him this week.","¡Mil disculpas! Se llama Tank. Solo lo cuido esta semana.","ok",{go:"tank"}),
   O("Don't worry, he doesn't beat.","No se preocupe, no golpea.","bad",{fb:["Beat = golpear. Bite = morder. Say: He won't bite.","Beat = golpear. Bite = morder. Di: He won't bite."]})]},
  {id:"tank",nt:"TANK? = ¿TANQUE? El nombre no ayuda. Watch a dog = cuidar un perro (no solo mirarlo).",
   npc:["TANK?! That doesn't help! Why isn't his name “Cupcake”?","¡¿TANQUE?! ¡Eso no ayuda! ¿Por qué no se llama “Pastelito”?"],go:"say",opts:[O("Ha! He's a cupcake inside. He won't bite, I promise.","¡Ja! Por dentro es un pastelito. No muerde, se lo prometo.")]},
  {id:"say",easy:[["All owners say that. I have a scar from a “friendly” dog.","Todos los dueños dicen eso. Tengo una cicatriz de un perro “amigable”."],["That's what they all say! Wanna see my scar?","¡Eso dicen todos! ¿Quiere ver mi cicatriz?"]],ask:["scar","A scar is the mark that a cut leaves on your skin.","Scar = cicatriz."],
   nt:"Scar = cicatriz; scared = con miedo; scary = que da miedo. Los carteros sufren miles de mordidas al año: su miedo es real.",
   npc:["Everybody says that! In 2015, a “very friendly” dog named Princess bit me here. I have a scar!","¡Todos dicen eso! En 2015, una perrita “muy amigable” llamada Princess me mordió aquí. ¡Tengo la cicatriz!"],opts:[
   O("I'm sorry. You're right to be careful. I'll put him on a leash.","Lo siento. Hace bien en cuidarse. Le pongo la correa.","ok",{go:"leash"}),
   O("I understand. Should I close him in the kitchen?","Entiendo. ¿Lo encierro en la cocina?","ok",{go:"kitchen"})]},
  {id:"kitchen",nt:"(Desde la cocina: un aullido tristísimo.) Is he crying? = ¿está llorando? Patty tiene buen corazón.",
   npc:["Yes, plea... (From the kitchen, a long sad song: “Aooooo.”) ...Is he crying?","Sí, por fa... (Desde la cocina, un canto largo y triste: “Auuuuu”.) ...¿Está llorando?"],go:"leash",opts:[O("He's sad. He wants to meet you. I can bring him on a leash.","Está triste. Quiere conocerla. Puedo traerlo con correa.")]},
  {id:"leash",easy:[["Okay. Hold him with the leash. Not too near.","Bien. Sujételo con la correa. No muy cerca."],["Fine. But hold on tight!","Bueno. ¡Pero sujételo fuerte!"]],ask:["leash","A leash is a rope to hold a dog.","Leash = correa."],
   nt:"Leash = correa. Hold on tight = sujetar fuerte. (Sale Tank: diez centímetros de alto y un moño.) Tiny = diminuto.",
   npc:["Okay... with a leash. A strong one. (You open the door. Tank comes out. He's seven pounds, and he's wearing a small sweater.) ...THAT'S Tank?!","Bueno... con correa. Una fuerte. (Abres la puerta. Sale Tank. Pesa tres kilos y lleva un suetercito.) ...¡¿ESE es Tank?!"],opts:[
   O("Yes. He's all bark and no bite.","Sí. Perro que ladra no muerde.","ok",{go:"smell"}),
   O("He sounds bigger behind the door.","Detrás de la puerta suena más grande.","ok",{go:"smell"}),
   O("Yes. He is all bark and no bike.","Sí. Es puro ladrido y nada de bicicleta.","bad",{fb:["Bite, not bike! He's all bark and no bite.","¡Bite, no bike! He's all bark and no bite."]})]},
  {id:"smell",easy:[["He is shaking. Is he afraid of me?","Está temblando. ¿Me tiene miedo?"],["Aw, he's shaking! He's scared of ME?","¡Ay, está temblando! ¿Me tiene miedo a MÍ?"]],ask:["shake","Shake = move fast from side to side, from cold or fear.","Shake = temblar, sacudir."],
   nt:"Para saludar a un perro: agáchate, no lo mires fijo, deja que huela tu mano. Let him + verbo sin “to”: Let him smell.",
   npc:["(Patty comes out slowly.) He's shaking! Wait. HE is afraid of ME?","(Patty sale despacio.) ¡Está temblando! Espere. ¿ÉL me tiene miedo a MÍ?"],opts:[
   O("It's the big bag. Get down slowly, and let him smell your hand.","Es la bolsa grande. Agáchese despacio y déjelo oler su mano.","ok",{go:"cookie"}),
   O("He's more scared than you. You two need to talk.","Tiene más miedo que usted. Ustedes dos necesitan hablar.","ok",{go:"cookie"}),
   O("Let him to smell your hand.","Déjelo a oler su mano.","bad",{fb:["After let, no to: Let him smell your hand.","Después de let va sin to: Let him smell your hand."]})]},
  {id:"cookie",nt:"Treat = premio, golosina para perros. (Tank huele. Piensa. Lame la mano.) Lick = lamer. Wag his tail = mover la cola.",
   npc:["Okay... Hello, Tank. I'm Patty. I bring the pizza menus. (Tank smells. He thinks. He licks her hand.) ...OH! His tongue is so small!","Bueno... Hola, Tank. Soy Patty. Traigo los menús de pizza. (Tank huele. Piensa. Le lame la mano.) ...¡AY! ¡Qué lengüita!"],opts:[
   O("Look at his tail! He likes you!","¡Mire la cola! ¡Le cayó bien!","ok",{go:"friend"}),
   O("Here, give him this treat. Now you're his best friend.","Tome, dele este premio. Ya es su mejor amiga.","ok",{go:"friend"})]},
  {id:"friend",easy:[["Dogs are wonderful friends. I want to take him home.","Los perros son amigos maravillosos. Quiero llevármelo a casa."],["I'm in love. Can I keep him?","Me enamoré. ¿Me lo quedo?"]],ask:["best friend","The friend you love the most.","Best friend = mejor amigo."],
   nt:"A dog is man's best friend = el perro es el mejor amigo del hombre. (Tank ya duerme en la bolsa del correo.)",
   npc:["They say a dog is man's best friend. (Tank jumps into the mail bag and falls asleep.) ...He's going to work with me today, isn't he?","Dicen que el perro es el mejor amigo del hombre. (Tank salta a la bolsa del correo y se duerme.) ...Hoy me acompaña al trabajo, ¿verdad?"],opts:[
   O("Yes! But he needs a stamp.","¡Sí! Pero necesita una estampilla.","ok",{out:"good",re:["Ha! “Handle with care”! We'll be back at four. And here are your letters. Three days of them!","¡Ja! ¡“Handle with care”! Volvemos a las cuatro. Y aquí están sus cartas. ¡Las de tres días!"]}),
   O("One street, and then you bring him back!","¡Una calle, y luego me lo devuelve!","ok",{out:"good",re:["Two streets! He's my new security guard. Come on, Cupcake!","¡Dos calles! Es mi nuevo guardia de seguridad. ¡Vamos, Pastelito!"]}),
   O("Great. And my mail?","Genial. ¿Y mi correo?","ok",{out:"fair",re:["Oh! Yes! Here. It's a little wet. That's Tank's fault now.","¡Ah! ¡Sí! Tome. Está un poco mojado. Ahora es culpa de Tank."]})]}]}}},

/* 8 ---------- the old stamp ---------- */
{id:"o_stamp",lv:2,who:["dennis"],cast:["dennis","leo"],help:1,title:["The old stamp","La estampilla antigua"],
 sum:["You found old letters in a box from a yard sale. One stamp makes Dennis very, very excited. Is it worth a fortune?","Encontraste cartas viejas en una caja de una venta de garaje. Una estampilla emociona muchísimo a Dennis. ¿Valdrá una fortuna?"],idioms:["weightgold","trashtreasure"],
 keys:[["How old is it?","¿Qué tan antigua es?"],["Is it worth anything?","¿Vale algo?"],["I paid two dollars for the box.","Pagué dos dólares por la caja."],["It's upside down.","Está al revés."],["Can I touch it?","¿La puedo tocar?"],["It's not for sale.","No está a la venta."]],
 make(c){return{task:["At a yard sale, you bought a box of old letters for $2. You were going to throw them away. First, you show them to Dennis.","En una venta de garaje compraste una caja de cartas viejas por $2. Las ibas a tirar. Antes se las muestras a Dennis."],turns:[
  {easy:[["What do you have in that old box?","¿Qué tiene en esa caja vieja?"],["Ooh, what's in the box?","Uy, ¿qué hay en la caja?"]],ask:["yard sale","People sell their old things in front of their house.","Yard sale = venta de garaje."],
   nt:"Yard sale o garage sale = venta de cosas usadas en casa, sobre todo los sábados. ¡Se regatea!",
   npc:[c.g[0]+" What an interesting box!",c.g[1]+" ¡Qué caja tan interesante!"],opts:[
   O("I bought it at a yard sale. Are these stamps worth anything?","La compré en una venta de garaje. ¿Estas estampillas valen algo?","ok",{go:"see"}),
   O("I was going to throw it away, but I thought of you.","La iba a tirar, pero pensé en usted.","ok",{go:"throw"}),
   O("I buyed it at a yard sale.","La compré en una venta de garaje.","bad",{fb:["Buy → bought: I bought it at a yard sale.","Buy → bought: I bought it at a yard sale."]})]},
  {id:"throw",nt:"Throw away = tirar a la basura. (Dennis se pone pálido.) Never say that = nunca diga eso.",
   npc:["(He turns white.) Throw it... away? Please, sit down. No, I will sit down.","(Se pone pálido.) ¿Tirarla... a la basura? Siéntese, por favor. No, mejor me siento yo."],go:"see",opts:[O("Breathe, Dennis! Look, they're all here.","¡Respire, Dennis! Mire, aquí están todas.")]},
  {id:"see",easy:[["I need my magnifying glass and my gloves.","Necesito mi lupa y mis guantes."],["Nobody move. Gloves! Magnifying glass!","Que nadie se mueva. ¡Guantes! ¡Lupa!"]],ask:["magnifying glass","You use it to see small things bigger.","Magnifying glass = lupa."],
   nt:"Magnifying glass = lupa. Gloves = guantes. Worth = que vale: It's worth ten dollars. Valuable = valioso.",
   npc:["(He puts on white gloves.) Let me look... 1962. 1950. Common, common, pretty, common... (He stops.) Oh. Oh my.","(Se pone guantes blancos.) Déjeme ver... 1962. 1950. Común, común, bonita, común... (Se detiene.) Oh. Ay, Dios."],opts:[
   O("What is it? Dennis? Are you breathing?","¿Qué es? ¿Dennis? ¿Está respirando?","ok",{go:"plane"}),
   O("How old is that one?","¿Qué tan antigua es esa?","ok",{go:"plane"})]},
  {id:"plane",easy:[["Look at the airplane. It is printed upside down.","Mire el avión. Está impreso al revés."],["See the plane? It's upside down!","¿Ve el avión? ¡Está patas arriba!"]],ask:["upside down","Upside down = the top is at the bottom.","Upside down = al revés, patas arriba."],
   nt:"Upside down = patas arriba. Inside out = al revés (la ropa). Existe de verdad: la “Inverted Jenny” de 1918 vale más de un millón.",
   npc:["The airplane... is upside down. In 1918, they printed a hundred by mistake. The last one sold for almost two million dollars.","El avión... está al revés. En 1918 imprimieron cien por error. La última se vendió por casi dos millones de dólares."],opts:[
   O("Two MILLION? Leo, bring a chair! For me!","¿Dos MILLONES? ¡Leo, traiga una silla! ¡Para mí!","ok",{go:"leo"}),
   O("Is it real, or is it a copy?","¿Es verdadera o es una copia?","ok",{go:"real"}),
   O("Then turn it, and it's okay.","Entonces dele la vuelta y ya.","bad",{fb:["The mistake makes it valuable! Ask: Is it real, or is it a copy?","¡El error es lo que vale! Pregunta: Is it real, or is it a copy?"]})]},
  {id:"leo",by:"leo",nt:"Worth its weight in gold = vale su peso en oro. A stamp weighs nothing = una estampilla no pesa nada.",
   npc:["(Leo runs in with a chair and a camera.) People say “worth its weight in gold.” But a stamp weighs nothing! This is worth MORE than gold!","(Leo entra corriendo con una silla y una cámara.) Se dice “vale su peso en oro”. ¡Pero una estampilla no pesa nada! ¡Esto vale MÁS que el oro!"],go:"real",opts:[O("Wait, wait. First: is it real?","Esperen, esperen. Primero: ¿es verdadera?")]},
  {id:"real",easy:[["I will look at the back. A copy has small letters there.","Voy a mirar atrás. Una copia tiene letritas ahí."],["Moment of truth. Let's flip it over.","La hora de la verdad. Démosle vuelta."]],ask:["moment of truth","The moment when you find out.","Moment of truth = la hora de la verdad."],
   nt:"(Silencio. Dennis levanta la estampilla con una pinza. La voltea.) Tweezers = pinzas. Hold your breath = aguantar la respiración.",
   npc:["The moment of truth. (With tweezers, very slowly, he turns it.) There are tiny letters on the back... Can you read them?","La hora de la verdad. (Con pinzas, muy despacio, la voltea.) Hay letritas atrás... ¿Las puede leer?"],opts:[
   O("“Free with your cereal. Collect all ten!”","“Gratis con su cereal. ¡Coleccione las diez!”","ok",{go:"cereal"}),
   O("I can't look. You read it, Leo!","No puedo mirar. ¡Léalo usted, Leo!","ok",{go:"cereal"})]},
  {id:"cereal",nt:"(Silencio larguísimo. Alguien empieza a reírse. Es Dennis.) Laugh = reírse (“laf”). For one minute = durante un minuto.",
   npc:["(A long, long silence. Then somebody laughs. It's Dennis.) From a cereal box! For one minute, I was the happiest man in Villa Alta!","(Un silencio larguísimo. Luego alguien se ríe. Es Dennis.) ¡De una caja de cereal! ¡Durante un minuto fui el hombre más feliz de Villa Alta!"],opts:[
   O("And for one minute, I was rich!","¡Y yo tuve dos millones durante un minuto!","ok",{go:"wait"}),
   O("I'm sorry, Dennis. Are you okay?","Lo siento, Dennis. ¿Está bien?","ok",{go:"wait"})]},
  {id:"wait",easy:[["I had this one when I was seven years old. I lost it.","Yo tenía esta a los siete años. La perdí."],["Hang on... I had this exact one as a kid!","Espere... ¡Yo tenía esta misma de niño!"]],ask:["treasure","Treasure = something of great value.","Treasure = tesoro."],
   nt:"One man's trash is another man's treasure = lo que para uno es basura, para otro es un tesoro.",
   npc:["Wait. (He looks again, very close.) I had nine of these when I was seven. The airplane was the only one I never found.","Espere. (Mira otra vez, muy de cerca.) Yo tenía nueve de estas a los siete años. El avión fue la única que nunca encontré."],opts:[
   O("Then it's yours, Dennis. One man's trash is another man's treasure!","Entonces es suya, Dennis. ¡Lo que para uno es basura, para otro es un tesoro!","ok",{out:"good",re:["(He can't speak. He opens an old album. Nine little stamps, and one empty space. He fills it.) ...Fifty years. Thank you.","(No puede hablar. Abre un álbum viejo. Nueve estampillas y un espacio vacío. Lo llena.) ...Cincuenta años. Gracias."]}),
   O("I'll sell it to you. The price is one cup of coffee.","Se la vendo. El precio es una taza de café.","ok",{out:"good",re:["Sold! And coffee every Friday, for the rest of my life. Leo, take a picture!","¡Vendida! Y café todos los viernes, por el resto de mi vida. ¡Leo, tome una foto!"]}),
   O("So how much is it worth? Five dollars?","¿Entonces cuánto vale? ¿Cinco dólares?","ok",{out:"fair",re:["To the world? Nothing. To me? ...Here's twenty.","¿Para el mundo? Nada. ¿Para mí? ...Aquí tiene veinte."]})]}]}}},

/* 9 ---------- the last day before Christmas ---------- */
{id:"o_line",lv:2,who:["leo"],cast:["leo","dennis"],help:1,title:["Twenty people in line","Veinte personas en la fila"],
 sum:["It's the last day to send Christmas gifts, and you arrive ten minutes before closing. Be fast, and be nice.","Es el último día para mandar regalos de Navidad y llegas diez minutos antes del cierre. Con rapidez y amabilidad."],idioms:["eleventh","betterlate"],
 keys:[["Are you in line?","¿Está en la fila?"],["Will it get there by Christmas?","¿Llega antes de Navidad?"],["What time do you close?","¿A qué hora cierran?"],["You can go ahead of me.","Pase usted antes."],["I left it for the last minute.","Lo dejé para última hora."],["Happy holidays!","¡Felices fiestas!"]],
 make(c){return{task:["It's December 20, 4:50 p.m. The post office closes at five. You have a gift for your niece in Texas, and there are twenty people in line.","Es 20 de diciembre, 4:50 de la tarde. El correo cierra a las cinco. Tienes un regalo para tu sobrina en Texas y hay veinte personas en la fila."],turns:[
  {easy:[["The line starts there. Please wait behind the last person.","La fila empieza ahí. Espere detrás de la última persona."],["Back of the line's over there, by the tree!","¡El final de la fila está allá, junto al árbol!"]],ask:["line","A line is people waiting, one behind the other.","Line = fila (stand in line = hacer fila)."],
   nt:"Stand in line = hacer fila. Cut in line = colarse (¡pecado grave en EE. UU.!). Are you in line? = ¿está en la fila?",
   npc:["(Leo shouts from the window.) Hi! The end of the line is by the Christmas tree! Everybody will get a turn!","(Leo grita desde la ventanilla.) ¡Hola! ¡El final de la fila está junto al arbolito! ¡A todos les toca!"],opts:[
   O("(To a man) Excuse me, are you in line?","(A un señor) Disculpe, ¿está en la fila?","ok",{go:"lady"}),
   O("What time do you close?","¿A qué hora cierran?","ok",{go:"close"}),
   O("I'm in a hurry! I go first!","¡Tengo prisa! ¡Yo primero!","rude",{go:"lady"})]},
  {id:"close",nt:"We close at five, but... = si ya estás adentro a las cinco, normalmente te atienden. The doors = las puertas.",
   npc:["At five! But if you're inside, we'll help you. We won't leave anybody out in the snow!","¡A las cinco! Pero si ya entró, le atendemos. ¡No dejamos a nadie afuera con la nieve!"],go:"lady",opts:[O("Thank you! (You go to the end of the line.)","¡Gracias! (Vas al final de la fila.)")]},
  {id:"lady",nt:"(Detrás de ti llega una señora embarazada con tres cajas.) Go ahead of me = pase usted. Heavy = pesado.",
   npc:["(Behind you, a pregnant lady arrives with three heavy boxes. Everybody looks at the ceiling.) (Leo looks at you.)","(Detrás de ti llega una señora embarazada con tres cajas pesadas. Todos miran el techo.) (Leo te mira.)"],opts:[
   O("(To the lady) Please, go ahead of me. Let me carry those!","(A la señora) Por favor, pase usted. ¡Yo le llevo las cajas!","ok",{go:"clap"}),
   O("Everybody! Can she go first, please?","¡Atención! ¿Puede pasar ella primero, por favor?","ok",{go:"clap"}),
   O("(To the lady) You can go of head.","(A la señora) Puede ir de cabeza.","bad",{fb:["Say: Please, go ahead of me.","Se dice: Please, go ahead of me."]})]},
  {id:"clap",easy:[["That was very kind. Now it is your turn!","Eso fue muy amable. ¡Ahora le toca!"],["Class act! Okay, you're up!","¡Qué clase! ¡Bien, su turno!"]],ask:["your turn","Your turn = now you can go.","Your turn = le toca."],
   nt:"(Los veinte la dejan pasar... y luego a ti.) It's your turn = you're up = le toca. Kindness = amabilidad.",
   npc:["(The line opens like the sea. She goes first... and then a man says, “You're next. You're nice.”) Wow! Your turn! What have you got?","(La fila se abre como el mar. Ella pasa primero... y un señor dice: “Ahora le toca. Por buena gente”.) ¡Guau! ¡Su turno! ¿Qué trae?"],opts:[
   O("A gift for my niece in Texas. Will it get there by Christmas?","Un regalo para mi sobrina en Texas. ¿Llega antes de Navidad?","ok",{go:"when"}),
   O("One box, and I left it for the last minute. Sorry!","Una caja, y la dejé para última hora. ¡Perdón!","ok",{go:"last"}),
   O("A gift for my niece. Will it arrive until Christmas?","Un regalo para mi sobrina. ¿Llega hasta Navidad?","bad",{fb:["For a limit, use by: Will it get there by Christmas?","Para una fecha límite es by: Will it get there by Christmas?"]})]},
  {id:"last",nt:"At the eleventh hour = a última hora (literal: a la hora once... de doce). 4:57 p. m.",
   npc:["Don't be sorry! Half the town is here at the eleventh hour. Look, that's my dentist. And that's my OTHER dentist.","¡No se disculpe! Medio pueblo vino a última hora. Mire, ese es mi dentista. Y ese es mi OTRO dentista."],go:"when",opts:[O("Ha! Will it get to Texas by Christmas?","¡Ja! ¿Llega a Texas antes de Navidad?")]},
  {id:"when",easy:[["With Express, it arrives on the 22nd. With Priority, on the 23rd or 24th.","Con Express llega el 22. Con Priority, el 23 o el 24."],["Express, the 22nd for sure. Priority, probably the 24th.","Express, el 22 seguro. Priority, quizás el 24."]],ask:["guarantee","A guarantee is a promise from a company.","Guarantee = garantía."],
   nt:"Express = garantizado y caro. Priority = rápido, sin garantía. For sure = seguro. Probably = probablemente.",
   npc:["Express gets there on the twenty-second, guaranteed: thirty-one dollars. Priority, maybe the twenty-fourth: twelve dollars.","Express llega el veintidós, garantizado: treinta y un dólares. Priority, quizás el veinticuatro: doce dólares."],opts:[
   O("Priority. If it's late, better late than never!","Priority. Si se atrasa, ¡más vale tarde que nunca!","ok",{go:"rip"}),
   O("Express. She's five. Santa can't be late.","Express. Tiene cinco años. Santa no puede llegar tarde.","ok",{go:"santa"})]},
  {id:"santa",nt:"(Leo baja la voz: hay niños en la fila.) Santa works with us = Santa trabaja con nosotros. Officially = oficialmente.",
   npc:["(He whispers.) There are children in the line. (Loud.) YES! Santa uses Express! Officially!","(Susurra.) Hay niños en la fila. (Fuerte.) ¡SÍ! ¡Santa usa Express! ¡Oficialmente!"],go:"rip",opts:[O("(Loud) Very good! Santa is very professional!","(Fuerte) ¡Muy bien! ¡Santa es muy profesional!")]},
  {id:"rip",easy:[["Oh no. The box is open on this side. I have tape.","Ay, no. La caja está abierta de este lado. Tengo cinta."],["Uh-oh, the box is ripped. Tape!","Uy, se rompió la caja. ¡Cinta!"]],ask:["tape","Tape = a long sticky line to close boxes.","Tape = cinta adhesiva."],
   nt:"Tape = cinta adhesiva (“téip”). Rip = romper papel o tela. (Se asoma una oreja de peluche.) Stuffed bunny = conejo de peluche.",
   npc:["Uh-oh. The box is open here. I can see... an ear?","Uy. La caja está abierta aquí. Veo... ¿una oreja?"],opts:[
   O("It's a stuffed bunny! Do you have any tape?","¡Es un conejo de peluche! ¿Tiene cinta?","ok",{go:"end"}),
   O("He wants to breathe. It's a long trip to Texas.","Quiere respirar. Texas está lejos.","ok",{go:"end"}),
   O("It's a rabbit full.","Es un conejo lleno.","bad",{fb:["Peluche = stuffed animal: It's a stuffed bunny!","Peluche = stuffed animal: It's a stuffed bunny!"]})]},
  {id:"end",by:"dennis",nt:"(5:00. Dennis cierra la puerta con un gorro de Santa.) Happy holidays = felices fiestas: sirve para todas las celebraciones.",
   npc:["(Five o'clock. Dennis closes the door, wearing a Santa hat, and puts tape on the bunny's box himself.) There. The last package of the year. It deserves hot chocolate. Who wants some?","(Las cinco. Dennis cierra la puerta con un gorro de Santa y él mismo le pone cinta a la caja del conejo.) Listo. El último paquete del año. Merece chocolate caliente. ¿Quién quiere?"],opts:[
   O("Me! Happy holidays, Dennis! Happy holidays, Leo!","¡Yo! ¡Felices fiestas, Dennis! ¡Felices fiestas, Leo!","ok",{out:"good",re:["(Twenty people drink chocolate in the post office. The dentists sing.) Happy holidays, my friend.","(Veinte personas toman chocolate en el correo. Los dentistas cantan.) Felices fiestas."]}),
   O("Next year, I'll come in November.","El próximo año vengo en noviembre.","ok",{out:"good",re:["Everybody says that. See you on December twentieth!","Todos dicen eso. ¡Nos vemos el veinte de diciembre!"]}),
   O("Thank you, but I have to go.","Gracias, pero me tengo que ir.","ok",{out:"fair",re:["Then take a candy cane. And drive slowly. It's snowing.","Entonces llévese un bastón de caramelo. Y maneje despacio. Está nevando."]})]}]}}},

/* 10 ---------- the love letter ---------- */
{id:"o_love",lv:2,who:["patty"],cast:["patty","leo"],help:1,title:["The letter without a name","La carta sin nombre"],
 sum:["Patty found a love letter with no name and no address. Read between the lines, and find out who wrote it.","Patty encontró una carta de amor sin nombre ni dirección. Lee entre líneas y averigua quién la escribió."],idioms:["readlines","beatbush"],
 keys:[["There's no name on it.","No tiene nombre."],["Who do you think wrote it?","¿Quién cree que la escribió?"],["It sounds like...","Suena como a..."],["He's shy.","Es tímido."],["Just tell her!","¡Dígaselo y ya!"],["Ask her out.","Invítela a salir."]],
 make(c){return{task:["Patty is on your steps with an envelope. On the front, only: “To the girl with the red bicycle.” She's dying to know who wrote it. So are you.","Patty está en tu entrada con un sobre. Al frente solo dice: “Para la muchacha de la bicicleta roja”. Se muere por saber quién la escribió. Y tú también."],turns:[
  {easy:[["This letter has no name and no address. Will you help me?","Esta carta no tiene nombre ni dirección. ¿Me ayuda?"],["No name, no address! You've gotta help me!","¡Sin nombre, sin dirección! ¡Tiene que ayudarme!"]],ask:["address","The street and number of a house.","Address = dirección."],
   nt:"There's no name on it = no tiene nombre. Neither... nor = ni... ni. La carta estaba abierta: el sobre no tenía pegamento.",
   npc:["Neighbor! Sit down! I have a letter with no name, no address, and no stamp. It was open, in my mail bag. It's a LOVE LETTER!","¡Siéntese! Tengo una carta sin nombre, sin dirección y sin estampilla. Estaba abierta en mi bolsa. ¡Es una CARTA DE AMOR!"],opts:[
   O("A love letter? What does it say?","¿Una carta de amor? ¿Qué dice?","ok",{go:"read"}),
   O("Should we read it? It's private!","¿Debemos leerla? ¡Es privada!","ok",{go:"priv"}),
   O("A letter of lovely? What says it?","¿Una carta de lindo? ¿Qué dice?","bad",{fb:["Say: A love letter? What DOES it SAY?","Se dice: A love letter? What DOES it SAY?"]})]},
  {id:"priv",nt:"You're right = tiene razón. Only the first line = solo la primera línea. (Patty ya se la sabe de memoria.)",
   npc:["You're right... Only one part, so we can return it to its owner. It's my JOB. (She already knows it by heart.)","Tiene razón... Solo una parte, para poder devolverla. Es mi TRABAJO. (Ya se la sabe de memoria.)"],go:"read",opts:[O("Well... if it's for work. One part.","Bueno... si es por trabajo. Una parte.")]},
  {id:"read",easy:[["It says: “Every morning I see you through a small window.”","Dice: “Cada mañana te veo por una ventanita”."],["Listen: “I see you through my little window.” Aww!","Escuche: “Te veo por mi ventanita”. ¡Ay!"]],ask:["through","Through = from one side to the other.","Through (“zru”) = a través de."],
   nt:"Pistas: small window (ventanita), light (luz), stamps on my fingers (tinta de sellos en los dedos). Read between the lines = leer entre líneas.",
   npc:["“Every morning, at nine ten, you pass on your red bicycle, and the light is perfect. I only see you through a small window. I have ink on my fingers, and I never say hello.”","“Cada mañana, a las nueve y diez, pasas en tu bicicleta roja y la luz es perfecta. Solo te veo por una ventanita. Tengo tinta en los dedos y nunca digo hola”."],opts:[
   O("Let's read between the lines. A small window. Ink. Light...","Leamos entre líneas. Una ventanita. Tinta. Luz...","ok",{go:"clue"}),
   O("That's so beautiful! Who's this shy?","¡Qué lindo! ¿Quién es tan tímido?","ok",{go:"clue"})]},
  {id:"clue",easy:[["Who works at a small window and thinks about light?","¿Quién trabaja en una ventanita y piensa en la luz?"],["Window... ink... light... Who do we know?","Ventana... tinta... luz... ¿A quién conocemos?"]],ask:["ink","Ink is the blue or black liquid in a pen.","Ink = tinta."],
   nt:"It could be... = podría ser. It sounds like + persona = suena a. Sherlock empezó igual.",
   npc:["Ink on his fingers... A small window... And who talks about LIGHT? A painter? A... Who do we know?","Tinta en los dedos... Una ventanita... ¿Y quién habla de LUZ? ¿Un pintor? ¿Un...? ¿A quién conocemos?"],opts:[
   O("A photographer! Who works at a window. It's LEO!","¡Un fotógrafo! Que trabaja en una ventanilla. ¡Es LEO!","ok",{go:"leo"}),
   O("Dennis? No, he's married. ...Oh! OH! Leo!","¿Dennis? No, es casado. ...¡Oh! ¡OH! ¡Leo!","ok",{go:"leo"}),
   O("It's Tank, the dog.","Es Tank, el perro.","bad",{fb:["Dogs don't have ink on their fingers! Think: photos, window, stamps... It's LEO!","¡Los perros no tienen tinta en los dedos! Piensa: fotos, ventanilla, estampillas... It's LEO!"]})]},
  {id:"leo",nt:"MY Leo?! = ¡¿MI Leo?! Under my nose = delante de mis narices. (Van corriendo al correo. Son las nueve y cinco.)",
   npc:["LEO! I see him every day! Come on! It's five after nine! (You both run to the post office.)","¡LEO! ¡Lo veo todos los días! ¡Vamos! ¡Son las nueve y cinco! (Corren al correo.)"],go:"ask",opts:[O("Run, Patty! She passes at nine ten!","¡Corra, Patty! ¡Ella pasa a las nueve y diez!")]},
  {id:"ask",by:"leo",easy:[["Good morning. Why are you running? What is that paper?","Buenos días. ¿Por qué corren? ¿Qué es ese papel?"],["Hey! Whoa, what's... is that... oh no.","¡Hola! Epa, ¿qué es...? ¿Eso es...? Ay, no."]],ask:["blush","Blush = your face turns red.","Blush = sonrojarse."],
   nt:"(Leo ve el sobre. Se pone rojo como un buzón inglés.) It's about the weather = es sobre el clima. Está dando rodeos.",
   npc:["Hi! Did you know that it's going to rain? And that stamps are... um... And the weather... Where did you find that envelope?","¡Hola! ¿Sabían que va a llover? Y las estampillas son... eh... Y el clima... ¿Dónde encontraron ese sobre?"],opts:[
   O("Don't beat around the bush, Leo. Did you write it?","No se ande por las ramas, Leo. ¿La escribió usted?","ok",{go:"yes"}),
   O("It's a beautiful letter. She should read it.","Es una carta preciosa. Ella debería leerla.","ok",{go:"yes"}),
   O("Don't beat the bush, Leo.","No le pegue al arbusto, Leo.","bad",{fb:["The full phrase is: Don't beat AROUND the bush.","La frase completa es: Don't beat AROUND the bush."]})]},
  {id:"yes",by:"leo",easy:[["Yes, I wrote it. But I am too shy to give it to her.","Sí, la escribí. Pero me da mucha timidez dársela."],["Okay, okay, it's mine. I'm just... too shy.","Bueno, bueno, es mía. Es que... soy muy tímido."]],ask:["shy","Shy = nervous when you talk to people.","Shy = tímido."],
   nt:"Too shy to + verbo = demasiado tímido para. Ask her out = invitarla a salir. What if she says no? = ¿y si dice que no?",
   npc:["...Yes. I wrote it a month ago. I sell stamps all day, and I was too shy to send one letter. What if she says no?","...Sí. La escribí hace un mes. Vendo estampillas todo el día y me dio timidez mandar una carta. ¿Y si dice que no?"],opts:[
   O("And what if she says yes?","¿Y si dice que sí?","ok",{go:"bell"}),
   O("Then you lose nothing. You already don't talk to her!","Entonces no pierde nada. ¡Si ni siquiera le habla!","ok",{go:"bell"})]},
  {id:"bell",by:"patty",nt:"(9:10. ¡Ring, ring! Una bicicleta roja se detiene en la puerta.) Go! Go! = ¡vaya, vaya! Buy = comprar: she needs stamps!",
   npc:["(Nine ten. RING, RING! A red bicycle stops... at the door. The girl walks in.) “Hi! Do you sell stamps with flowers?” (Patty pushes Leo with her elbow.)","(Las nueve y diez. ¡RING, RING! Una bicicleta roja se detiene... en la puerta. Entra la muchacha.) “¡Hola! ¿Venden estampillas con flores?” (Patty le da un codazo a Leo.)"],opts:[
   O("(Whisper) Say hello, Leo. Only hello!","(Susurras) Diga hola, Leo. ¡Solo hola!","ok",{go:"end"}),
   O("(To the girl) Leo has the best stamps. And a letter for you.","(A la muchacha) Leo tiene las mejores estampillas. Y una carta para usted.","ok",{go:"end"})]},
  {id:"end",by:"leo",nt:"(Leo respira. Le entrega el sobre y una estampilla con flores.) She smiles = ella sonríe. Deliver = entregar: ¡misión cumplida!",
   npc:["H... hello. This is... for you. It doesn't need a stamp. (She reads it. She smiles. She says: “I pass at nine ten because of the window, you know.”)","H... hola. Esto es... para usted. No necesita estampilla. (Ella la lee. Sonríe. Dice: “Yo paso a las nueve y diez por la ventanilla, ¿sabe?”)"],opts:[
   O("(To Patty) Let's go. We have mail to deliver.","(A Patty) Vámonos. Hay correo que entregar.","ok",{out:"good",re:["(Patty is crying on the packages.) Fifteen years, and that's the best delivery of my life!","(Patty llora sobre los paquetes.) ¡Quince años, y esta es la mejor entrega de mi vida!"]}),
   O("Leo, take a picture! The light is perfect!","¡Leo, tome una foto! ¡La luz es perfecta!","ok",{out:"good",re:["(Click.) That photo is on the post office wall today. On the back, it says: “Nine ten.”","(Clic.) Esa foto está hoy en la pared del correo. Atrás dice: “Nueve y diez”."]}),
   O("So... are you selling the stamps with flowers?","Entonces... ¿venden las estampillas con flores?","ok",{out:"fair",re:["What? Stamps? What stamps? (He's not in this world anymore.)","¿Qué? ¿Estampillas? ¿Cuáles estampillas? (Ya no está en este mundo.)"]})]}]}}}
];
SH_STORES.post={name:"Villa Alta Post Office",place:"the post office",back:"placeMenu",cast:["dennis","leo","patty"],sit:SH_POST,list:()=>SH_POST,
 intro:["Welcome to the post office! Send a box to Mom, find a lost package, and help Patty, who walks eight miles a day.","¡Oficina de correos! Mándale una caja a mamá, encuentra un paquete perdido y ayuda a Patty, que camina ocho millas al día."]};
