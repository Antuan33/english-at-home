/* English at Home · content (help language: Spanish) · Talk to the people · town · bank (needs mall/common.js)
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
Object.assign(SH_CAST,{
 sofia:{name:"Sofia Herrera",short:"Sofia",job:"Teller",rate:1,pitch:1.1,f:1},
 doris:{name:"Doris Lane",short:"Doris",job:"Teller",rate:.92,pitch:.95,f:1},
 ben:{name:"Ben Carter",short:"Ben",job:"Loan officer",rate:1.03,pitch:.95},
 arthur:{name:"Arthur Whitmore",short:"Arthur",job:"Bank manager",rate:.88,pitch:.8}});
Object.assign(SH_GREET,{
 sofia:{happy:["Good morning! Welcome to Villa Alta Bank.","¡Buenos días! Le doy la bienvenida al Villa Alta Bank."],busy:["Hello! Thank you for waiting.","¡Hola! Gracias por esperar."],tired:["Hi! It's been a long Friday.","¡Hola! Ha sido un viernes largo."]},
 doris:{happy:["Good morning. Next, please.","Buenos días. Siguiente, por favor."],busy:["Next! Please have your papers ready.","¡Siguiente! Tenga sus papeles listos, por favor."],tired:["Yes, hello. Next, please.","Sí, hola. Siguiente, por favor."]},
 ben:{happy:["Hey, come on in! Have a seat.","¡Hola, pase! Tome asiento."],busy:["Hi! Let me close this file. Okay, I'm ready.","¡Hola! Déjeme cerrar esta carpeta. Bien, listo."],tired:["Hi! Sorry, the new baby doesn't sleep. Neither do I!","¡Hola! Perdón, el bebé no duerme. ¡Y yo tampoco!"]},
 arthur:{happy:["Good morning. I'm Arthur Whitmore, the manager.","Buenos días. Soy Arthur Whitmore, el gerente."],busy:["Good morning. I have ten minutes.","Buenos días. Tengo diez minutos."],tired:["Good afternoon. Please, sit down.","Buenas tardes. Siéntese, por favor."]}});
Object.assign(SH_RUDE,{
 sofia:["I want to help you. Please be patient with me.","Quiero ayudarle. Tenga paciencia, por favor."],
 doris:["Excuse me? In this bank, we are polite.","¿Perdón? En este banco somos educados."],
 ben:["Whoa. Let's take a breath, okay?","Epa. Respiremos un momento, ¿sí?"],
 arthur:["I beg your pardon? Let's keep this professional.","¿Cómo dice? Mantengamos el respeto."]});
Object.assign(SH_ID,{
 rainyday:["Save for a rainy day","Keep some money for a time when you have problems.","I put away twenty dollars a week for a rainy day.","Ahorrar para los tiempos difíciles."],
 pennysaved:["A penny saved is a penny earned","Saving money is as good as making money.","I make my own coffee. A penny saved is a penny earned!","Centavo ahorrado, centavo ganado."],
 bythebook:["Go by the book","Follow the rules exactly.","My boss goes by the book. No exceptions.","Seguir las reglas al pie de la letra."],
 crosst:["Dot the i's and cross the t's","Be careful with every small detail.","Read the contract again. Dot the i's and cross the t's.","Cuidar cada detalle."],
 losetrack:["Lose track of","Forget where something is or how much time has passed.","I lost track of my keys, and then I lost track of time!","Perder la cuenta o la pista de algo."],
 relief:["What a relief!","Now I feel better, because the problem is over.","You found my wallet? What a relief!","¡Qué alivio!"],
 inred:["In the red","Your account is below zero. You owe money.","After Christmas, my account was in the red.","En números rojos."],
 benefit:["Give someone the benefit of the doubt","Believe a person when you are not sure.","He says he paid. Let's give him the benefit of the doubt.","Darle a alguien el beneficio de la duda."],
 makeends:["Make ends meet","Have just enough money to pay for everything.","Rent is so high. It's hard to make ends meet.","Llegar a fin de mes."],
 bite:["Don't bite off more than you can chew","Don't take a job or a debt that is too big for you.","Two jobs and night school? Don't bite off more than you can chew.","El que mucho abarca, poco aprieta."],
 rat:["Smell a rat","Feel that something is wrong or dishonest.","A free trip? I smell a rat.","Oler a gato encerrado."],
 toogood:["Too good to be true","So good that it is probably false.","A new car for five hundred dollars? It's too good to be true.","Demasiado bueno para ser verdad."],
 rate:["Going rate","The normal price that most people pay.","Twenty dollars an hour is the going rate for a babysitter.","El precio o la tarifa normal."],
 adds:["It adds up","Many small amounts become a big amount.","Four dollars a day for coffee? It adds up!","Poquito a poquito, se va sumando."],
 smallbills:["Break a bill","Change a big bill for smaller ones.","Can you break a twenty?","Cambiar un billete por otros más chicos."],
 phony:["Phony as a three-dollar bill","Completely fake. There are no three-dollar bills!","His story was as phony as a three-dollar bill.","Más falso que un billete de tres dólares."],
 rome:["Rome wasn't built in a day","Big, good things take time.","Your English is better every month. Rome wasn't built in a day!","Roma no se hizo en un día."],
 baby:["Baby steps","Small steps, one after another.","Learn five words a day. Baby steps!","Pasito a pasito."],
 outorder:["Out of order","Broken. It isn't working.","The elevator is out of order. Take the stairs.","Fuera de servicio."],
 redtape:["Red tape","Too many papers and rules.","I waited two months because of the red tape.","Papeleo, burocracia."]});

const SH_BANK=[
/* 1 ---------- open an account ---------- */
{id:"b_open",lv:2,who:["sofia"],cast:["sofia"],help:1,title:["My first bank account","Mi primera cuenta de banco"],
 sum:["Open your first account. Choose checking or savings, show your documents, and ask about the monthly fee.","Abre tu primera cuenta. Elige cuenta corriente o de ahorros, muestra tus documentos y pregunta por el cobro mensual."],idioms:["rainyday","pennysaved"],
 keys:[["I'd like to open an account.","Quisiera abrir una cuenta."],["checking / savings","cuenta corriente / de ahorros"],["Is there a monthly fee?","¿Hay un cobro mensual?"],["proof of address","comprobante de domicilio"],["How much do I need to start?","¿Cuánto necesito para empezar?"],["debit card","tarjeta de débito"]],
 make(c){return{task:["You keep your money in a cookie jar. It's time to open a bank account. You have $300, your passport and an electric bill.","Guardas tu dinero en un tarro de galletas. Es hora de abrir una cuenta. Tienes $300, tu pasaporte y un recibo de luz."],turns:[
  {easy:[["How may I assist you today?","¿En qué le puedo servir hoy?"],["What can I do for you?","¿Qué puedo hacer por usted?"]],ask:["account","An account is where the bank keeps your money for you.","Account = cuenta."],
   nt:"Open an account = abrir una cuenta. Teller = cajero o cajera del banco; la máquina se llama ATM. Would like to = quisiera.",
   npc:[c.g[0]+" How can I help you today?",c.g[1]+" ¿En qué le puedo ayudar hoy?"],opts:[
   O("I'd like to open an account, please.","Quisiera abrir una cuenta, por favor.","ok",{go:"type"}),
   O("I keep my money in a cookie jar. I need a bank!","Guardo mi dinero en un tarro de galletas. ¡Necesito un banco!","ok",{go:"jar"}),
   O("I want to open the bank.","Quiero abrir el banco.","bad",{fb:["The bank is already open! Say: I'd like to open an account, please.","¡El banco ya está abierto! Di: I'd like to open an account, please."]})]},
  {id:"jar",nt:"Cookie jar = tarro de galletas. Hide = esconder; hid = escondió. Under the mattress = debajo del colchón.",
   npc:["Ha! My mother hid hers under the mattress. Don't worry, your money is safe here. And we have no cookies.","¡Ja! Mi mamá escondía el suyo debajo del colchón. No se preocupe, aquí su dinero está seguro. Y no tenemos galletas."],go:"type",opts:[O("No cookies? Okay, I still want an account.","¿Sin galletas? Bueno, igual quiero una cuenta.")]},
  {id:"type",easy:[["Would you prefer a checking account or a savings account?","¿Prefiere una cuenta corriente o una de ahorros?"],["Checking or savings?","¿Corriente o de ahorros?"]],ask:["checking","A checking account is for every day: pay bills, buy food, use a card.","Checking = cuenta corriente, para el uso diario."],
   nt:"Checking = cuenta para el día a día (pagos, tarjeta, cheques). Savings = cuenta de ahorros. Safe = seguro o caja fuerte; save = ahorrar.",
   npc:["Of course. Checking or savings?","Por supuesto. ¿Corriente o de ahorros?"],opts:[
   O("What's the difference?","¿Cuál es la diferencia?","ok",{go:"diff"}),
   O("A checking account, please. I need a debit card.","Una cuenta corriente, por favor. Necesito una tarjeta de débito.","ok",{go:"fee"}),
   O("I'm just checking, thanks.","Solo estoy mirando, gracias.","bad",{fb:["“Just checking” = only looking. A checking account is for every day. Say: A checking account, please.","“Just checking” = solo miro. Checking account = cuenta corriente. Di: A checking account, please."]})]},
  {id:"diff",nt:"Every day (dos palabras) = todos los días. Interest = interés: el banco te paga un poquito por ahorrar. A rainy day = tiempos difíciles.",
   npc:["Checking is for every day: food, rent, bills. Savings is for the future, for a rainy day. The bank pays you a little interest.","La corriente es para todos los días: comida, renta, cuentas. La de ahorros es para el futuro, para tiempos difíciles. El banco le paga un poco de interés."],opts:[
   O("Can I open both?","¿Puedo abrir las dos?","ok",{go:"both"}),
   O("I'll start with checking, then.","Entonces empiezo con la corriente.","ok",{go:"fee"})]},
  {id:"both",nt:"Move money = pasar dinero. Every month = cada mes. A penny saved is a penny earned lo dicen todos los abuelos.",
   npc:["Yes! And you can move ten dollars a month to savings. A penny saved is a penny earned!","¡Sí! Y puede pasar diez dólares al mes a sus ahorros. ¡Centavo ahorrado, centavo ganado!"],go:"fee",opts:[O("My grandfather says that too!","¡Mi abuelo también lo dice!"),O("Ten dollars a month. I can do that.","Diez dólares al mes. Eso sí puedo.")]},
  {id:"fee",easy:[["Do you have any questions about the account?","¿Tiene preguntas sobre la cuenta?"],["Any questions so far?","¿Alguna duda hasta aquí?"]],ask:["so far","So far = until now.","So far = hasta ahora."],
   nt:"Fee = cobro, comisión. Monthly = mensual. Antes de firmar pregunta siempre: Is there a monthly fee?",
   npc:["Good choice. Any questions before we start?","Buena elección. ¿Alguna pregunta antes de empezar?"],opts:[
   O("Yes. Is there a monthly fee?","Sí. ¿Hay un cobro mensual?","ok",{go:"feeans"}),
   O("How much money do I need to start?","¿Cuánto dinero necesito para empezar?","ok",{go:"start"})]},
  {id:"feeans",nt:"Balance = saldo. Keep = mantener. Waive the fee = no cobrar la comisión. At least = al menos.",
   npc:["Great question! It's ten dollars a month. But it's free if you keep five hundred dollars, or if your job pays directly into the account.","¡Muy buena pregunta! Son diez dólares al mes. Pero es gratis si mantiene quinientos dólares, o si su trabajo deposita directo en la cuenta."],opts:[
   O("My job can do that. How do I set it up?","Mi trabajo puede hacerlo. ¿Cómo se configura?","ok",{go:"direct"}),
   O("I only have three hundred. Is that enough to start?","Solo tengo trescientos. ¿Alcanza para empezar?","ok",{go:"start"})]},
  {id:"direct",nt:"Direct deposit = el sueldo llega directo a la cuenta. Boss = jefe o jefa. Form = formulario.",
   npc:["It's called direct deposit. I'll print a form. Give it to your boss, and your pay comes straight here.","Se llama depósito directo. Le imprimo un formulario. Se lo da a su jefe y su sueldo llega directo aquí."],go:"start",opts:[O("Perfect. No more paper checks!","Perfecto. ¡No más cheques de papel!")]},
  {id:"start",nt:"Minimum = mínimo. Twenty-five = veinticinco. You're all set to... = ya puede...",
   npc:["The minimum to open the account is only twenty-five dollars. How much would you like to deposit?","El mínimo para abrir la cuenta es de solo veinticinco dólares. ¿Cuánto quiere depositar?"],opts:[
   O("Three hundred dollars, in cash.","Trescientos dólares, en efectivo.","ok",{go:"docs"}),
   O("Two hundred. I'll keep one hundred for food.","Doscientos. Guardo cien para comida.","ok",{go:"docs"}),
   O("Three hundreds dollar.","Tres cientos dólar.","bad",{fb:["With a number, hundred has no -s, but dollars does: three hundred dollars.","Con un número, hundred va sin -s, pero dollars sí la lleva: three hundred dollars."]})]},
  {id:"docs",easy:[["I need to see a photo identification and a proof of address.","Necesito ver una identificación con foto y un comprobante de domicilio."],["Got a photo ID, and something with your address on it?","¿Tiene identificación con foto y algo con su dirección?"]],ask:["proof of address","A paper with your name and your address, like an electric bill.","Proof of address = comprobante de domicilio, como un recibo de luz."],
   nt:"Photo ID = identificación con foto. Proof = prueba. Proof of address = recibo de luz, de agua o contrato de renta.",
   npc:["Now I need two things: a photo ID and a proof of address.","Ahora necesito dos cosas: una identificación con foto y un comprobante de domicilio."],opts:[
   O("Here's my passport and my electric bill.","Aquí están mi pasaporte y mi recibo de luz.","ok",{go:"check"}),
   O("Is a passport okay?","¿Sirve un pasaporte?","ok",{go:"passport"}),
   O("I live here. I promise!","Vivo aquí. ¡Lo prometo!","bad",{fb:["The bank needs a paper with your address. Say: Here's my passport and my electric bill.","El banco necesita un papel con tu dirección. Di: Here's my passport and my electric bill."]})]},
  {id:"passport",nt:"Of course = por supuesto. It has to be valid = tiene que estar vigente. Valid = vigente, expired = vencido.",
   npc:["Yes, a passport is fine, if it's valid. And your address?","Sí, un pasaporte sirve, si está vigente. ¿Y su dirección?"],go:"check",opts:[O("Here's my electric bill.","Aquí está mi recibo de luz.")]},
  {id:"check",easy:[["The address here says Main Street. Is it correct?","La dirección dice Main Street. ¿Es correcta?"],["Main Street, right? Near Bet?","Main Street, ¿no? ¿Cerca de Bet?"]],ask:["correct","Correct = right, no mistakes.","Correct = correcto."],
   nt:"Is that correct? = ¿es correcto? Next to = al lado de. En inglés el número va antes de la calle: 12 Main Street.",
   npc:["Thank you. Main Street... Oh, you live next to Bet! Is this address correct?","Gracias. Main Street... ¡Ah, vive al lado de Bet! ¿Esta dirección es correcta?"],opts:[
   O("Yes, that's correct.","Sí, es correcta.","ok",{go:"pin"}),
   O("Yes! She corrects my English through the window.","¡Sí! Me corrige el inglés por la ventana.","ok",{go:"pin"})]},
  {id:"pin",easy:[["Please choose a secret number with four digits.","Elija un número secreto de cuatro dígitos, por favor."],["Pick a PIN. Four numbers. Don't tell me!","Elija un PIN. Cuatro números. ¡No me lo diga!"]],ask:["PIN","Your PIN is your secret number for the card.","PIN = tu clave secreta de la tarjeta."],
   nt:"PIN = clave de 4 números. Never tell anybody = no se la digas a nadie. No uses 1234 ni tu cumpleaños.",
   npc:["Now choose a PIN: four secret numbers. Type it here, and don't tell me!","Ahora elija un PIN: cuatro números secretos. Escríbalo aquí, ¡y no me lo diga!"],opts:[
   O("Okay. (You cover the keys with your hand.)","Bueno. (Cubres las teclas con la mano.)","ok",{go:"card"}),
   O("My birthday is easy to remember.","Mi cumpleaños es fácil de recordar.","ok",{go:"nobday"}),
   O("One, two, three, four!","¡Uno, dos, tres, cuatro!","bad",{fb:["Shh! Never say your PIN out loud, and don't use 1-2-3-4. Say: Okay. And cover the keys.","¡Shh! Nunca digas tu PIN en voz alta, y no uses 1-2-3-4. Di: Okay, y cubre las teclas."]})]},
  {id:"nobday",nt:"Thieves = ladrones (singular: thief). The first thing they try = lo primero que prueban.",
   npc:["Please, not your birthday! It's the first thing thieves try.","¡Por favor, su cumpleaños no! Es lo primero que prueban los ladrones."],go:"card",opts:[O("Good point. Another number, then.","Buen punto. Otro número, entonces.")]},
  {id:"card",easy:[["Your card will arrive by mail in one week.","Su tarjeta llegará por correo en una semana."],["The card'll be in your mailbox in a week or so.","La tarjeta llega a su buzón más o menos en una semana."]],ask:["by mail","By mail = the post office brings it to your house.","By mail = por correo."],
   nt:"By mail = por correo. In five to seven days = en cinco a siete días. Meanwhile = mientras tanto.",
   npc:["Done! Your debit card arrives by mail in five to seven days. Here's your account number. Congratulations!","¡Listo! Su tarjeta de débito llega por correo en cinco a siete días. Aquí está su número de cuenta. ¡Felicitaciones!"],opts:[
   O("Thank you, Sofia! You explained everything so clearly.","¡Gracias, Sofia! Explicó todo muy claro.","ok",{out:"good",re:["When I was a little girl, I did this for my mom, in this same chair. Welcome to the bank!","De niña yo hacía esto por mi mamá, en esta misma silla. ¡Le doy la bienvenida al banco!"]}),
   O("Goodbye, cookie jar! Thank you so much.","¡Adiós, tarro de galletas! Muchas gracias.","ok",{out:"good",re:["Ha! Now you can put cookies in it!","¡Ja! ¡Ahora le puede poner galletas!"]}),
   O("A week? That's too long.","¿Una semana? Es demasiado.","ok",{out:"fair",re:["I'm sorry, that's how the mail works. You can use cash here with me until then.","Lo siento, así funciona el correo. Hasta entonces puede sacar efectivo aquí conmigo."]})]}]}}},

