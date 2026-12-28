/* English at Home · content (help language: Spanish) · house · gameroom
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
/* ---------- scenario 10: game room ---------- */
const GM_K=[
["pool table","a pool table",[322,465,630,272]],["cues","cues",[245,168,70,302]],["triangle","a triangle",[318,220,70,72]],["pool balls","pool balls",[500,483,92,38]],
["jukebox","a jukebox",[65,315,160,268]],["clock","a clock",[42,78,92,130]],["lamp","a lamp",[115,205,92,75]],["poster","a poster",[424,150,135,202]],
["television","a television",[587,166,278,164]],["dartboard","a dartboard",[900,168,127,192]],["darts","darts",[922,303,92,45]],["speaker","a speaker",[582,348,48,77]],
["bottles","bottles",[1068,170,262,78]],["glasses","glasses",[1086,272,122,60]],["beer mugs","beer mugs",[1236,282,102,50]],["shaker","a shaker",[1086,343,36,75]],
["ice bucket","an ice bucket",[1183,355,78,63]],["bar","a bar",[975,405,352,90]],["bar stools","bar stools",[1020,475,320,170]],["fridge","a fridge",[1325,438,100,183]],
["poker table","a poker table",[818,695,572,240]],["poker chips","poker chips",[935,705,140,105]],["cards","cards",[1025,783,148,30]],["bottle opener","a bottle opener",[1198,788,92,25]],
["chair","a chair",[672,690,140,360]],["sofa","a sofa",[0,522,315,505]],["cushions","cushions",[30,555,188,138]],["coffee table","a coffee table",[208,755,322,270]],
["pretzels","pretzels",[316,752,90,65]],["coasters","coasters",[404,796,66,38]]];
const GM_SING={cues:"a cue","pool balls":"a pool ball",darts:"a dart",bottles:"a bottle",glasses:"a glass","beer mugs":"a beer mug","bar stools":"a bar stool","poker chips":"a poker chip",cards:"a card",cushions:"a cushion",pretzels:"a pretzel",coasters:"a coaster"};
const GM_TB={sofa:[0,522,315,300],"pool table":[322,465,630,272],"bar stools":[1020,475,320,170],"poker table":[818,695,572,240],chair:[672,690,140,200],cards:[1050,750,100,100],"bottle opener":[1195,750,100,100],coasters:[387,765,100,100],pretzels:[311,735,100,100],"pool balls":[496,452,100,100],darts:[918,275,100,100],shaker:[1054,330,100,100],speaker:[556,337,100,100]};
const GM_L2=[
{t:"learn",o:["pool table","cues"],s:"Play pool on the pool table with a cue."},
{t:"mc",q:"What do you use to hit the pool balls?",a:"cues",x:["darts","cards"],lab:{cues:"A cue",darts:"A dart",cards:"A card"}},
{t:"learn",o:["triangle","pool balls"],s:"Put the pool balls in the triangle to start the game."},
{t:"mc",q:"What do you use to put the pool balls together?",a:"triangle",x:["ice bucket","coasters"]},
{t:"learn",o:["poker table","poker chips"],s:"Play poker at the poker table with poker chips."},
{t:"mc",q:"What do you bet with in poker?",a:"poker chips",x:["pretzels","coasters"]},
{t:"tap",q:"Tap the cards.",a:"cards"},
{t:"learn",o:["cards"],s:"Shuffle the cards before the game."},
{t:"mc",q:"What do you shuffle before a poker game?",a:"cards",x:["darts","bottles"]},
{t:"learn",o:["dartboard","darts"],s:"Throw the darts at the dartboard."},
{t:"mc",q:"What do you throw at the dartboard?",a:"darts",x:["pool balls","glasses"]},
{t:"order",s:"Play pool on the pool table with a cue"},
{t:"learn",o:["jukebox"],s:"Play some music on the jukebox."},
{t:"mc",q:"What plays music in the game room?",a:"jukebox",x:["fridge","clock"]},
{t:"learn",o:["fridge","beer mugs"],s:"Take a cold drink from the fridge and pour it into a beer mug."},
{t:"mc",q:"Where are the cold drinks?",a:"fridge",x:["jukebox","poster"],lab:{fridge:"In the fridge",jukebox:"In the jukebox",poster:"On the poster"}},
{t:"learn",o:["bar","bar stools"],s:"Sit on a bar stool at the bar."},
{t:"mc",q:"Where do you sit at the bar?",a:"bar stools",x:["poker table","pool table"],lab:{"bar stools":"On a bar stool","poker table":"On the poker table","pool table":"On the pool table"}},
{t:"type",a:"cards"},
{t:"learn",o:["ice bucket","glasses"],s:"Put ice from the ice bucket in the glasses."},
{t:"mc",q:"Where is the ice?",a:"ice bucket",x:["shaker","fridge"],lab:{"ice bucket":"In the ice bucket",shaker:"In the shaker",fridge:"In the fridge"}},
{t:"learn",o:["shaker"],s:"Use the shaker to make a cocktail."},
{t:"mc",q:"What do you use to make a cocktail?",a:"shaker",x:["triangle","lamp"]},
{t:"tap",q:"Tap the bottle opener.",a:"bottle opener"},
{t:"learn",o:["bottle opener"],s:"Open the bottle with the bottle opener."},
{t:"mc",q:"What do you use to open a bottle?",a:"bottle opener",x:["cues","coasters"]},
{t:"learn",o:["coasters","coffee table"],s:"Put your glass on a coaster, not on the table."},
{t:"mc",q:"Where do you put your glass?",a:"coasters",x:["pool table","cards"],lab:{coasters:"On a coaster","pool table":"On the pool table",cards:"On the cards"}},
{t:"learn",o:["television"],s:"Watch the game on the television."},
{t:"mc",q:"Where do you watch the football game?",a:"television",x:["dartboard","poster"],lab:{television:"On the television",dartboard:"On the dartboard",poster:"On the poster"}},
{t:"order",s:"Put your glass on a coaster"},
{t:"type",a:"darts"}];
const GAME_NIGHT={title:"GAME NIGHT!",lines:["Friday, 8 p.m.","At our house","Pool, poker and darts","Bring snacks. We have the drinks!","See you there!"]};
const GM_L3=[
{title:"Game night invitation",intro:"Your partner made an invitation for your friends. Let's read it!",end:"The invitations are ready. Friday will be fun!",steps:[
 {t:"choose",card:GAME_NIGHT,q:"Read the invitation. When is game night?",o:[
  C("It is on Friday at 8 p.m."),
  C("It was on Friday at 8 p.m.","Almost. Game night is in the future: It is on Friday."),
  C("It being on Friday at 8 p.m.","Almost. Say: It is on Friday.")]},
 {t:"choose",card:GAME_NIGHT,q:"What should the friends bring?",o:[
  C("They should bring snacks."),
  C("They should brought snacks.","Almost. After should, use the base verb: They should bring."),
  C("They should bringing snacks.","Almost. After should, use the base verb: They should bring.")]},
 {t:"choose",sam:"Who are you going to invite?",q:"What do you answer?",o:[
  C("I'm going to invite Pat and some friends from work."),
  C("I invited Pat tomorrow.","No. That is future: I'm going to invite."),
  C("I am invite Pat.","Almost. Say: I'm going to invite Pat.")]},
 {t:"choose",sam:"What will we play first?",q:"What do you answer?",o:[
  C("We will play pool first, and then poker."),
  C("We played pool first on Friday.","No. Friday is in the future: we will play."),
  C("We will playing pool.","Almost. After will, use the base verb: we will play.")]},
 {t:"tap",q:"Get the room ready. Tap the triangle, then tap the pool table.",a:["triangle","pool table"]},
 {t:"choose",sam:"Have you cleaned the game room?",q:"What do you answer?",o:[
  C("Yes, I have cleaned it. Everything is in its place."),
  C("Yes, I have clean it.","Almost. After have, use the participle: cleaned."),
  C("No, but my friends don't care.","Your partner loves order! Say you have cleaned it.")]}]},
{title:"A game of pool",intro:"It's Friday night. Pat wants to play pool with you.",end:"What a great game! Pat says: Next time I will win!",steps:[
 {t:"choose",q:"Pat asks: Can you show me how to start?",o:[
  C("Sure. First, put the pool balls in the triangle."),
  C("Sure. First, put the pool balls in the triangle yesterday.","No. Yesterday is past. It's an instruction for now: First, put the balls in the triangle."),
  C("Sure. First, putting the pool balls in the triangle.","Almost. For an instruction, use the base verb: First, put...")]},
 {t:"tap",q:"Find the cues.",a:["cues"]},
 {t:"choose",q:"Pat asks: What are you doing?",o:[
  C("I'm hitting the white ball with my cue."),
  C("I hit the white ball tomorrow.","No. Pat asks about now: I'm hitting."),
  C("I hitting the white ball with my cue.","Almost. Say: I'm hitting the white ball.")]},
 {t:"choose",q:"Pat asks: Do you play pool often?",o:[
  C("Yes, I play every Friday with my friends."),
  C("Yes, I playing every Friday.","Almost. For habits, say: I play every Friday."),
  C("Yes, I will play every Friday yesterday.","No. For habits, use the simple present: I play.")]},
 {t:"fill",q:"The music is too low. Turn up the ___.",a:"jukebox",x:{fridge:"No. The fridge has cold drinks. Turn up the jukebox.",clock:"No. The clock tells the time. Turn up the jukebox."}},
 {t:"choose",sam:"Who is winning?",q:"What do you answer?",o:[
  C("I'm winning! Pat has three balls on the table."),
  C("I won tomorrow!","No. Your partner asks about now: I'm winning."),
  C("I am win.","Almost. Use the -ing form: I'm winning.")]}]},
{title:"Poker night",intro:"Last Friday, you and your friends played poker. Your partner wants to know everything!",end:"Next Friday is a new game. Good luck!",steps:[
 {t:"choose",sam:"Who won the poker game last Friday?",q:"What do you answer?",o:[
  C("Pat won. Pat had a lot of poker chips."),
  C("Pat wins last Friday.","Almost. Last Friday is past: Pat won."),
  C("Pat will win last Friday.","No. Last Friday is past: Pat won.")]},
 {t:"tap",q:"Find the poker chips.",a:["poker chips"]},
 {t:"choose",sam:"What were you doing when I came in?",q:"What do you answer?",o:[
  C("I was shuffling the cards."),
  C("I am shuffling the cards yesterday.","No. Your partner asks about the past: I was shuffling."),
  C("I were shuffling the cards.","Almost. With I, use was: I was shuffling.")]},
 {t:"choose",sam:"Did you play darts too?",q:"What do you answer?",o:[
  C("Yes, we did. I threw the darts very well."),
  C("Yes, we did. I throwed the darts.","No. Throwed is not a word. The past of throw is threw."),
  C("Yes, we do. I throw the darts yesterday.","Almost. Say: Yes, we did. I threw the darts.")]},
 {t:"order",q:"Put the sentences in time order.",lines:["First, we played pool.","Then, we watched the football game on TV.","After that, we played poker.","Finally, we cleaned the game room."]},
 {t:"choose",sam:"Have you ever won a poker game?",q:"What do you answer?",o:[
  C("Yes, I have won many times."),
  C("Yes, I have win many times.","Almost. After have, use the participle: won."),
  C("Yes, I winned many times.","No. Winned is not a word. Say: I have won.")]}]},
{title:"Behind the bar",intro:"Your friends are thirsty! Your partner helps you at the bar.",end:"Cheers! Everybody is happy, and the tables are clean.",steps:[
 {t:"choose",q:"Pat says: Can I have a cold drink, please?",o:[
  C("Sure! Here is a cold drink from the fridge."),
  C("Sure! Here was a cold drink from the fridge.","Almost. You give it now: Here is a cold drink."),
  C("Sure! I gave you a drink tomorrow.","No. Say: Sure! Here is a cold drink.")]},
 {t:"tap",q:"Open the bottle. Tap the bottle opener.",a:["bottle opener"]},
 {t:"fill",q:"Your partner wants a cocktail. Use the ___.",a:"shaker",x:{triangle:"No. The triangle is for pool balls. Use the shaker.",darts:"No. Darts are for the dartboard. Use the shaker."}},
 {t:"choose",sam:"Please don't put the glasses on the table without a coaster!",q:"What do you say?",o:[
  C("Sorry, my love. I'll use the coasters."),
  C("The table likes the glasses.","Ha ha! Your partner loves order. Say sorry and use the coasters."),
  C("I put the glass on the pool table.","No! Never on the pool table. Use a coaster.")]},
 {t:"choose",sam:"Have you put ice in the ice bucket?",q:"What do you answer?",o:[
  C("Yes, I have put ice in it."),
  C("Yes, I have putted ice in it.","No. Putted is not a word. The participle of put is put."),
  C("Yes, I will put ice yesterday.","No. Say: Yes, I have put ice in it.")]},
 {t:"choose",q:"Everybody has a drink. What do you say?",o:[
  C("Cheers! Thank you for coming, my friends."),
  C("Cheers! Thank you for come, my friends.","Almost. After for, use -ing: Thank you for coming."),
  C("Cheers! You came tomorrow.","No. Say: Cheers! Thank you for coming.")]}]}];
