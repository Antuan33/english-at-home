/* English at Home · content (help language: Spanish) · the town map, the house and who lives where
   Loaded by index.html only when this part of the game is played. Edit the texts here; the program is in index.html. */
const HOUSE=[
["master bedroom","The master bedroom is on the third floor, next to the bathroom.",[80,100,470,200],"room","bedroom"],["bathroom","The bathroom is on the third floor, between the master bedroom and the home gym.",[560,100,325,200],"room","bathroom"],
["home gym","The home gym is on the third floor, between the bathroom and the game room.",[893,100,350,200],"room","gym"],["game room","The game room is on the third floor, above the kitchen.",[1250,100,340,200],"room","gameroom"],
["home office","The home office is on the second floor, next to the living room.",[80,318,310,220],"room","office"],["living room","The living room is on the second floor, between the home office and the dining room.",[398,318,487,220],"room","livingroom"],
["dining room","The dining room is on the second floor, between the living room and the kitchen.",[885,318,262,220],"room","dining"],["kitchen","The kitchen is on the second floor, next to the dining room.",[1147,318,443,220],"room","kitchen"],
["garage","The garage is on the first floor, next to the entrance hall.",[95,598,465,235],"room","garage"],["entrance hall","The entrance hall is on the first floor, between the garage and the pantry.",[600,565,375,255],"room","entry"],
["pantry","The pantry is on the first floor, next to the laundry room.",[1030,580,130,232],"room","pantry"],["laundry room","The laundry room is on the first floor, between the pantry and the walk-in closet.",[1182,575,218,237],"room","laundry"],
["walk-in closet","The walk-in closet is on the first floor, next to the laundry room.",[1418,575,170,237],"room","closet"],
["roof","The roof is on top of the house.",[20,0,1630,92],"part"],["car","The car is in the garage, on the first floor.",[195,645,240,165],"part","garage"],["front door","The front door is in the entrance hall, on the first floor.",[690,595,62,195],"part","entry"],
["stairs","The stairs are in the entrance hall. They go up to the second floor and the third floor.",[845,570,92,195],"part","entry"],["window","The window is in the home gym, on the third floor.",[960,165,95,75],"part","gym"],
["garden","The garden is in front of the house.",[890,845,782,96],"part"],["driveway","The driveway is in front of the garage.",[0,835,560,106],"part"]];
const FLOORS=[
["Third floor","The third floor is at the top of the house. It has four rooms: the master bedroom, the bathroom, the home gym and the game room."],
["Second floor","The second floor is in the middle of the house. It has four rooms: the home office, the living room, the dining room and the kitchen."],
["First floor","The first floor is at the bottom of the house. It has five rooms: the garage, the entrance hall, the pantry, the laundry room and the walk-in closet."]];
const SCFLOOR={bedroom:"third",bathroom:"third",gym:"third",gameroom:"third",office:"second",livingroom:"second",dining:"second",kitchen:"second",garage:"first",entry:"first",pantry:"first",laundry:"first",closet:"first"};

const TOWN=[
["store","Store","The store","Buy food and things for the home. Ask for prices and pay. It is on the corner of 1st Street and Washington Avenue.",[62,82,340,232],6],
["casino","Casino","The casino","Play review games: hangman, memory, who am I and Peggy's lost diamond. It is on 1st Street, between Washington Avenue and Lincoln Avenue.",[478,38,494,272],4],
["hospital","Hospital","The hospital","Rocío works here. Make an appointment and buy medicine at the pharmacy. It is on the corner of 1st Street and Lincoln Avenue.",[1040,48,350,262],6],
["bank","Bank","The bank","Open an account, deposit money and cash a check. It is on the corner of Washington Avenue and 1st Street.",[68,340,326,180],6],
["police","Police station","The police station","Ask for help and make a report. It is on the corner of Washington Avenue and Main Street.",[58,538,330,160],6],
["houses","Houses","The houses","Five houses: your home in the middle and your four neighbors. They are between 1st Street and Main Street. Click your home to play.",[478,350,520,352],2],
["warehouse","Warehouse","The warehouse","Luis works here. Shifts, boxes, shipping and safety. It is on the corner of Lincoln Avenue and 1st Street.",[1080,352,320,160],6],
["restaurant","Restaurant","The restaurant","Order food, ask for the check and leave a tip. It is on the corner of Lincoln Avenue and Main Street.",[1090,520,320,172],6],
["post","Post office","The post office","Send a package, buy stamps and change your address. It is on the corner of Main Street and Washington Avenue.",[46,790,300,240],6],
["mall","Shopping center","The shopping center","Six stores: hair salon, pet store, clothing, electronics, dry cleaner and hardware store. It is on Main Street, across from the houses.",[448,770,606,280],5],
["gym","Gym","The gym","Work out inside and run on the track outside. It is on the corner of Main Street and Lincoln Avenue.",[1108,780,320,270],6],
["luis","Luis and Rocío's house","Luis and Rocío's house","This is your home. It is on Main Street, in the middle. Click to go inside.",[630,458,192,150],1],
["sue","Sue's house","Sue's house","Sue lives on the left. She is your neighbor. It is on Main Street, next to your house.",[503,536,128,106],6],
["bet","Bet's house","Bet's house","Bet lives on the right. She is your neighbor. It is on Main Street, next to your house.",[826,540,132,106],6],
["cordova","The Córdova family's house","The Córdova family's house","The Córdova family lives behind you, on the left. It is behind your house, near 1st Street.",[530,378,124,84],6],
["christina","Christina's house","Christina's house","Christina and her family live behind you, on the right. It is behind your house, near 1st Street.",[792,380,128,84],6],
["st1a","1st Street","1st Street","1st Street goes from east to west. The store, the casino, the hospital, the bank and the warehouse are on 1st Street.",[0, 310, 1448, 40],3],
["st2a","Main Street","Main Street","Main Street goes from east to west. The houses, the shopping center, the restaurant, the gym, the police station and the post office are on Main Street.",[0, 706, 1448, 56],6],
["st3a","Washington Avenue","Washington Avenue","Washington Avenue goes from north to south. The store, the bank, the police station and the post office are on Washington Avenue.",[404, 0, 70, 310],3],
["st4a","Lincoln Avenue","Lincoln Avenue","Lincoln Avenue goes from north to south. The hospital, the warehouse, the restaurant and the gym are on Lincoln Avenue.",[976, 0, 66, 310],3],
["st3b","Washington Avenue","Washington Avenue","Washington Avenue goes from north to south. The store, the bank, the police station and the post office are on Washington Avenue.",[400, 350, 76, 356],3],
["st4b","Lincoln Avenue","Lincoln Avenue","Lincoln Avenue goes from north to south. The hospital, the warehouse, the restaurant and the gym are on Lincoln Avenue.",[1000, 350, 76, 356],3],
["st3c","Washington Avenue","Washington Avenue","Washington Avenue goes from north to south. The store, the bank, the police station and the post office are on Washington Avenue.",[384, 762, 62, 324],3],
["st4c","Lincoln Avenue","Lincoln Avenue","Lincoln Avenue goes from north to south. The hospital, the warehouse, the restaurant and the gym are on Lincoln Avenue.",[1054, 762, 58, 324],3]];