/* 2 ---------- cash a check with Doris ---------- */
{id:"b_cash",lv:2,who:["doris"],cast:["doris"],help:1,title:["Doris goes by the book","Doris sigue las reglas"],
 sum:["Cash your first paycheck with strict Doris. Sign it in the right place, count the money, and maybe... make her smile.","Cobra tu primer cheque de sueldo con la estricta Doris. Firma donde corresponde, cuenta el dinero y quizás... hazla sonreír."],idioms:["bythebook","crosst"],
 keys:[["I'd like to cash this check.","Quisiera cobrar este cheque."],["Where do I sign?","¿Dónde firmo?"],["on the back","al reverso"],["In twenties, please.","En billetes de veinte, por favor."],["Can I deposit half?","¿Puedo depositar la mitad?"],["Could you count it again?","¿Lo puede contar otra vez?"]],
 make(c){return{task:["You have your first paycheck: $640. You want some cash and the rest in your account. Doris never makes a mistake, and she doesn't like yours.","Tienes tu primer cheque de sueldo: $640. Quieres algo de efectivo y el resto en tu cuenta. Doris nunca se equivoca, y no le gustan tus errores."],turns:[
  {easy:[["What transaction do you need today?","¿Qué trámite necesita hoy?"],["What do you need?","¿Qué necesita?"]],ask:["transaction","A transaction is something you do with money at the bank.","Transaction = operación o trámite de dinero."],
   nt:"Cash a check = cobrar un cheque. Paycheck = cheque del sueldo. Next, please = siguiente, por favor.",
   npc:[c.g[0]+" What do you need today?",c.g[1]+" ¿Qué necesita hoy?"],opts:[
   O("Good morning. I'd like to cash this check, please.","Buenos días. Quisiera cobrar este cheque, por favor.","ok",{go:"id"}),
   O("It's my first paycheck!","¡Es mi primer sueldo!","ok",{go:"first"}),
   O("I want to change this check.","Quiero cambiar este cheque.","bad",{fb:["To get money for a check, we say cash. Say: I'd like to cash this check, please.","Para cobrar un cheque se dice cash, no change. Di: I'd like to cash this check, please."]})]},
  {id:"first",nt:"Well = bueno, vaya. Good for you = bien por usted. Doris casi sonríe... casi.",
   npc:["Hmm. Well, good for you. Now, do you want to frame it or to cash it?","Mmm. Bueno, bien por usted. Ahora, ¿lo quiere enmarcar o cobrar?"],go:"id",opts:[O("Ha! Cash it, please.","¡Ja! Cobrarlo, por favor.")]},
  {id:"id",easy:[["May I see your identification and your debit card?","¿Me permite su identificación y su tarjeta?"],["ID and bank card.","Identificación y tarjeta."]],ask:["go by the book","I follow every rule. Always.","Go by the book = seguir todas las reglas."],
   nt:"I go by the book = sigo las reglas al pie de la letra. No exceptions = sin excepciones.",
   npc:["ID and bank card. I know, I know. But I go by the book.","Identificación y tarjeta. Ya sé, ya sé. Pero yo sigo las reglas."],opts:[
   O("No problem. Here they are.","No hay problema. Aquí están.","ok",{go:"sign"}),
   O("That's good. It protects my money.","Qué bien. Eso protege mi dinero.","ok",{go:"protect"}),
   O("Again? You saw me yesterday!","¿Otra vez? ¡Me vio ayer!","rude",{go:"sign"})]},
  {id:"protect",nt:"Finally = por fin. Somebody who understands = alguien que entiende. In thirty years = en treinta años.",
   npc:["Finally! Somebody who understands. Thirty years, and not one mistake.","¡Por fin! Alguien que entiende. Treinta años y ni un solo error."],go:"sign",opts:[O("Thirty years? That's amazing.","¿Treinta años? Es increíble.")]},
  {id:"sign",easy:[["Please sign your name on the back of the check.","Firme al reverso del cheque, por favor."],["Sign the back. Not there! The top.","Firme atrás. ¡Ahí no! Arriba."]],ask:["back","The back is the other side of the paper.","The back = el reverso."],
   nt:"Front = frente. Back = reverso (y también espalda). Above the line = arriba de la línea. Endorse = endosar, firmar atrás.",
   npc:["This check isn't signed. Sign the back, please. Above the line.","Este cheque no está firmado. Firme al reverso, por favor. Arriba de la línea."],opts:[
   O("Here, at the top?","¿Aquí, arriba?","ok",{go:"half"}),
   O("Sorry. Do you have a pen?","Perdón. ¿Tiene un lapicero?","ok",{go:"pen"}),
   O("I sing the back?","¿Canto la espalda?","bad",{fb:["Sign = firmar. Sing = cantar. Say: Here, at the top?","Sign = firmar. Sing = cantar. Di: Here, at the top?"]})]},
  {id:"pen",nt:"(El lapicero está atado al mostrador con una cadenita.) Chain = cadena. Walk away = irse caminando.",
   npc:["Here. It's on a chain. In 1998, a pen walked away. Never again.","Tome. Tiene cadena. En 1998, un lapicero se fue caminando. Nunca más."],go:"half",opts:[O("Ha! Poor pen. Okay, I signed it.","¡Ja! Pobre lapicero. Listo, ya firmé.")]},
  {id:"half",easy:[["Would you like all the money in cash?","¿Quiere todo el dinero en efectivo?"],["All cash?","¿Todo en efectivo?"]],ask:["deposit","Deposit = put money into your account.","Deposit = depositar."],
   nt:"Six forty = 640. All of it = todo. The rest = el resto. Put... in my account = poner... en mi cuenta.",
   npc:["Good. Six hundred and forty dollars. Do you want all of it in cash?","Bien. Seiscientos cuarenta dólares. ¿Lo quiere todo en efectivo?"],opts:[
   O("No. Two hundred in cash, and deposit the rest, please.","No. Doscientos en efectivo y deposite el resto, por favor.","ok",{go:"rest"}),
   O("Can I deposit half?","¿Puedo depositar la mitad?","ok",{go:"math"}),
   O("Yes, I want all the cashes.","Sí, quiero todos los efectivos.","bad",{fb:["Cash has no plural. Say: Two hundred in cash, and deposit the rest, please.","Cash no tiene plural. Di: Two hundred in cash, and deposit the rest, please."]})]},
  {id:"math",nt:"Half of 640 is 320 = la mitad de 640 es 320. Half (“jaf”): la l no suena.",
   npc:["Half is three twenty in cash, and three twenty in the account. Correct?","La mitad son trescientos veinte en efectivo y trescientos veinte en la cuenta. ¿Correcto?"],go:"bills",opts:[O("Correct. Thank you.","Correcto. Gracias.")]},
  {id:"rest",nt:"Four hundred and forty = 440. Repeat = repetir. Doris repite las cifras: así se evitan errores.",
   npc:["Two hundred in cash. Four hundred and forty in the account. Correct?","Doscientos en efectivo. Cuatrocientos cuarenta en la cuenta. ¿Correcto?"],go:"bills",opts:[O("That's right.","Así es."),O("Correct!","¡Correcto!")]},
  {id:"bills",easy:[["Which bills would you prefer?","¿Qué billetes prefiere?"],["How do you want it? Twenties? Tens?","¿Cómo los quiere? ¿De veinte? ¿De diez?"]],ask:["twenties","Twenties are twenty-dollar bills.","Twenties = billetes de veinte."],
   nt:"Twenties = billetes de 20. Tens = de 10. Fives = de 5. Ones o singles = de 1. How would you like that? = ¿cómo lo quiere?",
   npc:["How would you like it? Twenties? Tens?","¿Cómo lo quiere? ¿De veinte? ¿De diez?"],opts:[
   O("In twenties, please.","En billetes de veinte, por favor.","ok",{go:"count"}),
   O("Twenties, and some fives for the laundry.","De veinte, y algunos de cinco para la lavandería.","ok",{go:"count"}),
   O("I'm not twenty. I'm older!","No tengo veinte. ¡Tengo más!","bad",{fb:["She asks about the bills, not your age. Say: In twenties, please.","Pregunta por los billetes, no por tu edad. Di: In twenties, please."]})]},
  {id:"count",nt:"(Cuenta los billetes rapidísimo.) Count along = cuente conmigo. Always count it here = cuéntelo siempre aquí, antes de irse.",
   npc:["(She counts so fast that you can't follow.) Done. Now you count it. Always count it here, not at home.","(Cuenta tan rápido que no puedes seguirla.) Listo. Ahora cuente usted. Siempre cuéntelo aquí, no en casa."],opts:[
   O("(You count slowly.) It's all here. Perfect.","(Cuentas despacio.) Está todo. Perfecto.","ok",{go:"extra"}),
   O("That was very fast! Could you count it again?","¡Qué rápido! ¿Lo puede contar otra vez?","ok",{go:"again"})]},
  {id:"again",nt:"Slowly = despacio. One, two, three... (Cuenta despacio y tú cuentas con ella en inglés.)",
   npc:["(She breathes in.) Slowly, then. Twenty, forty, sixty, eighty, one hundred... Count with me!","(Respira hondo.) Despacio, entonces. Veinte, cuarenta, sesenta, ochenta, cien... ¡Cuente conmigo!"],go:"extra",opts:[O("Twenty, forty, sixty... I can do it!","Veinte, cuarenta, sesenta... ¡Yo puedo!")]},
  {id:"extra",easy:[["Wait. There is a bill on the floor next to you.","Espere. Hay un billete en el piso, a su lado."],["Hold on. What's that by your foot?","Un momento. ¿Qué es eso junto a su pie?"]],ask:["floor","The floor is where you stand.","Floor = piso."],
   nt:"(En el piso hay un billete de cincuenta que no es tuyo.) Drop = dejar caer. It isn't mine = no es mío. Honest = honesto.",
   npc:["Wait. There's a fifty-dollar bill on the floor, by your foot. Is it yours?","Espere. Hay un billete de cincuenta en el piso, junto a su pie. ¿Es suyo?"],opts:[
   O("No, it isn't mine. Somebody dropped it.","No, no es mío. A alguien se le cayó.","ok",{go:"honest"}),
   O("I wish! But no. It's not mine.","¡Ojalá! Pero no. No es mío.","ok",{go:"honest"}),
   O("Yes! It's mine!","¡Sí! ¡Es mío!","ok",{go:"camera"})]},
  {id:"camera",nt:"Camera = cámara. Look up = mire hacia arriba. Try again = inténtelo otra vez. Doris lo sabía todo.",
   npc:["Really? You see that camera up there? Try again.","¿De verdad? ¿Ve esa cámara de arriba? Inténtelo otra vez."],go:"honest",opts:[O("Oh... You're right. It's not mine. Sorry.","Ah... Tiene razón. No es mío. Perdón.")]},
  {id:"honest",easy:[["It belongs to the gentleman who left. I will call him.","Es del señor que se fue. Lo voy a llamar."],["It's Mr. Becker's. I saw him drop it.","Es del Sr. Becker. Vi cuando se le cayó."]],ask:["belongs","It belongs to him = it is his.","It belongs to him = es de él."],
   nt:"Doris lo sabía: vio caer el billete. Test = prueba. Dot the i's and cross the t's = cuidar cada detalle.",
   npc:["I know. I saw Mr. Becker drop it. You see? I dot the i's and cross the t's. I notice everything.","Ya lo sé. Vi cuando se le cayó al Sr. Becker. ¿Ve? Cuido cada detalle. Yo me fijo en todo."],opts:[
   O("Then my money is in good hands, Doris.","Entonces mi dinero está en buenas manos, Doris.","ok",{out:"good",re:["(She almost smiles.) Hmm. You're all right. See you in two weeks, with the next check.","(Casi sonríe.) Mmm. Usted me cae bien. Nos vemos en dos semanas, con el próximo cheque."]}),
   O("Thirty years and no mistakes. Now I understand why!","Treinta años sin errores. ¡Ahora entiendo por qué!","ok",{out:"good",re:["(She smiles! Sofia drops her pen.) Have a good day. A very good day.","(¡Sonríe! A Sofia se le cae el lapicero.) Que tenga un buen día. Un muy buen día."]}),
   O("Okay. That's scary. Bye.","Bueno. Eso da miedo. Chao.","ok",{out:"fair",re:["Good. Next, please!","Bien. ¡Siguiente, por favor!"]})]}]}}},