const GM_LQ=[
{s:"The jukebox is next to the sofa.",q:"Where is the jukebox?",o:["Next to the sofa.","Behind the bar.","Under the pool table."],k:"jukebox"},
{s:"Pat has won the poker game.",q:"Who has won the game?",o:["Pat.","Ana.","Nobody."],k:"poker chips"},
{s:"On Friday we will play pool with our friends.",q:"What will they play on Friday?",o:["Pool.","Tennis.","Soccer."],k:"pool table"},
{s:"Please put your glass on a coaster.",q:"Where should you put your glass?",o:["On a coaster.","On the pool table.","On the cards."],k:"coasters"},
{s:"I left the bottle opener on the poker table.",q:"Where did the person leave the bottle opener?",o:["On the poker table.","In the fridge.","On the bar stool."],k:"bottle opener"},
{s:"The dartboard is next to the television.",q:"Where is the dartboard?",o:["Next to the television.","Above the sofa.","Under the bar."],k:"dartboard"},
{s:"There are three bar stools at the bar.",q:"How many bar stools are there?",o:["Three.","Two.","Four."],k:"bar stools"},
{s:"I'm going to put the pool balls in the triangle.",q:"What is the person going to do?",o:["Put the pool balls in the triangle.","Shuffle the cards.","Open a bottle."],k:"triangle"},
{s:"The cold drinks are in the fridge.",q:"Where are the cold drinks?",o:["In the fridge.","On the bar.","In the ice bucket."],k:"fridge"},
{s:"The cues are on the wall, next to the poster.",q:"Where are the cues?",o:["On the wall.","On the poker table.","Under the sofa."],k:"cues"},
{s:"I have already shuffled the cards.",q:"Did the person shuffle the cards?",o:["Yes, already.","Not yet.","Tomorrow."],k:"cards"},
{s:"We were watching the game when Pat arrived.",q:"What were they doing?",o:["Watching the game.","Playing poker.","Cleaning the bar."],k:"television"}];
const GM_SQ=[
{s:"Let's play pool tonight.",k:"pool table"},{s:"Shuffle the cards, please.",k:"cards"},{s:"I have won the poker game.",k:"poker chips"},
{s:"Put your glass on a coaster.",k:"coasters"},{s:"I'm going to invite my friends.",k:"poker table"},{s:"Where is the bottle opener?",k:"bottle opener"},
{s:"Play some music on the jukebox.",k:"jukebox"},{s:"I was shuffling the cards.",k:"cards"},{s:"Take a cold drink from the fridge.",k:"fridge"},
{s:"We will watch the game on TV.",k:"television"},{s:"Cheers! Thank you for coming.",k:"glasses"},{s:"My partner loves a clean game room.",k:"bar"}];

