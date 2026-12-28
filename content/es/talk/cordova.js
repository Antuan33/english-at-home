/* English at Home · content (help language: Spanish) · Talk to the people · town · the Córdova family's house (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* Elena and Miguel also have their own files (store.js, mall/hardware.js); the lines with || only cover the case when those aren't loaded. */
Object.assign(SH_CAST,{carmen:{name:"Carmen Córdova",short:"Doña Carmen",job:"The grandmother",rate:.82,pitch:1,f:1}});
Object.assign(SH_GREET,{carmen:{happy:["Hello, hello! Come in, my house is your house!","¡Hola, hola! ¡Pasa, mi casa es tu casa!"],busy:["Hello! Come in, but wash your hands!","¡Hola! ¡Pasa, pero lávate las manos!"],tired:["Hello, my heart. Sit down with me a little.","Hola, mi corazón. Siéntate conmigo un ratito."]}});
Object.assign(SH_RUDE,{carmen:["Ay, ay, ay! My shoe can fly, you know.","¡Ay, ay, ay! Mira que mi chancla vuela."]});
SH_CAST.elena=SH_CAST.elena||{name:"Elena Córdova",short:"Elena",job:"Supervisor",rate:1,pitch:1,f:1};
SH_GREET.elena=SH_GREET.elena||{happy:["Hello! Nice to see you.","¡Hola! Qué gusto verle."],busy:["Hello! I'll be right with you.","¡Hola! Enseguida le atiendo."],tired:["Hello. It's been a long day, but I'm here.","Hola. Ha sido un día largo, pero aquí estoy."]};
SH_RUDE.elena=SH_RUDE.elena||["I understand, but let's be polite, please.","Entiendo, pero hablemos con respeto, por favor."];
SH_CAST.miguel=SH_CAST.miguel||{name:"Miguel Córdova",short:"Miguel",job:"Owner, your neighbor",rate:1.02,pitch:.92};
SH_GREET.miguel=SH_GREET.miguel||{happy:["¡Hola, vecino! Welcome, welcome!","¡Hola, vecino! ¡Bienvenido, bienvenido!"],busy:["Hey, neighbor! Busy day, but for you, always time.","¡Hola, vecino! Día ocupado, pero para ti siempre hay tiempo."],tired:["Hey, neighbor. Long day. My back is talking to me. Welcome.","Hola, vecino. Día largo. Mi espalda me está hablando. Bienvenido."]};
SH_RUDE.miguel=SH_RUDE.miguel||["Eh, eh, eh! Easy, neighbor. In this store we are family.","¡Eh, eh, eh! Tranquilo, vecino. En esta tienda somos familia."];
Object.assign(SH_ID,{
 rollsleeves:["Roll up your sleeves","Get ready to work hard.","There are fifty plates. Let's roll up our sleeves!","Arremangarse, ponerse manos a la obra."],
 allthumbs:["All thumbs","Not good at doing things with your hands.","I can't wrap this gift. I'm all thumbs!","Ser torpe con las manos."],
 thread:["Hanging by a thread","In danger of falling or failing.","My phone still works, but it's hanging by a thread.","Pender de un hilo."],
 pinsneedles:["On pins and needles","Very nervous, waiting for news.","I was on pins and needles until the doctor called.","En ascuas."],
 learnnew:["You learn something new every day","We say it when we hear a surprising fact.","Bananas are berries? You learn something new every day!","Todos los días se aprende algo."],
 flyingcolors:["With flying colors","Very well, with an excellent result.","She passed the driving test with flying colors!","Con honores, con excelente nota."],
 lostrans:["Lost in translation","The meaning changed when somebody translated it.","The joke got lost in translation.","Se perdió en la traducción."],
 horsemouth:["Straight from the horse's mouth","From the person who really knows.","It's true! I heard it straight from the horse's mouth.","De buena fuente, de primera mano."],
 lifeparty:["The life of the party","The person who makes a party fun.","Invite Lexi! She's the life of the party.","El alma de la fiesta."],
 blast:["Have a blast","Have a very good time.","Thank you for the picnic. We had a blast!","Pasarla de maravilla."],
 callshots:["Call the shots","Be the person who decides.","In this kitchen, my wife calls the shots.","Llevar la batuta, mandar."],
 teamwork:["Teamwork makes the dream work","Together we can do it.","We cleaned the house in an hour. Teamwork makes the dream work!","En equipo todo se puede."],
 wivestale:["An old wives' tale","An old belief that isn't really true.","You won't get sick from wet hair. That's an old wives' tale!","Un cuento de viejas."],
 takeleave:["Take it or leave it","This is my last offer.","Twenty dollars. Take it or leave it.","Lo tomas o lo dejas."],
 gonenot:["Gone but not forgotten","A person who died, but we remember them.","Grandpa is gone but not forgotten.","Se fue, pero no lo olvidamos."],
 alivekick:["Alive and kicking","Healthy and with a lot of energy.","My grandfather is ninety, and he's alive and kicking!","Vivito y coleando."],
 riseshine:["Rise and shine!","Wake up! It's a new day!","Rise and shine! Breakfast is ready!","¡Arriba, a levantarse!"],
 wrongside:["Get up on the wrong side of the bed","Be in a bad mood all day.","Don't talk to him now. He got up on the wrong side of the bed.","Levantarse con el pie izquierdo."],
 foolme:["Fool me once, shame on you","You can trick me one time, but not two.","He wants money again? Fool me once, shame on you; fool me twice, shame on me!","La primera vez es culpa tuya; la segunda, mía."],
 wool:["Pull the wool over someone's eyes","Trick a person.","Don't try to pull the wool over my eyes. I know that you ate the cake!","Engañar a alguien, darle gato por liebre."]});
