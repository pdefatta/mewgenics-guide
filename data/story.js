// Areas, story steps, collars, people and tips.
// A step shows once everything in `needs` is done. An area shows once its `open` step can be started.
const AREAS=[
{id:'alley',act:1,n:'The Alley',at:0,open:'alley',about:'Where every Act 1 run starts. Good place to learn.',tip:'Fights are gentle here. Try out moves and learn what the danger tiles mean.'},
{id:'sewers',act:1,n:'The Sewers',at:1,open:'sewers',about:'Water everywhere, and it slows you down.',tip:'Cats that hit from far away do better than close fighters here. Do not let bleeding cats near the sharks, and stand back from anything that looks ready to burst.'},
{id:'caves',act:1,n:'The Caves',at:2,open:'caves',about:'Webs, spiders and slimes.',tip:'A stuck cat has to use its basic attack to get free. Bring one move that hits several enemies at once.'},
{id:'junk',act:1,n:'The Junkyard',at:3,open:'junk',about:'Broken glass and sticky creep on the floor.',tip:'Kinder to close fighters than the Sewers. Watch where you step, because glass and creep both hurt.'},
{id:'bone',act:1,n:'The Boneyard',at:4,open:'bone',about:'The hardest stop in Act 1.',tip:'Skeleton cats get back up. Bring cheap attacks so you do not run out of mana.'},
{id:'domain',act:1,n:'The Throbbing Domain',at:5,open:'altar',secret:1,about:'A hidden place made of meat.',tip:'You cannot do much here until you hold all three house boss trophies.'},
{id:'desert',act:2,n:'The Desert',at:0,open:'desert',about:'Every Act 2 run starts here, under a heat wave.',tip:'The heat weakens healing, and cats stop healing by themselves after a fight. Bring water moves or healing items.'},
{id:'bunker',act:2,n:'The Bunker',at:1,open:'bunker',about:'Cultists underground.',tip:'Summoned helpers are great here. They block paths and soak up mind control.'},
{id:'core',act:2,n:'The Core',at:2,open:'core',about:'As hot as it sounds.',tip:'Fire protection is worth a slot.'},
{id:'crater',act:2,n:'The Crater',at:3,open:'crater',about:'Something big landed here.',tip:'Bleed, poison and helpers do a lot of work on this road.'},
{id:'moon',act:2,n:'The Moon',at:4,open:'moon',about:'Low gravity, all the time.',tip:'Spread out. Things here like to grab and shove.'},
{id:'rift',act:2,n:'The Rift',at:5,open:'soahc',secret:1,about:'The rules stop working here.',tip:'Glitched tiles scramble your moves for a turn. Water cleans them.'},
{id:'lab',act:3,n:'The Lab',at:0,open:'lab',about:'Act 3 starts here.',tip:'You may be asked to help build the boss. Skipping a choice hurts the cat that was asked.'},
{id:'ice',act:3,n:'The Ice Age',at:1,open:'ice',about:'Snow that never stops.',tip:'Bring something that cures injuries.'},
{id:'jura',act:3,n:'The Jurassic',at:2,open:'jura',about:'Very old, very large.',tip:'Save your biggest hits for the moment the boss drops its guard.'},
{id:'future',act:3,n:'Das Füture',at:3,open:'future',about:'Robots, and worse.',tip:'Kill small things before they grow.'},
{id:'end',act:3,n:'The End',at:4,open:'end',about:'What is left.',tip:'Moves that hit many targets, or that keep hurting over time, work best.'},
{id:'inf',act:3,n:'The Infinite',at:5,open:'inf',secret:1,about:'The last place.',tip:'Bring your best four.'}];