/* Spanish for the Level 2 sentences (used with "Ayuda en español") */
Object.assign(ES_S,{"Play pool on the pool table with a cue.":"Juega billar en la mesa de billar con un taco.",
"What do you use to hit the pool balls?":"¿Qué usas para golpear las bolas de billar?",
"A cue":"Un taco",
"A dart":"Un dardo",
"A card":"Una carta",
"Put the pool balls in the triangle to start the game.":"Pon las bolas de billar en el triángulo para empezar el juego.",
"What do you use to put the pool balls together?":"¿Qué usas para juntar las bolas de billar?",
"Play poker at the poker table with poker chips.":"Juega póker en la mesa de póker con fichas.",
"What do you bet with in poker?":"¿Con qué apuestas en el póker?",
"Tap the cards.":"Toca las cartas.",
"Shuffle the cards before the game.":"Baraja las cartas antes del juego.",
"What do you shuffle before a poker game?":"¿Qué barajas antes de un juego de póker?",
"Throw the darts at the dartboard.":"Lanza los dardos al tablero.",
"What do you throw at the dartboard?":"¿Qué lanzas al tablero de dardos?",
"Play pool on the pool table with a cue":"Juega billar en la mesa de billar con un taco",
"Play some music on the jukebox.":"Pon música en la rocola.",
"What plays music in the game room?":"¿Qué toca música en el cuarto de juegos?",
"Take a cold drink from the fridge and pour it into a beer mug.":"Saca una bebida fría del refrigerador y sírvela en una jarra de cerveza.",
"Where are the cold drinks?":"¿Dónde están las bebidas frías?",
"In the fridge":"En el refrigerador",
"In the jukebox":"En la rocola",
"On the poster":"En el póster",
"Sit on a bar stool at the bar.":"Siéntate en un taburete en la barra.",
"Where do you sit at the bar?":"¿Dónde te sientas en la barra?",
"On a bar stool":"En un taburete",
"On the poker table":"En la mesa de póker",
"On the pool table":"En la mesa de billar",
"Put ice from the ice bucket in the glasses.":"Pon hielo de la hielera en los vasos.",
"Where is the ice?":"¿Dónde está el hielo?",
"In the ice bucket":"En la hielera",
"In the shaker":"En la coctelera",
"Use the shaker to make a cocktail.":"Usa la coctelera para preparar un cóctel.",
"What do you use to make a cocktail?":"¿Qué usas para preparar un cóctel?",
"Tap the bottle opener.":"Toca el destapador.",
"Open the bottle with the bottle opener.":"Abre la botella con el destapador.",
"What do you use to open a bottle?":"¿Qué usas para abrir una botella?",
"Put your glass on a coaster, not on the table.":"Pon tu vaso sobre un posavasos, no sobre la mesa.",
"Where do you put your glass?":"¿Dónde pones tu vaso?",
"On a coaster":"Sobre un posavasos",
"On the cards":"Sobre las cartas",
"Watch the game on the television.":"Mira el partido en el televisor.",
"Where do you watch the football game?":"¿Dónde ves el partido de fútbol americano?",
"On the television":"En el televisor",
"On the dartboard":"En el tablero de dardos",
"Put your glass on a coaster":"Pon tu vaso sobre un posavasos"});

