/* English at Home · content (help language: Spanish) · Talk to the people · town · Bet's house (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* Bet's name and her answer to rude words are in mall/common.js. Henry and Tyler also have their own files
   (street.js, sue.js); the lines with || only cover the case when those files aren't loaded. */
Object.assign(SH_GREET,{bet:{happy:["Good afternoon, dear! What a nice surprise!","¡Buenas tardes, tesoro! ¡Qué linda sorpresa!"],busy:["Good afternoon, dear! Mind the flowerpots!","¡Buenas tardes, tesoro! ¡Cuidado con las macetas!"],tired:["Good afternoon, dear. I was having a little rest.","Buenas tardes, tesoro. Estaba descansando un ratito."]}});
SH_CAST.henry=SH_CAST.henry||{name:"Henry Wallace",short:"Henry",job:"Crossing guard",rate:.85,pitch:.85};
SH_GREET.henry=SH_GREET.henry||{happy:["Good morning! Everybody calls me Grandpa. You can, too.","¡Buenos días! Todos me dicen Abuelo. Usted también puede."],busy:["Good morning! One moment, there's a little one crossing.","¡Buenos días! Un momento, está cruzando un pequeñito."],tired:["Good morning. These legs are seventy-eight years old.","Buenos días. Estas piernas tienen setenta y ocho años."]};
SH_RUDE.henry=SH_RUDE.henry||["Thirty-five years in a classroom, and I still don't like that tone.","Treinta y cinco años en un salón de clases y ese tono sigue sin gustarme."];
SH_CAST.tyler=SH_CAST.tyler||{name:"Tyler Miller",short:"Tyler",job:"Student",rate:1.1,pitch:1.1};
SH_GREET.tyler=SH_GREET.tyler||{happy:["Hey! What's up?","¡Hola! ¿Qué hay?"],busy:["Hey! Hold on, let me pause this.","¡Hola! Espera, déjame poner pausa."],tired:["Hey... what time is it? Is it morning?","Hola... ¿qué hora es? ¿Es de mañana?"]};
SH_RUDE.tyler=SH_RUDE.tyler||["Dude. My mom can hear you, you know.","Oye. Mi mamá te oye, ¿eh?"];
Object.assign(SH_ID,{
 cuptea:["Not my cup of tea","Something that I don't like very much.","Horror movies are not my cup of tea.","No es lo mío, no es de mi gusto."],
 manners:["Mind your manners","Be polite.","Mind your manners! Say “thank you” to your aunt.","Cuidar los modales."],
 practice:["Practice makes perfect","You learn by doing it many times.","My first cake was terrible. Practice makes perfect!","La práctica hace al maestro."],
 sliptongue:["A slip of the tongue","You said a word by mistake.","I called my teacher “Mom.” It was a slip of the tongue!","Un lapsus, se me fue la lengua."],
 nipbud:["Nip it in the bud","Stop a problem when it's still small.","He came late twice. Talk to him now and nip it in the bud.","Cortarlo de raíz."],
 latebloom:["A late bloomer","A person who does well later in life.","She learned to paint at sixty. She's a late bloomer.","Alguien que florece tarde."],
 absence:["Absence makes the heart grow fonder","When you don't see a person, you love them more.","He's away for a month, but absence makes the heart grow fonder.","La ausencia aviva el cariño."],
 soreeyes:["A sight for sore eyes","Someone you're very happy to see.","You came! You're a sight for sore eyes!","¡Dichosos los ojos que te ven!"],
 tiptongue:["On the tip of my tongue","I know the word, but I can't remember it now.","What's his name? It's on the tip of my tongue!","En la punta de la lengua."],
 losehead:["You'd lose your head if it weren't attached","You forget everything!","Your keys again? You'd lose your head if it weren't attached!","No pierdes la cabeza porque la llevas pegada."],
 dirtcheap:["Dirt cheap","Very, very cheap.","I got this lamp for a dollar. It was dirt cheap!","Baratísimo, regalado."],
 talkinto:["Talk someone into","Make a person say yes.","I didn't want a dog, but my kids talked me into it.","Convencer a alguien de algo."],
 knockwood:["Knock on wood","We say it so that good luck continues.","I've never broken a bone, knock on wood!","Toco madera."],
 scaredeath:["Scare someone to death","Give a person a very big fright.","Don't shout like that! You scared me to death!","Dar un susto de muerte."],
 bigapple:["The Big Apple","New York City.","They're going to spend New Year's in the Big Apple.","La Gran Manzana, Nueva York."],
 bluemoon:["Once in a blue moon","Almost never.","We eat out once in a blue moon.","De Pascuas a Ramos, muy de vez en cuando."],
 catsdogs:["Rain cats and dogs","Rain very hard.","Take an umbrella! It's raining cats and dogs!","Llover a cántaros."],
 weatherstorm:["Weather the storm","Survive a difficult time.","The store lost money, but it weathered the storm.","Capear el temporal."],
 hatchet:["Bury the hatchet","Stop fighting and be friends again.","The two sisters buried the hatchet at Christmas.","Hacer las paces, enterrar el hacha."],
 fences:["Good fences make good neighbors","It's easier to live in peace when everybody respects the limits.","Ask before you use his tools. Good fences make good neighbors.","Con reglas claras, buenos vecinos."]});