// t title, s what the sign says, h the fuller answer, a area, house: a fight at your house
const STEPS=[
{id:'home',act:1,t:'Get your first house',s:'Play the opening run and make it home.',h:'It teaches you the basics. Read the quick tips below before your first real run.'},
{id:'alley',act:1,a:'alley',needs:['home'],t:'Clear the Alley',s:'Keep one cat back who can hit from far away. You will be glad at the end.',h:'Pick the four starting collars: Fighter, Hunter, Mage and Tank. After a boss you can go home and keep everything you found. Do that while you are learning.'},
{id:'sewers',act:1,a:'sewers',needs:['alley'],t:'Clear the Sewers',s:'The boss at the end heads for whoever hurt him last.',h:'Spread your attackers out so you choose which way he goes. He dashes when the round ends, so leave that lane empty.'},
{id:'caves',act:1,a:'caves',needs:['sewers'],t:'Clear the Caves',s:'Bring something that hits several enemies at once.',h:'The slime halfway splits when you hurt it, and the last boss calls little spiders. Never hit that boss from behind.'},
{id:'hard',act:1,a:'alley',needs:['caves'],t:'Take the hard road in the Alley',s:'There is now a tougher path through a place you know.',h:'After the halfway point in the Alley, pick the hard path. It has two tough fights with stronger enemies, and better loot. Finishing it opens a new area.'},
{id:'junk',act:1,a:'junk',needs:['hard'],t:'Clear the Junkyard',s:'Two bosses wait at the end. They are not careful around each other.',h:'Get them facing each other, about three tiles apart, and let them trade hits.'},
{id:'bone',act:1,a:'bone',needs:['junk'],t:'Clear the Boneyard',s:'The last boss dodges almost everything. Bring bleed, poison or burn.',h:'You can also fill every tile next to him so he has nowhere to go. Finish him with your weakest hitter, because whoever lands the last hit turns on you.'},
{id:'g1',act:1,house:1,needs:['caves','bone'],t:'Defend your house',s:'Something is coming to your door. Only retired cats can fight it.',h:'Keep four strong retired cats at home. A counter on the house screen tells you when. Win and you get the Throbbing Gristle.'},
{id:'desert',act:2,a:'desert',needs:['caves','bone'],t:'Clear the Desert',s:'It is hot. Cats stop healing on their own between fights.',h:'Bring healing items or water moves, and something to hide behind when the shooting starts.'},
{id:'gristle',act:1,a:'caves',needs:['g1'],t:'Take the Gristle to the Caves',s:'The meaty thing you won belongs in a wall you have seen before.',h:'Equip the Throbbing Gristle, beat the Caves, and use it on the wall of flesh at the end. While you carry it, cats that go down die, so be careful.'},
{id:'g2',act:1,house:1,needs:['g1'],t:'Defend your house again',s:'She is back, about three days later. She has changed.',h:'Her head and body fight on their own now. Take out the head first. You win the Putrid Leech.'},
{id:'leech',act:1,a:'bone',needs:['g2'],t:'Take the Leech to the Boneyard',s:'Your new trophy wants a vein to bite.',h:'Equip the Putrid Leech, beat the Boneyard, and use it on the artery at the end. The cat wearing it cannot level up, so pick one that is already good.'},
{id:'g3',act:1,house:1,needs:['g2'],t:'Defend your house one last time',s:'Third visit. Keep the two halves apart.',h:'Push the body away from the head. If they join up, the whole team gets poisoned and cursed. You win Guillotina’s Head.'},
{id:'altar',act:1,a:'domain',needs:['g3','gristle','leech'],t:'Bring the Head to the altar',s:'This one costs you a cat. Choose which.',h:'Equip Guillotina’s Head, finish the Caves or the Boneyard, enter the Throbbing Domain and go to the Meat Altar. The cat wearing it is gone for good. Every fight on the way is a hard one.'},
{id:'king',act:1,a:'domain',needs:['altar'],t:'Beat the Throbbing King',s:'Follow his orders. Really.',h:'He marks safe tiles each round. Stand on them before the round ends. Each collar you win with earns its own reward.'},
{id:'bunker',act:2,a:'bunker',needs:['desert'],t:'Clear the Bunker',s:'The boss cannot fight alone. Keep his helpers off him.',h:'Freeze, stun or block the cultists before they reach him.'},
{id:'crater',act:2,a:'crater',needs:['desert'],t:'Clear the Crater',s:'Do not stand in front of the big one’s mouth.',h:'Each hit moves the boss one step along a set of four attacks. Bleed, poison and helpers let you do it from a safe place.'},
{id:'core',act:2,a:'core',needs:['bunker'],t:'Clear the Core',s:'Break the candles before you worry about anything else.',h:'Start with the Lucifer and Pentagram candles. What you leave standing makes the second half harder.'},
{id:'moon',act:2,a:'moon',needs:['crater'],t:'Clear the Moon',s:'Make him stop hitting himself. Or don’t.',h:'The big hands can be turned to slap their owner, and that strips his armor.'},
{id:'pyro',act:2,house:1,needs:['core'],t:'Defend your house from the fire',s:'A new visitor, and she burns.',h:'Stay off the edges and off burning tiles. You win the Scalding Orb.'},
{id:'zara',act:2,house:1,needs:['moon'],t:'Defend your house from the stones',s:'A new visitor, and she rolls.',h:'Get off the marked tiles before the round ends. You win the Black Shard.'},
{id:'lab',act:3,a:'lab',needs:['core','moon'],t:'Clear the Lab',s:'Someone you know has a big favor to ask.',h:'Go home afterward and talk to Dr. Beanies. He gives you a time chamber.'},
{id:'orb',act:2,a:'moon',needs:['pyro'],t:'Take the Orb to the Moon',s:'The hot thing you won looks like dinner to somebody.',h:'Equip the Scalding Orb and let the Man in the Moon eat the cat that is wearing it.'},
{id:'shard',act:2,a:'core',needs:['zara'],t:'Power up the Shard, then take it to the Core',s:'It is hungry. Feed it small things.',h:'The Shard starts at 1 power. Each enemy it absorbs with that much health or less adds 1. Junk and poop count too. At 20 it glows. Use it on the Coven at the end of the Core.'},
{id:'kaiju',act:2,house:1,needs:['pyro','zara'],t:'Break up a fight at your house',s:'Two old friends turn up on the same day.',h:'About three days after you beat them both, they fight each other at your house. Put everything into one of them. You get a collar.'},
{id:'open',act:2,needs:['kaiju','orb','shard'],t:'Take the collar where it belongs',s:'The collar opens a door at the end of Act 2.',h:'Pyrophina’s collar goes to the Moon. Zaratana’s goes to the Core. Pick Activate at the obelisk.'},
{id:'soahc',act:2,a:'rift',needs:['open'],t:'Clear the Rift',s:'It has seen every boss you have beaten, and it was taking notes.',h:'It copies old bosses, so use what worked on them. Cats that shoot on other cats’ turns do very well.'},
{id:'chamber',act:3,a:'domain',needs:['lab','king'],t:'Fill the time chamber',s:'It needs a heart. You know a king who has one.',h:'Equip the Cryogenic Time Chamber, go back to the Throbbing Domain and beat the Throbbing King.'},
{id:'repair',act:3,a:'lab',needs:['chamber'],t:'Repair the time machine',s:'Take the full chamber to the end of the Lab.',h:'Clear the Lab with it and pick Repair. You leave for the next area right away, so go in ready.'},
{id:'ice',act:3,a:'ice',needs:['repair'],t:'Clear the Ice Age',s:'Never end a turn next to the big one.',h:'He eats whoever is beside him when his turn starts. Beat his two guards first.'},
{id:'jura',act:3,a:'jura',needs:['ice'],t:'Clear the Jurassic',s:'Take out two legs and wait for the head to drop.',h:'The head is stunned for one full round. Set up your big attacks before that.'},
{id:'future',act:3,a:'future',needs:['jura'],t:'Clear Das Füture',s:'Kill the small ones before they grow up.',h:'When he is almost beaten he sets a bomb. Hide on a tile without the warning mark, or finish him fast.'},
{id:'end',act:3,a:'end',needs:['future'],t:'Clear The End',s:'She cannot move. Her arms can.',h:'Cut the arm at the joint closest to her and everything past it falls off.'},
{id:'c800',act:3,house:1,needs:['future'],t:'Defend your house from the machine',s:'Every time you move, he moves.',h:'Strip his armor, and lead him onto his own grenades. Dr. Beanies gives you the Receiver Antenna afterward.'},
{id:'antenna1',act:3,a:'jura',needs:['c800'],t:'Take the Receiver to the Jurassic',s:'It needs somewhere high up.',h:'Carry the Receiver Antenna through the Jurassic and place it on the volcano at the end.'},
{id:'c1000',act:3,house:1,needs:['antenna1'],t:'Defend your house from the copycat',s:'It turns into one of your cats. Give it a bad one to copy.',h:'Bring a retired cat with no collar and no gear beside three strong ones. Dr. Beanies gives you the Transmitter Antenna afterward.'},
{id:'antenna2',act:3,a:'end',needs:['c1000','end'],t:'Take the Transmitter to The End',s:'Look for something that glows.',h:'Carry the Transmitter Antenna through The End and place it on the glowing orb.'},
{id:'h3',act:3,house:1,needs:['antenna2'],t:'Defend your house from above',s:'Old faces, two at a time.',h:'You fight mini-bosses from the whole game in pairs, then the one in the ship. You win the Signal Amplifier.'},
{id:'amp',act:3,a:'rift',needs:['h3','soahc'],t:'Take the Amplifier to the Rift',s:'One last delivery to somebody you already beat.',h:'Clear the Rift again and put the Signal Amplifier in the body at the end.'},
{id:'inf',act:3,a:'inf',needs:['amp'],t:'Clear the Infinite',s:'This is it. Almost.',h:'Talk to Dr. Beanies when you get home. He gives you the Jar of Radiation.'},
{id:'jar1',act:3,a:'domain',needs:['inf'],t:'Fill the jar with a king’s blood',s:'Back to the meat place with the jar.',h:'Use the Jar of Radiation on the Throbbing King. It becomes the Jar of Radiated Blood.'},
{id:'jar2',act:3,a:'rift',needs:['jar1'],t:'Fill the jar with chaos',s:'One more stop where the rules do not work.',h:'Beat the Rift’s boss and use the jar on it. Then take the Jar of Chaos to Dr. Beanies. He turns it into the Nuke.'},
{id:'last',act:3,a:'inf',needs:['jar2'],t:'Finish the story',s:'Bring the Nuke. Wait for the third form.',h:'Fight through the Infinite again and use the Nuke on the last boss’s third phase.'}];