/* 3 ---------- lost card ---------- */
{id:"b_lost",lv:2,who:["sofia"],cast:["sofia"],help:1,title:["I lost my card!","¡Perdí mi tarjeta!"],
 sum:["Your debit card is gone. Tell Sofia what happened step by step, check the last payments, and stop the card in time.","Tu tarjeta de débito desapareció. Cuéntale a Sofia paso a paso lo que pasó, revisa los últimos pagos y bloquea la tarjeta a tiempo."],idioms:["losetrack","relief"],
 keys:[["I lost my debit card.","Perdí mi tarjeta de débito."],["Can you block it, please?","¿La puede bloquear, por favor?"],["The last time I used it was...","La última vez que la usé fue..."],["I didn't make this payment.","Yo no hice este pago."],["When will the new card arrive?","¿Cuándo llega la tarjeta nueva?"],["Do I have to pay for it?","¿Tengo que pagarla?"]],
 make(c){return{task:["You can't find your debit card. You used it yesterday in three places. Explain what happened in the past, and protect your money.","No encuentras tu tarjeta de débito. Ayer la usaste en tres lugares. Explica en pasado lo que pasó y protege tu dinero."],turns:[
  {easy:[["You look nervous. What is the problem?","Se ve con nervios. ¿Cuál es el problema?"],["Hey, are you okay? What's wrong?","Oiga, ¿está bien? ¿Qué pasó?"]],ask:["What's wrong","What's wrong? = What is the problem?","What's wrong? = ¿qué pasa? ¿cuál es el problema?"],
   nt:"What's wrong? = ¿qué pasa? I lost = perdí (lose, lost). Stolen = robada. I can't find = no encuentro.",
   npc:[c.g[0]+" Oh, you look worried. What's wrong?",c.g[1]+" Uy, le veo cara de preocupación. ¿Qué pasa?"],opts:[
   O("I lost my debit card!","¡Perdí mi tarjeta de débito!","ok",{go:"calm"}),
   O("I can't find my card. Maybe somebody stole it.","No encuentro mi tarjeta. Quizás alguien la robó.","ok",{go:"calm"}),
   O("I'm lost.","Me perdí.","bad",{fb:["I'm lost = estoy perdido. For the card, say: I lost my debit card!","I'm lost = me perdí en el camino. Para la tarjeta di: I lost my debit card!"]})]},
  {id:"calm",easy:[["First, I will block the card for a moment. Then we will look at the account.","Primero bloqueo la tarjeta por un momento. Después revisamos la cuenta."],["First things first: let's freeze it.","Primero lo primero: la congelamos."]],ask:["freeze","Freeze a card = stop it for some time.","Freeze = congelar. Freeze a card = bloquearla por un tiempo."],
   nt:"First things first = primero lo primero. Freeze (congelar) la tarjeta = bloqueo temporal. Cancel = cancelarla para siempre.",
   npc:["Okay, breathe. First things first: I'm going to freeze the card. That stops it for now. Is that okay?","Bien, respire. Primero lo primero: voy a congelar la tarjeta. Eso la detiene por ahora. ¿Está bien?"],opts:[
   O("Yes, please! Do it now.","¡Sí, por favor! Hágalo ahora.","ok",{go:"last"}),
   O("Freeze it? Is that the same as cancel?","¿Congelarla? ¿Es lo mismo que cancelarla?","ok",{go:"freeze"}),
   O("No, I don't want it cold.","No, no la quiero fría.","bad",{fb:["Freeze a card = stop it for some time. Say: Yes, please! Do it now.","Freeze a card = detenerla por un tiempo. Di: Yes, please! Do it now."]})]},
  {id:"freeze",nt:"If you find it = si la encuentra. Turn it back on = activarla otra vez. No es para siempre.",
   npc:["No. Frozen means stopped for now. If you find it, I turn it back on. Canceled is forever.","No. Congelada significa detenida por ahora. Si la encuentra, la activo otra vez. Cancelada es para siempre."],go:"last",opts:[O("Great, freeze it, please.","Muy bien, congélela, por favor.")]},
  {id:"last",easy:[["When and where did you use it for the last time?","¿Cuándo y dónde la usó por última vez?"],["When'd you last have it?","¿Cuándo la tuvo por última vez?"]],ask:["the last time","The last time = the most recent time.","The last time = la última vez."],
   nt:"Did you use? pide pasado: I used, I went, I bought, I paid. Fíjate en los irregulares: go → went, buy → bought, pay → paid.",
   npc:["Done, it's frozen. Now, when did you use it the last time?","Listo, está congelada. Ahora, ¿cuándo la usó por última vez?"],opts:[
   O("Yesterday. I bought coffee, and then I went to the store.","Ayer. Compré café y después fui a la tienda.","ok",{go:"steps"}),
   O("I'm not sure. Yesterday was a busy day.","No sé bien. Ayer fue un día muy ocupado.","ok",{go:"track"}),
   O("Yesterday I go to the store.","Ayer voy a la tienda.","bad",{fb:["Yesterday needs the past: I went to the store.","Yesterday pide pasado: I went to the store."]})]},
  {id:"track",nt:"Lose track of = perder la cuenta o la pista de algo. Let's go step by step = vamos paso a paso.",
   npc:["It's easy to lose track. Let's go step by step. What did you do in the morning?","Es fácil perder la pista. Vamos paso a paso. ¿Qué hizo en la mañana?"],go:"steps",opts:[O("I had coffee, then I went to the store, and then I bought gas.","Tomé café, después fui a la tienda y después compré gasolina.")]},
  {id:"steps",easy:[["I can see three payments from yesterday. Do you recognize them?","Veo tres pagos de ayer. ¿Los reconoce?"],["Three payments yesterday. All yours?","Tres pagos ayer. ¿Todos suyos?"]],ask:["recognize","Recognize = know something because you saw it before.","Recognize = reconocer."],
   nt:"Payment = pago. Recognize = reconocer. Gas station = gasolinera. Gas aquí es gasolina, no gas.",
   npc:["Let me look. I see coffee, four fifty. Groceries, thirty-one. And gas, forty dollars. Are they all yours?","Déjeme ver. Veo café, cuatro cincuenta. Supermercado, treinta y uno. Y gasolina, cuarenta dólares. ¿Son todos suyos?"],opts:[
   O("Yes, those three are mine.","Sí, esos tres son míos.","ok",{go:"fourth"}),
   O("The gas too? Oh yes, that was me.","¿La gasolina también? Ah, sí, ese pago es mío.","ok",{go:"fourth"})]},
  {id:"fourth",easy:[["There is another payment from this morning, for sixty dollars.","Hay otro pago de esta mañana, por sesenta dólares."],["Hmm, there's one more. This morning. Sixty bucks.","Mmm, hay uno más. Esta mañana. Sesenta dólares."]],ask:["bucks","Bucks = dollars (informal).","Bucks = dólares, de forma informal."],
   nt:"This morning = esta mañana. One more = uno más. Pizza place = pizzería.",
   npc:["Good. But there's one more, from this morning. Sixty dollars at a pizza place.","Bien. Pero hay uno más, de esta mañana. Sesenta dólares en una pizzería."],opts:[
   O("Pizza? This morning? I didn't make that payment!","¿Pizza? ¿Esta mañana? ¡Yo no hice ese pago!","ok",{go:"notme"}),
   O("Who eats pizza at nine in the morning? Not me!","¿Quién come pizza a las nueve de la mañana? ¡Yo no!","ok",{go:"notme"}),
   O("I don't did that.","Yo no hice eso.","bad",{fb:["In the past: I didn't do that. Or say: I didn't make that payment!","En pasado: I didn't do that. O di: I didn't make that payment!"]})]},
  {id:"notme",easy:[["Does anybody else use your card? Perhaps a family member?","¿Alguien más usa su tarjeta? ¿Quizás un familiar?"],["Could it be your partner?","¿Habrá sido su pareja?"]],ask:["anybody else","Anybody else = another person.","Anybody else = alguien más."],
   nt:"Before we report it = antes de reportarlo. Could it be...? = ¿podría ser...? Una pregunta prudente: muchos “robos” son de la familia.",
   npc:["Before we report it: does anybody else use this card? Your partner, maybe?","Antes de reportarlo: ¿alguien más usa esta tarjeta? ¿Su pareja, quizás?"],opts:[
   O("No, nobody. I'm sure.","No, nadie. Con seguridad.","ok",{go:"report"}),
   O("Hmm. Let me call my partner.","Mmm. Déjeme llamar a mi pareja.","ok",{go:"call"})]},
  {id:"call",nt:"(Tu pareja contesta: “¡Hola, mi amor! ¿Te gustó la sorpresa?”.) Pay in advance = pagar por adelantado. Surprise = sorpresa.",
   npc:["(Your partner answers: “Hi, love! I took your card to buy pizza for tonight. It's a surprise!”) ...What happened?","(Tu pareja contesta: “¡Hola, amor! Tomé tu tarjeta para encargar pizza para esta noche. ¡Es una sorpresa!”) ...¿Qué pasó?"],opts:[
   O("What a relief! My partner has the card. Can you unfreeze it?","¡Qué alivio! Mi pareja tiene la tarjeta. ¿La puede descongelar?","ok",{go:"unfreeze"}),
   O("The thief lives in my house!","¡El ladrón vive en mi casa!","ok",{go:"unfreeze"})]},
  {id:"unfreeze",nt:"Second card = segunda tarjeta. Each person = cada persona. Unfreeze = descongelar (el prefijo un- deshace la acción).",
   npc:["Ha ha! What a relief! It's working again. Do you want a second card for your partner? It's free.","¡Ja, ja! ¡Qué alivio! Ya funciona otra vez. ¿Quiere una segunda tarjeta para su pareja? Es gratis."],opts:[
   O("Yes, please. That's a great idea. Thank you, Sofia!","Sí, por favor. Es una gran idea. ¡Gracias, Sofia!","ok",{out:"good",re:["You're welcome! And enjoy the pizza. Act surprised!","¡De nada! Y disfrute la pizza. ¡Haga como que no sabe!"]}),
   O("No! One card is dangerous enough!","¡No! ¡Una tarjeta ya es bastante peligro!","ok",{out:"good",re:["Ha! I understand. Save me a slice!","¡Ja! Le entiendo. ¡Guárdeme un pedazo!"]})]},
  {id:"report",nt:"Report = reportar. Money back = le devuelven el dinero. Within = dentro de. Reportar pronto siempre ayuda.",
   npc:["Then we report it. You came quickly, and that helps a lot. The bank will check it and give the sixty dollars back.","Entonces lo reportamos. Vino rápido, y eso ayuda mucho. El banco lo revisa y le devuelve los sesenta dólares."],opts:[
   O("What a relief! How long does it take?","¡Qué alivio! ¿Cuánto demora?","ok",{go:"long"}),
   O("Thank you. And a new card?","Gracias. ¿Y una tarjeta nueva?","ok",{go:"newcard"}),
   O("I want my sixty dollars right now!","¡Quiero mis sesenta dólares ahora mismo!","rude",{go:"long"})]},
  {id:"long",nt:"Up to ten days = hasta diez días. How long does it take? = ¿cuánto demora? (Con take, no con “delay”.)",
   npc:["Usually up to ten days. I'll give you a case number, so you can call and ask.","Normalmente hasta diez días. Le doy un número de caso para que pueda llamar y preguntar."],go:"newcard",opts:[O("Okay. Let me write the number down.","Bien. Déjeme anotar el número.")]},
  {id:"newcard",easy:[["I will cancel the old card and give you a temporary one today.","Cancelo la tarjeta vieja y le doy una temporal hoy."],["I'll kill the old one, and here's one for now.","Mato la vieja, y aquí tiene una por mientras."]],ask:["temporary","Temporary = only for a short time.","Temporary = temporal, por poco tiempo."],
   nt:"Temporary = temporal. Change your PIN = cambie su clave. Look at your account once a week = revise su cuenta una vez por semana.",
   npc:["I'm canceling the old card. Here's a temporary one for today. Choose a new PIN, please.","Estoy cancelando la tarjeta vieja. Aquí tiene una temporal para hoy. Elija un PIN nuevo, por favor."],opts:[
   O("Done. Thank you for helping me so fast!","Listo. ¡Gracias por ayudarme tan rápido!","ok",{out:"good",re:["You did everything right: you came right away. Now go have a coffee. Pay with cash!","Hizo todo bien: vino de inmediato. Ahora vaya por un café. ¡Pague en efectivo!"]}),
   O("From now on, I'll check my account every week.","De ahora en adelante voy a revisar mi cuenta cada semana.","ok",{out:"good",re:["That's the best habit. Most people find a problem two months later!","Es el mejor hábito. ¡La mayoría descubre el problema dos meses después!"]}),
   O("I hate cards.","Odio las tarjetas.","ok",{out:"fair",re:["I understand. It was a bad morning. Call me if you see anything strange.","Le entiendo. Fue una mala mañana. Llámeme si ve algo raro."]})]}]}}},