const SH_BETH=[
/* 1 ---------- tea ---------- */
{id:"b_tea",lv:2,who:["bet"],cast:["bet"],help:1,title:["Tea at four","El té de las cuatro"],
 sum:["Bet invites you to tea with her good cups. Learn to accept, to say no politely, and to survive her famous raisin cake.","Bet te invita a tomar el té con sus tazas buenas. Aprende a aceptar, a decir que no con educación y a sobrevivir a su famoso pastel de pasas."],idioms:["cuptea","manners"],
 keys:[["Thank you for inviting me.","Gracias por invitarme."],["Could you pass the sugar?","¿Me pasa el azúcar?"],["Just a little, please.","Solo un poquito, por favor."],["No, thank you. I'm full.","No, gracias. Ya comí mucho."],["May I have the recipe?","¿Me da la receta?"],["It was a lovely afternoon.","Fue una tarde preciosa."]],
 make(c){return{task:["Bet has invited you to tea at four. It's 3:59. She's looking at the clock through the window.","Bet te invitó a tomar el té a las cuatro. Son las 3:59. Está mirando el reloj por la ventana."],turns:[
  {easy:[["You are on time! I like that. Please come in and sit down.","¡Qué puntualidad! Me gusta. Pase y tome asiento, por favor."],["Four on the dot! Come in, come in!","¡Las cuatro en punto! ¡Pase, pase!"]],ask:["on time","Not late and not early.","On time = a tiempo."],
   nt:"En EE. UU., a una invitación con hora se llega a la hora (o cinco minutos después). NUNCA antes.",
   npc:[c.g[0]+" Four o'clock exactly! I like you more and more.",c.g[1]+" ¡Las cuatro en punto! Usted me cae cada vez mejor."],opts:[
   O("Thank you for inviting me, Bet. These are for you.","Gracias por invitarme, Bet. Estas son para usted.","ok",{go:"flow"}),
   O("Good afternoon! What beautiful cups!","¡Buenas tardes! ¡Qué tazas tan lindas!","ok",{go:"cups"}),
   O("Thank you for invite me.","Gracias por invitarme.","bad",{fb:["After “for,” use -ing: Thank you for invitING me.","Después de “for” va -ing: Thank you for invitING me."]})]},
  {id:"flow",nt:"You shouldn't have! = ¡no se hubiera molestado! (y sí, le encantó). Vase = florero.",
   npc:["Daisies! Oh, you shouldn't have! (They're from her own garden. She knows. She says nothing.)","¡Margaritas! ¡Ay, no se hubiera molestado! (Son de su propio jardín. Lo sabe. No dice nada.)"],go:"sugar",opts:[O("They looked so happy together. Can I help you with the tea?","Se veían tan bien juntas. ¿Le ayudo con el té?")]},
  {id:"cups",nt:"Wedding present = regalo de bodas. Chipped = despostillada. Cup = taza; glass = vaso.",
   npc:["A wedding present, 1972. There were twelve. Now there are five and a half.","Regalo de bodas, 1972. Eran doce. Ahora son cinco y media."],go:"sugar",opts:[O("I'll be very careful. I'll take the half.","Voy a tener mucho cuidado. Yo tomo la media.")]},
  {id:"sugar",easy:[["Do you want milk or lemon in your tea? And sugar?","¿Quiere leche o limón en el té? ¿Y azúcar?"],["Milk or lemon? Sugar?","¿Leche o limón? ¿Azúcar?"]],ask:["tea","A hot drink made with leaves.","Tea = té."],
   nt:"Could you pass me...? = ¿me pasa...? No estires el brazo por encima de la mesa: se pide.",
   npc:["Milk or lemon? And the sugar is over there, next to the book.","¿Leche o limón? Y el azúcar está allá, junto al libro."],opts:[
   O("Lemon, please. Could you pass the sugar?","Limón, por favor. ¿Me pasa el azúcar?","ok",{go:"cake"}),
   O("Just a little milk, please. Thank you.","Solo un poquito de leche, por favor. Gracias.","ok",{go:"cake"}),
   O("Pass me the sugar.","Páseme el azúcar.","bad",{fb:["Mind your manners! Say: Could you pass the sugar, please?","¡Esos modales! Di: Could you pass the sugar, please?"]})]},
  {id:"cake",easy:[["I made a cake with raisins. It is my mother's recipe. Do you want a big piece?","Hice un pastel con pasas. Es receta de mi madre. ¿Quiere un pedazo grande?"],["My famous raisin cake! A big slice?","¡Mi famoso pastel de pasas! ¿Una rebanada grande?"]],ask:["raisin","A small dry grape.","Raisin = pasa (uva seca)."],
   nt:"(El pastel pesa dos kilos. Podría parar una puerta.) Para rechazar bien: agradecer + razón corta + algo bueno.",
   npc:["And here's my famous raisin cake! My mother's recipe. (She puts it down. The table moves.) A big piece?","¡Y aquí está mi famoso pastel de pasas! Receta de mi madre. (Lo pone en la mesa. La mesa se mueve.) ¿Un pedazo grande?"],opts:[
   O("Just a small piece, please. I had a big lunch.","Solo un pedacito, por favor. Almorcé mucho.","ok",{go:"like"}),
   O("I'd love to try it. A small one, please.","Me encantaría probarlo. Uno chiquito, por favor.","ok",{go:"like"}),
   O("No! I hate raisins!","¡No! ¡Odio las pasas!","bad",{fb:["Oh dear! Softer: Just a small piece, please. Or: Raisins aren't my cup of tea.","¡Ay! Más suave: Just a small piece, please. O bien: Raisins aren't my cup of tea."]})]},
  {id:"like",easy:[["Do you like it? You can tell me the truth.","¿Le gusta? Puede decirme la verdad."],["Well? Be honest!","¿Y bien? ¡Con sinceridad!"]],ask:["cup of tea","It's not my cup of tea = I don't like it very much.","Not my cup of tea = no es lo mío."],
   nt:"Not my cup of tea = no es lo mío: la manera más amable de decir “no me gusta”. ¡Y aquí, con una taza en la mano!",
   npc:["(She watches your face.) Well? The truth, please. I was a teacher for forty years. I can see a lie from the back of the room.","(Observa tu cara.) ¿Y bien? La verdad, por favor. Fui maestra cuarenta años. Veo una mentira desde el fondo del salón."],opts:[
   O("The tea is perfect. Raisins aren't really my cup of tea.","El té está perfecto. Las pasas no son mucho lo mío.","ok",{go:"truth"}),
   O("It's... very strong. How long does it bake?","Es... muy resistente. ¿Cuánto tiempo se hornea?","ok",{go:"truth"})]},
  {id:"truth",nt:"Relief = alivio. For fifty years = durante cincuenta años. To be honest = con sinceridad.",
   npc:["(Silence. Then she laughs so much that a cup jumps.) FINALLY! To be honest, dear, I hate it, too! My husband loved it, so I made it for fifty years. And after that, nobody told me to stop!","(Silencio. Y se ríe tanto que salta una taza.) ¡POR FIN! Para serle sincera, tesoro, ¡yo también lo odio! A mi esposo le encantaba, así que lo hice cincuenta años. ¡Y después nadie me dijo que parara!"],opts:[
   O("Ha! What cake do YOU like, Bet?","¡Ja! ¿Y a USTED cuál pastel le gusta, Bet?","ok",{go:"end"}),
   O("Then I'll bring the cake next Tuesday!","¡Entonces el próximo martes el pastel lo traigo yo!","ok",{go:"end"})]},
  {id:"end",nt:"I haven't had... since... = no como... desde... It was a lovely afternoon = fue una tarde preciosa.",
   npc:["Chocolate. With too much chocolate. I haven't had one since 1971. (She looks at the other chair.) He would laugh, you know. He would say, “Elizabeth, you liar!”","De chocolate. Con demasiado chocolate. No como uno desde 1971. (Mira la otra silla.) Él se reiría, ¿sabe? Diría: “¡Elizabeth, mentirosa!”"],opts:[
   O("It was a lovely afternoon. Tuesday at four? I'll bring the chocolate.","Fue una tarde preciosa. ¿El martes a las cuatro? Yo traigo el chocolate.","ok",{out:"good",re:["Four o'clock. Not 3:59. (She gives you the raisin cake to take home.) For your garage door, dear.","A las cuatro. No a las 3:59. (Te da el pastel de pasas para llevar.) Para la puerta de su garaje, tesoro."]}),
   O("Tell me about him, Bet.","Cuénteme de él, Bet.","ok",{out:"good",re:["(She fills your cup again.) He was tall, he was funny, and he sang very badly. Sit down, dear. This is a two-cup story.","(Te llena otra vez la taza.) Era alto, era gracioso y cantaba horrible. Siéntese, tesoro. Esta es una historia de dos tazas."]}),
   O("Well, bye. Thanks.","Bueno, adiós. Gracias.","ok",{out:"fair",re:["“Thank you for a lovely afternoon, Bet.” Repeat, dear. ...Good. Mind your manners, and the step!","“Gracias por una tarde preciosa, Bet”. Repita, tesoro. ...Bien. ¡Cuide los modales y también el escalón!"]})]}]}}},

/* 2 ---------- the grammar lesson ---------- */
{id:"b_gram",lv:2,who:["bet"],cast:["bet","tyler"],help:1,title:["The red pen","El lapicero rojo"],
 sum:["Bet corrects everything: letters, menus, birthday cakes. Today she helps you with a message to your boss.","Bet corrige todo: cartas, menús, pasteles de cumpleaños. Hoy te ayuda con un mensaje para tu jefe."],idioms:["practice","sliptongue"],
 keys:[["Could you check this for me?","¿Me revisa esto?"],["Is this correct?","¿Está correcto?"],["What's the difference?","¿Cuál es la diferencia?"],["How do you spell it?","¿Cómo se escribe?"],["Oh, I see!","¡Ah, ya entiendo!"],["I'll never forget that.","Nunca lo voy a olvidar."]],
 make(c){return{task:["You wrote to your boss: “Your a good boss. I have 40 years. I am agree with the plan.” Show it to Bet before you send it!","Le escribiste a tu jefe: “Your a good boss. I have 40 years. I am agree with the plan.” ¡Enséñaselo a Bet antes de mandarlo!"],turns:[
  {easy:[["What do you have there? A letter? Do you need my help?","¿Qué trae ahí? ¿Una carta? ¿Necesita mi ayuda?"],["Is that something to correct? Give it here!","¿Eso es para corregir? ¡Démelo!"]],ask:["correct","Without mistakes; to take out the mistakes.","Correct = correcto; corregir."],
   nt:"Check = revisar; correct = corregir; mistake = error (se dice “mis-téik”).",
   npc:[c.g[0]+" Is that... a paper with words on it?",c.g[1]+" ¿Eso es... un papel con palabras?"],opts:[
   O("Yes! Could you check it for me, please?","¡Sí! ¿Me lo revisa, por favor?","ok",{go:"your"}),
   O("It's a message for my boss. Is it correct?","Es un mensaje para mi jefe. ¿Está correcto?","ok",{go:"your"})]},
  {id:"your",easy:[["Look at the first word. “Your” is wrong. Which one is correct?","Mire la primera palabra. “Your” está mal. ¿Cuál es la correcta?"],["“Your a good boss.” His what? His a?","“Your a good boss”. ¿Su qué?"]],ask:["your","YOUR book = it belongs to you. YOU'RE = you are.","Your = su/tu; you're = usted es/está."],
   nt:"Your = tu/su. You're = you are. Suenan IGUAL: hasta los estadounidenses se equivocan. Prueba: di “you are”; si funciona, es you're.",
   npc:["(She takes a red pen from her hair.) “Your a good boss.” Oh dear. YOUR, or YOU'RE?","(Saca un lapicero rojo del pelo.) “Your a good boss”. Ay, ay, ay. ¿YOUR o YOU'RE?"],opts:[
   O("You're! You ARE a good boss.","¡You're! You ARE a good boss.","ok",{go:"age"}),
   O("They sound the same! What's the difference?","¡Suenan igual! ¿Cuál es la diferencia?","ok",{go:"diff"})]},
  {id:"diff",nt:"Apostrophe = apóstrofo: marca una letra que se fue de vacaciones (you are > you're).",
   npc:["The little mark is an “A” on vacation. You ARE, you'RE. If you can say “you are,” you need the mark. Try!","La rayita es una “A” de vacaciones. You ARE, you'RE. Si puede decir “you are”, necesita la rayita. ¡Pruebe!"],go:"age",opts:[O("You ARE a good boss. So... you're! The A is on vacation!","You ARE a good boss. Entonces... ¡you're! ¡La A está de vacaciones!")]},
  {id:"age",easy:[["“I have 40 years.” In English, it is different. How do you say your age?","“I have 40 years”. En inglés es diferente. ¿Cómo se dice la edad?"],["You HAVE forty years? Where do you keep them?","¿TIENE cuarenta años? ¿Dónde los guarda?"]],ask:["age","How old you are.","Age = edad."],
   nt:"La edad va con BE: I'm forty (years old). Igual: I'm hungry, I'm cold, I'm right, I'm in a hurry.",
   npc:["“I have 40 years.” Do you, dear? Where do you keep them? In a box?","“I have 40 years”. ¿De veras, tesoro? ¿Y dónde los guarda? ¿En una caja?"],opts:[
   O("I AM forty years old. With “be”!","I AM forty years old. ¡Con “be”!","ok",{go:"agree"}),
   O("Oh! In my language we “have” the years.","¡Ah! En mi idioma los años se “tienen”.","ok",{go:"agree"}),
   O("In the garage.","En el garaje.","bad",{fb:["Ha! She'd love that joke. But the answer is: I AM forty years old.","¡Ja! Le encantaría el chiste. Pero la respuesta es: I AM forty years old."]})]},
  {id:"agree",easy:[["“Agree” is a verb already. You do not need “am.”","“Agree” ya es un verbo. No hace falta “am”."],["Kill the “am”!","¡Fuera el “am”!"]],ask:["agree","Think the same as another person.","Agree = estar de acuerdo."],
   nt:"I agree (sin “am”) = estoy de acuerdo. I don't agree = no estoy de acuerdo. Es EL error clásico de quien habla español.",
   npc:["And this one... “I am agree.” (She closes her eyes.) Forty years I've been fighting that one. How do we fix it?","Y esta... “I am agree”. (Cierra los ojos.) Cuarenta años llevo peleando con esa. ¿Cómo se arregla?"],opts:[
   O("I agree with the plan. Without “am.”","I agree with the plan. Sin “am”.","ok",{go:"tyler"}),
   O("I agree! Goodbye, “am”!","¡I agree! ¡Adiós, “am”!","ok",{go:"tyler"}),
   O("I am agreed.","Estoy acordado.","bad",{fb:["Simpler! Only: I agree.","¡Más sencillo! Solo: I agree."]})]},
  {id:"tyler",by:"tyler",easy:[["Hello, Mrs. Walker. My mom sends you this. She and me made it.","Hola, señora Walker. Mi mamá le manda esto. Lo hicimos ella y yo."],["Hey, Mrs. Walker! Me and my mom made soup!","¡Hola, señora Walker! ¡Yo y mi mamá hicimos sopa!"]],ask:["soup","Hot liquid food.","Soup = sopa."],
   nt:"“Me and my mom made...” se oye muchísimo; lo correcto es “My mom and I made...”. (Bet lo oye a cien metros.)",
   npc:["(From the door.) Hey, Mrs. Walker! Me and my mom made you soup!","(Desde la puerta.) ¡Hola, señora Walker! ¡Yo y mi mamá le hicimos sopa!"],opts:[
   O("(Quietly) Run, Tyler. She has the red pen.","(Bajito) Corre, Tyler. Trae el lapicero rojo.","ok",{go:"end"}),
   O("My mom and I, Tyler! My mom AND I!","¡My mom and I, Tyler! ¡My mom AND I!","ok",{go:"end"})]},
  {id:"end",by:"bet",nt:"Slip of the tongue = lapsus. Practice makes perfect = la práctica hace al maestro. Gold star = estrellita dorada.",
   npc:["(To Tyler.) A slip of the tongue, I'm sure! (To you.) And you, dear, have made three mistakes that you'll never make again. Practice makes perfect!","(A Tyler.) ¡Un lapsus, seguro! (A ti.) Y usted, tesoro, acaba de cometer tres errores que no va a repetir. ¡La práctica hace al maestro!"],opts:[
   O("You're the best teacher, Bet. With an apostrophe!","You're the best teacher, Bet. ¡Con apóstrofo!","ok",{out:"good",re:["(She takes a small gold star from a drawer and puts it on your shirt.) I've had that box since 1998. I was saving them.","(Saca una estrellita dorada de un cajón y te la pega en la camisa.) Tengo esa caja desde 1998. Las estaba guardando."]}),
   O("I agree! And I am forty, and I am hungry. Is that soup?","¡I agree! Y I AM forty, y I AM hungry. ¿Eso es sopa?","ok",{out:"good",re:["Perfect! Every sentence! Three bowls, Tyler! ...“Tyler and I” will eat first.","¡Perfecto! ¡Todas las frases! ¡Tres platos, Tyler! ...“Tyler and I” comemos primero."]}),
   O("Oh no. I already sent the first one.","Ay, no. Ya mandé el primero.","ok",{out:"fair",re:["(Your phone rings. Your boss: “Your welcome.”) ...Give me his address, dear. And my coat.","(Suena tu teléfono. Tu jefe: “Your welcome”.) ...Deme su dirección, tesoro. Y mi abrigo."]})]}]}}},

/* 3 ---------- the garden ---------- */
{id:"b_gard",lv:2,who:["bet"],cast:["bet"],help:1,title:["In the garden","En el jardín"],
 sum:["Bet's back says no, so you'll be her hands. Dig, plant, water... and don't pull out the wrong plant!","La espalda de Bet dice que no, así que tú serás sus manos. Cava, siembra, riega... ¡y no arranques la planta equivocada!"],idioms:["nipbud","latebloom"],
 keys:[["Where do I dig?","¿Dónde cavo?"],["How deep?","¿Qué tan hondo?"],["Is this a weed?","¿Esto es mala hierba?"],["How often do I water it?","¿Cada cuánto la riego?"],["It needs more sun.","Necesita más sol."],["When will it bloom?","¿Cuándo va a florecer?"]],
 make(c){return{task:["It's a sunny Saturday. Bet gives you gloves, a hat with flowers, and a lot of orders. Ask before you pull anything!","Es un sábado de sol. Bet te da guantes, un sombrero con flores y muchas órdenes. ¡Pregunta antes de arrancar nada!"],turns:[
  {easy:[["Thank you for helping me. My back hurts. Do you know about plants?","Gracias por ayudarme. Me duele la espalda. ¿Sabe de plantas?"],["Bless you! Ever planted anything?","¡Dios le bendiga! ¿Alguna vez sembró algo?"]],ask:["plant","Put a seed or small plant in the ground.","Plant = planta; sembrar."],
   nt:"Shovel = pala; seed = semilla; soil / dirt = tierra; hose = manguera; gloves = guantes.",
   npc:[c.g[0]+" You're going to be my hands today. Have you ever planted anything?",c.g[1]+" Hoy usted será mis manos. ¿Ha sembrado algo alguna vez?"],opts:[
   O("Once. It was plastic, and it died.","Una vez. Era de plástico y se murió.","ok",{go:"dig"}),
   O("Never, but I follow instructions very well!","Nunca, ¡pero sigo muy bien las instrucciones!","ok",{go:"dig"})]},
  {id:"dig",easy:[["Take the shovel. Make a hole here, next to the wall.","Tome la pala. Haga un hoyo aquí, junto a la pared."],["Shovel. Hole. Right there.","Pala. Hoyo. Ahí mismo."]],ask:["dig","Make a hole in the ground.","Dig = cavar."],
   nt:"How deep? = ¿qué tan hondo? 1 inch (pulgada) = 2.5 cm: más o menos el ancho del pulgar. 3 inches = 7.5 cm.",
   npc:["Oh dear. Well, we'll start with the shovel. These bulbs will be tulips. Dig a small hole, there, next to the wall.","Ay, ay, ay. Bueno, empecemos por la pala. Estos bulbos serán tulipanes. Haga un hoyo pequeño, allí, junto a la pared."],opts:[
   O("How deep?","¿Qué tan hondo?","ok",{go:"weed"}),
   O("Here? Six inches, like this?","¿Aquí? ¿Seis pulgadas, así?","ok",{go:"weed"}),
   O("How much profound?","¿Qué tan profundo?","bad",{fb:["Profound is for ideas! For a hole: How deep?","¡Profound es para las ideas! Para un hoyo: How deep?"]})]},
  {id:"weed",easy:[["Six inches is good. Now take out the bad plants. Do it when they are small!","Seis pulgadas está bien. Ahora saque las malas hierbas. ¡Hágalo cuando son chiquitas!"],["Now the weeds. Nip 'em in the bud!","Ahora la mala hierba. ¡De raíz!"]],ask:["nip it in the bud","Stop a problem while it's small.","Nip it in the bud = cortar de raíz."],
   nt:"Weed = mala hierba. Nip it in the bud = cortarlo de raíz (bud = botón de la flor). Sirve para plantas, deudas y chismes.",
   npc:["Six inches, perfect. Now, the weeds. Take them out today, while they're small. Weeds are like problems: nip them in the bud!","Seis pulgadas, perfecto. Ahora, la mala hierba. Sáquela hoy, cuando está chiquita. Es como los problemas: ¡se cortan de raíz!"],opts:[
   O("Is this one a weed?","¿Esta es mala hierba?","ok",{go:"which"}),
   O("They all look the same! Which ones do I pull?","¡Todas se ven iguales! ¿Cuáles arranco?","ok",{go:"which"}),
   O("I pulled this one. It was very big!","Arranqué esta. ¡Estaba enorme!","ok",{go:"oops"})]},
  {id:"oops",nt:"Tomato plant = mata de tomate. Put it back = póngala de vuelta. Water it = riéguela. ¡A veces sobreviven!",
   npc:["(Silence.) ...That was a tomato, dear. Her name was Margaret. Quick! Put her back in the ground, and give her water. And say sorry.","(Silencio.) ...Eso era un tomate, tesoro. Se llamaba Margaret. ¡Rápido! Póngala de vuelta en la tierra y dele agua. Y pídale perdón."],go:"which",opts:[O("I'm so sorry, Margaret! ...Now I'll ask first. Which ones are weeds?","¡Perdóname, Margaret! ...Ahora pregunto primero. ¿Cuáles son las malas?")]},
  {id:"which",easy:[["The ones with yellow flowers are weeds. Now water the roses, but not too much.","Las de flores amarillas son malas. Ahora riegue las rosas, pero no mucho."],["Yellow ones out. Then water the roses. Easy on the hose!","Las amarillas, fuera. Luego riegue las rosas. ¡Suave con la manguera!"]],ask:["water","To water = give water to a plant.","Water (verbo) = regar."],
   nt:"Water (verbo) = regar: Water the roses. How often? = ¿cada cuánto? Twice a week = dos veces por semana.",
   npc:["Dandelions: the yellow ones. Out! Then water the roses, please. Not like a fireman. Like rain.","Los dientes de león: los amarillos. ¡Fuera! Luego riegue las rosas, por favor. No como bombero. Como lluvia."],opts:[
   O("Like rain. How often do they need water?","Como lluvia. ¿Cada cuánto necesitan agua?","ok",{go:"old"}),
   O("This small one has no flowers. Is it sick?","Esta chiquita no tiene flores. ¿Tiene algo malo?","ok",{go:"old"}),
   O("I will do water on them.","Les voy a hacer agua encima.","bad",{fb:["Oh no! “Water” is the verb: I'll water them.","¡Ay, no! “Water” ya es el verbo: I'll water them."]})]},
  {id:"old",easy:[["Twice a week. Look at this small rose. Eight years without a flower. And today, look!","Dos veces por semana. Mire esta rosita. Ocho años sin una flor. ¡Y hoy, mire!"],["Twice a week. And see this one? A late bloomer.","Dos veces por semana. ¿Y ve esta? Florece tarde."]],ask:["bloom","Open its flowers.","Bloom = florecer."],
   nt:"Late bloomer = quien florece tarde: plantas y personas. ¡Aprender inglés de adulto también cuenta!",
   npc:["Twice a week. Come and look at this little one. Eight years, and not one flower. Everybody said, “Throw it away.” And this morning... look. A late bloomer.","Dos veces por semana. Venga a ver a esta chiquita. Ocho años y ni una flor. Todos decían: “Tírela”. Y esta mañana... mire. Floreció tarde."],opts:[
   O("It's beautiful. I'm a late bloomer, too. I'm learning English now!","Es preciosa. Yo también florezco tarde. ¡Estoy aprendiendo inglés ahora!","ok",{go:"end"}),
   O("Why didn't you throw it away?","¿Por qué no la tiró?","ok",{go:"end"})]},
  {id:"end",nt:"Give up on somebody = darse por vencido con alguien. My worst student = mi peor alumno. (¿Quién será?)",
   npc:["Forty years of students, dear. The quiet ones at the back, the slow ones, the ones who cried. I never gave up on one. My “worst” student is a doctor now. He checks my heart.","Cuarenta años de alumnos, tesoro. Los callados del fondo, los lentos, los que lloraban. No me di por vencida con ninguno. Mi “peor” alumno hoy es doctor. Me revisa el corazón."],opts:[
   O("What are you going to call the little rose?","¿Cómo le va a poner a la rosita?","ok",{out:"good",re:["(She looks at you for a moment.) I'm going to give her your name, dear. Come and water her on Wednesday.","(Te mira un momento.) Le voy a poner su nombre, tesoro. Venga a regarla el miércoles."]}),
   O("Same time next Saturday? Margaret needs me.","¿El próximo sábado a la misma hora? Margaret me necesita.","ok",{out:"good",re:["(Margaret is standing up again. Almost.) She forgives you. She told me. Bring the hat!","(Margaret ya está de pie otra vez. Casi.) Ya le perdonó. Me lo dijo. ¡Traiga el sombrero!"]}),
   O("My back hurts, too, now.","Ahora también me duele la espalda.","ok",{out:"fair",re:["Ha! Now we're the same age! Sit down. Lemonade?","¡Ja! ¡Ya tenemos la misma edad! Siéntese. ¿Limonada?"]})]}]}}},

/* 4 ---------- the video call ---------- */
{id:"b_video",lv:2,who:["bet"],cast:["bet"],help:1,title:["Can you see me now?","¿Me ven ahora?"],
 sum:["Bet wants to see her grandchildren in Chicago, but for now they only see her ceiling. Be her technician.","Bet quiere ver a sus nietos de Chicago, pero por ahora ellos solo ven su techo. Tú eres su soporte técnico."],idioms:["absence","soreeyes"],
 keys:[["Press the green button.","Oprima el botón verde."],["Hold it like this.","Sosténgalo así."],["You're on mute.","Tiene el micrófono apagado."],["Can you hear me?","¿Me oyen?"],["The screen is frozen.","Se congeló la pantalla."],["I miss you so much.","Los extraño muchísimo."]],
 make(c){return{task:["It's five minutes to six. At six, Bet's grandchildren will call. She's holding the tablet upside down and talking to the box.","Faltan cinco para las seis. A las seis llaman los nietos de Bet. Ella tiene la tableta al revés y le habla a la caja."],turns:[
  {easy:[["My son sent me this machine. I do not understand it. Can you help me?","Mi hijo me mandó este aparato. No lo entiendo. ¿Me ayuda?"],["This gadget! Help me, dear!","¡Este aparato! ¡Ayúdeme, tesoro!"]],ask:["screen","The part of a tablet or TV that you look at.","Screen = pantalla."],
   nt:"Tablet = tableta. Upside down = de cabeza, al revés. Con alguien mayor: frases cortas, un paso a la vez.",
   npc:["Thank heavens you're here! They're calling at six, and I've been saying hello to this for ten minutes.","¡Gracias al cielo que llegó! Llaman a las seis y llevo diez minutos saludando a esto."],opts:[
   O("That's the box, Bet. The tablet is this one. Let's turn it around.","Esa es la caja, Bet. La tableta es esta. Vamos a darle la vuelta.","ok",{go:"button"}),
   O("Don't worry. We have five minutes. One step at a time.","No se preocupe. Tenemos cinco minutos. Un paso a la vez.","ok",{go:"button"}),
   O("You're too old for this.","Usted ya está vieja para esto.","rude",{go:"button"})]},
  {id:"button",easy:[["It is making music! What do I press?","¡Está sonando! ¿Qué oprimo?"],["It's singing! What do I DO?","¡Está cantando! ¿Qué HAGO?"]],ask:["press","Push with your finger.","Press = oprimir."],
   nt:"Swipe = deslizar el dedo; tap = tocar una vez; press = oprimir. Answer the call = contestar.",
   npc:["(RIIING!) It's singing! It's SINGING! What do I press?","(¡RIIIN!) ¡Está cantando! ¡Está CANTANDO! ¿Qué oprimo?"],opts:[
   O("Press the green button! The GREEN one!","¡Oprima el botón verde! ¡El VERDE!","ok",{go:"ceil"}),
   O("Green to answer, red to hang up.","Verde para contestar, rojo para colgar.","ok",{go:"ceil"}),
   O("Push it strong, with the hammer!","¡Dele fuerte, con el martillo!","bad",{fb:["Poor tablet! Say: Press the green button!","¡Pobre tableta! Di: Press the green button!"]})]},
  {id:"ceil",easy:[["I hear them, but they say that they see a lamp!","Los oigo, ¡pero dicen que ven una lámpara!"],["They say I'm a lamp!","¡Dicen que soy una lámpara!"]],ask:["hold","Have something in your hand.","Hold = sostener."],
   nt:"Hold it like this = sosténgalo así. Higher / lower = más alto / más bajo. Ceiling = techo (por dentro); roof = techo (por fuera).",
   npc:["(Two small voices: “Grandma, we can see your ceiling!”) What do they mean? I'm right here!","(Dos vocecitas: “¡Abuela, vemos tu techo!”) ¿Cómo que el techo? ¡Si estoy aquí!"],opts:[
   O("Hold it in front of your face, like a mirror.","Sosténgala frente a la cara, como un espejo.","ok",{go:"mute"}),
   O("A little lower. Lower. That's your ear. There!","Un poquito más bajo. Más bajo. Esa es su oreja. ¡Ahí!","ok",{go:"mute"})]},
  {id:"mute",easy:[["I talk, but they do not answer. Why?","Yo hablo, pero no contestan. ¿Por qué?"],["I'm talking and talking! Nothing!","¡Hablo y hablo! ¡Nada!"]],ask:["mute","Without sound.","Mute = sin sonido, silenciado."],
   nt:"You're on mute! = ¡tienes el micrófono apagado! La frase más dicha del siglo XXI. Se dice “miut”.",
   npc:["(She talks for a whole minute: about the roses, the weather, her knee. The children look at each other.) Why don't they answer? Are they angry with me?","(Habla un minuto entero: de las rosas, del clima, de su rodilla. Los niños se miran.) ¿Por qué no contestan? ¿Se enojaron conmigo?"],opts:[
   O("No, Bet! You're on mute. I'll fix it. ...Now!","¡No, Bet! Tiene el micrófono apagado. Se lo arreglo. ...¡Ya!","ok",{go:"see"}),
   O("They can't hear you. Press the little microphone.","No la oyen. Oprima el microfonito.","ok",{go:"see"}),
   O("You're a mute.","Usted es muda.","bad",{fb:["Careful! She's ON mute: You're ON mute.","¡Cuidado! Es ON mute: You're ON mute."]})]},
  {id:"see",nt:"A sight for sore eyes = ¡dichosos los ojos! (alivio para ojos cansados). They've grown = han crecido.",
   npc:["(“GRANDMA!!!”) Oh! OH! There you are! You're a sight for sore eyes! Look how tall! Is that a tooth? WHERE'S the tooth?","(“¡¡¡ABUELA!!!”) ¡Ay! ¡AY! ¡Ahí están! ¡Dichosos los ojos! ¡Miren qué altos! ¿Eso es un diente? ¿DÓNDE está el diente?"],opts:[
   O("(You move away from the camera and make tea.)","(Te sales de la cámara y preparas té.)","ok",{go:"froz"}),
   O("(You wave.) Hi, kids! I'm the neighbor!","(Saludas con la mano.) ¡Hola, niños! ¡Vivo al lado!","ok",{go:"froz"})]},
  {id:"froz",easy:[["They stopped! They do not move! What happened?","¡Se pararon! ¡No se mueven! ¿Qué pasó?"],["They froze! With their mouths open!","¡Se congelaron! ¡Con la boca abierta!"]],ask:["frozen","It stopped; it doesn't move.","Frozen = congelado (también una pantalla)."],
   nt:"The screen is frozen = se congeló la pantalla. Bad connection = mala conexión. Call back = volver a llamar.",
   npc:["Oh no! They stopped! Billy has his mouth open! Is he okay?","¡Ay, no! ¡Se pararon! ¡Billy tiene la boca abierta! ¿Está bien?"],opts:[
   O("The screen is frozen. It's only the internet. Let's call them back.","Se congeló la pantalla. Es solo el internet. Vamos a llamarles.","ok",{go:"end"}),
   O("Billy's fine! Move closer to the window.","¡Billy está bien! Acérquese a la ventana.","ok",{go:"end"}),
   O("Put them in the microwave.","Métalos al microondas.","bad",{fb:["Ha! Only the SCREEN is frozen: The screen is frozen. Let's call them back.","¡Ja! Solo la PANTALLA se congeló: The screen is frozen. Let's call them back."]})]},
  {id:"end",nt:"Absence makes the heart grow fonder = la ausencia aviva el cariño. Mail me a ticket = mándame un boleto.",
   npc:["(One hour later. She holds the black tablet on her chest.) They say that absence makes the heart grow fonder. Whoever said that didn't have grandchildren. ...My son says, “Come for Thanksgiving, Mom.”","(Una hora después. Abraza la tableta apagada.) Dicen que la ausencia aviva el cariño. Quien lo dijo no tenía nietos. ...Mi hijo dice: “Ven para el Día de Acción de Gracias, mamá”."],opts:[
   O("Then go! I'll water the roses and look after the house.","¡Pues vaya! Yo riego las rosas y le cuido la casa.","ok",{out:"good",re:["(She looks at you. She looks at the closet.) ...There's a suitcase that I haven't used since 1999. Don't tell Sue!","(Te mira. Mira el clóset.) ...Hay una maleta que no uso desde 1999. ¡No le diga a Sue!"]}),
   O("And until then, every Sunday at six. I'll come and press the green button.","Y mientras, todos los domingos a las seis. Yo vengo a oprimir el botón verde.","ok",{out:"good",re:["No, dear. You come and drink the tea. The button, I'LL press. (She practices. Green, red, green, red.)","No, tesoro. Usted viene a tomarse el té. El botón lo oprimo YO. (Practica. Verde, rojo, verde, rojo.)"]}),
   O("You're still on the call, Bet.","Sigue en la llamada, Bet.","ok",{out:"fair",re:["(“WE CAN HEAR YOU, GRANDMA! WE LOVE YOU!”) Oh! ...Well, good. It's all true.","(“¡TE OÍMOS, ABUELA! ¡TE QUEREMOS!”) ¡Ay! ...Bueno, mejor. Todo es verdad."]})]}]}}},

/* 5 ---------- the lost glasses ---------- */
{id:"b_glass",lv:2,who:["bet"],cast:["bet","henry"],help:1,title:["Where are my glasses?","¿Dónde están mis lentes?"],
 sum:["Bet lost her glasses, her keys and the name of a movie. Practice in, on, under, behind... all over the house.","Bet perdió los lentes, las llaves y el nombre de una película. Practica in, on, under, behind... por toda la casa."],idioms:["tiptongue","losehead"],
 keys:[["Where did you see them last?","¿Dónde los vio la última vez?"],["Did you look under the sofa?","¿Buscó debajo del sofá?"],["Behind the door?","¿Detrás de la puerta?"],["What do they look like?","¿Cómo son?"],["I found them!","¡Los encontré!"],["They're on your head!","¡Los tiene en la cabeza!"]],
 make(c){return{task:["Henry and his wife, Mildred, are coming in ten minutes to take Bet to the movies. She can't find anything. Not even the sofa, without her glasses.","Henry y su esposa Mildred llegan en diez minutos para llevar a Bet al cine. Ella no encuentra nada. Sin lentes, ni el sofá."],turns:[
  {easy:[["Who is there? I cannot see you well. I lost my glasses!","¿Quién es? No le veo bien. ¡Perdí mis lentes!"],["Who's that? Come closer! I've lost my glasses!","¿Quién es? ¡Acérquese! ¡Perdí los lentes!"]],ask:["glasses","The things you wear to see well.","Glasses = lentes (y también vasos)."],
   nt:"Glasses = lentes, y también vasos. Siempre plural: Where ARE my glasses? They'RE on the table.",
   npc:["Good evening, Doctor! ...Oh, it's you, dear! I can't find my glasses, and Henry is coming in ten minutes!","¡Buenas noches, doctor! ...¡Ah, es usted, tesoro! ¡No encuentro mis lentes y Henry llega en diez minutos!"],opts:[
   O("Don't worry! Where did you see them last?","¡Tranquila! ¿Dónde los vio la última vez?","ok",{go:"last"}),
   O("I'll help you. What do they look like?","Yo le ayudo. ¿Cómo son?","ok",{go:"last"}),
   O("Where is your glasses?","¿Dónde está sus lentes?","bad",{fb:["Glasses is plural: Where ARE your glasses?","Glasses es plural: Where ARE your glasses?"]})]},
  {id:"last",easy:[["I do not remember. I was reading in this chair. Then I made tea.","No me acuerdo. Leía en esta silla. Luego hice té."],["Hmm. I was reading... then tea... then the cat.","Mmm. Leía... luego el té... luego el gato."]],ask:["remember","Have in your mind; not forget.","Remember = recordar."],
   nt:"In = en, dentro; on = sobre; under = debajo de; behind = detrás de; between = entre; next to = junto a.",
   npc:["If I saw them last, dear, I'd know where they are! ...I was reading here. Then I made tea. Then the neighbor's cat came in.","¡Si los hubiera visto, tesoro, sabría dónde están! ...Leía aquí. Luego hice té. Luego entró el gato del vecino."],opts:[
   O("Did you look under the chair?","¿Buscó debajo de la silla?","ok",{go:"under"}),
   O("I'll look in the kitchen, next to the tea.","Yo busco en la cocina, junto al té.","ok",{go:"kit"})]},
  {id:"under",nt:"(Debajo de la silla hay: un botón, once pesos mexicanos y un gato.) Not mine = no es mío.",
   npc:["Under the chair? Go and see. My knees don't visit that part of the house.","¿Debajo de la silla? Vaya a ver. Mis rodillas ya no visitan esa parte de la casa."],go:"keys",opts:[O("There's a button, some coins... and a cat. No glasses.","Hay un botón, unas monedas... y un gato. Lentes, no.")]},
  {id:"kit",nt:"Fridge = refrigerador. In the fridge / on the fridge = dentro / encima. (Las llaves... ¡en la mantequilla!)",
   npc:["Look in the fridge, too. On Tuesday I found my hat there.","Mire también en el refrigerador. El martes encontré ahí mi sombrero."],go:"keys",opts:[O("No glasses. But there are keys in the butter.","Lentes, no. Pero hay unas llaves en la mantequilla.")]},
  {id:"keys",easy:[["I forget everything today! What was the name of the movie? I know it!","¡Hoy se me olvida todo! ¿Cómo se llamaba la película? ¡Me lo sé!"],["And the movie! It's on the tip of my tongue!","¡Y la película! ¡La tengo en la punta de la lengua!"]],ask:["on the tip of my tongue","I almost remember the word.","On the tip of my tongue = en la punta de la lengua."],
   nt:"On the tip of my tongue = en la punta de la lengua. ¡Igualita que en español!",
   npc:["I'd lose my head if it weren't attached! And the movie! Henry asked me the name... It's on the tip of my tongue! There's a man... and a boat... and it's very cold.","¡No pierdo la cabeza porque la llevo pegada! ¡Y la película! Henry me preguntó el nombre... ¡La tengo en la punta de la lengua! Hay un hombre... y un barco... y hace mucho frío."],opts:[
   O("A big boat? With ice? And a very long door?","¿Un barco grande? ¿Con hielo? ¿Y una puerta muy larga?","ok",{go:"head"}),
   O("“Titanic”!","¡“Titanic”!","ok",{go:"head"}),
   O("Take out your tongue, I'll read it.","Saque la lengua y se lo leo.","bad",{fb:["Ha! It's an idiom. Help her: A big boat? With ice?","¡Ja! Es una expresión. Ayúdala: A big boat? With ice?"]})]},
  {id:"head",easy:[["YES! That one! You are a genius. But... my glasses?","¡SÍ! ¡Esa! Usted es un genio. Pero... ¿y mis lentes?"],["THAT'S it! Now, the glasses!","¡ESA! ¡Ahora, los lentes!"]],ask:["wear","Have clothes or glasses on your body.","Wear = llevar puesto."],
   nt:"(La miras bien. En su pelo blanco brilla algo. Son dos cosas. Tienen vidrio.) On your head = en la cabeza.",
   npc:["YES! That's the one! It's three hours long, and I can't see! What am I going to do?","¡SÍ! ¡Esa es! ¡Dura tres horas y no veo nada! ¿Qué voy a hacer?"],opts:[
   O("Bet... they're on your head.","Bet... los tiene en la cabeza.","ok",{go:"door"}),
   O("I found them! Don't move. (You take them from her hair.)","¡Los encontré! No se mueva. (Se los sacas del pelo.)","ok",{go:"door"}),
   O("They're in your head.","Están en su cabeza.","bad",{fb:["IN your head = in your imagination! They're ON your head.","IN your head = ¡en su imaginación! Están ON your head."]})]},
  {id:"door",by:"henry",nt:"Shall we? = ¿vamos? (elegantísimo). Matching = que combinan. (Henry trae boletos y... dos zapatos diferentes.)",
   npc:["(DING DONG.) Good evening, Bet. Good evening, neighbor. I would have come sooner, but I couldn't find my glasses. (They're on HIS head.) Mildred is in the car. Shall we?","(DIN DON.) Buenas noches, Bet. Buenas noches a todos. Habría llegado antes, pero no encontraba mis lentes. (Los tiene en la cabeza.) Mildred está en el carro. ¿Vamos?"],opts:[
   O("What a team! Have fun at the movies!","¡Qué equipo! ¡Diviértanse en el cine!","ok",{out:"good",re:["(Bet, putting Henry's glasses on his nose.) One hundred and fifty-three years between us, and one good pair of eyes. YOURS, dear. Come with us!","(Bet le pone los lentes a Henry.) Ciento cincuenta y tres años entre los dos y un solo par de ojos buenos. Los SUYOS, tesoro. ¡Venga con nosotros!"]}),
   O("Henry, touch your head. Bet, take your keys. They're in the butter.","Henry, tóquese la cabeza. Bet, sus llaves. Están en la mantequilla.","ok",{out:"good",re:["(Everybody checks everything: glasses, keys, tickets.) Ready! ...Where did we park the car?","(Todos revisan todo: lentes, llaves, boletos.) ¡Listo! ...¿Dónde dejamos el carro?"]}),
   O("I'm going home. I think I left the stove on.","Me voy a mi casa. Creo que dejé la estufa prendida.","ok",{out:"fair",re:["See, Henry? It's contagious! Run, dear!","¿Ve, Henry? ¡Es contagioso! ¡Corra, tesoro!"]})]}]}}},
/* 6 ---------- the yard sale ---------- */
{id:"b_sale",lv:2,who:["bet"],cast:["bet","henry"],help:1,title:["The yard sale","La venta de patio"],
 sum:["Bet is selling forty years of things on the grass. Today you're on her side of the table: you sell, and people want to pay less.","Bet vende en el pasto las cosas de cuarenta años. Hoy estás de su lado de la mesa: tú vendes y la gente quiere pagar menos."],idioms:["dirtcheap","talkinto"],
 keys:[["How much is this?","¿Cuánto cuesta esto?"],["Would you take five for it?","¿Me lo deja en cinco?"],["I can do seven.","Se lo dejo en siete."],["It works perfectly.","Funciona perfecto."],["That one's not for sale.","Ese no se vende."],["It's a deal!","¡Trato hecho!"]],
 make(c){return{task:["Saturday, 8 a.m. Three tables, forty years of treasures and a box of change. Henry is the first customer.","Sábado, 8 de la mañana. Tres mesas, cuarenta años de tesoros y una caja con cambio. Henry es el primer cliente."],turns:[
  {easy:[["You sell, and I tell the stories. Put the prices, please.","Usted vende y yo cuento las historias. Ponga los precios, por favor."],["You handle the money, I'll handle the stories!","¡Usted el dinero y yo las historias!"]],ask:["yard sale","When you sell your old things in front of your house.","Yard sale / garage sale = venta de patio."],
   nt:"Yard sale / garage sale: típico del sábado temprano. Se regatea siempre, y casi todo cuesta entre 25 centavos y 10 dólares.",
   npc:[c.g[0]+" I'm good with stories and terrible with money. You sell! How much for this lamp?",c.g[1]+" Soy buena con las historias y malísima con el dinero. ¡Venda usted! ¿A cuánto ponemos esta lámpara?"],opts:[
   O("Eight dollars. So they can ask for less.","Ocho dólares. Así pueden pedir rebaja.","ok",{go:"henry"}),
   O("Does it work? Then five.","¿Funciona? Entonces cinco.","ok",{go:"henry"}),
   O("Four hundred dollars.","Cuatrocientos dólares.","bad",{fb:["At a yard sale? You'd keep it forever! Say: Eight dollars.","¿En una venta de patio? ¡No se vende nunca! Di: Eight dollars."]})]},
  {id:"henry",by:"henry",easy:[["Good morning. How much does this radio cost? Does it work?","Buenos días. ¿Cuánto cuesta este radio? ¿Funciona?"],["Morning! What do you want for the radio?","¡Buenas! ¿Cuánto pide por el radio?"]],ask:["work","If a machine works, it's not broken.","Work = funcionar (y trabajar)."],
   nt:"Does it work? = ¿funciona? (no “function”). It works perfectly = funciona perfecto.",
   npc:["Good morning! What a beautiful radio! How much is it? And does it work?","¡Buenos días! ¡Qué radio tan lindo! ¿Cuánto cuesta? ¿Y funciona?"],opts:[
   O("It works perfectly! It's ten dollars.","¡Funciona perfecto! Cuesta diez dólares.","ok",{go:"less"}),
   O("Ten dollars. Listen! (CRRR... jazz.)","Diez dólares. ¡Oiga! (CRRR... jazz.)","ok",{go:"less"}),
   O("It walks very well.","Camina muy bien.","bad",{fb:["Machines work, they don't walk! Say: It works perfectly!","¡Las máquinas “work”, no “walk”! Di: It works perfectly!"]})]},
  {id:"less",by:"henry",easy:[["Ten is much. Can you accept five?","Diez es mucho. ¿Acepta cinco?"],["Would you take five for it?","¿Me lo deja en cinco?"]],ask:["take","Would you take five? = Would you accept five dollars?","Take (aquí) = aceptar un precio."],
   nt:"Would you take...? = ¿me lo deja en...? Respuesta clásica: encontrarse a la mitad. I can do seven = se lo dejo en siete.",
   npc:["Ten? Would you take five for it?","¿Diez? ¿Me lo deja en cinco?"],opts:[
   O("I can do seven, and I'll throw in this cup.","Se lo dejo en siete y le regalo esta taza.","ok",{go:"talk"}),
   O("Seven fifty. It has jazz inside!","Siete cincuenta. ¡Trae jazz adentro!","ok",{go:"talk"}),
   O("Take it or leave this house!","¡Tómelo o váyase de esta casa!","rude",{go:"talk"})]},
  {id:"talk",by:"henry",easy:[["Good price! You convinced me. Mildred will be angry. We have four radios.","¡Buen precio! Me convenció. Mildred se va a enojar. Tenemos cuatro radios."],["Dirt cheap! You talked me into it!","¡Regalado! ¡Me convenció!"]],ask:["talk into","Make a person say yes with words.","Talk into = convencer."],
   nt:"Dirt cheap = baratísimo (barato como la tierra). You talked me into it = me convenció. Lo contrario: talk out of.",
   npc:["Dirt cheap! You talked me into it! (He looks around.) If Mildred asks, I bought it in 1960.","¡Regalado! ¡Me convenció! (Mira a los lados.) Si Mildred pregunta, lo compré en 1960."],opts:[
   O("It's our secret. Have a good day, Henry!","Es nuestro secreto. ¡Buen día, Henry!","ok",{go:"coat"}),
   O("Seven dollars. Thank you! Next!","Siete dólares. ¡Gracias! ¡El siguiente!","ok",{go:"coat"})]},
  {id:"coat",by:"bet",easy:[["Wait! Do not sell that coat! It was my husband's.","¡Espere! ¡No venda ese abrigo! Era de mi esposo."],["Not the coat! ...That one's not for sale.","¡El abrigo no! ...Ese no se vende."]],ask:["for sale","You can buy it.","For sale = en venta."],
   nt:"For sale = en venta; on sale = rebajado. Not for sale = no se vende. (Alguien ya tenía el abrigo en la mano.)",
   npc:["(A young woman takes a gray coat from the table. Bet's face changes.) Oh... I didn't know that I put that one there.","(Una muchacha toma de la mesa un abrigo gris. A Bet le cambia la cara.) Ay... no sabía que había puesto ese ahí."],opts:[
   O("I'm sorry, miss. That one's not for sale.","Disculpe, señorita. Ese no se vende.","ok",{go:"girl"}),
   O("Bet, do you want to keep it?","Bet, ¿se lo quiere quedar?","ok",{go:"girl"}),
   O("It's not on sale.","No está rebajado.","bad",{fb:["ON sale = cheaper. You mean: It's not FOR sale.","ON sale = rebajado. Quieres decir: It's not FOR sale."]})]},
  {id:"girl",by:"bet",nt:"Job interview = entrevista de trabajo. It suits you = le queda bien. My husband would say... = mi esposo diría...",
   npc:["(The young woman: “Of course. I'm sorry. It's just that I have a job interview tomorrow, and it's so cold.” Bet looks at her for a long time.) ...Try it on, dear.","(La muchacha: “Claro. Perdón. Es que mañana tengo una entrevista de trabajo y hace tanto frío”. Bet la mira un buen rato.) ...Pruébeselo, tesoro."],opts:[
   O("(You bring the mirror from the table. Five dollars.)","(Traes el espejo de la mesa. Cinco dólares.)","ok",{go:"end"}),
   O("It suits her, Bet.","Le queda bien, Bet.","ok",{go:"end"})]},
  {id:"end",by:"bet",nt:"It belongs to = le pertenece a. Hang in a closet = colgar en un clóset. A story goes with it = trae una historia.",
   npc:["He wore it to HIS first interview. He got the job. (She buttons it.) A coat isn't happy in a closet. It's a gift, dear. But a story goes with it. Sit down.","Lo llevó a SU primera entrevista. Le dieron el trabajo. (Se lo abotona.) Un abrigo no es feliz en un clóset. Es un regalo, tesoro. Pero viene con una historia. Siéntese."],opts:[
   O("(You put a sign on the table: “BACK IN TEN MINUTES.”)","(Pones un letrero en la mesa: “VOLVEMOS EN DIEZ MINUTOS”.)","ok",{out:"good",re:["(One hour later. You sold eleven things and made sixty-one dollars.) And I didn't cry. Well. Once. ...She has pockets full of his candy.","(Una hora después. Vendiste once cosas y ganaron sesenta y un dólares.) Y no lloré. Bueno. Una vez. ...Lleva los bolsillos llenos de sus caramelos."]}),
   O("You're something special, Bet.","Usted es alguien muy especial, Bet.","ok",{out:"good",re:["I'm an old lady with too many lamps. (She takes your hand.) Thank you for asking me if I wanted to keep it.","Soy una señora mayor con demasiadas lámparas. (Te toma la mano.) Gracias por preguntarme si lo quería conservar."]}),
   O("That was twenty dollars, Bet!","¡Eran veinte dólares, Bet!","ok",{out:"fair",re:["(She laughs.) I told you, dear: terrible with money! Quick, sell the raisin cake before anybody tries it.","(Se ríe.) Se lo dije, tesoro: ¡malísima con el dinero! Rápido, venda el pastel de pasas antes de que alguien lo pruebe."]})]}]}}},

/* 7 ---------- Bet falls ---------- */
{id:"b_fall",lv:2,who:["bet"],cast:["bet"],help:1,title:["Don't move, Bet!","¡No se mueva, Bet!"],
 sum:["You find Bet on the kitchen floor. Stay calm, ask the right questions, and call 911.","Encuentras a Bet en el piso de la cocina. Mantén la calma, haz las preguntas correctas y llama al 911."],idioms:["scaredeath","knockwood"],
 keys:[["Don't move!","¡No se mueva!"],["Where does it hurt?","¿Dónde le duele?"],["Did you hit your head?","¿Se golpeó la cabeza?"],["I'm calling 911.","Voy a llamar al 911."],["She fell in the kitchen.","Se cayó en la cocina."],["Help is on the way.","La ayuda ya viene."]],
 make(c){return{task:["You bring Bet her newspaper. The door is open. “Bet?” Nobody answers. Then you hear a small voice from the kitchen.","Le llevas el periódico a Bet. La puerta está abierta. “¿Bet?” Nadie contesta. Luego oyes una vocecita desde la cocina."],turns:[
  {easy:[["I am here, on the floor. I fell from the chair.","Estoy aquí, en el piso. Me caí de la silla."],["Down here, dear. I took a little fall.","Aquí abajo, tesoro. Me caí un poquito."]],ask:["fall","Go down to the ground by accident.","Fall (fell, fallen) = caerse."],
   nt:"Fall, fell, fallen = caerse. Floor = piso (dentro); ground = suelo (fuera). NO levantes a nadie que se cayó: puede empeorar.",
   npc:["Down here, dear. I was only changing a light bulb. The chair had other ideas.","Aquí abajo, tesoro. Solo cambiaba un foco. La silla tenía otros planes."],opts:[
   O("Bet! Don't move! I'm here.","¡Bet! ¡No se mueva! Aquí estoy.","ok",{go:"hurt"}),
   O("You scared me to death! Don't get up!","¡Me dio un susto de muerte! ¡No se levante!","ok",{go:"hurt"}),
   O("Come on, up! Up!","¡Ándele, arriba! ¡Arriba!","bad",{fb:["NO! Never lift a person who fell. Say: Don't move! I'm here.","¡NO! Nunca levantes a alguien que se cayó. Di: Don't move! I'm here."]})]},
  {id:"hurt",easy:[["I am fine. Only my hip hurts. And my wrist.","Estoy bien. Solo me duele la cadera. Y la muñeca."],["I'm fine, I'm fine! ...Ow. Not fine.","¡Estoy bien, estoy bien! ...Ay. No estoy bien."]],ask:["hip","The part where your leg meets your body.","Hip = cadera."],
   nt:"Hip = cadera; wrist = muñeca; elbow = codo; shoulder = hombro. Where does it hurt? = ¿dónde le duele?",
   npc:["I'm perfectly fine! Just give me your hand and... OW. Ow, ow, ow.","¡Estoy perfecta! Solo deme la mano y... AY. Ay, ay, ay."],opts:[
   O("Where does it hurt? Did you hit your head?","¿Dónde le duele? ¿Se golpeó la cabeza?","ok",{go:"head"}),
   O("Stay there, please. Show me where it hurts.","Quédese ahí, por favor. Enséñeme dónde le duele.","ok",{go:"head"}),
   O("Where it hurts you?","¿Dónde le duele?","bad",{fb:["In the question, add “does”: Where does it hurt?","En la pregunta falta “does”: Where does it hurt?"]})]},
  {id:"head",easy:[["My hip hurts. No, I did not hit my head. Do not call anybody!","Me duele la cadera. No, no me golpeé la cabeza. ¡No llame a nadie!"],["My hip. The head's fine. And no ambulance! All that noise!","La cadera. La cabeza está bien. ¡Y nada de ambulancia! ¡Qué escándalo!"]],ask:["hit","Touch something hard, with force.","Hit = golpear(se)."],
   nt:"Mucha gente mayor dice que no por vergüenza o por el costo. Con una caída y dolor de cadera: SIEMPRE se llama.",
   npc:["The hip. My head is fine: I know what day it is, and who the president is, and I don't like it. But no ambulance! What will the neighbors say?","La cadera. La cabeza está bien: sé qué día es y quién es el presidente, y no me gusta. ¡Pero nada de ambulancia! ¿Qué van a decir los vecinos?"],opts:[
   O("They'll say that you're smart. I'm calling 911.","Van a decir que es muy sensata. Voy a llamar al 911.","ok",{go:"nine"}),
   O("Let them talk. Your hip is more important.","Que hablen. Su cadera es más importante.","ok",{go:"nine"})]},
  {id:"nine",nt:"Al 911: qué pasó + edad + si está consciente + dirección. NO cuelgues hasta que te digan. (Oyes: “911, what's your emergency?”)",
   npc:["...All right. But YOU talk. (“911. What's your emergency?”)","...Está bien. Pero habla USTED. (“911. ¿Cuál es su emergencia?”)"],opts:[
   O("My neighbor fell in the kitchen. She's seventy-five, and her hip hurts.","Mi vecina se cayó en la cocina. Tiene setenta y cinco años y le duele la cadera.","ok",{go:"addr"}),
   O("We need an ambulance, please. An older lady fell. She's awake.","Necesitamos una ambulancia, por favor. Se cayó una señora mayor. Está consciente.","ok",{go:"addr"}),
   O("My neighbor felt in the kitchen.","Mi vecina sintió en la cocina.","bad",{fb:["Felt = sintió. Fall > FELL: My neighbor fell in the kitchen.","Felt = sintió. Fall > FELL: My neighbor fell in the kitchen."]})]},
  {id:"addr",nt:"Help is on the way = la ayuda ya viene. Mientras tanto: cobija, no darle comida ni agua, y platicar.",
   npc:["(“They're on the way. Seven minutes. Keep her warm. No food, no water. And keep talking to her.”) What did they say? Is it going to be loud?","(“Ya van en camino. Siete minutos. Que no se enfríe. Nada de comida ni agua. Y siga hablando con ella”.) ¿Qué dijeron? ¿Va a venir con sirena?"],opts:[
   O("Help is on the way. Here's a blanket. Are you cold?","Ya viene la ayuda. Aquí tiene una cobija. ¿Tiene frío?","ok",{go:"wait"}),
   O("Seven minutes. Tell me something. What's the past of “lie down”?","Siete minutos. Cuénteme algo. ¿Cuál es el pasado de “lie down”?","ok",{go:"wait"})]},
  {id:"wait",nt:"Knock on wood = toco madera. Lie, lay, lain = acostarse, el verbo más odiado del inglés. (¡Le brillan los ojos!)",
   npc:["Lay! Lie, lay, lain! NOBODY gets it right! ...(She holds your hand.) I've never broken a bone in my life, knock on wood. Can you reach the table, dear? Knock for me.","¡Lay! ¡Lie, lay, lain! ¡NADIE lo dice bien! ...(Te toma la mano.) Nunca me he roto un hueso, toco madera. ¿Alcanza la mesa, tesoro? Toque por mí."],opts:[
   O("(Knock, knock.) Done. I'm not going anywhere.","(Toc, toc.) Listo. No me muevo de aquí.","ok",{go:"end"}),
   O("(Knock, knock.) Listen! They're here!","(Toc, toc.) ¡Oiga! ¡Ya llegaron!","ok",{go:"end"})]},
  {id:"end",nt:"X-ray = radiografía. Bruise = moretón. (Dos horas después: ¡no hay fractura!) Grab bar = barra para agarrarse.",
   npc:["(Two hours later, at the hospital.) No fracture! Just a bruise like a map of Australia. The doctor was one of my students. He said that you did everything right.","(Dos horas después, en el hospital.) ¡Sin fractura! Solo un moretón como un mapa de Australia. El doctor fue alumno mío. Dijo que usted hizo todo bien."],opts:[
   O("From today, I change the light bulbs. Promise me!","Desde hoy, los focos los cambio yo. ¡Prométamelo!","ok",{out:"good",re:["I promise. (She crosses her fingers.) ...I saw you looking. FINE. I really promise.","Lo prometo. (Cruza los dedos.) ...Ya vi que me vio. BUENO. Lo prometo de verdad."]}),
   O("Here's my number, in very big letters, for your fridge.","Aquí está mi número, en letras enormes, para su refrigerador.","ok",{out:"good",re:["(She reads it without her glasses.) ...I've had many neighbors in forty years, dear. (She doesn't finish. It isn't necessary.)","(Lo lee sin lentes.) ...He tenido muchos vecinos en cuarenta años, tesoro. (No termina la frase. No hace falta.)"]}),
   O("What's the past of “knock on wood”?","¿Cuál es el pasado de “knock on wood”?","ok",{out:"fair",re:["Knocked! Regular! ...Oh, it hurts when I laugh. Stop it. No, don't stop.","¡Knocked! ¡Regular! ...Ay, me duele al reírme. Basta. No, siga."]})]}]}}},

/* 8 ---------- New York stories ---------- */
{id:"b_ny",lv:2,who:["bet"],cast:["bet"],help:1,title:["A photo from New York","Una foto de Nueva York"],
 sum:["You find a photo of a girl on a roof in New York. It's Bet, in 1970. Ask about the past, and find out how she met her husband.","Encuentras la foto de una muchacha en una azotea de Nueva York. Es Bet, en 1970. Pregunta por el pasado y descubre cómo conoció a su esposo."],idioms:["bigapple","bluemoon"],
 keys:[["Who's this in the photo?","¿Quién es esta de la foto?"],["Where was it taken?","¿Dónde la tomaron?"],["What was it like?","¿Cómo era?"],["How did you two meet?","¿Cómo se conocieron?"],["Did you use to dance?","¿Usted bailaba?"],["Do you miss it?","¿Lo extraña?"]],
 make(c){return{task:["It's raining, and you're helping Bet with her old photos. One falls on the floor. A girl with a very short skirt is dancing on a roof.","Llueve y ayudas a Bet con sus fotos viejas. Una cae al piso. Una muchacha de falda cortísima baila en una azotea."],turns:[
  {easy:[["What did you find? Oh! I forgot that photo!","¿Qué encontró? ¡Ay! ¡Se me había olvidado esa foto!"],["What have you got there? Oh, my!","¿Qué tiene ahí? ¡Ay, Dios!"]],ask:["roof","The top of a building, outside.","Roof = techo, azotea."],
   nt:"Who's this? = ¿quién es? (para fotos y teléfono). Roof = techo por fuera; ceiling = por dentro.",
   npc:["What did you find, dear? (She sees it. She puts a hand on her mouth.) Oh, my goodness.","¿Qué encontró, tesoro? (La ve. Se tapa la boca.) Ay, Dios mío."],opts:[
   O("Bet! Who's this in the photo?","¡Bet! ¿Quién es esta de la foto?","ok",{go:"me"}),
   O("Is this YOU? In that SKIRT?","¿Esta es USTED? ¿Con esa FALDA?","ok",{go:"me"})]},
  {id:"me",easy:[["It is me. I was nineteen. It was in New York City.","Soy yo. Tenía diecinueve. Fue en Nueva York."],["Yours truly! Nineteen! The Big Apple, 1970!","¡Una servidora! ¡Diecinueve! ¡La Gran Manzana, 1970!"]],ask:["the Big Apple","New York City.","The Big Apple = Nueva York."],
   nt:"The Big Apple = la Gran Manzana. What was it like? = ¿cómo era? (no “How was it like?”).",
   npc:["That's me! Nineteen years old! On a roof in the Big Apple, in the summer of 1970!","¡Soy yo! ¡Con diecinueve años! ¡En una azotea de la Gran Manzana, en el verano de 1970!"],opts:[
   O("What was it like?","¿Cómo era?","ok",{go:"like"}),
   O("What was New York like in those days?","¿Cómo era Nueva York en aquel tiempo?","ok",{go:"like"}),
   O("How was it like?","¿Cómo era?","bad",{fb:["With “like,” use WHAT: What was it like?","Con “like” va WHAT: What was it like?"]})]},
  {id:"like",easy:[["It was hot, noisy, dirty and wonderful. We were five girls in two rooms.","Era calurosa, ruidosa, sucia y maravillosa. Éramos cinco muchachas en dos cuartos."],["Hot, loud, filthy... and heaven!","Calor, ruido, mugre... ¡y la gloria!"]],ask:["noisy","With a lot of noise.","Noisy = ruidoso."],
   nt:"Used to = antes, solía (algo que ya no pasa): We used to dance = bailábamos. Se dice “yústu”.",
   npc:["Hot, noisy, dirty and wonderful! Five girls, two rooms, one mirror. When it was too hot to sleep, we used to go up on the roof and dance until the milkman came.","¡Calurosa, ruidosa, sucia y maravillosa! Cinco muchachas, dos cuartos, un espejo. Cuando el calor no dejaba dormir, subíamos a la azotea y bailábamos hasta que llegaba el lechero."],opts:[
   O("Is that how you met your husband?","¿Así conoció a su esposo?","ok",{go:"met"}),
   O("Who took the photo?","¿Quién tomó la foto?","ok",{go:"met"})]},
  {id:"met",easy:[["He lived in the next building. He took the photo from his roof!","Vivía en el edificio de al lado. ¡Tomó la foto desde su azotea!"],["The boy next door! From the other roof!","¡El muchacho de al lado! ¡Desde la otra azotea!"]],ask:["next door","In the house or building beside yours.","Next door = al lado."],
   nt:"How did you meet? = ¿cómo se conocieron? Meet = conocer por primera vez; know = conocer (ya).",
   npc:["HE did. Robert. He lived in the next building. He shouted, “Hey, miss! Can I send you this picture?” And I shouted, “It's CAN I or MAY I?”","ÉL. Robert. Vivía en el edificio de al lado. Gritó: “¡Oiga, señorita! ¿Le puedo mandar esta foto?”. Y yo le grité: “¿Se dice CAN I o MAY I?”"],opts:[
   O("You corrected his grammar? From a ROOF?","¿Le corrigió la gramática? ¿Desde una AZOTEA?","ok",{go:"date"}),
   O("Ha! And what did he say?","¡Ja! ¿Y qué dijo él?","ok",{go:"date"}),
   O("When did you know him?","¿Cuándo lo supo conocer?","bad",{fb:["For the first time, use “meet”: When did you meet him?","La primera vez es “meet”: When did you meet him?"]})]},
  {id:"date",nt:"May I = pedir permiso con elegancia; can I = normal. The rest is history = y lo demás es historia.",
   npc:["He said, “MAY I marry you?” (She laughs, and then she looks at the window.) Four months later, I said, “You may.”","Dijo: “¿MAY I casarme con usted?”. (Se ríe, y luego mira por la ventana.) Cuatro meses después le dije: “You may”."],opts:[
   O("That's the best love story I've ever heard.","Es la mejor historia de amor que he oído.","ok",{go:"back"}),
   O("Did you two ever go back to that roof?","¿Volvieron alguna vez a esa azotea?","ok",{go:"back"})]},
  {id:"back",easy:[["Almost never. We went only on our anniversary. The last time was many years ago.","Casi nunca. Solo íbamos en el aniversario. La última vez fue hace muchos años."],["Once in a blue moon.","De Pascuas a Ramos."]],ask:["once in a blue moon","Almost never.","Once in a blue moon = muy de vez en cuando."],
   nt:"Once in a blue moon = de Pascuas a Ramos (la “luna azul” es la segunda luna llena del mes: hay una cada dos o tres años).",
   npc:["Once in a blue moon. The last time, he was already sick. We couldn't dance, so we stood there and listened. (Silence. The rain.) The radio is on that shelf, you know.","Muy de vez en cuando. La última vez él ya estaba enfermo. No podíamos bailar, así que nos quedamos ahí oyendo. (Silencio. La lluvia.) El radio está en ese estante, ¿sabe?"],opts:[
   O("(You turn on the radio.) MAY I have this dance?","(Enciendes el radio.) ¿MAY I bailar esta pieza con usted?","ok",{go:"end"}),
   O("Do you miss it? New York?","¿Extraña Nueva York?","ok",{go:"miss"})]},
  {id:"miss",nt:"What I miss = lo que extraño. Being nineteen = tener diecinueve.",
   npc:["New York, no. Too many stairs. I miss being nineteen, and somebody shouting from the next roof.","Nueva York, no. Demasiadas escaleras. Extraño tener diecinueve años y que alguien me grite desde la otra azotea."],go:"end",opts:[O("(You go outside, in the rain, and shout.) HEY, MISS! MAY I HAVE THIS DANCE?","(Sales a la lluvia y gritas.) ¡OIGA, SEÑORITA! ¿MAY I BAILAR ESTA PIEZA CON USTED?")]},
  {id:"end",nt:"(Bailan despacio en la sala, entre las fotos. La cadera de Bet hace “clic”.) Frame = marco para fotos.",
   npc:["You MAY. (She dances very well. Her hip says “click.”) ...Do you know what I'm going to do, dear? I'm going to put that photo on the wall. With the skirt!","You MAY. (Baila muy bien. Su cadera hace “clic”.) ...¿Sabe qué voy a hacer, tesoro? Voy a poner esa foto en la pared. ¡Con todo y falda!"],opts:[
   O("In the living room, where everybody can see it!","¡En la sala, donde la vea todo el mundo!","ok",{out:"good",re:["(The next day, Henry comes in, sees the wall, and drops his hat.) “Elizabeth WALKER!” (She has never been so happy.)","(Al otro día entra Henry, ve la pared y se le cae el sombrero.) “¡Elizabeth WALKER!” (Nunca estuvo tan contenta.)"]}),
   O("Let me take a new one. Same dance. You at seventy-five.","Déjeme tomarle una nueva. El mismo baile. Usted a los setenta y cinco.","ok",{out:"good",re:["(Click.) Put them together. (She looks at them for a long time.) Same girl. Better grammar.","(Clic.) Póngalas juntas. (Las mira mucho rato.) La misma muchacha. Mejor gramática."]}),
   O("My feet hurt. Is there tea?","Me duelen los pies. ¿Hay té?","ok",{out:"fair",re:["At YOUR age? Ha! Sit down, dear. The old lady will make it.","¿A SU edad? ¡Ja! Siéntese, tesoro. La señora mayor lo prepara."]})]}]}}},

/* 9 ---------- the storm ---------- */
{id:"b_storm",lv:2,who:["bet"],cast:["bet","tyler"],help:1,title:["The night without lights","La noche sin luz"],
 sum:["A big storm, no electricity, and Bet is alone. Find the candles, help Tyler, and make dinner with what there is.","Gran tormenta, se va la luz y Bet no tiene compañía. Busca las velas, ayuda a Tyler y prepara la cena con lo que hay."],idioms:["catsdogs","weatherstorm"],
 keys:[["The power is out.","Se fue la luz."],["Do you have a flashlight?","¿Tiene una linterna?"],["Stay away from the windows.","Aléjese de las ventanas."],["Unplug the TV.","Desenchufe la tele."],["When will it come back?","¿Cuándo va a volver?"],["You can stay here tonight.","Puede quedarse aquí esta noche."]],
 make(c){return{task:["8 p.m. Thunder! All the lights on Main Street go out. You take your flashlight and run to Bet's door.","8 de la noche. ¡Truenos! Se apagan todas las luces de Main Street. Tomas tu linterna y corres a la puerta de Bet."],turns:[
  {easy:[["Who is it? Come in, it is raining so hard!","¿Quién es? ¡Pase, llueve muchísimo!"],["Come in, come in! It's raining cats and dogs!","¡Pase, pase! ¡Llueve a cántaros!"]],ask:["rain cats and dogs","Rain very hard.","Rain cats and dogs = llover a cántaros."],
   nt:"It's raining cats and dogs = llueve a cántaros (gatos y perros). La gente joven dice más “It's pouring!”.",
   npc:["Who's there? Oh, dear, come in! It's raining cats and dogs!","¿Quién es? ¡Ay, tesoro, pase! ¡Llueve a cántaros!"],opts:[
   O("The power is out on the whole street. Are you okay?","Se fue la luz en toda la calle. ¿Está bien?","ok",{go:"light"}),
   O("I think I stepped on a small dog. Are you all right?","Creo que pisé un perrito. ¿Está bien?","ok",{go:"light"}),
   O("The light went away on vacation.","La luz se fue de vacaciones.","bad",{fb:["Cute! But we say: The power is out.","¡Simpático! Pero se dice: The power is out."]})]},
  {id:"light",easy:[["I am fine. I have candles, but I cannot find the matches in the dark.","Estoy bien. Tengo velas, pero en lo oscuro no encuentro los cerillos."],["Fine! But the matches are... somewhere.","¡Bien! Pero los cerillos están... por ahí."]],ask:["match","A little stick to make fire.","Match = cerillo, fósforo (y también partido)."],
   nt:"Candle = vela; match = cerillo; flashlight = linterna; drawer = cajón. Más seguro que velas: linternas.",
   npc:["I'm fine! I've seen worse. I have candles, but the matches are in one of nineteen drawers.","¡Estoy bien! He visto peores. Tengo velas, pero los cerillos están en uno de diecinueve cajones."],opts:[
   O("I have a flashlight. It's safer than candles.","Tengo una linterna. Es más segura que las velas.","ok",{go:"plug"}),
   O("I'll open the drawers, and you tell me when to stop.","Yo abro los cajones y usted me dice cuándo parar.","ok",{go:"draw"})]},
  {id:"draw",nt:"Top drawer = cajón de arriba; bottom = de abajo; third from the left = el tercero desde la izquierda.",
   npc:["(Drawer one: forks. Two: 1998 batteries. Three: ANOTHER raisin cake.) Third from the left. No, the other left.","(Cajón uno: tenedores. Dos: pilas de 1998. Tres: OTRO pastel de pasas.) El tercero desde la izquierda. No, la otra izquierda."],go:"plug",opts:[O("Matches! Finally! Now, the storm. What do we do first?","¡Cerillos! ¡Por fin! Ahora, la tormenta. ¿Qué hacemos primero?")]},
  {id:"plug",easy:[["BOOM! That thunder was very near! What do we do?","¡BUM! ¡Ese trueno estuvo muy cerca! ¿Qué hacemos?"],["BOOM! Good heavens! That was close!","¡BUM! ¡Santo cielo! ¡Qué cerca!"]],ask:["thunder","The loud noise in a storm.","Thunder = trueno; lightning = relámpago."],
   nt:"En una tormenta: lejos de las ventanas, desenchufar la tele y la computadora, y no abrir el refrigerador (aguanta frío 4 horas).",
   npc:["(BOOM!) Good heavens! That was close! What should we do?","(¡BUM!) ¡Santo cielo! ¡Qué cerca! ¿Qué hacemos?"],opts:[
   O("Stay away from the windows. I'll unplug the TV.","Aléjese de las ventanas. Yo desenchufo la tele.","ok",{go:"door"}),
   O("Unplug everything, and don't open the fridge.","Desenchufemos todo y no abra el refrigerador.","ok",{go:"door"}),
   O("Let's go outside and look under a tree!","¡Vamos afuera, debajo de un árbol!","bad",{fb:["NEVER under a tree in a storm! Say: Stay away from the windows. I'll unplug the TV.","¡NUNCA bajo un árbol en una tormenta! Di: Stay away from the windows. I'll unplug the TV."]})]},
  {id:"door",by:"tyler",easy:[["Hello? My mom is at the salon. I am not afraid. But... can I come in?","¿Hola? Mi mamá está en el salón. No tengo miedo. Pero... ¿puedo pasar?"],["Hey. I'm not scared. I was just... in the area.","Hola. No tengo miedo. Solo... andaba por aquí."]],ask:["scared","Feeling fear.","Scared = con miedo."],
   nt:"Scared / afraid = con miedo (con BE: I'm scared). Scary = que da miedo. I'm just checking on you = vengo a ver cómo están.",
   npc:["(KNOCK, KNOCK, KNOCK. Tyler, with a blanket and a very small teddy bear.) Hey. I'm not scared. I'm just checking on YOU. ...BOOM! AAAH!","(TOC, TOC, TOC. Tyler, con una cobija y un osito chiquitito.) Hola. No tengo miedo. Vengo a ver cómo están USTEDES. ...¡BUM! ¡AAAH!"],opts:[
   O("Good, we needed somebody brave. Come in!","Qué bueno, nos hacía falta alguien valiente. ¡Pasa!","ok",{go:"cook"}),
   O("Come in, Tyler. Is the bear scared, too?","Pasa, Tyler. ¿El oso también tiene miedo?","ok",{go:"cook"})]},
  {id:"cook",by:"bet",easy:[["We cannot use the stove. What can we eat? I have bread, cheese and apples.","No podemos usar la estufa. ¿Qué comemos? Tengo pan, queso y manzanas."],["No stove! Bread, cheese, apples... and the cake.","¡Sin estufa! Pan, queso, manzanas... y el pastel."]],ask:["leftovers","Food that you didn't eat yesterday.","Leftovers = sobras."],
   nt:"Weather the storm = capear el temporal (weather también es verbo: aguantar). Picnic se dice igual.",
   npc:["Well, we'll weather the storm together! No stove, though. I have bread, cheese, apples... and a raisin cake.","¡Bueno, capearemos el temporal juntos! Pero sin estufa. Tengo pan, queso, manzanas... y un pastel de pasas."],opts:[
   O("A picnic on the floor! With candles!","¡Un picnic en el piso! ¡Con velas!","ok",{go:"end"}),
   O("Cheese sandwiches! The cake can hold the door closed.","¡Sándwiches de queso! El pastel puede detener la puerta.","ok",{go:"end"})]},
  {id:"end",by:"bet",nt:"Ghost story = historia de fantasmas. (Dos horas después vuelve la luz... y nadie quiere que vuelva.)",
   npc:["(Three sandwiches, two ghost stories and one card game later: CLICK. The lights!) ...Oh. (Everybody looks at the lamp. It's so ugly, with so much light.)","(Tres sándwiches, dos historias de fantasmas y un juego de cartas después: CLIC. ¡La luz!) ...Ah. (Todos miran la lámpara. Qué fea, con tanta luz.)"],opts:[
   O("(You turn off the lamp.) Where were we? The ghost...","(Apagas la lámpara.) ¿En qué íbamos? El fantasma...","ok",{out:"good",re:["...opened the door, and said... (KNOCK, KNOCK, KNOCK!) AAAAH! (It's Sue, with Chinese food.) “Why are you all in the dark?”","...abrió la puerta y dijo... (¡TOC, TOC, TOC!) ¡AAAAH! (Es Sue, con comida china.) “¿Por qué están a oscuras?”"]}),
   O("You can stay at my house tonight, Bet. Tyler, too. And the bear.","Puede quedarse en mi casa esta noche, Bet. Tyler también. Y el oso.","ok",{out:"good",re:["Thank you, dear. But this house and I have weathered many storms. ...Leave me the flashlight. And come for breakfast.","Gracias, tesoro. Pero esta casa y yo hemos capeado muchos temporales. ...Déjeme la linterna. Y venga a desayunar."]}),
   O("Good! I can charge my phone.","¡Qué bueno! Ya puedo cargar mi teléfono.","ok",{out:"fair",re:["(Tyler, sadly, puts the cards away.) “I was winning.” (Bet, quietly:) “No, you weren't, dear.”","(Tyler guarda las cartas con tristeza.) “Iba ganando”. (Bet, bajito:) “No, tesoro, no ibas ganando”."]})]}]}}},

/* 10 ---------- the drums ---------- */
{id:"b_noise",lv:2,who:["bet"],cast:["bet","tyler"],help:1,title:["The drums next door","La batería de al lado"],
 sum:["Tyler bought drums. Bet bought earplugs. Help them talk before somebody calls the police.","Tyler se compró una batería. Bet, tapones para los oídos. Ayúdalos a hablar antes de que alguien llame a la policía."],idioms:["fences","hatchet"],
 keys:[["Could you turn it down?","¿Podrías bajarle?"],["It's too loud.","Está muy fuerte."],["I didn't realize.","No me había dado cuenta."],["What time is okay?","¿A qué hora está bien?"],["Let's agree on some rules.","Pongámonos de acuerdo en unas reglas."],["No hard feelings.","Sin rencores."]],
 make(c){return{task:["It's 10:45 p.m. BOOM, TAP, CRASH! Bet is at your door in her robe, with a very long letter in her hand.","Son las 10:45 de la noche. ¡BUM, TAP, CRASH! Bet está en tu puerta, en bata, con una carta larguísima en la mano."],turns:[
  {easy:[["I cannot sleep! Tyler plays the drums every night!","¡No puedo dormir! ¡Tyler toca la batería todas las noches!"],["That BOY and those DRUMS!","¡Ese MUCHACHO y esa BATERÍA!"]],ask:["drums","The instruments that you hit.","Drums = batería, tambores."],
   nt:"Loud = fuerte, ruidoso; quiet = silencioso. Turn it down = bájale; turn it up = súbele; turn it off = apágalo.",
   npc:["Do you hear THAT? Every night this week! I've written a letter. Four pages. With footnotes.","¿Oye ESO? ¡Todas las noches de esta semana! Escribí una carta. Cuatro páginas. Con notas al pie."],opts:[
   O("It's too loud, you're right. Did you talk to him?","Está muy fuerte, tiene razón. ¿Habló con él?","ok",{go:"letter"}),
   O("Four pages! May I read it?","¡Cuatro páginas! ¿May I leerla?","ok",{go:"letter"})]},
  {id:"letter",easy:[["No. I wrote: “Young man, this is intolerable.” Is it too strong?","No. Escribí: “Joven, esto es intolerable”. ¿Es muy fuerte?"],["“Dear sir, your behavior is an outrage...” Too much?","“Estimado señor, su conducta es un ultraje...”. ¿Es mucho?"]],ask:["complain","Say that you're not happy with something.","Complain = quejarse."],
   nt:"Antes de la carta (o de la policía), se habla. Suavizador perfecto: “Maybe you didn't realize, but...”.",
   npc:["“Dear sir: your nocturnal behavior is an outrage.” I taught him to read! Now he can read THIS!","“Estimado señor: su conducta nocturna es un ultraje”. ¡Yo le enseñé a leer! ¡Pues que lea ESTO!"],opts:[
   O("It's beautiful, but it's a cannon. Let's just talk to him.","Es preciosa, pero es un cañón. Mejor hablemos con él.","ok",{go:"tyler"}),
   O("Maybe he doesn't realize. Come on, I'll go with you.","Quizás no se da cuenta. Vamos, yo le acompaño.","ok",{go:"tyler"}),
   O("Let's break his drums!","¡Rompámosle la batería!","bad",{fb:["That's a crime, and she'd correct the police report! Say: Let's just talk to him.","¡Eso es delito, y ella corregiría el reporte! Di: Let's just talk to him."]})]},
  {id:"tyler",by:"tyler",easy:[["Hi! Did you hear my new song? Do you like it?","¡Hola! ¿Oyeron mi canción nueva? ¿Les gusta?"],["Hey! You heard that? Sick, right?","¡Hola! ¿Oyeron eso? Una locura, ¿no?"]],ask:["sick","Slang: very good. Normal: ill.","Sick = enfermo; en jerga, buenísimo."],
   nt:"Sick (jerga) = buenísimo. ¡Bet va a creer que alguien está enfermo! Could you...? + please + una razón.",
   npc:["(He opens the door. He has sticks in his hair.) Hey! You heard that? Sick, right?","(Abre la puerta. Trae las baquetas en el pelo.) ¡Hola! ¿Oyeron eso? Está enfermo, ¿no?"],opts:[
   O("Tyler, could you turn it down, please? It's almost eleven.","Tyler, ¿podrías bajarle, por favor? Son casi las once.","ok",{go:"real"}),
   O("Maybe you didn't realize, but Bet can hear every note.","Quizás no te diste cuenta, pero Bet oye cada nota.","ok",{go:"real"}),
   O("Shut up your drums!","¡Calla tu batería!","rude",{go:"real"})]},
  {id:"real",by:"tyler",easy:[["Oh no! I did not know! Why did nobody tell me?","¡Ay, no! ¡No sabía! ¿Por qué nadie me dijo?"],["Oh, man! I had no idea! My bad!","¡Ay, no! ¡Ni idea! ¡Culpa mía!"]],ask:["realize","Understand something suddenly.","Realize = darse cuenta (¡no “realizar”!)."],
   nt:"Realize = darse cuenta (FALSO AMIGO: “realizar” es carry out / do). I didn't realize = no me había dado cuenta.",
   npc:["Every... oh no. The window! I practice with the window open! I'm so sorry, Mrs. Walker! I didn't realize! Why didn't you say something?","¿Cada...? Ay, no. ¡La ventana! ¡Practico con la ventana abierta! ¡Perdón, señora Walker! ¡No me di cuenta! ¿Por qué no me dijo?"],opts:[
   O("Bet? Why didn't you?","¿Bet? ¿Por qué no le dijo?","ok",{go:"bet"}),
   O("She wrote you something. ...Short version, Bet!","Le escribió algo. ...¡Versión corta, Bet!","ok",{go:"bet"}),
   O("You must realize your homework.","Debes darte cuenta de tu tarea.","bad",{fb:["Realize = understand, not “do”! Ask: Bet? Why didn't you tell him?","Realize = darse cuenta. Pregunta: Bet? Why didn't you tell him?"]})]},
  {id:"bet",by:"bet",easy:[["I did not want to be the angry old lady of the street.","No quería ser la vieja enojona de la calle."],["Nobody wants to be THAT old lady.","Nadie quiere ser ESA señora."]],ask:["rule","A thing that everybody must respect.","Rule = regla."],
   nt:"Good fences make good neighbors = con reglas claras, buenos vecinos (del poeta Robert Frost, 1914). Bet se lo sabe entero.",
   npc:["(She hides the letter behind her back.) ...I didn't want to be the angry old lady of the street. But the poet said, “Good fences make good neighbors.” We need rules. What time is fair?","(Esconde la carta detrás.) ...No quería ser la vieja enojona de la calle. Pero el poeta dijo: “Con buenas cercas, buenos vecinos”. Hacen falta reglas. ¿Qué horario es justo?"],opts:[
   O("Until eight o'clock, and with the window closed.","Hasta las ocho, y con la ventana cerrada.","ok",{go:"end"}),
   O("From five to seven. And never during tea!","De cinco a siete. ¡Y nunca a la hora del té!","ok",{go:"end"})]},
  {id:"end",by:"tyler",nt:"Bury the hatchet = hacer las paces (enterrar el hacha). No hard feelings = sin rencores. Beat = ritmo, compás.",
   npc:["Deal! No hard feelings, Mrs. Walker? (She shakes his hand. She doesn't let go.) “Young man. Your left hand is slow. You're late on the third beat.” ...WHAT?","¡Trato hecho! ¿Sin rencores, señora Walker? (Ella le da la mano. No se la suelta.) “Joven. Su mano izquierda va lenta. Llega tarde al tercer compás”. ...¿QUÉ?"],opts:[
   O("Bet?! You play the DRUMS?!","¡¿Bet?! ¡¿Usted toca la BATERÍA?!","ok",{out:"good",re:["(Bet, taking the sticks from his hair.) Greenwich Village, 1971. Close the window, dear. (BOOM, TAP, CRASH! It's 10:58. Nobody calls the police.)","(Bet le quita las baquetas del pelo.) Greenwich Village, 1971. Cierre la ventana, tesoro. (¡BUM, TAP, CRASH! Son las 10:58. Nadie llama a la policía.)"]}),
   O("The hatchet is buried! Can we all go to sleep?","¡Hacha enterrada! ¿Ya nos podemos ir a dormir?","ok",{out:"good",re:["Yes! Good night! (Bet gives him the letter.) “Read it anyway. It's very good. And there's a mistake in it. FIND it.”","¡Sí! ¡Buenas noches! (Bet le da la carta.) “Léala de todos modos. Es muy buena. Y tiene un error. ENCUÉNTRELO”."]}),
   O("I'm keeping these earplugs, just in case.","Yo me quedo con estos tapones, por si acaso.","ok",{out:"fair",re:["(Both of them, at the same time:) “WHAT DID YOU SAY?” (You already have them in.)","(Los dos a la vez:) “¿QUÉ DIJO?” (Ya los tienes puestos.)"]})]}]}}}
];
SH_STORES.bet={name:"Bet's house",place:"Bet's house",back:"placeMenu",cast:["bet"],sit:SH_BETH,list:()=>SH_BETH,
 intro:["Welcome to Bet's house! Tea at four, roses, grammar... and good stories.","¡A casa de Bet! Té a las cuatro, rosas, gramática... y buenas historias."]};