// at: the step that opens it (none = from the start). k: c close, r far, h heals, t takes hits, s summons or helps
const COLLARS=[
{n:'Fighter',c:'#a5464a',k:'c',d:'Hits hard up close.',s:'+2 Str, +1 Spd, -1 Int',w:'Get behind enemies. That is where it shines.'},
{n:'Hunter',c:'#6f7f3f',k:'r',d:'Shoots from far away.',s:'+3 Dex, +2 Lck, -1 Con, -2 Spd',w:'Slow and fragile. Keep it at the back.'},
{n:'Mage',c:'#5b7f96',k:'r',d:'Fire, ice and lightning from range.',s:'+2 Int, +2 Cha, -1 Con, -1 Str',w:'Pair it with water. Wet enemies always freeze.'},
{n:'Tank',c:'#8a6a4e',k:'ct',d:'Takes the hits and shoves things around.',s:'+4 Con, -1 Int, -1 Dex',w:'Its basic attack pushes. Use that near hazards.'},
{n:'Cleric',at:'alley',c:'#e9e2cf',k:'h',d:'The only real healer.',s:'+2 Cha, +2 Con, -1 Dex, -1 Spd',w:'Its basic attack works on friends as well as enemies.'},
{n:'Thief',at:'sewers',c:'#7a5a86',k:'c',d:'Fastest cat there is, and it steals coins.',s:'+4 Spd, +1 Lck, -1 Str, -1 Con',w:'Hit from behind, then get away.'},
{n:'Necromancer',at:'bone',c:'#4f5d52',k:'rs',d:'Drains health and raises the dead.',s:'',w:'Lasts a long time without a healer.'},
{n:'Tinkerer',at:'bunker',c:'#b0703a',k:'rs',d:'Builds bots and makes its own weapons.',s:'',w:'Save up its Tech before you craft.'},
{n:'Butcher',at:'core',c:'#7d3034',k:'ct',d:'Big, slow and very strong.',s:'+3 Con, +2 Str, -2 Spd',w:'Hook enemies to it instead of walking to them.'},
{n:'Druid',at:'crater',c:'#5d7034',k:'hs',d:'Fights with animal friends.',s:'+3 Cha, +1 Lck, -2 Con',w:'Its crow comes back at the start of every fight.'},
{n:'Psychic',at:'moon',c:'#c98f98',k:'r',d:'Moves enemies wherever you want them.',s:'',w:'Starts each fight with extra mana. Throw things into hazards.'},
{n:'Monk',at:'lab',c:'#c9a24a',k:'c',d:'Attacks twice every turn.',s:'',w:'Great with anything that triggers on each hit.'},
{n:'Jester',at:'soahc',c:'#8fa3a0',k:'crhts',d:'Can learn a bit of everything.',s:'No changes',w:'You get an extra reroll when it levels up.'}];