/* 4 ---------- overdraft fee ---------- */
{id:"b_fee",lv:2,who:["doris"],cast:["doris","arthur"],help:1,title:["A strange fee","Un cobro extraño"],
 sum:["The bank took $35 from your account. Ask why, stay polite, and ask the manager to take the fee off.","El banco te quitó $35 de la cuenta. Pregunta por qué, mantén la educación y pídele al gerente que quite el cobro."],idioms:["inred","benefit","makeends"],
 keys:[["What is this charge?","¿Qué es este cobro?"],["I don't understand this fee.","No entiendo esta comisión."],["Can you take it off?","¿Lo puede quitar?"],["May I speak with the manager?","¿Puedo hablar con el gerente?"],["It was my first time.","Fue la primera vez."],["my balance","mi saldo"]],
 make(c){return{task:["There's a $35 charge on your bank statement, and you don't know why. Find out, and ask politely for the money back.","Hay un cobro de $35 en tu estado de cuenta y no sabes por qué. Averígualo y pide con educación que te lo devuelvan."],turns:[
  {easy:[["Which part of the statement is not clear?","¿Qué parte del estado de cuenta no está clara?"],["What's the problem with it?","¿Qué problema tiene?"]],ask:["statement","A bank statement is the list of everything in your account each month.","Statement = estado de cuenta."],
   nt:"Statement = estado de cuenta. Charge = cobro (y cargar el teléfono). Fee = comisión. Pregunta neutra: What is this charge?",
   npc:[c.g[0]+" Is that your statement?",c.g[1]+" ¿Ese es su estado de cuenta?"],opts:[
   O("Yes. What is this charge for thirty-five dollars?","Sí. ¿Qué es este cobro de treinta y cinco dólares?","ok",{go:"over"}),
   O("Yes. I don't understand this fee. Could you explain it?","Sí. No entiendo esta comisión. ¿Me la puede explicar?","ok",{go:"over"}),
   O("The bank is stealing my money!","¡El banco me está robando!","rude",{go:"over"})]},
  {id:"over",easy:[["You spent more money than you had in the account.","Gastó más dinero del que tenía en la cuenta."],["You went below zero.","Quedó bajo cero."]],ask:["overdraft","An overdraft is when you spend more than you have in the account.","Overdraft = sobregiro."],
   nt:"Overdraft fee = comisión por sobregiro. Gastaste más de lo que había y el banco pagó por ti, pero te cobró. In the red = en números rojos.",
   npc:["It's an overdraft fee. On the third, you had twelve dollars, and you paid twenty. You were in the red.","Es una comisión por sobregiro. El día tres tenía doce dólares y pagó veinte. Quedó en números rojos."],opts:[
   O("In the red? What does that mean?","¿In the red? ¿Qué significa eso?","ok",{go:"red"}),
   O("But my paycheck came the next day!","¡Pero mi sueldo llegó al día siguiente!","ok",{go:"nextday"}),
   O("My card is blue, not red.","Mi tarjeta es azul, no roja.","bad",{fb:["In the red = below zero. Say: In the red? What does that mean?","In the red = en números rojos, bajo cero. Di: In the red? What does that mean?"]})]},
  {id:"red",nt:"Below zero = bajo cero. In the black = con saldo positivo (lo contrario). Red ink = tinta roja, como antes se escribían las deudas.",
   npc:["Below zero. Years ago, we wrote it in red ink. I still have the pen.","Bajo cero. Hace años lo escribíamos con tinta roja. Todavía tengo el lapicero."],go:"nextday2",opts:[O("Now I understand. But it was only for one day!","Ahora entiendo. ¡Pero fue solo por un día!")]},
  {id:"nextday",nt:"One day late = un día tarde. The computer doesn't know = la computadora no lo sabe.",
   npc:["Yes. One day late. The computer doesn't know about your paycheck.","Sí. Un día tarde. La computadora no sabe de su sueldo."],go:"nextday2",opts:[O("It was a very small mistake.","Fue un error muy pequeño.")]},
  {id:"nextday2",easy:[["I understand, but I must follow the rules.","Entiendo, pero debo seguir las reglas."],["I hear you. But rules are rules.","Le escucho. Pero las reglas son las reglas."]],ask:["I hear you","I hear you = I understand how you feel.","I hear you = le entiendo."],
   nt:"Para pedir un favor: Is there anything you can do? = ¿hay algo que pueda hacer? Funciona mucho mejor que gritar.",
   npc:["Eight dollars, one day, thirty-five dollars. I know. But I can't change it.","Ocho dólares, un día, treinta y cinco dólares. Lo sé. Pero yo no lo puedo cambiar."],opts:[
   O("I understand. Is there anything you can do?","Entiendo. ¿Hay algo que pueda hacer?","ok",{go:"mgr"}),
   O("May I speak with the manager, please?","¿Puedo hablar con el gerente, por favor?","ok",{go:"mgr"}),
   O("Then change the computer.","Entonces cambie la computadora.","rude",{go:"mgr"})]},
  {id:"mgr",nt:"On my own = por mi cuenta. In his office = en su oficina. Be honest = diga la verdad. Doris te da un consejo valioso.",
   npc:["Not on my own. Mr. Whitmore can. (She speaks quietly.) Be honest with him, and don't shout. He likes that.","Yo sola, no. El Sr. Whitmore sí puede. (Habla bajito.) Dígale la verdad y no grite. Eso le gusta."],opts:[
   O("Thank you for the advice, Doris.","Gracias por el consejo, Doris.","ok",{go:"arthur"}),
   O("Honest and quiet. I can do that.","Con la verdad y en voz baja. Eso puedo hacerlo.","ok",{go:"arthur"})]},
  {id:"arthur",by:"arthur",easy:[["Doris says you have a question about a fee. Please explain.","Doris dice que tiene una pregunta sobre un cobro. Explíqueme, por favor."],["So, what happened?","Entonces, ¿qué pasó?"]],ask:["regarding","Regarding = about.","Regarding = sobre, acerca de."],
   nt:"Have a seat = tome asiento. Regarding = acerca de (formal). Cuenta el problema en orden: qué pasó, cuándo y qué pides.",
   npc:["Good morning. Please, have a seat. Doris tells me you have a question regarding a fee.","Buenos días. Tome asiento, por favor. Doris me dice que tiene una pregunta acerca de un cobro."],opts:[
   O("Yes. I went eight dollars below zero for one day. It was my first time.","Sí. Quedé ocho dólares bajo cero por un día. Fue mi primera vez.","ok",{go:"why"}),
   O("Yes. I made a mistake, and I'd like to ask for your help.","Sí. Cometí un error y quisiera pedirle ayuda.","ok",{go:"why"}),
   O("Yes. I did a mistake.","Sí. Hice un error.","bad",{fb:["In English we MAKE a mistake: I made a mistake.","En inglés, un error se “make”: I made a mistake."]})]},
  {id:"why",by:"arthur",easy:[["Why did it happen?","¿Por qué ocurrió?"],["How come?","¿Y eso?"]],ask:["How come","How come? = Why? (informal)","How come? = ¿por qué? ¿y eso?"],
   nt:"Rent was due = había que pagar la renta. Make ends meet = llegar a fin de mes. Tough month = mes difícil.",
   npc:["I see. And how did it happen?","Ya veo. ¿Y cómo ocurrió?"],opts:[
   O("The rent and the electric bill came on the same day.","La renta y la luz llegaron el mismo día.","ok",{go:"ends"}),
   O("I forgot to look at my balance.","Se me olvidó mirar mi saldo.","ok",{go:"forgot"})]},
  {id:"ends",by:"arthur",nt:"When I was a teller = cuando yo era cajero. Hard to make ends meet = difícil llegar a fin de mes. Arthur empezó desde abajo.",
   npc:["Hmm. When I was a young teller, it was hard to make ends meet, too. I ate a lot of soup.","Mmm. Cuando yo era un cajero joven, también me costaba llegar a fin de mes. Comía mucha sopa."],go:"history",opts:[O("I know that soup very well!","¡Conozco muy bien esa sopa!"),O("Then you understand me.","Entonces usted me entiende.")]},
  {id:"forgot",by:"arthur",nt:"At least = al menos. You're honest = dice la verdad. Most people = la mayoría de la gente.",
   npc:["Well, at least you're honest. Most people tell me that it's the computer's fault.","Bueno, al menos dice la verdad. La mayoría me dice que es culpa de la computadora."],go:"history",opts:[O("No, it was my fault.","No, fue culpa mía.")]},
  {id:"history",by:"arthur",easy:[["Your account is good. I will remove the fee this time.","Su cuenta está bien. Esta vez quito la comisión."],["Clean record. Okay, I'll let it go this once.","Historial limpio. Bueno, por esta vez lo dejo pasar."]],ask:["benefit of the doubt","I believe you, even if I'm not one hundred percent sure.","Benefit of the doubt = el beneficio de la duda."],
   nt:"Just this once = solo por esta vez. Refund the fee = devolver la comisión. En la vida real, ¡pedirlo con educación muchas veces funciona!",
   npc:["(He looks at the screen for a long time.) A good account. No other problems. I'll give you the benefit of the doubt. The fee comes off, just this once.","(Mira la pantalla un buen rato.) Una buena cuenta. Sin otros problemas. Le doy el beneficio de la duda. Quito la comisión, solo por esta vez."],opts:[
   O("Thank you very much, Mr. Whitmore. I really appreciate it.","Muchas gracias, Sr. Whitmore. Se lo agradezco de verdad.","ok",{go:"alert"}),
   O("Thank you! It won't happen again.","¡Gracias! No volverá a pasar.","ok",{go:"alert"})]},
  {id:"alert",by:"arthur",easy:[["We can send you a message when your balance is low.","Le podemos mandar un mensaje cuando su saldo esté bajo."],["Want a text when you're running low?","¿Quiere un mensaje cuando le quede poco?"]],ask:["running low","Running low = there is only a little left.","Running low = queda poco."],
   nt:"Alert = aviso, alerta. Low balance = saldo bajo. Turn off overdraft = desactivar el sobregiro: la tarjeta se rechaza y no hay comisión.",
   npc:["Now, let's fix the real problem. We can send you a text when you have less than fifty dollars. Would you like that?","Ahora arreglemos el problema de verdad. Le podemos mandar un mensaje cuando tenga menos de cincuenta dólares. ¿Lo quiere?"],opts:[
   O("Yes, please. That would help me a lot.","Sí, por favor. Me ayudaría mucho.","ok",{out:"good",re:["Good. (He shakes your hand.) And say hello to Doris. She never sends anybody to me. She must like you.","Bien. (Te da la mano.) Y salude a Doris. Ella nunca me manda a nadie. Usted le debe caer bien."]}),
   O("Yes! And I'll keep one hundred dollars for a rainy day.","¡Sí! Y voy a guardar cien dólares para tiempos difíciles.","ok",{out:"good",re:["Excellent. That's exactly how I stopped eating soup.","Excelente. Así fue exactamente como dejé de comer sopa."]}),
   O("No, thanks. I get too many messages.","No, gracias. Recibo demasiados mensajes.","ok",{out:"fair",re:["As you wish. But next time, the fee stays.","Como guste. Pero la próxima vez, la comisión se queda."]})]}]}}},

/* 5 ---------- a car loan ---------- */
{id:"b_loan",lv:2,who:["ben"],cast:["ben"],help:1,title:["Can I get a car loan?","¿Me dan un préstamo para un auto?"],
 sum:["You want to buy a used car. Talk with Ben about interest, monthly payments and how much is too much.","Quieres comprar un auto usado. Habla con Ben sobre intereses, cuotas mensuales y cuánto es demasiado."],idioms:["bite"],
 keys:[["I'd like to apply for a loan.","Quisiera solicitar un préstamo."],["What's the interest rate?","¿Cuál es la tasa de interés?"],["How much is it a month?","¿Cuánto es al mes?"],["a down payment","un pago inicial, el pie"],["I can afford...","Puedo pagar..."],["pay it off early","terminar de pagar antes"]],
 make(c){return{task:["You found a used car for $8,000. You have $2,000. Ask Ben for a loan, and don't accept a payment that's too high.","Encontraste un auto usado de $8,000. Tienes $2,000. Pídele un préstamo a Ben y no aceptes una cuota demasiado alta."],turns:[
  {easy:[["What would you like to discuss?","¿De qué quiere conversar?"],["So, what brings you in?","Entonces, ¿qué le trae por aquí?"]],ask:["What brings you in","It means: Why did you come today?","What brings you in? = ¿qué le trae por aquí?"],
   nt:"Loan = préstamo. Lend = prestar (el banco). Borrow = pedir prestado (tú). Apply for a loan = solicitar un préstamo.",
   npc:[c.g[0]+" So, what brings you in today?",c.g[1]+" Entonces, ¿qué le trae por aquí?"],opts:[
   O("I'd like to apply for a car loan.","Quisiera solicitar un préstamo para un auto.","ok",{go:"car"}),
   O("I want to borrow some money to buy a car.","Quiero pedir dinero prestado para comprar un auto.","ok",{go:"car"}),
   O("I want to lend money from you.","Quiero prestar dinero de usted.","bad",{fb:["The bank lends. You borrow. Say: I want to borrow some money to buy a car.","El banco presta (lend). Tú pides prestado (borrow). Di: I want to borrow some money to buy a car."]})]},
  {id:"car",easy:[["What car is it, and how much does it cost?","¿Qué auto es y cuánto cuesta?"],["Nice! What are we talking about? New? Used?","¡Qué bien! ¿De qué hablamos? ¿Nuevo? ¿Usado?"]],ask:["used","A used car had another owner before you.","Used = usado, de segunda mano."],
   nt:"Used car = auto usado. Used to + verbo = antes hacía algo. Eight grand = ocho mil dólares (informal).",
   npc:["Exciting! New or used? And how much is it?","¡Qué emoción! ¿Nuevo o usado? ¿Y cuánto cuesta?"],opts:[
   O("It's used. It costs eight thousand dollars.","Es usado. Cuesta ocho mil dólares.","ok",{go:"mech"}),
   O("Used, eight thousand. It's red, and I love it!","Usado, ocho mil. Es rojo ¡y me encanta!","ok",{go:"love"})]},
  {id:"love",nt:"Fall in love with = enamorarse de. Mechanic = mecánico. Before you sign = antes de firmar.",
   npc:["Uh-oh. Never fall in love with a car before a mechanic sees it!","Uy. ¡Nunca se enamore de un auto antes de que lo vea un mecánico!"],go:"mech",opts:[O("Too late! But okay, tell me more.","¡Demasiado tarde! Pero bueno, cuénteme más.")]},
  {id:"mech",nt:"Did a mechanic look at it? = ¿lo revisó un mecánico? Worth it = que vale la pena.",
   npc:["Did a mechanic look at it? A cheap car can be very expensive.","¿Lo revisó un mecánico? Un auto barato puede salir muy caro."],opts:[
   O("Not yet. That's good advice.","Todavía no. Es un buen consejo.","ok",{go:"down"}),
   O("Yes, a friend checked it. The engine is good.","Sí, una amistad lo revisó. El motor está bien.","ok",{go:"down"}),
   O("Yes, I looked my mechanic.","Sí, miré mi mecánico.","bad",{fb:["He asks if a mechanic checked the car. Say: Not yet. That's good advice.","Pregunta si un mecánico revisó el auto. Di: Not yet. That's good advice."]})]},
  {id:"down",easy:[["How much can you pay at the beginning?","¿Cuánto puede pagar al principio?"],["How much can you put down?","¿Cuánto puede dar de pie?"]],ask:["down payment","The down payment is the money you pay first, from your pocket.","Down payment = pago inicial, el pie o enganche."],
   nt:"Down payment = pago inicial (pie, enganche). Put down two thousand = dar dos mil de entrada. Cuanto más das al inicio, menos interés pagas.",
   npc:["Good. How much can you put down? I mean, the down payment.","Bien. ¿Cuánto puede dar de entrada? O sea, el pago inicial."],opts:[
   O("I can put down two thousand.","Puedo dar dos mil de entrada.","ok",{go:"work"}),
   O("I have two thousand. Is that enough?","Tengo dos mil. ¿Alcanza?","ok",{go:"work"}),
   O("I put it down on the floor?","¿Lo pongo en el piso?","bad",{fb:["Put down = pay first. Say: I can put down two thousand.","Put down (aquí) = pagar de entrada. Di: I can put down two thousand."]})]},
  {id:"work",easy:[["So you need to borrow $6,000. How long have you worked at your job?","Entonces necesita $6,000. ¿Cuánto tiempo lleva en su trabajo?"],["Six grand, then. How long you been working there?","Seis mil, entonces. ¿Cuánto lleva trabajando ahí?"]],ask:["how long","How long asks about time: two months, three years.","How long = cuánto tiempo."],
   nt:"How long have you worked there? = ¿cuánto lleva trabajando ahí? Respuesta: For eight months, o Since May. Pay stubs = comprobantes de sueldo.",
   npc:["That's twenty-five percent. Very good! So we need six thousand. How long have you worked at your job?","Es el veinticinco por ciento. ¡Muy bien! Entonces necesitamos seis mil. ¿Cuánto tiempo lleva en su trabajo?"],opts:[
   O("For eight months. Here are my pay stubs.","Ocho meses. Aquí están mis comprobantes de sueldo.","ok",{go:"rate"}),
   O("Since April. I work full-time.","Desde abril. Trabajo tiempo completo.","ok",{go:"rate"}),
   O("Since eight months.","Desde ocho meses.","bad",{fb:["Use for with a period of time: for eight months. Since is for a date: since April.","Usa for con un período: for eight months. Since va con una fecha: since April."]})]},
  {id:"rate",easy:[["I can offer you two options. Please listen carefully.","Le puedo ofrecer dos opciones. Escuche con atención."],["Okay, two ways to do this.","Bien, hay dos formas de hacerlo."]],ask:["interest","Interest is the extra money you pay to use the bank's money.","Interest = interés, lo que pagas de más."],
   nt:"Rate = tasa. A month = al mes. Three years = tres años. No mires solo la cuota: pregunta el total que vas a pagar.",
   npc:["Good. I have two options. Three years, at one hundred ninety-one dollars a month. Or six years, at one hundred eight a month.","Bien. Tengo dos opciones. Tres años, a ciento noventa y un dólares al mes. O seis años, a ciento ocho al mes."],opts:[
   O("What's the total for each one?","¿Cuánto es el total de cada una?","ok",{go:"total"}),
   O("One hundred eight sounds better!","¡Ciento ocho suena mejor!","ok",{go:"better"}),
   O("What's the interest rate?","¿Cuál es la tasa de interés?","ok",{go:"apr"})]},
  {id:"apr",nt:"Nine percent = nueve por ciento. APR = la tasa anual total; se deletrea “ei-pi-ar”. Es el número para comparar bancos.",
   npc:["Nine percent a year. Ask every bank for the APR. That's the number to compare.","Nueve por ciento al año. Pregunte en cada banco por el APR. Ese es el número para comparar."],go:"total",opts:[O("Good to know. And the total?","Bueno saberlo. ¿Y el total?")]},
  {id:"better",nt:"Looks cheaper = parece más barato. More interest = más interés. In the end = al final.",
   npc:["It looks cheaper every month. But six years is a lot of interest!","Parece más barato cada mes. ¡Pero seis años son muchos intereses!"],go:"total",opts:[O("Oh. How much is the total?","Ah. ¿Cuánto es el total?")]},
  {id:"total",easy:[["The first one costs about $6,870 in total. The second one costs about $7,780.","La primera cuesta unos $6,870 en total. La segunda, unos $7,780."],["Three years, about sixty-nine hundred. Six years, almost seventy-eight hundred.","Tres años, unos seis mil novecientos. Seis años, casi siete mil ochocientos."]],ask:["in total","In total = everything together.","In total = todo sumado."],
   nt:"191 × 36 = 6,876. 108 × 72 = 7,776. La cuota baja sale unos 900 dólares más cara. ¡Por eso se pregunta el total!",
   npc:["Three years: about sixty-nine hundred. Six years: almost seventy-eight hundred. The small payment costs you more.","Tres años: unos seis mil novecientos. Seis años: casi siete mil ochocientos. La cuota chica le sale más cara."],opts:[
   O("Then three years. I can afford one hundred ninety-one a month.","Entonces tres años. Puedo pagar ciento noventa y uno al mes.","ok",{go:"budget"}),
   O("I'm not sure. One hundred ninety-one is a lot for me.","No sé. Ciento noventa y uno es mucho para mí.","ok",{go:"alot"})]},
  {id:"budget",nt:"Budget = presupuesto. Insurance = seguro. Gas = gasolina. El auto no es solo la cuota.",
   npc:["And the insurance? And gas? Together, maybe two hundred fifty more every month.","¿Y el seguro? ¿Y la gasolina? Juntos, quizás doscientos cincuenta más al mes."],opts:[
   O("Yes, I made a budget. It's okay.","Sí, hice un presupuesto. Está bien.","ok",{go:"early"}),
   O("Oh no. I forgot the insurance!","Ay, no. ¡Me olvidé del seguro!","ok",{go:"alot"})]},
  {id:"alot",easy:[["Then please take a smaller loan. Do not take a debt that is too big.","Entonces pida un préstamo más pequeño. No tome una deuda demasiado grande."],["Then don't bite off more than you can chew.","Entonces no abarque más de lo que puede apretar."]],ask:["bite off more than you can chew","Take something that is too big for you.","Bite off more than you can chew = abarcar más de lo que uno puede."],
   nt:"Don't bite off more than you can chew (literal: no muerdas más de lo que puedes masticar). Four years = una opción intermedia: 149 al mes.",
   npc:["Then don't bite off more than you can chew. We can do four years, at one forty-nine a month. Or you can wait and save more.","Entonces no abarque demasiado. Podemos hacerlo a cuatro años, a ciento cuarenta y nueve al mes. O puede esperar y ahorrar más."],opts:[
   O("Four years is perfect for me.","Cuatro años es perfecto para mí.","ok",{go:"early"}),
   O("I'll wait three months and save more money.","Voy a esperar tres meses y ahorrar más.","ok",{out:"good",re:["You know what? That's the smartest answer I heard all week. Come back and see me!","¿Sabe qué? Es la respuesta más inteligente que oí en toda la semana. ¡Vuelva a verme!"]})]},
  {id:"early",easy:[["Do you have a final question before you sign?","¿Tiene una última pregunta antes de firmar?"],["Anything else before you sign?","¿Algo más antes de firmar?"]],ask:["penalty","A penalty is extra money you pay because you break a rule.","Penalty = multa, castigo."],
   nt:"Pay it off early = terminar de pagarlo antes. Penalty = multa. Es la mejor última pregunta de un préstamo.",
   npc:["Great. Read everything before you sign. Any last questions?","Muy bien. Lea todo antes de firmar. ¿Una última pregunta?"],opts:[
   O("Can I pay it off early without a penalty?","¿Puedo terminar de pagarlo antes, sin multa?","ok",{go:"penalty"}),
   O("No. Where do I sign?","No. ¿Dónde firmo?","ok",{go:"sign"})]},
  {id:"penalty",nt:"Smart question = pregunta inteligente. No penalty = sin multa. Save on interest = ahorrar intereses.",
   npc:["Smart question! Yes, no penalty. Pay a little extra every month, and you save a lot.","¡Qué buena pregunta! Sí, sin multa. Pague un poquito más cada mes y ahorra mucho."],go:"sign",opts:[O("That's what I'll do.","Eso voy a hacer.")]},
  {id:"sign",nt:"Keys = llaves. Drive safely = maneje con cuidado. I was the first in my family = fui el primero de mi familia.",
   npc:["Sign here, and here. Done! You'll hear from us in two days. How do you feel?","Firme aquí y aquí. ¡Listo! Le avisamos en dos días. ¿Cómo se siente?"],opts:[
   O("Nervous, but happy. Thank you for being so honest, Ben.","Con nervios, pero feliz. Gracias por su honestidad, Ben.","ok",{out:"good",re:["My father signed a bad loan because nobody explained it to him. That's why I do this job.","Mi padre firmó un mal préstamo porque nadie se lo explicó. Por eso hago este trabajo."]}),
   O("Great! When I get the car, I'll take you for a ride.","¡Muy bien! Cuando tenga el auto, lo llevo a dar una vuelta.","ok",{out:"good",re:["Deal! Can we take the baby? He only sleeps in cars!","¡Trato hecho! ¿Podemos llevar al bebé? ¡Solo duerme en los autos!"]}),
   O("Two days? Okay.","¿Dos días? Bueno.","ok",{out:"fair",re:["Yes, two days. And please, call the mechanic!","Sí, dos días. Y por favor, ¡llame al mecánico!"]})]}]}}},