/* Who lives or works in each place (v3.31). Shown with their portraits in the caption of the map. */
const TOWN_PPL={sue:["sue","tyler"],bet:["bet"],cordova:["miguel","elena","diego","carmen"],christina:["christina","mark","lily"],
 store:["george","maria","marcus","agnes","hector"],casino:["victor","dottie","harold","ruth","marisol","gene"],
 hospital:["hale","angela","priya","kevin","gloria","howard","jessica","sam","peggy"],bank:["arthur","sofia","ben","doris"],
 police:["holloway","carlos","linda","ryan","razor","jimmy"],warehouse:["frank","darnell","rosa","brandon","walter","nina"],
 restaurant:["antoine","claire","megan","coco","shirley","tyrone"],post:["dennis","patty","leo"],
 mall:["sue","jasmine","tony","emily","owen","vanessa","kayla","raj","ethan","mark","soonja","danny","miguel","earl","leon"],
 gym:["jake","lexi","andre","chloe","kyle","diego"],st2a:["henry","gladys","ahmed","lupe","mia","ray"]};
const PPL_EXTRA={diego:"Diego Córdova",kevin:"Kevin O'Brien",darnell:"Darnell Washington",brandon:"Brandon Lee",nina:"Nina Petrova",
 holloway:"James Holloway",razor:"Rick \"Razor\" Dawson",jimmy:"Jimmy Nolan",george:"George Hadley",coco:"Jorge \"Coco\" Fuentes",
 claire:"Claire Dubois",arthur:"Arthur Whitmore",andre:"Andre Thomas",kyle:"Kyle Kowalski",marisol:"Marisol Vega"};
const PPL_SHORT={hale:"Dr. Hale",priya:"Dr. Nair",emily:"Dr. Shaw",holloway:"Captain Holloway",carmen:"Doña Carmen",razor:"Razor",coco:"Coco"};

const HOME_WHO=`This is your home. ${YOU} and ${PART} live here. ${YOU} works at the warehouse. ${PART} is a doctor at the hospital.`;

/* The journey (v3.71): the story of the game in 7 missions, in this order. Each stop is a room ("room:<id>"),
   a place in town ("place:<id>"), a store in the shopping center ("shop:<id>") or the "Who am I?" game ("who").
   A stop turns green when its Levels 1, 2 and 3 are done (one star for each). es = the title in Spanish (help). */
const JOURNEY=[
 {t:"Arrive home",es:"Llegar a casa",d:"Your first day in your new house. Meet the first rooms.",
  stops:["room:entry","room:livingroom","room:bedroom"]},
 {t:"Settle in",es:"Instalarse",d:"Learn the rooms you use every day: cook, eat, wash and get dressed.",
  stops:["room:kitchen","room:pantry","room:dining","room:bathroom","room:closet","room:laundry"]},
 {t:"Finish the house",es:"Completar la casa",d:"Visit the last rooms of the house. Prize: the casino games are yours.",
  stops:["room:office","room:garage","room:gym","room:gameroom"]},
 {t:"Meet the neighbors",es:"Conocer a los vecinos",d:"Go out on your street. Say hello to your neighbors and learn their names.",
  stops:["place:street","place:bet","place:sue","place:cordova","place:christina","who"]},
 {t:"Run errands",es:"Hacer mandados",d:"Go into town. Buy food, open a bank account, ask for help and send a package.",
  stops:["place:store","place:bank","place:police","place:post"]},
 {t:"Go to the mall",es:"Ir al mall",d:"Six stores. Buy, ask, return things and solve problems.",
  stops:["shop:hair","shop:pet","shop:clothing","shop:electronics","shop:dry","shop:hardware"]},
 {t:"Adult life",es:"Vida adulta",d:"Take care of your health, go out to eat and start your new job.",
  stops:["place:gym","place:restaurant","place:warehouse","place:hospital"]}];