// who takes which cats. at: step that brings them in. trait: key in TRAITS. goals: running total and reward
// which areas Butch wants next, one entry per box he gives
const BUTCH_AREA=[[],['sewers','junk'],['caves','bone'],['bunker','crater'],['core','moon'],['ice','future'],['jura','end'],['inf']];
const PEOPLE=[
{id:'tink',n:'Tink',at:'alley',trait:'new',want:'Kittens born today',goals:[[1,'the Fancy Bow'],[11,'true stats'],[21,'the family tree'],[31,'who likes whom'],[41,'marks for cat names'],[51,'how aggressive a cat is'],[61,'friends and enemies']],after:[10,'25 coins']},
{id:'frank',n:'Frank',at:'alley',trait:'run',want:'Cats that finished a run',goals:[[1,'an extra room'],[26,'another room and a bigger attic'],[76,'two rooms, one still boarded up'],[176,'the boarded room']],after:[10,'a random parasite']},
{id:'butch',n:'Butch',at:'alley',trait:'far',want:'Cats that cleared the area he names',goals:[[1,'a 4 by 4 item box'],[11,'a 5 by 5 item box'],[21,'a 6 by 6 item box'],[36,'a 7 by 7 item box'],[51,'an 8 by 8 item box'],[71,'a 9 by 9 item box'],[91,'a 10 by 10 item box']],after:[10,'one more item slot']},
{id:'tracy',n:'Tracy',at:'sewers',trait:'old',want:'Cats aged 5 or older',goals:[[1,'a food box (140 food)'],[11,'a Blank Collar'],[21,'a food box (180 food)'],[31,'an idol'],[41,'a food box (220 food)'],[51,'a Blank Collar'],[61,'a food box (260 food)'],[71,'an idol'],[81,'a food box (300 food)'],[91,'a Blank Collar'],[101,'a food box (340 food)'],[111,'an idol'],[121,'a food box (380 food)'],[131,'an idol'],[141,'a food box (420 food)'],[151,'an idol'],[161,'a food box (460 food)'],[171,'an idol'],[181,'a food box (500 food)'],[191,'an idol']],after:[10,'a rare item at a quarter of the price']},
{id:'jack',n:'Baby Jack',at:'caves',early:1,trait:'hurt',want:'Injured cats',goals:[[1,'3 things in his shop'],[11,'4 things in his shop'],[31,'5 things in his shop'],[61,'6 things in his shop']],after:[10,'better odds of rare furniture']},
{id:'doc',n:'Dr. Beanies',at:['caves','bone'],trait:'mut',want:'Mutations, defects, disorders, parasites',goals:[],after:[5,'a side quest']}];
const TRAITS=[['new','Born today'],['run','Finished a run'],['old','Age 5 or older'],['hurt','Has an injury'],['mut','Mutated, defect or parasite'],['far','Cleared an area']];

const TIPS=[
['Go home early','You can head home after a boss and keep your food, coins and items. If the team is wiped out, you lose almost all of it.'],
['Three can beat four','Only one cat levels up after each fight, lowest level first. A smaller team grows faster, but it is riskier.'],
['Hit from behind','Attacks from the back do more. Move first, then swing.'],
['Stand in tall grass','About half of all hits miss you there.'],
['Finished cats retire','A cat that gets home cannot go on another run. Breed it, send it to someone in town, or keep it to guard the house.'],
['Clean up poop','Every pile makes the room less comfortable. Uncomfortable cats fight instead of having kittens.'],
['Keep room for four','More than four cats in one room makes everyone grumpier.'],
['Strays show up daily','If you run low, new cats come to you. You are never stuck.'],
['Cast as much as you like','You can cast as many as you can pay for in one turn. Save mana for the turn that matters.']];
const STATS=['Str','Dex','Con','Int','Spd','Cha','Lck'];