SCENES.gameroom={name:"Game room",img:"gameroom.jpg",W:1448,H:1086,K:GM_K,L2:GM_L2,L3:GM_L3,LQ:GM_LQ,SQ:GM_SQ,TB:GM_TB,SING:GM_SING,l3t:"Game night with your partner and friends"};
/* ---------- Grammar (Level 3): see content/es/grammar.js ---------- */
GRAMMAR["gameroom"]={
"0.0":[["be_present", "\"When is game night?\" Respuesta con to be en presente: It is on Friday at 8 p.m. On va con días y at con horas."], ["be_past", "Was es pasado. La noche de juegos todavía no pasa. La pregunta usa is: It is."], ["error", "Being sin is no forma un verbo: It is on Friday."]],
"0.1":[["should", "\"What should the friends bring?\" Respuesta: They should bring + cosa. Should + verbo en forma base."], ["error", "Después de should va la forma base: bring. Brought es pasado."], ["error", "Después de should va la forma base, no -ing: bring."]],
"0.2":[["going_to", "La pregunta usa going to (Who are you going to invite?). Respuesta: I'm going to + invite."], ["error", "Invited es pasado y tomorrow es futuro. No combinan."], ["error", "Am + invite no existe. Falta going to: I'm going to invite."]],
"0.3":[["future_will", "\"What will we play first?\" usa will. Respuesta: We will play... first, and then... Will + verbo en forma base."], ["error", "Played es pasado, pero el viernes todavía no llega."], ["error", "Después de will va la forma base: will play, no will playing."]],
"0.5":[["present_perfect", "\"Have you cleaned...?\" es presente perfecto: I have + cleaned. Luego Everything is in its place, en presente: así está ahora."], ["error", "Después de have va el participio: cleaned, no clean."], ["present_simple", "Don't care es presente simple correcto (con they / my friends se usa don't), pero no responde la pregunta."]],
"1.0":[["imperative", "Para explicar cómo empezar se usa el imperativo: First, put the pool balls in the triangle."], ["error", "Yesterday no va con una instrucción para ahora. Imperativo: First, put the pool balls..."], ["error", "Con -ing no se dan instrucciones. Imperativo: put."]],
"1.2":[["present_continuous", "\"What are you doing?\" pregunta por ahora: I'm + hitting. Hit duplica la t: hitting."], ["error", "Tomorrow es futuro y la pregunta es sobre ahora."], ["error", "Falta am. El presente continuo necesita am / is / are + -ing: I'm hitting."]],
"1.3":[["present_simple", "\"Do you play... often?\" pregunta por un hábito: presente simple. I play every Friday. Con I el verbo no lleva -s."], ["error", "Falta am, y para hábitos se usa presente simple: I play every Friday."], ["error", "Will (futuro) y yesterday (pasado) no combinan, y para un hábito se usa presente simple."]],
"1.5":[["present_continuous", "\"Who is winning?\" es presente continuo: lo que pasa ahora en el juego. I'm + winning (win duplica la n). Luego Pat has... en presente: con una persona, have cambia a has."], ["error", "Won es pasado y tomorrow es futuro. Y la pregunta es sobre ahora."], ["error", "Am + win no existe. Para ahora: I'm winning."]],
"2.0":[["past_simple", "\"Who won... last Friday?\" está en pasado: Pat won. Pat had... también es pasado (have, had, had)."], ["error", "Last Friday es pasado, así que no va wins (presente). Va won."], ["error", "Will win es futuro y last Friday es pasado. No combinan."]],
"2.2":[["past_continuous", "\"What were you doing when I came in?\" pide pasado continuo: I was + shuffling (shuffle pierde la e)."], ["error", "Am shuffling es presente y yesterday es pasado. Para el pasado: I was shuffling."], ["error", "Con I se usa was, no were."]],
"2.3":[["short_answer", "\"Did you play...?\" se contesta con did: Yes, we did. Luego I threw... en pasado: throw es irregular (throw, threw, thrown)."], ["error", "Yes, we did está bien, pero throwed no existe. El pasado de throw es threw."], ["error", "La pregunta usa did, así que se responde we did (no we do). Y yesterday pide pasado: threw."]],
"2.5":[["present_perfect", "\"Have you ever won...?\" pregunta por experiencias: I have won (win, won, won). Many times dice cuántas veces."], ["error", "Después de have va el participio: won, no win."], ["error", "Winned no existe. El pasado y el participio de win son won."]],
"3.0":[["there_is", "Here is + una cosa (a cold drink) sirve para entregar algo."], ["error", "Here was es pasado. Para entregar algo ahora: Here is."], ["error", "Gave es pasado y tomorrow es futuro. No combinan. Para entregar algo ahora: Here is..."]],
"3.3":[["future_will", "Te disculpas y prometes en el momento: I'll (I will) + use."], ["present_simple", "Likes es presente simple correcto (the table = it, con -s), pero no tiene sentido y no pide disculpas."], ["past_simple", "I put puede ser pasado y está bien formado, pero el vaso nunca va en la mesa de billar."]],
"3.4":[["present_perfect", "\"Have you put...?\" es presente perfecto. Put no cambia: put, put, put. Respuesta: I have put ice in it."], ["error", "Putted no existe. El participio de put es put."], ["error", "Will put es futuro y yesterday es pasado. No combinan."]],
"3.5":[["present_simple", "Cheers! es un brindis. Thank you for coming: después de for el verbo va con -ing (coming)."], ["error", "Después de for el verbo va con -ing: Thank you for coming."], ["error", "Came es pasado y tomorrow es futuro. No combinan."]]};