/* 6 ---------- a scam call ---------- */
{id:"b_scam",lv:2,who:["sofia"],cast:["sofia","arthur"],help:1,title:["Too good to be true","Demasiado bueno para ser verdad"],
 sum:["A man on the phone says you won $10,000, but first you must pay $500. Ask Sofia for the money... and listen to what she says.","Un hombre por teléfono dice que ganaste $10,000, pero primero debes pagar $500. Pídele el dinero a Sofia... y escucha lo que dice."],idioms:["rat","toogood"],
 keys:[["I need to take out five hundred dollars.","Necesito retirar quinientos dólares."],["Somebody called me.","Alguien me llamó."],["It's a scam.","Es una estafa."],["Never share your PIN.","Nunca compartas tu clave."],["I'm going to hang up.","Voy a colgar."],["How can I report it?","¿Cómo lo puedo denunciar?"]],
 make(c){return{task:["A man called: “You won ten thousand dollars! Send five hundred dollars in gift cards today!” You are at the bank to take out the money. He is still on the phone.","Un hombre te llamó: “¡Ganó diez mil dólares! ¡Mande quinientos dólares en tarjetas de regalo hoy!”. Estás en el banco para retirar el dinero. Él sigue al teléfono."],turns:[
  {easy:[["How much money do you need, and what is it for?","¿Cuánto dinero necesita y para qué es?"],["Sure. How much? Doing something fun?","Claro. ¿Cuánto? ¿Algo divertido?"]],ask:["take out","Take out money = get cash from your account. Also: withdraw.","Take out = retirar dinero. También: withdraw."],
   nt:"Take out o withdraw = retirar dinero. Put in o deposit = depositar. Gift card = tarjeta de regalo.",
   npc:[c.g[0]+" What can I do for you?",c.g[1]+" ¿Qué puedo hacer por usted?"],opts:[
   O("I need to take out five hundred dollars. Quickly, please!","Necesito retirar quinientos dólares. ¡Rápido, por favor!","ok",{go:"hurry"}),
   O("I won ten thousand dollars!","¡Gané diez mil dólares!","ok",{go:"won"}),
   O("I need to take off five hundred dollars.","Necesito quitarme quinientos dólares.","bad",{fb:["Take off = quitarse la ropa. For money, say take OUT: I need to take out five hundred dollars.","Take off = quitarse la ropa. Con dinero es take OUT: I need to take out five hundred dollars."]})]},
  {id:"won",nt:"Won = gané (win, won); suena igual que one. Contest = concurso. Lottery = lotería.",
   npc:["Wow! Congratulations! Which contest was it?","¡Guau! ¡Felicitaciones! ¿Qué concurso fue?"],opts:[
   O("I don't know. A man called me. First I have to pay five hundred.","No sé. Un hombre me llamó. Primero tengo que pagar quinientos.","ok",{go:"rat"}),
   O("I didn't enter a contest... That's strange.","No participé en ningún concurso... Qué raro.","ok",{go:"rat"})]},
  {id:"hurry",easy:[["May I ask why you are in a hurry?","¿Puedo preguntar por qué tiene tanta prisa?"],["Whoa, what's the rush?","Epa, ¿cuál es la prisa?"]],ask:["in a hurry","In a hurry = you have to do it fast.","In a hurry = con prisa, con apuro."],
   nt:"What's the rush? = ¿cuál es la prisa? Los estafadores siempre meten prisa: “today”, “right now”, “don't tell anybody”.",
   npc:["Of course. But you look nervous. What's the rush?","Por supuesto. Pero se ve con nervios. ¿Cuál es la prisa?"],opts:[
   O("A man is waiting on the phone. I won a prize, but I have to pay first.","Un hombre espera al teléfono. Gané un premio, pero primero tengo que pagar.","ok",{go:"rat"}),
   O("He said, “Don't tell anybody at the bank.”","Dijo: “No le cuente a nadie en el banco”.","ok",{go:"rat"}),
   O("It's none of your business!","¡No es asunto suyo!","rude",{go:"rat"})]},
  {id:"rat",easy:[["I am worried. This does not seem honest.","Me preocupa. Esto no parece honesto."],["Hmm. I smell a rat.","Mmm. Aquí hay gato encerrado."]],ask:["I smell a rat","I think somebody is not honest.","I smell a rat = aquí hay gato encerrado."],
   nt:"I smell a rat (literal: huelo una rata) = aquí hay gato encerrado. Real prizes are free = los premios de verdad no se pagan.",
   npc:["Oh no. I smell a rat.","Ay, no. Aquí hay gato encerrado."],opts:[
   O("A rat? In the bank?","¿Una rata? ¿En el banco?","ok",{go:"norat"}),
   O("Do you think it's a scam?","¿Cree que es una estafa?","ok",{go:"signs"})]},
  {id:"norat",nt:"It's an expression = es una expresión. Scam = estafa. Scammer = estafador.",
   npc:["No, no! It's an expression. I mean, I think this man is lying. It's a scam.","¡No, no! Es una expresión. Quiero decir que creo que ese hombre miente. Es una estafa."],go:"signs",opts:[O("A scam? How do you know?","¿Una estafa? ¿Cómo lo sabe?")]},
  {id:"signs",easy:[["When you win a real prize, you never have to pay.","Cuando uno gana un premio de verdad, nunca tiene que pagar."],["Real prizes are free. Period.","Los premios de verdad son gratis. Punto."]],ask:["too good to be true","So good that it's probably false.","Too good to be true = demasiado bueno para ser verdad."],
   nt:"Tres señales de estafa: 1) prisa, 2) secreto, 3) tarjetas de regalo o transferencias. Ningún banco ni oficina del gobierno cobra con tarjetas de regalo.",
   npc:["Three signs: he says hurry, he says keep it a secret, and he wants gift cards. If it's too good to be true, it isn't true.","Tres señales: le mete prisa, le pide secreto y quiere tarjetas de regalo. Si es demasiado bueno para ser verdad, no es verdad."],opts:[
   O("But he knows my name and my address!","¡Pero sabe mi nombre y mi dirección!","ok",{go:"knows"}),
   O("You're right. He asked for gift cards. What do I do?","Tiene razón. Pidió tarjetas de regalo. ¿Qué hago?","ok",{go:"phone"}),
   O("It's too good, so it's true.","Es muy bueno, así que es verdad.","bad",{fb:["The opposite! Too good to be true = it's probably false. Say: You're right. What do I do?","¡Al revés! Too good to be true = seguro es falso. Di: You're right. What do I do?"]})]},
  {id:"knows",nt:"That's easy to find = eso es fácil de encontrar. Online = en internet. For sale = en venta.",
   npc:["That's easy to find online. My mother got the same call last year. She almost lost two thousand dollars.","Eso es fácil de encontrar en internet. Mi mamá recibió la misma llamada el año pasado. Casi pierde dos mil dólares."],go:"phone",opts:[O("Your mother? I'm so sorry. What do I do?","¿Su mamá? Cuánto lo siento. ¿Qué hago?")]},
  {id:"phone",easy:[["Is he on the telephone now? Ask him a question.","¿Está al teléfono ahora? Hágale una pregunta."],["Is he still there? Put him on speaker!","¿Sigue ahí? ¡Póngalo en altavoz!"]],ask:["speaker","On speaker = everybody can hear the phone.","On speaker = en altavoz."],
   nt:"Put it on speaker = póngalo en altavoz. (El hombre grita: “Hello? Hello? Did you get the cards?”.) Company = empresa.",
   npc:["Is he still on the phone? Put him on speaker, and ask him the name of his company.","¿Sigue al teléfono? Póngalo en altavoz y pregúntele el nombre de su empresa."],opts:[
   O("(On the phone) Excuse me, what's the name of your company?","(Al teléfono) Disculpe, ¿cómo se llama su empresa?","ok",{go:"company"}),
   O("(On the phone) I'm at the bank. Can you speak to my teller?","(Al teléfono) Estoy en el banco. ¿Puede hablar con la cajera?","ok",{go:"company"})]},
  {id:"company",nt:"(El hombre dice: “The... American... Prize... Company! Hurry, or you lose the money!”) Make up = inventar.",
   npc:["(The man says: “The... American... Prize... Company! Hurry! What's your PIN?”) (Sofia shakes her head: no!)","(El hombre dice: “¡La... Empresa... Americana... de Premios! ¡Rápido! ¿Cuál es su clave?”) (Sofia mueve la cabeza: ¡no!)"],opts:[
   O("(On the phone) I never share my PIN. This is a scam. Goodbye!","(Al teléfono) Nunca comparto mi clave. Esto es una estafa. ¡Adiós!","ok",{go:"hung"}),
   O("(On the phone) Sure! My PIN is one, two, three, NO!","(Al teléfono) ¡Claro! Mi clave es uno, dos, tres, ¡NO!","ok",{go:"hung"}),
   O("(On the phone) Yes, my PIN is...","(Al teléfono) Sí, mi clave es...","bad",{fb:["Stop! Never tell your PIN, not even to the bank. Say: I never share my PIN. Goodbye!","¡Alto! Nunca digas tu PIN, ni siquiera al banco. Di: I never share my PIN. Goodbye!"]})]},
  {id:"hung",nt:"Hung up = colgó (hang up, hung up). Hang out = pasar el rato. ¡Bien hecho!",
   npc:["Ha! He hung up! That was perfect!","¡Ja! ¡Colgó! ¡Estuvo perfecto!"],go:"arthur",opts:[
   O("My heart is going a hundred miles an hour!","¡El corazón me va a cien por hora!"),O("That felt good!","¡Qué bien se sintió!")]},
  {id:"arthur",by:"arthur",easy:[["I heard everything. Did you give him any information?","Escuché todo. ¿Le dio alguna información?"],["Nicely done. You didn't tell him anything, did you?","Muy bien hecho. No le dijo nada, ¿verdad?"]],ask:["information","Information has no plural in English.","Information no tiene plural: some information."],
   nt:"Information es incontable: nunca “informations”. Did you give him...? pide pasado: No, I didn't. / Yes, I gave him... (give, gave).",
   npc:["(The manager comes out of his office.) Well done! I heard it all. Did you give him any information before?","(El gerente sale de su oficina.) ¡Bien hecho! Lo escuché todo. ¿Le dio alguna información antes?"],opts:[
   O("No, I didn't. Only my name.","No. Solo mi nombre.","ok",{go:"safe"}),
   O("I gave him my card number this morning...","Esta mañana le di el número de mi tarjeta...","ok",{go:"cardnum"}),
   O("I gived him nothing.","No le di nada.","bad",{fb:["Give is irregular: give → gave. Say: No, I didn't. Only my name.","Give es irregular: give → gave. Di: No, I didn't. Only my name."]})]},
  {id:"cardnum",by:"arthur",nt:"Right away = de inmediato. Don't be ashamed = no se avergüence. Le pasa a gente de todo tipo.",
   npc:["Then Sofia will cancel the card right away. Don't be ashamed. Last month it happened to a judge!","Entonces Sofia cancela la tarjeta de inmediato. No sienta vergüenza. ¡El mes pasado le pasó a un juez!"],go:"report",opts:[O("Thank you. That makes me feel better.","Gracias. Eso me hace sentir mejor.")]},
  {id:"safe",by:"arthur",nt:"Then you're safe = entonces no hay peligro. Block the number = bloquear el número.",
   npc:["Then your money is safe. Block that number on your phone.","Entonces su dinero está seguro. Bloquee ese número en su teléfono."],go:"report",opts:[O("Done. It's blocked.","Listo. Está bloqueado.")]},
  {id:"report",by:"arthur",easy:[["You can report the call to the government. It is free.","Puede denunciar la llamada al gobierno. Es gratis."],["Report it! It takes five minutes.","¡Denúncielo! Son cinco minutos."]],ask:["report","Report = tell the police or the government about it.","Report = denunciar, reportar."],
   nt:"En EE. UU. las estafas se denuncian en reportfraud.ftc.gov (también en español). Warn = advertir, avisar.",
   npc:["Will you report it? There's a government web page, in English and in Spanish. It helps us warn other people.","¿Lo va a denunciar? Hay una página del gobierno, en inglés y en español. Nos ayuda a avisarle a otra gente."],opts:[
   O("Yes, I'll do it today. And I'll tell my neighbors.","Sí, lo hago hoy. Y les voy a contar a mis vecinos.","ok",{out:"good",re:["Excellent. Start with Bet. She'll tell the whole street before dinner!","Excelente. Empiece por Bet. ¡Ella le cuenta a toda la calle antes de la cena!"]}),
   O("Of course. Sofia, thank you for asking me questions!","Por supuesto. Sofia, ¡gracias por hacerme preguntas!","ok",{out:"good",re:["(Sofia smiles.) Always. I ask the questions I wish somebody asked my mother.","(Sofia sonríe.) Siempre. Hago las preguntas que ojalá alguien le hubiera hecho a mi mamá."]}),
   O("No, I just want to go home.","No, solo quiero irme a casa.","ok",{out:"fair",re:["I understand. But if he calls again, hang up. Don't talk to him.","Le entiendo. Pero si llama otra vez, cuelgue. No hable con él."]})]}]}}},

