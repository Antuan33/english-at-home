/* English at Home · content (help language: Spanish) · Talk to the people · town · Sue's house (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* Sue also works in mall/hair.js; this only covers the case when that file isn't loaded. */
SH_CAST.sue=SH_CAST.sue||{name:"Sue Miller",short:"Sue",job:"Owner, your neighbor",rate:1.1,pitch:1.05,f:1};
SH_GREET.sue=SH_GREET.sue||{happy:["Oh my gosh, hi, honey! Come in, come in!","¡Ay, Dios mío, hola, cariño! ¡Pasa, pasa!"],busy:["Hi, honey! It's a crazy day, but come in!","¡Hola, cariño! Hoy es un día de locos, ¡pero pasa!"],tired:["Hi, honey. Oh, my feet hurt today. Come in.","Hola, cariño. Ay, hoy me duelen los pies. Pasa."]};
SH_RUDE.sue=SH_RUDE.sue||["Well! No need to be rude, honey.","¡Vaya! No hace falta ser descortés, cariño."];
Object.assign(SH_CAST,{tyler:{name:"Tyler Miller",short:"Tyler",job:"Student",rate:1.1,pitch:1.1}});
Object.assign(SH_GREET,{tyler:{happy:["Hey! What's up?","¡Hola! ¿Qué hay?"],busy:["Hey! Hold on, let me pause this.","¡Hola! Espera, déjame poner pausa."],tired:["Hey... what time is it? Is it morning?","Hola... ¿qué hora es? ¿Es de mañana?"]}});
Object.assign(SH_RUDE,{tyler:["Dude. My mom can hear you, you know.","Oye. Mi mamá te oye, ¿eh?"]});
Object.assign(SH_ID,{
 speakdevil:["Speak of the devil","We say it when a person arrives and we were talking about them.","Speak of the devil! We were just talking about you.","Hablando del rey de Roma."],
 nosy:["Nosy","Wanting to know everybody's private things.","Don't be nosy. It's not your letter.","Metiche, chismoso."],
 crystal:["Crystal clear","Very easy to understand.","Your instructions were crystal clear.","Clarísimo, como el agua."],
 pullplug:["Pull the plug","Stop something completely.","The show was bad, so they pulled the plug.","Cancelar, cortar por lo sano (literal: desenchufar)."],
 pigsty:["A pigsty","A very dirty and messy place.","Clean your car! It's a pigsty.","Un chiquero, un desastre."],
 easiersaid:["Easier said than done","It's easy to talk about it, but difficult to do.","“Just relax.” That's easier said than done!","Del dicho al hecho hay mucho trecho."],
 beginluck:["Beginner's luck","Good luck the first time you do something.","I won my first game. It was beginner's luck!","Suerte de principiante."],
 sportsman:["A sore loser","A person who gets angry when they lose.","Don't play with my uncle. He's a sore loser.","Mal perdedor."],
 dropball:["Drop the ball","Make a mistake because you weren't careful.","I forgot the cake. I dropped the ball.","Fallar, meter la pata por descuido."],
 newleaf:["Turn over a new leaf","Start to live or work in a better way.","No more sugar. I'm turning over a new leaf.","Empezar de nuevo, cambiar para bien."],
 cucumber:["Cool as a cucumber","Very calm in a difficult moment.","Everybody shouted, but she was cool as a cucumber.","Fresco como una lechuga, con toda la calma."],
 runlate:["Running late","Arriving later than the plan.","I'm running late. Start without me!","Ir con retraso."],
 playear:["Play it by ear","Decide step by step, without a plan.","I don't know what we'll do on Sunday. Let's play it by ear.","Improvisar sobre la marcha."],
 beyourself:["Be yourself","Act like the person that you really are.","Don't worry about the interview. Just be yourself.","Sé tú mismo, actúa con naturalidad."],
 fryingpan:["Out of the frying pan and into the fire","From a bad situation to a worse one.","He left a bad job for a terrible one. Out of the frying pan and into the fire!","Salir de Guatemala y entrar en Guatepeor."],
 falsealarm:["A false alarm","We thought there was a danger, but there wasn't.","It was a false alarm. It was only the toaster.","Falsa alarma."],
 plentyfish:["There are plenty of fish in the sea","There are many other people to love.","Don't cry for him. There are plenty of fish in the sea.","Hay muchos peces en el mar."],
 samepage:["On the same page","Thinking the same, in agreement.","Let's talk first, so we're all on the same page.","En la misma sintonía, de acuerdo."],
 wings:["Spread your wings","Become independent and try new things.","She's eighteen. It's time to spread her wings.","Abrir las alas, volar."],
 cutcord:["Cut the cord","Stop depending on your parents.","He's thirty, and his mom washes his clothes. Cut the cord!","Cortar el cordón umbilical."]});