const SH_CORDO=[
/* 1 ---------- tamales ---------- */
{id:"c_tamal",lv:2,who:["carmen"],cast:["carmen","elena"],help:1,title:["The tamale factory","La fábrica de tamales"],
 sum:["Tomorrow there's a party, and they need one hundred tamales. Doña Carmen gives the orders, in English. Learn to spread, fill, fold and tie.","Mañana hay fiesta y hacen falta cien tamales. Doña Carmen da las órdenes, en inglés. Aprende a untar, rellenar, doblar y amarrar."],idioms:["rollsleeves","allthumbs"],
 keys:[["What do I do first?","¿Qué hago primero?"],["How much do I put?","¿Cuánto le pongo?"],["Like this?","¿Así?"],["Fold it in half.","Dóblalo por la mitad."],["How long do they cook?","¿Cuánto tiempo se cuecen?"],["Can I try one?","¿Puedo probar uno?"]],
 make(c){return{task:["Doña Carmen is 81, and she wants to practice English. “Today, everything in English!” On the table: a mountain of dough.","Doña Carmen tiene 81 años y quiere practicar inglés. “¡Hoy todo en inglés!” En la mesa: una montaña de masa."],turns:[
  {easy:[["We make one hundred tamales. You help me. First, wash your hands.","Hacemos cien tamales. Tú me ayudas. Primero, lávate las manos."],["One hundred! Hands, clean? Good. We work!","¡Cien! ¿Manos limpias? Bueno. ¡A trabajar!"]],ask:["dough","Flour or corn with water, before you cook it.","Dough = masa (se dice “dóu”)."],
   nt:"Tamales en inglés: one tamalE, two tamales (así lo dicen en EE. UU.). Dough = masa; también, en jerga, dinero.",
   npc:[c.g[0]+" One hundred tamales! You, me, and God.",c.g[1]+" ¡Cien tamales! Tú, yo y Dios."],opts:[
   O("Let's roll up our sleeves! What do I do first?","¡Manos a la obra! ¿Qué hago primero?","ok",{go:"spread"}),
   O("One hundred?! Is the whole army coming?","¡¿Cien?! ¿Viene todo el ejército?","ok",{go:"army"}),
   O("What I do first?","¿Qué hago primero?","bad",{fb:["Add “do”: What DO I do first?","Falta “do”: What DO I do first?"]})]},
  {id:"army",nt:"Just in case = por si acaso. En inglés: twenty people, one hundred tamales: cinco por persona. La cuenta está bien.",
   npc:["Twenty people! Five for each one. And if somebody is sad, six.","¡Veinte personas! Cinco para cada una. Y si alguien viene triste, seis."],go:"spread",opts:[O("Your math is perfect. Let's roll up our sleeves!","Sus cuentas son perfectas. ¡Manos a la obra!")]},
  {id:"spread",easy:[["Take the leaf. Put the dough, like butter on bread. Thin!","Toma la hoja. Pon la masa, como mantequilla en el pan. ¡Delgadita!"],["Leaf. Dough. Thin, thin, thin!","Hoja. Masa. ¡Delgadita, delgadita!"]],ask:["thin","Not thick, not fat.","Thin = delgado."],
   nt:"Corn husk = hoja de maíz; spread = untar; thin = delgado; thick = grueso. How much? (masa) / How many? (tamales).",
   npc:["Take the corn husk. Now you spread the dough. Thin! Like butter when butter is expensive.","Toma la hoja de maíz. Ahora untas la masa. ¡Delgadita! Como mantequilla cuando está cara."],opts:[
   O("Like this? How much do I put?","¿Así? ¿Cuánta le pongo?","ok",{go:"thumb"}),
   O("Oops. It's on my shirt. And on the cat.","Uy. Me cayó en la camisa. Y en el gato.","ok",{go:"thumb"}),
   O("How many dough?","¿Cuántas masa?","bad",{fb:["You can't count dough: How MUCH dough?","La masa no se cuenta: How MUCH dough?"]})]},
  {id:"thumb",by:"elena",easy:[["Do not worry. My first ones were very ugly, too.","No se preocupe. Los primeros míos también quedaron feísimos."],["Ha! You're all thumbs! So was I.","¡Ja! ¡Qué manos! Así era yo."]],ask:["thumb","The fat finger of your hand.","Thumb = pulgar (la b no suena)."],
   nt:"All thumbs = torpe con las manos (como si todos los dedos fueran pulgares). Thumb: la “b” no suena.",
   npc:["(Elena looks at your tamale. It looks like a shoe.) Are you all thumbs, too? I've been in this family for twenty-five years, and she still fixes mine when I'm not looking.","(Elena mira tu tamal. Parece un zapato.) ¿A usted también le fallan las manos? Llevo veinticinco años en esta familia y todavía me arregla los míos cuando no la veo."],opts:[
   O("I'm all thumbs! Doña Carmen, show me again, please.","¡Soy un desastre! Doña Carmen, enséñeme otra vez, por favor.","ok",{go:"fold"}),
   O("It's not a shoe. It's modern art.","No es un zapato. Es arte moderno.","ok",{go:"fold"})]},
  {id:"fold",by:"carmen",easy:[["Put the meat. Fold one side, the other side, and up. Tie it.","Pon la carne. Dobla un lado, el otro lado y para arriba. Amárralo."],["Meat. Fold, fold, up. Tie!","Carne. Dobla, dobla, arriba. ¡Amarra!"]],ask:["fold","Put one part over the other, like a paper.","Fold = doblar."],
   nt:"Fill = rellenar; fold = doblar; tie = amarrar (y también corbata). Like a baby in a blanket = como bebé en su cobija.",
   npc:["Look. Meat. Fold here, fold here, and up. Like a baby in a blanket. Now you sing to him.","Mira. Carne. Dobla aquí, dobla aquí y arriba. Como un bebé en su cobija. Ahora le cantas."],opts:[
   O("Fill, fold, fold, tie. (And you sing.)","Rellenar, doblar, doblar, amarrar. (Y le cantas.)","ok",{go:"cook"}),
   O("Look! This one is beautiful!","¡Mire! ¡Este quedó precioso!","ok",{go:"cook"}),
   O("Now I broke the baby.","Ya rompí al bebé.","bad",{fb:["Oh no! Try again with her words: Fill, fold, fold, tie.","¡Ay, no! Otra vez, con sus palabras: Fill, fold, fold, tie."]})]},
  {id:"cook",nt:"Steam = cocer al vapor. An hour and a half = hora y media. (La moneda en el fondo de la olla: si deja de sonar, falta agua.)",
   npc:["(Three hours later: ninety-nine.) Now the pot, one hour and a half. I put a coin in the water. When the coin stops talking, there's no water. My mother taught me. How do you say “listen to the coin”?","(Tres horas después: noventa y nueve.) Ahora a la olla, hora y media. Pongo una moneda en el agua. Cuando la moneda se calla, no hay agua. Me lo enseñó mi madre. ¿Cómo se dice “escucha la moneda”?"],opts:[
   O("You said it perfectly: “Listen to the coin.”","Lo dijo perfecto: “Listen to the coin”.","ok",{go:"end"}),
   O("Ninety-nine? Where's number one hundred?","¿Noventa y nueve? ¿Y el número cien?","ok",{go:"end"})]},
  {id:"end",nt:"The cook eats first = quien cocina come primero. Try one = probar uno.",
   npc:["(She takes one from the pot, with her bare fingers. It's yours: the one like a shoe.) The first one is for the person who works. It's the law. I'm eighty-one: I MAKE the laws.","(Saca uno de la olla con los dedos. Es el tuyo: el del zapato.) El primero es para quien trabaja. Es la ley. Tengo ochenta y un años: las leyes las HAGO yo."],opts:[
   O("Mmm! It's ugly, and it's the best thing I've ever eaten.","¡Mmm! Es feo y es lo mejor que he comido en mi vida.","ok",{out:"good",re:["Like my husband! (She laughs until she has to sit down.) Tomorrow I tell everybody that you made the hundred.","¡Como mi marido! (Se ríe hasta que se tiene que sentar.) Mañana les digo a todos que los cien los hiciste tú."]}),
   O("Let's share it. Half for you, Doña Carmen.","Lo compartimos. La mitad para usted, Doña Carmen.","ok",{out:"good",re:["(She takes the small half and gives you the big one.) You speak good English. AND you're not too thin. God is good.","(Toma la mitad chica y te da la grande.) Hablas buen inglés. Y comes bien. Dios es bueno."]}),
   O("Can we buy them next time?","¿Y si la próxima los compramos?","ok",{out:"fair",re:["(Silence. Elena drops a spoon. The cat leaves.) ...I didn't hear. I'm old. I don't hear. Say good night.","(Silencio. A Elena se le cae una cuchara. Se va el gato.) ...No oí. Soy vieja. No oigo. Da las buenas noches."]})]}]}}},

/* 2 ---------- the button and the dress ---------- */
{id:"c_sew",lv:2,who:["carmen"],cast:["carmen"],help:1,title:["Hanging by a thread","Pende de un hilo"],
 sum:["Your best jacket lost a button, and you have an interview in one hour. Doña Carmen was a seamstress for fifty years.","Tu mejor chaqueta perdió un botón y tienes una entrevista en una hora. Doña Carmen fue costurera cincuenta años."],idioms:["thread","pinsneedles"],
 keys:[["Could you sew this button?","¿Me cose este botón?"],["It's torn here.","Está roto aquí."],["It's too long.","Está muy largo."],["Can you make it shorter?","¿Lo puede acortar?"],["How much do I owe you?","¿Cuánto le debo?"],["It looks brand new!","¡Quedó como nueva!"]],
 make(c){return{task:["Your interview is at three. It's two. You put on your jacket and... POP! The button is under the refrigerator. Run to Doña Carmen!","Tu entrevista es a las tres. Son las dos. Te pones la chaqueta y... ¡POP! El botón está debajo del refrigerador. ¡Corre con Doña Carmen!"],turns:[
  {easy:[["You run! What happens?","¡Vienes corriendo! ¿Qué pasa?"],["Ay! Fire? Baby? What?","¡Ay! ¿Fuego? ¿Bebé? ¿Qué?"]],ask:["button","A small round thing that closes a shirt.","Button = botón."],
   nt:"Button = botón (de ropa y de aparatos). Sew se dice igual que so (“sóu”): coser. Needle = aguja; thread = hilo.",
   npc:["Why do you run? Is there a fire? A baby?","¿Por qué corres? ¿Hay fuego? ¿Un bebé?"],opts:[
   O("A button! I have an interview at three! Could you sew it, please?","¡Un botón! ¡Tengo una entrevista a las tres! ¿Me lo cose, por favor?","ok",{go:"look"}),
   O("Doña Carmen, help! My jacket lost a button!","¡Doña Carmen, ayuda! ¡Mi chaqueta perdió un botón!","ok",{go:"look"}),
   O("Could you soap this button?","¿Me enjabona este botón?","bad",{fb:["Soap = jabón. To SEW sounds like “so”: Could you sew this button?","Soap = jabón. SEW suena como “so”: Could you sew this button?"]})]},
  {id:"look",easy:[["Take it off. The other buttons will fall, too. Look, only one thread!","Quítatela. Los otros botones también se van a caer. ¡Mira, un solo hilo!"],["Off! ...Ay. These too. Hanging by a thread!","¡Fuera! ...Ay. Estos también. ¡Penden de un hilo!"]],ask:["thread","The long thin thing for sewing.","Thread = hilo."],
   nt:"Take off = quitarse; put on = ponerse; try on = probarse. Hanging by a thread = pende de un hilo. ¡Aquí, literal!",
   npc:["Take it off. (She looks with one eye closed.) Ay, ay, ay. This button, gone. This one, and this one: hanging by a thread. Who made this?","Quítatela. (Mira con un ojo cerrado.) Ay, ay, ay. Este botón, perdido. Este y este: penden de un hilo. ¿Quién hizo esto?"],opts:[
   O("A machine, I think. Can you fix all three?","Una máquina, creo. ¿Puede arreglar los tres?","ok",{go:"nerv"}),
   O("It was cheap. I was on pins and needles all morning!","Fue barata. ¡Estuve en ascuas toda la mañana!","ok",{go:"nerv"})]},
  {id:"nerv",easy:[["Sit. You move too much. Are you nervous?","Siéntate. Te mueves mucho. ¿Tienes nervios?"],["Sit! You're on pins and needles!","¡Siéntate! ¡Estás en ascuas!"]],ask:["on pins and needles","Very nervous, waiting.","On pins and needles = en ascuas."],
   nt:"On pins and needles = en ascuas (sobre alfileres y agujas). En casa de una costurera... ¡cuidado dónde te sientas!",
   npc:["Yes, three. Ten minutes. Sit! ...NOT THERE! There are needles on that chair. My English teacher says, “on pins and needles.” I said, “Yes, always.”","Sí, los tres. Diez minutos. ¡Siéntate! ...¡AHÍ NO! Hay agujas en esa silla. Mi maestra de inglés dice “on pins and needles”. Yo le dije: “Sí, siempre”."],opts:[
   O("Ha! It means “very nervous.” And today, that's me.","¡Ja! Quiere decir “con muchos nervios”. Y hoy me toca a mí.","ok",{go:"story"}),
   O("I'll stand, thank you! What was your first job, Doña Carmen?","¡Mejor de pie, gracias! ¿Cuál fue su primer trabajo, Doña Carmen?","ok",{go:"story"})]},
  {id:"story",easy:[["At fourteen I made wedding dresses. I made eight hundred in my life.","A los catorce hacía vestidos de novia. Hice ochocientos en mi vida."],["Wedding dresses! Eight hundred!","¡Vestidos de novia! ¡Ochocientos!"]],ask:["seamstress","A woman who makes clothes.","Seamstress = costurera."],
   nt:"Seamstress = costurera; tailor = sastre. Wedding dress = vestido de novia. Hem = dobladillo.",
   npc:["(She sews without looking.) I was fourteen. I made wedding dresses. Eight hundred brides! And in every dress, inside, where nobody sees, one small blue stitch. For good luck.","(Cose sin mirar.) Tenía catorce años. Hacía vestidos de novia. ¡Ochocientas novias! Y en cada vestido, por dentro, donde nadie ve, una puntada azul chiquita. Para la buena suerte."],opts:[
   O("That's beautiful. Did they know?","Qué hermoso. ¿Ellas lo sabían?","ok",{go:"sleeve"}),
   O("Did it work?","¿Funcionaba?","ok",{go:"sleeve"}),
   O("Eight hundred bridges?","¿Ochocientos puentes?","bad",{fb:["Bridge = puente; BRIDE = novia. Ask: Did the brides know?","Bridge = puente; BRIDE = novia. Pregunta: Did the brides know?"]})]},
  {id:"sleeve",easy:[["They did not know. Now put it on. The arms are too long!","No lo sabían. Ahora póntela. ¡Las mangas están muy largas!"],["A secret! ...Put it on. Ay, those sleeves!","¡Secreto! ...Póntela. ¡Ay, esas mangas!"]],ask:["sleeve","The part of a jacket for your arm.","Sleeve = manga."],
   nt:"Sleeve = manga; too long = demasiado largo; shorter = más corto. Can you make it shorter? = ¿lo puede acortar?",
   npc:["It's a secret. Now you know, so be quiet. Put it on! ...No, no, no. Whose arms are these? They're too long!","Es secreto. Ahora ya sabes, así que calladitos. ¡Póntela! ...No, no, no. ¿De quién son estos brazos? ¡Están muy largas!"],opts:[
   O("Can you make them shorter? I have forty minutes.","¿Las puede acortar? Me quedan cuarenta minutos.","ok",{go:"pay"}),
   O("They were always long. I use them as gloves.","Siempre fueron largas. Las uso de guantes.","ok",{go:"pay"}),
   O("Make the arms short, please.","Córteme los brazos, por favor.","bad",{fb:["Not your ARMS! The SLEEVES: Can you make the sleeves shorter?","¡Los brazos no! Las mangas: Can you make the sleeves shorter?"]})]},
  {id:"pay",nt:"How much do I owe you? = ¿cuánto le debo? Brand new = nuevecito. Iron = plancha, planchar.",
   npc:["(Five minutes. Chalk, scissors, needle, iron. Pssshh!) There. Look at the mirror. Who is that important person?","(Cinco minutos. Tiza, tijeras, aguja, plancha. ¡Pssshh!) Listo. Mírate en el espejo. ¿Quién es esa persona tan importante?"],opts:[
   O("It looks brand new! How much do I owe you?","¡Quedó como nueva! ¿Cuánto le debo?","ok",{go:"end"}),
   O("Doña Carmen, you're an artist!","Doña Carmen, ¡usted es una artista!","ok",{go:"end"})]},
  {id:"end",nt:"(Te das cuenta: dentro de la chaqueta, donde nadie ve, hay una puntadita azul.)",
   npc:["You owe me one thing. After the interview, you come here and tell me everything, in English, slowly. Now go! It's two thirty!","Me debes una cosa. Después de la entrevista vienes y me cuentas todo, en inglés, despacito. ¡Ahora vete! ¡Son las dos y media!"],opts:[
   O("(You look inside the jacket.) ...A blue stitch.","(Miras dentro de la chaqueta.) ...Una puntada azul.","ok",{out:"good",re:["I don't know what that is. (She does.) Eight hundred brides, and only eleven divorces. RUN!","Yo no sé qué es eso. (Sí sabe.) Ochocientas novias y solo once divorcios. ¡CORRE!"]}),
   O("I promise! Slowly, and with coffee!","¡Prometido! ¡Despacito y con café!","ok",{out:"good",re:["(At five o'clock.) “I got the job!” (She already has two cups on the table. She never put them away.)","(A las cinco.) “¡Me dieron el trabajo!” (Ya tiene dos tazas en la mesa. Nunca las guardó.)"]}),
   O("Here's ten dollars. Bye!","Tenga diez dólares. ¡Adiós!","ok",{out:"fair",re:["(You find the ten dollars in your pocket, in the middle of the interview. With a candy.)","(Encuentras los diez dólares en tu bolsillo, a media entrevista. Con un caramelo.)"]})]}]}}},

/* 3 ---------- the citizenship test ---------- */
{id:"c_test",lv:2,who:["carmen"],cast:["carmen","miguel"],help:1,title:["Fifty stars","Cincuenta estrellas"],
 sum:["Doña Carmen is studying for the citizenship test at 81. Ask her the questions, explain the difficult words, and hold her hand.","Doña Carmen estudia para el examen de ciudadanía a los 81. Hazle las preguntas, explícale las palabras difíciles y tómale la mano."],idioms:["learnnew","flyingcolors"],
 keys:[["Let me ask you a question.","Le hago una pregunta."],["What do the stars mean?","¿Qué significan las estrellas?"],["Could you repeat the question, please?","¿Puede repetir la pregunta, por favor?"],["That's correct!","¡Correcto!"],["Almost! Try again.","¡Casi! Otra vez."],["You're going to pass.","Va a aprobar."]],
 make(c){return{task:["Her test is tomorrow. She has 60 cards with questions, two pairs of glasses and a picture of a saint. She needs a partner.","Su examen es mañana. Tiene 60 tarjetas con preguntas, dos pares de lentes y la imagen de un santo. Le falta con quién practicar."],turns:[
  {easy:[["Tomorrow is my test. I am afraid. You ask, I answer. Yes?","Mañana es mi examen. Tengo miedo. Tú preguntas, yo respondo. ¿Sí?"],["Tomorrow! The test! You ask me. Go!","¡Mañana! ¡El examen! Tú pregúntame. ¡Ándale!"]],ask:["test","Questions to see what you know.","Test = examen."],
   nt:"Citizenship = ciudadanía. El examen: hablar, leer y escribir en inglés, y preguntas de educación cívica. Cambia: la lista oficial está en uscis.gov.",
   npc:["Tomorrow is my citizenship test. Eighty-one years old, and I'm going to school! You are the officer. Very serious. Ask me!","Mañana es mi examen de ciudadanía. ¡Ochenta y un años y yendo a la escuela! Tú eres el oficial. Con mucha seriedad. ¡Pregúntame!"],opts:[
   O("(Very serious) Good morning, ma'am. Please sit down.","(Con mucha seriedad) Buenos días, señora. Tome asiento.","ok",{go:"stars"}),
   O("I'd love to help. Let me ask you the first question.","Me encantaría ayudarle. Le hago la primera pregunta.","ok",{go:"stars"}),
   O("I'll make you a question.","Le hago una pregunta.","bad",{fb:["We ASK questions, we don't make them: Let me ask you a question.","Las preguntas se ASK, no se “make”: Let me ask you a question."]})]},
  {id:"stars",easy:[["The flag. Stars, I know. Ask me the stars!","La bandera. Las estrellas me las sé. ¡Pregúntame las estrellas!"],["The flag! I know the flag! Ask!","¡La bandera! ¡Esa me la sé! ¡Pregunta!"]],ask:["flag","The colors of a country, on cloth.","Flag = bandera."],
   nt:"50 stars = los 50 estados. 13 stripes (franjas) = las 13 colonias. Why does the flag have...? = ¿por qué tiene...?",
   npc:["I'm ready. Ask me about the flag!","Lista. ¡Pregúntame de la bandera!"],opts:[
   O("Why does the flag have fifty stars?","¿Por qué la bandera tiene cincuenta estrellas?","ok",{go:"ans"}),
   O("Why does the flag have thirteen stripes?","¿Por qué la bandera tiene trece franjas?","ok",{go:"strip"}),
   O("Why the flag has fifty stars?","¿Por qué la bandera tiene cincuenta estrellas?","bad",{fb:["In the question: Why DOES the flag HAVE fifty stars?","En la pregunta: Why DOES the flag HAVE fifty stars?"]})]},
  {id:"strip",nt:"Stripe = franja (cuidado: strip es otra cosa). Colony = colonia (antes de ser país).",
   npc:["Thirteen... because there were thirteen colonies. Red and white. Who washes that? Red and white TOGETHER?","Trece... porque había trece colonias. Rojo y blanco. ¿Quién lava eso? ¿Rojo y blanco JUNTOS?"],go:"ans",opts:[O("Ha! Correct! And why does it have fifty stars?","¡Ja! ¡Correcto! ¿Y por qué tiene cincuenta estrellas?")]},
  {id:"ans",easy:[["Because there are fifty states. My granddaughter is in one: Texas!","Porque hay cincuenta estados. Mi nieta está en uno: ¡Texas!"],["Fifty states! One star, one state!","¡Cincuenta estados! ¡Una estrella, un estado!"]],ask:["state","A part of the country, like Texas or Ohio.","State = estado."],
   nt:"Elogia así: That's correct! / Exactly! / You've got it! Si falla: Almost! / Not quite. Nunca “wrong!”.",
   npc:["Because there are fifty states! One star, one state. My granddaughter lives in the star of Texas.","¡Porque hay cincuenta estados! Una estrella, un estado. Mi nieta vive en la estrella de Texas."],opts:[
   O("That's correct! Next: who was the first president?","¡Correcto! La siguiente: ¿quién fue el primer presidente?","ok",{go:"wash"}),
   O("Exactly! And who's on the one-dollar bill?","¡Exacto! ¿Y quién está en el billete de un dólar?","ok",{go:"wash"})]},
  {id:"wash",easy:[["That is the man with white hair. Washing... Washing machine!","Es el señor del pelo blanco. Washing... ¡Washing machine!"],["The white hair! George... Washing Machine!","¡El del pelo blanco! ¡George... Washing Machine!"]],ask:["president","The first person of the government.","President = presidente."],
   nt:"George Washington. Truco: Washing + ton (tonelada de ropa). ¡A Doña Carmen le va a servir!",
   npc:["Easy! The man with the white hair! George... George... WASHING MACHINE!","¡Fácil! ¡El del pelo blanco! George... George... ¡LAVADORA!"],opts:[
   O("Almost! Washing-TON. A TON of clothes to wash!","¡Casi! Washing-TON. ¡Una TONELADA de ropa para lavar!","ok",{go:"ton"}),
   O("Ha! Very close. George Washington.","¡Ja! Muy cerca. George Washington.","ok",{go:"ton"}),
   O("Wrong! Terrible!","¡Mal! ¡Terrible!","rude",{go:"ton"})]},
  {id:"ton",by:"miguel",easy:[["Mom, did you know that Washington had teeth from other people?","Mamá, ¿sabías que Washington tenía dientes de otras personas?"],["Fun fact, Mom! His teeth weren't wood!","¡Dato curioso, mamá! ¡Sus dientes no eran de madera!"]],ask:["fact","A true thing.","Fact = dato, hecho."],
   nt:"You learn something new every day = todos los días se aprende algo. (Es cierto: su dentadura no era de madera, sino de marfil, metal y dientes reales.)",
   npc:["(Miguel, with a coffee.) Did you know that his false teeth weren't made of wood? They had real teeth from other people!","(Miguel, con un café.) ¿Sabían que sus dientes postizos no eran de madera? ¡Tenían dientes de otra gente!"],opts:[
   O("You learn something new every day! And now I can't eat.","¡Todos los días se aprende algo! Y ya no puedo comer.","ok",{go:"fear"}),
   O("Miguel! She has a test tomorrow! Real questions, please!","¡Miguel! ¡Mañana tiene examen! ¡Preguntas de verdad, por favor!","ok",{go:"fear"})]},
  {id:"fear",by:"carmen",easy:[["What if I do not understand the officer? My ears are old.","¿Y si no entiendo al oficial? Mis oídos son viejos."],["And if he talks fast? What do I say?","¿Y si habla rápido? ¿Qué digo?"]],ask:["officer","The person who gives the test.","Officer = oficial."],
   nt:"En el examen SÍ puedes pedir que repitan: “Could you repeat the question, please?” No quita puntos. ¡En el juego tampoco!",
   npc:["(Small voice.) And if I don't understand him? If he talks fast, and I look like a stupid old lady?","(Con vocecita.) ¿Y si no le entiendo? ¿Y si habla rápido y quedo como una vieja tonta?"],opts:[
   O("Then you say, “Could you repeat the question, please?”","Entonces le dice: “Could you repeat the question, please?”","ok",{go:"end"}),
   O("You raised a family with a needle. He should be nervous!","Usted crió a una familia con una aguja. ¡Los nervios debería tenerlos él!","ok",{go:"end"})]},
  {id:"end",by:"carmen",nt:"With flying colors = con honores (como un barco que vuelve con las banderas en alto). Oath = juramento.",
   npc:["(The next day, 4 p.m. The door opens. She's wearing a blue dress and a very small flag.) He asked me, “What did you do for work?” And I told him the brides. ALL of them. He said that I passed with flying colors!","(Al otro día, 4 p. m. Se abre la puerta. Trae un vestido azul y una banderita.) Me preguntó: “¿En qué trabajaba?”. Y le conté de las novias. TODAS. ¡Dijo que aprobé con honores!"],opts:[
   O("DOÑA CARMEN! (You lift her in the air. She weighs nothing.)","¡DOÑA CARMEN! (La levantas en el aire. No pesa nada.)","ok",{out:"good",re:["Down! Down! Citizens don't fly! ...Well. A little more.","¡Abajo! ¡Abajo! ¡Las ciudadanas no vuelan! ...Bueno. Un poquito más."]}),
   O("Did you say “Washing machine”?","¿Dijo “Washing machine”?","ok",{out:"good",re:["(Very serious.) No. I said “Washing-TON.” ...And then I told him the joke. He's coming for tamales on Sunday.","(Muy seria.) No. Dije “Washing-TON”. ...Y luego le conté el chiste. Viene el domingo a comer tamales."]}),
   O("Congratulations! What's for dinner?","¡Felicidades! ¿Qué hay de cenar?","ok",{out:"fair",re:["Hamburgers! I'm American now! (She tries one.) ...Miguel. Bring the salsa.","¡Hamburguesas! ¡Ya soy americana! (Prueba una.) ...Miguel. Trae la salsa."]})]}]}}},

/* 4 ---------- the interpreter ---------- */
{id:"c_phone",lv:2,who:["carmen"],cast:["carmen","elena"],help:1,title:["The interpreter","De intérprete"],
 sum:["The pharmacy calls about Doña Carmen's pills. You're the interpreter: listen, explain, ask, and don't change anything.","Llama la farmacia por las pastillas de Doña Carmen. Tú haces de intérprete: escucha, explica, pregunta y no cambies nada."],idioms:["lostrans","horsemouth"],
 keys:[["She would like to know...","Ella quisiera saber..."],["What does she say?","¿Qué dice?"],["Twice a day, with food.","Dos veces al día, con comida."],["Is there anything she can't eat?","¿Hay algo que no pueda comer?"],["Do you have an interpreter?","¿Tienen intérprete?"],["Let me repeat that.","Déjeme repetir."]],
 make(c){return{task:["Elena is at work. The phone rings, and Doña Carmen gives it to you like a hot potato. It's the pharmacist.","Elena está en el trabajo. Suena el teléfono y Doña Carmen te lo pasa como papa caliente. Es de la farmacia."],turns:[
  {easy:[["The pharmacy! She speaks very fast! Take it, please!","¡La farmacia! ¡Habla rapidísimo! ¡Toma tú, por favor!"],["Pharmacy! Fast lady! You, you!","¡La farmacia! ¡Señora rápida! ¡Tú, tú!"]],ask:["pharmacy","The place where you buy medicine.","Pharmacy = farmacia."],
   nt:"Presentación: “Hello, I'm Mrs. Córdova's neighbor. She's here with me.” Por privacidad, van a pedir que ELLA dé permiso.",
   npc:["Ay! It's the lady of the pills! She talks like a machine gun. Take it, take it!","¡Ay! ¡Es la señora de las pastillas! Habla como ametralladora. ¡Toma, toma!"],opts:[
   O("Hello? I'm Mrs. Córdova's neighbor. She's here with me.","¿Hola? Vivo junto a la señora Córdova. Está aquí conmigo.","ok",{go:"perm"}),
   O("Hello. Could you speak a little more slowly, please?","Hola. ¿Podría hablar un poco más despacio, por favor?","ok",{go:"perm"}),
   O("Hello, I am Mrs. Córdova.","Hola, soy la señora Córdova.","bad",{fb:["Never say that you're another person! Say: I'm Mrs. Córdova's neighbor. She's here with me.","¡Nunca te hagas pasar por otra persona! Di: I'm Mrs. Córdova's neighbor. She's here with me."]})]},
  {id:"perm",nt:"Tienes DERECHO a un intérprete gratis en hospitales y casi todas las farmacias: “Do you have a Spanish interpreter?”",
   npc:["(Phone: “I need her permission to talk to you. We also have a free interpreter.”) What does she say? Why does she stop? Did I do something bad?","(Teléfono: “Necesito que ella autorice que hable con usted. También hay intérprete gratis”.) ¿Qué dice? ¿Por qué se paró? ¿Hice algo malo?"],opts:[
   O("She needs your permission. Just say, “It's okay.”","Necesita su permiso. Solo diga: “It's okay”.","ok",{go:"new"}),
   O("No! There's a free interpreter, or I can help. What do you prefer?","¡No! Hay intérprete gratis, o le ayudo yo. ¿Qué prefiere?","ok",{go:"new"})]},
  {id:"new",easy:[["You, you! I tell her: It's okay! ...What does she say now?","¡Tú, tú! Le digo: It's okay! ...¿Ahora qué dice?"],["IT'S OKAY, LADY! ...Now what?","IT'S OKAY, LADY! ...¿Y ahora?"]],ask:["dose","How much medicine you take.","Dose = dosis."],
   nt:"Twice a day = dos veces al día; with food = con comida; new dose = nueva dosis. OJO: ONCE en una receta = UNA vez, ¡no once!",
   npc:["IT'S OKAY! ...(Phone: “Her doctor changed the dose. Now it's one pill, once a day, with food.”) ONCE? ELEVEN pills? She wants to kill me?","IT'S OKAY! ...(Teléfono: “Su doctor cambió la dosis. Ahora es una pastilla, once a day, con comida”.) ¿ONCE? ¿ONCE pastillas? ¿Me quiere matar?"],opts:[
   O("No! In English, “once” means ONE time. One pill!","¡No! En inglés, “once” es UNA vez. ¡Una pastilla!","ok",{go:"check"}),
   O("Wait! Let me repeat that: one pill, one time a day?","¡Espere! Déjeme repetir: ¿una pastilla, una vez al día?","ok",{go:"check"}),
   O("Yes, eleven.","Sí, once.","bad",{fb:["DANGER! “Once” = one time. Many people have been hurt by this mistake. Say: One pill, one time a day.","¡PELIGRO! “Once” en inglés = una vez. Este error ha hecho daño a gente de verdad. Di: One pill, one time a day."]})]},
  {id:"check",easy:[["Thank God! Eleven pills! Ask her about grapefruit. I eat it every morning.","¡Gracias a Dios! ¡Once pastillas! Pregúntale por la toronja. La como todas las mañanas."],["Uf! ONE. Good. And my grapefruit?","¡Uf! UNA. Bueno. ¿Y mi toronja?"]],ask:["grapefruit","A big yellow-pink fruit, a little bitter.","Grapefruit = toronja."],
   nt:"La toronja (grapefruit) cambia el efecto de muchas medicinas: pregunta de verdad importante. She would like to know if... = ella quisiera saber si...",
   npc:["(She crosses herself.) One! ...Ask her: I eat a grapefruit every morning. It's good, no?","(Se persigna.) ¡Una! ...Pregúntale: me como una toronja cada mañana. Es buena, ¿no?"],opts:[
   O("She would like to know if she can eat grapefruit.","Ella quisiera saber si puede comer toronja.","ok",{go:"grape"}),
   O("One question, please: is there anything she can't eat?","Una pregunta, por favor: ¿hay algo que no pueda comer?","ok",{go:"grape"}),
   O("She likes to know a grapefruit.","A ella le gusta conocer una toronja.","bad",{fb:["Would like = quisiera: She WOULD like to know if she can eat grapefruit.","Would like = quisiera: She WOULD like to know if she can eat grapefruit."]})]},
  {id:"grape",nt:"Lost in translation = perdido en la traducción. Regla de oro del intérprete: decir TODO, aunque no guste, y no agregar nada.",
   npc:["(Phone: “No grapefruit! I'm glad you asked. That's very important.”) ...Why are you looking at me like that? What did she say about my grapefruit?","(Teléfono: “¡Nada de toronja! Qué bueno que preguntó. Es importantísimo”.) ...¿Por qué me miras así? ¿Qué dijo de mi toronja?"],opts:[
   O("No grapefruit, Doña Carmen. I'm sorry. It fights with the pill.","Nada de toronja, Doña Carmen. Lo siento. Se pelea con la pastilla.","ok",{go:"elena"}),
   O("It's bad news. But oranges are okay. I asked!","Es mala noticia. Pero las naranjas sí. ¡Pregunté!","ok",{go:"elena"})]},
  {id:"elena",by:"elena",easy:[["Hello! I am home. Why does she have eleven pills in her hand?","¡Hola! Ya llegué. ¿Por qué tiene once pastillas en la mano?"],["I'm home! ...Why's she counting pills?","¡Ya llegué! ...¿Por qué cuenta pastillas?"]],ask:["straight from the horse's mouth","From the person who really knows.","Straight from the horse's mouth = de buena fuente."],
   nt:"Straight from the horse's mouth = de primera mano (de la boca del caballo). Write it down = anótelo.",
   npc:["(Elena comes in.) What's going on? She called me at work and said, “Elena, no grapefruit, eleven, horse, goodbye.”","(Entra Elena.) ¿Qué pasa? Me llamó al trabajo y dijo: “Elena, no toronja, once, caballo, adiós”."],opts:[
   O("Something got lost in translation! One pill a day, with food. No grapefruit.","¡Algo se perdió en la traducción! Una pastilla al día, con comida. Nada de toronja.","ok",{go:"end"}),
   O("I heard it straight from the horse's mouth. I wrote it all down.","Lo oí de primera mano. Lo anoté todo.","ok",{go:"end"})]},
  {id:"end",by:"elena",nt:"I owe you one = te debo una. Pill organizer = pastillero con los días de la semana: cuesta unos tres dólares.",
   npc:["(She reads your note and puts it on the refrigerator. Her voice changes.) I worry about this every day, you know. That she doesn't understand something, and I'm not here. ...Thank you.","(Lee tu nota y la pone en el refrigerador. Le cambia la voz.) Me preocupa todos los días, ¿sabe? Que no entienda algo y yo no esté. ...Gracias."],opts:[
   O("Call me anytime. I'm ten steps away.","Llámeme cuando quiera. Estoy a diez pasos.","ok",{out:"good",re:["(Doña Carmen, from the kitchen.) Ten steps? I counted FOURTEEN! ...Come and eat. There's soup. With NO grapefruit.","(Doña Carmen, desde la cocina.) ¿Diez pasos? ¡Yo conté CATORCE! ...Vengan a comer. Hay sopa. SIN toronja."]}),
   O("She did very well. She said “It's okay” like a boss.","Lo hizo muy bien. Dijo “It's okay” como una jefa.","ok",{out:"good",re:["(Doña Carmen, very proud.) IT'S OKAY! (She says it all evening. To the cat. To the door. To the soup.)","(Doña Carmen, orgullosísima.) IT'S OKAY! (Lo dice toda la noche. Al gato. A la puerta. A la sopa.)"]}),
   O("What do I do with nine grapefruits?","¿Qué hago con nueve toronjas?","ok",{out:"fair",re:["(You go home with nine grapefruits, a soup and a sweater that you didn't have before.)","(Te vas a casa con nueve toronjas, una sopa y un suéter que antes no tenías.)"]})]}]}}},

/* 5 ---------- the birthday party ---------- */
{id:"c_party",lv:2,who:["miguel"],cast:["miguel","carmen","elena"],help:1,title:["The backyard party","La fiesta del patio"],
 sum:["Miguel turns fifty. There's meat on the grill, music, a piñata and two cousins who don't talk. Help everywhere!","Miguel cumple cincuenta. Hay carne en el asador, música, una piñata y dos primos que no se hablan. ¡Ayuda en todo!"],idioms:["lifeparty","blast"],
 keys:[["Happy birthday!","¡Feliz cumpleaños!"],["Where can I put this?","¿Dónde pongo esto?"],["How do you like your meat?","¿Cómo quiere la carne?"],["Well done, please.","Bien cocida, por favor."],["Let me introduce you to...","Le presento a..."],["We had a blast!","¡La pasamos de maravilla!"]],
 make(c){return{task:["Saturday, 5 p.m. You arrive with a potato salad. There are forty people, twelve children and one rooster on the table.","Sábado, 5 de la tarde. Llegas con una ensalada de papas. Hay cuarenta personas, doce niños y un gallo en la mesa."],turns:[
  {easy:[["You came! What is that? Food? You did not have to bring anything!","¡Viniste! ¿Qué es eso? ¿Comida? ¡No tenías que traer nada!"],["You made it! Ooh, what'd you bring?","¡Llegaste! Uy, ¿qué trajiste?"]],ask:["bring","Come with something in your hands.","Bring (brought) = traer."],
   nt:"Turn fifty = cumplir cincuenta. Happy birthday! nunca se dice antes de la fecha... ¡pero aquí no trae mala suerte!",
   npc:[c.g[0]+" Come, come! You didn't have to bring anything! ...What is it?",c.g[1]+" ¡Ven, ven! ¡No tenías que traer nada! ...¿Qué es?"],opts:[
   O("Happy birthday, Miguel! It's potato salad. Where can I put it?","¡Feliz cumpleaños, Miguel! Es ensalada de papas. ¿Dónde la pongo?","ok",{go:"grill"}),
   O("Happy birthday! How does it feel to be fifty?","¡Felicidades! ¿Qué se siente tener cincuenta?","ok",{go:"fifty"}),
   O("Happy birthday! You have fifty years!","¡Felicidades! ¡Tienes cincuenta años!","bad",{fb:["Bet taught you this! Age goes with “be”: You ARE fifty!","¡Esto te lo enseñó Bet! La edad va con “be”: You ARE fifty!"]})]},
  {id:"fifty",nt:"Fifty is the new thirty = los cincuenta son los nuevos treinta. Knees = rodillas.",
   npc:["My heart says twenty. My back says ninety. The average is about fifty, no?","Mi corazón dice veinte. Mi espalda dice noventa. El promedio es como cincuenta, ¿no?"],go:"grill",opts:[O("Your math is as good as your mother's! Where can I put this salad?","¡Sacas cuentas igual que tu mamá! ¿Dónde pongo esta ensalada?")]},
  {id:"grill",easy:[["Next to the rooster. Now take this. Ask the people how they want the meat!","Junto al gallo. Ahora toma esto. ¡Pregúntale a la gente cómo quiere la carne!"],["By the rooster! Here, tongs. You're the waiter!","¡Junto al gallo! Ten, las pinzas. ¡Te toca servir!"]],ask:["tongs","The thing for turning meat on the grill.","Tongs = pinzas."],
   nt:"Rare = casi cruda; medium = término medio; well done = bien cocida. How do you like your meat? = ¿cómo la quiere?",
   npc:["Next to the rooster! Now, take the tongs. My arms are dying! Ask everybody how they like their meat.","¡Junto al gallo! Ahora toma las pinzas. ¡Se me mueren los brazos! Pregúntales a todos cómo quieren la carne."],opts:[
   O("Hi! How do you like your meat? Rare, medium, or well done?","¡Hola! ¿Cómo quiere la carne? ¿Roja, término medio o bien cocida?","ok",{go:"cous"}),
   O("Meat here! Who's hungry?","¡Aquí hay carne! ¿Quién tiene hambre?","ok",{go:"cous"}),
   O("How do you like the cow?","¿Cómo le gusta la vaca?","bad",{fb:["Cow = the animal; beef or meat = the food: How do you like your meat?","Cow = el animal; meat = la comida: How do you like your meat?"]})]},
  {id:"cous",by:"elena",easy:[["Look at those two. They are cousins. They do not talk since 2019. Can you help?","Mire a esos dos. Son primos. No se hablan desde 2019. ¿Puede ayudar?"],["See those two? Cousins. A lawn mower. It's a long story.","¿Ve a esos dos? Primos. Una podadora. Es largo de contar."]],ask:["introduce","Say the names of two people so they can meet.","Introduce = presentar (a una persona)."],
   nt:"Introduce = presentar personas (¡no “present”!). Lawn mower = podadora de pasto. Borrow = pedir prestado; lend = prestar.",
   npc:["(Elena, quietly.) Do you see those two men, back to back? Cousins. One borrowed a lawn mower in 2019. They haven't talked since. You're new: they can't be angry with you.","(Elena, bajito.) ¿Ve a esos dos señores, de espaldas? Primos. Uno pidió prestada una podadora en 2019. No se hablan desde entonces. Con usted no se pueden enojar: acaba de llegar."],opts:[
   O("(To both) Hi! Could you two help me with this very heavy table?","(A los dos) ¡Hola! ¿Me ayudan con esta mesa tan pesada?","ok",{go:"pin"}),
   O("(To one) Let me introduce you to a friend. He loves lawn mowers.","(A uno) Le presento a un amigo. Le encantan las podadoras.","ok",{go:"pin"})]},
  {id:"pin",by:"carmen",easy:[["The piñata! Children, then the adults. You are first!","¡La piñata! Los niños y luego los adultos. ¡Tú primero!"],["Piñata! You! Come! Cover the eyes!","¡Piñata! ¡Tú! ¡Ven! ¡Tápate los ojos!"]],ask:["blindfold","A cloth over your eyes, so you can't see.","Blindfold = venda para los ojos."],
   nt:"(Los primos cargan la mesa. Se miran. Se ríen.) Hit it! = ¡dale! Higher / lower / left / right: ¡las direcciones, a prueba!",
   npc:["(The cousins are carrying the table. They're laughing. Doña Carmen comes with a stick.) Now the piñata! You! Cover your eyes! Everybody helps in English!","(Los primos cargan la mesa. Se ríen. Llega Doña Carmen con un palo.) ¡Ahora la piñata! ¡Tú! ¡Tápate los ojos! ¡Todos ayudan en inglés!"],opts:[
   O("Left? Right? Higher? WHERE IS IT?","¿Izquierda? ¿Derecha? ¿Más arriba? ¿DÓNDE ESTÁ?","ok",{go:"crash"}),
   O("(CRACK!) Did I hit it?","(¡CRAC!) ¿Le di?","ok",{go:"crash"})]},
  {id:"crash",by:"miguel",easy:[["That was my cake! ...No problem! Everybody, eat with your hands!","¡Eso era mi pastel! ...¡No hay problema! ¡Todos a comer con las manos!"],["THE CAKE! ...Ha ha! Grab a fork! Or don't!","¡EL PASTEL! ...¡Ja, ja! ¡Agarren tenedor! ¡O no!"]],ask:["the life of the party","The person who makes the party fun.","The life of the party = el alma de la fiesta."],
   nt:"The life of the party = el alma de la fiesta. ¡Y ahora eres tú, con betún hasta en las orejas! Frosting = betún.",
   npc:["(Silence. You take off the blindfold. It was the cake.) ...HA HA HA! You're the life of the party! Fifty years, and I've never eaten cake from a TREE!","(Silencio. Te quitas la venda. Era el pastel.) ...¡JA, JA, JA! ¡Eres el alma de la fiesta! ¡Cincuenta años y nunca había comido pastel de un ÁRBOL!"],opts:[
   O("I'm so sorry! ...It's really good, though.","¡Perdón! ...Pero está riquísimo, eso sí.","ok",{go:"end"}),
   O("I followed your mother's instructions!","¡Yo seguí las instrucciones de tu mamá!","ok",{go:"end"})]},
  {id:"end",by:"miguel",nt:"Have a blast = pasarla de maravilla (blast = explosión). Make a wish = pide un deseo.",
   npc:["(Eleven at night. One small light. One candle in a tamale.) My father always said that a party without an accident is a meeting. Thank you for coming, neighbor. Really.","(Once de la noche. Una lucecita. Una vela en un tamal.) Mi papá siempre decía que una fiesta sin accidente es una reunión. Gracias por venir. De verdad."],opts:[
   O("We had a blast! Make a wish, Miguel!","¡La pasamos de maravilla! ¡Pide un deseo, Miguel!","ok",{out:"good",re:["(He looks at his mother asleep in a chair, at Elena, at the two cousins singing.) ...I don't need one. (He blows. Everybody claps, very softly.)","(Mira a su mamá, que se durmió en una silla, a Elena, a los dos primos cantando.) ...No me hace falta. (Sopla. Todos aplauden, muy bajito.)"]}),
   O("I'll help you clean up. I know where the cake is.","Te ayudo a limpiar. Yo sé dónde está el pastel.","ok",{out:"good",re:["Everywhere! It's EVERYWHERE! (You find the last piece on Tuesday. On the rooster.)","¡En todas partes! ¡En TODAS PARTES! (El último pedazo lo encuentras el martes. En el gallo.)"]}),
   O("Good night! Is there a tamale for the road?","¡Buenas noches! ¿Hay un tamal para el camino?","ok",{out:"fair",re:["ONE? (He gives you a bag. It weighs five kilos.) My mother would never forgive me.","¿UNO? (Te da una bolsa. Pesa cinco kilos.) Mi mamá no me lo perdonaría."]})]}]}}},
/* 6 ---------- who is the boss ---------- */
{id:"c_boss",lv:2,who:["elena"],cast:["elena","miguel","carmen"],help:1,title:["Who's the boss here?","¿Quién manda aquí?"],
 sum:["Elena leads thirty people at the store and three stubborn ones at home. Today she wants to rest. Help her share the housework.","Elena dirige a treinta personas en la tienda y a tres tercos en casa. Hoy quiere descansar. Ayúdala a repartir el quehacer."],idioms:["callshots","teamwork"],
 keys:[["Whose turn is it to cook?","¿A quién le toca cocinar?"],["Could you take out the trash?","¿Podrías sacar la basura?"],["Who's going to wash the dishes?","¿Quién va a lavar los platos?"],["I'll do the laundry.","Yo lavo la ropa."],["You need a break.","Usted necesita un descanso."],["Let's make a list.","Hagamos una lista."]],
 make(c){return{task:["Sunday, 10 a.m. Elena is ironing, cooking and talking on the phone at the same time. Miguel is looking for his socks. They're on his feet.","Domingo, 10 de la mañana. Elena plancha, cocina y habla por teléfono al mismo tiempo. Miguel busca sus calcetines. Los trae puestos."],turns:[
  {easy:[["Excuse me, I am very busy. I work all week, and I work here, too.","Disculpe, no me alcanza el tiempo. Trabajo toda la semana y aquí también."],["Sorry! Day off, ha! What day off?","¡Perdón! ¿Día libre? ¡Ja! ¿Cuál día libre?"]],ask:["day off","A day when you don't work.","Day off = día libre."],
   nt:"Day off = día libre; time off = tiempo libre del trabajo. Housework = quehacer (sin plural); homework = tarea de la escuela.",
   npc:[c.g[0]+" Mind the iron! It's my day off. (She laughs, but not much.)",c.g[1]+" ¡Cuidado con la plancha! Es mi día libre. (Se ríe, pero poquito.)"],opts:[
   O("This doesn't look like a day off, Elena. Can I help?","Esto no parece un día libre, Elena. ¿Le ayudo?","ok",{go:"sock"}),
   O("You have three jobs right now. Who's helping you?","Ahora mismo tiene tres trabajos. ¿Quién le ayuda?","ok",{go:"sock"}),
   O("You make a lot of homeworks!","¡Hace muchas tareas!","bad",{fb:["Homework is from school! At home it's HOUSEWORK (no plural). Say: Can I help?","¡Homework es de la escuela! En casa es HOUSEWORK (sin plural). Di: Can I help?"]})]},
  {id:"sock",by:"miguel",easy:[["My love, where are my socks? I looked for them everywhere.","Mi amor, ¿dónde están mis calcetines? Los busqué por todos lados."],["Honey! Socks! Where?","¡Amor! ¡Calcetines! ¿Dónde?"]],ask:["everywhere","In all places.","Everywhere = en todas partes."],
   nt:"(Los trae puestos.) You're wearing them = los traes puestos. Look for = buscar; find = encontrar.",
   npc:["My love! Have you seen my gray socks? I've looked EVERYWHERE!","¡Mi amor! ¿Has visto mis calcetines grises? ¡Los busqué por TODAS PARTES!"],opts:[
   O("Miguel... look down. You're wearing them.","Miguel... mira para abajo. Los traes puestos.","ok",{go:"list"}),
   O("They're with your eyes, Miguel. On your body.","Están junto con tus ojos, Miguel. En tu cuerpo.","ok",{go:"list"})]},
  {id:"list",by:"elena",easy:[["At the store, I say it once, and people do it. Here, I say it five times.","En la tienda lo digo una vez y se hace. Aquí lo digo cinco veces."],["Thirty people listen to me at work. HERE? Zero!","En el trabajo me obedecen treinta. ¿AQUÍ? ¡Cero!"]],ask:["call the shots","Be the person who decides.","Call the shots = mandar, llevar la batuta."],
   nt:"Call the shots = llevar la batuta. Everybody says I'm the boss = todos dicen que mando... y por eso lo hago todo.",
   npc:["Do you see? Everybody says that I call the shots in this house. Fine. Then why does the boss iron the shirts?","¿Ve? Todos dicen que en esta casa mando yo. Muy bien. ¿Y entonces por qué la jefa plancha las camisas?"],opts:[
   O("Good question! At the store, how do you organize people?","¡Buena pregunta! ¿Cómo organiza a la gente en la tienda?","ok",{go:"plan"}),
   O("Let's make a list, like at work. Everybody gets a job.","Hagamos una lista, como en el trabajo. A cada quien le toca algo.","ok",{go:"plan"})]},
  {id:"plan",by:"elena",easy:[["With a list on the wall. Name, job, hour. ...Oh! I never did it here!","Con una lista en la pared. Nombre, tarea, hora. ...¡Ah! ¡Aquí nunca la hice!"],["A schedule! ...Why have I never done that HERE?","¡Un horario! ...¿Por qué nunca hice eso AQUÍ?"]],ask:["schedule","A list of hours and jobs.","Schedule = horario (se dice “ské-yul”)."],
   nt:"Take out the trash = sacar la basura; do the laundry = lavar la ropa; do / wash the dishes = lavar los platos; make the beds = tender las camas.",
   npc:["With a schedule on the wall. Name, job, time. (She stops ironing.) ...FAMILY MEETING! KITCHEN! NOW!","Con un horario en la pared. Nombre, tarea, hora. (Deja de planchar.) ...¡REUNIÓN FAMILIAR! ¡COCINA! ¡YA!"],opts:[
   O("Miguel, could you take out the trash and do the dishes?","Miguel, ¿podrías sacar la basura y lavar los platos?","ok",{go:"mig"}),
   O("Whose turn is it to do the laundry?","¿A quién le toca lavar la ropa?","ok",{go:"mig"}),
   O("Miguel, make the dishes!","¡Miguel, fabrica los platos!","bad",{fb:["MAKE the dishes = build them! It's: DO the dishes. Could you do the dishes, Miguel?","MAKE the dishes = ¡fabricarlos! Es DO the dishes: Could you do the dishes, Miguel?"]})]},
  {id:"mig",by:"miguel",easy:[["I help! Sometimes I wash the plates.","¡Yo ayudo! A veces lavo los platos."],["Hey, I HELP! I washed a plate in March!","¡Oye, yo AYUDO! ¡Lavé un plato en marzo!"]],ask:["help","Do part of another person's work.","Help = ayudar."],
   nt:"“Ayudar” supone que el trabajo es de otra persona. Se dice: It's your house, too = también es tu casa.",
   npc:["But I HELP! I washed a plate in March! And I fix things!","¡Pero yo AYUDO! ¡Lavé un plato en marzo! ¡Y arreglo cosas!"],opts:[
   O("It's your house too, Miguel. It isn't “help.” It's half.","También es tu casa, Miguel. No es “ayudar”. Es la mitad.","ok",{go:"car"}),
   O("In your store, who cleans?","En tu ferretería, ¿quién limpia?","ok",{go:"car"})]},
  {id:"car",by:"carmen",nt:"Fair = justo. Sharp = afilado, listo. (A los 81, Doña Carmen no pierde una.) Hire = contratar; fire = despedir.",
   npc:["(Doña Carmen, from her chair.) I taught him to wash. He washed very well at ten years old! Then he got married and... forgot. (Miguel looks at his socks.) I want the beans. And I fold clothes. I'm old, not furniture!","(Doña Carmen, desde su silla.) Yo le enseñé a lavar. ¡A los diez años lavaba muy bien! Luego se casó y... se le olvidó. (Miguel se mira los calcetines.) Yo quiero los frijoles. Y doblo ropa. ¡Soy vieja, no mueble!"],opts:[
   O("Beans and folding: Doña Carmen. Dishes and trash: Miguel!","Frijoles y doblar ropa: Doña Carmen. Platos y basura: ¡Miguel!","ok",{go:"end"}),
   O("And Sunday, for Elena: NOTHING. I'm writing it on the list.","Y el domingo, para Elena: NADA. Lo anoto en la lista.","ok",{go:"end"})]},
  {id:"end",by:"elena",nt:"Teamwork makes the dream work = en equipo todo se puede (se dice en broma y en serio). Nap = siesta.",
   npc:["(She reads the list. She sits down. Nobody knows what to do. She has never sat down on a Sunday.) ...What do people DO on a day off?","(Lee la lista. Se sienta. Nadie sabe qué hacer. Nunca se había sentado un domingo.) ...¿Qué HACE la gente en su día libre?"],opts:[
   O("They drink coffee while it's still hot. Here.","Toman el café cuando todavía está caliente. Tenga.","ok",{out:"good",re:["(She drinks it. Hot. She closes her eyes. In the kitchen: CRASH!) “IT WAS ONLY ONE PLATE!” (She doesn't move.) ...I heard nothing.","(Se lo toma. Caliente. Cierra los ojos. En la cocina: ¡CRASH!) “¡FUE SOLO UN PLATO!” (Ella no se mueve.) ...Yo no oí nada."]}),
   O("Teamwork makes the dream work! Your dream is a nap.","¡En equipo todo se puede! Su sueño es una siesta.","ok",{out:"good",re:["(She's already asleep. Miguel comes out with wet hands and puts a blanket on her.) Shhh. The boss is sleeping.","(Ya se durmió. Miguel sale con las manos mojadas y la tapa con una cobija.) Shhh. La jefa está durmiendo."]}),
   O("They go to the store.","Van a la tienda.","ok",{out:"fair",re:["(She stands up.) True! I need milk, and I could check the shelves, and... (Doña Carmen, with one finger:) “SIT.”","(Se levanta.) ¡Cierto! Me falta leche, y podría revisar los estantes, y... (Doña Carmen, con un dedo:) “SENTADA”."]})]}]}}},

/* 7 ---------- grandma's remedies ---------- */
{id:"c_remedy",lv:2,who:["carmen"],cast:["carmen"],help:1,title:["Grandma's remedies","Los remedios de la abuela"],
 sum:["You have a cold, and Doña Carmen has nine remedies. Accept the good ones, escape from the onion, and know when to see a doctor.","Tienes un resfriado y Doña Carmen tiene nueve remedios. Acepta los buenos, escapa de la cebolla y aprende cuándo ir al doctor."],idioms:["wivestale","takeleave"],
 keys:[["I have a cold.","Tengo un resfriado."],["My nose is stuffy.","Tengo la nariz tapada."],["Does it really work?","¿De verdad funciona?"],["What's in it?","¿Qué lleva?"],["I feel a little better.","Me siento un poco mejor."],["When should I see a doctor?","¿Cuándo debo ir al doctor?"]],
 make(c){return{task:["ACHOO! Doña Carmen hears you through the wall. In two minutes, she's in your kitchen with a bag. Something in it is moving.","¡ACHÚ! Doña Carmen te oye a través de la pared. En dos minutos está en tu cocina con una bolsa. Algo se mueve adentro."],turns:[
  {easy:[["I heard you! You are sick! What do you have?","¡Te oí! ¡Tienes algo! ¿Qué tienes?"],["I hear ACHOO! What is it? Tell me!","¡Oí un ACHÚ! ¿Qué es? ¡Dime!"]],ask:["cold","A small sickness of the nose and throat.","A cold = un resfriado."],
   nt:"I HAVE a cold = tengo un resfriado; I'M cold = tengo frío. Stuffy nose = nariz tapada; sore throat = dolor de garganta.",
   npc:["Bless you! I heard that from my bed! You have the flu? A cold? Or only sadness?","¡Salud! ¡Lo oí desde mi cama! ¿Tienes gripe? ¿Resfriado? ¿O solo tristeza?"],opts:[
   O("Just a cold. My nose is stuffy.","Solo un resfriado. Tengo la nariz tapada.","ok",{go:"onion"}),
   O("I have a cold and a sore throat. ACHOO!","Tengo un resfriado y me duele la garganta. ¡ACHÚ!","ok",{go:"onion"}),
   O("I'm constipated.","Estoy constipado.","bad",{fb:["Oh no! Constipated = estreñido (the bathroom!). Say: I have a cold. My nose is stuffy.","¡Ay, no! Constipated = estreñido. Di: I have a cold. My nose is stuffy."]})]},
  {id:"onion",easy:[["Good. Take off your socks. We put onion on your feet tonight.","Bueno. Quítate los calcetines. Esta noche ponemos cebolla en los pies."],["Socks off! Onion in the socks!","¡Fuera calcetines! ¡Cebolla en los calcetines!"]],ask:["remedy","Something that makes you feel better.","Remedy = remedio."],
   nt:"Old wives' tale = cuento de viejas (dilo con cuidado... ¡nunca frente a una!). Does it really work? = ¿de verdad funciona?",
   npc:["Good, that's easy. (From the bag: an onion.) You cut it, and you put it in your socks. All night. In the morning: nothing!","Bueno, eso es fácil. (De la bolsa: una cebolla.) La cortas y te la pones en los calcetines. Toda la noche. En la mañana: ¡nada!"],opts:[
   O("In my SOCKS? Does it really work?","¿En los CALCETINES? ¿De verdad funciona?","ok",{go:"tale"}),
   O("I think that's an old wives' tale, Doña Carmen.","Creo que eso es un cuento de viejas, Doña Carmen.","ok",{go:"tale"})]},
  {id:"tale",easy:[["I am an old wife. And I have all my teeth. So!","Yo soy vieja. Y tengo todos mis dientes. ¡Ya ves!"],["Old? Wife? That's ME! Eighty-one! No doctor!","¿Vieja? ¿Cuento? ¡Esa soy YO! ¡Ochenta y uno!"]],ask:["old wives' tale","An old belief that isn't true.","Old wives' tale = cuento de viejas."],
   nt:"La cebolla en los pies no tiene prueba científica. La sopa caliente, los líquidos y la miel para la tos: ¡sí ayudan!",
   npc:["Old? Wives? That's me two times! ...Okay. The onion, no. (She puts it back, a little sad.) Then the tea. Take it or leave it!","¿Viejas? ¿Cuentos? ¡Esa soy yo dos veces! ...Bueno. La cebolla, no. (La guarda, con un poquito de tristeza.) Entonces el té. ¡Lo tomas o lo dejas!"],opts:[
   O("I'll take it! What's in it?","¡Lo tomo! ¿Qué lleva?","ok",{go:"tea"}),
   O("Tea, yes! Thank you. It smells like a forest.","¡Té, sí! Gracias. Huele a bosque.","ok",{go:"tea"}),
   O("I leave it. I'm leaving!","Lo dejo. ¡Me voy!","rude",{go:"tea"})]},
  {id:"tea",easy:[["Honey, lemon, cinnamon, ginger. And one thing that I do not tell.","Miel, limón, canela, jengibre. Y una cosa que no digo."],["Honey, lemon, ginger... and a secret!","Miel, limón, jengibre... ¡y un secreto!"]],ask:["honey","The sweet thing that bees make.","Honey = miel (y también “cariño”)."],
   nt:"Honey = miel y también “cariño”. Miel: buena para la tos, pero NUNCA para bebés de menos de un año. Es peligroso para ellos.",
   npc:["Honey, lemon, cinnamon, ginger. And one more thing. If I tell you, I have to make you family.","Miel, limón, canela, jengibre. Y una cosa más. Si te la digo, te tengo que hacer de la familia."],opts:[
   O("(You drink.) Oh! I can feel my nose again!","(Bebes.) ¡Oh! ¡Vuelvo a sentir la nariz!","ok",{go:"soup"}),
   O("Then tell me! I already have a sweater.","¡Entonces dígamela! Ya hasta tengo suéter.","ok",{go:"secret"})]},
  {id:"secret",nt:"A pinch of = una pizca de. Chili pepper = chile. Clear your nose = destapar la nariz (¡el chile lo hace de verdad!).",
   npc:["(In your ear.) A little chili. Very little. ...Now you're family. The washing is on Saturday.","(Al oído.) Un poquito de chile. Muy poquito. ...Ya eres familia. Los sábados se lava la ropa."],go:"soup",opts:[O("Chili! In TEA! ...My nose is open. Both sides!","¡Chile! ¡En el TÉ! ...Se me destapó la nariz. ¡De los dos lados!")]},
  {id:"soup",easy:[["Good! And a question. When do you go to the doctor? I am not a doctor.","¡Bien! Y una pregunta. ¿Cuándo se va al doctor? Yo no soy doctora."],["And if it's bad? I know: DOCTOR.","¿Y si es grave? Yo lo sé: DOCTOR."]],ask:["fever","When your body is very hot.","Fever = fiebre."],
   nt:"Al doctor: si cuesta respirar, fiebre alta de más de tres días, o si mejoras y luego empeoras. 100.4 °F = 38 °C.",
   npc:["My soup, my tea, a blanket. That's all I know. But I'm not stupid: when my husband couldn't breathe, I didn't bring an onion. I called the doctor. Do you know when?","Mi sopa, mi té, una cobija. Es todo lo que sé. Pero no soy tonta: cuando mi esposo no podía respirar, no traje una cebolla. Llamé al doctor. ¿Tú sabes cuándo?"],opts:[
   O("If I have a high fever for three days, or I can't breathe well.","Si tengo fiebre alta por tres días o no respiro bien.","ok",{go:"end"}),
   O("If it gets worse, I'll go. I promise.","Si empeora, voy. Se lo prometo.","ok",{go:"end"}),
   O("Never! I have you!","¡Nunca! ¡La tengo a usted!","bad",{fb:["She just told you! Say: If I have a high fever for three days, or I can't breathe well.","¡Te lo acaba de decir! Di: If I have a high fever for three days, or I can't breathe well."]})]},
  {id:"end",nt:"Tuck in = arropar. Get well soon! = ¡que te mejores! (Lo que se movía en la bolsa... ¡era el gato!)",
   npc:["Good. Now, bed. (She puts three blankets on you. You can't move your arms.) When Miguel was small, I sat next to him and counted: one sheep, two sheep. Now I can count them in English.","Bien. Ahora, a la cama. (Te pone tres cobijas. No puedes mover los brazos.) Cuando Miguel era chiquito, me sentaba a su lado y contaba: una oveja, dos ovejas. Ahora ya las sé contar en inglés."],opts:[
   O("Count them for me?","¿Me las cuenta?","ok",{out:"good",re:["One sheep... two sheep... three SHEEPS... (You don't correct her. You're already asleep.)","One sheep... two sheep... three SHEEPS... (No la corriges. Ya te dormiste.)"]}),
   O("I feel better already. Thank you, Doña Carmen.","Ya me siento mejor. Gracias, Doña Carmen.","ok",{out:"good",re:["Of course. (In the morning, the cold is almost gone. There's something in your left sock.) ...It's an onion.","Claro. (En la mañana casi no hay resfriado. Hay algo en tu calcetín izquierdo.) ...Es una cebolla."]}),
   O("Doña Carmen... what's moving in the bag?","Doña Carmen... ¿qué se mueve en la bolsa?","ok",{out:"fair",re:["Ah! The cat! (She opens it. He comes out, very offended.) He's remedy number nine. He goes on your chest.","¡Ah! ¡El gato! (La abre. Sale, ofendidísimo.) Es el remedio número nueve. Va encima del pecho."]})]}]}}},

/* 8 ---------- the altar ---------- */
{id:"c_altar",lv:2,who:["carmen"],cast:["carmen","elena"],help:1,title:["The table with the photos","La mesa de las fotos"],
 sum:["It's November 2. The Day of the Dead isn't Halloween, and it isn't sad. Help set the table, and learn to talk about people who are gone.","Es 2 de noviembre. El Día de Muertos no es Halloween ni es triste. Ayuda a poner la mesa y aprende a hablar de quienes ya no están."],idioms:["gonenot","alivekick"],
 keys:[["Who's this in the picture?","¿Quién es el de la foto?"],["What was he like?","¿Cómo era él?"],["He passed away in 2010.","Falleció en 2010."],["I'm sorry for your loss.","Lamento su pérdida."],["He used to sing.","Él cantaba."],["We remember them.","Los recordamos."]],
 make(c){return{task:["The living room smells of flowers. There's a table with candles, bread, photos... and a bottle of soda. Doña Carmen asks for your help.","La sala huele a flores. Hay una mesa con velas, pan, fotos... y una botella de refresco. Doña Carmen te pide ayuda."],turns:[
  {easy:[["Come. Today my dead people visit me. We make the table beautiful for them.","Ven. Hoy me visitan mis muertos. Les ponemos bonita la mesa."],["Come! They arrive tonight! Flowers there!","¡Ven! ¡Llegan esta noche! ¡Las flores ahí!"]],ask:["altar","A special table to remember people.","Altar = altar, ofrenda."],
   nt:"Day of the Dead = Día de Muertos. Marigold = cempasúchil. The dead = los muertos; dead = muerto; death = la muerte; die = morir.",
   npc:["Come in, my heart. They come tonight, and the table isn't ready. The flowers go there, on the floor. It's the road, so they find the door.","Pasa, mi corazón. Llegan esta noche y la mesa no está lista. Las flores van ahí, en el piso. Es el camino, para que encuentren la puerta."],opts:[
   O("It's beautiful. Who's coming tonight?","Es hermoso. ¿Quién viene esta noche?","ok",{go:"who"}),
   O("I'll do the flowers. Is it like Halloween?","Yo pongo las flores. ¿Es como Halloween?","ok",{go:"hall"}),
   O("Who is death?","¿Quién es la muerte?","bad",{fb:["Death is a noun! Ask: Who's coming tonight?","¡Death es “la muerte”! Pregunta: Who's coming tonight?"]})]},
  {id:"hall",nt:"Scare = asustar; scary = que da miedo. A visit = una visita. ¡Buena frase para explicarlo en el trabajo!",
   npc:["No, no! Halloween, you're afraid of the dead. Here, you cook for them. How can I be afraid of my mother? Well... a little.","¡No, no! En Halloween les tienes miedo a los muertos. Aquí les cocinas. ¿Cómo le voy a tener miedo a mi madre? Bueno... un poquito."],go:"who",opts:[O("I like yours better. Who's coming tonight?","Me gusta más el suyo. ¿Quién viene esta noche?")]},
  {id:"who",easy:[["This is my husband, Tomás. My mother. My sister Lupita. And this one is a dog.","Este es mi esposo, Tomás. Mi madre. Mi hermana Lupita. Y este es un perro."],["Tomás. Mamá. Lupita. And Bruno. Bruno's a dog.","Tomás. Mamá. Lupita. Y Bruno. Bruno es perro."]],ask:["pass away","A soft way to say “die.”","Pass away = fallecer."],
   nt:"Pass away = fallecer (más suave que die). What was he LIKE? = ¿cómo era? (carácter). What did he LOOK like? = ¿cómo era físicamente?",
   npc:["My mother. My sister Lupita. This handsome one is Tomás, my husband. He passed away in 2010. And this is Bruno. Bruno was a dog, but he was very Catholic.","Mi madre. Mi hermana Lupita. Este guapo es Tomás, mi esposo. Falleció en 2010. Y este es Bruno. Bruno era perro, pero muy católico."],opts:[
   O("What was he like? Your husband.","¿Cómo era? Su esposo.","ok",{go:"tomas"}),
   O("I'm sorry for your loss, Doña Carmen. He has kind eyes.","Lamento su pérdida, Doña Carmen. Tiene ojos buenos.","ok",{go:"tomas"}),
   O("How was he?","¿Cómo estaba?","bad",{fb:["“How was he?” = was he sick or well? For character: What was he like?","“How was he?” pregunta por su salud. Para el carácter: What was he like?"]})]},
  {id:"tomas",easy:[["He sang very badly, and he sang all day. He drank this orange soda. So I buy it.","Cantaba muy mal y cantaba todo el día. Tomaba este refresco de naranja. Por eso lo compro."],["Terrible singer! All day! And orange soda, always.","¡Cantaba horrible! ¡Todo el día! Y siempre refresco de naranja."]],ask:["used to","He did it in the past, many times.","Used to = solía."],
   nt:"He used to sing = cantaba (siempre, antes). En la ofrenda va lo que le gustaba: comida, música, hasta refresco.",
   npc:["He used to sing. All day! So badly that Bruno cried. And he drank one orange soda every Sunday. I hate that soda. Every year, I buy one.","Cantaba. ¡Todo el día! Tan mal que Bruno lloraba. Y se tomaba un refresco de naranja cada domingo. Odio ese refresco. Cada año compro uno."],opts:[
   O("Gone but not forgotten.","Se fue, pero no lo olvidan.","ok",{go:"you"}),
   O("What song did he sing?","¿Qué canción cantaba?","ok",{go:"you"})]},
  {id:"you",easy:[["And you? Do you want to put a photo? There is a place here.","¿Y tú? ¿Quieres poner una foto? Aquí hay lugar."],["You have somebody? There's room. There's always room.","¿Tienes a alguien? Hay lugar. Siempre hay lugar."]],ask:["room","Space for one more thing. Also: a part of a house.","Room = espacio (y también cuarto)."],
   nt:"There's room = hay lugar, hay espacio. My grandmother / my grandfather / a friend / my cat: todos caben.",
   npc:["(She moves two candles. There's an empty place.) I left this one for you. You also have somebody, no? Everybody has somebody.","(Mueve dos velas. Hay un lugar vacío.) Este te lo dejé a ti. Tú también tienes a alguien, ¿no? Todos tenemos a alguien."],opts:[
   O("My grandmother. I have her picture on my phone.","A mi abuela. Tengo su foto en el teléfono.","ok",{go:"put"}),
   O("A friend. We used to laugh about everything.","A alguien de mis amistades. Nos reíamos de todo.","ok",{go:"put"}),
   O("My cat. Is that okay?","A mi gato. ¿Se puede?","ok",{go:"put"})]},
  {id:"put",by:"elena",nt:"Print = imprimir. Favorite food = comida favorita. (Elena imprime la foto en silencio y le pone un marco que ya tenía listo.)",
   npc:["(Elena prints the picture. The frame was ready: she bought it last week, just in case.) What did they like to eat?","(Elena imprime la foto. El marco ya estaba listo: lo compró la semana pasada, por si acaso.) ¿Qué le gustaba comer?"],opts:[
   O("Sweet bread, with a lot of coffee.","Pan dulce, con mucho café.","ok",{go:"end"}),
   O("Everything! And always from my plate.","¡Todo! Y siempre de mi plato.","ok",{go:"end"})]},
  {id:"end",by:"carmen",nt:"Alive and kicking = vivito y coleando. My turn = mi turno. (Lo dice con toda tranquilidad.)",
   npc:["(The candles are burning. Everybody sits down. Nobody is sad.) One day, my picture goes here. I already chose it: I'm very pretty. But not this year! This year I'm alive and kicking!","(Las velas están encendidas. Todos se sientan. Nadie está triste.) Un día mi foto va aquí. Ya la escogí: salgo muy guapa. ¡Pero este año no! ¡Este año estoy vivita y coleando!"],opts:[
   O("And for many years more! What do we put for you? Tamales?","¡Y por muchos años más! ¿Qué le ponemos a usted? ¿Tamales?","ok",{out:"good",re:["Tamales, yes. And a hamburger. I'm American! ...And a very fast shoe.","Tamales, sí. Y una hamburguesa. ¡Soy americana! ...Y una chancla muy veloz."]}),
   O("(You open the orange soda and fill the glasses.) To Tomás!","(Abres el refresco de naranja y llenas los vasos.) ¡Por Tomás!","ok",{out:"good",re:["To Tomás! (She drinks. She makes a horrible face.) ...Still terrible. (And very softly, she starts to sing. Badly.)","¡Por Tomás! (Bebe. Pone una cara horrible.) ...Sigue malísimo. (Y muy bajito empieza a cantar. Mal.)"]}),
   O("The dog is looking at me in that picture.","El perro me está mirando en esa foto.","ok",{out:"fair",re:["He looks at everybody. He wants your bread. (You look at the plate. There's a piece missing.) ...You see?","Mira a todos. Quiere tu pan. (Miras el plato. Falta un pedazo.) ...¿Ves?"]})]}]}}},

/* 9 ---------- the rooster ---------- */
{id:"c_roost",lv:2,who:["miguel"],cast:["miguel","carmen"],help:1,title:["The rooster at 4:30","El gallo de las 4:30"],
 sum:["The Córdovas' rooster sings at 4:30 in the morning. You haven't slept for a week. Complain without losing a friend.","El gallo de los Córdova canta a las 4:30 de la mañana. Llevas una semana sin dormir. Quéjate sin perder la amistad."],idioms:["riseshine","wrongside"],
 keys:[["Do you have a minute?","¿Tienes un minuto?"],["It's a little awkward, but...","Me da un poco de pena, pero..."],["It wakes me up every day.","Me despierta todos los días."],["I haven't slept well.","No he dormido bien."],["Could we find a solution?","¿Buscamos una solución?"],["I really appreciate it.","Te lo agradezco mucho."]],
 make(c){return{task:["4:30 a.m. COCK-A-DOODLE-DOO! Again. At seven, with two coffees and half a face, you knock on Miguel's door.","4:30 de la mañana. ¡QUIQUIRIQUÍ! Otra vez. A las siete, con dos cafés y media cara, tocas en la puerta de Miguel."],turns:[
  {easy:[["Good morning! What a beautiful day! ...What happened to your face?","¡Buenos días! ¡Qué lindo día! ...¿Qué te pasó en la cara?"],["Rise and shine! ...Whoa. Rough night?","¡Arriba, que ya amaneció! ...Uy. ¿Mala noche?"]],ask:["rise and shine","Wake up and be happy!","Rise and shine! = ¡arriba, a levantarse!"],
   nt:"Rise and shine! = ¡arriba! Cock-a-doodle-doo = quiquiriquí. ¡Los gallos también hablan inglés!",
   npc:["Rise and shine, neighbor! What a morning! ...Ooh. Did you get up on the wrong side of the bed?","¡Arriba, que ya amaneció! ¡Qué mañana! ...Uy. ¿Te levantaste con el pie izquierdo?"],opts:[
   O("I got up at 4:30, Miguel. With your rooster. Do you have a minute?","Me levanté a las 4:30, Miguel. Con tu gallo. ¿Tienes un minuto?","ok",{go:"awk"}),
   O("It's a little awkward, but... can we talk about Pancho?","Me da un poco de pena, pero... ¿podemos hablar de Pancho?","ok",{go:"awk"}),
   O("Your chicken is a criminal!","¡Tu pollo es un criminal!","rude",{go:"awk"})]},
  {id:"awk",easy:[["Pancho? What did he do? He is very good!","¿Pancho? ¿Qué hizo? ¡Es muy bueno!"],["Pancho? My Pancho? What'd he do?","¿Pancho? ¿Mi Pancho? ¿Qué hizo?"]],ask:["awkward","A little uncomfortable to say.","Awkward = incómodo, que da pena."],
   nt:"Quejarse en inglés: primero el puente (It's a little awkward, but...), luego el hecho (He wakes me up), y al final la propuesta.",
   npc:["Pancho? What did he do? He's an angel! He's only... punctual.","¿Pancho? ¿Qué hizo? ¡Si es un ángel! Solo es... puntual."],opts:[
   O("He wakes me up every day at 4:30. I haven't slept well for a week.","Me despierta todos los días a las 4:30. No he dormido bien en una semana.","ok",{go:"sorry"}),
   O("He sings under my window. In the dark!","Canta debajo de mi ventana. ¡A oscuras!","ok",{go:"sorry"}),
   O("I don't sleep since a week.","No duermo desde hace una semana.","bad",{fb:["Present perfect + for: I haven't slept well FOR a week.","Presente perfecto + for: I haven't slept well FOR a week."]})]},
  {id:"sorry",easy:[["Oh no! I did not know! I do not hear him. I grew up with roosters.","¡Ay, no! ¡No sabía! Yo no lo oigo. Crecí con gallos."],["No way! I sleep right through it!","¡No me digas! ¡Yo ni lo oigo!"]],ask:["wake up","Stop sleeping.","Wake up = despertar(se)."],
   nt:"Sleep through = dormir sin despertarse a pesar del ruido. Allowed = permitido: muchas ciudades prohíben gallos (roosters), pero no gallinas (hens).",
   npc:["Ay, neighbor! I'm so sorry! For me, that's silence. I grew up with eleven roosters. Why didn't you tell me on Monday?","¡Ay, qué pena! ¡Perdóname! Para mí eso es silencio. Crecí con once gallos. ¿Por qué no me dijiste el lunes?"],opts:[
   O("I didn't want a problem with my favorite neighbors.","No quería problemas con mis vecinos favoritos.","ok",{go:"car"}),
   O("I tried. I fell asleep on your steps.","Lo intenté. Me quedé dormitando en tus escalones.","ok",{go:"car"})]},
  {id:"car",by:"carmen",easy:[["What is the problem with Pancho? I have a solution. Soup!","¿Qué pasa con Pancho? Yo tengo una solución. ¡Sopa!"],["Pancho? I say SOUP.","¿Pancho? Yo digo: SOPA."]],ask:["solution","The answer to a problem.","Solution = solución."],
   nt:"Chicken soup = caldo de pollo. (Pancho está oyendo todo desde la ventana. Se quedó muy callado.)",
   npc:["(Doña Carmen, with a very big pot.) I heard. I have a solution. It has carrots, rice, and four hours on the stove.","(Doña Carmen, con una olla enorme.) Ya oí. Yo tengo una solución. Lleva zanahoria, arroz y cuatro horas en la estufa."],opts:[
   O("No! Not soup! Could we find another solution?","¡No! ¡Sopa no! ¿Buscamos otra solución?","ok",{go:"sol"}),
   O("NO! He has a name, Doña Carmen!","¡NO! ¡Tiene nombre, Doña Carmen!","ok",{go:"sol"})]},
  {id:"sol",by:"miguel",easy:[["He sings when he sees the light. If his house is dark, he sleeps more!","Canta cuando ve la luz. Si su casa está oscura, ¡duerme más!"],["Dark house, late rooster! Simple!","¡Casa oscura, gallo tarde! ¡Fácil!"]],ask:["dark","Without light.","Dark = oscuro."],
   nt:"Es verdad: los gallos cantan antes de salir el sol, y en una caseta oscura y cerrada se oyen mucho menos. Curtain = cortina.",
   npc:["Wait, wait! I own a hardware store! A small house for him, very dark, with thick walls. He won't see the sun until seven!","¡Espera, espera! ¡Tengo una ferretería! Una casita para él, bien oscura, con paredes gruesas. ¡No va a ver el sol hasta las siete!"],opts:[
   O("A five-star hotel! I'll help you build it. Today. PLEASE.","¡Un hotel de cinco estrellas! Te ayudo a construirlo. Hoy. POR FAVOR.","ok",{go:"end"}),
   O("And curtains! Doña Carmen can sew them!","¡Y cortinas! ¡Las cose Doña Carmen!","ok",{go:"end"}),
   O("Let's give him glasses of sun.","Démosle vasos de sol.","bad",{fb:["Sunglasses is one word! Better: I'll help you build it. Today. PLEASE.","¡Sunglasses es una palabra! Mejor: I'll help you build it. Today. PLEASE."]})]},
  {id:"end",by:"miguel",nt:"Sleep like a log = dormir como un tronco. Overslept = se le pegaron las sábanas (oversleep = dormir de más).",
   npc:["(The next day. You open your eyes. 8:15! Silence. Birds. You run to Miguel's.) Neighbor! I overslept! EVERYBODY overslept! The store is closed! Mamá missed the church! It's a disaster!","(Al otro día. Abres los ojos. ¡Las 8:15! Silencio. Pajaritos. Corres con Miguel.) ¡Me quedé dormido! ¡TODOS nos quedamos dormidos! ¡La ferretería está cerrada! ¡Mamá se perdió la misa! ¡Es un desastre!"],opts:[
   O("Ha! He was the alarm clock of the whole street!","¡Ja! ¡Era el despertador de toda la calle!","ok",{out:"good",re:["(Henry, in the street, in pajamas: “WHERE ARE THE CHILDREN?”) ...Okay. New plan: Pancho sings at 6:30. I'll put a small window.","(Henry, en la calle, en pijama: “¿DÓNDE ESTÁN LOS NIÑOS?”) ...Bueno. Nuevo plan: Pancho canta a las 6:30. Le pongo una ventanita."]}),
   O("I slept like a log. I really appreciate it, Miguel.","Dormí como un tronco. Te lo agradezco mucho, Miguel.","ok",{out:"good",re:["For you, anything. (Pancho comes out of his hotel, stretches, and looks at you. You could swear that he winked.)","Por ti, lo que sea. (Pancho sale de su hotel, se estira y te mira. Jurarías que te guiñó el ojo.)"]}),
   O("Doña Carmen, how long does that soup take?","Doña Carmen, ¿cuánto tarda esa sopa?","ok",{out:"fair",re:["(From the hotel, very, very quietly:) “...cock-a-doodle-doo?”","(Desde el hotel, muy, muy bajito:) “...¿quiquiriquí?”"]})]}]}}},

/* 10 ---------- the grandson call ---------- */
{id:"c_scam",lv:2,who:["carmen"],cast:["carmen","miguel"],help:1,title:["“Grandma, it's me!”","“¡Abuela, soy yo!”"],
 sum:["Somebody calls Doña Carmen, crying: “Grandma, I'm in jail, send money!” Help her find out who it really is.","Alguien llama a Doña Carmen llorando: “¡Abuela, estoy en la cárcel, manda dinero!”. Ayúdala a descubrir quién es en realidad."],idioms:["foolme","wool"],
 keys:[["Who's calling, please?","¿Quién habla, por favor?"],["What's your name?","¿Cómo te llamas?"],["Don't give them any money.","No les dé dinero."],["Hang up and call him.","Cuelgue y llámele a él."],["It's a scam.","Es una estafa."],["Let's report it.","Vamos a denunciarlo."]],
 make(c){return{task:["Doña Carmen opens her door with her coat on and her purse in her hand. She's very white. “I need the bank. Now.”","Doña Carmen abre la puerta con el abrigo puesto y el bolso en la mano. Está blanca como el papel. “Necesito ir al banco. Ya”."],turns:[
  {easy:[["My grandson called. He is in jail! He needs $4,000. Do not tell Miguel!","Llamó mi nieto. ¡Está en la cárcel! Necesita $4,000. ¡No le digas a Miguel!"],["My boy! In jail! Four thousand! Shh!","¡Mi niño! ¡En la cárcel! ¡Cuatro mil! ¡Shh!"]],ask:["jail","The place where the police put people.","Jail = cárcel."],
   nt:"Se llama “the grandparent scam” (la estafa del nieto). Tres señales: urgencia, secreto y dinero raro (efectivo, tarjetas de regalo).",
   npc:["My grandson! He called me crying. An accident, the police, the jail! He needs four thousand dollars. And he said, “Don't tell Dad, Grandma!” Take me to the bank!","¡Mi nieto! Me llamó llorando. ¡Un accidente, la policía, la cárcel! Necesita cuatro mil dólares. Y dijo: “¡No le digas a papá, abuela!”. ¡Llévame al banco!"],opts:[
   O("Wait, Doña Carmen. Breathe. What did he say, exactly?","Espere, Doña Carmen. Respire. ¿Qué le dijo exactamente?","ok",{go:"say"}),
   O("Sit down one minute. Did he say his name?","Siéntese un minuto. ¿Le dijo su nombre?","ok",{go:"say"}),
   O("Let's go! Run to the bank!","¡Vamos! ¡Corra al banco!","bad",{fb:["That's what they want: that you run without thinking! Say: Wait. Breathe. What did he say, exactly?","Eso quieren: ¡que corra sin pensar! Di: Wait. Breathe. What did he say, exactly?"]})]},
  {id:"say",easy:[["He said: “Grandma, it is me.” I said: “Is it you, Diego?” And he said yes.","Dijo: “Abuela, soy yo”. Dije: “¿Eres tú, Diego?”. Y dijo que sí."],["“It's me, Grandma!” ...So I said, “Diego?”","“¡Soy yo, abuela!” ...Y le dije: “¿Diego?”"]],ask:["voice","The sound when you speak.","Voice = voz."],
   nt:"El truco: ELLA dio el nombre. Hoy pueden hasta imitar la voz con computadora. Por eso: colgar y llamar tú al número de siempre.",
   npc:["He said, “Grandma, it's me!” I said, “Diego?” And he said, “Yes, Diego!” His voice was strange. He said that he has a cold.","Dijo: “¡Abuela, soy yo!”. Yo dije: “¿Diego?”. Y él: “¡Sí, Diego!”. La voz sonaba rara. Dijo que está resfriado."],opts:[
   O("So YOU said the name first. Did he speak Spanish to you?","O sea que el nombre lo dijo USTED. ¿Le habló en español?","ok",{go:"span"}),
   O("I think it's a scam. Let's call the real Diego.","Creo que es una estafa. Vamos a llamar al Diego de verdad.","ok",{go:"ring"})]},
  {id:"span",nt:"(Doña Carmen se queda quieta. Muy quieta. Diego siempre le habla en español.) Suspicious = sospechoso.",
   npc:["...No. English. All in English. (She takes off her coat, very slowly.) Diego calls me “Abue.” Always. Since he was two years old.","...No. En inglés. Todo en inglés. (Se quita el abrigo, muy despacio.) Diego me dice “Abue”. Siempre. Desde los dos años."],go:"ring",opts:[O("Then that wasn't Diego. Let's call the real one.","Entonces no era Diego. Llamemos al de verdad.")]},
  {id:"ring",easy:[["RING! It is them again! What do I do?","¡RIN! ¡Son ellos otra vez! ¿Qué hago?"],["It's HIM! Now what?","¡Es ÉL! ¿Y ahora?"]],ask:["trick","Something to make you believe a lie.","Trick = truco, engaño."],
   nt:"La pregunta secreta: algo que solo la familia sabe. Buena idea para TODAS las familias: acordar una palabra clave (a family password).",
   npc:["(RIIING! “Unknown number.”) It's him! He's calling again! What do I say?","(¡RIIIN! “Número desconocido”.) ¡Es él! ¡Llama otra vez! ¿Qué le digo?"],opts:[
   O("Ask him a question that only Diego knows.","Pregúntele algo que solo Diego sabe.","ok",{go:"quest"}),
   O("Just hang up, and call Diego's number.","Cuelgue y llame al número de Diego.","ok",{go:"quest"}),
   O("Give him your bank number.","Dele su número de cuenta.","bad",{fb:["NEVER! Say: Ask him a question that only Diego knows.","¡NUNCA! Di: Ask him a question that only Diego knows."]})]},
  {id:"quest",nt:"Pull the wool over my eyes = engañarme (taparme los ojos con lana). (Pone cara de costurera que encontró una mala costura.)",
   npc:["(She answers. Sweet voice.) “My poor Diego! One question for your old grandma. What's the name of our dog?” ...(Silence.) “...Max?” WE HAVE A ROOSTER!","(Contesta. Voz dulcísima.) “¡Mi pobre Diego! Una pregunta para tu abuelita. ¿Cómo se llama nuestro perro?” ...(Silencio.) “...¿Max?” ¡TENEMOS UN GALLO!"],opts:[
   O("HA! Now tell him what you think!","¡JA! ¡Ahora dígale lo que piensa!","ok",{go:"tell"}),
   O("(You give her a thumbs-up.) Hang up, Doña Carmen!","(Le levantas el pulgar.) ¡Cuelgue, Doña Carmen!","ok",{go:"tell"})]},
  {id:"tell",nt:"Fool me once, shame on you; fool me twice, shame on me = la primera vez es culpa tuya; la segunda, mía. Shame = vergüenza.",
   npc:["“Listen to me, boy! You can't pull the wool over MY eyes: I worked with wool for FIFTY YEARS! Does your real grandmother know what you do?” ...(A very small voice: “...No, ma'am.”) CLICK!","“¡Óyeme, muchacho! ¡A mí nadie me tapa los ojos con lana: trabajé con lana CINCUENTA AÑOS! ¿Tu abuela de verdad sabe lo que haces?” ...(Una vocecita: “...No, señora”.) ¡CLIC!"],opts:[
   O("Doña Carmen, you were incredible! Let's report it.","¡Doña Carmen, estuvo increíble! Vamos a denunciarlo.","ok",{go:"end"}),
   O("Now, the real Diego. And Miguel has to know.","Ahora, el Diego de verdad. Y Miguel tiene que saber.","ok",{go:"end"})]},
  {id:"end",by:"miguel",nt:"Para denunciar: reportfraud.ftc.gov (también en español: ReporteFraude.ftc.gov). No hay que tener vergüenza: le pasa a gente muy lista.",
   npc:["(Miguel, out of breath. The real Diego is on speakerphone, eating chips: “Hi, Abue! I'm in the library!”) Mom! Four thousand dollars! Why didn't you call me?","(Miguel, sin aliento. El Diego de verdad está en altavoz, comiendo papitas: “¡Hola, Abue! ¡Estoy en la biblioteca!”) ¡Mamá! ¡Cuatro mil dólares! ¿Por qué no me llamaste?"],opts:[
   O("Don't be angry. She stopped them. With a rooster!","No te enojes. Ella los paró. ¡Con un gallo!","ok",{out:"good",re:["(He hugs her.) ...You're right. (Doña Carmen:) “Fool me once, shame on you. Fool me TWICE... there's no twice. I have a shoe.”","(La abraza.) ...Tienes razón. (Doña Carmen:) “La primera vez es culpa tuya. La segunda... no hay segunda. Tengo una chancla”."]}),
   O("Your family needs a secret word. For emergencies.","Tu familia necesita una palabra secreta. Para emergencias.","ok",{out:"good",re:["(Everybody thinks. Doña Carmen lifts her hand.) “Washing machine.” (Nobody will ever guess it.)","(Todos piensan. Doña Carmen levanta la mano.) “Washing machine”. (Nadie la va a adivinar jamás.)"]}),
   O("So... the bank is closed now?","Entonces... ¿ya cerró el banco?","ok",{out:"fair",re:["(Doña Carmen puts her coat back on.) Yes. But the bakery is open. Danger makes me hungry.","(Doña Carmen se vuelve a poner el abrigo.) Sí. Pero la panadería está abierta. El peligro me da hambre."]})]}]}}}
];
SH_STORES.cordova={name:"The Córdova house",place:"the Córdova family's house",back:"placeMenu",cast:["carmen","elena","miguel"],sit:SH_CORDO,list:()=>SH_CORDO,
 intro:["Welcome to the Córdova house! Tamales, buttons, a birthday... and Doña Carmen's English.","¡A casa de los Córdova! Tamales, botones, un cumpleaños... y el inglés de Doña Carmen."]};