/* 7 ---------- send money home ---------- */
{id:"b_send",lv:2,who:["sofia"],cast:["sofia"],help:1,title:["Money for my family","Dinero para mi familia"],
 sum:["Send money to your mother in your country. Compare fees, ask about the exchange rate and spell the name without mistakes.","Mándale dinero a tu mamá en tu país. Compara comisiones, pregunta el tipo de cambio y deletrea el nombre sin errores."],idioms:["rate","adds"],
 keys:[["I'd like to send money abroad.","Quisiera mandar dinero al extranjero."],["What's the exchange rate?","¿Cuál es el tipo de cambio?"],["How much is the fee?","¿Cuánto es la comisión?"],["How long does it take?","¿Cuánto demora?"],["Let me spell it for you.","Se lo deletreo."],["Can I have the tracking number?","¿Me da el número de seguimiento?"]],
 make(c){return{task:["Your mother needs $200 for medicine before Friday. Send it safely, and don't pay too much in fees.","Tu mamá necesita $200 para medicinas antes del viernes. Mándaselos de forma segura y no pagues demasiada comisión."],turns:[
  {easy:[["What can I do for you today?","¿Qué puedo hacer por usted hoy?"],["What do you need today?","¿Qué necesita hoy?"]],ask:["abroad","Abroad = in another country.","Abroad = en el extranjero."],
   nt:"Send money abroad = mandar dinero al extranjero. Send (presente), sent (pasado). Wire transfer = transferencia bancaria.",
   npc:[c.g[0]+" What do you need today?",c.g[1]+" ¿Qué necesita hoy?"],opts:[
   O("I'd like to send money to my mother, in my country.","Quisiera mandarle dinero a mi mamá, en mi país.","ok",{go:"sweet"}),
   O("I need to send money abroad before Friday.","Necesito mandar dinero al extranjero antes del viernes.","ok",{go:"amount"}),
   O("I want to send my mother.","Quiero mandar a mi mamá.","bad",{fb:["You're sending the money, not your mother! Say: I'd like to send money to my mother.","¡Mandas el dinero, no a tu mamá! Di: I'd like to send money to my mother."]})]},
  {id:"sweet",nt:"I do the same = yo hago lo mismo. Aunt = tía. Every month = todos los meses.",
   npc:["That's sweet. I send some to my aunt in Colombia every month. How is your mom?","Qué lindo. Yo le mando a mi tía en Colombia todos los meses. ¿Cómo está su mamá?"],opts:[
   O("She's a little sick. She needs medicine.","Está un poco enferma. Necesita medicinas.","ok",{go:"amount"}),
   O("She's fine, thank you. She's stronger than me!","Está bien, gracias. ¡Es más fuerte que yo!","ok",{go:"amount"})]},
  {id:"amount",easy:[["How much money would you like to send?","¿Cuánto dinero quiere enviar?"],["How much are we sending?","¿Cuánto mandamos?"]],ask:["amount","The amount is how much money.","Amount = cantidad, monto."],
   nt:"Amount = monto. How much = cuánto. US dollars = dólares estadounidenses. When does she need it? = ¿para cuándo lo necesita?",
   npc:["Okay, let's do it. How much do you want to send? And when does she need it?","Bien, hagámoslo. ¿Cuánto quiere mandar? ¿Y para cuándo lo necesita?"],opts:[
   O("Two hundred dollars. She needs it by Friday.","Doscientos dólares. Lo necesita a más tardar el viernes.","ok",{go:"ways"}),
   O("Two hundred, as soon as possible.","Doscientos, lo antes posible.","ok",{go:"ways"}),
   O("Two hundred. She needs it until Friday.","Doscientos. Lo necesita hasta el viernes.","bad",{fb:["By Friday = no later than Friday. Until = hasta (it continues). Say: She needs it by Friday.","By Friday = a más tardar el viernes. Until = hasta (algo que continúa). Di: She needs it by Friday."]})]},
  {id:"ways",easy:[["There are two methods. One is faster and one is cheaper.","Hay dos métodos. Uno es más rápido y otro más barato."],["You've got two choices: fast or cheap.","Tiene dos opciones: rápido o barato."]],ask:["wire","A wire is a fast transfer from bank to bank.","Wire = transferencia de banco a banco."],
   nt:"Faster = más rápido. Cheaper = más barato. Comparar: The wire is faster than the app, but the app is cheaper.",
   npc:["You have two choices. A wire arrives tomorrow, and the fee is thirty dollars. With our app, it takes two days, and the fee is five.","Tiene dos opciones. La transferencia llega mañana y la comisión es de treinta dólares. Con nuestra app demora dos días y la comisión es de cinco."],opts:[
   O("Today is Tuesday. Two days is fine. The app, please.","Hoy es martes. Dos días está bien. La app, por favor.","ok",{go:"rate"}),
   O("Thirty dollars! That's a lot.","¡Treinta dólares! Es mucho.","ok",{go:"lot"})]},
  {id:"lot",nt:"It adds up = se va sumando. Every month, thirty dollars = 360 al año. 12 × 30 = 360.",
   npc:["It adds up! Thirty a month is three hundred sixty dollars a year. My aunt can fly here with that!","¡Se va sumando! Treinta al mes son trescientos sesenta dólares al año. ¡Con eso mi tía puede venir en avión!"],go:"rate",opts:[O("Then the app, please!","¡Entonces la app, por favor!")]},
  {id:"rate",easy:[["Do you have a question about the exchange rate?","¿Tiene alguna pregunta sobre el tipo de cambio?"],["Wanna know the trick with these?","¿Quiere saber cuál es el truco con esto?"]],ask:["exchange rate","The exchange rate is how much one dollar is in another country's money.","Exchange rate = tipo de cambio."],
   nt:"Exchange rate = tipo de cambio. Algunas empresas dicen “no fee”, pero te dan un tipo de cambio malo. Going rate = la tarifa normal.",
   npc:["Good. Some places say “no fee,” but be careful. Do you know why?","Bien. Algunos lugares dicen “sin comisión”, pero cuidado. ¿Sabe por qué?"],opts:[
   O("Because the exchange rate is bad?","¿Porque el tipo de cambio es malo?","ok",{go:"right"}),
   O("No. Why?","No. ¿Por qué?","ok",{go:"right"})]},
  {id:"right",nt:"They take it from the exchange rate = lo sacan del tipo de cambio. Compare = comparar. How much will she receive? = ¿cuánto va a recibir ella? ¡La pregunta clave!",
   npc:["They hide the cost in the exchange rate! Always ask one question: “How much will she receive?”","¡Esconden el costo en el tipo de cambio! Pregunte siempre una cosa: “¿Cuánto va a recibir ella?”"],opts:[
   O("So, how much will my mother receive?","Entonces, ¿cuánto va a recibir mi mamá?","ok",{go:"receive"}),
   O("That's a great question. How much will she receive?","Qué buena pregunta. ¿Cuánto va a recibir?","ok",{go:"receive"}),
   O("How much she will receives?","¿Cuánto ella va a recibir?","bad",{fb:["In a question, will goes before she, and receive has no -s: How much will she receive?","En la pregunta, will va antes de she, y receive sin -s: How much will she receive?"]})]},
  {id:"receive",nt:"The full two hundred = los doscientos completos. In her money = en la moneda de ella. On the screen = en la pantalla.",
   npc:["Ha! You learn fast! The full two hundred, at today's rate. Look, here it is in her money.","¡Ja! ¡Aprende rápido! Los doscientos completos, al cambio de hoy. Mire, aquí está en la moneda de ella."],go:"name",opts:[O("Perfect. That's enough for the medicine.","Perfecto. Alcanza para las medicinas.")]},
  {id:"name",easy:[["What is your mother's full name, exactly like on her ID?","¿Cuál es el nombre completo de su mamá, igual que en su documento?"],["What's her name? Just like on her ID.","¿Cómo se llama? Igual que en su documento."]],ask:["full name","Full name = first name and all last names.","Full name = nombre completo, con apellidos."],
   nt:"Full name = nombre completo. Exactly like = igual que. Si hay una letra distinta, el banco no entrega el dinero.",
   npc:["Now, her full name, exactly like on her ID. One wrong letter, and they won't give her the money.","Ahora, su nombre completo, igual que en su documento. Con una letra mala, no le entregan el dinero."],opts:[
   O("Let me spell it for you, letter by letter.","Se lo deletreo, letra por letra.","ok",{go:"spell"}),
   O("I'll write it down for you.","Se lo escribo.","ok",{go:"spell2"})]},
  {id:"spell",nt:"En inglés: E se dice “i”, I se dice “ai”, A se dice “ei”. G es “yi” y J es “yei”. ¡Las vocales son la trampa para quien habla español!",
   npc:["Wait. Did you say E, or I? For Spanish speakers, those are the hard ones!","Espere. ¿Dijo E o I? ¡Para los que hablamos español, esas son las difíciles!"],opts:[
   O("I, like in “ice cream.”","I, como en “ice cream”.","ok",{go:"spell2"}),
   O("E, like in “eagle.”","E, como en “eagle”.","ok",{go:"spell2"})]},
  {id:"spell2",nt:"Double-check = revisar dos veces. Is everything correct? = ¿está todo bien? Revisa la pantalla antes de decir que sí.",
   npc:["Great. Please double-check the screen before I press “Send.” Is everything correct?","Muy bien. Revise la pantalla dos veces antes de que yo presione “Enviar”. ¿Está todo bien?"],opts:[
   O("Wait! It says two thousand, not two hundred!","¡Espere! ¡Dice dos mil, no doscientos!","ok",{go:"zero"}),
   O("Yes. (You don't look.)","Sí. (No miras.)","ok",{go:"nolook"})]},
  {id:"nolook",nt:"Look again = mire otra vez. One zero too many = un cero de más. Sofia lo hizo a propósito: te está enseñando.",
   npc:["Look again... Two thousand dollars! One zero too many. I did that to teach you!","Mire otra vez... ¡Dos mil dólares! Un cero de más. ¡Lo hice para enseñarle!"],go:"zero",opts:[O("Oh! Now I'll always look.","¡Ay! Ahora siempre voy a mirar.")]},
  {id:"zero",nt:"Good eye = buen ojo. Now it's right = ahora sí está bien. Sent = enviado.",
   npc:["Good eye! Now it's right: two hundred. And... sent! Here's your receipt.","¡Buen ojo! Ahora sí: doscientos. Y... ¡enviado! Aquí está su recibo."],opts:[
   O("Can I have the tracking number, please?","¿Me da el número de seguimiento, por favor?","ok",{go:"track"}),
   O("Thank you! I'm going to call my mom now.","¡Gracias! Voy a llamar a mi mamá ahora.","ok",{go:"track"})]},
  {id:"track",easy:[["This number shows where the money is. Give it to your mother.","Este número muestra dónde está el dinero. Déselo a su mamá."],["Text her this number.","Mándele este número por mensaje."]],ask:["tracking number","With this number, you can see where the money is.","Tracking number = número de seguimiento."],
   nt:"Track = seguir, rastrear. She needs her ID = necesita su documento. Hug = abrazo.",
   npc:["Here's the tracking number. Send it to your mom. She needs it, and her ID, to get the money.","Aquí está el número de seguimiento. Mándeselo a su mamá. Lo necesita, con su documento, para cobrar."],opts:[
   O("Thank you, Sofia. My mother will be so happy.","Gracias, Sofia. Mi mamá se va a alegrar mucho.","ok",{out:"good",re:["Give her a hug from me! Well... a video hug.","¡Dele un abrazo de mi parte! Bueno... un abrazo por video."]}),
   O("You're a good daughter and a good niece, Sofia.","Usted es una buena hija y una buena sobrina, Sofia.","ok",{out:"good",re:["Aw! Now I'm going to cry, and Doris doesn't like tears on the money!","¡Ay! ¡Ahora voy a llorar, y a Doris no le gustan las lágrimas en los billetes!"]}),
   O("Okay, bye.","Bueno, chao.","ok",{out:"fair",re:["Bye! Don't lose the receipt!","¡Chao! ¡No pierda el recibo!"]})]}]}}},