const SH_SUEH=[
/* 1 ---------- coffee and gossip ---------- */
{id:"u_news",lv:2,who:["sue"],cast:["sue","tyler"],help:1,title:["Coffee and news","Café y noticias"],
 sum:["Sue knows everything about everybody. Enjoy the coffee, change the subject, and keep one secret.","Sue sabe todo de todos. Disfruta el café, cambia de tema y guarda un secreto."],idioms:["speakdevil","nosy"],
 keys:[["Did you hear about...?","¿Supiste lo de...?"],["No way!","¡No me digas!"],["I'd rather not say.","Prefiero no decir."],["Changing the subject...","Cambiando de tema..."],["Who told you that?","¿Quién te dijo eso?"],["Thanks for the coffee.","Gracias por el café."]],
 make(c){return{task:["Sue invites you for coffee. You know a secret: Bet is planning a trip. Don't tell Sue!","Sue te invita a tomar café. Sabes un secreto: Bet planea un viaje. ¡No se lo cuentes a Sue!"],turns:[
  {easy:[["Sit down. Do you want coffee? I have a lot of news.","Siéntate. ¿Quieres café? Tengo muchas noticias."],["Sit, sit! I've got SO much to tell you!","¡Siéntate! ¡Tengo TANTO que contarte!"]],ask:["news","New information. It's singular: The news IS good.","News = noticias (en inglés es singular)."],
   nt:"News es singular: The news IS good. No existe “a news”: se dice “some news” o “a piece of news”.",
   npc:[c.g[0]+" Coffee's ready, and I have news!",c.g[1]+" El café está listo, ¡y tengo noticias!"],opts:[
   O("Thanks, Sue! It smells great. What's the news?","¡Gracias, Sue! Huele riquísimo. ¿Qué noticias hay?","ok",{go:"hear"}),
   O("Coffee first, news second!","¡Primero el café, luego las noticias!","ok",{go:"hear"}),
   O("What are the news?","¿Cuáles son las noticias?","bad",{fb:["News is singular in English: What's the news?","News es singular: What's the news?"]})]},
  {id:"hear",easy:[["Did you know? Henry bought a red sports car!","¿Sabías? ¡Henry se compró un deportivo rojo!"],["Did you hear? Henry got a red sports car!","¿Supiste? ¡Henry se compró un deportivo rojo!"]],ask:["hear about","Get information about something.","Hear about = enterarse de."],
   nt:"Did you hear about...? abre el chisme. Reacciones: No way! / Really? / You're kidding! / Get out!",
   npc:["Did you hear about Henry? He bought a red sports car! At seventy-eight!","¿Supiste lo de Henry? ¡Se compró un deportivo rojo! ¡A los setenta y ocho!"],opts:[
   O("No way! Who told you that?","¡No me digas! ¿Quién te dijo eso?","ok",{go:"who"}),
   O("Sue, that's a toy car. It's for his grandson.","Sue, es un carrito de juguete. Es para su nieto.","ok",{go:"toy"})]},
  {id:"toy",nt:"Make sense = tener sentido. That makes sense = ah, con razón.",
   npc:["...A toy? Oh. That makes sense. He was carrying it under his arm.","...¿De juguete? Ah. Con razón. Lo llevaba bajo el brazo."],go:"bet",opts:[O("Ha! That's a very small sports car, Sue.","¡Ja! Es un deportivo muy chiquito, Sue.")]},
  {id:"who",nt:"Hairdressers know everything = las peluqueras lo saben todo. Between you and me = entre nosotros.",
   npc:["Honey, I cut hair. People sit down, they close their eyes, and they talk. I'm like a doctor, but with better magazines.","Cariño, yo corto pelo. La gente se sienta, cierra los ojos y habla. Soy como un doctor, pero con mejores revistas."],go:"bet",opts:[O("Ha! Remind me to be quiet at the salon.","¡Ja! Recuérdame quedarme en silencio en el salón.")]},
  {id:"bet",easy:[["Bet has a suitcase in her hall. Do you know something?","Bet tiene una maleta en el pasillo. ¿Tú sabes algo?"],["What's with Bet's suitcase? Spill!","¿Qué hay con la maleta de Bet? ¡Suelta!"]],ask:["suitcase","The bag that you use to travel.","Suitcase = maleta."],
   nt:"I'd rather not say = prefiero no decir: educado y firme. “I don't know” cuando sí sabes... se nota.",
   npc:["Now, Bet. She has a new suitcase in her hall. Where is she going? You know something. I can see it in your eyebrows!","Y Bet. Tiene una maleta nueva en el pasillo. ¿Adónde va? Tú sabes algo. ¡Se te ve en las cejas!"],opts:[
   O("I'd rather not say. Ask Bet!","Prefiero no decir. ¡Pregúntale a Bet!","ok",{go:"nosy"}),
   O("My eyebrows know nothing! Changing the subject... great cookies!","¡Mis cejas no saben nada! Cambiando de tema... ¡qué ricas galletas!","ok",{go:"nosy"}),
   O("I'd rather not to tell.","Prefiero no decir.","bad",{fb:["After “rather,” no “to”: I'd rather not say.","Después de “rather” no va “to”: I'd rather not say."]})]},
  {id:"nosy",easy:[["Am I a person who asks too much?","¿Pregunto demasiado?"],["Am I nosy? Tell me the truth.","¿Soy metiche? Dime la verdad."]],ask:["nosy","Wanting to know other people's private things.","Nosy = metiche (de nose, nariz)."],
   nt:"Nosy viene de nose: quien mete la nariz en todo. Care about = interesarse por, querer.",
   npc:["Okay, okay. (Small voice.) ...Am I nosy? Tyler says that I'm nosy.","Bueno, bueno. (Con vocecita.) ...¿Soy metiche? Tyler dice que soy metiche."],opts:[
   O("A little! But you're also the first person to help.","¡Un poquito! Pero también eres la primera en ayudar.","ok",{go:"devil"}),
   O("You care about people. That's different.","Tú te preocupas por la gente. Es diferente.","ok",{go:"devil"}),
   O("Yes! Terribly!","¡Sí! ¡Terrible!","rude",{go:"devil"})]},
  {id:"devil",by:"tyler",easy:[["Hi. Are you talking about me?","Hola. ¿Están hablando de mí?"],["Hey. You guys talking about me?","Hola. ¿Hablan de mí?"]],ask:["speak of the devil","You say it when the person you were talking about arrives.","Speak of the devil = hablando del rey de Roma."],
   nt:"Speak of the devil = hablando del rey de Roma (literal: del diablo). Se dice en broma, con cariño.",
   npc:["(Tyler comes in, with two different shoes.) Hey. Did somebody say my name? Is there coffee?","(Entra Tyler con dos zapatos diferentes.) Hola. ¿Alguien dijo mi nombre? ¿Hay café?"],opts:[
   O("Speak of the devil! Your mom was asking a question.","¡Hablando del rey de Roma! Tu mamá hacía una pregunta.","ok",{go:"end"}),
   O("Speak of the devil! Nice shoes. Both of them.","¡Hablando del rey de Roma! Lindos zapatos. Los dos.","ok",{go:"end"}),
   O("Talk with the devil!","¡Habla con el diablo!","bad",{fb:["The idiom is: Speak OF the devil!","La expresión es: Speak OF the devil!"]})]},
  {id:"end",by:"tyler",nt:"Neighborhood watch = vigilancia vecinal. (Tyler lo dice con orgullo, aunque no lo admita.)",
   npc:["Mom's not nosy. She's the neighborhood internet. When Bet was sick, who knew first? Mom. Who took soup? Mom. ...Can I have ten dollars?","Mamá no es metiche. Es el internet del barrio. Cuando Bet se enfermó, ¿quién supo primero? Mamá. ¿Quién llevó sopa? Mamá. ...¿Me das diez dólares?"],opts:[
   O("That was beautiful until the last sentence. Thanks for the coffee, Sue!","Qué bonito, hasta la última frase. ¡Gracias por el café, Sue!","ok",{out:"good",re:["(Sue, crying a little.) Give him ten dollars from my purse! ...And honey? If Bet needs a ride to the airport, tell her I'm free.","(Sue, con una lagrimita.) ¡Dale diez dólares de mi bolso! ...Y oye, cariño: si Bet necesita que la lleven al aeropuerto, dile que yo puedo."]}),
   O("The neighborhood internet! And it never goes down.","¡El internet del barrio! Y nunca se cae.","ok",{out:"good",re:["(Sue laughs.) Twenty-four hours! Free! With cookies! Take some for your partner.","(Sue se ríe.) ¡Veinticuatro horas! ¡Gratis! ¡Con galletas! Llévate unas para tu casa."]}),
   O("Bet's going to Chicago! Oops.","¡Bet se va a Chicago! Uy.","ok",{out:"fair",re:["(Silence. Sue takes the phone.) ...No. (She puts it down.) I heard nothing. See? I can do it! ...It HURTS.","(Silencio. Sue toma el teléfono.) ...No. (Lo deja.) Yo no oí nada. ¿Ves? ¡Sí puedo! ...DUELE."]})]}]}}},

/* 2 ---------- Tyler and the computer ---------- */
{id:"u_tech",lv:2,who:["tyler"],cast:["tyler"],help:1,title:["My computer hates me","Mi computadora me odia"],
 sum:["A red window says that you must pay $400. Tyler knows what it is. Explain the problem and follow his steps.","Una ventana roja dice que debes pagar $400. Tyler sabe qué es. Explica el problema y sigue sus pasos."],idioms:["crystal","pullplug"],
 keys:[["My computer is very slow.","Mi computadora está muy lenta."],["A window came up.","Salió una ventana."],["What do I click?","¿A qué le doy clic?"],["I didn't touch anything!","¡Yo no toqué nada!"],["Is it a virus?","¿Es un virus?"],["Could you explain that again?","¿Me lo explicas otra vez?"]],
 make(c){return{task:["Your laptop is shouting: “YOUR COMPUTER HAS 47 VIRUSES! CALL NOW!” You take it to Tyler. It's still shouting.","Tu laptop grita: “¡SU COMPUTADORA TIENE 47 VIRUS! ¡LLAME YA!”. Se la llevas a Tyler. Sigue gritando."],turns:[
  {easy:[["Why is your computer talking? What did you do?","¿Por qué habla tu computadora? ¿Qué hiciste?"],["Whoa. What did you click?","Órale. ¿A qué le diste clic?"]],ask:["click","Press the button of the mouse.","Click = hacer clic."],
   nt:"La frase universal: “I didn't touch anything!” Los técnicos nunca la creen. Mejor cuenta qué hacías.",
   npc:[c.g[0]+" Is your laptop... screaming?",c.g[1]+" ¿Tu laptop está... gritando?"],opts:[
   O("A red window came up. It says I have forty-seven viruses!","Salió una ventana roja. ¡Dice que tengo cuarenta y siete virus!","ok",{go:"call"}),
   O("I didn't touch anything! ...I was looking for a cake recipe.","¡Yo no toqué nada! ...Buscaba una receta de pastel.","ok",{go:"call"}),
   O("My computer has flu.","Mi computadora tiene gripe.","bad",{fb:["Almost! Say: It says I have forty-seven viruses!","¡Casi! Di: It says I have forty-seven viruses!"]})]},
  {id:"call",easy:[["Did you call the number? Did you pay?","¿Llamaste al número? ¿Pagaste?"],["Please tell me you didn't call.","Por favor, dime que no llamaste."]],ask:["scam","A trick to take your money.","Scam = estafa."],
   nt:"Es la estafa más común: Microsoft y Apple NUNCA ponen un teléfono en una alerta. Si llamas, piden entrar a tu equipo.",
   npc:["Okay, important question. Did you call that number?","Bueno, pregunta importante. ¿Llamaste a ese número?"],opts:[
   O("No. I came here first.","No. Primero vine aquí.","ok",{go:"plug"}),
   O("No, but it says four hundred dollars! Is it real?","No, ¡pero dice cuatrocientos dólares! ¿Es de verdad?","ok",{go:"plug"})]},
  {id:"plug",easy:[["Good! It is not a virus. It is only a web page that lies.","¡Bien! No es un virus. Es solo una página que miente."],["It's fake. Let's pull the plug on it.","Es falso. Vamos a cortarlo."]],ask:["pull the plug","Stop something completely.","Pull the plug = cortar, cancelar."],
   nt:"Pull the plug = cancelar algo (literal: jalar el enchufe). Fake = falso. Plug = enchufe.",
   npc:["Fake! It's just a page, and it can't do anything. Let's pull the plug on these guys. Hold the power button. How many seconds?","¡Es falso! Es solo una página, no puede hacer nada. Vamos a desenchufar a estos tipos. Mantén el botón de encendido. ¿Cuántos segundos?"],opts:[
   O("One, two, three... ten. It's off! Silence!","Uno, dos, tres... diez. ¡Se apagó! ¡Silencio!","ok",{go:"clean"}),
   O("Which one is the power button?","¿Cuál es el botón de encendido?","ok",{go:"btn"})]},
  {id:"btn",nt:"Power button = el circulito con una rayita. Hold = mantener oprimido; press = oprimir una vez.",
   npc:["The circle with a little line on top. No, that's the sticker of a banana. Up. Right. THERE.","El círculo con una rayita arriba. No, esa es la calcomanía de un plátano. Arriba. A la derecha. AHÍ."],go:"clean",opts:[O("Got it! It's off. I like the banana.","¡Listo! Se apagó. A mí me gusta el plátano.")]},
  {id:"clean",easy:[["Now turn it on. You have 62 tabs open. Close them, please.","Ahora enciéndela. Tienes 62 pestañas abiertas. Ciérralas, por favor."],["Dude. Sixty-two tabs?","Oye. ¿Sesenta y dos pestañas?"]],ask:["tab","One open page in your browser.","Tab = pestaña."],
   nt:"Tab = pestaña. Browser = navegador. Update = actualizar. Download = descargar. Password = contraseña.",
   npc:["Now we turn it on again and... SIXTY-TWO tabs? That's why it's slow! It's not sick, it's exhausted!","Ahora la encendemos otra vez y... ¡¿SESENTA Y DOS pestañas?! ¡Por eso va lenta! ¡No está enferma, está agotada!"],opts:[
   O("But I need them! ...Okay. I need three.","¡Pero las necesito! ...Bueno. Necesito tres.","ok",{go:"pass"}),
   O("What's a tab?","¿Qué es un tab?","ok",{go:"pass"})]},
  {id:"pass",easy:[["What is your password? Do not tell me! Is it long?","¿Cuál es tu contraseña? ¡No me la digas! ¿Es larga?"],["Quick check. Is your password strong?","Revisión rápida. ¿Tu contraseña es segura?"]],ask:["password","The secret word to open your computer.","Password = contraseña."],
   nt:"Una buena contraseña: larga y única. Four random words = cuatro palabras al azar. Strong / weak = segura / débil.",
   npc:["Last thing. Don't tell me your password. Just tell me: is it strong?","Lo último. No me digas tu contraseña. Solo dime: ¿es segura?"],opts:[
   O("It's... one, two, three, four.","Es... uno, dos, tres, cuatro.","ok",{go:"oh"}),
   O("I use the name of my cat for everything.","Uso el nombre de mi gato para todo.","ok",{go:"oh"}),
   O("It's very muscular.","Es muy musculosa.","bad",{fb:["Ha! Strong here = difficult to guess. Tell the truth: I use the name of my cat for everything.","¡Ja! Aquí strong = difícil de adivinar. Di la verdad: I use the name of my cat for everything."]})]},
  {id:"oh",easy:[["That is very bad. Use four words that have no connection.","Eso está muy mal. Usa cuatro palabras sin relación."],["Yikes. Four random words, okay?","Uy. Cuatro palabras al azar, ¿sí?"]],ask:["crystal clear","Very easy to understand.","Crystal clear = clarísimo."],
   nt:"Crystal clear = clarísimo. Se usa también para confirmar: “Is that clear?” “Crystal.”",
   npc:["(He puts his head on the table.) I need a minute. ...Okay. Four random words. Like “pigeon-soup-helmet-Tuesday.” Never the same one twice. Is that clear?","(Apoya la cabeza en la mesa.) Necesito un minuto. ...Bueno. Cuatro palabras al azar. Como “paloma-sopa-casco-martes”. Nunca la misma dos veces. ¿Queda claro?"],opts:[
   O("Crystal clear! And no more red windows.","¡Clarísimo! Y no más ventanas rojas.","ok",{go:"end"}),
   O("Crystal clear. You're a good teacher, Tyler.","Clarísimo. Enseñas muy bien, Tyler.","ok",{go:"end"})]},
  {id:"end",nt:"What do I owe you? = ¿cuánto te debo? You're the first person who... = eres la primera persona que...",
   npc:["Really? Nobody ever says that. Most people just say, “You broke it.”","¿De veras? Nadie me dice eso. Casi todos dicen: “Lo rompiste”."],opts:[
   O("What do I owe you?","¿Cuánto te debo?","ok",{out:"good",re:["Nothing! ...Well. Did you find that cake recipe? (You did. Chocolate. He eats four pieces.)","¡Nada! ...Bueno. ¿Encontraste esa receta de pastel? (Sí. De chocolate. Se come cuatro pedazos.)"]}),
   O("You should do this for a job! The whole street needs you.","¡Deberías trabajar de esto! Toda la calle te necesita.","ok",{out:"good",re:["(He sits up.) “Tyler Tech.” Huh. I'd need a card. And... two shoes that match.","(Se endereza.) “Tyler Tech”. Mmm. Necesitaría una tarjeta. Y... dos zapatos iguales."]}),
   O("It's making a noise again. I touched something.","Otra vez hace un ruido. Toqué algo.","ok",{out:"fair",re:["(He closes his eyes.) That's the calculator. How did you... it doesn't matter. Give it to me.","(Cierra los ojos.) Es la calculadora. ¿Cómo hiciste...? No importa. Dámela."]})]}]}}},

/* 3 ---------- the messy room ---------- */
{id:"u_room",lv:2,who:["sue"],cast:["sue","tyler"],help:1,title:["The messy room","El cuarto desordenado"],
 sum:["Something in Tyler's room is moving. Sue is furious, Tyler is asleep, and you're the referee.","Algo se mueve en el cuarto de Tyler. Sue está furiosa, Tyler duerme y tú eres el árbitro."],idioms:["pigsty","easiersaid"],
 keys:[["What's that smell?","¿Qué es ese olor?"],["Pick up your clothes.","Recoge tu ropa."],["Throw it away.","Tíralo a la basura."],["Put it back in its place.","Ponlo en su lugar."],["Let's make a deal.","Hagamos un trato."],["You have to meet in the middle.","Tienen que ceder los dos."]],
 make(c){return{task:["You come to return a plate. Sue is standing in front of Tyler's door with a broom and gloves.","Vienes a devolver un plato. Sue está frente a la puerta de Tyler con una escoba y guantes."],turns:[
  {easy:[["Look at this room! It is so dirty!","¡Mira este cuarto! ¡Está sucísimo!"],["Look at this pigsty!","¡Mira este chiquero!"]],ask:["pigsty","A very dirty place, like a house for pigs.","Pigsty = chiquero."],
   nt:"Pigsty = chiquero. Messy = desordenado; dirty = sucio. Un cuarto puede ser messy y no dirty. Este es los dos.",
   npc:["Honey! You're my witness! Look at this pigsty! There's a pizza box in there from the last president!","¡Cariño! ¡Tú eres testigo! ¡Mira qué chiquero! ¡Ahí hay una caja de pizza del presidente anterior!"],opts:[
   O("Wow. What's that smell?","Guau. ¿Qué es ese olor?","ok",{go:"move"}),
   O("Sue... I think that something is moving.","Sue... creo que algo se mueve.","ok",{go:"move"}),
   O("It's a pig story.","Es un cuento de cerdos.","bad",{fb:["Pigsty! One word: It's a pigsty! And ask: What's that smell?","¡Es pigsty, una palabra! Y pregunta: What's that smell?"]})]},
  {id:"move",by:"tyler",easy:[["Good morning. Why are you in my room?","Buenos días. ¿Por qué están en mi cuarto?"],["Mom! Privacy!","¡Mamá! ¡Privacidad!"]],ask:["privacy","Time and space alone, without other people looking.","Privacy = privacidad."],
   nt:"(La montaña de ropa se sienta. Es Tyler.) Asleep = dormido; awake = despierto. I was sleeping = estaba durmiendo.",
   npc:["(The mountain of clothes sits up. It's Tyler.) MOM! What happened to privacy?","(La montaña de ropa se sienta. Es Tyler.) ¡MAMÁ! ¿Y la privacidad?"],opts:[
   O("Good morning, Tyler! We thought that you were laundry.","¡Buenos días, Tyler! Creíamos que eras la ropa sucia.","ok",{go:"clean"}),
   O("It's one in the afternoon, Tyler.","Es la una de la tarde, Tyler.","ok",{go:"clean"})]},
  {id:"clean",by:"sue",easy:[["It is easy. You take a thing and you put it in its place!","Es fácil. ¡Tomas una cosa y la pones en su lugar!"],["Just clean it! How hard is that?","¡Límpialo y ya! ¿Qué tan difícil es?"]],ask:["easier said than done","Easy to say, but difficult to do.","Easier said than done = del dicho al hecho..."],
   nt:"Pick up = recoger; put away = guardar; throw away = tirar a la basura. ¡Tres verbos para tres montañas!",
   npc:["Just pick it up and put it away! It takes ten minutes!","¡Recógelo y guárdalo! ¡Son diez minutos!"],opts:[
   O("That's easier said than done, Sue. Where do we start?","Del dicho al hecho hay mucho trecho, Sue. ¿Por dónde empezamos?","ok",{go:"three"}),
   O("Let's make three groups: keep, wash, throw away.","Hagamos tres grupos: guardar, lavar, tirar.","ok",{go:"three"}),
   O("Burn everything.","Quémenlo todo.","rude",{go:"three"})]},
  {id:"three",by:"tyler",easy:[["What do I do with this sock?","¿Qué hago con este calcetín?"],["This sock's standing up by itself. Wash or trash?","Este calcetín se para solo. ¿A lavar o a la basura?"]],ask:["trash","Things that you don't want; garbage.","Trash = basura."],
   nt:"By itself = solo, por sí mismo. Keep (guardar), wash (lavar), throw away (tirar). La regla: ante la duda, tirar.",
   npc:["Okay... this sock can stand up by itself. Keep, wash, or throw away?","A ver... este calcetín se para solo. ¿Guardar, lavar o tirar?"],opts:[
   O("Throw it away. And open the window!","Tíralo. ¡Y abre la ventana!","ok",{go:"find"}),
   O("Wash it... twice. And its friend.","Lávalo... dos veces. Y a su pareja también.","ok",{go:"find"}),
   O("Throw it to me!","¡Aviéntamelo!","bad",{fb:["Careful! Throw it TO me = aviéntamelo. You want: Throw it away!","¡Cuidado! Throw it TO me = aviéntamelo. Quieres decir: Throw it away!"]})]},
  {id:"find",by:"sue",easy:[["My spoons! My blue cup! I looked for them for a year!","¡Mis cucharas! ¡Mi taza azul! ¡Las busqué un año!"],["So THAT'S where my spoons are!","¡CON RAZÓN no había cucharas!"]],ask:["spoon","The thing for eating soup.","Spoon = cuchara."],
   nt:"Look for = buscar; find, found = encontrar. (Aparecen: once cucharas, una taza azul y una carta doblada.)",
   npc:["My spoons! ELEVEN spoons! My blue cup! And what's this? A letter? “For Mom”?","¡Mis cucharas! ¡ONCE cucharas! ¡Mi taza azul! ¿Y esto? ¿Una carta? ¿“Para mamá”?"],opts:[
   O("Tyler, your face is red. What is it?","Tyler, te pusiste como un tomate. ¿Qué es?","ok",{go:"letter"}),
   O("Read it, Sue! ...If Tyler says it's okay.","¡Léela, Sue! ...Si Tyler dice que sí.","ok",{go:"letter"})]},
  {id:"letter",by:"tyler",nt:"Mother's Day = Día de la Madre: en EE. UU., el segundo domingo de mayo. I lost it = la perdí.",
   npc:["It's from Mother's Day. I wrote it, and then I... lost it in here. So I bought you a candle. ...It says that you did everything alone, and that I noticed.","Es del Día de la Madre. La escribí y luego... la perdí aquí. Por eso te compré una vela. ...Dice que hiciste todo sola y que yo me di cuenta."],opts:[
   O("(You look at the ceiling. Everybody looks at the ceiling.)","(Miras al techo. Todos miran al techo.)","ok",{go:"deal"}),
   O("I'm going to wash this sock. Very slowly.","Voy a lavar este calcetín. Muy despacio.","ok",{go:"deal"})]},
  {id:"deal",by:"sue",nt:"Meet in the middle = ceder los dos. Once a week = una vez a la semana. A door = una puerta: también se negocia.",
   npc:["(She dries her eyes with the sock. Mistake.) ...Okay. Let's make a deal. What's fair, honey? You're the referee.","(Se seca los ojos con el calcetín. Error.) ...Bueno. Hagamos un trato. ¿Qué es justo, cariño? Tú eres el árbitro."],opts:[
   O("Tyler cleans every Saturday, and Sue knocks on the door.","Tyler limpia cada sábado y Sue toca la puerta.","ok",{out:"good",re:["Deal! (They shake hands. Then they hug. Then Tyler opens the window. Finally.)","¡Trato hecho! (Se dan la mano. Luego se abrazan. Luego Tyler abre la ventana. Por fin.)"]}),
   O("No food in the room. And the spoons go home today.","Nada de comida en el cuarto. Y las cucharas vuelven a casa hoy.","ok",{out:"good",re:["(Tyler, very serious.) Goodbye, spoons. You were good to me. (Sue puts the letter on the refrigerator.)","(Tyler, muy serio.) Adiós, cucharas. Fueron buenas conmigo. (Sue pone la carta en el refrigerador.)"]}),
   O("I just came to return a plate.","Yo solo vine a devolver un plato.","ok",{out:"fair",re:["Ha! Then sit down, I'll put something on it! NOT pizza.","¡Ja! ¡Entonces siéntate, que le pongo algo encima! Pizza NO."]})]}]}}},

/* 4 ---------- the video game ---------- */
{id:"u_game",lv:2,who:["tyler"],cast:["tyler","sue"],help:1,title:["Just one game","Solo una partida"],
 sum:["Tyler teaches you to play a video game. Learn left, right, jump and “watch out behind you!” Then Sue wants to try.","Tyler te enseña un videojuego. Aprende izquierda, derecha, salta y “¡cuidado atrás!”. Luego Sue quiere probar."],idioms:["beginluck","sportsman"],
 keys:[["What do I do?","¿Qué hago?"],["Whose turn is it?","¿A quién le toca?"],["It's my turn.","Me toca a mí."],["Behind you!","¡Detrás de ti!"],["I'm winning!","¡Voy ganando!"],["Good game!","¡Buen partido!"]],
 make(c){return{task:["You bring Tyler his mail. He's alone, and his friend can't play today. He looks at you, and then at the second controller.","Le traes a Tyler su correo. No hay nadie más, y su amigo hoy no puede jugar. Te mira, y luego mira el segundo control."],turns:[
  {easy:[["Do you want to play with me? It is easy.","¿Quieres jugar conmigo? Es fácil."],["Wanna play? I need a player two.","¿Juegas? Necesito un segundo jugador."]],ask:["controller","The thing in your hands to play video games.","Controller = control, mando."],
   nt:"Wanna = want to (hablado). Play a game, play the guitar, play soccer: PLAY sirve para jugar y tocar.",
   npc:[c.g[0]+" My friend can't play. Do you want to be player two?",c.g[1]+" Mi amigo no puede jugar. ¿Quieres hacer de jugador dos?"],opts:[
   O("Sure! But I've never played. What do I do?","¡Claro! Pero nunca he jugado. ¿Qué hago?","ok",{go:"how"}),
   O("Me? The last game I played had cards.","¿Yo? El último juego que jugué era de cartas.","ok",{go:"how"}),
   O("I want to touch the game.","Quiero tocar el juego.","bad",{fb:["The verb is PLAY: I want to play the game!","El verbo es PLAY: I want to play the game!"]})]},
  {id:"how",easy:[["This makes you walk. A is to jump. B is to throw a tomato.","Con esto caminas. La A es para saltar. La B, para lanzar un tomate."],["Stick to move, A to jump, B for tomatoes.","Palanca para moverte, A para saltar, B para tomates."]],ask:["throw","Send something through the air with your hand.","Throw = lanzar."],
   nt:"Move = moverse; jump = saltar; throw = lanzar; run = correr; hide = esconderse. ¡Un gimnasio de verbos!",
   npc:["Easy. This stick is to move. A is to jump. B is to throw tomatoes. You're the chicken.","Fácil. Esta palanca es para moverte. A es para saltar. B, para lanzar tomates. Tú eres el pollo."],opts:[
   O("I'm the chicken. A to jump, B for tomatoes. Go!","Soy el pollo. A para saltar, B para tomates. ¡Vamos!","ok",{go:"play"}),
   O("Why does a chicken throw tomatoes?","¿Por qué un pollo lanza tomates?","ok",{go:"why"})]},
  {id:"why",nt:"Don't overthink it = no le des tantas vueltas.",
   npc:["...I've played this for three years, and I never asked. Don't overthink it. You're a chicken with a dream.","...Llevo tres años jugando y nunca lo pregunté. No le des vueltas. Eres un pollo con un sueño."],go:"play",opts:[O("A chicken with a dream. I understand. Go!","Un pollo con un sueño. Entiendo. ¡Vamos!")]},
  {id:"play",easy:[["Go right! Jump! There is a man behind you!","¡A la derecha! ¡Salta! ¡Hay alguien detrás de ti!"],["Right! RIGHT! Jump! BEHIND YOU!","¡Derecha! ¡DERECHA! ¡Salta! ¡DETRÁS!"]],ask:["behind","At the back of something.","Behind = detrás de."],
   nt:"Behind you! = ¡detrás de ti! (sin “of”). In front of you = delante de ti (aquí sí lleva “of”).",
   npc:["Go right! Jump! JUMP! The farmer is BEHIND YOU!","¡A la derecha! ¡Salta! ¡SALTA! ¡El granjero está DETRÁS DE TI!"],opts:[
   O("(You press everything. Eleven tomatoes fly.) Did I get him?","(Oprimes todo. Vuelan once tomates.) ¿Le di?","ok",{go:"win"}),
   O("Where? WHERE? Behind the cow?","¿Dónde? ¿DÓNDE? ¿Detrás de la vaca?","ok",{go:"win"}),
   O("He's behind of me!","¡Está detrás de mí!","bad",{fb:["No “of”: He's behind me!","Sin “of”: He's behind me!"]})]},
  {id:"win",easy:[["You won! How? I played this level for a month!","¡Ganaste! ¿Cómo? ¡Yo llevo un mes en este nivel!"],["What?! Beginner's luck!","¡¿Qué?! ¡Suerte de principiante!"]],ask:["beginner","A person who does something for the first time.","Beginner = principiante."],
   nt:"Win, won = ganar; lose, lost = perder. OJO: lose (perder) / loose (flojo). Beginner's luck = suerte de principiante.",
   npc:["(“PLAYER TWO WINS!”) ...No. NO. I've been on this level for a MONTH! That's beginner's luck!","(“¡GANA EL JUGADOR DOS!”) ...No. NO. ¡Llevo un MES en este nivel! ¡Es suerte de principiante!"],opts:[
   O("Are you a sore loser, Tyler?","¿Eres mal perdedor, Tyler?","ok",{go:"mom"}),
   O("The chicken had a dream. Good game!","El pollo tenía un sueño. ¡Buen partido!","ok",{go:"mom"}),
   O("I gained!","¡Gané!","bad",{fb:["Gain is for weight! For games: I won!","¡Gain es para el peso! En los juegos: I won!"]})]},
  {id:"mom",by:"sue",easy:[["What is this noise? Oh, a game! Can I try?","¿Qué es ese ruido? ¡Ah, un juego! ¿Puedo probar?"],["Ooh, chickens! My turn!","¡Uy, pollos! ¡Me toca!"]],ask:["turn","My turn = now I play.","Turn = turno."],
   nt:"It's my turn = me toca. Whose turn is it? = ¿a quién le toca? Take turns = turnarse.",
   npc:["(Sue comes in with a towel on her head.) What's all this shouting? ...Is that a CHICKEN? Give me that. Whose turn is it?","(Entra Sue con una toalla en la cabeza.) ¿Qué son esos gritos? ...¿Eso es un POLLO? Dame eso. ¿A quién le toca?"],opts:[
   O("It's your turn, Sue! Here, take the chicken.","¡Te toca, Sue! Toma, llévate el pollo.","ok",{go:"end"}),
   O("Tyler, let your mom play.","Tyler, deja jugar a tu mamá.","ok",{go:"end"})]},
  {id:"end",by:"tyler",nt:"(Sue pasa cuatro niveles en tres minutos. Sin mirar los botones.) World record = récord mundial.",
   npc:["(Four levels. Three minutes. She doesn't look at her hands.) Mom?! HOW?","(Cuatro niveles. Tres minutos. No se mira las manos.) ¡¿Mamá?! ¿CÓMO?"],opts:[
   O("Sue, where did you learn that?!","Sue, ¡¿dónde aprendiste eso?!","ok",{out:"good",re:["(Sue, blowing on her nails.) Summer of 1989, honey. The arcade on Third Street. They called me “The Queen.” Who's next?","(Sue, soplándose las uñas.) Verano de 1989, cariño. Las maquinitas de la calle Tercera. Me decían “La Reina”. ¿Quién sigue?"]}),
   O("The apple doesn't fall far from the tree!","¡De tal palo, tal astilla!","ok",{out:"good",re:["(They play until midnight. Tyler loses nine times. He has never been so happy.)","(Juegan hasta la medianoche. Tyler pierde nueve veces. Nunca ha estado tan contento.)"]}),
   O("I'm going to retire. Undefeated.","Me retiro. Sin una sola derrota.","ok",{out:"fair",re:["You can't leave! I need a rematch! ...PLAYER TWO! COME BACK!","¡No te puedes ir! ¡Quiero la revancha! ...¡JUGADOR DOS! ¡REGRESA!"]})]}]}}},

/* 5 ---------- the bad grade ---------- */
{id:"u_grade",lv:2,who:["tyler"],cast:["tyler","sue"],help:1,title:["The bad grade","La mala nota"],
 sum:["Tyler failed math, and his mom doesn't know. Listen to him, give him advice, and be there when he tells her.","Tyler reprobó matemáticas y su mamá no lo sabe. Escúchalo, dale un consejo y acompáñalo cuando se lo diga."],idioms:["dropball","newleaf"],
 keys:[["I failed the class.","Reprobé la clase."],["What happened?","¿Qué pasó?"],["You should tell her.","Deberías decírselo."],["If I were you, I would...","Yo en tu lugar..."],["What's your plan?","¿Cuál es tu plan?"],["I'm here if you need me.","Aquí estoy si me necesitas."]],
 make(c){return{task:["Tyler is sitting on the steps in front of his house. His pizza bag is next to him, but he isn't working. Something is wrong.","Tyler está en los escalones de su casa. Tiene al lado la bolsa de las pizzas, pero no está trabajando. Algo pasa."],turns:[
  {easy:[["Can I ask you something? Do not tell my mom.","¿Te puedo preguntar algo? No le digas a mi mamá."],["Can I tell you something? Mom can't know.","¿Te cuento algo? Que no se entere mi mamá."]],ask:["promise","Say that you will really do something.","Promise = prometer."],
   nt:"No prometas a ciegas. Útil: “I won't tell her, but I think that you should.” (Yo no le digo, pero deberías tú.)",
   npc:["Hey. Can I tell you something? You have to promise not to tell my mom.","Hola. ¿Te cuento algo? Tienes que prometer que no le dices a mi mamá."],opts:[
   O("What happened, Tyler?","¿Qué pasó, Tyler?","ok",{go:"fail"}),
   O("Is it dangerous? If it isn't, I promise.","¿Es peligroso? Si no, prometido.","ok",{go:"fail"}),
   O("I'll tell her right now!","¡Ahora mismo se lo digo!","rude",{go:"fail"})]},
  {id:"fail",easy:[["I failed math. I must take the class again. It costs $400.","Reprobé matemáticas. Tengo que repetir la clase. Cuesta $400."],["I flunked math. It's four hundred bucks to retake.","Troné en matemáticas. Son cuatrocientos dólares por repetir."]],ask:["fail","Not pass a test or a class.","Fail = reprobar (y también fallar)."],
   nt:"Fail a class = reprobar; pass = aprobar. Notas de EE. UU.: A, B, C, D, F (la E no existe). Grade = nota y también grado.",
   npc:["I failed math. An F. I have to take it again, and it costs four hundred dollars. She paid for it with haircuts. HAIRCUTS.","Reprobé matemáticas. Una F. Tengo que repetirla y cuesta cuatrocientos dólares. Ella la pagó cortando pelo. CORTANDO PELO."],opts:[
   O("I'm sorry. Was it very difficult?","Lo siento. ¿Era muy difícil?","ok",{go:"why"}),
   O("That's heavy. How did it happen?","Qué pesado. ¿Cómo pasó?","ok",{go:"why"}),
   O("You lost the class? Where did you see it last?","¿Perdiste la clase? ¿Dónde la viste la última vez?","bad",{fb:["In English, you FAIL a class (you don't lose it). Ask: How did it happen?","En inglés es FAIL a class, no “lose”. Pregunta: How did it happen?"]})]},
  {id:"why",easy:[["I worked every night, and I did not go to class. It was my fault.","Trabajé todas las noches y no fui a clase. Fue mi culpa."],["I skipped class to deliver food. I dropped the ball.","Falté a clase por repartir comida. La regué."]],ask:["drop the ball","Make a mistake because you weren't careful.","Drop the ball = fallar, regarla."],
   nt:"Drop the ball = fallar por descuido (literal: soltar la pelota). My fault = mi culpa.",
   npc:["I was delivering food until two in the morning, and I slept in class. Then I stopped going. I dropped the ball.","Repartía comida hasta las dos de la mañana y me dormía en clase. Luego dejé de ir. La regué."],opts:[
   O("You were tired. Why were you working so much?","No dabas más. ¿Por qué trabajabas tanto?","ok",{go:"secret"}),
   O("Okay. You dropped it. Now we pick it up.","Bueno. Se te cayó. Ahora la recogemos.","ok",{go:"adv"})]},
  {id:"secret",nt:"Pay off = terminar de pagar. Behind her back = a sus espaldas. Tyler ayudaba en secreto.",
   npc:["...The salon had a bad winter. I saw the bills on the table. I put money in her purse, and she thinks that she's bad at counting.","...El salón tuvo un mal invierno. Vi las cuentas en la mesa. Le metía dinero en el bolso, y ella cree que cuenta mal."],go:"adv",opts:[O("Oh, Tyler. She needs to know that part, too.","Ay, Tyler. Esa parte también la tiene que saber.")]},
  {id:"adv",easy:[["What can I do? What would you do?","¿Qué puedo hacer? ¿Tú qué harías?"],["So what do I do?","¿Y qué hago?"]],ask:["if I were you","In your place.","If I were you = yo en tu lugar."],
   nt:"If I WERE you (no “was”, en lo formal), I would... = yo en tu lugar, haría... Es la frase de oro para dar consejos.",
   npc:["What would you do?","¿Tú qué harías?"],opts:[
   O("If I were you, I would tell her today. With a plan.","Yo en tu lugar se lo diría hoy. Con un plan.","ok",{go:"plan"}),
   O("You should tell her before the letter arrives.","Deberías decírselo antes de que llegue la carta.","ok",{go:"plan"}),
   O("If I would be you, I will run.","Si yo fuera tú, correría.","bad",{fb:["If I were you, I would... And don't run! Say: If I were you, I would tell her today. With a plan.","If I were you, I would... ¡Y no corras! Di: If I were you, I would tell her today. With a plan."]})]},
  {id:"plan",nt:"Tutor = profesor particular; tutoring center = centro de tutorías (gratis en casi todos los colleges).",
   npc:["A plan. Okay. I could work only weekends. And... I don't understand fractions. There. I said it.","Un plan. Bueno. Podría trabajar solo fines de semana. Y... no entiendo las fracciones. Ya. Lo dije."],opts:[
   O("Henry was a math teacher for thirty-five years. He lives for fractions!","Henry fue maestro de matemáticas treinta y cinco años. ¡Vive para las fracciones!","ok",{go:"tell"}),
   O("Your college has free tutors. Did you ask?","Tu college tiene tutores gratis. ¿Preguntaste?","ok",{go:"tell"})]},
  {id:"tell",by:"sue",easy:[["Hi! Why are you both so serious? What happened?","¡Hola! ¿Por qué tan serios? ¿Qué pasó?"],["Uh-oh. Who died?","Uy. ¿Quién se murió?"]],ask:["serious","Not smiling, thinking of important things.","Serious = serio."],
   nt:"(Sue llega del trabajo. Tyler te mira.) You've got this = tú puedes. Una palabra tuya y se atreve.",
   npc:["(Sue arrives with two bags.) Hi, you two! ...Uh-oh. I know that face. Tyler?","(Llega Sue con dos bolsas.) ¡Hola! ...Uy. Esa cara la conozco. ¿Tyler?"],opts:[
   O("(To Tyler) You've got this. I'm right here.","(A Tyler) Tú puedes. Aquí estoy.","ok",{go:"end"}),
   O("I'll carry the bags, Sue. Tyler wants to tell you something.","Yo llevo las bolsas, Sue. Tyler te quiere decir algo.","ok",{go:"end"})]},
  {id:"end",by:"sue",nt:"Turn over a new leaf = empezar de nuevo (leaf = hoja de libro). Grounded = castigado sin salir.",
   npc:["(He tells her everything. The F, the money, the purse. Silence.) ...I thought that I was losing my mind! Eleven times I counted that money! (She hugs him. Hard.) You're grounded. And I love you. And no more secrets.","(Se lo cuenta todo. La F, el dinero, el bolso. Silencio.) ...¡Creí que me volvía loca! ¡Once veces conté ese dinero! (Lo abraza. Fuerte.) Estás castigado. Y te quiero. Y no más secretos."],opts:[
   O("Tomorrow he turns over a new leaf. With fractions!","Mañana empieza de nuevo. ¡Con fracciones!","ok",{out:"good",re:["(From the street.) DID SOMEBODY SAY FRACTIONS? (It's Henry. He's already running. Slowly.)","(Desde la calle.) ¿ALGUIEN DIJO FRACCIONES? (Es Henry. Ya viene corriendo. Despacito.)"]}),
   O("How much is half of a pizza plus a quarter of a pizza?","¿Cuánto es media pizza más un cuarto de pizza?","ok",{out:"good",re:["(Tyler thinks.) ...Three quarters. THREE QUARTERS! Why didn't the book have PIZZA?!","(Tyler piensa.) ...Tres cuartos. ¡TRES CUARTOS! ¿Por qué el libro no tenía PIZZA?"]}),
   O("I should go. This is a family moment.","Mejor me voy. Es un momento de familia.","ok",{out:"fair",re:["You ARE family, honey. Sit down. There's chicken. ...Tyler, HALF of the chicken is for our neighbor.","TÚ eres familia, cariño. Siéntate. Hay pollo. ...Tyler, la MITAD del pollo es para la visita."]})]}]}}},
/* 6 ---------- the wrong delivery ---------- */
{id:"u_deliv",lv:2,who:["tyler"],cast:["tyler"],help:1,title:["This isn't my order","Este no es mi pedido"],
 sum:["You ordered a pizza. Tyler brings you eleven sushi rolls, forty minutes late. Fix it on the phone, politely.","Pediste una pizza. Tyler te trae once rollos de sushi con cuarenta minutos de retraso. Arréglenlo por teléfono, con educación."],idioms:["cucumber","runlate"],
 keys:[["This isn't what I ordered.","Esto no es lo que pedí."],["I ordered a large pizza.","Pedí una pizza grande."],["There's something missing.","Falta algo."],["Can I get a refund?","¿Me devuelven el dinero?"],["How long will it take?","¿Cuánto va a tardar?"],["Here's your tip.","Aquí está tu propina."]],
 make(c){return{task:["You're very hungry. You ordered one large pizza at 7:00. It's 7:55. Somebody knocks on the door. It's Tyler, all wet.","Tienes muchísima hambre. Pediste una pizza grande a las 7:00. Son las 7:55. Tocan la puerta. Es Tyler, hecho una sopa."],turns:[
  {easy:[["I am sorry that I am late. Here is your food.","Perdón por llegar tarde. Aquí está tu comida."],["Sorry, I'm running SO late!","¡Perdón, voy tardísimo!"]],ask:["running late","Arriving later than the plan.","Running late = ir con retraso."],
   nt:"I'm running late = voy con retraso (nadie corre, solo el reloj). Delivery = entrega a domicilio.",
   npc:["Food's here! Sorry, I'm running late. It rained, a road was closed, and a goose looked at me.","¡Llegó la comida! Perdón, voy con retraso. Llovió, había una calle cerrada y me miró un ganso."],opts:[
   O("Don't worry, Tyler. Come in, you're wet!","No te preocupes, Tyler. ¡Pasa, que te mojaste!","ok",{go:"open"}),
   O("A goose? Are you okay?","¿Un ganso? ¿Estás bien?","ok",{go:"goose"}),
   O("One hour! My stomach is crying!","¡Una hora! ¡Mi estómago está llorando!","ok",{go:"open"})]},
  {id:"goose",nt:"One goose, two geese (como foot, feet). Los gansos en EE. UU. son famosos por su mal genio. ¡Es en serio!",
   npc:["I am now. We had a moment. He won. Here's your bag.","Ahora sí. Tuvimos un momento. Ganó él. Aquí está tu bolsa."],go:"open",opts:[O("Never fight a goose. Let's see... wait. This isn't pizza.","Nunca pelees con un ganso. A ver... espera. Esto no es pizza.")]},
  {id:"open",easy:[["Is everything correct in the bag?","¿Está todo bien en la bolsa?"],["All good in there?","¿Todo bien ahí?"]],ask:["order","The food that you asked for.","Order = pedido; to order = pedir."],
   nt:"This isn't what I ordered = no es lo que pedí. (Abres la bolsa: once rollos de sushi y un solo palillo.)",
   npc:["Check the bag, please. The restaurant was crazy tonight.","Revisa la bolsa, por favor. El restaurante estaba de locos hoy."],opts:[
   O("This isn't what I ordered. I ordered a large pizza.","Esto no es lo que pedí. Pedí una pizza grande.","ok",{go:"calm"}),
   O("Tyler... why is my pizza a fish?","Tyler... ¿por qué mi pizza es un pescado?","ok",{go:"calm"}),
   O("This is not that I asked.","Esto no es lo que pedí.","bad",{fb:["“Lo que” = WHAT: This isn't WHAT I ordered.","“Lo que” = WHAT: This isn't WHAT I ordered."]})]},
  {id:"calm",easy:[["Oh no! I changed two bags! Another person has your pizza!","¡Ay, no! ¡Cambié dos bolsas! ¡Otra persona tiene tu pizza!"],["Oh no, oh no. I mixed up the bags!","Ay, no, ay, no. ¡Confundí las bolsas!"]],ask:["mix up","Take one thing for another by mistake.","Mix up = confundir."],
   nt:"Cool as a cucumber = fresco como una lechuga (en inglés es un pepino). Bad review = mala reseña.",
   npc:["Oh no. OH NO. I mixed up the bags! One more bad review and they take me off the app! What do I do? How are you so CALM?","Ay, no. ¡AY, NO! ¡Confundí las bolsas! ¡Una mala reseña más y me sacan de la aplicación! ¿Qué hago? ¿Cómo tienes tanta CALMA?"],opts:[
   O("Cool as a cucumber, Tyler. Who ordered the sushi?","Fresco como una lechuga, Tyler. ¿Quién pidió el sushi?","ok",{go:"who"}),
   O("Breathe. It's only fish. Let's call them.","Respira. Solo es pescado. Vamos a llamarles.","ok",{go:"who"}),
   O("I'm fresh like a lettuce.","Estoy fresco como una lechuga.","bad",{fb:["In English it's a different vegetable: Cool as a cucumber!","En inglés es otra verdura: Cool as a cucumber!"]})]},
  {id:"who",easy:[["The paper says “Frank.” He lives on Oak Street. Can you call him?","El papel dice “Frank”. Vive en la calle Oak. ¿Puedes llamarle tú?"],["Ticket says Frank K. ...THE Frank?!","El ticket dice Frank K. ...¿¡ESE Frank?!"]],ask:["ticket","The paper with the order.","Ticket = la nota del pedido."],
   nt:"He shouts = él grita. Pick up = contestar el teléfono. Preséntate: Hi, Frank, it's me, from the warehouse. / your neighbor.",
   npc:["It says “Frank K.” The one from the warehouse! He SHOUTS! Please, you call him.","Dice “Frank K.”. ¡El del almacén! ¡Ese GRITA! Por favor, llámale tú."],opts:[
   O("Hello, Frank? I have your sushi. Do you have my pizza?","¿Hola, Frank? Tengo tu sushi. ¿Tú tienes mi pizza?","ok",{go:"frank"}),
   O("Hi, Frank. There was a mix-up with the food.","Hola, Frank. Hubo una confusión con la comida.","ok",{go:"frank"})]},
  {id:"frank",nt:"(Voz de Frank en el teléfono, a diez metros del oído.) Half = la mitad. Slice = rebanada.",
   npc:["(You hear the phone from the kitchen: “PIZZA? WHAT PIZZA? ...OH. THIS PIZZA. IT WAS VERY GOOD.”) ...He ate it.","(El teléfono se oye hasta la cocina: “¿PIZZA? ¿CUÁL PIZZA? ...AH. ESTA PIZZA. ESTABA MUY BUENA”.) ...Se la comió."],opts:[
   O("Then I'll eat the sushi. Can I get a refund?","Entonces me como el sushi. ¿Me devuelven el dinero?","ok",{go:"app"}),
   O("Eleven rolls and one stick? Tyler, sit down. We'll share.","¿Once rollos y un palillo? Tyler, siéntate. Compartimos.","ok",{go:"app"})]},
  {id:"app",nt:"Refund = devolución del dinero; en la aplicación: Help > Wrong order. Tyler: la foto primero, comer después.",
   npc:["Okay. Open the app, press “Help,” and “Wrong order.” Take a picture first. ...Then they ask how the driver was. (He looks at his shoes.)","Bueno. Abre la aplicación, oprime “Ayuda” y “Pedido equivocado”. Primero toma una foto. ...Luego preguntan cómo estuvo el repartidor. (Se mira los zapatos.)"],opts:[
   O("Five stars. “He fought a goose for my dinner.”","Cinco estrellas. “Peleó con un ganso por mi cena”.","ok",{out:"good",re:["(He reads it three times.) ...I'm going to print this. (The review has four thousand likes. The goose has a fan club.)","(La lee tres veces.) ...Voy a imprimir esto. (La reseña tiene cuatro mil “me gusta”. El ganso tiene club de fans.)"]}),
   O("Five stars! And here's your tip. Buy an umbrella.","¡Cinco estrellas! Y aquí está tu propina. Cómprate un paraguas.","ok",{out:"good",re:["Thank you! I'll buy TWO. One for the goose. Maybe he was just wet.","¡Gracias! Compro DOS. Uno para el ganso. Quizás solo tenía frío."]}),
   O("Three stars. One for each hour... almost.","Tres estrellas. Una por hora... casi.","ok",{out:"fair",re:["That's fair. Honest, but fair. ...Are you going to eat that last roll?","Es justo. Duele, pero es justo. ...¿Te vas a comer ese último rollo?"]})]}]}}},

/* 7 ---------- meeting her parents ---------- */
{id:"u_meet",lv:2,who:["tyler"],cast:["tyler","sue"],help:1,title:["Dinner with her parents","Cena con los papás de ella"],
 sum:["Tonight Tyler meets his girlfriend's parents. He's wearing a tie as a belt. Practice the conversation with him.","Hoy Tyler conoce a los papás de su novia. Trae una corbata de cinturón. Practica la conversación con él."],idioms:["playear","beyourself"],
 keys:[["Nice to meet you, sir.","Mucho gusto, señor."],["Thank you for having me.","Gracias por invitarme."],["What do you do?","¿A qué se dedica?"],["Everything is delicious.","Todo está delicioso."],["What should I bring?","¿Qué debo llevar?"],["Don't be so hard on yourself.","No te juzgues tanto."]],
 make(c){return{task:["It's 5:30. The dinner is at 7:00. Tyler opens the door with wet hair and three shirts in his hand.","Son las 5:30. La cena es a las 7:00. Tyler abre la puerta con el pelo mojado y tres camisas en la mano."],turns:[
  {easy:[["Help! I will meet her parents today! Which shirt is the best?","¡Ayuda! ¡Hoy conozco a sus papás! ¿Cuál camisa es mejor?"],["HELP. Her parents. Tonight. Which shirt?","AYUDA. Sus papás. Hoy. ¿Cuál camisa?"]],ask:["shirt","Clothes for the top of your body, with buttons.","Shirt = camisa."],
   nt:"Shirt = camisa (cuida la “r”). Tie = corbata; belt = cinturón. ¡La corbata va en el cuello!",
   npc:["You're here! Thank goodness! I'm meeting her PARENTS! Which shirt? The dinosaur, the other dinosaur, or the blue one?","¡Llegaste! ¡Menos mal! ¡Voy a conocer a sus PAPÁS! ¿Cuál camisa? ¿La del dinosaurio, la del otro dinosaurio o la azul?"],opts:[
   O("The blue one. And, Tyler... the tie goes on your neck.","La azul. Y, Tyler... la corbata va en el cuello.","ok",{go:"bring"}),
   O("The blue one! What should you bring them?","¡La azul! ¿Qué les vas a llevar?","ok",{go:"bring"})]},
  {id:"bring",easy:[["Do I have to take a present? I have a bag of chips.","¿Tengo que llevar un regalo? Tengo una bolsa de papitas."],["I should bring something? I've got chips. Open ones.","¿Hay que llevar algo? Tengo papitas. Abiertas."]],ask:["bring","Take something to the place where you go.","Bring = llevar, traer."],
   nt:"A una cena se llevan flores, postre o vino. Tyler tiene 19: ¡nada de vino! Hasta los 21 no se puede comprar.",
   npc:["Bring? I have to bring something? I have... half a bag of chips.","¿Llevar? ¿Hay que llevar algo? Tengo... media bolsa de papitas."],opts:[
   O("Flowers for the house, or a dessert.","Flores para la casa o un postre.","ok",{go:"prac"}),
   O("Bet has beautiful roses. Ask her!","Bet tiene unas rosas preciosas. ¡Pídele!","ok",{go:"prac"}),
   O("Bring a wine!","¡Lleva un vino!","bad",{fb:["He's nineteen! In the US you must be 21. Say: Flowers for the house, or a dessert.","¡Tiene diecinueve! En EE. UU. hay que tener 21. Di: Flowers for the house, or a dessert."]})]},
  {id:"prac",easy:[["Let us practice. You are her father. Hello, sir.","Practiquemos. Tú eres el papá. Hola, señor."],["Practice! You're her dad. Go!","¡Practiquemos! Tú eres el papá. ¡Va!"]],ask:["practice","Do something many times to be better.","Practice = practicar."],
   nt:"What do you do? = ¿a qué se dedica? (no “¿qué haces?”). La pregunta que SIEMPRE hace un papá.",
   npc:["Practice with me. You're her dad. (He knocks on the open door.) Hello, sir. Nice to eat you. MEET you! MEET!","Practica conmigo. Tú eres su papá. (Toca en la puerta abierta.) Hola, señor. Un gusto comerlo. ¡CONOCERLO! ¡CONOCERLO!"],opts:[
   O("(Deep voice) So, young man. What do you do?","(Voz grave) Y dígame, joven. ¿A qué se dedica?","ok",{go:"do"}),
   O("(Deep voice) Nice to meet you, too. Do you like fish?","(Voz grave) Igualmente. ¿Le gusta el pescado?","ok",{go:"fish"})]},
  {id:"fish",nt:"Allergic to = alérgico a. Si no te gusta algo: “Just a little, please” y elogia el resto.",
   npc:["I LOVE fish! ...I hate fish. What if there's fish?","¡Me ENCANTA el pescado! ...Odio el pescado. ¿Y si hay pescado?"],go:"do",opts:[O("“Just a little, please,” and eat a lot of salad. Next question: what do you do?","“Solo un poquito, por favor”, y come mucha ensalada. Siguiente: ¿a qué se dedica?")]},
  {id:"do",easy:[["I am a student. I study computers. I also work.","Soy estudiante. Estudio computación. También trabajo."],["Uh... I, like, deliver pizza? And stuff?","Eh... ¿reparto pizza y así?"]],ask:["deliver","Take things to people's houses.","Deliver = repartir."],
   nt:"Presúmelo bien: “I study computer science, and I work to pay for college”. ¡Es verdad y suena excelente!",
   npc:["I, like... deliver pizza. And stuff. ...That's terrible, isn't it?","Yo, eh... reparto pizza. Y así. ...Suena horrible, ¿verdad?"],opts:[
   O("Say: “I study computers, and I work to pay for college.”","Di: “Estudio computación y trabajo para pagar mis estudios”.","ok",{go:"ear"}),
   O("Don't be so hard on yourself! You help your mom, too.","¡No te juzgues tanto! También ayudas a tu mamá.","ok",{go:"ear"}),
   O("Tell him that you are a millionaire.","Dile que eres millonario.","bad",{fb:["He's going to see your car! Tell the truth, but well: “I study computers, and I work to pay for college.”","¡Va a ver tu carro! La verdad, pero bien dicha: “I study computers, and I work to pay for college.”"]})]},
  {id:"ear",easy:[["What if they ask me a question that we did not practice?","¿Y si me preguntan algo que no practicamos?"],["What if there's a curveball?","¿Y si me salen con otra cosa?"]],ask:["play it by ear","Decide in the moment, without a plan.","Play it by ear = improvisar."],
   nt:"Play it by ear = improvisar (como quien toca música de oído). Los silencios se llenan con preguntas.",
   npc:["That's good! That's REALLY good. But what if they ask something different? What if there's a dog? What if I sneeze?","¡Eso está bien! ¡MUY bien! ¿Pero y si preguntan otra cosa? ¿Y si hay un perro? ¿Y si estornudo?"],opts:[
   O("Then you play it by ear. And ask them questions.","Entonces improvisas. Y tú les haces preguntas.","ok",{go:"sue"}),
   O("Just be yourself, Tyler. She chose you.","Sé tú mismo, Tyler. Ella te eligió a ti.","ok",{go:"sue"})]},
  {id:"sue",by:"sue",easy:[["Come here. I will fix your hair. You are so handsome!","Ven. Te arreglo el pelo. ¡Qué guapo estás!"],["Look at my baby! Hold still!","¡Mira a mi bebé! ¡Quieto!"]],ask:["handsome","Good-looking (for a man).","Handsome = guapo."],
   nt:"Handsome = guapo (¡nada que ver con hand!). Baby = bebé: las mamás no conocen otra edad.",
   npc:["(Sue, with a comb, crying.) Look at him! Five minutes ago he was eating crayons! (Snip, snip.) Honey, do we tell him about the tie?","(Sue, con un peine, llorando.) ¡Míralo! ¡Hace cinco minutos se comía los crayones! (Tris, tras.) Cariño, ¿le decimos lo de la corbata?"],opts:[
   O("He knows. Let him choose. It's his night.","Ya lo sabe. Que él elija. Es su noche.","ok",{go:"end"}),
   O("No tie, Tyler. The blue shirt is enough.","Sin corbata, Tyler. Con la camisa azul basta.","ok",{go:"end"})]},
  {id:"end",by:"tyler",nt:"(10:30 de la noche. Tyler regresa. Tiene pelo de perro en toda la camisa azul.) They loved me = les caí muy bien.",
   npc:["(10:30 p.m. There's dog hair all over the blue shirt.) There WAS a dog! There WAS fish! And her dad's computer said that he had forty-seven viruses!","(10:30 p. m. Hay pelo de perro en toda la camisa azul.) ¡Había perro! ¡HABÍA pescado! ¡Y la computadora del papá decía que tenía cuarenta y siete virus!"],opts:[
   O("And you pulled the plug!","¡Y tú la desenchufaste!","ok",{out:"good",re:["In TEN SECONDS! He called me “son”! ...He also said that next time I can bring the dinosaur shirt. He has the same one!","¡En DIEZ SEGUNDOS! ¡Me dijo “hijo”! ...También dijo que la próxima puedo llevar la camisa del dinosaurio. ¡Él tiene la misma!"]}),
   O("So you were yourself, and it worked.","O sea que fuiste tú mismo y funcionó.","ok",{out:"good",re:["Yeah. (He thinks.) Huh. Nobody tells you that it's that easy. ...I'm hungry. I only ate salad.","Sí. (Piensa.) Mmm. Nadie te dice que es así de fácil. ...Tengo hambre. Solo comí ensalada."]}),
   O("It's 10:30. I was sleeping, Tyler.","Son las 10:30. Yo dormía, Tyler.","ok",{out:"fair",re:["Oh! Sorry! Sorry! ...THEY LIKED ME! (Two windows open on the street. Three people clap.)","¡Uy! ¡Perdón! ¡Perdón! ...¡LES CAÍ BIEN! (Se abren dos ventanas en la calle. Aplauden tres personas.)"]})]}]}}},

/* 8 ---------- smoke in the kitchen ---------- */
{id:"u_smoke",lv:2,who:["sue"],cast:["sue","tyler"],help:1,title:["Smoke in the kitchen","Humo en la cocina"],
 sum:["The smoke alarm is screaming at Sue's house. Learn what to do, what NEVER to do, and order Chinese food.","La alarma de humo grita en casa de Sue. Aprende qué hacer, qué no hacer NUNCA, y pide comida china."],idioms:["fryingpan","falsealarm"],
 keys:[["Turn off the stove!","¡Apaga la estufa!"],["Put a lid on it!","¡Ponle una tapa!"],["Don't use water!","¡No uses agua!"],["Open the windows.","Abre las ventanas."],["Get out of the house.","Salgan de la casa."],["Call 911.","Llama al 911."]],
 make(c){return{task:["You smell something burning, and it's not your house. BEEP! BEEP! BEEP! You run to Sue's door.","Huele a quemado y no es en tu casa. ¡PIP! ¡PIP! ¡PIP! Corres a la puerta de Sue."],turns:[
  {easy:[["Help! There is a fire in the pan!","¡Ayuda! ¡Hay fuego en la sartén!"],["The pan's on fire!","¡Se me prendió la sartén!"]],ask:["pan","The metal thing for frying eggs.","Pan = sartén (¡no pan de comer!)."],
   nt:"OJO: pan = SARTÉN; bread = pan. Fire = fuego, incendio. Smoke = humo. On fire = en llamas.",
   npc:["(BEEP! BEEP!) HONEY! The pan is on fire! I was only answering ONE message!","(¡PIP! ¡PIP!) ¡CARIÑO! ¡Se prendió la sartén! ¡Solo contesté UN mensaje!"],opts:[
   O("Turn off the stove!","¡Apaga la estufa!","ok",{go:"water"}),
   O("Is anybody hurt? Turn off the heat!","¿Alguien se lastimó? ¡Apaga el fuego de la estufa!","ok",{go:"water"}),
   O("The bread is on fire?","¿El pan está en llamas?","bad",{fb:["False friend! Pan = sartén; bread = pan. Quick: Turn off the stove!","¡Falso amigo! Pan = sartén. Rápido: Turn off the stove!"]})]},
  {id:"water",by:"tyler",easy:[["I have water! I will throw it on the fire!","¡Tengo agua! ¡La echo al fuego!"],["I got water!","¡Traigo agua!"]],ask:["oil","The yellow liquid for frying.","Oil = aceite."],
   nt:"¡NUNCA agua en aceite caliente! Explota. Se tapa con una tapa de metal y se deja quieto. Tampoco lo muevas.",
   npc:["(Tyler runs in with a bucket.) I GOT WATER!","(Tyler entra corriendo con una cubeta.) ¡TRAIGO AGUA!"],opts:[
   O("NO! Don't use water! It's oil!","¡NO! ¡No uses agua! ¡Es aceite!","ok",{go:"lid"}),
   O("STOP, Tyler! Water makes it worse!","¡ALTO, Tyler! ¡El agua lo empeora!","ok",{go:"lid"}),
   O("Good idea! Throw it!","¡Buena idea! ¡Échala!","bad",{fb:["NEVER! Water on hot oil explodes. Shout: Don't use water! It's oil!","¡NUNCA! El agua en aceite caliente explota. Grita: Don't use water! It's oil!"]})]},
  {id:"lid",by:"sue",easy:[["Then what do I do?","¿Entonces qué hago?"],["Then WHAT?","¿Entonces QUÉ?"]],ask:["lid","The cover of a pot or pan.","Lid = tapa."],
   nt:"Put a lid on it = ponle una tapa (sin oxígeno no hay fuego). También se dice en broma: “¡cállate!”. Baking soda = bicarbonato.",
   npc:["Then what do we DO?","¿Y entonces qué HACEMOS?"],opts:[
   O("Put a lid on it! A metal one! And don't move the pan.","¡Ponle una tapa! ¡De metal! Y no muevas la sartén.","ok",{go:"out"}),
   O("Cover it! No air, no fire!","¡Tápala! ¡Sin aire no hay fuego!","ok",{go:"out"})]},
  {id:"out",by:"sue",easy:[["The fire is gone. But there is a lot of smoke!","Ya no hay fuego. ¡Pero hay mucho humo!"],["It's out! Ugh, the smoke!","¡Se apagó! ¡Uf, el humo!"]],ask:["go out","The fire goes out = there's no more fire.","Go out = apagarse (y también salir)."],
   nt:"The fire went out = se apagó. Si el fuego crece: todos afuera, cerrar la puerta, y 911 desde la calle. Nunca regresar.",
   npc:["(CLANG! The lid. Silence. One small “pfff.”) ...It's out. It's OUT! But look at this smoke!","(¡CLANG! La tapa. Silencio. Un “pfff” chiquito.) ...Se apagó. ¡Se APAGÓ! ¡Pero mira qué humo!"],opts:[
   O("Open the windows. And everybody, outside for a minute!","Abre las ventanas. ¡Y todos afuera un minuto!","ok",{go:"beep"}),
   O("Come outside. If it starts again, we call 911.","Vengan afuera. Si empieza otra vez, llamamos al 911.","ok",{go:"beep"})]},
  {id:"beep",by:"tyler",easy:[["Do we call the firefighters?","¿Llamamos a los bomberos?"],["Should we call 911?","¿Llamamos al 911?"]],ask:["false alarm","We thought there was danger, but there wasn't.","False alarm = falsa alarma."],
   nt:"Si ya llamaste por error, NO cuelgues: di “It's okay, the fire is out. Sorry!” o van a venir a revisar.",
   npc:["(On the grass, all black.) Uh... I already called. I pressed the button with my nose. They're asking, “What's your emergency?”","(En el pasto, todo tiznado.) Eh... yo ya llamé. Oprimí el botón con la nariz. Preguntan: “¿Cuál es su emergencia?”"],opts:[
   O("Give me the phone. “Hello! The fire is out, and everybody's fine.”","Dame el teléfono. “¡Hola! El fuego ya se apagó y todos estamos bien”.","ok",{go:"food"}),
   O("Tell them the truth: there was a small fire, and now it's out.","Diles la verdad: hubo un fuego chico y ya se apagó.","ok",{go:"food"}),
   O("Hang up!","¡Cuelga!","bad",{fb:["Never hang up on 911, or they'll think it's serious! Say: “Hello! The fire is out, and everybody's fine.”","¡Nunca le cuelgues al 911! Di: “Hello! The fire is out, and everybody's fine.”"]})]},
  {id:"food",by:"sue",nt:"Out of the frying pan and into the fire = de Guatemala a Guatepeor. ¡Hoy, literal! Eyebrows = cejas.",
   npc:["Out of the frying pan and into the fire! I burned the chicken, and now I have no dinner, no kitchen... Tyler, where are your EYEBROWS?","¡De Guatemala a Guatepeor! Quemé el pollo y ahora no hay cena ni cocina... Tyler, ¿dónde están tus CEJAS?"],opts:[
   O("You can draw new ones, Sue. You're a professional!","Puedes dibujarle unas nuevas, Sue. ¡Eres profesional!","ok",{go:"end"}),
   O("The important thing is that you're all fine.","Lo importante es que nadie se lastimó.","ok",{go:"end"})]},
  {id:"end",by:"sue",nt:"Every kitchen needs a fire extinguisher = toda cocina necesita un extintor. Las pilas de la alarma: cámbialas dos veces al año.",
   npc:["(She laughs until she cries.) You're right. You saved my kitchen, honey! What can I do for you?","(Se ríe hasta llorar.) Tienes razón. ¡Salvaste mi cocina, cariño! ¿Qué puedo hacer por ti?"],opts:[
   O("Let's order Chinese food. And buy a fire extinguisher!","Pidamos comida china. ¡Y compra un extintor!","ok",{out:"good",re:["Deal! Both! ...Tyler, stop looking in the mirror. They'll grow back. (They're not the same height.)","¡Hecho! ¡Las dos cosas! ...Tyler, deja el espejo. Ya te van a crecer. (No quedaron a la misma altura.)"]}),
   O("Promise me: when you cook, no phone.","Prométeme: cuando cocines, sin teléfono.","ok",{out:"good",re:["I promise. (Her phone goes “ding.” Everybody looks at her.) ...I didn't hear anything!","Lo prometo. (Su teléfono hace “ding”. Todos la miran.) ...¡Yo no oí nada!"]}),
   O("Is there any chicken left?","¿Quedó algo de pollo?","ok",{out:"fair",re:["(She opens the lid. It's a small black rock.) ...I'll make you a sandwich. COLD.","(Levanta la tapa. Es una piedrita negra.) ...Te hago un sándwich. FRÍO."]})]}]}}},

/* 9 ---------- Sue's dating app ---------- */
{id:"u_app",lv:2,who:["sue"],cast:["sue"],help:1,title:["Sue is looking for love","Sue busca el amor"],
 sum:["Sue opened a dating app. Help her write her profile, laugh at the bad ones, and stay safe.","Sue abrió una aplicación de citas. Ayúdala a escribir su perfil, ríanse de los malos y que se cuide."],idioms:["plentyfish","samepage"],
 keys:[["What are you looking for?","¿Qué estás buscando?"],["He seems nice.","Parece simpático."],["He's not my type.","No es mi tipo."],["Meet in a public place.","Véanse en un lugar público."],["Never send money.","Nunca mandes dinero."],["Tell me everything!","¡Cuéntamelo todo!"]],
 make(c){return{task:["Sue closes the curtains, looks left and right, and shows you her phone. “Nobody can know about this.” You're the first person she tells.","Sue cierra las cortinas, mira a los lados y te enseña su teléfono. “Que no se entere nadie”. Es la primera vez que ella tiene un secreto."],turns:[
  {easy:[["I want to meet a man. I have not had a date for nine years.","Quiero conocer a alguien. No tengo una cita desde hace nueve años."],["I'm on an APP. Don't laugh!","Estoy en una APLICACIÓN. ¡No te rías!"]],ask:["date","When two people go out to know each other.","Date = cita romántica (y también fecha)."],
   nt:"Date = cita romántica; appointment = cita (médico, banco). “I have a date with my dentist” ¡suena a romance!",
   npc:["I did something crazy. I opened a dating app. Nine years without a date, honey. Don't laugh!","Hice una locura. Abrí una aplicación de citas. Nueve años sin una cita, cariño. ¡No te rías!"],opts:[
   O("I'm not laughing! That's great! What are you looking for?","¡No me río! ¡Qué bueno! ¿Qué estás buscando?","ok",{go:"look"}),
   O("It's about time! Show me!","¡Ya era hora! ¡Enséñame!","ok",{go:"look"}),
   O("I have a date with my dentist, too!","¡Yo también tengo una cita con mi dentista!","bad",{fb:["With a dentist it's an appointment! Say: That's great! What are you looking for?","¡Con el dentista es appointment! Di: That's great! What are you looking for?"]})]},
  {id:"look",easy:[["A man who is kind and makes me laugh. And who has a job.","Un hombre bueno que me haga reír. Y que tenga trabajo."],["Kind. Funny. Employed. In that order.","Bueno. Divertido. Con trabajo. En ese orden."]],ask:["kind","Good to other people.","Kind = amable, bueno (y también “tipo”)."],
   nt:"Kind = amable; kind of = tipo de. Funny = divertido (¡no “fun”!). Look for = buscar.",
   npc:["Somebody kind. Who makes me laugh. Who has a job, and his own teeth. Is that too much?","Alguien bueno. Que me haga reír. Que tenga trabajo y sus propios dientes. ¿Es mucho pedir?"],opts:[
   O("Not at all! Now, what did you write about yourself?","¡Para nada! Y a ver, ¿qué escribiste sobre ti?","ok",{go:"prof"}),
   O("The teeth are important. Read me your profile!","Los dientes son importantes. ¡Léeme tu perfil!","ok",{go:"prof"})]},
  {id:"prof",easy:[["It says: “Woman, 47, tired.” Is it bad?","Dice: “Mujer, 47, sin energía”. ¿Está mal?"],["“Woman. Forty-seven. Tired.” Too honest?","“Mujer. Cuarenta y siete. Sin energía”. ¿Demasiado sincera?"]],ask:["profile","The page about you in an app.","Profile = perfil."],
   nt:"Un perfil bueno muestra, no enlista: “I dance while I cook” dice más que “I'm fun”.",
   npc:["“Woman, 47, tired.” ...I wrote it at midnight. Help me!","“Mujer, 47, sin energía”. ...Lo escribí a medianoche. ¡Ayúdame!"],opts:[
   O("“I own a hair salon, I make great coffee, and I always have news.”","“Tengo un salón de belleza, hago un café buenísimo y siempre tengo noticias”.","ok",{go:"men"}),
   O("“Former queen of the arcade. I dance while I cook.”","“Exreina de las maquinitas. Bailo mientras cocino”.","ok",{go:"men"}),
   O("“I am boring.”","“Soy aburrida”.","bad",{fb:["You're not! Say: “I own a hair salon, I make great coffee, and I always have news.”","¡Claro que no! Di: “I own a hair salon, I make great coffee, and I always have news.”"]})]},
  {id:"men",easy:[["Look at this man. He has a photo with a big fish.","Mira a este hombre. Tiene una foto con un pez enorme."],["Fish guy. Fish guy. Another fish guy!","Uno con pez. Otro con pez. ¡Otro con pez!"]],ask:["type","The kind of person that you like.","My type = mi tipo."],
   nt:"There are plenty of fish in the sea = hay muchos peces en el mar. (En las aplicaciones, literal: ¡todos posan con uno!)",
   npc:["Look. This one has a fish. This one, too. Why do they ALL have a fish? This one IS the fish.","Mira. Este tiene un pez. Este también. ¿Por qué TODOS tienen un pez? Este ES el pez."],opts:[
   O("Well, there are plenty of fish in the sea!","Bueno, ¡hay muchos peces en el mar!","ok",{go:"scam"}),
   O("He's not your type. Next!","No es tu tipo. ¡Siguiente!","ok",{go:"scam"})]},
  {id:"scam",easy:[["This man is a doctor on a ship. He loves me. He needs $500.","Este es doctor en un barco. Me ama. Necesita $500."],["Ooh! A ship doctor! He just needs a little help...","¡Uy! ¡Un doctor de barco! Solo necesita una ayudita..."]],ask:["seem","Look like, appear.","Seem = parecer."],
   nt:"Estafa romántica (romance scam): guapísimo, lejos, te ama en tres días, no puede hacer videollamada... y pide dinero.",
   npc:["But THIS one! A doctor! On a ship! He says he loves me! We've talked for three days. He only needs five hundred dollars for his ticket...","¡Pero ESTE! ¡Un doctor! ¡En un barco! ¡Dice que me ama! Llevamos tres días hablando. Solo necesita quinientos dólares para el boleto..."],opts:[
   O("Sue. Never send money. It's a scam.","Sue. Nunca mandes dinero. Es una estafa.","ok",{go:"harold"}),
   O("Ask him for a video call. You'll see, he can't.","Pídele una videollamada. Vas a ver que no puede.","ok",{go:"harold"}),
   O("How romantic! Send it!","¡Qué romántico! ¡Mándaselo!","bad",{fb:["No! In love, in three days, and he needs money? Say: Never send money. It's a scam.","¡No! ¿Te ama en tres días y pide dinero? Di: Never send money. It's a scam."]})]},
  {id:"harold",easy:[["You are right. Block! ...Look at this one. He fixes pianos. No fish.","Tienes razón. ¡Bloqueado! ...Mira este. Arregla pianos. Sin pez."],["Blocked! Bye, sailor! ...Ooh. Piano guy. Zero fish.","¡Bloqueado! ¡Adiós, marinero! ...Uy. El de los pianos. Cero peces."]],ask:["same page","On the same page = thinking the same.","On the same page = en la misma sintonía."],
   nt:"On the same page = en la misma sintonía (en la misma página del libro). Block = bloquear.",
   npc:["(Block.) Goodbye, doctor. ...Oh. “Ed, 51. I fix pianos. I have my own teeth. I'm looking for a person who laughs at that.” HA! We're on the same page!","(Bloqueado.) Adiós, doctor. ...Oh. “Ed, 51. Arreglo pianos. Tengo mis propios dientes. Busco a alguien que se ría de eso”. ¡JA! ¡Estamos en la misma sintonía!"],opts:[
   O("Write to him! And meet in a public place.","¡Escríbele! Y véanse en un lugar público.","ok",{go:"end"}),
   O("Coffee, daytime, and you send me the address.","Un café, de día, y me mandas la dirección.","ok",{go:"end"})]},
  {id:"end",nt:"First date: lugar público, tu propio transporte, y alguien que sepa dónde estás. Spill: ¡cuéntamelo todo!",
   npc:["Saturday, four o'clock, the café on Main Street! He said YES! Oh no. He said yes. What do I wear? What do I SAY?","¡Sábado, a las cuatro, el café de Main Street! ¡Dijo que SÍ! Ay, no. Dijo que sí. ¿Qué me pongo? ¿Qué DIGO?"],opts:[
   O("Be yourself. And call me after. Tell me EVERYTHING!","Sé tú misma. Y llámame después. ¡Cuéntamelo TODO!","ok",{out:"good",re:["(Saturday, 9 p.m. A message: “HE LAUGHED. I LAUGHED. THE WAITER LAUGHED.” Then: “DON'T TELL ANYBODY.” She sent it to eleven people.)","(Sábado, 9 p. m. Un mensaje: “SE RIÓ. ME REÍ. SE RIÓ EL MESERO”. Y luego: “NO LE DIGAS A NADIE”. Se lo mandó a once personas.)"]}),
   O("The green dress. And no questions about his ex-wife!","El vestido verde. ¡Y nada de preguntar por su exesposa!","ok",{out:"good",re:["Not ONE question? ...Half a question? (You look at her.) Fine! I'll ask about the pianos.","¿Ni UNA pregunta? ...¿Media pregunta? (La miras.) ¡Está bien! Pregunto por los pianos."]}),
   O("I hope he has no fish.","Ojalá no tenga un pez.","ok",{out:"fair",re:["(She looks at the last photo.) ...It's an aquarium. He has SIX. They have names. Oh, honey, I like him.","(Mira la última foto.) ...Es un acuario. Tiene SEIS. Con nombre. Ay, cariño, me gusta."]})]}]}}},

/* 10 ---------- the first apartment ---------- */
{id:"u_move",lv:2,who:["sue"],cast:["sue","tyler"],help:1,title:["Tyler is moving out","Tyler se va de casa"],
 sum:["Tyler found a small apartment near the college. The boxes are ready. Sue isn't. Help them say goodbye... for eleven minutes by car.","Tyler encontró un apartamento cerca del college. Las cajas están listas. Sue no. Ayúdalos a despedirse... por once minutos en carro."],idioms:["wings","cutcord"],
 keys:[["He's growing up.","Está creciendo."],["You'll be fine.","Vas a estar bien."],["Did you pack your...?","¿Empacaste tu...?"],["How do you use the washer?","¿Cómo se usa la lavadora?"],["I'm proud of you.","Estoy muy orgullosa de ti."],["Call your mother!","¡Llama a tu mamá!"]],
 make(c){return{task:["It's Saturday. There's a small truck in front of Sue's house. She's sitting on a box that says “TYLER'S THINGS” and won't get up.","Es sábado. Hay un camioncito frente a la casa de Sue. Ella está sentada en una caja que dice “COSAS DE TYLER” y no se quiere levantar."],turns:[
  {easy:[["He is leaving. He is only nineteen. He is a baby!","Se va. Solo tiene diecinueve. ¡Es un bebé!"],["My baby's moving out!","¡Se me va mi bebé!"]],ask:["move out","Leave your house to live in another place.","Move out = irse de casa, mudarse."],
   nt:"Move out = irse de casa; move in = instalarse; move = mudarse. En EE. UU. es común irse a los 18 o 19.",
   npc:["If I don't get up, he can't take this box. And if he can't take this box, he can't go. It's a good plan.","Si no me levanto, no se puede llevar esta caja. Y si no se la lleva, no se puede ir. Es un buen plan."],opts:[
   O("Oh, Sue. How far is the apartment?","Ay, Sue. ¿Qué tan lejos queda el apartamento?","ok",{go:"far"}),
   O("Move a little. I'll sit with you.","Hazte a un ladito. Me siento contigo.","ok",{go:"far"})]},
  {id:"far",easy:[["Eleven minutes in the car. But for me it is very far.","Once minutos en carro. Pero para mí es lejísimos."],["Eleven minutes. ...It might as well be the MOON.","Once minutos. ...¡Como si fuera la LUNA!"]],ask:["grow up","Become an adult.","Grow up = crecer."],
   nt:"Spread your wings = abrir las alas. Grow up = crecer (personas); grow = crecer (también plantas).",
   npc:["Eleven minutes by car. ...It's not the kilometers. Who's going to leave spoons under the bed now?","Once minutos en carro. ...No es la distancia. ¿Quién me va a dejar cucharas debajo de la cama?"],opts:[
   O("You gave him wings, Sue. Now he has to spread them.","Tú le diste alas, Sue. Ahora le toca abrirlas.","ok",{go:"tyler"}),
   O("Eleven minutes! You can take him soup, and it'll still be hot!","¡Once minutos! ¡Le puedes llevar sopa y llega caliente!","ok",{go:"tyler"}),
   O("Now you can sell the bed.","Ahora puedes vender la cama.","rude",{go:"tyler"})]},
  {id:"tyler",by:"tyler",easy:[["Mom, I have a question. How do you wash clothes?","Mamá, una pregunta. ¿Cómo se lava la ropa?"],["Hey, quick question. What's a “cycle”?","Oye, una preguntita. ¿Qué es un “ciclo”?"]],ask:["washer","The machine that washes your clothes.","Washer = lavadora."],
   nt:"Lights and darks = ropa clara y oscura; hot / cold water; dryer = secadora; shrink = encogerse.",
   npc:["(Tyler, with a lamp on his head.) Hey. Quick question. The washing machine... which hole does the soap go in?","(Tyler, con una lámpara en la cabeza.) Oye. Una preguntita. La lavadora... ¿en cuál agujero va el jabón?"],opts:[
   O("Oh, boy. Sit down. White clothes here, dark clothes there.","Ay, ay, ay. Siéntate. La ropa blanca aquí, la oscura allá.","ok",{go:"quiz"}),
   O("In the little drawer! And cold water, or everything turns pink.","¡En el cajoncito! Y agua fría, o todo sale rosado.","ok",{go:"quiz"}),
   O("Put the clothes and the lamp together.","Pon la ropa y la lámpara juntas.","bad",{fb:["The lamp will be very clean! Say: In the little drawer! And cold water.","¡Lámpara limpísima! Di: In the little drawer! And cold water."]})]},
  {id:"quiz",by:"sue",nt:"Rent is due = toca pagar la renta. Can opener = abrelatas. (Sue ya se levantó de la caja: ¡tiene una misión!)",
   npc:["(She stands up.) He doesn't know ANYTHING! Quick exam! Tyler, when do you pay the rent? What do you eat on Wednesday? What do you do if the smoke alarm rings?","(Se levanta.) ¡No sabe NADA! ¡Examen rápido! Tyler, ¿cuándo se paga la renta? ¿Qué comes el miércoles? ¿Qué haces si suena la alarma de humo?"],opts:[
   O("Tyler, I'll help you: the first of the month!","Tyler, te ayudo: ¡el día primero!","ok",{go:"ans"}),
   O("The third one he knows. He has the eyebrows to prove it.","La tercera se la sabe. Sus cejas son la prueba.","ok",{go:"ans"})]},
  {id:"ans",by:"tyler",easy:[["The first of the month. Eggs. And a lid, never water!","El primero del mes. Huevos. Y una tapa, ¡nunca agua!"],["The first. Eggs. LID, no water. Boom!","El primero. Huevos. TAPA, sin agua. ¡Pum!"]],ask:["proud","Happy because a person did well.","Proud = orgulloso."],
   nt:"Proud of = orgulloso de. Pass with flying colors = aprobar con honores. Rent = renta; due on the first = se paga el primero.",
   npc:["The first of the month. Eggs. Put a lid on it, NO WATER. ...I listen to you, Mom. I just do it with my eyes closed.","El primero del mes. Huevos. Ponerle una tapa, SIN AGUA. ...Yo te escucho, mamá. Solo que con los ojos cerrados."],opts:[
   O("One hundred points! Sue, he's ready.","¡Cien puntos! Sue, ya sabe lo que tiene que saber.","ok",{go:"cord"}),
   O("See, Sue? You taught him well.","¿Ves, Sue? Le enseñaste bien.","ok",{go:"cord"})]},
  {id:"cord",by:"sue",easy:[["I must let him go. It is time. But it is so difficult!","Tengo que dejarlo ir. Ya es hora. ¡Pero es tan difícil!"],["Okay. Time to cut the cord. ...Where are my scissors?","Bueno. Hora de cortar el cordón. ...¿Dónde están mis tijeras?"]],ask:["cut the cord","Stop depending on your parents (or let your child go).","Cut the cord = cortar el cordón."],
   nt:"Cut the cord = cortar el cordón umbilical. Una peluquera lo hace con estilo.",
   npc:["Okay. It's time to cut the cord. I've cut hair for twenty-five years, and I've never been so scared of scissors.","Bueno. Es hora de cortar el cordón. Llevo veinticinco años cortando pelo y nunca me dieron tanto miedo las tijeras."],opts:[
   O("Just a trim, Sue. Not the whole cord.","Solo las puntas, Sue. No todo el cordón.","ok",{go:"end"}),
   O("Sunday dinner, every week. That's the deal.","Cena los domingos, cada semana. Ese es el trato.","ok",{go:"end"}),
   O("Cut the corn!","¡Corta el maíz!","bad",{fb:["Corn = maíz! It's CORD. Say: Sunday dinner, every week. That's the deal.","¡Corn = maíz! Es CORD. Di: Sunday dinner, every week. That's the deal."]})]},
  {id:"end",by:"tyler",nt:"(El camioncito arranca. Se detiene a los diez metros. Tyler regresa corriendo.) Forget, forgot = olvidar.",
   npc:["(The truck leaves. It stops after ten meters. Tyler runs back.) I forgot something! (He hugs his mom for one full minute.) ...That. I forgot that.","(El camión se va. Se para a los diez metros. Tyler regresa corriendo.) ¡Olvidé algo! (Abraza a su mamá un minuto entero.) ...Eso. Se me olvidó eso."],opts:[
   O("(You give Sue a cookie. You take one, too.)","(Le das una galleta a Sue. Tú también tomas una.)","ok",{out:"good",re:["(Eleven minutes later, Sue's phone rings. “Mom? What does ‘pre-heat' mean?” She looks at the sky.) Thank you.","(Once minutos después suena el teléfono de Sue. “¿Mamá? ¿Qué es ‘precalentar'?” Ella mira al cielo.) Gracias."]}),
   O("Come on, Sue. Let's have coffee. What's the news?","Ven, Sue. Vamos a tomar café. ¿Qué noticias hay?","ok",{out:"good",re:["The news? ...My son is a man. (She blows her nose.) And Henry bought a boat! ...Okay, okay. A small one. For the bathtub.","¿Noticias? ...Mi hijo ya es un hombre. (Se suena la nariz.) ¡Y Henry se compró un barco! ...Bueno, bueno. Chiquito. Para la tina."]}),
   O("Tyler! You also forgot the lamp!","¡Tyler! ¡También se te olvidó la lámpara!","ok",{out:"fair",re:["(He looks up. It's on his head.) ...No, I didn't! Bye! Thank you for everything!","(Mira hacia arriba. La trae en la cabeza.) ...¡No se me olvidó! ¡Adiós! ¡Gracias por todo!"]})]}]}}}
];
SH_STORES.sue={name:"Sue and Tyler's house",place:"Sue's house",back:"placeMenu",cast:["sue","tyler"],sit:SH_SUEH,list:()=>SH_SUEH,
 intro:["Welcome to Sue and Tyler's house! Coffee, news, video games... and a very messy room.","¡A casa de Sue y Tyler! Café, noticias, videojuegos... y un cuarto muy desordenado."]};