/* 8 ---------- a strange bill ---------- */
{id:"b_fake",lv:2,who:["doris"],cast:["doris","arthur"],help:1,title:["As phony as a three-dollar bill","Más falso que un billete de tres"],
 sum:["You ask Doris to break a hundred, but she stops. Something is wrong with your bill. Where did you get it?","Le pides a Doris que te cambie un billete de cien, pero ella se detiene. Algo anda mal con tu billete. ¿De dónde lo sacaste?"],idioms:["smallbills","phony"],
 keys:[["Can you break a hundred?","¿Me puede cambiar un billete de cien?"],["Is it fake?","¿Es falso?"],["I sold my old bike.","Vendí mi bicicleta vieja."],["I didn't know.","Yo no lo sabía."],["Hold it up to the light.","Póngalo a contraluz."],["What happens now?","¿Qué pasa ahora?"]],
 make(c){return{task:["Yesterday you sold your old bicycle to a stranger for $100. Today you want smaller bills. Explain where the money came from, and stay calm.","Ayer vendiste tu bicicleta vieja a un desconocido por $100. Hoy quieres billetes más chicos. Explica de dónde salió el dinero y mantén la calma."],turns:[
  {easy:[["What do you need today, please?","¿Qué necesita hoy, por favor?"],["Yes?","¿Sí?"]],ask:["break a bill","Break a bill = change it for smaller bills.","Break a bill = cambiar un billete por otros más chicos."],
   nt:"Break a hundred = cambiar un billete de cien por otros más chicos (no romperlo). Bill = billete. Coin = moneda.",
   npc:[c.g[0]+" What can I do for you?",c.g[1]+" ¿Qué puedo hacer por usted?"],opts:[
   O("Can you break a hundred, please?","¿Me puede cambiar un billete de cien, por favor?","ok",{go:"touch"}),
   O("I'd like five twenties for this hundred, please.","Quisiera cinco de veinte por este de cien, por favor.","ok",{go:"touch"}),
   O("Please destroy this bill.","Por favor, destruya este billete.","bad",{fb:["To get smaller bills, say break: Can you break a hundred, please?","Para pedir billetes más chicos se dice break: Can you break a hundred, please?"]})]},
  {id:"touch",nt:"(Toca el billete y se detiene.) Paper = papel. Feel = sentir al tacto. It feels wrong = se siente raro.",
   npc:["(She touches the bill. She stops. She touches it again.) Hmm. Where did you get this?","(Toca el billete. Se detiene. Lo toca otra vez.) Mmm. ¿De dónde sacó esto?"],opts:[
   O("I sold my old bike yesterday. Is there a problem?","Ayer vendí mi bicicleta vieja. ¿Hay algún problema?","ok",{go:"feel"}),
   O("A man gave it to me. Why?","Me lo dio un hombre. ¿Por qué?","ok",{go:"feel"}),
   O("Why? Do you think I'm a criminal?","¿Por qué? ¿Cree que soy criminal?","rude",{go:"feel"})]},
  {id:"feel",easy:[["I believe this bill is not real.","Creo que este billete no es verdadero."],["Honey, this is a fake.","Mire, esto es falso."]],ask:["fake","Fake = not real.","Fake = falso."],
   nt:"Fake, phony, counterfeit = falso. Phony as a three-dollar bill: los billetes de tres dólares no existen, así que son falsos siempre.",
   npc:["Thirty years, my fingers know. This bill is as phony as a three-dollar bill.","Treinta años; mis dedos saben. Este billete es más falso que uno de tres dólares."],opts:[
   O("There's no three-dollar bill!","¡No existe el billete de tres dólares!","ok",{go:"exactly"}),
   O("Fake? Oh no! Are you sure?","¿Falso? ¡Ay, no! ¿Con seguridad?","ok",{go:"show"}),
   O("Funny! You can use a phone to pay.","¡Funny! Se puede pagar con teléfono.","bad",{fb:["Phony (falso) isn't phone (teléfono). Say: Fake? Oh no! Are you sure?","Phony (falso) no es phone (teléfono). Di: Fake? Oh no! Are you sure?"]})]},
  {id:"exactly",nt:"Exactly = exacto. That's the point = de eso se trata. Doris hizo un chiste. ¡Es un día histórico!",
   npc:["Exactly. That's the joke.","Exacto. Ese es el chiste."],go:"show",opts:[O("Doris! You made a joke! But... are you sure it's fake?","¡Doris! ¡Hizo un chiste! Pero... ¿segura que es falso?")]},
  {id:"show",easy:[["Compare it with a real one. Look at this blue line.","Compárelo con uno verdadero. Mire esta línea azul."],["Here's a real one. See the blue stripe?","Aquí tiene uno de verdad. ¿Ve la franja azul?"]],ask:["stripe","A stripe is a long line of color.","Stripe = franja."],
   nt:"El billete de $100 actual tiene una franja azul con figuras que se mueven al inclinarlo. Tilt = inclinar. Hold it up to the light = a contraluz.",
   npc:["Look. This is a real one. See the blue stripe? Tilt it. The little pictures move. Now try yours.","Mire. Este es verdadero. ¿Ve la franja azul? Inclínelo. Los dibujitos se mueven. Ahora pruebe el suyo."],opts:[
   O("Mine doesn't move. It's only paint!","El mío no se mueve. ¡Es solo pintura!","ok",{go:"light"}),
   O("You're right. They're very different.","Tiene razón. Son muy distintos.","ok",{go:"light"})]},
  {id:"light",nt:"Hold it up to the light = póngalo a contraluz. Face = cara, retrato. En el verdadero aparece un segundo retrato de Franklin.",
   npc:["Now hold it up to the light. The real one has a second face, here on the right. Do you see one on yours?","Ahora póngalo a contraluz. El verdadero tiene una segunda cara, aquí a la derecha. ¿Ve una en el suyo?"],opts:[
   O("No. There's nothing there.","No. No hay nada ahí.","ok",{go:"now"}),
   O("No... I lost my bike and my hundred dollars.","No... Perdí mi bicicleta y mis cien dólares.","ok",{go:"now"}),
   O("Yes, I see my face.","Sí, veo mi cara.","bad",{fb:["Ha! She asks about the picture in the bill. Say: No. There's nothing there.","¡Ja! Pregunta por el retrato del billete. Di: No. There's nothing there."]})]},
  {id:"now",easy:[["I must keep this bill, and I cannot give you money for it.","Debo quedarme con el billete, y no le puedo dar dinero por él."],["I've gotta keep it. And no, you don't get a hundred back.","Me lo tengo que quedar. Y no, no le devuelvo cien."]],ask:["keep","Keep = not give back.","Keep = quedarse con algo."],
   nt:"By law = por ley. El banco debe quedarse con el billete falso y no lo reembolsa. Pagar con él a propósito es delito.",
   npc:["I'm sorry. By law, I have to keep it. And the bank can't give you a real one for it.","Lo siento. Por ley, me lo tengo que quedar. Y el banco no le puede dar uno verdadero a cambio."],opts:[
   O("I understand. What happens now?","Entiendo. ¿Qué pasa ahora?","ok",{go:"arthur"}),
   O("Can't I use it at another store?","¿No lo puedo usar en otra tienda?","ok",{go:"crime"})]},
  {id:"crime",nt:"A crime = un delito. Now that you know = ahora que ya lo sabe. Pretend = fingir (¡no es “pretender”!).",
   npc:["No! Now that you know, using it is a crime. And I will pretend that I didn't hear that.","¡No! Ahora que ya lo sabe, usarlo es un delito. Y voy a fingir que no escuché eso."],go:"arthur",opts:[O("Sorry! Bad idea. What happens now?","¡Perdón! Mala idea. ¿Qué pasa ahora?")]},
  {id:"arthur",by:"arthur",easy:[["Do not worry. You did nothing wrong. Can you describe the man?","No se preocupe. Usted no hizo nada malo. ¿Puede describir al hombre?"],["You're not in trouble. What did he look like?","No está en problemas. ¿Cómo era él?"]],ask:["in trouble","In trouble = having a problem with the police or the boss.","In trouble = en problemas."],
   nt:"You're not in trouble = no está en problemas. What did he look like? = ¿cómo era? (aspecto). Tall = alto. Beard = barba.",
   npc:["You're not in trouble. We only need to make a report. What did the man look like?","No está en problemas. Solo tenemos que hacer un informe. ¿Cómo era el hombre?"],opts:[
   O("He was tall and thin, with a gray beard and a red cap.","Era alto y delgado, con barba gris y una gorra roja.","ok",{go:"where"}),
   O("He was about forty. He had a tattoo of a fish.","Tenía unos cuarenta. Tenía un tatuaje de un pez.","ok",{go:"where"}),
   O("He looked at my bike.","Miró mi bicicleta.","bad",{fb:["What did he look like? asks for a description. Say: He was tall and thin, with a gray beard.","What did he look like? pide una descripción. Di: He was tall and thin, with a gray beard."]})]},
  {id:"where",by:"arthur",nt:"Where did you meet him? = ¿dónde se encontró con él? Parking lot = estacionamiento. Online = en internet.",
   npc:["Very helpful. And where did you meet him?","Muy útil. ¿Y dónde se encontró con él?"],opts:[
   O("In the parking lot at the gym. We met online.","En el estacionamiento del gimnasio. Nos contactamos por internet.","ok",{go:"tip"}),
   O("In front of my house, at night.","Frente a mi casa, de noche.","ok",{go:"tip"})]},
  {id:"tip",by:"arthur",easy:[["Next time, meet the buyer here, in the bank, during the day.","La próxima vez, reúnase con el comprador aquí, en el banco, de día."],["Next time, do it right here. Doris'll check the cash!","La próxima vez, hágalo aquí. ¡Doris revisa el dinero!"]],ask:["buyer","The buyer is the person who buys. The seller sells.","Buyer = comprador. Seller = vendedor."],
   nt:"Buyer = comprador. Seller = vendedor. Muchos bancos y estaciones de policía sirven como lugar seguro para ventas por internet.",
   npc:["Next time, meet the buyer here, at the bank. Bad people don't like cameras. And nobody can trick Doris.","La próxima vez, reúnase con el comprador aquí, en el banco. A la gente mala no le gustan las cámaras. Y nadie engaña a Doris."],opts:[
   O("That's a great idea. I learned an expensive lesson.","Es una gran idea. Aprendí una lección cara.","ok",{go:"end"}),
   O("Doris should be a detective!","¡Doris debería ser detective!","ok",{go:"end"})]},
  {id:"end",by:"doris",easy:[["I am sorry about your bicycle. Please take this.","Lamento lo de su bicicleta. Tome esto, por favor."],["Here. For next time.","Tome. Para la próxima."]],ask:["pen","This special pen shows if a bill is fake.","Este lapicero especial muestra si un billete es falso."],
   nt:"Counterfeit pen = un lapicero que marca oscuro si el papel es falso. Doris te da uno sin cadena: es su forma de demostrar cariño.",
   npc:["(Doris gives you a yellow pen.) This pen tests bills. If the line is black, it's fake. It's yours. No chain.","(Doris te da un lapicero amarillo.) Este lapicero prueba billetes. Si la línea sale negra, es falso. Es suyo. Sin cadena."],opts:[
   O("A pen without a chain? Doris, I'm honored!","¿Un lapicero sin cadena? ¡Doris, qué honor!","ok",{out:"good",re:["Don't tell the others. (She winks. Doris winks!)","No le cuente a los demás. (Guiña un ojo. ¡Doris guiña un ojo!)"]}),
   O("Thank you. I'll test every bill from now on.","Gracias. De ahora en adelante voy a probar cada billete.","ok",{out:"good",re:["Good. Trust people. But test the bills.","Bien. Confíe en la gente. Pero pruebe los billetes."]}),
   O("A pen? I lost a hundred dollars!","¿Un lapicero? ¡Perdí cien dólares!","ok",{out:"fair",re:["I know. I'm sorry. It's a hard way to learn.","Lo sé. Lo siento. Es una forma dura de aprender."]})]}]}}},

/* 9 ---------- building credit ---------- */
{id:"b_credit",lv:2,who:["ben"],cast:["ben"],help:1,title:["Rome wasn't built in a day","Roma no se hizo en un día"],
 sum:["You have no credit history in the US. Ben explains what a credit score is, and how to build one with baby steps.","No tienes historial de crédito en EE. UU. Ben te explica qué es el puntaje de crédito y cómo construirlo pasito a pasito."],idioms:["rome","baby"],
 keys:[["What's a credit score?","¿Qué es el puntaje de crédito?"],["I don't have any credit history.","No tengo historial de crédito."],["How can I build credit?","¿Cómo puedo construir crédito?"],["pay on time","pagar a tiempo"],["the full balance","el saldo completo"],["the due date","la fecha de pago"]],
 make(c){return{task:["You wanted to rent an apartment for your cousin, but they said: “No credit, no apartment.” Ask Ben what that means and how to fix it.","Querías rentar un apartamento para tu primo, pero te dijeron: “Sin crédito no hay apartamento”. Pregúntale a Ben qué significa y cómo arreglarlo."],turns:[
  {easy:[["You look confused. What happened?","Se ve con dudas. ¿Qué pasó?"],["Uh-oh, I know that face. What's up?","Uy, conozco esa cara. ¿Qué pasa?"]],ask:["credit","Credit = how much a bank trusts you to pay money back.","Credit = la confianza del banco en que vas a pagar."],
   nt:"No credit no es lo mismo que bad credit. No credit = nunca has pedido préstamos aquí. Bad credit = pagaste mal.",
   npc:[c.g[0]+" What's on your mind?",c.g[1]+" ¿Qué le preocupa?"],opts:[
   O("They told me, “No credit, no apartment.” What does it mean?","Me dijeron: “Sin crédito no hay apartamento”. ¿Qué significa?","ok",{go:"score"}),
   O("I always pay in cash. Why do people say I have no credit?","Siempre pago en efectivo. ¿Por qué dicen que no tengo crédito?","ok",{go:"cash"}),
   O("My mind is on my head.","Mi mente está en mi cabeza.","bad",{fb:["What's on your mind? = what are you thinking about? Tell him the problem: They told me, “No credit, no apartment.”","What's on your mind? = ¿en qué piensas? Cuéntale el problema: They told me, “No credit, no apartment.”"]})]},
  {id:"cash",nt:"Invisible = invisible. The system can't see cash = el sistema no ve el efectivo. Debt = deuda (la b no suena: “det”).",
   npc:["That's exactly why! Cash is invisible. You never had a debt here, so nobody knows how you pay.","¡Justamente por eso! El efectivo es invisible. Nunca tuvo una deuda aquí, así que nadie sabe cómo paga."],go:"score",opts:[O("So they don't trust me because I have no debts? That's crazy!","¿O sea que no confían en mí porque no tengo deudas? ¡Qué locura!")]},
  {id:"score",easy:[["Your credit score is a number between 300 and 850. A high number is good.","El puntaje de crédito es un número entre 300 y 850. Un número alto es bueno."],["It's like a grade at school. For money!","Es como una nota de la escuela. ¡Pero de dinero!"]],ask:["score","A score is a number that shows how good you are.","Score = puntaje."],
   nt:"Credit score = puntaje de crédito, de 300 a 850. Sobre 670 se considera bueno. Lo miran bancos, arrendadores y compañías de teléfono.",
   npc:["Think of a grade at school, but for money. From three hundred to eight fifty. Banks look at it, and landlords too.","Piense en una nota de la escuela, pero de dinero. De trescientos a ochocientos cincuenta. La miran los bancos y también los dueños de apartamentos."],opts:[
   O("And what's my score?","¿Y cuál es mi puntaje?","ok",{go:"mine"}),
   O("What's a landlord?","¿Qué es un landlord?","ok",{go:"landlord"}),
   O("Eight fifty? It's early!","¿Ocho cincuenta? ¡Es temprano!","bad",{fb:["It's not the time! It's the number 850. Say: And what's my score?","¡No es la hora! Es el número 850. Di: And what's my score?"]})]},
  {id:"landlord",nt:"Landlord = dueño o dueña de una propiedad en renta. Tenant = inquilino. Rent = renta y rentar.",
   npc:["The owner of the apartment, the person you pay rent to.","El dueño del apartamento, la persona a quien le paga la renta."],go:"mine",opts:[O("Got it. And what's my score?","Entendido. ¿Y cuál es mi puntaje?")]},
  {id:"mine",easy:[["You do not have a score yet. You are starting from the beginning.","Todavía no tiene puntaje. Está empezando desde el principio."],["You're a blank page!","¡Es una página en blanco!"]],ask:["blank","Blank = with nothing written on it.","Blank = en blanco."],
   nt:"You don't have one yet = todavía no tiene. Yet va al final en negativas. Blank page = página en blanco. ¡Mejor que una mala nota!",
   npc:["You don't have one yet. You're a blank page. That's better than a bad page!","Todavía no tiene. Es una página en blanco. ¡Eso es mejor que una página mala!"],opts:[
   O("How can I build credit?","¿Cómo puedo construir crédito?","ok",{go:"secured"}),
   O("How long does it take to get a good score?","¿Cuánto demora tener un buen puntaje?","ok",{go:"long"})]},
  {id:"long",nt:"About six months to start = unos seis meses para empezar. Rome wasn't built in a day = Roma no se hizo en un día.",
   npc:["About six months to get a first score. A good one takes longer. Rome wasn't built in a day!","Unos seis meses para tener el primer puntaje. Uno bueno demora más. ¡Roma no se hizo en un día!"],go:"secured",opts:[O("Okay. What's the first step?","Bien. ¿Cuál es el primer paso?")]},
  {id:"secured",easy:[["Start with a secured card. You give us $300, and that is your limit.","Empiece con una tarjeta garantizada. Nos da $300 y ese es su límite."],["Get a secured card. Baby steps!","Saque una tarjeta garantizada. ¡Pasito a pasito!"]],ask:["secured card","A secured card is a credit card with your own money as a guarantee.","Secured card = tarjeta de crédito con tu propio dinero como garantía."],
   nt:"Secured card = tarjeta garantizada: dejas un depósito y ese es tu límite. Después de un tiempo pagando bien, te lo devuelven.",
   npc:["Baby steps! Start with a secured card. You leave a deposit, say three hundred dollars, and that's your limit.","¡Pasito a pasito! Empiece con una tarjeta garantizada. Deja un depósito, digamos trescientos dólares, y ese es su límite."],opts:[
   O("Do I get the deposit back?","¿Me devuelven el depósito?","ok",{go:"back"}),
   O("So it's my own money. Then why do I need the card?","Entonces es mi propio dinero. ¿Para qué necesito la tarjeta?","ok",{go:"whycard"})]},
  {id:"back",nt:"Get back = recuperar. If you pay well = si paga bien. About a year = más o menos un año.",
   npc:["Yes! If you pay well for about a year, you get it back.","¡Sí! Si paga bien durante un año más o menos, se lo devuelven."],go:"rules",opts:[O("Great. What are the rules?","Muy bien. ¿Cuáles son las reglas?")]},
  {id:"whycard",nt:"Show = demostrar. Every payment tells a story = cada pago cuenta una historia.",
   npc:["Because now somebody is watching! Every payment you make tells the system, “This person pays.”","¡Porque ahora alguien está mirando! Cada pago le dice al sistema: “Esta persona paga”."],go:"rules",opts:[O("I see! And what are the rules?","¡Ya veo! ¿Y cuáles son las reglas?")]},
  {id:"rules",easy:[["Rule one: pay before the due date every month. Never be late.","Regla uno: pague antes de la fecha de pago cada mes. Nunca se atrase."],["Rule number one: never, ever pay late.","Regla número uno: nunca, nunca pague tarde."]],ask:["due date","The due date is the last day to pay.","Due date = fecha límite de pago."],
   nt:"On time = a tiempo. Late = tarde. Due date = fecha límite. Lately = últimamente (¡no es “tarde”!).",
   npc:["Rule one: always pay on time. If the due date is the fifteenth, what do you do?","Regla uno: pague siempre a tiempo. Si la fecha límite es el quince, ¿qué hace?"],opts:[
   O("I pay before the fifteenth.","Pago antes del quince.","ok",{go:"rule2"}),
   O("I pay on the tenth, just in case.","Pago el diez, por si acaso.","ok",{go:"rule2"}),
   O("I pay lately.","Pago últimamente.","bad",{fb:["Lately = últimamente. Late = tarde. And don't pay late! Say: I pay before the fifteenth.","Lately = últimamente. Late = tarde. ¡Y no pagues tarde! Di: I pay before the fifteenth."]})]},
  {id:"rule2",easy:[["Rule two: use only a small part of your limit.","Regla dos: use solo una parte pequeña de su límite."],["Rule two: don't max it out.","Regla dos: no la use hasta el tope."]],ask:["max out","Max out a card = use all the money on it.","Max out = usar la tarjeta hasta el tope."],
   nt:"Limit = límite. Less than thirty percent = menos del 30 %. Con un límite de $300, son menos de 90 dólares.",
   npc:["Perfect! Rule two: use less than thirty percent of the limit. Your limit is three hundred. So...?","¡Perfecto! Regla dos: use menos del treinta por ciento del límite. Su límite es trescientos. ¿Entonces...?"],opts:[
   O("So I can spend up to ninety dollars.","Entonces puedo gastar hasta noventa dólares.","ok",{go:"rule3"}),
   O("Ninety dollars. I'll use it only for gas.","Noventa dólares. La voy a usar solo para gasolina.","ok",{go:"rule3"}),
   O("So I can spend three thousand!","¡Entonces puedo gastar tres mil!","bad",{fb:["Thirty percent of $300 is $90. Say: So I can spend up to ninety dollars.","El 30 % de $300 son $90. Di: So I can spend up to ninety dollars."]})]},
  {id:"rule3",easy:[["Rule three: pay the full balance, not the minimum.","Regla tres: pague el saldo completo, no el mínimo."],["Rule three: pay it all. The minimum is a trap!","Regla tres: páguelo todo. ¡El mínimo es una trampa!"]],ask:["minimum payment","The smallest amount you can pay each month. The rest grows with interest.","Minimum payment = pago mínimo; el resto crece con intereses."],
   nt:"Minimum payment = pago mínimo. Full balance = saldo completo. Si pagas todo, no pagas intereses. Trap = trampa.",
   npc:["Rule three: the bill says, “Minimum payment: twenty-five dollars.” It's a trap! Do you know why?","Regla tres: la cuenta dice “Pago mínimo: veinticinco dólares”. ¡Es una trampa! ¿Sabe por qué?"],opts:[
   O("Because I pay interest on the rest?","¿Porque pago intereses por el resto?","ok",{go:"cousin"}),
   O("I should pay the full balance, then.","Entonces debo pagar el saldo completo.","ok",{go:"cousin"})]},
  {id:"cousin",easy:[["That is correct. And your cousin can offer a bigger deposit for the apartment.","Correcto. Y su primo puede ofrecer un depósito más grande por el apartamento."],["Bingo! And for your cousin: offer two months up front.","¡Bingo! Y para su primo: ofrezca dos meses por adelantado."]],ask:["up front","Up front = before, at the beginning.","Up front (con dinero) = por adelantado."],
   nt:"Up front = por adelantado (en Store significaba “adelante, en las cajas”). Reference letter = carta de recomendación.",
   npc:["Exactly! You're ready. And for your cousin's apartment: offer a bigger deposit, and bring a letter from an old landlord.","¡Exacto! Ya sabe todo. Y para el apartamento de su primo: ofrezca un depósito más grande y lleve una carta de un arrendador anterior."],opts:[
   O("That's really helpful. Let's open the card today!","Eso ayuda muchísimo. ¡Abramos la tarjeta hoy!","ok",{out:"good",re:["Yes! In one year, come back and show me your score. I'll frame it next to my baby's picture!","¡Sí! En un año vuelva y muéstreme su puntaje. ¡Lo voy a enmarcar junto a la foto de mi bebé!"]}),
   O("Pay on time, use a little, pay it all. Baby steps!","Pagar a tiempo, usar poco, pagar todo. ¡Pasito a pasito!","ok",{out:"good",re:["You should teach this class! My college professor needed forty hours to say that.","¡Usted debería dar esta clase! Mi profesor de la universidad necesitó cuarenta horas para decir eso."]}),
   O("It's too complicated. I prefer cash.","Es muy complicado. Prefiero el efectivo.","ok",{out:"fair",re:["That's okay. Think about it. The door is always open.","Está bien. Piénselo. La puerta siempre está abierta."]})]}]}}},

/* 10 ---------- the ATM ate my card ---------- */
{id:"b_atm",lv:2,who:["doris"],cast:["doris","sofia","arthur"],help:1,title:["The machine ate my card!","¡La máquina se tragó mi tarjeta!"],
 sum:["The ATM kept your card and gave you no money. Explain it to Doris, prove who you are, and survive a little red tape.","El cajero se quedó con tu tarjeta y no te dio el dinero. Explícaselo a Doris, demuestra quién eres y sobrevive a un poco de papeleo."],idioms:["outorder","redtape"],
 keys:[["The ATM kept my card.","El cajero se quedó con mi tarjeta."],["It didn't give me the money.","No me dio el dinero."],["The screen went black.","La pantalla se puso negra."],["It's out of order.","Está fuera de servicio."],["Did it charge my account?","¿Me lo descontó de la cuenta?"],["How long will it take?","¿Cuánto va a demorar?"]],
 make(c){return{task:["You asked the ATM for $100. It made a strange noise, kept your card and gave you nothing. The bank closes in fifteen minutes!","Le pediste $100 al cajero automático. Hizo un ruido raro, se quedó con tu tarjeta y no te dio nada. ¡El banco cierra en quince minutos!"],turns:[
  {easy:[["We close in fifteen minutes. What is the problem?","Cerramos en quince minutos. ¿Cuál es el problema?"],["We're about to close. What is it?","Estamos por cerrar. ¿Qué pasa?"]],ask:["ATM","ATM = the machine that gives you cash.","ATM = cajero automático. Se dice “ei-ti-em”."],
   nt:"ATM (“ei-ti-em”) = cajero automático. It kept my card = se quedó con mi tarjeta (keep, kept). It ate it = se la comió (eat, ate).",
   npc:[c.g[0]+" We close in fifteen minutes. What is it?",c.g[1]+" Cerramos en quince minutos. ¿Qué pasa?"],opts:[
   O("The ATM kept my card, and it didn't give me my money!","¡El cajero se quedó con mi tarjeta y no me dio mi dinero!","ok",{go:"tell"}),
   O("Your machine ate my card!","¡Su máquina se comió mi tarjeta!","ok",{go:"ate"}),
   O("The ATM eated my card!","¡El cajero comió mi tarjeta!","bad",{fb:["Eat is irregular: eat → ate. Say: Your machine ate my card!","Eat es irregular: eat → ate. Di: Your machine ate my card!"]})]},
  {id:"ate",nt:"Third one this week = la tercera esta semana. Hungry = con hambre. Doris y su humor seco.",
   npc:["Again? That's the third one this week. It's a very hungry machine.","¿Otra vez? Es la tercera esta semana. Es una máquina con mucha hambre."],go:"tell",opts:[O("Can you make it give my card back?","¿Puede hacer que me la devuelva?")]},
  {id:"tell",easy:[["Tell me exactly what happened, step by step.","Dígame exactamente qué pasó, paso a paso."],["Start from the beginning.","Empiece por el principio."]],ask:["step by step","Step by step = one thing after the other.","Step by step = paso a paso."],
   nt:"Cuenta en pasado y en orden: First I put in my card. Then I typed my PIN. After that, the screen went black.",
   npc:["Tell me exactly what happened. Step by step.","Dígame exactamente qué pasó. Paso a paso."],opts:[
   O("I put in my card and typed my PIN. Then the screen went black.","Metí mi tarjeta y escribí mi PIN. Después la pantalla se puso negra.","ok",{go:"noise"}),
   O("I asked for one hundred dollars. It made a noise, and then nothing.","Pedí cien dólares. Hizo un ruido y después nada.","ok",{go:"noise"}),
   O("I put my card, I type my PIN, the screen is black.","Pongo mi tarjeta, escribo mi PIN, la pantalla es negra.","bad",{fb:["It's finished, so use the past: I put in my card and typed my PIN. Then the screen went black.","Ya pasó, así que va en pasado: I put in my card and typed my PIN. Then the screen went black."]})]},
  {id:"noise",nt:"What kind of noise? = ¿qué clase de ruido? Like a cat = como un gato. Los sonidos se describen con like.",
   npc:["What kind of noise?","¿Qué clase de ruido?"],opts:[
   O("Like a coffee machine: grrrr, clac!","Como una cafetera: ¡grrrr, clac!","ok",{go:"order"}),
   O("Like a sick cat.","Como un gato enfermo.","ok",{go:"order"})]},
  {id:"order",easy:[["The machine is broken. Was there a sign?","La máquina está descompuesta. ¿Había un cartel?"],["It's out of order. Didn't you see the sign?","Está fuera de servicio. ¿No vio el cartel?"]],ask:["out of order","Out of order = broken. It isn't working.","Out of order = fuera de servicio."],
   nt:"Out of order = fuera de servicio (no “sin orden”). (Doris mira por la ventana: el cartel está en el piso.)",
   npc:["Grrrr, clac. Yes, that's it. It's out of order. Didn't you see the sign?","Grrrr, clac. Sí, eso es. Está fuera de servicio. ¿No vio el cartel?"],opts:[
   O("No. There wasn't any sign.","No. No había ningún cartel.","ok",{go:"floor"}),
   O("What sign? Look, it's on the floor!","¿Qué cartel? Mire, ¡está en el piso!","ok",{go:"floor"}),
   O("I don't take orders from a machine!","¡No recibo órdenes de una máquina!","bad",{fb:["Out of order = broken. It's not an order! Say: No. There wasn't any sign.","Out of order = fuera de servicio. ¡No es una orden! Di: No. There wasn't any sign."]})]},
  {id:"floor",nt:"The wind = el viento. Our mistake = error nuestro. Tape = cinta adhesiva. Doris reconoce un error: ¡anótalo en el calendario!",
   npc:["(She looks out the window.) ...On the floor. The wind. That's our mistake, not yours.","(Mira por la ventana.) ...En el piso. El viento. Es error nuestro, no suyo."],go:"money",opts:[O("Thank you, Doris. Did it charge my account?","Gracias, Doris. ¿Me descontó el dinero de la cuenta?")]},
  {id:"money",by:"sofia",easy:[["I will check your account. Yes, it shows one hundred dollars less.","Reviso su cuenta. Sí, aparecen cien dólares menos."],["Lemme check... Yep, it took the hundred.","Déjeme ver... Sí, le sacó los cien."]],ask:["charge","Charge an account = take money from it.","Charge = cobrar, descontar."],
   nt:"It took the money = descontó el dinero. But you didn't get it = pero usted no lo recibió. Dispute = reclamo formal.",
   npc:["(Sofia helps.) Let me check... Yes, it took one hundred dollars from your account. But you didn't get the money, right?","(Sofia ayuda.) Déjeme ver... Sí, le descontó cien dólares de la cuenta. Pero usted no recibió el dinero, ¿verdad?"],opts:[
   O("Right. I didn't get anything.","Así es. No recibí nada.","ok",{go:"form"}),
   O("Not one dollar! Only the noise.","¡Ni un dólar! Solo el ruido.","ok",{go:"form"}),
   O("Right. Turn right.","Derecha. Doble a la derecha.","bad",{fb:["Here “right?” means “correct?”. Answer: Right. I didn't get anything.","Aquí “right?” significa “¿verdad?”. Responde: Right. I didn't get anything."]})]},
  {id:"form",by:"doris",easy:[["You need to complete three forms.","Necesita completar tres formularios."],["Okay. Three forms. In black ink.","Bien. Tres formularios. Con tinta negra."]],ask:["forms","Forms are papers with questions and spaces for your answers.","Forms = formularios."],
   nt:"Red tape = papeleo, burocracia (literal: cinta roja; con ella se amarraban los documentos oficiales). Ink = tinta.",
   npc:["Good. Then we need three forms. One for the card, one for the money, and one for the machine.","Bien. Entonces necesitamos tres formularios. Uno para la tarjeta, uno para el dinero y uno para la máquina."],opts:[
   O("Three forms? That's a lot of red tape!","¿Tres formularios? ¡Cuánto papeleo!","ok",{go:"tape"}),
   O("One for the machine? Is it sick?","¿Uno para la máquina? ¿Está enferma?","ok",{go:"tape"}),
   O("This is ridiculous. You people love paper.","Esto es ridículo. A ustedes les encanta el papel.","rude",{go:"tape"})]},
  {id:"tape",by:"doris",nt:"I like red tape = me gusta el papeleo. It keeps things in order = mantiene todo en orden. Ten minutes = diez minutos.",
   npc:["Some people hate red tape. I love it. It keeps the world in order. Ten minutes left. Start writing!","Alguna gente odia el papeleo. A mí me encanta. Mantiene el mundo en orden. Quedan diez minutos. ¡Empiece a escribir!"],opts:[
   O("What do I write here, where it says “Date of incident”?","¿Qué escribo aquí, donde dice “Date of incident”?","ok",{go:"incident"}),
   O("Yes, ma'am! I'm writing!","¡Sí, señora! ¡Estoy escribiendo!","ok",{go:"key"})]},
  {id:"incident",by:"sofia",nt:"Date of incident = fecha de lo ocurrido. Signature = firma. Print your name = escriba su nombre en letra de molde (no “imprima”).",
   npc:["That's today's date. And here, “print your name,” means clear letters, not your signature.","Es la fecha de hoy. Y aquí, “print your name” quiere decir letra clara, no su firma."],go:"key",opts:[O("Thank you! I was looking for a printer.","¡Gracias! Yo estaba buscando una impresora.")]},
  {id:"key",by:"arthur",easy:[["I have the key to the machine. Is this your card?","Tengo la llave de la máquina. ¿Esta es su tarjeta?"],["Got the key right here. This one yours?","Aquí tengo la llave. ¿Esta es la suya?"]],ask:["key","A key opens a door or a machine.","Key = llave."],
   nt:"(El gerente abre la máquina y saca cinco tarjetas y un sándwich.) Which one is yours? = ¿cuál es la suya? Yours = suya, tuya.",
   npc:["(Mr. Whitmore opens the machine. Inside: five cards and half a sandwich.) Good heavens. Which one is yours?","(El Sr. Whitmore abre la máquina. Adentro: cinco tarjetas y medio sándwich.) Santo cielo. ¿Cuál es la suya?"],opts:[
   O("The blue one, with my name on it.","La azul, la que tiene mi nombre.","ok",{go:"idcheck"}),
   O("The blue one. The sandwich isn't mine!","La azul. ¡El sándwich no es mío!","ok",{go:"sandwich"})]},
  {id:"sandwich",by:"arthur",nt:"Whose = de quién. Tuna = atún. Nobody will ever know = nadie lo sabrá nunca.",
   npc:["Whose sandwich is it? (Everybody looks at Doris. Doris looks at the ceiling.)","¿De quién es el sándwich? (Todos miran a Doris. Doris mira el techo.)"],go:"idcheck",opts:[O("Some secrets are better in the machine.","Algunos secretos están mejor en la máquina.")]},
  {id:"idcheck",by:"doris",easy:[["Before I give you the card, please show me your ID.","Antes de darle la tarjeta, muéstreme su identificación."],["ID first. You know me.","Primero la identificación. Ya me conoce."]],ask:["before","Before = first, not after.","Before = antes."],
   nt:"You know the rules = ya conoce las reglas. Close = cerrar. One minute to spare = con un minuto de sobra.",
   npc:["ID first. You know me. (She checks it, and gives you your card.) The hundred dollars will be back by tomorrow. And we have one minute left.","Primero la identificación. Ya me conoce. (La revisa y te da tu tarjeta.) Los cien dólares vuelven mañana a más tardar. Y nos queda un minuto."],opts:[
   O("Three forms in fourteen minutes. We're a great team, Doris!","Tres formularios en catorce minutos. ¡Somos un gran equipo, Doris!","ok",{out:"good",re:["We are. (She closes the window and tapes the sign on the machine. With a lot of tape.)","Así es. (Cierra la ventanilla y pega el cartel en la máquina. Con muchísima cinta.)"]}),
   O("Thank you all for your help. Have a nice evening!","Gracias a todos por su ayuda. ¡Que tengan buena noche!","ok",{out:"good",re:["You too. And next time, listen to the machine. If it says grrrr, run.","Igualmente. Y la próxima vez, escuche a la máquina. Si hace grrrr, corra."]}),
   O("Finally. I'm never using that machine again.","Por fin. Nunca más uso esa máquina.","ok",{out:"fair",re:["Good. Use my window. I never eat cards.","Bien. Use mi ventanilla. Yo nunca me como las tarjetas."]})]}]}}}
];

SH_STORES.bank={name:"Villa Alta Bank",place:"the bank",cast:["sofia","doris","ben","arthur"],sit:SH_BANK,list:()=>SH_BANK,
  intro:["Four people take care of your money here. Open an account, ask for a loan, and learn to say no to a scam.","Cuatro personas cuidan tu dinero aquí. Abre una cuenta, pide un préstamo y aprende a decirle no a una estafa."]};
