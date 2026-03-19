import {ItemId} from './items-list'
import * as P from './gen/type-pokemon-ids'
import * as Pk from './gen/type-pokemon'
import { BadgeId, PokemonId } from './pokemon/types'
import { CATCH_CHARM_RBY, CATCH_CHARM_RSE, CATCH_CHARM_DPPT, CATCH_CHARM_BW, CATCH_CHARM_XY, CATCH_CHARM_SM, CATCH_CHARM_SWSH, CATCH_CHARM_SV } from './quests'
import { Potw } from './badge2'
import { Pokemon } from './badge3'

export type PwtTrainer =
  // Kanto
  //   > Gym Leaders
  'Brock' | 'Misty' | 'Lt. Surge' | 'Erika' | 'Sabrina' | 'Koga' | 'Blaine' |
  'Giovanni' |
  //   > Elite Four
  'Lorelei' | 'Bruno' | 'Agatha' | 'Lance' |
  //   > Rival
  'Blue' | 'Trace' | 'Green' |
  //   > Hero
  'Red' | 'Yellow' |
  //   > Ace Trainer
  'Professor Oak' |
  //   > Rising Trainer
  // Johto
  //   > Rocket
  'TRGrass' | 'TRFire' | 'TRWater' | 'TRFighting' |
  'TRFlying' | 'TRElectric' | 'TRGround' | 'TRGhost' |
  'TRNormal' | 'TRBug' | 'TRPoison' | 'TRPsychic'|
  'TRRock' | 'TRIce' | 'TRDark' | 'TRSteel' |
  'TRFairy' | 'TRDragon' |
  // 'Archer' | 'Ariana' | 'Petrel' | 'Proton' |
  //   > Gym Leaders
  'Falkner' | 'Bugsy' | 'Whitney' | 'Morty' |
  'Chuck' | 'Jasmine' | 'Pryce' | 'Clair' |
  'Karen' | 'Will' | 'Eusine' |
  'Gold' | 'Silver' | 'Crystal' |
  'YoungsterJoey' |
  // ...
  'Roxanne' | 'Brawly' | 'Wattson' | 'Flannery' |
  'Norman' | 'Winona' | 'Tate and Liza' | 'Wallace' | 'Juan' |
  'Wally' | 'Ruby' | 'Sapphire' | 'Emerald' |
  'Sidney' | 'Phoebe' | 'Glacia' | 'Drake' |
  'Steven' | 'Tabitha' | 'Courtney' | 'Maxie' | 'Matt' | 'Shelly' | 'Archie' |
  'Zinnia' | 'Gabby and Ty' | 'Greta' | 'Tucker' | 'Noland' | 'Spenser' |
  'Lucy' | 'Brandon' | 'Anabel' |
  /*  'Team Cipher' | 'Team Snagem' ...
  */
  'Roark' | 'Gardenia' | 'Maylene' | 'Crasher Wake' |
  'Fantina' | 'Byron' | 'Candice' | 'Volkner' |
  'Aaron' | 'Bertha' | 'Flint' | 'Lucian' | 'Cynthia' |
  'Argenta' | 'Dahlia' | 'Darach' | 'Palmer' | 'Thorton' |
  'Looker' |
  'Diamond' | 'Pearl' | 'Platinum' |
  'Cheryl' | 'Riley' | 'Buck' | 'Mira' | 'Marley' |
  'Mars' | 'Jupiter' | 'Saturn' | 'Cyrus' |
  // Unova
  'Cilan' | 'Chili' | 'Cress' | 'Lenora' |
  'Burgh' | 'Elesa' | 'Clay' | 'Skyla' |
  'Brycen' | 'Drayden' | 'Iris' |
  'Cheren' | 'Roxie' | 'Marlon' |
  'Shauntal' | 'Marshal' | 'Grimsley' | 'Alder' |
  'Black' | 'White' | 'Blake' | 'Whitley' |
  'N' | 'Ghetsis' | 'Colress' | 'Hugh' | 'Bianca' |
  'Ingo' | 'Emmet' | 'Zinzolin' |
  // Kalos
  'Viola' | 'Grant' | 'Korrina' | 'Ramos' |
  'Clemont' | 'Valerie' | 'Olympia' | 'Wulfric' |
  'Malva' | 'Wikstrom' | 'Drasna' | 'Siebold' | 'Diantha' |
  'Shauna' | 'Tierno' | 'Trevor' |
  'Lysandre' | 'Aliana' | 'Bryony' | 'Celosia' | 'Mable' | 'Xerosic' |
  'Emma' | 'AZ' | 'X' | 'Y' | 'Sycamore' |
  // Alola
  'Sun' | 'Moon' | 'Hau' | 'Kukui' | 'Gladion' |
  'Ilima' | 'Lana' | 'Kiawe' | 'Mallow' |
  'Sophocles' | 'Acerola' | 'Mina' |
  'Hala' | 'Olivia' | 'Nanu' | 'Hapu' | 'Kahili' |
  'Guzma' | 'Plumeria' | 'Lusamine' | 'Faba' |
  'Sina' | 'Dexio' | 'Ryuki' | 'Molayne' | 'Tristan' |
  // Galar
  'Sword' | 'Shield' | 'Sordward' | 'Shieldbert' |
  'Milo' | 'Nessa' | 'Kabu' | 'Bea' | 'Allister' |
  'Opal' | 'Gordie' | 'Melony' | 'Piers' | 'Raihan' |
  'Hop' | 'Leon' | 'Chairman Rose' | 'Oleana' | 'Marnie' |
  'Klara' | 'Avery' | 'Mustard' | 'Peony' | 'Bede' |
  // Paldea
  'Penny' | 'Arven' | 'Nemona' |
  'Katy' | 'Brassius' | 'Iono' | 'Kofu' | 'Larry' |
  'Ryme' | 'Tulip' | 'Grusha' |
  'Rika' | 'Poppy' | 'Hassel' | 'Geeta' |
  'Amarys' | 'Crispin' | 'Drayton' | 'Lacey' |
  'Kieran' | 'Carmine' | 'Cyrano' | 'Clavell' |
  'Scarlet' | 'Violet' |
  'Giacomo' | 'Mela' | 'Atticus' | 'Ortega' | 'Eri' |
  // Hisui
  'Adaman' | 'Mai' | 'Arezu' | 'Melli' | 'Sabi' |
  'Irida' | 'Lian' | 'Gaeric' |
  'Akari' | 'Kamado' | 'Volo' |
  // // 'Clover' | 'Coin' | 'Charm' (not enough pkmn)
  // Lumiose
  'Zach' | 'Yvon' | 'Xavi' | 'Rintaro' | 'Vinnie' |
  'Tarragon' | 'Canari' | 'Gwynn' | 'Ivor' | 'Philippe' | 'Corbeau' |
  'Lebanne' | 'Jacinthe'// | 'Griselle' | 'Grisham' |
  // 'Taunie' | 'Lida' | 'Naveen'

export type PwtTrainerClass = 'VILLAIN' | 'GYM_LEADER' | 'ELITE_FOUR' |
  'RIVAL' | 'ACE_TRAINER' | 'RISING_TRAINER' | 'HERO' | 'ELITE_VILLAIN' |
  'KANTO' | 'JOHTO' | 'HOENN' | 'SINNOH' | 'UNOVA' | 'KALOS' | 'ALOLA' |
  'GALAR' | 'HISUI' | 'PALDEA' | 'LUMIOSE' |
  'ANIME' | 'ORRE' | 'SEVII' | 'CINEMA' |
  'MANGA'

export const defaultPrizes: ItemId[] = [
  'stardust', 'tinymushroom', 'expcandym', 'nugget', 'pearl',
  'prettywing', 'redshard', 'yellowshard', 'blueshard', 'greenshard',
  'heartscale', 'reliccopper', 'tinybambooshoot',
]

/**
 * When you add a new trainer, you need to generate new PokeGear IDs
*/

export interface PwtDialog {
  intro: string
  victory: string
  defeat: string
}

export interface PwtSelection {
  trainerClass: PwtTrainerClass[]
  requirement?: string /** Hidden Item ID */
}

/** For testing. */
const skipPokegear = true

interface PwtBattle {
  // All possible Pokémon. Party is pulled randomly.
  allPokemon: {
    species: PokemonId
    heldItem?: ItemId
  }[]
  prizes: {
    pokegearId?: string[]
    skipPokegear?: boolean
    item?: ItemId[]
    shadowPokemon?: BadgeId[]
  }
}

type TPwtDialog = {
  [name in PwtTrainer]: PwtDialog
}

export const PwtDialogs: TPwtDialog = {
  Brock: {
    intro: "Are you ready to rock?",
    victory: "Looks like you need a bit more polish.",
    defeat: "I think I've tumbled a bit."
  },
  Misty: {
    intro: 'I am excited to see you shine with your partner.',
    victory: 'You need a bit more practice.',
    defeat: "Such a victory! I'm sinking.",
  },
  'Lt. Surge': {
    intro: 'Are you ready for an electrifying match?',
    victory: 'You need a power up!',
    defeat: "I'm shocked by your power."
  },
  'Erika': {
    intro: 'I hope you are ready for a great fight.',
    victory: "Looks like there's some pollen in your eyes.",
    defeat: "You've really bloomed throughout this fight.",
  },
  'Sabrina': {
    intro: "I can sense you're nervous about this match.",
    victory: "Your mind is full of anxiety.",
    defeat: "You managed to outwit me!",
  },
  'Koga': {
    intro: 'This fight will be over in the blink of an eye.',
    victory: "Not surprising.",
    defeat: "I suppose you have demonstrated your worth."
  },
  'Blaine': {
    intro: "Are you ready for a boiling match?",
    victory: "Wow you're hot-headed!",
    defeat: "I'm all burned out."
  },
  'Giovanni': {
    intro: "Do you think you have a clue who you're fighting?",
    victory: 'Game, set, match.',
    defeat: 'I remember losing like this once. It was a life-changing moment.',
  },
  'Lorelei': {
    intro: 'I know everything I need to defeat you.',
    victory: 'Your skills were inadequate',
    defeat: "I'm chilled!"
  },
  'Bruno': {
    intro: 'Are you ready for the fight of your life?',
    victory: 'Your moves lack disclipline.',
    defeat: 'Your moves are very discliplined!',
  },
  'Agatha': {
    intro: 'Hehehe are you ready for the battle of your life?',
    victory: 'Your moves lack soul.',
    defeat: "This battle is haunting!",
  },
  'Lance': {
    intro: 'Welcome to this match. Best of luck!',
    victory: 'Now you see why I\'m the champion.',
    defeat: 'Only a few trainers have defeated me. Good job!',
  },
  Blue: {
    intro: 'This is going to be a lot of fun.',
    victory: 'Ha! Smell ya later.',
    defeat: "Well, well. Seems like I've been bested.",
  },
  Trace: {
    intro: "Hey, let's have fun today.",
    victory: 'Wow that was fun. Good game.',
    defeat: 'Ah, well. I will try better next time.',
  },
  Green: {
    intro: 'I must win this match.',
    victory: 'Phew, that was closer than I thought.',
    defeat: "I cannot believe I've lost.",
  },
  Red: {
    intro: '...',
    victory: '...',
    defeat: '..?!',
  },
  Yellow: {
    intro: "Hey there!",
    victory: "Wow that was a fun match.",
    defeat: "Wow you did a great job!"
  },
  'Professor Oak': {
    intro: "I'm excited to test your progress.",
    victory: "Ah you did fine. I can help you with more training.",
    defeat: "You have exceeded my expectations!",
  },
  TRGrass: {
    intro: 'Are you ready to be mowed down?',
    victory: 'Team Rocket is ready to bloom',
    defeat: 'No fair! I got pollen in my eye!'
  },
  TRFire: {
    intro: "You won't win, I'm all fired up.",
    victory: "Team Rocket is firing on all cylinders!",
    defeat: 'My fiery spirit has been extinguished',
  },
  TRWater: {
    intro: 'Team Rocket is flooding the World Tournament!',
    victory: "If you can't handle the water stay out of the ocean!",
    defeat: "I lost? I'm tearing up."
  },
  TRFighting: {
    intro: 'Team Rocket is ready to fight! Are you?',
    victory: "I hope you enjoyed that pummeling.",
    defeat: "Ouch. I feel like I got sandbagged."
  },
  TRFlying: {
    intro: "Team Rocket is soaring to new heights!",
    victory: "Bird is the word.",
    defeat: "I'm crashing hard right now.",
  },
  TRElectric: {
    intro: "You'll be shocked by how quickly you lose.",
    victory: "An electrifying battle!",
    defeat: "I'm shocked by how quickly I lost...",
  },
  TRGround: {
    intro: "You're going to be buried.",
    victory: "You were ground up...",
    defeat: "Not fair! I got sand in my eyes!",
  },
  TRGhost: {
    intro: "Hearing voices in the shadows?",
    victory: "I'm going to haunt you.",
    defeat: "I got ghosted by my battle strategy.",
  },
  TRNormal: {
    intro: "Normal doesn't mean weak.",
    victory: "Normie victory!",
    defeat: "I guess I need to find a new hobby..."
  },
  TRBug: {
    intro: "I'm going to make you squirm.",
    victory: "Creeped out yet?",
    defeat: "You're really pestering me."
  },
  TRPoison: {
    intro: "I have a toxic personality.",
    victory: "I'm full of venom.",
    defeat: "This battle was so toxic."
  },
  TRPsychic: {
    intro: "I am going to use my unseen power.",
    victory: "I have blown your mind.",
    defeat: "My mind is blown!"
  },
  TRRock: {
    intro: 'Team Rocket is ready to rock.',
    victory: "Imma roll on out of here.",
    defeat: "My winning spirit was eroded..."
  },
  TRIce: {
    intro: "You'll freeze in your tracks.",
    victory: "Team Rocket is chill.",
    defeat: "I need to chill out.",
  },
  TRDark: {
    intro: "Mwahaha",
    victory: "Mwahaha!",
    defeat: "But... but...",
  },
  TRSteel: {
    intro: "Steel yourself for a battle!",
    victory: "You really melted down last minute.",
    defeat: "I melted down last minute.",
  },
  TRFairy: {
    intro: "I have some really cute Pokémon!",
    victory: "Cute and strong go together!",
    defeat: "I didn't know my Pokémon were cute but weak..."
  },
  TRDragon: {
    intro: "Roar! Brace yourself.",
    victory: "My draconic energy overwhelmed you.",
    defeat: "I've been frozen in my tracks.",
  },
  Falkner: {
    intro: 'Are you ready for a sky-high fight?',
    victory: 'Bird is the word.',
    defeat: "I feel like I can't get off the ground.",
  },
  Bugsy: {
    intro: "OKAY! Let's get into a fight!",
    victory: "You spun out of control.",
    defeat: "Your attacks really pestered me.",
  },
  Whitney: {
    intro: 'I hope you have a fun battle!',
    victory: 'Whoops looks like you got moo-ed down.',
    defeat: 'Aww not fair!',
  },
  Morty: {
    intro: 'I foresee an easy win for me.',
    victory: 'The future was already decided.',
    defeat: "I did not see this outcome.",
  },
  Chuck: {
    intro: "I'm ready for a brawl.",
    victory: "You got pinned down.",
    defeat: "1... 2... 3... I'm done."
  },
  Jasmine: {
    intro: "Steel yourself for a tough fight.",
    victory: "Seems like you need to work on your metal.",
    defeat: "You did so well my heart is melting.",
  },
  Pryce: {
    intro: "You won't win. I'm as patient as a glacier.",
    victory: "You need to think long-term.",
    defeat: "You've warmed my heart.",
  },
  Clair: {
    intro: "I have trained with the best. You have no chance.",
    victory: "The power of dragons knows no bounds.",
    defeat: "I'm left overwhelmed.",
  },
  Karen: {
    intro: "I will battle with my favorites.",
    victory: "Power is not enough in battle.",
    defeat: "You battled with a lot of heart.",
  },
  Will: {
    intro: "I foresee a good future for me.",
    victory: "Your willpower was not enough",
    defeat: "Your willpower was impressive",
  },
  Gold: {
    intro: "Alright, let's battle!",
    victory: "Haha that was fun.",
    defeat: "What? I lost?",
  },
  Silver: {
    intro: "You think you can defeat me?",
    victory: "Your loss was pathetic.",
    defeat: "I failed..."
  },
  Crystal: {
    intro: "Here's a bunch of Pokémon I've caught.",
    victory: "Haha my Pokémon did so well.",
    defeat: "Your battling skills were great."
  },
  Eusine: {
    intro: "My journey has led me to this fight.",
    victory: "I imagine Suicune will be impressed.",
    defeat: "Suicune! I'm sorry!"
  },
  YoungsterJoey: {
    intro: "Battle against my strong Pokémon!",
    victory: "Haha my Rattata are in the top 1 percent!",
    defeat: "But my Pokémon were trained so well!"
  },
  Roxanne: {
    intro: "It's time for a hardcore battle.",
    victory: "You got knocked out, stone-cold.",
    defeat: "I suddenly feel weathered.",
  },
  Brawly: {
    intro: "Are you ready for a fight?",
    victory: "You were smacked by a big wave.",
    defeat: "That wave was too big for me.",
  },
  Wattson: {
    intro: "I'm ready for a dynamic match.",
    victory: "I'm all charged up now.",
    defeat: "I was discharged.",
  },
  Flannery: {
    intro: "I've got a fiery passion!",
    victory: "You were turned into ash!",
    defeat: "I need to rest in a hot spring..."
  },
  Norman: {
    intro: "I am ready to take you on!",
    victory: "Your battling skills were inadequate!",
    defeat: "You performed above average."
  },
  Winona: {
    intro: "You'll come crashing down.",
    victory: "Your mind is lost in the clouds.",
    defeat: "I need to land and take a break."
  },
  'Tate and Liza': {
    intro: "We will defeat you.",
    victory: "Teamwork makes the dream work!",
    defeat: "You managed to outnumber us..."
  },
  Juan: {
    intro: 'Hello, I hope you are ready.',
    victory: "You must make your Pokémon shine!",
    defeat: "You've done very well!"
  },
  Wallace: {
    intro: 'Are you ready for a dazzling battle?',
    victory: 'Your moves were not beautiful.',
    defeat: 'You outshined me!',
  },
  Wally: {
    intro: "Don't go easy on me just 'cause I'm sick.",
    victory: "You can do better than that!",
    defeat: "Congrats, you fought well."
  },
  Ruby: {
    intro: "This isn't a contest but I can still beat you.",
    victory: "I won cause my Pokémon are tough.",
    defeat: "I lost cause my Pokémon are too cute to fight."
  },
  Sapphire: {
    intro: "I defeated the gym leaders and I'll defeat you.",
    victory: "Just another victory for me.",
    defeat: "What? I lost?!"
  },
  Emerald: {
    intro: "I love Pokémon battles!",
    victory: "I love winning!",
    defeat: "I love battles but hate losing!",
  },
  Sidney: {
    intro: "Yo, I'm looking forward to this fight.",
    victory: "You need to embrace the darkness.",
    defeat: "I lost. Feeling dark right now..."
  },
  Phoebe: {
    intro: 'You have a strong aura around you.',
    victory: 'You need to get in touch with your aura.',
    defeat: 'Your aura is very impressive.'
  },
  Glacia: {
    intro: 'Are you ready for a cool fight?',
    victory: 'You froze in place!',
    defeat: "Your Pokémon fought so well."
  },
  Drake: {
    intro: 'Arr you ready for a fight?',
    victory: 'A victory for me and my crew.',
    defeat: "You have outmatched me. Impressive."
  },
  Steven: {
    intro: "Are you ready to rock?",
    victory: 'Perhaps try using stones to evolve your Pokémon.',
    defeat: "I'm shook."
  },
  Tabitha: {
    intro: 'Team Magma rules!',
    victory: 'Yay!',
    defeat: "I can't believe you!"
  },
  Courtney: {
    intro: 'Do you want to join Team Magma?',
    victory: 'If you join, you can become stronger.',
    defeat: "You're already too strong for us."
  },
  Maxie: {
    intro: "I have calculated the outcomes of this match.",
    victory: "All according to plan.",
    defeat: "My numbers must be off."
  },
  Matt: {
    intro: "You are no match for Team Aqua!",
    victory: "You're sunk!",
    defeat: "Oh no!"
  },
  Shelly: {
    intro: "Yo, I'm going to teach you a lesson.",
    victory: "Hit the books kiddo",
    defeat: "I just got schooled...",
  },
  Archie: {
    intro: "I swam the seven seas. I won't lose to you.",
    victory: "Team Aqua bows to no one.",
    defeat: "How can this be?"
  },
  Zinnia: {
    intro: "I cannot let my ancestors down.",
    victory: "I take this victory with pride.",
    defeat: "No! I'm sorry I lost!"
  },
  'Gabby and Ty': {
    intro: "We're ready for your close-up.",
    victory: "Our victory won't look good on broadcast.",
    defeat: "Wow we got your victory in slo-mo."
  },
  Greta: {
    intro: "Ha let's fight.",
    victory: 'I know you can do better.',
    defeat: 'Well done.'
  },
  Tucker: {
    intro: "I'm looking forward to this.",
    victory: 'Well, that was fun.',
    defeat: 'I lost, but I had fun.',
  },
  Noland: {
    intro: "I'm picking my favorites.",
    victory: 'Turns out my favorites are great.',
    defeat: 'Looks like I need new favorites.'
  },
  Spenser: {
    intro: 'Are you ready for a fabulous battle?',
    victory: 'Your fighting lacks style.',
    defeat: 'You fought fabulously.'
  },
  Lucy: {
    intro: 'Are you feeling lucky?',
    victory: 'Seems like bad luck.',
    defeat: 'Good luck.'
  },
  Brandon: {
    intro: 'I expect I will win.',
    victory: 'Your loss was expected.',
    defeat: "I'm pleasantly surprised.",
  },
  Anabel: {
    intro: "I'm Anabel, reporting for this match.",
    victory: "I won, doing my duty.",
    defeat: "I didn't do my duty.",
  },
  Roark: {
    intro: "I am ready to rock.",
    victory: "You didn't rock.",
    defeat: "You fought well.",
  },
  Gardenia: {
    intro: "You'll be uprooted.",
    victory: "You got cut down.",
    defeat: "You really blossomed.",
  },
  Maylene: {
    intro: "I will fight with honor.",
    victory: "You need to focus.",
    defeat: "You fought well.",
  },
  'Crasher Wake': {
    intro: "I'm ready to charge.",
    victory: "You got wiped out.",
    defeat: "I crashed out.",
  },
  Fantina: {
    intro: "Show me your Pokémon's moves.",
    victory: "Your Pokémon were spooked.",
    defeat: "You have impressive Pokémon.",
  },
  Byron: {
    intro: "Steel yourself for a tough fight.",
    victory: "You couldn't handle my metal.",
    defeat: "My will was broken.",
  },
  Candice: {
    intro: "I'm all fired up.",
    victory: "Can't handle the cold?",
    defeat: "I need to chill out.",
  },
  Volkner: {
    intro: "Can you show me a good battle?",
    victory: "You made me smile.",
    defeat: "You showed me up.",
  },
  Aaron: {
    intro: "Do you like creepy things?",
    victory: "You got bugged out.",
    defeat: "My bugs are all scattered.",
  },
  Bertha: {
    intro: "I am as sturdy as the earth itself.",
    victory: "Slow and steady wins.",
    defeat: "I'm feeling tremors.",
  },
  Flint: {
    intro: "Can you handle the heat?",
    victory: "You got burned",
    defeat: "I'm all burned out.",
  },
  Lucian: {
    intro: "I meditated and am focused on winning.",
    victory: "You seemed out of focus.",
    defeat: "I need to meditate more.",
  },
  Cynthia: {
    intro: "Are you prepared for a fight?",
    victory: "You fought well, but it wasn't enough.",
    defeat: "I can't believe I lost.",
  },
  Argenta: {
    intro: "Time for a battle!",
    victory: "Congrats to me.",
    defeat: "Congrats to you.",
  },
  Dahlia: {
    intro: "I don't care who wins.",
    victory: "Que sera sera.",
    defeat: "Que sera sera.",
  },
  Darach: {
    intro: "I will fight for my lady.",
    victory: "This victory is for you, my lady.",
    defeat: "I am sorry, my lady.",
  },
  Palmer: {
    intro: "I've got the home field advantage.",
    victory: "You remind me of my kid.",
    defeat: "You remind me of my kid.",
  },
  Thorton: {
    intro: "I have calculated the odds of winning.",
    victory: "The math always works.",
    defeat: "You beat the odds this time.",
  },
  Looker: {
    intro: "I am a member of the international police.",
    victory: "My Pokémon are my partners.",
    defeat: "My Pokémon need more training.",
  },
  Diamond: {
    intro: "A fight? I just ate a big meal.",
    victory: "I win the most on a full stomach.",
    defeat: "I need a snack.",
  },
  Pearl: {
    intro: "I'M READY TO BEAT YOU.",
    victory: "I BEAT YOU. TIME TO COLLECT MY WINNINGS.",
    defeat: "YOU BEAT ME? I NEED TO FINE YOU.",
  },
  Platinum: {
    intro: "I'm determined to win.",
    victory: "My Pokémon earned this victory.",
    defeat: "Oh dear. Well, you did a good job.",
  },
  Cheryl: {
    intro: "I'm here for a fun time.",
    victory: "Oh wow, I had fun.",
    defeat: "I lost but had a fun time.",
  },
  Riley: {
    intro: "I work with my Pokémon's aura.",
    victory: "You need to learn to harness your aura.",
    defeat: "Your aura is strong.",
  },
  Buck: {
    intro: "I am tough to beat.",
    victory: "I work hard.",
    defeat: "You worked harder than me.",
  },
  Mira: {
    intro: "Okay, let's battle.",
    victory: "My Pokémon fought well.",
    defeat: "Your Pokémon fought well.",
  },
  Marley: {
    intro: "A battle. Ready?",
    victory: "Ha I beat you.",
    defeat: "Ouch, you beat me.",
  },
  Mars: {
    intro: "I am working for all of Team Galactic.",
    victory: "This is one more victory for the boss.",
    defeat: "I'm sorry Cyrus. I failed.",
  },
  Jupiter: {
    intro: "I am working for all of Team Galactic.",
    victory: "This is one more victory for the boss.",
    defeat: "I'm sorry Cyrus. I failed.",
  },
  Saturn: {
    intro: "I am working for all of Team Galactic.",
    victory: "This is one more victory for the boss.",
    defeat: "I'm sorry Cyrus. I failed.",
  },
  Cyrus: {
    intro: "I dream of a world without the need for emotion.",
    victory: "You got too emotional. That is why you lost.",
    defeat: "You fought with great emotion, yet you won.",
  },
  Cilan: {
    intro: "How strong are your Pokémon? It's tasting time.",
    victory: "Needs more flavor.",
    defeat: "I feel like I got burned."
  },
  Chili: {
    intro: "How strong are your Pokémon? I am fired up.",
    victory: "Needs more flavor.",
    defeat: "I feel like I got burned."
  },
  Cress: {
    intro: "How strong are your Pokémon? Let's fight.",
    victory: "Needs more flavor.",
    defeat: "I feel like I got burned."
  },
  Lenora: {
    intro: "My research suggests I will win.",
    victory: "You need to learn more about Pokémon.",
    defeat: "You taught me something."
  },
  Burgh: {
    intro: "Let's make a masterpiece.",
    victory: "I was personally quite stunning.",
    defeat: "Your Pokémon moved artfully."
  },
  Elesa: {
    intro: "Let's put on a show.",
    victory: "You couldn't handle my power.",
    defeat: "I fizzled out."
  },
  Clay: {
    intro: "I have a few minutes before my next meeting.",
    victory: "Onto the next project.",
    defeat: "I think this battle should have been an email."
  },
  Skyla: {
    intro: "Where will you take your Pokémon.",
    victory: "Your head was in the clouds.",
    defeat: "My head was in the clouds."
  },
  Brycen: {
    intro: "To battle or not to battle...",
    victory: "You froze and I cut.",
    defeat: "You melted my heart."
  },
  Drayden: {
    intro: "It is time to test your skills.",
    victory: "Your Pokémon need to be led.",
    defeat: "I need to become a better leader."
  },
  Iris: {
    intro: "My Dragon-type Pokémon are unbeatable.",
    victory: "My Pokémon are the best.",
    defeat: "You did well."
  },
  Cheren: {
    intro: "Are you ready?",
    victory: "That was a fun match.",
    defeat: "You remind me of an old rival."
  },
  Roxie: {
    intro: "Are you ready for a rockin' match?",
    victory: "YEEEAAAHHH.",
    defeat: "Well, my loss just ruined the vibe",
  },
  Marlon: {
    intro: "The weather is perfect for a battle.",
    victory: "I had the high tide.",
    defeat: "You had the high tide."
  },
  Shauntal: {
    intro: "My fanfic says I won this match.",
    victory: "This battle will inspire my next fanfic.",
    defeat: "I need to do some rewrites."
  },
  Marshal: {
    intro: "I've been up since 6am to prepare for this match.",
    victory: "Discipline leads to victory.",
    defeat: "Maybe I need to train even harder."
  },
  Grimsley: {
    intro: "Odds are good I win.",
    victory: "The odds were in my favor.",
    defeat: "Ah, sometimes you lose. That's the way things go."
  },
  Alder: {
    intro: "It's been a while since I've had a battle.",
    victory: "Guess I won, like riding a bicycle.",
    defeat: "I guess my Pokémon were out of their prime too."
  },
  Black: {
    intro: "My dream is to defeat you and become the champion.",
    victory: "I'm one more battle towards my dream.",
    defeat: "This feels like a nightmare."
  },
  White: {
    intro: "Look at how talented my Pokémon are.",
    victory: "Aren't they great?",
    defeat: "Your Pokémon are talented too."
  },
  Blake: {
    intro: "I am here to look for criminals.",
    victory: "I am impressed.",
    defeat: "I am going to remain silent."
  },
  Whitley: {
    intro: "I hope your Pokémon feel free.",
    victory: "You would never be able to defeat N.",
    defeat: "Your Pokémon seem happy to fight alongside you."
  },
  N: {
    intro: "Are you friends with your Pokémon?",
    victory: "Your Pokémon seem unhappy to be with you.",
    defeat: "Your Pokémon say they are happy to be with you."
  },
  Ghetsis: {
    intro: "I will liberate your Pokémon.",
    victory: "You must release your Pokémon.",
    defeat: "Garrghh!"
  },
  Colress: {
    intro: "I have worked to enhance my Pokémon's strength.",
    victory: "Perhaps you would be interested in my inventions.",
    defeat: "This battle has given me good data."
  },
  Hugh: {
    intro: "I will defeat you and then Team Plasma.",
    victory: "Look out Team Plasma, you're next.",
    defeat: "I need to train harder."
  },
  Bianca: {
    intro: "I'm sure Professor Juniper is rooting for me.",
    victory: "I had a fun time battling.",
    defeat: "You did well. I sure had fun."
  },
  Ingo: {
    intro: "I'm going to defeat you express-style.",
    victory: "Stand clear of the closing doors.",
    defeat: "Look at that strange light. I'm heading towards it.",
  },
  Emmet: {
    intro: "I'm going to enjoy defeating you, slow like a local train.",
    victory: "Stand clear of the closing doors.",
    defeat: "Brother, I could use your support now. Where are you?"
  },
  Zinzolin: {
    intro: 'Can you defeat me if you lack the faith?',
    victory: 'You need more faith in victory, but ah you are too young to understand.',
    defeat: 'You have a wisdom beyond your age.',
  },
  Viola: {
    intro: 'This battle is going to make a nice photo.',
    victory: "Yeah this is going on the 'gram.",
    defeat: 'I hope I can photograph your future wins.',
  },
  Grant: {
    intro: "Mountains are built up over millions of years. I have that much patience in battle.",
    victory: 'I have climbed to new heights.',
    defeat: 'I feel like I have fallen quite far.'
  },
  Valerie: {
    intro: "I'm going to show you my cute Pokémon.",
    victory: 'My Pokémon are cute and strong.',
    defeat: "Sadly, cute and strong don't always go together."
  },
  Korrina: {
    intro: "I'm ready for a fight.",
    victory: 'Yay!',
    defeat: 'Oh boo...',
  },
  Ramos: {
    intro: "Every rose has its thorns.",
    victory: 'You need to learn to listen to nature.',
    defeat: "Seems like I've stepped on a cactus."
  },
  Clemont: {
    intro: "The power is now, thanks to science!",
    victory: 'You should study harder.',
    defeat: 'My experiment violated my hypothesis.'
  },
  Olympia: {
    intro: "I can foretell a bright future for me.",
    victory: 'My fate was sealed.',
    defeat: 'My visions are cloudy.'
  },
  Wulfric: {
    intro: "Do you have the strength of an iceberg?",
    victory: 'Your ship has sunk.',
    defeat: 'There was a crack right through my strategy.'
  },
  Malva: {
    intro: 'Want to hear a secret?',
    victory: 'Team Flare has notched another victory!',
    defeat: 'I have brought shame to Team Flare.',
  },
  Wikstrom: {
    intro: 'I will fight with honor. I hope you do the same.',
    victory: 'You have fought honorably.',
    defeat: 'I have lost, but I did with honor.',
  },
  Drasna: {
    intro: 'Are you ready for my Dragon-types?',
    victory: 'Oh my, dragons win again.',
    defeat: 'My dragons were frozen in place.',
  },
  Siebold: {
    intro: 'Like a rogue wave I will attack you with surprise.',
    victory: 'You cannot fight the ocean.',
    defeat: 'I feel boiled.',
  },
  Diantha: {
    intro: 'Show me how beautiful you fight with your Pokémon.',
    victory: 'You fought with beauty but it was not enough.',
    defeat: 'I suppose you deserved to win.',
  },
  Shauna: {
    intro: 'I demand you battle with me.',
    victory: 'Ha!',
    defeat: 'Oh you did a good job...',
  },
  Tierno: {
    intro: "I'm going to dance circles around you.",
    victory: 'You fell on your feet!',
    defeat: "I'm all dizzy now.",
  },
  Trevor: {
    intro: "I've got my camera ready.",
    victory: 'This battle is going in my scrapbook.',
    defeat: "There's a lot of good shots of you winning...",
  },
  Lysandre: {
    intro: "I refuse to lose.",
    victory: 'Your battle lacked beauty.',
    defeat: "I sense a beauty from this battle.",
  },
  Aliana: {
    intro: "This battle is for Team Flare.",
    victory: 'This victory is for all of us.',
    defeat: "I brought shame to Team Flare.",
  },
  Bryony: {
    intro: "This battle is for Team Flare.",
    victory: 'This victory is for all of us.',
    defeat: "I brought shame to Team Flare.",
  },
  Celosia: {
    intro: "This battle is for Team Flare.",
    victory: 'This victory is for all of us.',
    defeat: "I brought shame to Team Flare.",
  },
  Mable: {
    intro: "I love my city.",
    victory: 'The streets are too strong for you.',
    defeat: "Maybe it's time to change jobs.",
  },
  Xerosic: {
    intro: "The power is now, thanks to science.",
    victory: 'I have obtained the power.',
    defeat: "My study of power seems incomplete.",
  },
  Emma: {
    intro: "I am ready to win.",
    victory: 'You fought well, but not well enough.',
    defeat: "You fought well. I had a good time.",
  },
  Sycamore: {
    intro: "I'm ready for a good fight.",
    victory: 'Your victory was well-earned.',
    defeat: "I think there are a few things you can learn.",
  },
  X: {
    intro: "I will use the power of Mega Evolution to win.",
    victory: "I'm proud of my Pokémon.",
    defeat: "I think you've done a great job.",
  },
  Y: {
    intro: "My mom rode Rhyhorns, but I have chosen my own path.",
    victory: 'See mom? I can battle!',
    defeat: "I will do better to forge my own path.",
  },
  AZ: {
    intro: "I have lived a long time. I am an experienced battler.",
    victory: 'Floette, you must be proud of me!',
    defeat: "I am sorry, dear Floette.",
  },
  Ilima: {
    intro: "I'm going to teach you a lesson!",
    victory: "I hope you were taking notes.",
    defeat: "Looks like I got schooled."
  },
  Lana: {
    intro: "Are you fishing for a win?",
    victory: "I landed a victory.",
    defeat: "Another victory swam away."
  },
  Kiawe: {
    intro: "Like a volcano I bring the fire.",
    victory: "Couldn't handle the heat?",
    defeat: "I am all burned out."
  },
  Mallow: {
    intro: "I'm going to win, I'm cooking right now.",
    victory: "Victory tastes sweet.",
    defeat: "This battle left a bitter taste."
  },
  Sophocles: {
    intro: "It's time for a shocking battle!",
    victory: "Ha, wasn't tough at all.",
    defeat: "I got zapped too hard."
  },
  Acerola: {
    intro: "I'm going to have fun.",
    victory: "Don't feel too bad.",
    defeat: "I feel pretty bad."
  },
  Mina: {
    intro: "Let's do a beautiful battle",
    victory: "This was a colorful match.",
    defeat: "I feel inspired to return to my art."
  },
  Hala: {
    intro: "I'm going all out.",
    victory: "Discipline and strength win.",
    defeat: "I need more discipline."
  },
  Olivia: {
    intro: "Gems are exquisite, aren't they?",
    victory: "Diamonds are beautiful but also strong.",
    defeat: "You're a diamond in the rough."
  },
  Nanu: {
    intro: "Let's get this over with.",
    victory: "Wow, it's been a while since I've won.",
    defeat: "Don't let this victory go to your head."
  },
  Hapu: {
    intro: "I will make the island guardians proud.",
    victory: "I dedicate this victory to the island guardians.",
    defeat: "I apologize for losing."
  },
  Kahili: {
    intro: "Can you swing this victory with the pros?",
    victory: "Maybe you should work on your short game.",
    defeat: "I need to relax and hit the green."
  },
  Guzma: {
    intro: "Are you ready to be crushed?",
    victory: "Yeah that's what I thought.",
    defeat: "Gaaa!",
  },
  Plumeria: {
    intro: "I won't hold back.",
    victory: "Want to try that again?",
    defeat: "I can't believe it!",
  },
  Lusamine: {
    intro: "My partners are beautiful and strong.",
    victory: "I'm so proud of my partners.",
    defeat: "I... lost...",
  },
  Faba: {
    intro: "I am going to unleash my full strength.",
    victory: "Power is a matter of will.",
    defeat: "You have great strength.",
  },
  Sina: {
    intro: "I've collected some strong Pokémon.",
    victory: "My Pokémon did great.",
    defeat: "Looks like I need more training.",
  },
  Dexio: {
    intro: "I've collected some neat Pokémon.",
    victory: "Great job, my Pokémon.",
    defeat: "Looks like I need more training.",
  },
  Ryuki: {
    intro: "I'm here to make a legacy for myself.",
    victory: "Now I'm a champion in my own right.",
    defeat: "I can't believe I lost.",
  },
  Molayne: {
    intro: "I'm ready to see how far you've come.",
    victory: "Looks like you could use a bit more help.",
    defeat: "You've done a great job with training.",
  },
  Tristan: {
    intro: "Age doesn't count. I'm going to win.",
    victory: "Young people are going to take over.",
    defeat: "Wha... wha... waaahhhh",
  },
  Sun: {
    intro: "Are you bright enough to win?",
    victory: "Sorry, I was just too bright.",
    defeat: "You out-shined me.",
  },
  Moon: {
    intro: "The tidal forces will overwhelm you.",
    victory: "Are you feeling loony after that loss?",
    defeat: "I feel a bit loony after losing.",
  },
  Hau: {
    intro: "Battles are fun no matter who wins.",
    victory: "I had fun, I hope you did too.",
    defeat: "Well, I lost, but I had fun.",
  },
  Kukui: {
    intro: "Show me how powerful your Pokémon's moves are.",
    victory: "Have you considered teaching your Pokémon new moves?",
    defeat: "Those were some amazing moves.",
  },
  Gladion: {
    intro: "Humph.",
    victory: "I won. Cool.",
    defeat: "Humph.",
  },
  Milo: {
    intro: "Today is great day for a battle.",
    victory: "You'll do better next time.",
    defeat: "Well that was a lot of fun.",
  },
  Nessa: {
    intro: "I can be as strong as a wave at high tide.",
    victory: "Water crushes all those in its way.",
    defeat: "I'm left high and dry.",
  },
  Kabu: {
    intro: "Do you have a fire inside of you?",
    victory: "Your hearth needs more fuel.",
    defeat: "You shined brightly.",
  },
  Bea: {
    intro: "I have trained hard for this moment.",
    victory: "Let's celebrate with chocolate.",
    defeat: "I need some chocolate.",
  },
  Allister: {
    intro: "Ghosts are my friends.",
    victory: "Are you spooked?",
    defeat: "Maybe all my advice is old.",
  },
  Opal: {
    intro: "You'd look better wearing pink.",
    victory: "You should wear something pink.",
    defeat: "I suppose clothes don't bring you victory.",
  },
  Gordie: {
    intro: "Let's rock and roll.",
    victory: "Did you like getting crushed?",
    defeat: "I feel shattered.",
  },
  Melony: {
    intro: "Are you cool in the heat of battle?",
    victory: "You weren't chill enough.",
    defeat: "I need a sauna to relax.",
  },
  Piers: {
    intro: "I'm going to make my sister proud.",
    victory: "That's for you, Marnie!",
    defeat: "I should just stick to music.",
  },
  Raihan: {
    intro: "Yes, it's me in person. I hope you're ready.",
    victory: "Let's get a selfie together to commemorate your loss.",
    defeat: "Let's get a selfie together to commemorate your win.",
  },
  Hop: {
    intro: "I've been training hard.",
    victory: "I'm one step closer to being the champion.",
    defeat: "Looks like I need to work even harder.",
  },
  Leon: {
    intro: "I haven't lost a battle once.",
    victory: "One more win under my belt.",
    defeat: "I am stunned.",
  },
  'Chairman Rose': {
    intro: "This battle is for everyone at Macro Cosmos.",
    victory: "Even after that, I'm still full of energy.",
    defeat: "Well, I can see how you've made it this far.",
  },
  Oleana: {
    intro: "The boss said to battle, so I will.",
    victory: "A victory for me is a victory for the boss.",
    defeat: "Grrrr...",
  },
  Marnie: {
    intro: "I'm battling for all of Team Yell.",
    victory: "I knew I was going to win.",
    defeat: "I'm going to lose with a smile...",
  },
  Klara: {
    intro: "My Pokémon are ready to sparkle.",
    victory: "Yippee!",
    defeat: "You haven't seen my venomous wrath yet.",
  },
  Avery: {
    intro: "Are you scared of trainers with foresight?",
    victory: "Heh, not a surprising outcome.",
    defeat: "I haven't forgotten this. I'll beat you next time.",
  },
  Mustard: {
    intro: "I bring discipline to every match.",
    victory: "Looks like you were outmatched.",
    defeat: "I think I lost my focus",
  },
  Peony: {
    intro: "Are you ready for an ultra-exciting battle?",
    victory: "This was a mega win for me.",
    defeat: "This was a mega loss for me.",
  },
  Bede: {
    intro: "I'm going to win, that's just a fact.",
    victory: "You didn't stand a chance.",
    defeat: "Are you serious?!",
  },
  Sword: {
    intro: "I fight every battle with honor.",
    victory: "You fought well.",
    defeat: "I fought with honor and that's all I can do.",
  },
  Shield: {
    intro: "Oy, you don't stand a chance.",
    victory: "I win all my fights.",
    defeat: "Oy, I can't believe it.",
  },
  Sordward: {
    intro: "My ancestors won every match, so I must too.",
    victory: "You didn't stand a chance.",
    defeat: "Are you serious?!",
  },
  Shieldbert: {
    intro: "I can't lose. I've spent so much on making my Pokemon stong.",
    victory: "I pay money to win matches.",
    defeat: "You can't always pay to win?",
  },
  Giacomo: {
    intro: "I'm playing my Get Psyched mix before I win.",
    victory: "Rock on!",
    defeat: "Hasta la vistar!"
  },
  Mela: {
    intro: "I'm not playing games.",
    victory: "Flame on!",
    defeat: "Hasta la vistar!"
  },
  Atticus: {
    intro: "This outfit is giving me confidence.",
    victory: "Ninjas rock!",
    defeat: "Hasta la vistar!"
  },
  Ortega: {
    intro: "I have to win quickly before piano practice.",
    victory: "I hope my dad is happy about this!",
    defeat: "Hasta la vistar!"
  },
  Eri: {
    intro: "I'm not going to back down anymore.",
    victory: "Yippee!",
    defeat: "Hasta la vistar!"
  },
  Penny: {
    intro: "Let's go, my partner Pokémon!",
    victory: "We make a great team!",
    defeat: "Hasta la vistar!"
  },
  Arven: {
    intro: "I'm going to cook up a quick win!",
    victory: "That was a tasty victory!",
    defeat: "I think my battle was overdone...",
  },
  Nemona: {
    intro: "I'm excited for this battle!",
    victory: "That was so much fun!",
    defeat: "I can't wait for our next battle!",
  },
  Katy: {
    intro: "A battle is like a fine pastry, it takes time to perfect.",
    victory: "Delicious victory!",
    defeat: "My battle was half-baked...",
  },
  Brassius: {
    intro: "Win or lose, do it with style!",
    victory: "Stylish victory!",
    defeat: "I need to work on my style...",
  },
  Iono: {
    intro: "This battle will go viral!",
    victory: "That was electrifying!",
    defeat: "My battery is drained...",
  },
  Kofu: {
    intro: "My battle style is a torrent of power!",
    victory: "I am unstoppable!",
    defeat: "I feel washed up...",
  },
  Larry: {
    intro: "Our battle is scheduled right now. Let's make sure we finish on time.",
    victory: "Time's up! I win!",
    defeat: "I guess I ran out of time...",
  },
  Ryme: {
    intro: "I'm going to outbattle and out-rhyme you.",
    victory: "That was sublime, I win every time!",
    defeat: "Your skills are prime, I lost this time...",
  },
  Tulip: {
    intro: "My Pokémon will model their elegant attacks for you.",
    victory: "Such elegance cannot be defeated.",
    defeat: "I need to practice my poses...",
  },
  Grusha: {
    intro: "Let's have a good battle, yeah?",
    victory: "That was a good one, yeah!",
    defeat: "I guess I lost this one, yeah...",
  },
  Rika: {
    intro: "You'll be shaken once I'm through with you.",
    victory: "I told you I was the best!",
    defeat: "I need to get a grip...",
  },
  Poppy: {
    intro: "I'm ready to lead my team to victory!",
    victory: "Teamwork makes the dream work!",
    defeat: "I need to train my team harder...",
  },
  Hassel: {
    intro: "My ancestors taught me how powerful dragons can be in the right hands.",
    victory: "Dragons rule!",
    defeat: "I need to strengthen my bond with my dragons...",
  },
  Geeta: {
    intro: "Alright, show me how far you've come.",
    victory: "Impressive! You've grown strong.",
    defeat: "I see potential in you. Keep training.",
  },
  Amarys: {
    intro: "Target acquired. Battle commencing.",
    victory: "Objective complete. Victory achieved.",
    defeat: "Recalibrating... I will succeed next time.",
  },
  Crispin: {
    intro: "It's time to cook up an excellent battle.",
    victory: "That was a recipe for success!",
    defeat: "I need to spice up my strategy...",
  },
  Drayton: {
    intro: "Let's see if you can handle my tactical prowess.",
    victory: "Strategy wins the day!",
    defeat: "I must rethink my tactics...",
  },
  Lacey: {
    intro: "Nope (X). I refuse to let you win.",
    victory: "Victory is mine!",
    defeat: "I won't give up that easily...",
  },
  Kieran: {
    intro: "I need to defeat you! I can't let you win!",
    victory: "I did it! I won!",
    defeat: "I... I lost...",
  },
  Carmine: {
    intro: "My younger brother can't upstage me!",
    victory: "I showed him who's boss!",
    defeat: "I need to train harder to surpass my brother...",
  },
  Cyrano: {
    intro: "While my students are good at battles, I've picked up a few things too.",
    victory: "Experience triumphs over youth!",
    defeat: "I need to keep learning from my students...",
  },
  Clavell: {
    intro: "I've been battling Pokémon before you were born!",
    victory: "Age before beauty!",
    defeat: "Youth has its advantages...",
  },
  Scarlet: {
    intro: "Paldea is full of strong Pokémon.",
    victory: "Paldea's strength prevails!",
    defeat: "I need to explore more of Paldea's potential...",
  },
  Violet: {
    intro: "I have a strong bond with a legendary Pokémon.",
    victory: "Our bond is unbreakable!",
    defeat: "I need to strengthen my bond further...",
  },
  Adaman: {
    intro: "Strength and honor guide my battles.",
    victory: "Victory through strength!",
    defeat: "I must train harder to uphold my honor...",
  },
  Mai: {
    intro: "A battle is the perfect way to test my skills.",
    victory: "My skills are unmatched!",
    defeat: "I need to refine my skills further...",
  },
  Arezu: {
    intro: "Let's see how powerful your Pokémon are.",
    victory: "Power prevails!",
    defeat: "I need to unlock more power within my Pokémon...",
  },
  Melli: {
    intro: "I'm excited to battle you!",
    victory: "How dare you defeat me!",
    defeat: "I can't wait for our next battle!",
  },
  Sabi: {
    intro: "Prepare to be amazed by my battling skills!",
    victory: "I'm the best there is!",
    defeat: "I need to practice more to reach the top...",
  },
  Irida: {
    intro: "The waves of battle are about to crash!",
    victory: "I am the tide that cannot be stopped!",
    defeat: "I need to ride the waves better next time...",
  },
  Lian: {
    intro: "I will cleave you down!",
    victory: "Sharpness and skill win!",
    defeat: "I need to hone my skills further...",
  },
  Gaeric: {
    intro: "I am all fired up!",
    victory: "Feel the heat of my victory!",
    defeat: "I need to stoke my flames better...",
  },
  Akari: {
    intro: "I trust in my Pokemon!",
    victory: "Our trust led us to victory!",
    defeat: "I need to build more trust with my Pokemon...",
  },
  Kamado: {
    intro: "I will not go easy on you.",
    victory: "I told you I was strong!",
    defeat: "I need to train harder...",
  },
  Volo: {
    intro: "I have traveled across the land to find worthy opponents.",
    victory: "Another victory for my collection!",
    defeat: "I need to seek out stronger opponents...",
  },
  Zach: {
    intro: "I love taxing people around, but now it's time to battle!",
    victory: "Cars are forever",
    defeat: "I guess I need to drive more carefully...",
  },
  Yvon: {
    intro: "Let's see if you can handle my tricks.",
    victory: "Trickery triumphs!",
    defeat: "I need to sharpen my tricks...",
  },
  Xavi: {
    intro: "I'm gonna school you!",
    victory: "Class dismissed!",
    defeat: "I need to study more...",
  },
  Rintaro: {
    intro: "Want a taste of my battle skills?",
    victory: "Delicious victory!",
    defeat: "I need to cook up a better strategy...",
  },
  Vinnie: {
    intro: "I dedicate this battle to my daughter.",
    victory: "For my daughter!",
    defeat: "I need to be a better role model...",
  },
  Tarragon: {
    intro: "I'm going to outrank you!",
    victory: "My battles have climbed to new heights.",
    defeat: "I feel I've fallen hard.",
  },
  Canari: {
    intro: "Let's do this quickly.",
    victory: "Time to go back to gaming.",
    defeat: "Maybe I'll have better luck playing games.",
  },
  Gwynn: {
    intro: "I hope you're ready for a tough battle.",
    victory: "You fought well, but not well enough.",
    defeat: "I need to train harder.",
  },
  Ivor: {
    intro: "I'm ready to show you my strength.",
    victory: "Strength wins the day!",
    defeat: "I need to build more strength.",
  },
  Philippe: {
    intro: "The Rust Syndicate won't back down!",
    victory: "I didn't let my boss down!",
    defeat: "Mr. Corbeau I am sorry!"
  },
  Corbeau: {
    intro: "I am the boss of the Rust Syndicate. I will win this battle.",
    victory: "I am the boss, I win all battles!",
    defeat: "I am the boss, I can't believe I lost!"
  },
  Lebanne: {
    intro: "I must win this battle.",
    victory: "I am the leader, I win all battles!",
    defeat: "I am the leader, I can't believe I lost!"
  },
  Jacinthe: {
    intro: "I will show you that I'm no pushover",
    victory: "I am the leader, I win all battles!",
    defeat: "I am the leader, I can't believe I lost!"
  },
}

type TPwtSelection = {
  [name in PwtTrainer]: PwtSelection
}

export const PwtSelections: TPwtSelection = {
  Brock: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Misty: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Lt. Surge': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Erika': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Sabrina': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Koga': {
    trainerClass: ['GYM_LEADER', 'KANTO', 'ELITE_FOUR'],
    requirement: CATCH_CHARM_RBY,
  },
  'Blaine': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Giovanni': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Lorelei': {
    trainerClass: ['ELITE_FOUR', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Bruno': {
    trainerClass: ['ELITE_FOUR', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Agatha': {
    trainerClass: ['ELITE_FOUR', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Lance: {
    trainerClass: ['ELITE_FOUR', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Blue: {
    trainerClass: ['RIVAL', 'KANTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  Trace: {
    trainerClass: ['RIVAL', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Green: {
    trainerClass: ['RIVAL', 'KANTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  Red: {
    trainerClass: ['HERO', 'KANTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  Yellow: {
    trainerClass: ['HERO', 'KANTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  'Professor Oak': {
    trainerClass: ['ACE_TRAINER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRGrass: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRFire: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRWater: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRFighting: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRFlying: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRElectric: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRGround: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRGhost: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRNormal: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRBug: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRPoison: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRPsychic: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRRock: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRIce: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRDark: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRFairy: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRSteel: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  TRDragon: {
    trainerClass: ['VILLAIN', 'KANTO', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Falkner: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Bugsy: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Whitney: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Morty: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Chuck: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Jasmine: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Pryce: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Clair: {
    trainerClass: ['GYM_LEADER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Karen: {
    trainerClass: ['ELITE_FOUR', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Will: {
    trainerClass: ['ELITE_FOUR', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Gold: {
    trainerClass: ['HERO', 'JOHTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  Crystal: {
    trainerClass: ['HERO', 'JOHTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  Silver: {
    trainerClass: ['RIVAL', 'JOHTO', 'MANGA'],
    requirement: CATCH_CHARM_RBY,
  },
  Eusine: {
    trainerClass: ['ACE_TRAINER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  YoungsterJoey: {
    trainerClass: ['RISING_TRAINER', 'JOHTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Roxanne: {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Brawly: {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Wattson: {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Flannery: {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Norman: {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Winona: {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  'Tate and Liza': {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Wallace: {
    requirement: CATCH_CHARM_RSE,
    trainerClass: ['GYM_LEADER', 'ELITE_FOUR', 'HOENN'],
  },
  'Juan': {
    trainerClass: ['GYM_LEADER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Wally: {
    trainerClass: ['RIVAL', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Ruby: {
    trainerClass: ['HERO', 'MANGA', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Sapphire: {
    trainerClass: ['HERO', 'MANGA', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Emerald: {
    trainerClass: ['MANGA', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Sidney: {
    trainerClass: ['ELITE_FOUR', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Phoebe: {
    trainerClass: ['ELITE_FOUR', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Glacia: {
    trainerClass: ['ELITE_FOUR', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Drake: {
    trainerClass: ['ELITE_FOUR', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Steven: {
    trainerClass: ['ELITE_FOUR', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Tabitha: {
    trainerClass: ['VILLAIN', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Courtney: {
    trainerClass: ['VILLAIN', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Matt: {
    trainerClass: ['VILLAIN', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Shelly: {
    trainerClass: ['VILLAIN', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Maxie: {
    trainerClass: ['ELITE_VILLAIN', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Archie: {
    trainerClass: ['ELITE_VILLAIN', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Zinnia: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  'Gabby and Ty': {
    trainerClass: ['RISING_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Greta: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Tucker: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Noland: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Spenser: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Lucy: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Brandon: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Anabel: {
    trainerClass: ['ACE_TRAINER', 'HOENN'],
    requirement: CATCH_CHARM_RSE,
  },
  Roark: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Gardenia: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Maylene: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  'Crasher Wake': {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Fantina: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Byron: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Candice: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Volkner: {
    trainerClass: ['GYM_LEADER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Looker: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Aaron: {
    trainerClass: ['ELITE_FOUR', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Bertha: {
    trainerClass: ['ELITE_FOUR', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Flint: {
    trainerClass: ['ELITE_FOUR', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Lucian: {
    trainerClass: ['ELITE_FOUR', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Cynthia: {
    trainerClass: ['ELITE_FOUR', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Argenta: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Dahlia: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Darach: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Palmer: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Thorton: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Diamond: {
    trainerClass: ['HERO', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Pearl: {
    trainerClass: ['RIVAL', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Platinum: {
    trainerClass: ['HERO', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Cheryl: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Riley: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Buck: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Mira: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Marley: {
    trainerClass: ['ACE_TRAINER', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Mars: {
    trainerClass: ['VILLAIN', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Jupiter: {
    trainerClass: ['VILLAIN', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Saturn: {
    trainerClass: ['VILLAIN', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Cyrus: {
    trainerClass: ['ELITE_VILLAIN', 'SINNOH'],
    requirement: CATCH_CHARM_DPPT,
  },
  Cilan: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Chili: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Cress: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Lenora: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Burgh: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Clay: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Elesa: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Skyla: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Brycen: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Drayden: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Iris: {
    trainerClass: ['GYM_LEADER', 'ELITE_FOUR', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Cheren: {
    trainerClass: ['GYM_LEADER', 'RIVAL', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Roxie: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Marlon: {
    trainerClass: ['GYM_LEADER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Shauntal: {
    trainerClass: ['ELITE_FOUR', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Marshal: {
    trainerClass: ['ELITE_FOUR', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Grimsley: {
    trainerClass: ['ELITE_FOUR', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Alder: {
    trainerClass: ['ELITE_FOUR', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Black: {
    trainerClass: ['HERO', 'MANGA', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  White: {
    trainerClass: ['HERO', 'MANGA', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Blake: {
    trainerClass: ['HERO', 'MANGA', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Whitley: {
    trainerClass: ['HERO', 'MANGA', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  N: {
    trainerClass: ['ELITE_VILLAIN', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Ghetsis: {
    trainerClass: ['ELITE_VILLAIN', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Colress: {
    trainerClass: ['ELITE_VILLAIN', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Hugh: {
    trainerClass: ['RIVAL', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Bianca: {
    trainerClass: ['RIVAL', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Ingo: {
    trainerClass: ['ACE_TRAINER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Emmet: {
    trainerClass: ['ACE_TRAINER', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Zinzolin: {
    trainerClass: ['VILLAIN', 'UNOVA'],
    requirement: CATCH_CHARM_BW,
  },
  Viola: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Grant: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Valerie: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Ramos: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Korrina: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Wulfric: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Olympia: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Clemont: {
    trainerClass: ['GYM_LEADER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Malva: {
    trainerClass: ['ELITE_FOUR', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Wikstrom: {
    trainerClass: ['ELITE_FOUR', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Drasna: {
    trainerClass: ['ELITE_FOUR', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Siebold: {
    trainerClass: ['ELITE_FOUR', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Diantha: {
    trainerClass: ['ELITE_FOUR', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Shauna: {
    trainerClass: ['RIVAL', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Tierno: {
    trainerClass: ['RIVAL', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Trevor: {
    trainerClass: ['RIVAL', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Lysandre: {
    trainerClass: ['ELITE_VILLAIN', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Aliana: {
    trainerClass: ['VILLAIN', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Bryony: {
    trainerClass: ['VILLAIN', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Celosia: {
    trainerClass: ['VILLAIN', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Mable: {
    trainerClass: ['VILLAIN', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Xerosic: {
    trainerClass: ['VILLAIN', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Emma: {
    trainerClass: ['ACE_TRAINER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Sycamore: {
    trainerClass: ['ACE_TRAINER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  X: {
    trainerClass: ['HERO', 'KALOS', 'MANGA'],
    requirement: CATCH_CHARM_XY,
  },
  Y: {
    trainerClass: ['HERO', 'KALOS', 'MANGA'],
    requirement: CATCH_CHARM_XY,
  },
  AZ: {
    trainerClass: ['ACE_TRAINER', 'KALOS'],
    requirement: CATCH_CHARM_XY,
  },
  Ilima: {
    trainerClass: ['GYM_LEADER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Lana: {
    trainerClass: ['GYM_LEADER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Kiawe: {
    trainerClass: ['GYM_LEADER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Mallow: {
    trainerClass: ['GYM_LEADER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Sophocles: {
    trainerClass: ['GYM_LEADER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Acerola: {
    trainerClass: ['GYM_LEADER', 'ELITE_FOUR', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Mina: {
    trainerClass: ['GYM_LEADER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Hala: {
    trainerClass: ['ELITE_FOUR', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Olivia: {
    trainerClass: ['ELITE_FOUR', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Nanu: {
    trainerClass: ['ACE_TRAINER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Hapu: {
    trainerClass: ['ACE_TRAINER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Kahili: {
    trainerClass: ['ELITE_FOUR', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Guzma: {
    trainerClass: ['ALOLA', 'ELITE_VILLAIN'],
    requirement: CATCH_CHARM_SM,
  },
  Plumeria: {
    trainerClass: ['ELITE_VILLAIN', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Lusamine: {
    trainerClass: ['ELITE_VILLAIN', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Faba: {
    trainerClass: ['ELITE_VILLAIN', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Sina: {
    trainerClass: ['ACE_TRAINER', 'KALOS', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Dexio: {
    trainerClass: ['ACE_TRAINER', 'KALOS', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Ryuki: {
    trainerClass: ['ACE_TRAINER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Molayne: {
    trainerClass: ['ELITE_FOUR', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Tristan: {
    trainerClass: ['ACE_TRAINER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Sun: {
    trainerClass: ['MANGA', 'HERO', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Moon: {
    trainerClass: ['MANGA', 'HERO', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Hau: {
    trainerClass: ['RIVAL', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Kukui: {
    trainerClass: ['ACE_TRAINER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Gladion: {
    trainerClass: ['ELITE_VILLAIN', 'ACE_TRAINER', 'ALOLA'],
    requirement: CATCH_CHARM_SM,
  },
  Milo: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Nessa: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Kabu: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Bea: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Allister: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Opal: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Gordie: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Melony: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Piers: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Raihan: {
    trainerClass: ['GYM_LEADER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Hop: {
    trainerClass: ['RIVAL', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Leon: {
    trainerClass: ['ELITE_FOUR', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  'Chairman Rose': {
    trainerClass: ['ELITE_VILLAIN', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Oleana: {
    trainerClass: ['ELITE_VILLAIN', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Marnie: {
    trainerClass: ['ELITE_VILLAIN', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Klara: {
    trainerClass: ['ACE_TRAINER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Avery: {
    trainerClass: ['ACE_TRAINER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Mustard: {
    trainerClass: ['ACE_TRAINER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Peony: {
    trainerClass: ['ACE_TRAINER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Bede: {
    trainerClass: ['RIVAL', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Sword: {
    trainerClass: ['HERO', 'MANGA', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Shield: {
    trainerClass: ['HERO', 'MANGA', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Sordward: {
    trainerClass: ['ACE_TRAINER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Shieldbert: {
    trainerClass: ['ACE_TRAINER', 'GALAR'],
    requirement: CATCH_CHARM_SWSH,
  },
  Giacomo: {
    trainerClass: ['VILLAIN', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Mela: {
    trainerClass: ['VILLAIN', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Atticus: {
    trainerClass: ['VILLAIN', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Ortega: {
    trainerClass: ['VILLAIN', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Eri: {
    trainerClass: ['VILLAIN', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Penny: {
    trainerClass: ['RIVAL', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Arven: {
    trainerClass: ['RIVAL', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Nemona: {
    trainerClass: ['RIVAL', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Katy: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Brassius: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Iono: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Kofu: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Larry: {
    trainerClass: ['GYM_LEADER', 'PALDEA', 'ELITE_FOUR'],
    requirement: CATCH_CHARM_SV,
  },
  Ryme: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Tulip: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Grusha: {
    trainerClass: ['GYM_LEADER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Rika: {
    trainerClass: ['ELITE_FOUR', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Poppy: {
    trainerClass: ['ELITE_FOUR', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Hassel: {
    trainerClass: ['ELITE_FOUR', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Geeta: {
    trainerClass: ['ELITE_FOUR', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Amarys: {
    trainerClass: ['ACE_TRAINER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Crispin: {
    trainerClass: ['ACE_TRAINER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Drayton: {
    trainerClass: ['ACE_TRAINER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Lacey: {
    trainerClass: ['ACE_TRAINER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Kieran: {
    trainerClass: ['ACE_TRAINER', 'RIVAL', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Carmine: {
    trainerClass: ['ACE_TRAINER', 'RIVAL', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Cyrano: {
    trainerClass: ['ACE_TRAINER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Clavell: {
    trainerClass: ['ACE_TRAINER', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Scarlet: {
    trainerClass: ['HERO', 'MANGA', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Violet: {
    trainerClass: ['HERO', 'MANGA', 'PALDEA'],
    requirement: CATCH_CHARM_SV,
  },
  Adaman: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Mai: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Arezu: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Melli: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Sabi: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Irida: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Lian: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Gaeric: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Akari: {
    trainerClass: ['RIVAL', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Kamado: {
    trainerClass: ['ACE_TRAINER', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Volo: {
    trainerClass: ['ELITE_VILLAIN', 'HISUI'],
    requirement: CATCH_CHARM_SWSH,
  },
  Zach: {
    trainerClass: ['RISING_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Yvon: {
    trainerClass: ['RISING_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Xavi: {
    trainerClass: ['RISING_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Rintaro: {
    trainerClass: ['RISING_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Vinnie: {
    trainerClass: ['RISING_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Tarragon: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Canari: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Gwynn: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Ivor: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Philippe: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Corbeau: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Lebanne: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
  Jacinthe: {
    trainerClass: ['ACE_TRAINER', 'LUMIOSE'],
    requirement: CATCH_CHARM_SV,
  },
}

type TPwtBattle = {
  [name in PwtTrainer]: PwtBattle
}

/** There's a 10% (1 in 10) chance of pulling a gold card. */
const gold10P = (keySilver, keyGold) => {
  return [
    ...Array(9).fill(keySilver),
    keyGold,
  ]
}

const noItemsAndCard = (key) => {
  return {
    item: [],
    pokegearId: gold10P(`PKGR_${key}`, `PKGR_${key}_GOLD`)
  }
}

//#region PwtBattles
export const PwtBattles: TPwtBattle = {
  Brock: {
    allPokemon: [{
      species: Pokemon(P.Graveler, {variant: 1}),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Golem,{variant: 1}),
      heldItem: 'darkgem',
    }, {
      species: Pokemon(P.Onix,{variant: 1}),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Rhyhorn,{variant: 1}),
    }, {
      species: Pokemon(P.Omastar,{variant: 1}),
      heldItem: 'rindo',
    }, {
      species: Pokemon(P.Kabutops,{variant: 1}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Relicanth,{variant: 1}),
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Rampardos,{variant: 1}),
      heldItem: 'rockyhelmet',
    }, {
      species: Pokemon(P.Aerodactyl,{variant: 1}),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Tyranitar,{variant: 1}),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Rhyperior,{variant: 1}),
      heldItem: 'expertbelt',
    }, {
      species: Pokemon(P.Steelix,{variant: 1}),
      heldItem: 'steelixite',
    }, {
      species: Pokemon(P.Forretress,{variant: 1}),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Marshtomp,{variant: 1}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Croagunk,{variant: 1}),
      heldItem: 'poisonbarb',
    }, {
      species: Pokemon(P.Crobat,{variant: 1}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Sudowoodo,{variant: 1}),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Comfey,{variant: 1}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Ninetales,{variant: 1}),
      heldItem: 'charcoal',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BROCK', 'PKGR_BROCK_GOLD'),
      item: ['hardstone', 'tm-Bide']
    }
  },
  Misty: {
    allPokemon: [{
      species: Pokemon(P.Starmie,{variant: 2}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Golduck,{variant: 2}),
      heldItem: 'watergem',
    }, {
      species: Pokemon(P.Quagsire,{variant: 2}),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Lapras,{variant: 2}),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Lanturn,{variant: 2}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Floatzel,{variant: 2}),
    }, {
      species: Pokemon(P.Milotic,{variant: 2}),
    }, {
      species: Pokemon(P.Seaking,{variant: 2}),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Slowbro,{variant: 2}),
      heldItem: 'apicot',
    }, {
      species: Pokemon(P.Blastoise,{variant: 2}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Jellicent,{variant: 2}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Swanna,{variant: 2}),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Carracosta,{variant: 2}),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Dewgong,{variant: 2}),
    }, {
      species: Pokemon(P.Vaporeon,{variant: 2}),
    }, {
      species: Pokemon(P.Politoed,{variant: 2}),
    }, {
      species: Pokemon(P.Gyarados,{variant: 2}),
      heldItem: 'gyaradosite',
    }, {
      species: Pokemon(P.Azumarill,{variant: 2}),
    }, {
      species: Pokemon(P.Clawitzer,{variant: 2}),
    }, {
      species: Pokemon(P.Seadra,{variant: 2}),
      heldItem: 'eviolite'
    }, {
      species: Pokemon(P.Corsola,{variant: 2}),
    }, {
      species: Pokemon(P.Luvdisc,{variant: 2}),
    }, {
      species: Pokemon(P.Togekiss,{variant: 2}),
    }],
    prizes: {
      pokegearId: gold10P('PKGR_MISTY', 'PKGR_MISTY_GOLD'),
      item: ['mysticwater', 'tm-Bubble Beam']
    }
  },
  'Lt. Surge': {
    allPokemon: [{
      species: Pokemon(P.Raichu, { variant: 3}),
      heldItem: 'electricgem',
    }, {
      species: Pokemon(P.Electrode,{variant: 3}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Magneton,{variant: 3}),
      heldItem: 'magnet',
    }, {
      species: Pokemon(P.Electabuzz,{variant: 3}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Manectric,{variant: 3}),
      heldItem: 'pinap',
    }, {
      species: Pokemon(P.Magnezone,{variant: 3}),
      heldItem: 'airballoon',
    }, {
      species: Pokemon(P.Pachirisu,{variant: 3}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Electivire,{variant: 3}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Jolteon,{variant: 3}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Ampharos,{variant: 3}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Lanturn,{variant: 3}),
      heldItem: 'widelens',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_SURGE', 'PKGR_SURGE_GOLD'),
      item: ['magnet', 'tm-Thunderbolt'],
    }
  },
  'Erika': {
    allPokemon: [{
      species: Pokemon(P.Victreebel,{variant: 4}),
      heldItem: 'kelpsy',
    }, {
      species: Pokemon(P.Tangela,{variant: 4}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Vileplume,{variant: 4}),
      heldItem: 'grassgem',
    }, {
      species: Pokemon(P.Shiftry,{variant: 4}),
    }, {
      species: Pokemon(P.Jumpluff,{variant: 4}),
    }, {
      species: Pokemon(P.Bellossom,{variant: 4}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Tangrowth,{variant: 4}),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Roserade,{variant: 4}),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Venusaur,{variant: 4}),
      heldItem: 'sitrus'
    }, {
      species: Pokemon(P.Exeggutor,{variant: 4}),
      heldItem: 'tanga',
    }, {
      species: Pokemon(P.Cradily,{variant: 4}),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Abomasnow,{variant: 4}),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Whimsicott,{variant: 4}),
      heldItem: 'mentalherb',
    }, {
      species: Pokemon(P.Lilligant,{variant: 4}),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Parasect,{variant: 4}),
      heldItem: 'miracleseed',
    }, {
      species: Pokemon(P.Leafeon,{variant: 4}), // From anime
      heldItem: 'miracleseed',
    }, {
      species: Pokemon(P.Comfey,{variant: 4}), // From Masters EX
      heldItem: 'leftovers',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_ERIKA', 'PKGR_ERIKA_GOLD'),
      item: ['miracleseed', 'tm-Mega Drain']
    }
  },
  'Sabrina': {
    allPokemon: [{
      species: Pokemon(P.Kadabra,{variant: 1}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Mr_Mime,{variant: 1}),
      heldItem: 'kasib',
    }, {
      species: Pokemon(P.Venomoth,{variant: 1}),
    }, {
      species: Pokemon(P.Alakazam,{variant: 1}),
      heldItem: 'twistedspoon',
    }, {
      species: Pokemon(P.Espeon,{variant: 1}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Mr_Mime,{variant: 1}),
    }, {
      species: Pokemon(P.Jynx,{variant: 1}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Wobbuffet,{variant: 1}),
    }, {
      species: Pokemon(P.Gallade,{variant: 1}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Hypno,{variant: 1}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Slowking,{variant: 1}),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Metagross,{variant: 1}),
      heldItem: 'expertbelt'
    }, {
      species: Pokemon(P.Exeggutor,{variant: 1}),
      heldItem: 'tanga',
    }, {
      species: Pokemon(P.Sigilyph,{variant: 1}),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Slowbro,{variant: 1}),
    }, {
      species: Pokemon(P.Swoobat,{variant: 1}),
    }, {
      species: Pokemon(P.Haunter,{variant: 1}),
      heldItem: 'eviolite',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_SABRINA', 'PKGR_SABRINA_GOLD'),
      item: ['twistedspoon', 'tm-Psywave']
    }
  },
  'Koga': {
    allPokemon: [{
      species: Pokemon(P.Venomoth,{variant: 2}),
    }, {
      species: Pokemon(P.Golbat,{variant: 2}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Marowak,{variant: 2}), // via anime
      heldItem: 'thickclub',
    }, {
      species: Pokemon(P.Voltorb,{variant: 2}), // via anime
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Ditto,{variant: 2}), // via tcg
      heldItem: 'silverpowder',
    }, {
      species: Pokemon(P.Muk,{variant: 2}),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Weezing,{variant: 2}),
    }, {
      species: Pokemon(P.Ariados,{variant: 2}),
    }, {
      species: Pokemon(P.Forretress,{variant: 2}),
    }, {
      species: Pokemon(P.Crobat,{variant: 2}),
      heldItem: 'sitrus'
    }, {
      species: Pokemon(P.Skuntank,{variant: 2}),
    }, {
      species: Pokemon(P.Toxicroak,{variant: 2}),
    }, {
      species: Pokemon(P.Swalot,{variant: 2}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Tentacruel,{variant: 2}),
    }, {
      species: Pokemon(P.Rhydon,{variant: 2}), // Adventures
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Arbok,{variant: 2}), // Adventures
      heldItem: 'poisongem',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_KOGA', 'PKGR_KOGA_GOLD'),
      item: ['poisonbarb', 'tm-Sludge']
    }
  },
  'Blaine': {
    allPokemon: [{
      species: Pokemon(P.Rapidash,{variant: 3}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Arcanine,{variant: 3}),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Magcargo,{variant: 3}),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Magmar,{variant: 3}),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Torkoal,{variant: 3})
    }, {
      species: Pokemon(P.Camerupt,{variant: 3}),
    }, {
      species: Pokemon(P.Houndoom,{variant: 3}),
    }, {
      species: Pokemon(P.Magmortar,{variant: 3}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Charizard,{variant: 3}),
      heldItem: 'dragongem',
    }, {
      species: Pokemon(P.Flareon,{variant: 3}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Ninetales,{variant: 3}),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Rotom, {form:'heat', variant:3}),
      heldItem: 'flameorb',
    }, {
      species: Pokemon(P.Rhydon,{variant: 3}), // Anime
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Entei,{variant: 3}), // Adventures
      heldItem: 'charcoal',
    }, {
      species: Pokemon(P.Kangaskhan,{variant: 3}), // TCG
      heldItem: 'choiceband',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BLAINE', 'PKGR_BLAINE_GOLD'),
      item: ['charcoal', 'tm-Fire Blast']
    }
  },
  'Giovanni': {
    allPokemon: [{
      species: Pokemon(P.Kangaskhan,{variant: 4}),
      heldItem: 'kangaskhanite',
    }, {
      species: Pokemon(P.Persian,{variant: 4}),
      heldItem: 'amuletcoin'
    }, {
      species: Pokemon(P.Nidoqueen,{variant: 4}),
      heldItem: 'passho',
    }, {
      species: Pokemon(P.Nidoking,{variant: 4}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Dugtrio,{variant: 4}),
      // heldItem: 'smoothrock',
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Rhydon,{variant: 4}),
    }, {
      species: Pokemon(P.Honchkrow,{variant: 4}),
    }, {
      species: Pokemon(P.Rhyperior,{variant: 4}),
      heldItem: 'liechi'
    }, {
      species: Pokemon(P.Golem,{variant: 4}),
      heldItem: 'rindo'
    }, {
      species: Pokemon(P.Marowak,{variant: 4}),
      heldItem: 'yache',
    }, {
      species: Pokemon(P.Sandslash,{variant: 4}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Garchomp,{variant: 4}),
      heldItem: 'choicescarf',
    }, {
      species: Pokemon(P.Gliscor,{variant: 4}),
      heldItem: 'flyinggem',
    }, {
      species: Pokemon(P.Krookodile,{variant: 4}),
      heldItem: 'expertbelt'
    }, {
      species: Pokemon(P.Hippowdon,{variant: 4}),
      heldItem: 'quickclaw',
    }, {
      species: Pokemon(P.Mewtwo,{variant: 4}),
      heldItem: 'mewtwoitex',
    }, {
      species: Pokemon(P.Mewtwo,{variant: 4}),
      heldItem: 'mewtwoitey'
    }, {
      species: Pokemon(P.Exeggutor,{variant: 4}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Gyarados,{variant: 4}),
      heldItem: 'wacan'
    }, {
      species: Pokemon(P.Arcanine,{variant: 4}),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Pinsir,{variant: 4}), // via TCG
      heldItem: 'buggem',
    }, {
      species: Pokemon(P.Weezing,{variant: 4}), // via TCG
      heldItem: 'fightinggem',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_GIOVANNI', 'PKGR_GIOVANNI_GOLD'),
      item: ['softsand', 'tm-Earthquake']
    }
  },
  Lorelei: {
    allPokemon: [{
      species: Pokemon(P.Dewgong,{variant:2}),
    }, {
      species: Pokemon(P.Cloyster,{variant:2}),
      heldItem: 'kingsrock',
    },{
      species: Pokemon(P.Slowbro,{variant:2}),
    },{
      species: Pokemon(P.Jynx,{variant:2}),
      heldItem: 'twistedspoon',
    },{
      species: Pokemon(P.Lapras,{variant:2}),
      heldItem: 'cheri',
    },{
      species: Pokemon(P.Piloswine,{variant:2}),
      heldItem: 'tr-Hail',
    },{
      species: Pokemon(P.Sandslash,{variant:2,form:'alolan'}),
    },{
      // From Pokemon Puzzle League
      species: Pokemon(P.Poliwhirl,{variant:2}),
      heldItem: 'eviolite',
    },{
      // From Pokemon Adventures
      species: Pokemon(P.Politoed,{variant:2}),
      heldItem: 'mysticwater',
    }],
    prizes: {
      item: ['nevermeltice'],
      pokegearId: gold10P('PKGR_LORELEI', 'PKGR_LORELEI_GOLD'),
    }
  },
  Bruno: {
    allPokemon: [{
      species: Pokemon(P.Onix,{variant:1}),
      heldItem: 'rindo',
    },{
      species: Pokemon(P.Hitmonchan,{variant:1}),
      heldItem: 'blackbelt',
    },{
      species: Pokemon(P.Hitmonlee,{variant:1}),
      heldItem: 'blackbelt',
    },{
      species: Pokemon(P.Machamp,{variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Onix,{variant:2}),
      heldItem: 'rindo',
    },{
      species: Pokemon(P.Hitmontop,{variant:1}),
    },{
      species: Pokemon(P.Steelix,{variant:1}),
    },{
      species: Pokemon(P.Hariyama,{variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Lucario,{variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Poliwrath,{variant:1}),
      heldItem: 'mysticwater',
    },{
      species: Pokemon(P.Golem,{variant:1,form:'alolan'}),
      heldItem: 'airballoon'
    },{
      // From the TCG
      species: Pokemon(P.Ursaring,{variant:1}),
      heldItem: 'tr-Work Up',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BRUNO', 'PKGR_BRUNO_GOLD'),
      item: ['blackbelt'],
    }
  },
  Agatha: {
    allPokemon: [{
      species: Pokemon(P.Gengar, {variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Golbat, {variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Arbok, {variant:3}),
      heldItem: 'blacksludge',
    },{
      species: Pokemon(P.Haunter, {variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Misdreavus, {variant:3}),
    },{
      species: Pokemon(P.Crobat, {variant:3}),
    },{
      species: Pokemon(P.Weezing, {variant:3}),
    },{
      species: Pokemon(P.Marowak, {variant:3,form:'alolan'}),
    },{
      species: Pokemon(P.Gengar, {variant:3}),
      heldItem: 'gengarite',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_AGATHA', 'PKGR_AGATHA_GOLD'),
      item: ['spelltag'],
    },
  },
  Lance: {
    allPokemon: [{
      species: Pokemon(P.Gyarados, {variant: 4}),
    }, {
      species: Pokemon(P.Dragonair, {variant: 4}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Aerodactyl, {variant: 4}),
    },{
      species: Pokemon(P.Dragonite, {variant: 4}),
      heldItem: 'persim',
    },{
      species: Pokemon(P.Charizard, {variant: 4}),
      heldItem: 'charti',
    },{
      species: Pokemon(P.Kingdra, {variant: 4}),
      heldItem: 'scopelens',
    },{
      species: Pokemon(P.Salamence, {variant: 4}),
      heldItem: 'lum',
    },{
      species: Pokemon(P.Garchomp, {variant: 4}),
    },{
      species: Pokemon(P.Altaria, {variant: 4}),
    },{
      species: Pokemon(P.Hydreigon, {variant: 4}),
      heldItem: 'whiteherb',
    },{
      species: Pokemon(P.Haxorus, {variant: 4}),
      heldItem: 'choicescarf',
    },{
      species: Pokemon(P.Flygon, {variant: 4}),
      heldItem: 'powerherb',
    },{
      species: Pokemon(P.Exeggutor, {variant: 4,form:'alolan'}),
    },{
      // From Anime
      species: Pokemon(P.Gyarados, {variant: 4,shiny: true}),
    },{
      // From manga
      species: Pokemon(P.Tyranitar, {variant: 4}),
      heldItem: 'chople',
    },{
      // From TCG
      species: Pokemon(P.Ampharos, {variant: 4}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_LANCE', 'PKGR_LANCE_GOLD'),
      item: ['bignugget', 'tm-Dragon Rage'],
    }
  },
  Blue: {
    allPokemon: [{
      species: Pokemon(P.Pidgeot, {variant:5}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Alakazam, {variant:5}),
      heldItem: 'focusband',
    },{
      species: Pokemon(P.Rhydon, {variant:5}),
    },{
      species: Pokemon(P.Exeggutor, {variant:5}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gyarados, {variant:5}),
      heldItem: 'kingsrock',
    },{
      species: Pokemon(P.Charizard, {variant:5}),
      heldItem: 'charizarditey'
    },{
      species: Pokemon(P.Sandslash, {variant:5}),
    },{
      species: Pokemon(P.Ninetales, {variant:5}),
    },{
      species: Pokemon(P.Magneton, {variant:5}),
    },{
      species: Pokemon(P.Cloyster, {variant:5}),
    },{
      species: Pokemon(P.Umbreon, {variant:5}),
    },{
      species: Pokemon(P.Heracross, {variant:4}),
    },{
      species: Pokemon(P.Tyranitar, {variant:4}),
    },{
      species: Pokemon(P.Arcanine, {variant:5}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Machamp, {variant:5}),
      heldItem: 'ironball',
    },{
      species: Pokemon(P.Rhyperior, {variant:4}),
    },{
      species: Pokemon(P.Aerodactyl, {variant:5}),
      heldItem: 'choiceband',
    },{
      species: Pokemon(P.Tauros, {variant:5}),
    },{
      // Gary Oak
      species: Pokemon(P.Electivire, {variant:5}),
      heldItem: 'magnet',
    },{
      species: Pokemon(P.Hatterene, {variant:4}),
      heldItem: 'assaultvest',
    },{
      species: Pokemon(P.Kingler, {variant:5}),
    },{
      species: Pokemon(P.Nidoking, {variant:5}),
    },{
      species: Pokemon(P.Dodrio, {variant:5}),
    },{
      species: Pokemon(P.Nidoqueen, {variant:5}),
    },{
      species: Pokemon(P.Scizor, {variant:5}),
    },{
      species: Pokemon(P.Magmortar, {variant:5}),
    },{
      species: Pokemon(P.Golem, {variant:5}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_BLUE', 'PKGR_BLUE_GOLD'),
      item: ['bignugget', 'tm-Earthquake'],
    }
  },
  Trace: {
    allPokemon: [{
      species: Pokemon(P.Pidgeot, {variant: 5}),
      heldItem: 'pidgeotite',
    },{
      species: Pokemon(P.Vileplume, {variant: 5}),
    },{
      species: Pokemon(P.Marowak, {variant: 5}),
    },{
      species: Pokemon(P.Rapidash, {variant: 5}),
    },{
      species: Pokemon(P.Slowbro, {variant: 5}),
    },{
      species: Pokemon(P.Jolteon, {variant: 5}),
    },{
      species: Pokemon(P.Raichu, {variant: 5}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_TRACE', 'PKGR_TRACE_GOLD'),
      item: ['bignugget'],
    }
  },
  Green: {
    allPokemon: [{
      species: Pokemon(P.Clefable, {variant: 5}),
    },{
      species: Pokemon(P.Gengar, {variant: 5}),
    },{
      species: Pokemon(P.Victreebel, {variant: 5}),
    },{
      species: Pokemon(P.Ninetales, {variant: 5}),
    },{
      species: Pokemon(P.Kangaskhan, {variant: 5}),
    },{
      species: Pokemon(P.Blastoise, {variant: 5}),
      heldItem: 'blastoiseite',
    },{
      species: Pokemon(P.Wigglytuff, {variant: 5}),
    },{
      species: Pokemon(P.Granbull, {variant: 5}),
    },{
      species: Pokemon(P.Ditto, {variant: 5}),
    },{
      species: Pokemon(P.Nidoqueen, {variant: 5}),
    },{
      species: Pokemon(P.Beedrill, {variant: 5}),
    },{
      species: Pokemon(P.Kingdra, {variant: 5}),
    },{
      species: Pokemon(P.Alakazam, {variant: 5}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_GREEN', 'PKGR_GREEN_GOLD'),
      item: ['bignugget'],
    }
  },
  Red: {
    allPokemon: [{
      species: Pokemon(P.Poliwrath, {variant:5}),
    },{
      species: Pokemon(P.Venusaur, {variant:5}),
      heldItem: 'venusaurite',
    },{
      species: Pokemon(P.Pikachu, {variant:5}),
      heldItem: 'lightball',
    },{
      species: Pokemon(P.Snorlax, {}),
      heldItem: 'assaultvest',
    },{
      species: Pokemon(P.Gyarados, {variant:5}),
    },{
      species: Pokemon(P.Aerodactyl, {variant:5}),
    },{
      species: Pokemon(P.Nidoking, {variant:5}),
    },{
      species: Pokemon(P.Dugtrio, {variant:5}),
    },{
      species: Pokemon(P.Espeon, {variant:5}),
    },{
      species: Pokemon(P.Sandslash, {variant:5}),
    },{
      species: Pokemon(P.Victreebel, {variant:5}),
    },{
      species: Pokemon(P.Fearow, {variant:5}),
    },{
      species: Pokemon(P.Parasect, {variant:5}),
    },{
      species: Pokemon(P.Butterfree, {variant:5}),
    },{
      species: Pokemon(P.Lapras, {variant:5}),
    },{
      species: Pokemon(P.Charizard, {variant:5}),
      heldItem: 'charizarditex',
    },{
      species: Pokemon(P.Blastoise, {variant:5}),
      heldItem: 'blastoiseite',
    },],
    prizes: {
      pokegearId: gold10P('PKGR_RED', 'PKGR_RED_GOLD'),
      item: ['bignugget'],
    }
  },
  Yellow: {
    allPokemon: [{
      species: Pokemon(P.Pikachu, {variant:2}),
      heldItem: 'lightball',
    },{
      species: Pokemon(P.Raticate, {variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Dodrio, {variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Golem, {variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Omastar, {variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Butterfree, {variant:2}),
      heldItem: 'sitrus',
    },],
    prizes: {
      pokegearId: gold10P('PKGR_YELLOW', 'PKGR_YELLOW_GOLD'),
      item: ['lightball'],
    }
  },
  'Professor Oak': {
    allPokemon: [{
      species: Pokemon(P.Mew, {variant: 1}),
    }, {
      species: Pokemon(P.Nidorino, {variant:1}),
    }, {
      species: Pokemon(P.Pidgeot, {variant:1}),
    }, {
      species: Pokemon(P.Rotom, {variant:1}),
    }, {
      species: Pokemon(P.Dragonite, {variant:1}),
    }, {
      species: Pokemon(P.Seaking, {variant:1}),
    }],
    prizes: {
      skipPokegear,
      item: ['miracleseed', 'mysticwater', 'charcoal'],
    }
  },
  //#region Team Rocket
  TRGrass: {
    allPokemon: [{
      // Colosseum/XD
      species: Pokemon(P.Bayleef, {variant: 1}, [], [], ['💔']),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Parasect, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Victreebel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Exeggutor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Tangrowth, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Jumpluff, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Sunflora, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Shiftry, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Breloom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Roserade, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Tropius, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
      // GO
    }, {
      species: Pokemon(P.Venusaur, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Vileplume, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Exeggutor, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Meganium, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Bellossom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Sceptile, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Cacturne, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Cradily, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Torterra, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Abomasnow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Serperior, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Amoonguss, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Ferrothorn, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Bayleef,
        Pk.Skiploom,
        Pk.Sunflora,
        Pk.Tropius,
        Pk.Shroomish,
        Pk.Roselia,
        Pk.Paras,
        Pk.Tangela,
        Pk.Weepinbell,
        Pk.Exeggutor,
        Pk.Bulbasaur,
        Pk.Oddish,
        Pk.Bellsprout,
        Pk.Exeggcute,
        Pk.Chikorita,
        Pk.Treecko,
        Pk.Seedot,
        Pk.Cacnea,
        Pk.Lileep,
        Pk.Turtwig,
        Pk.Snover,
        Pk.Tangela,
        //Pk.Snivy
        //Pk.Foongus
        //Pk.Ferroseed
      ]
    }
  },
  TRFire: {
    allPokemon: [{
      // Colosseum/XD
      species: Pokemon(P.Quilava, {variant: 1}, [], [], ['💔']),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Ninetales, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Arcanine, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Magmortar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Typhlosion, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Magcargo, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Houndoom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      // GO
      species: Pokemon(P.Charizard, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Blaziken, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Camerupt, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Infernape, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Emboar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Darmanitan, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Chandelure, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Talonflame, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Quilava,
        Pk.Slugma,
        Pk.Houndoom,
        Pk.Houndour,
        Pk.Numel,
        Pk.Vulpix,
        Pk.Growlithe,
        Pk.Magmar,
        Pk.Rapidash,
        Pk.Magcargo,
        Pk.Charmander,
        Pk.Cyndaquil,
        Pk.Torchic,
        Pk.Chimchar,
        Pk.Tepig,
        Pk.Darumaka,
        Pk.Litwick,
      ]
    }
  },
  TRWater: {
    allPokemon: [{
      // Colosseum/XD
      species: Pokemon(P.Golduck, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Poliwrath, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Cloyster, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Starmie, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Lapras, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Croconaw, {variant: 1}, [], [], ['💔']),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Feraligatr, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Quagsire, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Qwilfish, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Octillery, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Sharpedo, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Walrein, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      // GO
      species: Pokemon(P.Blastoise, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Politoed, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Tentacruel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Slowbro, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Cloyster, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Kingdra, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Gyarados, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Omastar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Slowking, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Swampert, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Wailord, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Whiscash, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Crawdaunt, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Empoleon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Samurott, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Carracosta, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Swanna, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Staryu, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Feebas, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Croconaw,
        Pk.Quagsire,
        Pk.Qwilfish,
        Pk.Remoraid,
        Pk.Spheal,
        Pk.Carvanha,
        Pk.Seel,
        Pk.Shellder,
        Pk.Golduck,
        Pk.Poliwrath,
        Pk.Starmie,
        Pk.Lapras,
        Pk.Squirtle,
        Pk.Poliwag,
        Pk.Psyduck,
        Pk.Tentacool,
        Pk.Slowpoke,
        Pk.Horsea,
        Pk.Magikarp,
        Pk.Omanyte,
        Pk.Totodile,
        Pk.Wooper,
        Pk.Mudkip,
        //Pk.Wailmer
        //Pk.Barboach
        //Pk.Corphis
        //Pk.Piplup
        //Pk.Oshawott
        //Pk.Tirtouga
        //Pk.Ducklett
        //Pk.Staryu
        // Pk.Feebas,
      ]
    }
  },
  TRFighting: {
    allPokemon: [{
      // Colosseum/XD
      species: Pokemon(P.Makuhita, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Meditite, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Hitmontop, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Heracross, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Primeape, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Hitmonchan, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Hitmonlee, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Poliwrath, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Machop, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sneasel, {variant: 1,form:'hisuian'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Blaziken, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Infernape, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Toxicroak, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gallade, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Emboar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Conkeldurr, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sawk, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Throh, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Makuhita,
        Pk.Meditite,
        Pk.Hitmontop,
        Pk.Heracross,
        Pk.Primeape,
        Pk.Hitmonchan,
        Pk.Hitmonlee,
        Pk.Poliwrath,
        Pk.Machop,
        Pk.Croagunk,
        Pk.Timburr,
        Pk.Sawk,
        Pk.Throh,
      ]
    }
  },
  TRFlying: {
    allPokemon: [{
      species: Pokemon(P.Noctowl, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Skiploom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Yanma, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mantine, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Altaria, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Skarmory, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tropius, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Togetic, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Fearow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Pidgeot, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Butterfree, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dodrio, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Swellow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Salamence, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dragonite, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golbat, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Crobat, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gyarados, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aerodactyl, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Xatu, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Jumpluff, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gliscor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Delibird, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Staraptor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Drifblim, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Unfezant, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Swanna, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Noctowl, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Charizard, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Toucannon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Talonflame, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Noctowl,
        Pk.Yanma,
        Pk.Mantine,
        Pk.Swablu,
        Pk.Gligar,
        Pk.Murkrow,
        Pk.Vibrava,
        Pk.Skarmory,
        Pk.Delibird,
        Pk.Tropius,
        Pk.Togetic,
        Pk.Ledyba,
        Pk.Natu,
        Pk.Spearow,
        Pk.Pidgeotto,
        Pk.Butterfree,
        Pk.Dodrio,
        Pk.Farfetchd,
        Pk.Altaria,
        Pk.Scyther,
        Pk.Swellow,
        Pk.Salamence,
        Pk.Dragonite,
        Pk.Pidgey,
        Pk.Zubat,
        Pk.Aerodactyl,
        Pk.Hoppip,
        Pk.Taillow,
        Pk.Starly,
        Pk.Drifloon,
        //Pk.Pidove
        //Pk.Archen
        //Pk.Ducklett
        //Pk.Pikipek
        //Pk.Fletchling
      ]
    }
  },
  TRElectric: {
    allPokemon: [{
      species: Pokemon(P.Flaaffy, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Electrode, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Magnezone, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Electivire, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Manectric, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golem, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ampharos, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Luxray, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Galvantula, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Vikavolt, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Flaaffy,
        Pk.Mareep,
        Pk.Magneton,
        Pk.Electabuzz,
        Pk.Manectric,
        Potw(Pk.Geodude,{form:'alolan'}),
        Pk.Magnemite,
        Pk.Voltorb,
        Pk.Electrike,
        Pk.Blitzle,
        Pk.Joltik,
      ]
    }
  },
  TRGround: {
    allPokemon: [{
      species: Pokemon(P.Quagsire, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gligar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Piloswine, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Vibrava, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Baltoy, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Quagsire, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Numel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dugtrio, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Marowak, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Rhydon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sandslash, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Nidoqueen, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Nidoking, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dugtrio, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golem, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Steelix, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Rhyperior, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mamoswine, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Donphan, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Swampert, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Camerupt, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Flygon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Whiscash, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Torterra, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Garchomp, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Hippopotas, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gliscor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Excadrill, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golurk, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Diggersby, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ursaluna, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Quagsire,
        Pk.Marowak,
        Pk.Dugtrio,
        Pk.Swinub,
        Pk.Numel,
        Pk.Baltoy,
        Pk.Vibrava,
        Pk.Piloswine,
        Pk.Rhydon,
        Pk.Drilbur,
        Pk.Hippopotas,
        Pk.Gible,
        Pk.Trapinch,
        Pk.Phanpy,
        Pk.Gligar,
        Pk.Wooper,
        Pk.Rhyhorn,
        Pk.Cubone,
        Pk.Onix,
        //Pk.Geodude
        //Pk.Diglett
        //Pk.Sandshrew
      ]
    }
  },
  TRGhost: {
    allPokemon: [{
      species: Pokemon(P.Misdreavus, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dusclops, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sableye, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Banette, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mismagius, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gengar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Marowak, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Drifblim, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dusknoir, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Chandelure, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Annihilape, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Froslass, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Misdreavus,
        Pk.Gastly,
        Potw(Pk.Marowak,{form:'alolan'}),
        Pk.Sableye,
        Pk.Shuppet,
        Pk.Banette,
        Pk.Duskull,
        Pk.Drifloon,
        Pk.Litwick,
      ]
    }
  },
  TRNormal: {
    allPokemon: [{
      species: Pokemon(P.Furret, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dunsparce, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Stantler, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aipom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Miltank, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Smeargle, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ursaring, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Teddiursa, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Delcatty, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Meowth, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Spearow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Zangoose, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Pidgeotto, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dodrio, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Raticate, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Farfetchd, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Kangaskhan, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Lickitung, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Chansey, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Swellow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Snorlax, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tauros, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Raticate, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Porygon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Girafarig, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Linoone, {variant: 1,form:'galarian'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Slaking, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Exploud, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Staraptor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Bibarel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ambipom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Purugly, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Porygon_Z, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Watchog, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Unfezant, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Diggersby, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Obstagoon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ursaluna, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Toucannon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Furret,
        Pk.Stantler,
        Pk.Miltank,
        Pk.Delcatty,
        Pk.Pidgeotto,
        Pk.Dodrio,
        Pk.Pidgey,
        Pk.Rattata,
        Pk.Raticate,
        Pk.Spearow,
        Pk.Meowth,
        Pk.Porygon,
        Pk.Snorlax,
        Pk.Aipom,
        Pk.Teddiursa,
        Pk.Zangoose,
        Pk.Farfetchd,
        Pk.Kangaskhan,
        Pk.Lickitung,
        Pk.Chansey,
        Pk.Swellow,
        Pk.Tauros,
        Pk.Stantler,
        //Pk.zigzagoon-g
        Pk.Taillow,
        Pk.Slakoth,
        Pk.Whismur,
        Pk.Bidoof,
        Pk.Pikipek,
      ]
    }
  },
  TRBug: {
    allPokemon: [{
      species: Pokemon(P.Yanma, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Forretress, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ariados, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Heracross, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Shuckle, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ledian, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Parasect, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Beedrill, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Butterfree, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Venomoth, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Scyther, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Scizor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Armaldo, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Skorupi, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Crustle, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Escavalier, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Galvantula, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Accelgor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Grubbin, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Yanma,
        Pk.Ledian,
        Pk.Forretress,
        Pk.Ariados,
        Pk.Heracross,
        Pk.Shuckle,
        Pk.Scizor,
        Pk.Ledyba,
        Pk.Spinarak,
        Pk.Pineco,
        Pk.Paras,
        Pk.Beedrill,
        Pk.Butterfree,
        Pk.Venomoth,
        Pk.Pinsir,
        Pk.Scyther,
        Pk.Venonat,
        Pk.Caterpie,
        Pk.Weedle,
        Pk.Anorith,
        Pk.Skorupi,
        Pk.Dwebble,
        Pk.Karrablast,
        Pk.Joltik,
        Pk.Shelmet,
        Pk.Grubbin,
      ]
    }
  },
  TRPoison: {
    allPokemon: [{
      species: Pokemon(P.Qwilfish, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ariados, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Swalot, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Roserade, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Muk, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Beedrill, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Venomoth, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Victreebel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Arbok, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Venusaur, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Nidoqueen, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Nidoking, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Vileplume, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tentacruel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Muk, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gengar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Weezing, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Weezing, {variant: 1,form:'galarian'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Crobat, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sneasel, {variant: 1,form:'hisuian'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Skuntank, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Drapion, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Scolipede, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Garbodor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Amoonguss, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Qwilfish,
        Pk.Ariados,
        Pk.Gulpin,
        Pk.Spinarak,
        Pk.Shroomish,
        Pk.Grimer,
        Pk.Beedrill,
        Pk.Venomoth,
        Pk.Venonat,
        Pk.Bellsprout,
        Pk.Weepinbell,
        Pk.Ekans,
        Pk.Arbok,
        Pk.Roselia,
        Pk.Bulbasaur,
        Pk.Weedle,
        Pk.Zubat,
        // Nidoran_F
        // Nidoran_M
        Pk.Oddish,
        Pk.Tentacool,
        Pk.Gastly,
        Pk.Koffing,
        // Sneasel-H
        Pk.Stunky,
        Pk.Skorupi,
        // Croagunk
        // Venipede
        // Trubblish
        // Foongus
      ]
    }
  },
  TRPsychic: {
    allPokemon: [{
      species: Pokemon(P.Medicham, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Metagross, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Claydol, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gardevoir, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gallade, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Xatu, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Starmie, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Exeggutor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mr_Mime, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Alakazam, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Slowbro, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Slowking, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Hypno, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Girafarig, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Grumpig, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gothitelle, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Reuniclus, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Malamar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Meditite,
        Pk.Baltoy,
        Pk.Ralts,
        Pk.Natu,
        Pk.Lunatone,
        Pk.Solrock,
        Pk.Drowzee,
        Pk.Hypno,
        Pk.Starmie,
        Pk.Mr_Mime,
        Pk.Exeggutor,
        Pk.Abra,
        Pk.Exeggcute,
        Pk.Girafarig,
        Pk.Spoink,
        Pk.Slowpoke,
        Pk.Gothita,
        Pk.Solosis,
        Pk.Inkay,
        /*
        Metagross
        */
      ]
    }
  },
  TRRock: {
    allPokemon:[{
      species: Pokemon(P.Sudowoodo, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tyranitar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Shuckle, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Lunatone, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Probopass, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Solrock, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Rhyperior, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golem, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golem, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Onix, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Omastar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aerodactyl, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aggron, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Cradily, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Armaldo, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Rampardos, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Bastiodon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gigalith, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Crustle, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Carracosta, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Archeops, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tyrantrum, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aurorus, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Sudowoodo,
        Pk.Shuckle,
        Pk.Lunatone,
        Pk.Solrock,
        Pk.Nosepass,
        Pk.Magcargo,
        Pk.Rhydon,
        Pk.Geodude,
        Pk.Onix,
        Pk.Rhyhorn,
        Pk.Aron,
        Potw(Pk.Geodude,{form:'alolan'}),
        Pk.Lileep,
        Pk.Anorith,
        Pk.Omanyte,
        Pk.Aerodactyl,
        /*
        Tyranitar
        Cranidos
        Shieldon
        Roggenrolla
        Dwebble
        Tirtouga
        Archen
        Tyrunt
        Amaura
        */
      ]
    }
  },
  TRIce: {
    allPokemon: [{
      species: Pokemon(P.Piloswine, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mamoswine, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Delibird, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Weavile, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Walrein, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dewgong, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Cloyster, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Lapras, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ninetales, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Glalie, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Froslass, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Abomasnow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aurorus, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Piloswine,
        Pk.Sneasel,
        Pk.Delibird,
        Pk.Spheal,
        Pk.Snorunt,
        Pk.Swinub,
        Pk.Lapras,
        Pk.Seel,
        Pk.Shellder,
        Pk.Snover,
        Potw(Pk.Vulpix,{form:'alolan'}),
        Pk.Amaura,
      ]
    }
  },
  TRDark: {
    allPokemon: [{
      species: Pokemon(P.Sneasel, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Weavile, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tyranitar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Honchkrow, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Absol, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Houndoom, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mightyena, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Shiftry, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sharpedo, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sableye, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Raticate, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Muk, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Obstagoon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Crawdaunt, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Skuntank, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Drapion, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Liepard, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Malamar, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Zweilous, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Sneasel,
        Pk.Murkrow,
        Pk.Absol,
        Pk.Houndoom,
        Pk.Poochyena,
        Pk.Houndour,
        Pk.Carvanha,
        Pk.Sableye,
        Pk.Stunky,
        Pk.Purrloin,
        Pk.Inkay,
        Pk.Deino,
        Potw(Pk.Rattata,{form:'alolan'}),
        Potw(Pk.Grimer,{form:'alolan'}),
        Potw(Pk.Zigzagoon,{form:'galarian'}),
        /*
        Tyranitar
        */
      ]
    }
  },
  TRSteel: {
    allPokemon: [{
      species: Pokemon(P.Forretress, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Skarmory, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Metagross, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mawile, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Probopass, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Magnezone, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Steelix, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Scizor, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Aggron, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Bastiodon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Excadrill, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Escavalier, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ferrothorn, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Forretress,
        Pk.Skarmory,
        Pk.Mawile,
        Pk.Magnemite,
        Pk.Magneton,
        Pk.Aron,
        Pk.Ferroseed,
        Pk.Shieldon,
        /*
        Metagross
        */
      ]
    }
  },
  TRFairy: {
    allPokemon: [{
      species: Pokemon(P.Granbull, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Togetic, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Togekiss, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Gardevoir, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Mr_Mime, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Ninetales, {variant: 1,form:'alolan'}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Granbull,
        Pk.Togepi,
        Pk.Ralts,
        Pk.Mawile,
        Pk.Togetic,
        Pk.Mr_Mime,
      ]
    }
  },
  TRDragon: {
    allPokemon: [{
      species: Pokemon(P.Altaria, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Dragonite, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Salamence, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Flygon, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Kingdra, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Garchomp, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Tyrantrum, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Zweilous, {variant: 1}, [], [], ['💔']),
      heldItem: 'lifeorb',
    },],
    prizes: {
      skipPokegear,
      item: ['energyroot'],
      shadowPokemon: [
        Pk.Altaria,
        Pk.Vibrava,
        Pk.Salamence,
        Pk.Dragonite,
        Pk.Dratini,
        Pk.Bagon,
        Pk.Gible,
        Pk.Tyrunt,
        /*
        Deino,
        */
      ]
    }
  },
  /*
  Archer: {
    allPokemon: [{
      species: Pokemon(P.Golbat, {variant: 1}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Weezing, {variant: 1}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Houndoom, {variant: 1}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Electrode, {variant: 1}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Magmortar, {variant: 1}),
      heldItem: 'lifeorb',
    },{
      // Adventures
      species: Pokemon(P.Crobat, {variant: 1}),
      heldItem: 'lifeorb',
    },]
  },
  Ariana: {
    allPokemon: [{
      species: Pokemon(P.Muk, {variant: 2}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Arbok, {variant: 2}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Vileplume, {variant: 2}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Honchkrow, {variant: 2}),
      heldItem: 'lifeorb',
    },]
  },
  Petrel: {
    allPokemon: [{
      species: Pokemon(P.Weezing, {variant: 3}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golbat, {variant: 3}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Raticate, {variant: 3}),
      heldItem: 'lifeorb',
    },]
  },
  Proton: {
    allPokemon: [{
      species: Pokemon(P.Weezing, {variant: 4}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Golbat, {variant: 4}),
      heldItem: 'lifeorb',
    },]
  },
  */
  Falkner: {
    allPokemon: [{
      species: Pokemon(P.Pidgeotto, {variant: 1}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Staraptor, {variant: 1}),
      heldItem: 'sharpbeak',
    },{
      species: Pokemon(P.Noctowl, {variant: 1}),
      heldItem: 'ganlon',
    },{
      species: Pokemon(P.Swellow, {variant: 1}),
      heldItem: 'flameorb',
    },{
      species: Pokemon(P.Honchkrow, {variant: 1}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Pelipper, {variant: 1}),
    },{
      species: Pokemon(P.Pidgeot, {variant: 1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Fearow, {variant: 1}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Dodrio, {variant: 1}),
      heldItem: 'wacan',
    },{
      species: Pokemon(P.Xatu, {variant: 1}),
      heldItem: 'petaya',
    },{
      species: Pokemon(P.Crobat, {variant: 1}),
      heldItem: 'redcard',
    },{
      species: Pokemon(P.Aerodactyl, {variant: 1}),
      heldItem: 'focusband',
    },{
      species: Pokemon(P.Lugia, {variant: 1}),
      heldItem: 'leftovers',
    },{
      // From manga
      species: Pokemon(P.Skarmory, {variant: 1}),
      heldItem: 'metalcoat',
    },{
      species: Pokemon(P.Articuno, {variant: 1}),
      heldItem: 'nevermeltice',
    },{
      // From TCG
      species: Pokemon(P.Farfetchd, {variant: 1}),
      heldItem: 'leek',
    },{
      species: Pokemon(P.Togetic, {variant: 1}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Delibird, {variant: 1}),
      heldItem: 'lifeorb',
    },],
    prizes: {
      item: ['sharpbeak', 'tm-Mud-Slap'],
      pokegearId: gold10P('PKGR_FALKNER', 'PKGR_FALKNER_GOLD'),
    }
  },
  Bugsy: {
    allPokemon: [{
      species: Pokemon(P.Metapod, {variant: 2}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Kakuna, {variant: 2}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Scyther, {variant: 2}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Scizor, {variant: 2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Shedinja, {variant: 2}),
      heldItem: 'focusband',
    },{
      species: Pokemon(P.Yanmega, {variant: 2}),
      heldItem: 'charti',
    },{
      species: Pokemon(P.Pinsir, {variant: 2}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Heracross, {variant: 2}),
      heldItem: 'coba',
    },{
      species: Pokemon(P.Vespiquen, {variant: 2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Shuckle, {variant: 2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Forretress, {variant: 2}),
      heldItem: 'apicot',
    },{
      species: Pokemon(P.Armaldo, {variant: 2}),
      heldItem: 'quickclaw',
    },{
      // Masters EX
      species: Pokemon(P.Beedrill, {variant: 2}),
      heldItem: 'beedrillite',
    },{
      species: Pokemon(P.Kricketune, {variant: 2}),
      heldItem: 'metronome',
    },{
      // Via anime
      species: Pokemon(P.Spinarak, {variant: 2}),
      heldItem: 'poisonbarb',
    },{
      // Via Manga
      species: Pokemon(P.Unown, {variant: 2,form:'g'}),
      heldItem: 'leftovers',
    },{
      // Via TCG
      species: Pokemon(P.Ledian, {variant: 2}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Butterfree, {variant: 2}),
      heldItem: 'brightpowder',
    },],
    prizes: {
      item: ['silverpowder', 'tm-Fury Cutter'],
      pokegearId: gold10P('PKGR_BUGSY', 'PKGR_BUGSY_GOLD'),
    }
  },
  Whitney: {
    allPokemon: [{
      species: Pokemon(P.Clefairy,{variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Miltank,{variant:1}), // has rollout
      heldItem: 'metronome',
    },{
      species: Pokemon(P.Girafarig,{variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Lickilicky,{variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Bibarel,{variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Delcatty,{variant:3}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Clefable,{variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Miltank,{variant:3}),
      heldItem: 'lum',
    },{
      species: Pokemon(P.Wigglytuff,{variant:3}),
      heldItem: 'normalgem',
    },{
      species: Pokemon(P.Tauros,{variant:3}),
      heldItem: 'lum',
    },{
      species: Pokemon(P.Ambipom,{variant:3}),
      heldItem: 'tm-Aerial Ace',
    },{
      species: Pokemon(P.Ursaring,{variant:3}),
      heldItem: 'chople',
    },{
      species: Pokemon(P.Blissey,{variant:3}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Lopunny,{variant:3}),
      heldItem: 'chople',
    },{
      species: Pokemon(P.Watchog,{variant:3}),
      heldItem: 'focusband',
    },{
      species: Pokemon(P.Cinccino,{variant:3}),
      heldItem: 'silkscarf',
    },{
      // From Masters EX
      species: Pokemon(P.Sawsbuck,{variant:3,form:'winter'}),
      heldItem: 'tr-Grass Whistle',
    },{
      // From anime
      species: Pokemon(P.Nidorina,{variant:3}),
      heldItem: 'eviolite',
    },{
      // From manga
      species: Pokemon(P.Smeargle,{variant:3}),
      heldItem: 'quickclaw',
    },{
      species: Pokemon(P.Ditto,{variant:3}),
      heldItem: 'metalpowder',
    },{
      species: Pokemon(P.Magby,{variant:3}),
      heldItem: 'focusband',
    },{
      // From TCG
      species: Pokemon(P.Persian,{variant:3}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Furret,{variant:3}),
      heldItem: 'lifeorb',
    }],
    prizes: {
      item: ['silkscarf', 'tm-Rollout'],
      pokegearId: gold10P('PKGR_WHITNEY', 'PKGR_WHITNEY_GOLD'),
    }
  },
  Morty: {
    allPokemon: [{
      species: Pokemon(P.Haunter,{variant:4}),
      heldItem: 'eviolite'
    },{
      species: Pokemon(P.Gengar,{variant:4}),
      heldItem: 'petaya',
    },{
      species: Pokemon(P.Drifblim,{variant:4}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Dusknoir,{variant:4}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Mismagius,{variant:4}),
      heldItem: 'kasib'
    },{
      species: Pokemon(P.Sableye,{variant:4}),
      heldItem: 'ganlon'
    },{
      species: Pokemon(P.Banette,{variant:4}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Froslass,{variant:4}),
      heldItem: 'icegem',
    },{
      species: Pokemon(P.Chandelure,{variant:4}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Cofagrigus,{variant:4}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Jellicent,{variant:4}),
      heldItem: 'watergem'
    },{
      // Masters EX
      species: Pokemon(P.Banette,{variant:4}),
      heldItem: 'banetteite',
    },{
      species: Pokemon(P.Ho_Oh,{variant:4,shiny:true}),
      heldItem: 'charcoal',
    },{
      species: Pokemon(P.Typhlosion,{variant:4,form:'hisuian'}),
      heldItem: 'charcoal'
    }, {
      // Via TCG
      species: Pokemon(P.Ninetales,{variant:4}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Hypno,{variant:4}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Noctowl,{variant:4}),
      heldItem: 'sharpbeak'
    },{
      species: Pokemon(P.Murkrow,{variant:4}),
      heldItem: 'eviolite'
    },{
      species: Pokemon(P.Marowak,{variant:4}),
      heldItem: 'thickclub'
    },],
    prizes: {
      item: ['spelltag', 'tm-Shadow Ball'],
      pokegearId: gold10P('PKGR_MORTY', 'PKGR_MORTY_GOLD'),
    }
  },
  Chuck: {
    allPokemon: [{
      species: Pokemon(P.Poliwrath,{variant:1}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Primeape,{variant:1}),
      heldItem: 'punchingglove',
    }, {
      species: Pokemon(P.Medicham,{variant:1}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Hitmonchan,{variant:1}),
      heldItem: 'punchingglove',
    }, {
      species: Pokemon(P.Hitmonlee,{variant:1}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Breloom,{variant:1}),
      heldItem: 'toxicorb',
    }, {
      species: Pokemon(P.Machamp,{variant:1}),
      heldItem: 'payapa',
    }, {
      species: Pokemon(P.Hitmontop,{variant:1}),
      heldItem: 'rockgem', // for stone edge
    }, {
      species: Pokemon(P.Conkeldurr,{variant:1}),
      heldItem: 'fightinggem',
    }, {
      // Via TCG
      species: Pokemon(P.Rhydon,{variant:1}),
      heldItem: 'groundgem',
    }, {
      species: Pokemon(P.Tauros,{variant:1}),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Granbull,{variant:1}),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Donphan,{variant:1}),
      heldItem: 'rockyhelmet',
    },],
    prizes: {
      item: ['blackbelt', 'tm-Dynamic Punch'],
      pokegearId: gold10P('PKGR_CHUCK', 'PKGR_CHUCK_GOLD'),
    },
  },
  Jasmine: {
    allPokemon: [{
      species: Pokemon(P.Magneton,{variant:2}),
      heldItem: 'eviolite'
    }, {
      species: Pokemon(P.Steelix,{variant:2}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Metagross,{variant:2}),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Magnezone,{variant:2}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Skarmory,{variant:2}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Bronzong,{variant:2}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Empoleon,{variant:2}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Forretress,{variant:2}),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Mawile,{variant:1}),
      heldItem: 'darkgem', // Has Crunch
    }, {
      species: Pokemon(P.Lucario,{variant:2}),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Klinklang,{variant:2}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Ferrothorn,{variant:2}),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Excadrill,{variant:2}),
      heldItem: 'chople',
    }, {
    // Via Masters EX
      species: Pokemon(P.Celesteela,{variant:2}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Ampharos,{variant:2}),
      heldItem: 'ampharosite',
    }, {
      // Via manga
      species: Pokemon(P.Togetic,{variant:2}),
      heldItem: 'eviolite',
    }, {
      // Via TCG
      species: Pokemon(P.Raichu,{variant:2}),
      heldItem: 'lightball',
    }, {
      species: Pokemon(P.Electabuzz,{variant:2}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Jolteon,{variant:2}),
      heldItem: 'magnet',
    }],
    prizes: {
      item: ['metalcoat', 'tm-Iron Tail'],
      pokegearId: gold10P('PKGR_JASMINE', 'PKGR_JASMINE_GOLD'),
    }
  },
  Pryce: {
    allPokemon: [{
      species: Pokemon(P.Dewgong,{variant:3}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Piloswine,{variant:3}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Abomasnow,{variant:3}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Glalie,{variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Froslass,{variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Walrein,{variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Mamoswine,{variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Jynx,{variant:3}),
      heldItem: 'psychicgem',
    },{
      species: Pokemon(P.Cloyster,{variant:3}),
      heldItem: 'salac',
    },{
      species: Pokemon(P.Lapras,{variant:3}),
      heldItem: 'petaya',
    },{
      species: Pokemon(P.Weavile,{variant:3}),
      heldItem: 'darkgem',
    },{
      species: Pokemon(P.Lapras,{variant:3}),
      heldItem: 'chesto',
    },{
      // via manga
      species: Pokemon(P.Delibird,{variant:3}),
      heldItem: 'nugget',
    },{
      species: Pokemon(P.Celebi,{variant:3}),
      heldItem: 'grassgem',
    },{
      // via tcg
      species: Pokemon(P.Articuno,{variant:3}),
      heldItem: 'sitrus',
    }],
    prizes: {
      item: ['nevermeltice', 'tm-Icy Wind'],
      pokegearId: gold10P('PKGR_PRYCE', 'PKGR_PRYCE_GOLD'),
    }
  },
  Clair: {
    allPokemon: [{
      species: Pokemon(P.Gyarados,{variant:4})
    },{
      species: Pokemon(P.Dragonair,{variant:4})
    },{
      species: Pokemon(P.Kingdra,{variant:4}),
      heldItem: 'haban'
    },{
      species: Pokemon(P.Aerodactyl,{variant:4})
    },{
      species: Pokemon(P.Charizard,{variant:4})
    },{
      species: Pokemon(P.Dragonite,{variant:4}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Altaria,{variant:2}),
      heldItem: 'firegem', // var2 has Heat Wave
    },{
      species: Pokemon(P.Salamence,{variant:4}),
      heldItem: 'petaya',
    },{
      species: Pokemon(P.Druddigon,{variant:4}),
      heldItem: 'salac',
    },{
      species: Pokemon(P.Garchomp,{variant:4}),
      heldItem: 'yache',
    },{
      // via Masters EX
      species: Pokemon(P.Drampa,{variant:4})
    },{
      // via anime
      species: Pokemon(P.Druddigon,{variant:4,shiny:true}),
      heldItem: 'rockyhelmet',
    },{
      // via tcg
      species: Pokemon(P.Blastoise,{variant:4}),
      heldItem: 'mysticwater',
    },{
      species: Pokemon(P.Jynx,{variant:4}),
      heldItem: 'nevermeltice',
    },{
      species: Pokemon(P.Politoed,{variant:4}),
      heldItem: 'mysticwater',
    },{
      species: Pokemon(P.Mantine,{variant:4}),
      heldItem: 'salac',
    },],
    prizes: {
      item: ['dragonfang', 'tm-Dragon Breath'],
      pokegearId: gold10P('PKGR_CLAIR', 'PKGR_CLAIR_GOLD'),
    }
  },
  Will: {
    allPokemon: [{
      species: Pokemon(P.Xatu,{variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Jynx,{variant:1}),
    },{
      species: Pokemon(P.Slowbro,{variant:1}),
    },{
      species: Pokemon(P.Exeggutor,{variant:1}),
    },{
      species: Pokemon(P.Bronzong,{variant:1}),
    },{
      species: Pokemon(P.Grumpig,{variant:1}),
    },{
      species: Pokemon(P.Gardevoir,{variant:1}),
    },{
      // In Manga
      species: Pokemon(P.Lugia,{variant:1}),
    },{
      // via TCG
      species: Pokemon(P.Slowking,{variant:1}),
    },{
      species: Pokemon(P.Espeon,{variant:1}),
    },{
      species: Pokemon(P.Girafarig,{variant:1}),
    },],
    prizes: {
      item: ['twistedspoon'],
      pokegearId: gold10P('PKGR_WILL', 'PKGR_WILL_GOLD'),
    }
  },
  Karen: {
    allPokemon: [{
      species: Pokemon(P.Umbreon,{variant:2}),
    },{
      species: Pokemon(P.Vileplume,{variant:2}),
    },{
      species: Pokemon(P.Murkrow,{variant:2}),
      heldItem: 'eviolite',
    },{
      species: Pokemon(P.Gengar,{variant:2}),
    },{
      species: Pokemon(P.Houndoom,{variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Weavile,{variant:2}),
    },{
      species: Pokemon(P.Absol,{variant:2}),
    },{
      species: Pokemon(P.Spiritomb,{variant:2}),
    },{
      species: Pokemon(P.Honchkrow,{variant:2}),
    },{
      // via Masters EX
      species: Pokemon(P.Houndoom,{variant:2}),
      heldItem: 'houndoomite',
    },{
      // via Manga
      species: Pokemon(P.Ho_Oh,{variant:2}),
      heldItem: 'charcoal',
    },{
      // via TCG
      species: Pokemon(P.Rapidash,{variant:2}),
    },{
      species: Pokemon(P.Magmar,{variant:2}),
    },{
      species: Pokemon(P.Tyranitar,{variant:2}),
    },{
      species: Pokemon(P.Flareon,{variant:2}),
    },],
    prizes: {
      item: ['blackglasses'],
      pokegearId: gold10P('PKGR_KAREN', 'PKGR_KAREN_GOLD'),
    }
  },
  Eusine: {
    allPokemon: [{
      species: Pokemon(P.Hypno,{variant:5}),
    },{
      species: Pokemon(P.Gengar,{variant:5}),
    },{
      species: Pokemon(P.Electrode,{variant:5}),
    },{
      species: Pokemon(P.Suicune,{variant:5}),
    },{
      species: Pokemon(P.Alakazam,{variant:5}),
    },{
      species: Pokemon(P.Jumpluff,{variant:5}),
    },{
      // In Masters EX
      species: Pokemon(P.Suicune,{variant:5,shiny:true}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_EUSINE', 'PKGR_EUSINE_GOLD'),
    }
  },
  Gold: {
    // Also Ethan in Masters EX
    allPokemon: [{
      species: Pokemon(P.Ambipom,{variant:1}),
    },{
      species: Pokemon(P.Politoed,{variant:1}),
    },{
      species: Pokemon(P.Typhlosion,{variant:1}),
    },{
      species: Pokemon(P.Sunflora,{variant:1}),
    },{
      species: Pokemon(P.Togekiss,{variant:1}),
    },{
      species: Pokemon(P.Pichu,{variant:1}),
    },{
      species: Pokemon(P.Mantine,{variant:1}),
    },{
      species: Pokemon(P.Ursaring,{variant:1}),
    },{
      species: Pokemon(P.Kingdra,{variant:1}),
    },{
      species: Pokemon(P.Octillery,{variant:1}),
    },{
      species: Pokemon(P.Lanturn,{variant:1}),
    },{
      species: Pokemon(P.Murkrow,{variant:1}),
    },{
      species: Pokemon(P.Raikou,{variant:1}),
    },{
      species: Pokemon(P.Dragonite,{variant:1}),
    },{
      species: Pokemon(P.Lickitung,{variant:1}),
    },{
      species: Pokemon(P.Sandshrew,{variant:1}),
    },{
      species: Pokemon(P.Oddish,{variant:1}),
    },{
      species: Pokemon(P.Krabby,{variant:1}),
    },{
      species: Pokemon(P.Chansey,{variant:1}),
    },{
      species: Pokemon(P.Weedle,{variant:1}),
    },{
      species: Pokemon(P.Exeggcute,{variant:1}),
    },{
      species: Pokemon(P.Kakuna,{variant:1}),
    },{
      species: Pokemon(P.Drowzee,{variant:1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_GOLD', 'PKGR_GOLD_GOLD'),
    }
  },
  Silver: {
    allPokemon: [{
      species: Pokemon(P.Weavile,{variant:2}),
    },{
      species: Pokemon(P.Kingdra,{variant:1}),
    },{
      species: Pokemon(P.Honchkrow,{variant:1}),
    },{
      species: Pokemon(P.Feraligatr,{variant:1}),
    },{
      species: Pokemon(P.Gyarados,{variant:1, shiny: true}),
    },{
      species: Pokemon(P.Ursaring,{variant:1}),
    },{
      species: Pokemon(P.Entei,{variant:1}),
    },{
      // in masters ex
      species: Pokemon(P.Crobat,{variant:1}),
    },{
      species: Pokemon(P.Tyranitar,{variant:1}),
      heldItem: 'tyranitarite',
    },],
    prizes: {
      pokegearId: gold10P('PKGR_SILVER', 'PKGR_SILVER_GOLD'),
    }
  },
  Crystal: {
    // Kris in Masters EX
    allPokemon: [{
      species: Pokemon(P.Smoochum,{variant:1}),
    },{
      species: Pokemon(P.Arcanine,{variant:1}),
    },{
      species: Pokemon(P.Parasect,{variant:1}),
    },{
      species: Pokemon(P.Cubone,{variant:1}),
    },{
      species: Pokemon(P.Hitmonlee,{variant:1}),
    },{
      species: Pokemon(P.Xatu,{variant:1}),
    },{
      species: Pokemon(P.Meganium,{variant:1}),
    },{
      species: Pokemon(P.Mr_Mime,{variant:1}),
    },{
      species: Pokemon(P.Blissey,{variant:1}),
    },{
      species: Pokemon(P.Rapidash,{variant:1}),
    },{
      species: Pokemon(P.Starmie,{variant:1}),
    },{
      species: Pokemon(P.Alakazam,{variant:1}),
    },{
      species: Pokemon(P.Donphan,{variant:1}),
    },{
      species: Pokemon(P.Shedinja,{variant:1}),
    },{
      species: Pokemon(P.Metagross,{variant:1}),
    },{
      species: Pokemon(P.Suicune,{variant:1}),
    },{
      // In Masters EX
      species: Pokemon(P.Jolteon,{variant:1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_CRYSTAL', 'PKGR_CRYSTAL_GOLD'),
    }
  },
  YoungsterJoey: {
    allPokemon: [{
      species: Pokemon(P.Rattata,{variant:1}),
    },{
      species: Pokemon(P.Rattata,{variant:2}),
    },{
      species: Pokemon(P.Rattata,{variant:3}),
    },{
      species: Pokemon(P.Rattata,{variant:4}),
    },{
      species: Pokemon(P.Rattata,{variant:5}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_JOEY', 'PKGR_JOEY_GOLD'),
    }
  },
  Roxanne: {
    allPokemon: [{
      species: Pokemon(P.Golem,{variant:1}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Nosepass,{variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Aerodactyl,{variant:1}),
    },{
      species: Pokemon(P.Omastar,{variant:1}),
    },{
      species: Pokemon(P.Kabutops,{variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Steelix,{variant:1}),
    },{
      species: Pokemon(P.Probopass,{variant:1}),
      heldItem: 'shuca',
    },{
      species: Pokemon(P.Armaldo,{variant:1}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Cradily,{variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Aggron,{variant:1}),
      heldItem: 'chople',
    },{
      species: Pokemon(P.Relicanth,{variant:1}),
      heldItem: 'rindo',
    },{
      species: Pokemon(P.Carracosta,{variant:1}),
      heldItem: 'watergem',
    },{
      // Masters EX
      species: Pokemon(P.Runerigus,{variant:1}),
    },],
    prizes: {
      item: ['hardstone', 'tm-Rock Tomb'],
      pokegearId: gold10P('PKGR_ROXANNE', 'PKGR_ROXANNE_GOLD'),
    }
  },
  Brawly: {
    allPokemon: [{
      species: Pokemon(P.Machamp,{variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Hariyama,{variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Hitmonlee,{variant:2}),
      heldItem: 'choiceband'
    },{
      species: Pokemon(P.Hitmonchan,{variant:2}),
      heldItem: 'choiceband'
    },{
      species: Pokemon(P.Medicham,{variant:2}),
      heldItem: 'psychicgem',
    },{
      species: Pokemon(P.Hitmontop,{variant:2}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Breloom,{variant:2}),
      heldItem: 'coba'
    },{
      species: Pokemon(P.Heracross,{variant:2}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Scrafty,{variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Mienshao,{variant:2}),
      heldItem: 'lifeorb'
    },{
      // In Ruby-Sapphire Manga
      species: Pokemon(P.Sableye,{variant:2}),
      heldItem: 'ghostgem'
    },],
    prizes: {
      item: ['blackbelt', 'tm-Focus Punch'],
      pokegearId: gold10P('PKGR_BRAWLY', 'PKGR_BRAWLY_GOLD'),
    }
  },
  Wattson: {
    allPokemon: [{
      species: Pokemon(P.Magneton, {variant:3}),
      heldItem: 'eviolite'
    },{
      species: Pokemon(P.Electrode, {variant:3}),
      heldItem: 'shuca',
    },{
      species: Pokemon(P.Electivire, {variant:3}),
    },{
      species: Pokemon(P.Raichu, {variant:3}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Manectric, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Magnezone, {variant:3}),
      heldItem: 'airballoon'
    },{
      species: Pokemon(P.Plusle, {variant:3}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Minun, {variant:3}),
      heldItem: 'electricgem'
    },{
      species: Pokemon(P.Rotom, {variant:3,form:'wash'}),
      heldItem: 'widelens'
    },{
      species: Pokemon(P.Ampharos, {variant:3}),
      heldItem: 'expertbelt'
    },],
    prizes: {
      item: ['magnet', 'tm-Shock Wave'],
      pokegearId: gold10P('PKGR_WATTSON', 'PKGR_WATTSON_GOLD'),
    }
  },
  Flannery: {
    allPokemon: [{
      species: Pokemon(P.Torkoal, {variant:4}),
      heldItem: 'whiteherb',
    },{
      species: Pokemon(P.Magcargo, {variant:4}),
      heldItem: 'whiteherb'
    },{
      species: Pokemon(P.Arcanine, {variant:4}),
    },{
      species: Pokemon(P.Houndoom, {variant:4}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Rapidash, {variant:4}),
    },{
      species: Pokemon(P.Camerupt, {variant:4}),
      heldItem: 'passho'
    },{
      species: Pokemon(P.Blaziken, {variant:4}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Magmortar, {variant:4}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Chandelure, {variant:4}),
      heldItem: 'focusband'
    },{
      // In Manga
      species: Pokemon(P.Ninetales, {variant:4}),
    },],
    prizes: {
      item: ['charcoal', 'tm-Overheat'],
      pokegearId: gold10P('PKGR_FLANNERY', 'PKGR_FLANNERY_GOLD'),
    }
  },
  Norman: {
    allPokemon: [{
      species: Pokemon(P.Slaking, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Linoone, {variant:1}),
    },{
      species: Pokemon(P.Spinda, {variant:1,form:'a'}),
      heldItem: 'electricgem', // Thunder Punch
    },{
      species: Pokemon(P.Blissey, {variant:1}),
    },{
      species: Pokemon(P.Kangaskhan, {variant:1}),
    },{
      species: Pokemon(P.Tauros, {variant:1}),
    },{
      species: Pokemon(P.Castform, {variant:1}),
      heldItem: 'flyinggem', // hurricane
    },{
      species: Pokemon(P.Kecleon, {variant:1}),
      heldItem: 'ganlon'
    },{
      species: Pokemon(P.Exploud, {variant:1}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Zangoose, {variant:1}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Ambipom, {variant:1}),
      heldItem: 'normalgem',
    },{
      species: Pokemon(P.Bouffalant, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Staraptor, {variant:1}),
      heldItem: 'choiceband'
    },{
      species: Pokemon(P.Sawsbuck, {variant:1,form:'spring'}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Stoutland, {variant:1}),
      heldItem: 'sitrus'
    },{
      // Manga
      species: Pokemon(P.Sawsbuck, {variant:1,form:'winter'}),
    },],
    prizes: {
      item: ['silkscarf', 'tm-Facade'],
      pokegearId: gold10P('PKGR_NORMAN', 'PKGR_NORMAN_GOLD'),
    }
  },
  Winona: {
    allPokemon: [{
      species: Pokemon(P.Swellow, {variant:2}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Skarmory, {variant:2}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Pelipper, {variant:2}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Altaria, {variant:2}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Noctowl, {variant:2}),
    },{
      species: Pokemon(P.Tropius, {variant:2}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Dragonite, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Honchkrow, {variant:2}),
      heldItem: 'charti'
    },{
      species: Pokemon(P.Sigilyph, {variant:2}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Gyarados, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Rayquaza, {variant:2}),
      heldItem: 'dragongem'
    },{
      // In Anime
      species: Pokemon(P.Swellow, {variant:2,shiny:true}),
      heldItem: 'flyinggem'
    },{
      // In Manga
      species: Pokemon(P.Masquerain, {variant:2}),
    },{
      species: Pokemon(P.Beautifly, {variant:2}),
    },],
    prizes: {
      item: ['sharpbeak', 'tm-Aerial Ace'],
      pokegearId: gold10P('PKGR_WINONA', 'PKGR_WINONA_GOLD'),
    }
  },
  'Tate and Liza': {
    allPokemon: [{
      species: Pokemon(P.Lunatone, {variant:3}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Solrock, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Hypno, {variant:3}),
    },{
      species: Pokemon(P.Claydol, {variant:3}),
    },{
      species: Pokemon(P.Slowking, {variant:3}),
    },{
      species: Pokemon(P.Xatu, {variant:3}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Chimecho, {variant:3}),
      heldItem: 'colbur'
    },{
      species: Pokemon(P.Grumpig, {variant:3}),
      heldItem: 'ganlon'
    },{
      species: Pokemon(P.Gallade, {variant:3}),
      heldItem: 'kasib'
    },{
      species: Pokemon(P.Claydol, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Bronzong, {variant:3}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Reuniclus, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Gardevoir, {variant:3}),
      heldItem: 'psychicgem',
    },{
      species: Pokemon(P.Gothitelle, {variant:3}),
      heldItem: 'leftovers'
    },{
      // Masters EX
      species: Pokemon(P.Jirachi, {variant:3}),
      heldItem: 'shellbell',
    },{
      species: Pokemon(P.Celesteela, {variant:3}),
      heldItem: 'airballoon'
    },],
    prizes: {
      item: ['twistedspoon', 'tm-Extrasensory'],
      pokegearId: gold10P('PKGR_TATE', 'PKGR_TATE_GOLD'),
    }
  },
  'Juan': {
    allPokemon: [{
      species: Pokemon(P.Lapras, {variant:4}),
    },{
      species: Pokemon(P.Whiscash, {variant:4}),
      heldItem: 'rindo'
    },{
      species: Pokemon(P.Politoed, {variant:4}),
      heldItem: 'widelens'
    },{
      species: Pokemon(P.Walrein, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Crawdaunt, {variant:4}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Kingdra, {variant:4}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Crawdaunt, {variant:4}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Huntail, {variant:4}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Gorebyss, {variant:4}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Relicanth, {variant:4}),
      // heldItem: 'damprock'
    },{
      // Anime
      species: Pokemon(P.Milotic, {variant:4}),
    },{
      species: Pokemon(P.Luvdisc, {variant:4}),
    },{
      species: Pokemon(P.Seaking, {variant:4}),
    },{
      species: Pokemon(P.Azumarill, {variant:4}),
    },{
      species: Pokemon(P.Wailord, {variant:4}),
    },{
      species: Pokemon(P.Corsola, {variant:4}),
    },{
      species: Pokemon(P.Lanturn, {variant:4}),
    },{
      species: Pokemon(P.Pelipper, {variant:4}),
    },{
      species: Pokemon(P.Masquerain, {variant:4}),
    },{
      species: Pokemon(P.Tentacruel, {variant:4}),
    },],
    prizes: {
      item: ['mysticwater', 'tm-Water Pulse'],
      pokegearId: gold10P('PKGR_JUAN', 'PKGR_JUAN_GOLD'),
    }
  },
  'Wallace': {
    allPokemon: [{
      species: Pokemon(P.Luvdisc, {variant:4}),
    },{
      species: Pokemon(P.Walrein, {variant:4}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Seaking, {variant:4}),
    },{
      species: Pokemon(P.Whiscash, {variant:4}),
    },{
      species: Pokemon(P.Milotic, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Wailord, {variant:5}),
    },{
      species: Pokemon(P.Tentacruel, {variant:5}),
    },{
      species: Pokemon(P.Ludicolo, {variant:5}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Gyarados, {variant:5}),
    },{
      species: Pokemon(P.Sharpedo, {variant:5}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Swampert, {variant:5}),
      heldItem: 'rindo'
    },{
      species: Pokemon(P.Starmie, {variant:4}),
      heldItem: 'expertbelt'
    },{
      // Masters EX
      species: Pokemon(P.Blacephalon, {variant:5}),
    },],
    prizes: {
      item: ['mysticwater', 'tm-Water Pulse'],
      pokegearId: gold10P('PKGR_WALLACE', 'PKGR_WALLACE_GOLD'),
    }
  },
  Wally: {
    allPokemon: [{
      species: Pokemon(P.Altaria, {variant:5}),
    },{
      species: Pokemon(P.Delcatty, {variant:5}),
    },{
      species: Pokemon(P.Roserade, {variant:5}),
    },{
      species: Pokemon(P.Magnezone, {variant:5}),
    },{
      species: Pokemon(P.Gardevoir, {variant:5}),
    },{
      species: Pokemon(P.Talonflame, {variant:5}),
    },{
      species: Pokemon(P.Azumarill, {variant:5}),
    },{
      species: Pokemon(P.Garchomp, {variant:5}),
    },{
      species: Pokemon(P.Gallade, {variant:5}),
      heldItem: 'galladeite'
    },{
      // Masters EX
      species: Pokemon(P.Gardevoir, {variant:5,shiny:true}),
      heldItem: 'gardevoirite'
    },],
    prizes: {
      item: ['galladeite'],
      pokegearId: gold10P('PKGR_WALLY', 'PKGR_WALLY_GOLD'),
    }
  },
  Sapphire: {
    // May
    allPokemon: [{
      species: Pokemon(P.Swellow, {variant:5}),
    },{
      species: Pokemon(P.Wailord, {variant:5}),
    },{
      species: Pokemon(P.Breloom, {variant:5}),
    },{
      species: Pokemon(P.Sceptile, {variant:5}),
      heldItem: 'sceptileite',
    },{
      species: Pokemon(P.Blaziken, {variant:5}),
      heldItem: 'blazikenite',
    },{
      species: Pokemon(P.Swampert, {variant:5}),
      heldItem: 'swampertite',
    },{
      species: Pokemon(P.Camerupt, {variant:5}),
    },{
      species: Pokemon(P.Tropius, {variant:5}),
    },{
      species: Pokemon(P.Pelipper, {variant:5}),
    },{
      species: Pokemon(P.Ludicolo, {variant:5}),
    },{
      species: Pokemon(P.Magcargo, {variant:5}),
    },{
      species: Pokemon(P.Raichu, {variant:5}),
    },{
      species: Pokemon(P.Claydol, {variant:5}),
      heldItem: 'lightclay',
    },{
      species: Pokemon(P.Exploud, {}),
      heldItem: 'assaultvest',
    },{
      // Masters EX
      species: Pokemon(P.Lopunny, {variant:5}),
      heldItem: 'lopunnyite'
    },{
      species: Pokemon(P.Latias, {variant:5}),
      heldItem: 'latiasite'
    },{
      species: Pokemon(P.Kyogre, {variant:5,shiny:true}),
      heldItem: 'blueorb'
    },{
      // OrAs Animated Trailer
      species: Pokemon(P.Altaria, {variant:5}),
      heldItem: 'altariaite'
    },{
      species: Pokemon(P.Audino, {variant:5}),
      heldItem: 'audinoite'
    },{
      // Pokemon Evolutions
      species: Pokemon(P.Aggron, {variant:5}),
    },{
      species: Pokemon(P.Beautifly, {variant:5}),
    },{
      species: Pokemon(P.Delcatty, {variant:5}),
    },{
      species: Pokemon(P.Venusaur, {variant:5}),
    },{
      species: Pokemon(P.Snorlax, {variant:5}),
    },{
      species: Pokemon(P.Blastoise, {variant:5}),
    },{
      species: Pokemon(P.Glaceon, {variant:5}),
    },{
      species: Pokemon(P.Donphan, {variant:5}),
    },{
      species: Pokemon(P.Gallade, {variant:5}),
      heldItem: 'galladeite',
    },{
      species: Pokemon(P.Relicanth, {variant:5}),
    },{
      species: Pokemon(P.Minun, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SAPPHIRE', 'PKGR_SAPPHIRE_GOLD'),
    }
  },
  Ruby: {
    // Brenden
    allPokemon: [{
      species: Pokemon(P.Swellow, {variant:5}),
    },{
      species: Pokemon(P.Wailord, {variant:5}),
    },{
      species: Pokemon(P.Breloom, {variant:5}),
    },{
      species: Pokemon(P.Sceptile, {variant:5}),
      heldItem: 'sceptileite',
    },{
      species: Pokemon(P.Blaziken, {variant:5}),
      heldItem: 'blazikenite',
    },{
      species: Pokemon(P.Swampert, {variant:5}),
      heldItem: 'swampertite',
    },{
      species: Pokemon(P.Camerupt, {variant:5}),
    },{
      species: Pokemon(P.Tropius, {variant:5}),
    },{
      species: Pokemon(P.Pelipper, {variant:5}),
    },{
      species: Pokemon(P.Ludicolo, {variant:5}),
    },{
      species: Pokemon(P.Magcargo, {variant:5}),
    },{
      species: Pokemon(P.Raichu, {variant:5}),
    },{
      species: Pokemon(P.Claydol, {variant:5}),
      heldItem: 'lightclay',
    },{
      species: Pokemon(P.Exploud, {}),
      heldItem: 'assaultvest',
    },{
      // Masters EX
      species: Pokemon(P.Latios, {variant:5}),
      heldItem: 'latiosite'
    },{
      species: Pokemon(P.Groudon, {variant:5,shiny:true}),
      heldItem: 'redorb'
    },{
      // Movie openings
      species: Pokemon(P.Shiftry, {variant:5}),
    },{
      species: Pokemon(P.Aggron, {variant:5}),
    },{
      species: Pokemon(P.Rhyperior, {variant:5}),
    },{
      // Pokemon Adventures
      species: Pokemon(P.Mightyena, {variant:5}),
    },{
      species: Pokemon(P.Delcatty, {variant:5}),
    },{
      species: Pokemon(P.Gardevoir, {variant:5}),
      heldItem: 'gardevoirite',
    },{
      species: Pokemon(P.Milotic, {variant:5}),
    },{
      species: Pokemon(P.Castform, {variant:5}),
    },{
      species: Pokemon(P.Plusle, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_RUBY', 'PKGR_RUBY_GOLD'),
    }
  },
  Sidney: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:1}),
    },{
      species: Pokemon(P.Shiftry, {variant:1}),
    },{
      species: Pokemon(P.Cacturne, {variant:1}),
    },{
      species: Pokemon(P.Sharpedo, {variant:1}),
    },{
      species: Pokemon(P.Absol, {variant:1}),
      heldItem: 'absolite'
    },{
      species: Pokemon(P.Crawdaunt, {variant:1}),
    },{
      species: Pokemon(P.Scrafty, {variant:1}),
    },{
      species: Pokemon(P.Zoroark, {variant:1}),
    },{
      species: Pokemon(P.Mandibuzz, {variant:1}),
    },{
      // Adventures
      species: Pokemon(P.Zoroark, {variant:1}),
    },{
      species: Pokemon(P.Registeel, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SIDNEY', 'PKGR_SIDNEY_GOLD'),
    }
  },
  Phoebe: {
    allPokemon: [{
      species: Pokemon(P.Dusclops, {variant:2}),
      heldItem: 'eviolite'
    },{
      species: Pokemon(P.Banette, {variant:2}),
    },{
      species: Pokemon(P.Sableye, {variant:2}),
      heldItem: 'sableyeite'
    },{
      species: Pokemon(P.Dusknoir, {variant:2}),
    },{
      species: Pokemon(P.Mismagius, {variant:2}),
    },{
      species: Pokemon(P.Drifblim, {variant:2}),
    },{
      species: Pokemon(P.Chandelure, {variant:2}),
    },{
      // Masters EX
      species: Pokemon(P.Cofagrigus, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PHOEBE', 'PKGR_PHOEBE_GOLD'),
    }
  },
  Glacia: {
    allPokemon: [{
      species: Pokemon(P.Glalie, {variant:3}),
      heldItem: 'glalieite'
    },{
      species: Pokemon(P.Walrein, {variant:3}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Froslass, {variant:3}),
    },{
      species: Pokemon(P.Abomasnow, {variant:3}),
    },{
      species: Pokemon(P.Beartic, {variant:3}),
    },{
      species: Pokemon(P.Vanilluxe, {variant:3}),
    },{
      species: Pokemon(P.Regice, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GLACIA', 'PKGR_GLACIA_GOLD'),
    }
  },
  Drake: {
    allPokemon: [{
      species: Pokemon(P.Shelgon, {variant:4}),
      heldItem: 'eviolite'
    },{
      species: Pokemon(P.Altaria, {variant:4}),
    },{
      species: Pokemon(P.Flygon, {variant:4}),
    },{
      species: Pokemon(P.Salamence, {variant:4}),
      heldItem: 'salamenceite'
    },{
      species: Pokemon(P.Kingdra, {variant:4}),
    },{
      species: Pokemon(P.Dragalge, {variant:4}),
    },{
      species: Pokemon(P.Haxorus, {variant:4}),
    },{
      // Regirock
      species: Pokemon(P.Regirock, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DRAKE', 'PKGR_DRAKE_GOLD'),
    }
  },
  Steven: {
    allPokemon: [{
      species: Pokemon(P.Skarmory, {variant:5}),
    },{
      species: Pokemon(P.Claydol, {variant:5}),
    },{
      species: Pokemon(P.Aggron, {variant:5}),
      heldItem: 'airballoon',
    },{
      species: Pokemon(P.Cradily, {variant:5}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Armaldo, {variant:5}),
      heldItem: 'whiteherb',
    },{
      species: Pokemon(P.Metagross, {variant:5}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Archeops, {variant:5}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Excadrill, {variant:5}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Metagross, {variant:5,shiny:true}),
      heldItem: 'metagrossite'
    },{
      species: Pokemon(P.Carbink, {variant:5}),
    },{
      species: Pokemon(P.Aerodactyl, {variant:5}),
      heldItem: 'focusband'
    },{
      // Masters EX
      species: Pokemon(P.Sandslash, {variant:5,form:'alolan'}),
    },{
      species: Pokemon(P.Rayquaza, {variant:5,shiny:true}),
      heldItem: 'tm-Dragon Ascent'
    },{
      species: Pokemon(P.Stoutland, {variant:5,shiny:true}),
    },{
      species: Pokemon(P.Deoxys, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_STEVEN', 'PKGR_STEVEN_GOLD'),
    }
  },
  Emerald: {
    allPokemon: [{
      species: Pokemon(P.Sceptile, {variant:5}),
    },{
      species: Pokemon(P.Sudowoodo, {variant:5}),
    },{
      species: Pokemon(P.Dusclops, {variant:5}),
    },{
      species: Pokemon(P.Snorlax, {variant:5}),
    },{
      species: Pokemon(P.Mr_Mime, {variant:5}),
    },{
      species: Pokemon(P.Mantine, {variant:5}),
    },{
      species: Pokemon(P.Latios, {variant:5}),
    },{
      species: Pokemon(P.Latias, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_EMERALD', 'PKGR_EMERALD_GOLD'),
    }
  },
  Tabitha: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:1}),
    },{
      species: Pokemon(P.Camerupt, {variant:1}),
    },{
      species: Pokemon(P.Golbat, {variant:1}),
    },{
      species: Pokemon(P.Swellow, {variant:1}),
    },{
      species: Pokemon(P.Torkoal, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_TABITHA', 'PKGR_TABITHA_GOLD'),
    }
  },
  Courtney: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:3}),
    },{
      species: Pokemon(P.Camerupt, {variant:3}),
      heldItem: 'cameruptite'
    },{
      species: Pokemon(P.Golbat, {variant:3}),
    },{
      species: Pokemon(P.Swellow, {variant:3}),
    },{
      species: Pokemon(P.Ninetales, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_COURTNEY', 'PKGR_COURTNEY_GOLD'),
    }
  },
  Maxie: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:5}),
    },{
      species: Pokemon(P.Crobat, {variant:5}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Camerupt, {variant:5}),
      heldItem: 'cameruptite'
    },{
      species: Pokemon(P.Weezing, {variant:5}),
    },{
      species: Pokemon(P.Groudon, {variant:5}),
    },{
      species: Pokemon(P.Swellow, {variant:5}),
    },{
      species: Pokemon(P.Houndoom, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MAXIE', 'PKGR_MAXIE_GOLD'),
    }
  },
  Matt: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:1}),
    },{
      species: Pokemon(P.Sharpedo, {variant:1}),
    },{
      species: Pokemon(P.Golbat, {variant:1}),
    },{
      species: Pokemon(P.Azumarill, {variant:1}),
    },{
      species: Pokemon(P.Flygon, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MATT', 'PKGR_MATT_GOLD'),
    }
  },
  Shelly: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:3}),
    },{
      species: Pokemon(P.Sharpedo, {variant:3}),
    },{
      species: Pokemon(P.Golbat, {variant:3}),
    },{
      species: Pokemon(P.Crawdaunt, {variant:3}),
    },{
      species: Pokemon(P.Walrein, {variant:3}),
    },{
      species: Pokemon(P.Ludicolo, {variant:3}),
    },{
      species: Pokemon(P.Flygon, {variant:3}),
    },{
      species: Pokemon(P.Ninjask, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SHELLY', 'PKGR_SHELLY_GOLD'),
    }
  },
  Archie: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:5}),
    },{
      species: Pokemon(P.Crobat, {variant:5}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Sharpedo, {variant:5}),
      heldItem: 'sharpedoite'
    },{
      species: Pokemon(P.Muk, {variant:5}),
    },{
      species: Pokemon(P.Kyogre, {variant:5}),
    },{
      species: Pokemon(P.Walrein, {variant:5}),
    },{
      species: Pokemon(P.Tentacruel, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ARCHIE', 'PKGR_ARCHIE_GOLD'),
    }
  },
  Zinnia: {
    allPokemon: [{
      species: Pokemon(P.Goodra, {variant:5}),
    },{
      species: Pokemon(P.Tyrantrum, {variant:5}),
    },{
      species: Pokemon(P.Altaria, {variant:5}),
    },{
      species: Pokemon(P.Noivern, {variant:5}),
    },{
      species: Pokemon(P.Salamence, {variant:5}),
      heldItem: 'salamenceite'
    },{
      // Masters EX
      species: Pokemon(P.Thievul, {variant:5}),
    },{
      species: Pokemon(P.Rayquaza, {variant:5}),
      heldItem: 'tm-Dragon Ascent'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ZINNIA', 'PKGR_ZINNIA_GOLD'),
    }
  },
  'Gabby and Ty': {
    allPokemon: [{
      species: Pokemon(P.Exploud, {variant:1}),
    },{
      species: Pokemon(P.Magneton, {variant:1}),
    },{
      species: Pokemon(P.Azumarill, {variant:2}),
    },{
      species: Pokemon(P.Quagsire, {variant:2}),
    },{
      species: Pokemon(P.Magnezone, {variant:3}),
    },{
      species: Pokemon(P.Gardevoir, {variant:3}),
    },{
      species: Pokemon(P.Helioptile, {variant:4}),
    },{
      species: Pokemon(P.Noivern, {variant:4}),
    },{
      species: Pokemon(P.Klinklang, {variant:4}),
    },{
      species: Pokemon(P.Togedemaru, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GABBYTY', 'PKGR_GABBYTY_GOLD'),
    }
  },
  Greta: {
    allPokemon: [{
      species: Pokemon(P.Heracross, {variant:1}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Umbreon, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Shedinja, {variant:1}),
      heldItem: 'brightpowder'
    },{
      species: Pokemon(P.Gengar, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Breloom, {variant:1}),
      heldItem: 'dynamaxcandy'
    },{
      species: Pokemon(P.Hariyama, {variant:1}),
    },{
      species: Pokemon(P.Medicham, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GRETA', 'PKGR_GRETA_GOLD'),
    }
  },
  Tucker: {
    allPokemon: [{
      species: Pokemon(P.Swampert, {variant:2}),
      heldItem: 'focusband',
    },{
      species: Pokemon(P.Salamence, {variant:2}),
      heldItem: 'lum',
    },{
      species: Pokemon(P.Charizard, {variant:2}),
      heldItem: 'whiteherb',
    },{
      species: Pokemon(P.Metagross, {variant:2}),
      heldItem: 'quickclaw',
    },{
      species: Pokemon(P.Latias, {variant:2}),
      heldItem: 'chesto',
    },{
      species: Pokemon(P.Arcanine, {variant:2}),
      heldItem: 'lifeorb',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_TUCKER', 'PKGR_TUCKER_GOLD'),
    }
  },
  Noland: {
    allPokemon: [{
      species: Pokemon(P.Pinsir, {variant:3}),
      heldItem: 'pinsirite',
    },{
      species: Pokemon(P.Ninjask, {variant:3}),
    },{
      species: Pokemon(P.Articuno, {variant:3}),
    },{
      species: Pokemon(P.Venusaur, {variant:3}),
    },{
      species: Pokemon(P.Machamp, {variant:3}),
    },{
      species: Pokemon(P.Rhydon, {variant:3}),
    },{
      species: Pokemon(P.Breloom, {variant:3}),
    },{
      species: Pokemon(P.Aggron, {variant:3}),
    },{
      species: Pokemon(P.Camerupt, {variant:3}),
    },{
      species: Pokemon(P.Sandslash, {variant:3}),
    },{
      species: Pokemon(P.Golduck, {variant:3}),
    },{
      species: Pokemon(P.Manectric, {variant:3}),
    },{
      species: Pokemon(P.Flygon, {variant:3}),
    },{
      species: Pokemon(P.Smeargle, {variant:3}),
    },{
      species: Pokemon(P.Mawile, {variant:3}),
    },{
      species: Pokemon(P.Golem, {variant:3}),
    },{
      species: Pokemon(P.Glalie, {variant:3}),
    },{
      species: Pokemon(P.Typhlosion, {variant:3}),
    },{
      species: Pokemon(P.Steelix, {variant:3}),
    },{
      species: Pokemon(P.Electabuzz, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_NOLAND', 'PKGR_NOLAND_GOLD'),
    }
  },
  Spenser: {
    allPokemon: [{
      species: Pokemon(P.Crobat, {variant:4}),
      heldItem: 'brightpowder'
    },{
      species: Pokemon(P.Slaking, {variant:4}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Lapras, {variant:4}),
      heldItem: 'quickclaw'
    },{
      species: Pokemon(P.Arcanine, {variant:4}),
      heldItem: 'whiteherb'
    },{
      species: Pokemon(P.Suicune, {variant:4}),
      heldItem: 'kingsrock'
    },{
      species: Pokemon(P.Dusknoir, {variant:4}),
    },{
      species: Pokemon(P.Azumarill, {variant:4}),
    },{
      species: Pokemon(P.Venusaur, {variant:4}),
    },{
      species: Pokemon(P.Chansey, {variant:4}),
    },{
      species: Pokemon(P.Shiftry, {variant:4}),
    },{
      species: Pokemon(P.Claydol, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SPENSER', 'PKGR_SPENSER_GOLD'),
    }
  },
  Lucy: {
    allPokemon: [{
      species: Pokemon(P.Seviper, {variant:5}),
      heldItem: 'quickclaw',
    },{
      species: Pokemon(P.Shuckle, {variant:5}),
      heldItem: 'chesto',
    },{
      species: Pokemon(P.Milotic, {variant:5}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Steelix, {variant:5}),
      heldItem: 'brightpowder',
    },{
      species: Pokemon(P.Gyarados, {variant:5}),
      heldItem: 'chesto',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_LUCY', 'PKGR_LUCY_GOLD'),
    }
  },
  Brandon: {
    allPokemon: [{
      species: Pokemon(P.Regirock, {variant:1}),
      heldItem: 'quickclaw',
    },{
      species: Pokemon(P.Regice, {variant:1}),
      heldItem: 'chesto',
    },{
      species: Pokemon(P.Registeel, {variant:1}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Articuno, {variant:1}),
      heldItem: 'scopelens',
    },{
      species: Pokemon(P.Zapdos, {variant:1}),
      heldItem: 'lum',
    },{
      species: Pokemon(P.Moltres, {variant:1}),
      heldItem: 'brightpowder',
    },{
      species: Pokemon(P.Dusclops, {variant:1}),
    },{
      species: Pokemon(P.Ninjask, {variant:1}),
    },{
      species: Pokemon(P.Solrock, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BRANDON', 'PKGR_BRANDON_GOLD'),
    }
  },
  Anabel: {
    allPokemon: [{
      species: Pokemon(P.Alakazam, {variant:2}),
      heldItem: 'brightpowder'
    },{
      species: Pokemon(P.Entei, {variant:2}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Snorlax, {variant:2}),
      heldItem: 'quickclaw'
    },{
      species: Pokemon(P.Raikou, {variant:2}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Latios, {variant:2}),
      heldItem: 'brightpowder'
    },{
      species: Pokemon(P.Weavile, {variant:2}),
    },{
      species: Pokemon(P.Salamence, {variant:2}),
    },{
      species: Pokemon(P.Mismagius, {variant:2}),
    },{
      species: Pokemon(P.Lucario, {variant:2}),
      heldItem: 'lucarioite'
    },{
      species: Pokemon(P.Snorlax, {variant:2}),
      heldItem: 'maxmushroom'
    },{
      species: Pokemon(P.Metagross, {variant:2}),
    },{
      species: Pokemon(P.Espeon, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ANABEL', 'PKGR_ANABEL_GOLD'),
    }
  },
  Roark: {
    allPokemon: [{
      species: Pokemon(P.Golem, {variant:1}),
      heldItem: 'passho',
    },{
      species: Pokemon(P.Onix, {variant:1}),
      heldItem: 'rindo'
    },{
      species: Pokemon(P.Rampardos, {variant:1}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Aerodactyl, {variant:1}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Probopass, {variant:1}),
      heldItem: 'chople',
    },{
      species: Pokemon(P.Tyranitar, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Sudowoodo, {variant:1}),
    },{
      species: Pokemon(P.Relicanth, {variant:1}),
      heldItem: 'ganlon'
    },{
      species: Pokemon(P.Archeops, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Crustle, {variant:1}),
      heldItem: 'powerherb'
    },{
      species: Pokemon(P.Armaldo, {variant:1}),
      heldItem: 'sitrus'
    },],
    prizes: {
      item: ['tm-Stone Edge'],
      pokegearId: gold10P('PKGR_ROARK', 'PKGR_ROARK_GOLD'),
    }
  },
  Gardenia: {
    allPokemon: [{
      species: Pokemon(P.Cherrim, {variant:2,form:'sunshine'}),
      heldItem: 'grassgem'
    },{
      species: Pokemon(P.Torterra, {variant:2}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Roserade, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Jumpluff, {variant:2}),
      // heldItem: 'heatrock'
    },{
      species: Pokemon(P.Bellossom, {variant:2}),
    },{
      species: Pokemon(P.Carnivine, {variant:2}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Tangrowth, {variant:2}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Leafeon, {variant:2}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Tropius, {variant:2}),
      // heldItem: 'heatrock'
    },{
      species: Pokemon(P.Breloom, {variant:2}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Sunflora, {variant:2}),
      heldItem: 'choicescarf'
    },{
      // Masters EX
      species: Pokemon(P.Dhelmise, {variant:2}),
    },{
      // anime
      species: Pokemon(P.Cacnea, {variant:2}),
    },],
    prizes: {
      item: ['tm-Leaf Storm'],
      pokegearId: gold10P('PKGR_GARDENIA', 'PKGR_GARDENIA_GOLD'),
    }
  },
  Maylene: {
    allPokemon: [{
      species: Pokemon(P.Medicham, {variant:3}),
      heldItem: 'kasib'
    },{
      species: Pokemon(P.Machamp, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Lucario, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Hitmontop, {variant:3}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Breloom, {variant:3}),
      heldItem: 'toxicorb'
    },{
      species: Pokemon(P.Infernape, {variant:3}),
      heldItem: 'firegem'
    },{
      species: Pokemon(P.Toxicroak, {variant:3}),
      heldItem: 'payapa'
    },{
      species: Pokemon(P.Gallade, {variant:3}),
      heldItem: 'coba'
    },],
    prizes: {
      item: ['tm-Close Combat'],
      pokegearId: gold10P('PKGR_MAYLENE', 'PKGR_MAYLENE_GOLD'),
    }
  },
  'Crasher Wake': {
    allPokemon: [{
      species: Pokemon(P.Floatzel, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Gyarados, {variant:4}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Quagsire, {variant:4}),
      heldItem: 'rindo'
    },{
      species: Pokemon(P.Sharpedo, {variant:4}),
    },{
      species: Pokemon(P.Ludicolo, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Empoleon, {variant:4}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Lumineon, {variant:4}),
      heldItem: 'icegem'
    },{
      species: Pokemon(P.Gastrodon, {variant:4}),
      heldItem: 'apicot'
    },{
      species: Pokemon(P.Poliwrath, {variant:4}),
      heldItem:  'salac'
    },{
      species: Pokemon(P.Politoed, {variant:4}),
      // heldItem: 'damprock'
    },{
      species: Pokemon(P.Kingdra, {variant:4}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Huntail, {variant:4}),
      heldItem: 'focusband'
    },],
    prizes: {
      item: ['tm-Brine'],
      pokegearId: gold10P('PKGR_CRASHERWAKE', 'PKGR_CRASHERWAKE_GOLD'),
    }
  },
  Fantina: {
    allPokemon: [{
      species: Pokemon(P.Drifblim, {variant:1}),
      heldItem: 'flyinggem'
    },{
      species: Pokemon(P.Gengar, {variant:1}),
      heldItem: 'psychicgem'
    },{
      species: Pokemon(P.Mismagius, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Dusknoir, {variant:1}),
      heldItem: 'apicot'
    },{
      species: Pokemon(P.Banette, {variant:1}),
      heldItem: 'ironball'
    },{
      species: Pokemon(P.Spiritomb, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Rotom, {variant:1}),
      heldItem: 'electricgem'
    },{
      species: Pokemon(P.Jellicent, {variant:1}),
      heldItem: 'ghostgem'
    },{
      species: Pokemon(P.Giratina, {variant:1}),
      heldItem: 'ghostgem'
    },{
      species: Pokemon(P.Froslass, {variant:1}),
      heldItem: 'focusband'
    },],
    prizes: {
      item: ['tm-Shadow Claw'],
      pokegearId: gold10P('PKGR_FANTINA', 'PKGR_FANTINA_GOLD'),
    }
  },
  Byron: {
    allPokemon: [{
      species: Pokemon(P.Bronzong, {variant:2}),
      heldItem: 'ironball'
    },{
      species: Pokemon(P.Steelix, {variant:2}),
      heldItem: 'passho'
    },{
      species: Pokemon(P.Bastiodon, {variant:2}),
      heldItem: 'chesto'
    },{
      species: Pokemon(P.Magnezone, {variant:2}),
      heldItem: 'shuca'
    },{
      species: Pokemon(P.Skarmory, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Aggron, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Forretress, {variant:2}),
      heldItem: 'lightclay'
    },{
      species: Pokemon(P.Excadrill, {variant:2}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Empoleon, {variant:2}),
      heldItem: 'expertbelt'
    },],
    prizes: {
      item: ['tm-Flash Cannon'],
      pokegearId: gold10P('PKGR_BYRON', 'PKGR_BYRON_GOLD'),
    }
  },
  Candice: {
    allPokemon: [{
      species: Pokemon(P.Abomasnow, {variant:3}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Weavile, {variant:3}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Medicham, {variant:3}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Froslass, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Mamoswine, {variant:3}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Glaceon, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Glalie, {variant:3}),
      heldItem: 'rockgem'
    },{
      species: Pokemon(P.Jynx, {variant:3}),
      heldItem: 'focusband'
    },{
      // Masters EX
      species: Pokemon(P.Darmanitan, {variant:3,form:'galarian'}),
    },],
    prizes: {
      item: ['tm-Ice Shard'],
      pokegearId: gold10P('PKGR_CANDICE', 'PKGR_CANDICE_GOLD'),
    }
  },
  Volkner: {
    allPokemon: [{
      species: Pokemon(P.Raichu, {variant:4}),
      heldItem: 'grassgem'
    },{
      species: Pokemon(P.Ambipom, {variant:4}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Octillery, {variant:4}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Luxray, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Electivire, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Jolteon, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Lanturn, {variant:4}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Rotom, {variant:4}),
      heldItem: 'colbur'
    },{
      species: Pokemon(P.Electrode, {variant:4}),
      heldItem: 'electricgem'
    },{
      species: Pokemon(P.Rotom, {variant:4,form:'fan'}),
      heldItem: 'kingsrock'
    },{
      species: Pokemon(P.Eelektross, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Galvantula, {variant:4}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Zebstrika, {variant:4}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Pelipper, {variant:4}),
      // heldItem: 'damprock'
    },],
    prizes: {
      item: ['tm-Charge Beam'],
      pokegearId: gold10P('PKGR_VOLKNER', 'PKGR_VOLKNER_GOLD'),
    }
  },
  Aaron: {
    allPokemon: [{
      species: Pokemon(P.Dustox, {variant:1}),
      heldItem: 'blacksludge'
    },{
      species: Pokemon(P.Beautifly, {variant:1}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Vespiquen, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Heracross, {variant:1}),
      heldItem: 'flameorb'
    },{
      species: Pokemon(P.Drapion, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Yanmega, {variant:1}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Scizor, {variant:1}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Flygon, {variant:1}),
      heldItem: 'wiseglasses'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_AARON', 'PKGR_AARON_GOLD'),
    }
  },
  Bertha: {
    allPokemon: [{
      species: Pokemon(P.Hippowdon, {variant:2,gender:'female'}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Quagsire, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Sudowoodo, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Golem, {variant:2}),
      heldItem: 'softsand'
    },{
      species: Pokemon(P.Whiscash, {variant:2}),
      heldItem: 'rindo'
    },{
      species: Pokemon(P.Gliscor, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Rhyperior, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Mamoswine, {variant:2}),
      heldItem: 'nevermeltice'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BERTHA', 'PKGR_BERTHA_GOLD'),
    }
  },
  Flint: {
    allPokemon: [{
      species: Pokemon(P.Rapidash, {variant:3}),
      heldItem: 'widelens'
    },{
      species: Pokemon(P.Steelix, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Drifblim, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Lopunny, {variant:3}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Infernape, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Houndoom, {variant:3}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Flareon, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Magmortar, {variant:3}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Ninetales, {variant:3}),
      // heldItem: 'heatrock'
    },{
      species: Pokemon(P.Arcanine, {variant:3}),
      heldItem: 'shuca'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_FLINT', 'PKGR_FLINT_GOLD'),
    }
  },
  Lucian: {
    allPokemon: [{
      species: Pokemon(P.Mr_Mime, {variant:4}),
      heldItem: 'lightclay'
    },{
      species: Pokemon(P.Girafarig, {variant:4}),
      heldItem: 'mentalherb'
    },{
      species: Pokemon(P.Medicham, {variant:4}),
      heldItem: 'muscleband'
    },{
      species: Pokemon(P.Alakazam, {variant:4}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Bronzong, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Espeon, {variant:4}),
      heldItem: 'mentalherb'
    },{
      species: Pokemon(P.Gallade, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Slowbro, {variant:4}),
      heldItem: 'leftovers'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_LUCIAN', 'PKGR_LUCIAN_GOLD'),
    }
  },
  Cynthia: {
    allPokemon: [{
      species: Pokemon(P.Spiritomb, {variant:5}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Roserade, {variant:5}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Gastrodon, {variant:5,form:'west_sea'}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Lucario, {variant:5}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Milotic, {variant:5}),
      heldItem: 'flameorb'
    },{
      species: Pokemon(P.Garchomp, {variant:5}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Togekiss, {variant:5}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Eelektross, {variant:5}),
    },{
      species: Pokemon(P.Braviary, {variant:5}),
    },{
      species: Pokemon(P.Glaceon, {variant:5}),
    },{
      species: Pokemon(P.Porygon_Z, {variant:5}),
      heldItem: 'expertbelt'
    },{
      // MASTERS EX
      species: Pokemon(P.Garchomp, {variant:5}),
      heldItem: 'garchompite'
    },{
      species: Pokemon(P.Kommo_o, {variant:5}),
    },{
      species: Pokemon(P.Giratina, {variant:5,form:'altered'}),
    },{
      // Via TCG
      species: Pokemon(P.Rayquaza, {variant:5}),
    },{
      species: Pokemon(P.Lickilicky, {variant:5}),
    },{
      species: Pokemon(P.Altaria, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CYNTHIA', 'PKGR_CYNTHIA_GOLD'),
    }
  },
  Looker: {
    allPokemon: [{
      species: Pokemon(P.Croagunk, {variant:1}),
    },{
      species: Pokemon(P.Croagunk, {variant:2}),
    },{
      species: Pokemon(P.Croagunk, {variant:3}),
    },{
      species: Pokemon(P.Croagunk, {variant:4}),
    },{
      species: Pokemon(P.Croagunk, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_LOOKER', 'PKGR_LOOKER_GOLD'),
    }
  },
  Argenta: {
    allPokemon: [{
      // In Masters EX
      species: Pokemon(P.Skarmory, {variant:1}),
      heldItem: 'dynamaxband'
    },{
      // In Adventures
      species: Pokemon(P.Dragonite, {variant:1}),
    },{
      // In TCG
      species: Pokemon(P.Drifblim, {variant:1}),
    },{
      species: Pokemon(P.Butterfree, {variant:1}),
    },{
      // Basically random
      // See Group 4
      species: Pokemon(P.Venusaur, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Charizard, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Blastoise, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Ninetales, {variant:1}),
      heldItem: 'whiteherb'
    },{
      species: Pokemon(P.Golduck, {variant:1}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Arcanine, {variant:1}),
      heldItem: 'razorclaw'
    },{
      species: Pokemon(P.Poliwrath, {variant:1}),
      heldItem: 'zoomlens'
    },{
      species: Pokemon(P.Machamp, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Tentacruel, {variant:1}),
      heldItem: 'brightpowder'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ARGENTA', 'PKGR_ARGENTA_GOLD'),
    }
  },
  Dahlia: {
    allPokemon: [{
      species: Pokemon(P.Dusknoir, {variant:2}),
    },{
      species: Pokemon(P.Medicham, {variant:2}),
    },{
      species: Pokemon(P.Ludicolo, {variant:2}),
      heldItem: 'dynamaxband'
    },{
      species: Pokemon(P.Zapdos, {variant:2}),
    },{
      species: Pokemon(P.Blaziken, {variant:2}),
    },{
      species: Pokemon(P.Togekiss, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DAHLIA', 'PKGR_DAHLIA_GOLD'),
    }
  },
  Darach: {
    allPokemon: [{
      species: Pokemon(P.Houndoom, {variant:3}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Empoleon, {variant:3}),
      heldItem: 'razorclaw'
    },{
      species: Pokemon(P.Staraptor, {variant:3}),
      heldItem: 'kingsrock'
    },{
      species: Pokemon(P.Entei, {variant:3}),
      heldItem: 'shuca'
    },{
      species: Pokemon(P.Gallade, {variant:3}),
      heldItem: 'scopelens'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DARACH', 'PKGR_DARACH_GOLD'),
    }
  },
  Palmer: {
    allPokemon: [{
      species: Pokemon(P.Milotic, {variant:4}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Rhyperior, {variant:4}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Dragonite, {variant:4}),
      heldItem: 'widelens'
    },{
      species: Pokemon(P.Regigigas, {variant:4}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Heatran, {variant:4}),
      heldItem: 'brightpowder'
    },{
      species: Pokemon(P.Cresselia, {variant:4}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Regigigas, {variant:4}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PALMER', 'PKGR_PALMER_GOLD'),
    }
  },
  Thorton: {
    allPokemon: [{
      species: Pokemon(P.Bronzong, {variant:5}),
    },{
      species: Pokemon(P.Magnezone, {variant:5}),
    },{
      species: Pokemon(P.Tyranitar, {variant:5}),
    },{
      species: Pokemon(P.Ledian, {variant:5}),
    },{
      species: Pokemon(P.Ursaring, {variant:5}),
    },{
      species: Pokemon(P.Electivire, {variant:5}),
    },{
      species: Pokemon(P.Skarmory, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_THORTON', 'PKGR_THORTON_GOLD'),
    }
  },
  Diamond: {
    allPokemon: [{
      species: Pokemon(P.Snorlax, {variant:1}),
    },{
      species: Pokemon(P.Torterra, {variant:1}),
    },{
      species: Pokemon(P.Bastiodon, {variant:1}),
    },{
      species: Pokemon(P.Lickilicky, {variant:1}),
    },{
      species: Pokemon(P.Mamoswine, {variant:1}),
    },{
      species: Pokemon(P.Regigigas, {variant:1}),
    },{
      species: Pokemon(P.Rotom, {variant:1,form:'fan'}),
    },{
      // DPPt
      species: Pokemon(P.Clefable, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Alakazam, {variant:1}),
    },{
      species: Pokemon(P.Mothim, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Magmortar, {variant:1}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Gallade, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Tangrowth, {variant:1}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Milotic, {variant:1}),
      heldItem: 'flameorb'
    },{
      species: Pokemon(P.Gliscor, {variant:1}),
      heldItem: 'toxicorb'
    },{
      species: Pokemon(P.Cradily, {variant:1}),
      heldItem: 'bigroot'
    },{
      species: Pokemon(P.Glaceon, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Rotom, {variant:1,form:'heat'}),
      heldItem: 'choicespecs'
    },{
      species: Pokemon(P.Tauros, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Dusknoir, {variant:1}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Flareon, {variant:1}),
      heldItem: 'toxicorb'
    },{
      species: Pokemon(P.Rampardos, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Rotom, {variant:1,form:'wash'}),
      heldItem: 'choicespecs'
    },{
      species: Pokemon(P.Dunsparce, {variant:1}),
      heldItem: 'kingsrock'
    },{
      species: Pokemon(P.Absol, {variant:1}),
      heldItem: 'razorclaw'
    },{
      species: Pokemon(P.Kabutops, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Espeon, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Rotom, {variant:1,form:'mow'}),
      heldItem: 'choicespecs'
    },{
      species: Pokemon(P.Porygon_Z, {variant:1}),
      heldItem: 'silkscarf'
    },{
      // Masters EX
      species: Pokemon(P.Dialga, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DIAMOND', 'PKGR_DIAMOND_GOLD'),
    }
  },
  Pearl: {
    allPokemon: [{
      species: Pokemon(P.Chatot, {variant:2}),
    },{
      species: Pokemon(P.Infernape, {variant:2}),
    },{
      species: Pokemon(P.Luxray, {variant:2}),
    },{
      species: Pokemon(P.Floatzel, {variant:2}),
      heldItem: 'quickclaw'
    },{
      species: Pokemon(P.Tauros, {variant:2}),
    },{
      species: Pokemon(P.Dugtrio, {variant:2}),
    },{
      species: Pokemon(P.Staraptor, {variant:2}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Roserade, {variant:2}),
      heldItem: 'blacksludge'
    },{
      species: Pokemon(P.Heracross, {variant:2}),
      heldItem: 'heracrossite'
    },{
      species: Pokemon(P.Snorlax, {variant:2}),
    },{
      species: Pokemon(P.Rapidash, {variant:2}),
      heldItem: 'expertbelt'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PEARL', 'PKGR_PEARL_GOLD'),
    }
  },
  Platinum: {
    allPokemon: [{
      species: Pokemon(P.Rapidash, {variant:3}),
    },{
      species: Pokemon(P.Empoleon, {variant:3}),
    },{
      species: Pokemon(P.Lopunny, {variant:3}),
      heldItem: 'laggingtail'
    },{
      species: Pokemon(P.Froslass, {variant:3}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Cherrim, {variant:3}),
    },{
      species: Pokemon(P.Pachirisu, {variant:3}),
    },{
      // Anime
      species: Pokemon(P.Mamoswine, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Togekiss, {variant:3}),
      heldItem: 'lum'
    },{
      species: Pokemon(P.Typhlosion, {variant:3}),
      heldItem: 'choicescarf'
    },{
      // DPPt
      species: Pokemon(P.Clefable, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Alakazam, {variant:3}),
    },{
      species: Pokemon(P.Wormadam, {variant:3,form:'plant'}),
      heldItem: 'whiteherb'
    },{
      species: Pokemon(P.Wormadam, {variant:3,form:'trash'}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Wormadam, {variant:3,form:'sandy'}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Tangrowth, {variant:3}),
      heldItem: 'choicespecs'
    },{
      species: Pokemon(P.Magmortar, {variant:3}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Milotic, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Bellossom, {variant:3}),
      heldItem: 'persim'
    },{
      species: Pokemon(P.Crobat, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Arcanine, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Mr_Mime, {variant:3}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Blastoise, {variant:3}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Lickilicky, {variant:3}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Honchkrow, {variant:3}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Gorebyss, {variant:3}),
      heldItem: 'wiki'
    },{
      species: Pokemon(P.Sceptile, {variant:3}),
      heldItem: 'whiteherb'
    },{
      species: Pokemon(P.Ambipom, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Alcremie, {variant:3}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Oricorio, {variant:3,form:'sensu'}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Cresselia, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PLATINUM', 'PKGR_PLATINUM_GOLD'),
    }
  },
  Cheryl: {
    allPokemon: [{
      species: Pokemon(P.Blissey, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Wobbuffet, {variant:1}),
    },{
      species: Pokemon(P.Drifblim, {variant:1}),
    },{
      species: Pokemon(P.Hariyama, {variant:1}),
    },{
      species: Pokemon(P.Wailord, {variant:1}),
    },{
      // Anime
      species: Pokemon(P.Wormadam, {variant:1,form:'trash'}),
    },{
      species: Pokemon(P.Wormadam, {variant:1,form:'plant'}),
    },{
      species: Pokemon(P.Wormadam, {variant:1,form:'sandy'}),
    },{
      species: Pokemon(P.Mothim, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CHERYL', 'PKGR_CHERYL_GOLD'),
    }
  },
  Riley: {
    allPokemon: [{
      species: Pokemon(P.Absol, {variant:2}),
    },{
      species: Pokemon(P.Ursaring, {variant:2}),
    },{
      species: Pokemon(P.Metagross, {variant:2}),
    },{
      species: Pokemon(P.Salamence, {variant:2}),
    },{
      species: Pokemon(P.Lucario, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Lucario, {variant:2}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_RILEY', 'PKGR_RILEY_GOLD'),
    }
  },
  Mira: {
    allPokemon: [{
      species: Pokemon(P.Porygon_Z, {variant:3}),
    },{
      species: Pokemon(P.Gengar, {variant:3}),
    },{
      species: Pokemon(P.Magnezone, {variant:3}),
    },{
      species: Pokemon(P.Togekiss, {variant:3}),
    },{
      species: Pokemon(P.Alakazam, {variant:3}),
      heldItem: 'sitrus'
    },{
      // anime
      species: Pokemon(P.Sandslash, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MIRA', 'PKGR_MIRA_GOLD'),
    }
  },
  Buck: {
    allPokemon: [{
      species: Pokemon(P.Shuckle, {variant:4}),
    },{
      species: Pokemon(P.Umbreon, {variant:4}),
    },{
      species: Pokemon(P.Torkoal, {variant:4}),
    },{
      species: Pokemon(P.Dusknoir, {variant:4}),
    },{
      species: Pokemon(P.Claydol, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Mantine, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BUCK', 'PKGR_BUCK_GOLD'),
    }
  },
  Marley: {
    allPokemon: [{
      species: Pokemon(P.Ninjask, {variant:5}),
    },{
      species: Pokemon(P.Electrode, {variant:5}),
    },{
      species: Pokemon(P.Crobat, {variant:5}),
    },{
      species: Pokemon(P.Weavile, {variant:5}),
    },{
      species: Pokemon(P.Arcanine, {variant:5}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Shaymin, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MARLEY', 'PKGR_MARLEY_GOLD'),
    }
  },
  Mars: {
    allPokemon: [{
      species: Pokemon(P.Crobat, {variant:1}),
    },{
      species: Pokemon(P.Bronzong, {variant:1}),
    },{
      species: Pokemon(P.Purugly, {variant:1}),
      heldItem: 'sitrus'
    },{
      // Adventures
      species: Pokemon(P.Electivire, {variant:1}),
    },{
      species: Pokemon(P.Yanmega, {variant:1}),
    },{
      // Diamond and Pearl Adventure
      species: Pokemon(P.Kangaskhan, {variant:1}),
    },{
      species: Pokemon(P.Magnezone, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MARS', 'PKGR_MARS_GOLD'),
    }
  },
  Jupiter: {
    allPokemon: [{
      species: Pokemon(P.Crobat, {variant:2}),
    },{
      species: Pokemon(P.Bronzong, {variant:2}),
    },{
      species: Pokemon(P.Skuntank, {variant:2}),
      heldItem: 'sitrus'
    },{
      // Adventures
      species: Pokemon(P.Sableye, {variant:2}),
    },{
      species: Pokemon(P.Gastrodon, {variant:2}),
    },{
      species: Pokemon(P.Tangrowth, {variant:2}),
    },{
      // Diamond and Pearl Adventure
      species: Pokemon(P.Toxicroak, {variant:2}),
    },{
      // TCG
      species: Pokemon(P.Probopass, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_JUPITER', 'PKGR_JUPITER_GOLD'),
    }
  },
  Saturn: {
    allPokemon: [{
      species: Pokemon(P.Crobat, {variant:3}),
    },{
      species: Pokemon(P.Bronzong, {variant:3}),
    },{
      species: Pokemon(P.Toxicroak, {variant:3}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Alakazam, {variant:3}),
      // heldItem: 'damprock'
    },{
      // Adventures
      species: Pokemon(P.Octillery, {variant:3}),
    },{
      // Diamond and Pearl Adventure
      species: Pokemon(P.Gallade, {variant:3}),
    },{
      species: Pokemon(P.Rhyperior, {variant:3}),
    },{
      species: Pokemon(P.Magmortar, {variant:3}),
    },{
      // via tcg
      species: Pokemon(P.Ambipom, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SATURN', 'PKGR_SATURN_GOLD'),
    }
  },
  Cyrus: {
    allPokemon: [{
      species: Pokemon(P.Honchkrow, {variant:4}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Gyarados, {variant:4}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Crobat, {variant:4}),
      heldItem: 'quickclaw'
    },{
      species: Pokemon(P.Weavile, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Houndoom, {variant:4}),
    },{
      species: Pokemon(P.Dialga, {variant:4}),
    },{
      species: Pokemon(P.Palkia, {variant:4}),
    },{
      species: Pokemon(P.Darkrai, {variant:4}),
    },{
      // Manga
      species: Pokemon(P.Probopass, {variant:4}),
    },{
      species: Pokemon(P.Magnezone, {variant:4}),
    },{
      // tcg
      species: Pokemon(P.Electrode, {variant:4}),
    },{
      species: Pokemon(P.Absol, {variant:4}),
    },{
      species: Pokemon(P.Arcanine, {variant:4}),
    },{
      species: Pokemon(P.Camerupt, {variant:4}),
    },{
      species: Pokemon(P.Charizard, {variant:4}),
    },{
      species: Pokemon(P.Crawdaunt, {variant:4}),
    },{
      species: Pokemon(P.Sableye, {variant:4}),
    },{
      species: Pokemon(P.Chatot, {variant:4}),
    },{
      species: Pokemon(P.Manectric, {variant:4}),
    },{
      species: Pokemon(P.Raticate, {variant:4}),
    },{
      species: Pokemon(P.Zapdos, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CYRUS', 'PKGR_CYRUS_GOLD'),
    }
  },
  Cilan: {
    allPokemon: [{
      species: Pokemon(P.Stoutland, {variant:1}),
    },{
      species: Pokemon(P.Simisage, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Ferrothorn, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Maractus, {variant:1}),
      heldItem: 'muscleband'
    },{
      species: Pokemon(P.Jumpluff, {variant:1}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Whimsicott, {variant:1}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Lilligant, {variant:1}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Serperior, {variant:1}),
      heldItem: 'leftovers'
    },{
      // In Anime
      species: Pokemon(P.Crustle, {variant:1}),
    },{
      species: Pokemon(P.Stunfisk, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CILAN', 'PKGR_CILAN_GOLD'),
    }
  },
  Chili: {
    allPokemon: [{
      species: Pokemon(P.Stoutland, {variant:2}),
    },{
      species: Pokemon(P.Simisear, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Heatmor, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Darmanitan, {variant:1}),
      heldItem: 'muscleband'
    },{
      species: Pokemon(P.Arcanine, {variant:3}),
      heldItem: 'dragongem' // Power up Outrage
    },{
      species: Pokemon(P.Camerupt, {variant:1}),
      heldItem: 'passho'
    },{
      species: Pokemon(P.Magmortar, {variant:1}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Emboar, {variant:1}),
      heldItem: 'expertbelt'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CHILI', 'PKGR_CHILI_GOLD'),
    }
  },
  Cress: {
    allPokemon: [{
      species: Pokemon(P.Stoutland, {variant:3}),
    },{
      species: Pokemon(P.Simipour, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Basculin, {variant:1,form:'red_stripe'}),
      heldItem: 'muscleband'
    },{
      species: Pokemon(P.Slowking, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Golduck, {variant:1}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Floatzel, {variant:1}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Azumarill, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Crawdaunt, {variant:1}),
      heldItem: 'choicescarf'
    },{
      species: Pokemon(P.Samurott, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Seismitoad, {variant:1}),
      heldItem: 'rindo',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CRESS', 'PKGR_CRESS_GOLD'),
    }
  },
  Lenora: {
    allPokemon: [{
      species: Pokemon(P.Stoutland, {variant:2}),
    },{
      species: Pokemon(P.Watchog, {variant:2}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Audino, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Clefable, {variant:2}),
      heldItem: 'steelgem'
    },{
      species: Pokemon(P.Kangaskhan, {variant:2}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Sawsbuck, {variant:2,form:'winter'}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Dunsparce, {variant:2}),
      heldItem: 'apicot'
    },{
      species: Pokemon(P.Braviary, {variant:2}),
      heldItem: 'powerherb'
    },{
      species: Pokemon(P.Cinccino, {variant:2}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Lickilicky, {variant:2}),
      heldItem: 'expertbelt'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_LENORA', 'PKGR_LENORA_GOLD'),
    }
  },
  Burgh: {
    allPokemon: [{
      species: Pokemon(P.Scolipede, {variant:3}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Crustle, {variant:3}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Leavanny, {variant:3}),
      heldItem: 'coba'
    },{
      species: Pokemon(P.Accelgor, {variant:3}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Escavalier, {variant:3}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Vespiquen, {variant:3}),
      heldItem: 'apicot'
    },{
      species: Pokemon(P.Scolipede, {variant:3}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Heracross, {variant:3}),
      heldItem: 'choicescarf'
    },{
      species: Pokemon(P.Durant, {variant:3}),
      heldItem: 'widelens'
    },{
      // Masters EX
      species: Pokemon(P.Togekiss, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BURGH', 'PKGR_BURGH_GOLD'),
    }
  },
  Elesa: {
    allPokemon: [{
      species: Pokemon(P.Emolga, {variant:4}),
      heldItem: 'flyinggem'
    },{
      species: Pokemon(P.Zebstrika, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Ampharos, {variant:4}),
      heldItem: 'shuca'
    },{
      species: Pokemon(P.Galvantula, {variant:4}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Eelektross, {variant:4}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Stunfisk, {variant:4}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Luxray, {variant:4}),
      heldItem: 'expertbelt'
    },{
      // Masters EX
      species: Pokemon(P.Rotom, {variant:4}),
    },{
      species: Pokemon(P.Togekiss, {variant:4}),
    },{
      species: Pokemon(P.Thundurus, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ELESA', 'PKGR_ELESA_GOLD'),
    }
  },
  Clay: {
    allPokemon: [{
      species: Pokemon(P.Krookodile, {variant:1}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Seismitoad, {variant:1}),
      heldItem: 'rindo'
    },{
      species: Pokemon(P.Excadrill, {variant:1}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Sandslash, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Steelix, {variant:1}),
      heldItem: 'metalcoat'
    },{
      species: Pokemon(P.Claydol, {variant:1}),
      heldItem: 'ganlon'
    },{
      species: Pokemon(P.Mamoswine, {variant:1}),
      heldItem: 'icegem'
    },{
      species: Pokemon(P.Golurk, {variant:1}),
      heldItem: 'ghostgem'
    },{
      species: Pokemon(P.Flygon, {variant:1}),
      heldItem: 'liechi'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CLAY', 'PKGR_CLAY_GOLD'),
    }
  },
  Skyla: {
    allPokemon: [{
      species: Pokemon(P.Swoobat, {variant:2}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Unfezant, {variant:2,gender:'female'}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Swanna, {variant:2}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Skarmory, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Sigilyph, {variant:2}),
      heldItem: 'widelens'
    },{
      species: Pokemon(P.Archeops, {variant:2}),
      heldItem: 'flyinggem'
    },{
      species: Pokemon(P.Braviary, {variant:2}),
      heldItem: 'normalgem'
    },{
      species: Pokemon(P.Mandibuzz, {variant:2}),
      heldItem: 'apicot'
    },{
      species: Pokemon(P.Jumpluff, {variant:2}),
      heldItem: 'flyinggem'
    },{
      species: Pokemon(P.Drifblim, {variant:2}),
      heldItem: 'expertbelt'
    },{
      // Masters EX
      species: Pokemon(P.Togekiss, {variant:2}),
      heldItem: 'kingsrock'
    },{
      species: Pokemon(P.Tornadus, {variant:2,form:'therian'}),
      heldItem: 'widelens'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SKYLA', 'PKGR_SKYLA_GOLD'),
    }
  },
  Brycen: {
    allPokemon: [{
      species: Pokemon(P.Vanilluxe, {variant:3}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Beartic, {variant:3}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Cryogonal, {variant:3}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Weavile, {variant:3}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Dewgong, {variant:3}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Walrein, {variant:3}),
      heldItem: 'salac'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BRYCEN', 'PKGR_BRYCEN_GOLD'),
    }
  },
  Drayden: {
    allPokemon: [{
      species: Pokemon(P.Haxorus, {variant:4}),
      heldItem: 'dragongem'
    },{
      species: Pokemon(P.Druddigon, {variant:4}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Flygon, {variant:4}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Altaria, {variant:4}),
      heldItem: 'apicot'
    },{
      species: Pokemon(P.Hydreigon, {variant:4}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Salamence, {variant:4}),
      heldItem: 'yache'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DRAYDEN', 'PKGR_DRAYDEN_GOLD'),
    }
  },
  Iris: {
    allPokemon: [{
      species: Pokemon(P.Haxorus, {variant:5}),
      heldItem: 'dragongem'
    },{
      species: Pokemon(P.Druddigon, {variant:5}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Archeops, {variant:5}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Aggron, {variant:5}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Lapras, {variant:5}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Hydreigon, {variant:5}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Salamence, {variant:5}),
      heldItem: 'lifeorb'
    },{
      // Masters EX
      species: Pokemon(P.Naganadel, {variant:5}),
    },{
      // Anime
      species: Pokemon(P.Excadrill, {variant:5}),
    },{
      species: Pokemon(P.Garchomp, {variant:5}),
    },{
      species: Pokemon(P.Dragonite, {variant:5}),
    },{
      species: Pokemon(P.Emolga, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_IRIS', 'PKGR_IRIS_GOLD'),
    }
  },
  Cheren: {
    allPokemon: [{
      species: Pokemon(P.Liepard, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Simisage, {variant:1}),
      heldItem: 'miracleseed'
    },{
      species: Pokemon(P.Unfezant, {variant:1,gender:'male'}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Gigalith, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Haxorus, {variant:1}),
      heldItem: 'dragongem'
    },{
      species: Pokemon(P.Emboar, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Simisear, {variant:1}),
      heldItem: 'charcoal'
    },{
      species: Pokemon(P.Samurott, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Simipour, {variant:1}),
      heldItem: 'mysticwater'
    },{
      species: Pokemon(P.Serperior, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Watchog, {variant:1}),
    },{
      species: Pokemon(P.Stoutland, {variant:1}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Cinccino, {variant:1}),
      heldItem: 'rawst',
    },{
      species: Pokemon(P.Zangoose, {variant:1}),
      heldItem: 'chople',
    },{
      species: Pokemon(P.Lopunny, {variant:1}),
      heldItem: 'liechi'
    },{
      species: Pokemon(P.Castform, {variant:1}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Bouffalant, {variant:1}),
      heldItem: 'normalgem'
    },{
      species: Pokemon(P.Porygon_Z, {variant:1}),
      heldItem: 'chople'
    },{
      species: Pokemon(P.Lickilicky, {variant:1}),
      heldItem: 'expertbelt'
    },{
      // Masters EX
      species: Pokemon(P.Tornadus, {variant:1}),
      heldItem: 'expertbelt'
    },{
      // Pokemon Adventures
      species: Pokemon(P.Basculin, {variant:1,form:'red_stripe'}),
    },{
      species: Pokemon(P.Bisharp, {variant:1}),
    },{
      species: Pokemon(P.Beartic, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CHEREN', 'PKGR_CHEREN_GOLD'),
    }
  },
  Roxie: {
    allPokemon: [{
      species: Pokemon(P.Weezing, {variant:2}),
    },{
      species: Pokemon(P.Scolipede, {variant:2}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Muk, {variant:2}),
    },{
      species: Pokemon(P.Seviper, {variant:2}),
      heldItem: 'shuca',
    },{
      species: Pokemon(P.Garbodor, {variant:2}),
      heldItem: 'salac',
    },{
      species: Pokemon(P.Crobat, {variant:2}),
      heldItem: 'payapa',
    },{
      species: Pokemon(P.Drapion, {variant:2}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Amoonguss, {variant:2}),
      heldItem: 'ganlon',
    },{
      species: Pokemon(P.Toxicroak, {variant:2}),
      heldItem: 'focusband',
    },{
      // Masters EX
      species: Pokemon(P.Toxtricity, {variant:2,form:'amped'}),
      heldItem: 'maxmushroom',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ROXIE', 'PKGR_ROXIE_GOLD'),
    }
  },
  Marlon: {
    allPokemon: [{
      species: Pokemon(P.Carracosta, {variant:4}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Wailord, {variant:4}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Jellicent, {variant:4}),
      heldItem: 'rindo',
    },{
      species: Pokemon(P.Mantine, {variant:4}),
      heldItem: 'petaya',
    },{
      species: Pokemon(P.Starmie, {variant:4}),
      heldItem: 'ganlon',
    },{
      species: Pokemon(P.Alomomola, {variant:4}),
      heldItem: 'apicot',
    },{
      species: Pokemon(P.Quagsire, {variant:4}),
      heldItem: 'rindo',
    },{
      species: Pokemon(P.Cloyster, {variant:4}),
      heldItem: 'kingsrock',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MARLON', 'PKGR_MARLON_GOLD'),
    }
  },
  Shauntal: {
    allPokemon: [{
      species: Pokemon(P.Cofagrigus, {variant:1}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Jellicent, {variant:1,gender:'female'}),
    },{
      species: Pokemon(P.Golurk, {variant:1}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Chandelure, {variant:1}),
      heldItem: 'choicescarf',
    },{
      species: Pokemon(P.Drifblim, {variant:1}),
      heldItem: 'flyinggem',
    },{
      species: Pokemon(P.Froslass, {variant:1}),
      heldItem: 'wiseglasses',
    },{
      species: Pokemon(P.Banette, {variant:1}),
      heldItem: 'muscleband',
    },{
      species: Pokemon(P.Mismagius, {variant:1}),
    },{
      species: Pokemon(P.Gengar, {variant:1}),
      heldItem: 'expertbelt',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SHAUNTAL', 'PKGR_SHAUNTAL_GOLD'),
    }
  },
  Marshal: {
    allPokemon: [{
      species: Pokemon(P.Throh, {variant:3}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Sawk, {variant:3}),
      heldItem: 'muscleband',
    },{
      species: Pokemon(P.Conkeldurr, {variant:3}),
      heldItem: 'flameorb'
    },{
      species: Pokemon(P.Mienshao, {variant:3}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Breloom, {variant:3}),
    },{
      species: Pokemon(P.Toxicroak, {variant:3}),
    },{
      species: Pokemon(P.Lucario, {variant:3}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Medicham, {variant:3}),
    },{
      species: Pokemon(P.Machamp, {variant:3}),
      heldItem: 'expertbelt',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MARSHAL', 'PKGR_MARSHAL_GOLD'),
    }
  },
  Grimsley: {
    allPokemon: [{
      species: Pokemon(P.Scrafty, {variant:4}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Krookodile, {variant:4}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Liepard, {variant:4}),
      heldItem: 'normalgem',
    },{
      species: Pokemon(P.Bisharp, {variant:4}),
      heldItem: 'quickclaw'
    },{
      species: Pokemon(P.Sharpedo, {variant:4}),
      heldItem: 'sharpedoite',
    },{
      species: Pokemon(P.Drapion, {variant:4}),
    },{
      species: Pokemon(P.Absol, {variant:4}),
      heldItem: 'muscleband',
    },{
      species: Pokemon(P.Absol, {variant:4}),
      heldItem: 'absolite',
    },{
      species: Pokemon(P.Honchkrow, {variant:4}),
      heldItem: 'scopelens',
    },{
      species: Pokemon(P.Houndoom, {variant:4}),
      heldItem: 'wiseglasses',
    },{
      species: Pokemon(P.Tyranitar, {variant:4}),
      heldItem: 'focusband',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GRIMSLEY', 'PKGR_GRIMSLEY_GOLD'),
    }
  },
  Alder: {
    allPokemon: [{
      species: Pokemon(P.Accelgor, {variant:5}),
    },{
      species: Pokemon(P.Bouffalant, {variant:5}),
    },{
      species: Pokemon(P.Druddigon, {variant:5}),
    },{
      species: Pokemon(P.Vanilluxe, {variant:5}),
    },{
      species: Pokemon(P.Escavalier, {variant:5}),
    },{
      species: Pokemon(P.Volcarona, {variant:5}),
      heldItem: 'charti',
    },{
      species: Pokemon(P.Conkeldurr, {variant:5}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Braviary, {variant:5}),
      heldItem: 'choiceband',
    },{
      species: Pokemon(P.Reuniclus, {variant:5}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Krookodile, {variant:5}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Chandelure, {variant:5}),
      heldItem: 'choicescarf'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ALDER', 'PKGR_ALDER_GOLD'),
    }
  },
  Black: {
    allPokemon: [{
      species: Pokemon(P.Braviary, {variant:1}),
    },{
      species: Pokemon(P.Musharna, {variant:1}),
    },{
      species: Pokemon(P.Emboar, {variant:1}),
    },{
      species: Pokemon(P.Galvantula, {variant:1}),
    },{
      species: Pokemon(P.Carracosta, {variant:1}),
    },{
      // Masters EX (Hilbert)
      species: Pokemon(P.Samurott, {variant:1}),
    },{
      species: Pokemon(P.Mightyena, {variant:1}),
    },{
      species: Pokemon(P.Genesect, {variant:1}),
    },{
      species: Pokemon(P.Glaceon, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BLACK', 'PKGR_BLACK_GOLD'),
    }
  },
  White: {
    allPokemon: [{
      species: Pokemon(P.Serperior, {variant:1}),
    },{
      species: Pokemon(P.Sawsbuck, {variant:1,form:'summer'}),
    },{
      species: Pokemon(P.Stunfisk, {variant:1}),
    },{
      species: Pokemon(P.Alomomola, {variant:1}),
    },{
      species: Pokemon(P.Reuniclus, {variant:1}),
    },{
      species: Pokemon(P.Mandibuzz, {variant:1}),
    },{
      // Masters EX - Hilda
      species: Pokemon(P.Emboar, {variant:1}),
    },{
      species: Pokemon(P.Diancie, {variant:1}),
      heldItem: 'diancieite'
    },{
      species: Pokemon(P.Grapploct, {variant:1,shiny: true}),
    },{
      species: Pokemon(P.Victini, {variant:1}),
    },{
      species: Pokemon(P.Leafeon, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_WHITE', 'PKGR_WHITE_GOLD'),
    }
  },
  Blake: {
    allPokemon: [{
      species: Pokemon(P.Samurott, {variant:2}),
    },{
      species: Pokemon(P.Genesect, {variant:2}),
    },{
      species: Pokemon(P.Keldeo, {variant:2}),
    },{
      species: Pokemon(P.Kabutops, {variant:2}),
    },{
      species: Pokemon(P.Gliscor, {variant:2}),
    },{
      species: Pokemon(P.Escavalier, {variant:2}),
    },{
      // Masters EX - Nate
      species: Pokemon(P.Braviary, {variant:2}),
    },{
      species: Pokemon(P.Haxorus, {variant:2,shiny: true}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BLAKE', 'PKGR_BLAKE_GOLD'),
    }
  },
  Whitley: {
    allPokemon: [{
      species: Pokemon(P.Amoonguss, {variant:2}),
    },{
      species: Pokemon(P.Accelgor, {variant:2}),
    },{
      species: Pokemon(P.Delphox, {variant:2}),
    },{
      // Masters EX - Rosa
      species: Pokemon(P.Serperior, {variant:2}),
    },{
      species: Pokemon(P.Delibird, {variant:2}),
    },{
      species: Pokemon(P.Shaymin, {variant:2,form:'sky'}),
    },{
      species: Pokemon(P.Samurott, {variant:2}),
    },{
      species: Pokemon(P.Meloetta, {variant:2}),
    },{
      species: Pokemon(P.Sawsbuck, {variant:1,form:'spring'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_WHITLEY', 'PKGR_WHITLEY_GOLD'),
    }
  },
  N: {
    allPokemon: [{
      species: Pokemon(P.Zekrom, {variant:1}),
    },{
      species: Pokemon(P.Carracosta, {variant:1}),
    },{
      species: Pokemon(P.Vanilluxe, {variant:1}),
      // heldItem: 'icyrock'
    },{
      species: Pokemon(P.Archeops, {variant:1}),
    },{
      species: Pokemon(P.Zoroark, {variant:1}),
    },{
      species: Pokemon(P.Klinklang, {variant:1}),
    },{
      species: Pokemon(P.Politoed, {variant:1}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Lanturn, {variant:1}),
    },{
      species: Pokemon(P.Tentacruel, {variant:1}),
      // heldItem: 'damprock'
    },{
      species: Pokemon(P.Omastar, {variant:1}),
      // heldItem: 'damprock'
    },{
      species: Pokemon(P.Kabutops, {variant:1}),
    },{
      species: Pokemon(P.Starmie, {variant:1}),
    },{
      species: Pokemon(P.Ninetales, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Arcanine, {variant:1}),
    },{
      species: Pokemon(P.Rapidash, {variant:1}),
    },{
      species: Pokemon(P.Shiftry, {variant:1}),
      // heldItem: 'heatrock'
    },{
      species: Pokemon(P.Ninjask, {variant:1}),
      // heldItem: 'heatrock'
    },{
      species: Pokemon(P.Leafeon, {variant:1}),
    },{
      species: Pokemon(P.Zekrom, {variant:1}),
    },{
      species: Pokemon(P.Hippowdon, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Gastrodon, {variant:1}),
      // heldItem: 'smoothrock'
    },{
      species: Pokemon(P.Cradily, {variant:1}),
      // heldItem: 'smoothrock'
    },{
      species: Pokemon(P.Armaldo, {variant:1}),
    },{
      species: Pokemon(P.Scizor, {variant:1}),
    },{
      species: Pokemon(P.Rhyperior, {variant:1}),
    },{
      species: Pokemon(P.Abomasnow, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Cloyster, {variant:1}),
    },{
      species: Pokemon(P.Mamoswine, {variant:1}),
    },{
      species: Pokemon(P.Froslass, {variant:1}),
      // heldItem: 'icyrock'
    },{
      species: Pokemon(P.Glaceon, {variant:1}),
    },{
      species: Pokemon(P.Liepard, {variant:1}),
    },{
      species: Pokemon(P.Unfezant, {variant:1}),
    },{
      species: Pokemon(P.Conkeldurr, {variant:1}),
    },{
      species: Pokemon(P.Seismitoad, {variant:1}),
    },{
      species: Pokemon(P.Swoobat, {variant:1}),
    },{
      species: Pokemon(P.Krookodile, {variant:1}),
    },{
      species: Pokemon(P.Darmanitan, {variant:1}),
    },{
      species: Pokemon(P.Scrafty, {variant:1}),
    },{
      species: Pokemon(P.Sigilyph, {variant:1}),
    },{
      species: Pokemon(P.Gigalith, {variant:1}),
    },{
      species: Pokemon(P.Galvantula, {variant:1}),
    },{
      species: Pokemon(P.Ferrothorn, {variant:1}),
    },{
      // Masters EX
      species: Pokemon(P.Kyurem, {variant:1,form:'black'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_N', 'PKGR_N_GOLD'),
    }
  },
  Ghetsis: {
    allPokemon: [{
      species: Pokemon(P.Kyurem, {variant:2,form:'black'}),
    },{
      species: Pokemon(P.Kyurem, {variant:2,form:'white'}),
    },{
      species: Pokemon(P.Cofagrigus, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Bouffalant, {variant:2}),
    },{
      species: Pokemon(P.Seismitoad, {variant:2}),
    },{
      species: Pokemon(P.Bisharp, {variant:2}),
    },{
      species: Pokemon(P.Eelektross, {variant:2}),
    },{
      species: Pokemon(P.Hydreigon, {variant:2}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Drapion, {variant:2}),
    },{
      species: Pokemon(P.Toxicroak, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GHETSIS', 'PKGR_GHETSIS_GOLD'),
    }
  },
  Colress: {
    allPokemon: [{
      species: Pokemon(P.Magnezone, {variant:3}),
      heldItem: 'wiseglasses'
    },{
      species: Pokemon(P.Rotom, {variant:3,form:'wash'}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Metagross, {variant:3}),
      heldItem: 'muscleband'
    },{
      species: Pokemon(P.Beheeyem, {variant:3}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Magneton, {variant:3}),
      heldItem: 'eviolite'
    },{
      species: Pokemon(P.Klinklang, {variant:3}),
      heldItem: 'airballoon'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_COLRESS', 'PKGR_COLRESS_GOLD'),
    }
  },
  Hugh: {
    allPokemon: [{
      species: Pokemon(P.Unfezant, {variant:2}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Simipour, {variant:2}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Bouffalant, {variant:2}),
      heldItem: 'muscleband'
    },{
      species: Pokemon(P.Flygon, {variant:2}),
      heldItem: 'dragongem'
    },{
      species: Pokemon(P.Eelektross, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Emboar, {variant:2}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Simisage, {variant:2}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Samurott, {variant:2}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Simisear, {variant:2}),
      heldItem: 'salac'
    },{
      species: Pokemon(P.Serperior, {variant:2}),
      heldItem: 'focusband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_HUGH', 'PKGR_HUGH_GOLD'),
    }
  },
  Bianca: {
    allPokemon: [{
      species: Pokemon(P.Stoutland, {variant:3}),
    },{
      species: Pokemon(P.Simisear, {variant:3}),
    },{
      species: Pokemon(P.Musharna, {variant:3}),
    },{
      species: Pokemon(P.Mienshao, {variant:3}),
    },{
      species: Pokemon(P.Chandelure, {variant:3}),
    },{
      species: Pokemon(P.Samurott, {variant:3}),
    },{
      species: Pokemon(P.Simipour, {variant:3}),
    },{
      species: Pokemon(P.Serperior, {variant:3}),
    },{
      species: Pokemon(P.Simisage, {variant:3}),
    },{
      species: Pokemon(P.Emboar, {variant:3}),
    },{
      species: Pokemon(P.Audino, {variant:3}),
    },{
      species: Pokemon(P.Haxorus, {variant:3}),
    },{
      // Masters EX
      species: Pokemon(P.Virizion, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BIANCA', 'PKGR_BIANCA_GOLD'),
    }
  },
  Ingo: {
    allPokemon: [{
      species: Pokemon(P.Crustle, {variant:1}),
      heldItem: 'rockyhelmet'
    },{
      species: Pokemon(P.Klinklang, {variant:1}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Garbodor, {variant:1}),
      heldItem: 'blacksludge',
    },{
      species: Pokemon(P.Excadrill, {variant:1}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Haxorus, {variant:1}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Chandelure, {variant:1}),
      heldItem: 'whiteherb'
    },{
      species: Pokemon(P.Conkeldurr, {variant:2}),
    },{
      // via Legends Arceus
      species: Pokemon(P.Alakazam, {variant:3}),
    },{
      species: Pokemon(P.Tangrowth, {variant:3}),
    },{
      species: Pokemon(P.Probopass, {variant:3}),
    },{
      species: Pokemon(P.Machamp, {variant:3}),
    },{
      species: Pokemon(P.Magnezone, {variant:3}),
    },{
      species: Pokemon(P.Gliscor, {variant:3}),
    },{
      species: Pokemon(P.Kleavor, {variant:3,form:'alpha'}),
    },{
      species: Pokemon(P.Wyrdeer, {variant:3,form:'alpha'}),
    },{
      // species: Pokemon(P.Basculegion, {variant:3,gender:'male',form:'alpha'}),
      species: Pokemon(P.Basculegion, {variant:3,gender:'male'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_INGO', 'PKGR_INGO_GOLD'),
    }
  },
  Emmet: {
    allPokemon: [{
      species: Pokemon(P.Crustle, {variant:2}),
      heldItem: 'rockyhelmet'
    },{
      species: Pokemon(P.Klinklang, {variant:2}),
      heldItem: 'steelgem'
    },{
      species: Pokemon(P.Garbodor, {variant:2}),
      heldItem: 'blacksludge',
    },{
      species: Pokemon(P.Durant, {variant:2}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Excadrill, {variant:2}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Haxorus, {variant:2}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Chandelure, {variant:2}),
      heldItem: 'whiteherb',
    },{
      species: Pokemon(P.Eelektross, {variant:2}),
      heldItem: 'magnet'
    },{
      species: Pokemon(P.Galvantula, {variant:2}),
      heldItem: 'scopelens'
    },{
      species: Pokemon(P.Archeops, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Gigalith, {variant:2}),
    },{
      species: Pokemon(P.Escavalier, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_EMMET', 'PKGR_EMMET_GOLD'),
    }
  },
  Zinzolin: {
    allPokemon: [{
      species: Pokemon(P.Cryogonal, {variant:1}),
    },{
      species: Pokemon(P.Cryogonal, {variant:2}),
    },{
      species: Pokemon(P.Weavile, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ZINZOLIN', 'PKGR_ZINZOLIN_GOLD'),
    }
  },
  Viola: {
    allPokemon: [{
      species: Pokemon(P.Masquerain, {variant:1}),
    },{
      species: Pokemon(P.Vivillon, {variant:1,form:'fancy'}),
    },{
      species: Pokemon(P.Vivillon, {variant:1,form:'icysnow'}),
    },],
    prizes: {
      item: ['tm-Infestation'],
      pokegearId: gold10P('PKGR_VIOLA', 'PKGR_VIOLA_GOLD'),
    }
  },
  Grant: {
    allPokemon: [{
      species: Pokemon(P.Aurorus, {variant:2}),
    },{
      species: Pokemon(P.Tyrantrum, {variant:2}),
    },{
      // via anime
      species: Pokemon(P.Onix, {variant:2}),
      heldItem: 'eviolite'
    },],
    prizes: {
      item: ['tm-Head Smash'],
      pokegearId: gold10P('PKGR_GRANT', 'PKGR_GRANT_GOLD'),
    }
  },
  Korrina: {
    allPokemon: [{
      species: Pokemon(P.Lucario, {variant:3}),
      heldItem: 'lucarioite',
    },{
      species: Pokemon(P.Mienshao, {variant:3}),
    },{
      species: Pokemon(P.Machamp, {variant:3}),
    },{
      species: Pokemon(P.Hawlucha, {variant:3}),
    },{
      // via Masters EX
      species: Pokemon(P.Marshadow, {variant:3}),
    },{
      // legends za
      species: Pokemon(P.Gallade, {variant:5}),
      heldItem: 'galladeite'
    },{
      species: Pokemon(P.Crabominable, {variant:5}),
      heldItem: 'crabominableite'
    },{
      species: Pokemon(P.Medicham, {variant:5}),
      heldItem: 'medichamite'
    },{
      species: Pokemon(P.Hawlucha, {variant:5}),
      heldItem: 'hawluchaite'
    },{
      species: Pokemon(P.Chesnaught, {variant:5}),
      heldItem: 'chesnaughtite'
    },{
      species: Pokemon(P.Lucario, {variant:5}),
      heldItem: 'lucarioitez'
    },{
      species: Pokemon(P.Sirfetchd, {variant:5}),
    },],
    prizes: {
      item: ['tm-Power-Up Punch', 'megashard'],
      pokegearId: gold10P('PKGR_KORRINA', 'PKGR_KORRINA_GOLD'),
    }
  },
  Ramos: {
    allPokemon: [{
      species: Pokemon(P.Jumpluff, {variant:4}),
    },{
      species: Pokemon(P.Victreebel, {variant:4}),
    },{
      species: Pokemon(P.Gogoat, {variant:4}),
    },{
      // Anime
      species: Pokemon(P.Sunflora, {variant:4}),
    },{
      species: Pokemon(P.Bellossom, {variant:4}),
    },{
      species: Pokemon(P.Exeggutor, {variant:4}),
    },],
    prizes: {
      item: ['tm-Petal Blizzard'],
      pokegearId: gold10P('PKGR_RAMOS', 'PKGR_RAMOS_GOLD'),
    }
  },
  Clemont: {
    allPokemon: [{
      species: Pokemon(P.Emolga, {variant:1}),
    },{
      species: Pokemon(P.Magnezone, {variant:1}),
    },{
      species: Pokemon(P.Heliolisk, {variant:1}),
    },{
      // anime
      species: Pokemon(P.Diggersby, {variant:1}),
    },{
      species: Pokemon(P.Chesnaught, {variant:1}),
    },{
      species: Pokemon(P.Luxray, {variant:1}),
    },{
      species: Pokemon(P.Dedenne, {variant:1}),
    },],
    prizes: {
      item: ['tm-Nuzzle'],
      pokegearId: gold10P('PKGR_CLEMONT', 'PKGR_CLEMONT_GOLD'),
    }
  },
  Valerie: {
    allPokemon: [{
      species: Pokemon(P.Mawile, {variant:2}),
    },{
      species: Pokemon(P.Mr_Mime, {variant:2}),
    },{
      species: Pokemon(P.Sylveon, {variant:2}),
    },{
      // via Anime
      species: Pokemon(P.Aromatisse, {variant:2}),
    },],
    prizes: {
      item: ['tm-Play Rough'],
      pokegearId: gold10P('PKGR_VALERIE', 'PKGR_VALERIE_GOLD'),
    }
  },
  Olympia: {
    allPokemon: [{
      species: Pokemon(P.Sigilyph, {variant:3}),
    },{
      species: Pokemon(P.Slowking, {variant:3}),
    },{
      species: Pokemon(P.Meowstic, {variant:3,gender:'female'}),
    },{
      species: Pokemon(P.Meowstic, {variant:3,gender:'male'}),
    },],
    prizes: {
      item: ['tm-Psyshock'],
      pokegearId: gold10P('PKGR_OLYMPIA', 'PKGR_OLYMPIA_GOLD'),
    }
  },
  Wulfric: {
    allPokemon: [{
      species: Pokemon(P.Abomasnow, {variant:4}),
    },{
      species: Pokemon(P.Abomasnow, {variant:4}),
      heldItem: 'abomasnowite',
    },{
      species: Pokemon(P.Cryogonal, {variant:4}),
    },{
      species: Pokemon(P.Avalugg, {variant:4}),
    },],
    prizes: {
      item: ['tm-Freeze-Dry'],
      pokegearId: gold10P('PKGR_WULFRIC', 'PKGR_WULFRIC_GOLD'),
    }
  },
  Malva: {
    allPokemon: [{
      species: Pokemon(P.Pyroar, {variant:1,gender:'female'}),
    },{
      species: Pokemon(P.Torkoal, {variant:1}),
    },{
      species: Pokemon(P.Chandelure, {variant:1}),
    },{
      species: Pokemon(P.Talonflame, {variant:1}),
    },{
      // via anime
      species: Pokemon(P.Houndoom, {variant:1}),
      heldItem: 'houndoomite',
    },],
    prizes: {
      item: ['houndoomite'],
      pokegearId: gold10P('PKGR_MALVA', 'PKGR_MALVA_GOLD'),
    }
  },
  Siebold: {
    allPokemon: [{
      species: Pokemon(P.Clauncher, {variant:2}),
    },{
      species: Pokemon(P.Gyarados, {variant:2}),
    },{
      species: Pokemon(P.Starmie, {variant:2}),
    },{
      species: Pokemon(P.Barbaracle, {variant:2}),
    },{
      // via masters ex
      species: Pokemon(P.Octillery, {variant:2}),
    },{
      // via anime
      species: Pokemon(P.Blastoise, {variant:2}),
      heldItem: 'blastoiseite'
    },],
    prizes: {
      item: ['blastoiseite'],
      pokegearId: gold10P('PKGR_SIEBOLD', 'PKGR_SIEBOLD_GOLD'),
    }
  },
  Wikstrom: {
    allPokemon: [{
      species: Pokemon(P.Klefki, {variant:3}),
    },{
      species: Pokemon(P.Probopass, {variant:3}),
    },{
      species: Pokemon(P.Scizor, {variant:3}),
    },{
      species: Pokemon(P.Aegislash, {variant:3}),
    },{
      // in anime
      species: Pokemon(P.Scizor, {variant:3}),
      heldItem: 'scizorite'
    },{
      species: Pokemon(P.Chandelure, {variant:3}),
    },{
      species: Pokemon(P.Escavalier, {variant:3}),
    },{
      species: Pokemon(P.Dedenne, {variant:3}),
    },],
    prizes: {
      item: ['scizorite'],
      pokegearId: gold10P('PKGR_WIKSTROM', 'PKGR_WIKSTROM_GOLD'),
    }
  },
  Drasna: {
    allPokemon: [{
      species: Pokemon(P.Dragalge, {variant:4}),
    },{
      species: Pokemon(P.Druddigon, {variant:4}),
    },{
      species: Pokemon(P.Altaria, {variant:4}),
    },{
      species: Pokemon(P.Noivern, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DRASNA', 'PKGR_DRASNA_GOLD'),
    }
  },
  Diantha: {
    allPokemon: [{
      species: Pokemon(P.Hawlucha, {variant:5}),
    },{
      species: Pokemon(P.Tyrantrum, {variant:5}),
    },{
      species: Pokemon(P.Aurorus, {variant:5}),
    },{
      species: Pokemon(P.Gourgeist, {variant:5}),
    },{
      species: Pokemon(P.Goodra, {variant:5}),
    },{
      species: Pokemon(P.Gardevoir, {variant:5}),
      heldItem: 'gardevoirite',
    },{
      // via masters ex
      species: Pokemon(P.Keldeo, {variant:5}),
    },{
      species: Pokemon(P.Diancie, {variant:5}),
      heldItem: 'diancieite',
    },],
    prizes: {
      item: ['gardevoirite'],
      pokegearId: gold10P('PKGR_DIANTHA', 'PKGR_DIANTHA_GOLD'),
    }
  },
  Shauna: {
    allPokemon: [{
      species: Pokemon(P.Delcatty, {variant:1}),
    },{
      species: Pokemon(P.Goodra, {variant:1}),
    },{
      species: Pokemon(P.Chesnaught, {variant:1}),
    },{
      species: Pokemon(P.Delphox, {variant:1}),
    },{
      species: Pokemon(P.Greninja, {variant:1}),
    },{
      // via masters ex
      species: Pokemon(P.Sylveon, {variant:1}),
    },{
      species: Pokemon(P.Klefki, {variant:1}),
    },{
      // via manga
      species: Pokemon(P.Furfrou, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SHAUNA', 'PKGR_SHAUNA_GOLD'),
    }
  },
  Tierno: {
    allPokemon: [{
      species: Pokemon(P.Talonflame, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Roserade, {variant:2}),
    },{
      species: Pokemon(P.Crawdaunt, {variant:2}),
    },{
      species: Pokemon(P.Hawlucha, {variant:2}),
      heldItem: 'salac'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_TIERNO', 'PKGR_TIERNO_GOLD'),
    }
  },
  Trevor: {
    allPokemon: [{
      species: Pokemon(P.Raichu, {variant:3}),
    },{
      species: Pokemon(P.Aerodactyl, {variant:3}),
    },{
      species: Pokemon(P.Florges, {variant:3,form:'orange'}),
    },{
      species: Pokemon(P.Tyrantrum, {variant:3}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Aurorus, {variant:3}),
      heldItem: 'expertbelt'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_TREVOR', 'PKGR_TREVOR_GOLD'),
    }
  },
  Lysandre: {
    allPokemon: [{
      species: Pokemon(P.Mienshao, {variant:5}),
    },{
      species: Pokemon(P.Honchkrow, {variant:5}),
    },{
      species: Pokemon(P.Pyroar, {variant:5,gender:'male'}),
    },{
      species: Pokemon(P.Gyarados, {variant:5}),
      heldItem: 'gyaradosite',
    },{
      species: Pokemon(P.Xerneas, {variant:5}),
    },{
      species: Pokemon(P.Yveltal, {variant:5}),
    },{
      // via masters ex
      species: Pokemon(P.Volcanion, {variant:5}),
    },{
      // via anime
      species: Pokemon(P.Gyarados, {variant:5,shiny:true}),
      heldItem: 'gyaradosite'
    },{
      // legendsza
      species: Pokemon(P.Florges, {variant:5,form:'red'}),
    },{
      species: Pokemon(P.Sableye, {variant:5}),
    },{
      species: Pokemon(P.Noivern, {variant:5}),
    },{
      species: Pokemon(P.Garbodor, {variant:5}),
    },],
    prizes: {
      item: ['zygardecell'],
      pokegearId: gold10P('PKGR_LYSANDRE', 'PKGR_LYSANDRE_GOLD'),
    }
  },
  Aliana: {
    allPokemon: [{
      species: Pokemon(P.Mightyena, {variant:1}),
    },{
      species: Pokemon(P.Druddigon, {variant:1}),
    },{
      // via manga
      species: Pokemon(P.Diggersby, {variant:1}),
    },{
      species: Pokemon(P.Gourgeist, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ALIANA', 'PKGR_ALIANA_GOLD'),
    }
  },
  Bryony: {
    allPokemon: [{
      species: Pokemon(P.Liepard, {variant:2}),
    },{
      species: Pokemon(P.Bisharp, {variant:2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BRYONY', 'PKGR_BRYONY_GOLD'),
    }
  },
  Celosia: {
    allPokemon: [{
      species: Pokemon(P.Manectric, {variant:3}),
    },{
      species: Pokemon(P.Drapion, {variant:3}),
    },{
      // manga
      species: Pokemon(P.Aegislash, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CELOSIA', 'PKGR_CELOSIA_GOLD'),
    }
  },
  Mable: {
    allPokemon: [{
      species: Pokemon(P.Houndoom, {variant:4}),
    },{
      species: Pokemon(P.Weavile, {variant:4}),
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_MABLE', 'PKGR_MABLE_GOLD'),
    }
  },
  Xerosic: {
    allPokemon: [{
      species: Pokemon(P.Crobat, {variant:4}),
    },{
      species: Pokemon(P.Malamar, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_XEROSIC', 'PKGR_XEROSIC_GOLD'),
    }
  },
  Emma: {
    allPokemon: [{
      species: Pokemon(P.Espurr, {variant:5}),
    },{
      species: Pokemon(P.Jellicent, {variant:5}),
    },{
      species: Pokemon(P.Volcarona, {variant:5}),
    },{
      species: Pokemon(P.Whimsicott, {variant:5}),
    },{
      species: Pokemon(P.Mawile, {variant:5}),
    },{
      species: Pokemon(P.Granbull, {variant:5}),
    },{
      species: Pokemon(P.Persian, {variant:5}),
    },{
      species: Pokemon(P.Crobat, {variant:4}),
    },{
      species: Pokemon(P.Malamar, {variant:4}),
    },{
      // via manga
      species: Pokemon(P.Trevenant, {variant:5}),
    },{
      species: Pokemon(P.Hawlucha, {variant:5}),
    },{
        // legends za
      species: Pokemon(P.Ampharos, {variant:5}),
    },{
      species: Pokemon(P.Lopunny, {variant:5}),
    },{
      species: Pokemon(P.Abomasnow, {variant:5}),
    },{
      species: Pokemon(P.Lucario, {variant:5}),
      heldItem: 'lucarioite'
    },{
      species: Pokemon(P.Malamar, {variant:5}),
      heldItem: 'malamarite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_EMMA', 'PKGR_EMMA_GOLD'),
    }
  },
  Sycamore: {
    allPokemon: [{
      species: Pokemon(P.Venusaur, {variant:5}),
    },{
      species: Pokemon(P.Charizard, {variant:5}),
    },{
      species: Pokemon(P.Blastoise, {variant:5}),
    },{
      species: Pokemon(P.Gogoat, {variant:5}),
    },{
      species: Pokemon(P.Xerneas, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SYCAMORE', 'PKGR_SYCAMORE_GOLD'),
    }
  },
  X: {
    allPokemon: [{
      species: Pokemon(P.Meowstic, {variant:5,gender:'male'}),
    },{
      species: Pokemon(P.Clefable, {variant:5}),
    },{
      species: Pokemon(P.Jolteon, {variant:5}),
    },{
      species: Pokemon(P.Absol, {variant:5}),
      heldItem: 'absolite'
    },{
      species: Pokemon(P.Altaria, {variant:5}),
    },{
      species: Pokemon(P.Delphox, {variant:5}),
    },{
      species: Pokemon(P.Flareon, {variant:5}),
    },{
      species: Pokemon(P.Greninja, {variant:5}),
    },{
      species: Pokemon(P.Vaporeon, {variant:5}),
    },{
      species: Pokemon(P.Chesnaught, {variant:5}),
    },{
      species: Pokemon(P.Greninja, {variant:5,shiny:true}),
    },{
      species: Pokemon(P.Sylveon, {variant:5}),
    },{
      // via animation
      species: Pokemon(P.Charizard, {variant:5}),
      heldItem: 'charizarditex'
    },{
      // via manga
      species: Pokemon(P.Kangaskhan, {variant:5}),
      heldItem: 'kangaskhanite'
    },{
      species: Pokemon(P.Manectric, {variant:5}),
      heldItem: 'manectricite'
    },{
      species: Pokemon(P.Gengar, {variant:5}),
      heldItem: 'gengarite'
    },{
      species: Pokemon(P.Pinsir, {variant:5}),
      heldItem: 'pinsirite'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_X', 'PKGR_X_GOLD'),
    }
  },
  Y: {
    allPokemon: [{
      species: Pokemon(P.Meowstic, {variant:5,gender:'female'}),
    },{
      species: Pokemon(P.Clefable, {variant:5}),
    },{
      species: Pokemon(P.Jolteon, {variant:5}),
    },{
      species: Pokemon(P.Absol, {variant:5}),
      heldItem: 'absolite'
    },{
      species: Pokemon(P.Altaria, {variant:5}),
    },{
      species: Pokemon(P.Delphox, {variant:5}),
    },{
      species: Pokemon(P.Flareon, {variant:5}),
    },{
      species: Pokemon(P.Greninja, {variant:5}),
    },{
      species: Pokemon(P.Vaporeon, {variant:5}),
    },{
      species: Pokemon(P.Chesnaught, {variant:5}),
    },{
      species: Pokemon(P.Whimsicott, {variant:5}),
    },{
      species: Pokemon(P.Talonflame, {variant:5}),
    },{
      species: Pokemon(P.Zygarde, {variant:5,form:'complete'}),
    },{
      // via anime
      species: Pokemon(P.Pancham, {variant:5}),
    },{
      // via manga
      species: Pokemon(P.Rhyperior, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_Y', 'PKGR_Y_GOLD'),
    }
  },
  AZ: {
    allPokemon: [{
      species: Pokemon(P.Torkoal, {variant:5}),
    },{
      species: Pokemon(P.Golurk, {variant:5}),
    },{
      species: Pokemon(P.Sigilyph, {variant:5}),
    },{
      species: Pokemon(P.Floette, {variant:5,form:'eternal'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_AZ', 'PKGR_AZ_GOLD'),
    }
  },
  Ilima: {
    allPokemon: [{
      species: Pokemon(P.Gumshoos, {form:'totem',variant:1}),
    },{
      species: Pokemon(P.Raticate, {form:'totem',variant:1}),
    },{
      species: Pokemon(P.Smeargle, {variant:1}),
    },{
      species: Pokemon(P.Komala, {variant:1}),
      heldItem: 'znormalium',
    },{
      // Anime
      species: Pokemon(P.Eevee, {variant:1}),
    },{
      species: Pokemon(P.Kangaskhan, {variant:1}),
    },],
    prizes: {
      item: ['tm-Power Trip'],
      pokegearId: gold10P('PKGR_ILIMA', 'PKGR_ILIMA_GOLD'),
    }
  },
  Lana: {
    allPokemon: [{
      species: Pokemon(P.Araquanid, {form:'totem',variant:2}),
      heldItem: 'zwaterium',
    },{
      species: Pokemon(P.Lanturn, {variant:2}),
    },{
      species: Pokemon(P.Cloyster, {variant:2}),
    },{
      // Masters EX
      species: Pokemon(P.Tapu_Lele, {variant:2}),
    },{
      species: Pokemon(P.Wishiwashi, {variant:2,form:'school'}),
    },{
      // Anime
      species: Pokemon(P.Primarina, {variant:2}),
    },{
      species: Pokemon(P.Eevee, {variant:2}),
      heldItem: 'eviolite'
    },],
    prizes: {
      item: ['tm-Liquidation'],
      pokegearId: gold10P('PKGR_LANA', 'PKGR_LANA_GOLD'),
    }
  },
  Kiawe: {
    allPokemon: [{
      species: Pokemon(P.Marowak, {form:'totem',variant:3}),
      heldItem: 'zfirium',
    },{
      species: Pokemon(P.Arcanine, {variant:3}),
    },{
      species: Pokemon(P.Talonflame, {variant:3}),
    },{
      // Manga
      species: Pokemon(P.Charizard, {variant:3}),
    },{
      // Anime
      species: Pokemon(P.Turtonator, {variant:3}),
    },],
    prizes: {
      item: ['tm-Burn Up'],
      pokegearId: gold10P('PKGR_KIAWE', 'PKGR_KIAWE_GOLD'),
    }
  },
  Mallow: {
    allPokemon: [{
      species: Pokemon(P.Lurantis, {form:'totem',variant:4}),
      heldItem: 'zgrassium',
    },{
      species: Pokemon(P.Trevenant, {variant:4}),
    },{
      species: Pokemon(P.Shiinotic, {variant:4}),
    },{
      species: Pokemon(P.Tsareena, {variant:4}),
      heldItem: 'zgrassium',
    },{
      // Masters EX
      species: Pokemon(P.Appletun, {variant:4}),
    }],
    prizes: {
      item: ['tm-Solar Blade'],
      pokegearId: gold10P('PKGR_MALLOW', 'PKGR_MALLOW_GOLD'),
    }
  },
  Sophocles: {
    allPokemon: [{
      species: Pokemon(P.Togedemaru, {variant:1,form:'totem'}),
    },{
      species: Pokemon(P.Vikavolt, {variant:1,form:'totem'}),
    },{
      species: Pokemon(P.Electivire, {variant:1}),
    },{
      species: Pokemon(P.Magnezone, {variant:1}),
    },{
      species: Pokemon(P.Golem, {variant:1,form:'alolan'}),
      heldItem: 'zelectrium',
    },],
    prizes: {
      item: ['tm-Zing Zap'],
      pokegearId: gold10P('PKGR_SOPHOCLES', 'PKGR_SOPHOCLES_GOLD'),
    }
  },
  Acerola: {
    allPokemon: [{
      species: Pokemon(P.Mimikyu, {variant:2,form:'totem'}),
    },{
      species: Pokemon(P.Sableye, {variant:2}),
    },{
      species: Pokemon(P.Drifblim, {variant:2}),
    },{
      species: Pokemon(P.Froslass, {variant:2}),
    },{
      species: Pokemon(P.Dhelmise, {variant:2}),
    },{
      species: Pokemon(P.Banette, {variant:2}),
    },{
    // Masters EX
      species: Pokemon(P.Tapu_Bulu, {variant:2}),
    },{
      species: Pokemon(P.Jellicent, {variant:2,gender:'male'}),
    },{
      // in anime
      species: Pokemon(P.Mimikyu, {variant:2,shiny:true}),
    },{
      species: Pokemon(P.Palossand, {variant:2}),
      heldItem: 'zghostium',
    },],
    prizes: {
      item: ['tm-Phantom Force'],
      pokegearId: gold10P('PKGR_ACEROLA', 'PKGR_ACEROLA_GOLD'),
    }
  },
  Mina: {
    allPokemon: [{
      species: Pokemon(P.Klefki, {variant:3}),
    },{
      species: Pokemon(P.Shiinotic, {variant:3}),
    },{
      species: Pokemon(P.Granbull, {variant:3}),
    },{
      species: Pokemon(P.Ribombee, {variant:3}),
      heldItem: 'zfairium',
    },{
      species: Pokemon(P.Wigglytuff, {variant:3}),
    },{
      species: Pokemon(P.Mawile, {variant:3}),
    },{
      species: Pokemon(P.Mr_Mime, {variant:3}),
    },{
      species: Pokemon(P.Ninetales, {variant:3,form:'alolan'}),
    },{
      // masters ex
      species: Pokemon(P.Tapu_Fini, {variant:3}),
    },],
    prizes: {
      item: ['tm-Dragon Pulse'],
      pokegearId: gold10P('PKGR_MINA', 'PKGR_MINA_GOLD'),
    }
  },
  Hala: {
    allPokemon: [{
      species: Pokemon(P.Primeape, {variant:1}),
    },{
      species: Pokemon(P.Crabrawler, {variant:1}),
      heldItem: 'zfightinium',
    },{
      species: Pokemon(P.Hariyama, {variant:1}),
    },{
      species: Pokemon(P.Poliwrath, {variant:1}),
    },{
      species: Pokemon(P.Bewear, {variant:1}),
    },{
      species: Pokemon(P.Machamp, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_HALA', 'PKGR_HALA_GOLD'),
    }
  },
  Olivia: {
    allPokemon: [{
      species: Pokemon(P.Probopass, {variant:2}),
    },{
      species: Pokemon(P.Lycanroc, {variant:2,form:'midnight'}),
      heldItem: 'zrockium',
    },{
      species: Pokemon(P.Gigalith, {variant:2}),
    },{
      species: Pokemon(P.Relicanth, {variant:2}),
    },{
      species: Pokemon(P.Carbink, {variant:2}),
    },{
      species: Pokemon(P.Golem, {variant:2,form:'alolan'}),
    },{
      species: Pokemon(P.Armaldo, {variant:2}),
    },{
      species: Pokemon(P.Cradily, {variant:2}),
    },{
      species: Pokemon(P.Lycanroc, {variant:2,form:'midday'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_OLIVIA', 'PKGR_OLIVIA_GOLD'),
    }
  },
  Nanu: {
    allPokemon: [{
      species: Pokemon(P.Sableye, {variant:3}),
    },{
      species: Pokemon(P.Krookodile, {variant:3}),
    },{
      species: Pokemon(P.Persian, {variant:3,form:'alolan'}),
      heldItem: 'zdarkinium',
    },{
      species: Pokemon(P.Honchkrow, {variant:3}),
    },{
      species: Pokemon(P.Absol, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_NANU', 'PKGR_NANU_GOLD'),
    }
  },
  Hapu: {
    allPokemon: [{
      species: Pokemon(P.Dugtrio, {variant:4,form:'alolan'}),
    },{
      species: Pokemon(P.Mudsdale, {variant:4}),
      heldItem: 'zgroundium',
    },{
      species: Pokemon(P.Gastrodon, {variant:4,form:'east_sea'}),
    },{
      species: Pokemon(P.Flygon, {variant:4}),
    },{
      species: Pokemon(P.Krookodile, {variant:4}),
    },{
      species: Pokemon(P.Golurk, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_HAPU', 'PKGR_HAPU_GOLD'),
    }
  },
  Molayne: {
    allPokemon: [{
      species: Pokemon(P.Skarmory, {variant:1}),
    },{
      species: Pokemon(P.Metagross, {variant:1}),
    },{
      species: Pokemon(P.Dugtrio, {variant:1,form:'alolan'}),
      heldItem: 'zsteelium',
    },{
      species: Pokemon(P.Magnezone, {variant:1}),
    },{
      species: Pokemon(P.Sandslash, {variant:1,form:'alolan'}),
    },{
      species: Pokemon(P.Klefki, {variant:1}),
    },{
      species: Pokemon(P.Bisharp, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MOLAYNE', 'PKGR_MOLAYNE_GOLD'),
    }
  },
  Kahili: {
    allPokemon: [{
      species: Pokemon(P.Skarmory, {variant:4}),
    },{
      species: Pokemon(P.Crobat, {variant:4}),
    },{
      species: Pokemon(P.Oricorio, {variant:4,form:'baile'}),
    },{
      species: Pokemon(P.Mandibuzz, {variant:4}),
    },{
      species: Pokemon(P.Toucannon, {variant:4}),
      heldItem: 'zflyinium',
    },{
      species: Pokemon(P.Braviary, {variant:4}),
    },{
      species: Pokemon(P.Hawlucha, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_KAHILI', 'PKGR_KAHILI_GOLD'),
    }
  },
  Plumeria: {
    allPokemon: [{
      species: Pokemon(P.Crobat, {variant:1}),
    },{
      species: Pokemon(P.Salazzle, {variant:1}),
      heldItem: 'zpoisonium'
    },{
      species: Pokemon(P.Muk, {variant:1,form:'alolan'}),
    },{
      species: Pokemon(P.Toxapex, {variant:1}),
    },{
      species: Pokemon(P.Gengar, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PLUMERIA', 'PKGR_PLUMERIA_GOLD'),
    }
  },
  Gladion: {
    allPokemon: [{
      species: Pokemon(P.Silvally, {variant:2}),
      heldItem: 'fairymemory'
    },{
      species: Pokemon(P.Crobat, {variant:2}),
    },{
      species: Pokemon(P.Weavile, {variant:2}),
    },{
      species: Pokemon(P.Lucario, {variant:2}),
      heldItem: 'zsteelium',
    },{
      species: Pokemon(P.Porygon_Z, {variant:2}),
    },{
      species: Pokemon(P.Zoroark, {variant:2}),
    },{
      species: Pokemon(P.Venusaur, {variant:2}),
    },{
      species: Pokemon(P.Charizard, {variant:2}),
    },{
      species: Pokemon(P.Blastoise, {variant:2}),
    },{
      // Masters EX
      species: Pokemon(P.Magearna, {variant:2}),
    },],
    prizes: noItemsAndCard('GLADION'),
  },
  Guzma: {
    allPokemon: [{
      species: Pokemon(P.Golisopod, {variant:3}),
    },{
      species: Pokemon(P.Ariados, {variant:3}),
    },{
      species: Pokemon(P.Masquerain, {variant:3}),
    },{
      species: Pokemon(P.Pinsir, {variant:3}),
    },{
      species: Pokemon(P.Scizor, {variant:3}),
    },{
      species: Pokemon(P.Vikavolt, {variant:3}),
    },{
      // Masters EX
      species: Pokemon(P.Buzzwole, {variant:3}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GUZMA', 'PKGR_GUZMA_GOLD'),
    }
  },
  Faba: {
    allPokemon: [{
      species: Pokemon(P.Hypno, {variant:4}),
    },{
      species: Pokemon(P.Bruxish, {variant:4}),
    },{
      species: Pokemon(P.Slowbro, {variant:4}),
    },{
      species: Pokemon(P.Raichu, {variant:4,form:'alolan'}),
    },{
      species: Pokemon(P.Alakazam, {variant:4}),
    },{
      species: Pokemon(P.Claydol, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_FABA', 'PKGR_FABA_GOLD'),
    }
  },
  Lusamine: {
    allPokemon: [{
      species: Pokemon(P.Clefable, {variant:5}),
    },{
      species: Pokemon(P.Lilligant, {variant:5}),
    },{
      species: Pokemon(P.Mismagius, {variant:5}),
    },{
      species: Pokemon(P.Milotic, {variant:5}),
    },{
      species: Pokemon(P.Bewear, {variant:5}),
    },{
      species: Pokemon(P.Lopunny, {variant:5}),
    },{
      species: Pokemon(P.Pheromosa, {variant:5}),
    },{
      species: Pokemon(P.Necrozma, {variant:5,form:'dusk_mane'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_LUSAMINE', 'PKGR_LUSAMINE_GOLD'),
    }
  },
  Hau: {
    allPokemon: [{
      species: Pokemon(P.Decidueye, {variant:5}),
      heldItem: 'zgrassium',
    },{
      species: Pokemon(P.Incineroar, {variant:5}),
      heldItem: 'zfirium',
    },{
      species: Pokemon(P.Primarina, {variant:5}),
      heldItem: 'zwaterium',
    },{
      species: Pokemon(P.Raichu, {variant:5,form:'alolan'}),
    },{
      species: Pokemon(P.Vaporeon, {variant:5}),
    },{
      species: Pokemon(P.Flareon, {variant:5}),
    },{
      species: Pokemon(P.Leafeon, {variant:5}),
    },{
      species: Pokemon(P.Komala, {variant:5}),
    },{
      species: Pokemon(P.Crabominable, {variant:5}),
    },{
      species: Pokemon(P.Tauros, {variant:5}),
    },{
      species: Pokemon(P.Noivern, {variant:5}),
    },{
      // masters ex
      species: Pokemon(P.Tapu_Koko, {variant:5}),
    },],
    prizes: noItemsAndCard('HAU'),
  },
  Ryuki: {
    allPokemon: [{
      species: Pokemon(P.Garchomp, {variant:5}),
    },{
      species: Pokemon(P.Drampa, {variant:5}),
    },{
      species: Pokemon(P.Turtonator, {variant:5}),
    },{
      species: Pokemon(P.Dragonite, {variant:5}),
    },{
      species: Pokemon(P.Kommo_o, {variant:5}),
    },{
      // anime
      species: Pokemon(P.Hydreigon, {variant:5}),
    },{
      species: Pokemon(P.Druddigon, {variant:5}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_RYUKI', 'PKGR_RYUKI_GOLD'),
    }
  },
  Kukui: {
    allPokemon: [{
      species: Pokemon(P.Lycanroc, {variant:1,form:'midday'}),
    },{
      species: Pokemon(P.Ninetales, {variant:1,form:'alolan'}),
    },{
      species: Pokemon(P.Braviary, {variant:1}),
    },{
      species: Pokemon(P.Magnezone, {variant:1}),
    },{
      species: Pokemon(P.Snorlax, {variant:1}),
    },{
      species: Pokemon(P.Decidueye, {variant:1}),
      heldItem: 'zgrassium'
    },{
      species: Pokemon(P.Incineroar, {variant:1}),
      heldItem: 'zfirium'
    },{
      species: Pokemon(P.Primarina, {variant:1}),
      heldItem: 'zwaterium',
    },{
      // anime
      species: Pokemon(P.Lucario, {variant:1}),
    },{
      species: Pokemon(P.Venusaur, {variant:1}),
    },{
      species: Pokemon(P.Empoleon, {variant:1}),
    },],
    prizes: noItemsAndCard('KUKUI'),
  },
  Tristan: {
  // https://www.serebii.net/ultrasunultramoon/elitefour.shtml
    allPokemon: [{
      species: Pokemon(P.Emolga, {variant:1}),
    },{
      species: Pokemon(P.Exeggutor, {variant:1,form:'alolan'}),
    },{
      species: Pokemon(P.Sharpedo, {variant:1}),
    },{
      species: Pokemon(P.Magmortar, {variant:1}),
    },{
      species: Pokemon(P.Tauros, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_TRISTAN', 'PKGR_TRISTAN_GOLD'),
    }
  },
  Sun: {
    allPokemon: [{
      species: Pokemon(P.Persian, {variant:1,form:'alolan'}),
    },{
      species: Pokemon(P.Incineroar, {variant:1}),
    },{
      species: Pokemon(P.Wishiwashi, {variant:1,form:'school'}),
    },{
      species: Pokemon(P.Mimikyu, {variant:1}),
    },{
      species: Pokemon(P.Crabominable, {variant:1}),
    },{
      species: Pokemon(P.Stakataka, {variant:1}),
    },{
      // masters
      species: Pokemon(P.Primarina, {variant:1}),
    },{
      species: Pokemon(P.Espeon, {variant:1}),
    },{
      species: Pokemon(P.Necrozma, {variant:1,form:'dusk_mane'}),
    },],
    prizes: noItemsAndCard('SUN'),
  },
  Moon: {
    allPokemon: [{
      species: Pokemon(P.Decidueye, {variant:1}),
    },{
      species: Pokemon(P.Umbreon, {variant:1}),
    },{
      species: Pokemon(P.Scizor, {variant:1}),
      heldItem: 'scizorite',
    },{
      species: Pokemon(P.Nihilego, {variant:1}),
    },{
      species: Pokemon(P.Necrozma, {variant:1,form:'dawn_wings'}),
    },{
      species: Pokemon(P.Vikavolt, {variant:1}),
    },{
      species: Pokemon(P.Toxapex, {variant:1}),
    },{
      species: Pokemon(P.Muk, {variant:1,form:'alolan'}),
    },],
    prizes: noItemsAndCard('MOON'),
  },
  Sina: {
    allPokemon: [{
      species: Pokemon(P.Drampa, {variant:1}),
      heldItem: 'zdragonium'
    },{
      species: Pokemon(P.Lilligant, {variant:1}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Abomasnow, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Oranguru, {variant:1}),
      heldItem: 'mentalherb'
    },{
      species: Pokemon(P.Mandibuzz, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Glaceon, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Sandslash, {variant:1}),
      //heldItem: 'smoothrock'
    },{
      species: Pokemon(P.Abomasnow, {variant:1}),
      heldItem: 'abomasnowite'
    },{
      species: Pokemon(P.Sandslash, {variant:1,form:'alolan'}),
      heldItem: 'zicium'
    },{
      species: Pokemon(P.Jynx, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SINA', 'PKGR_SINA_GOLD'),
    }
  },
  Dexio: {
    allPokemon: [{
      species: Pokemon(P.Espeon, {variant:2}),
    },{
      species: Pokemon(P.Raichu, {variant:2,form:'alolan'}),
    },{
      species: Pokemon(P.Slowking, {variant:2}),
    },{
      species: Pokemon(P.Metagross, {variant:2}),
    },{
      species: Pokemon(P.Alakazam, {variant:2}),
      heldItem: 'alakazamite'
    },{
      species: Pokemon(P.Zygarde, {variant:2,form:'ten'}),
    },{
      species: Pokemon(P.Turtonator, {variant:2}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Slowbro, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Whimsicott, {variant:2}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Passimian, {variant:2}),
      heldItem: 'choicescarf'
    },{
      species: Pokemon(P.Ninetales, {variant:2}),
      heldItem: 'widelens'
    },{
      species: Pokemon(P.Braviary, {variant:2}),
      heldItem: 'choicescarf'
    },{
      species: Pokemon(P.Ninetales, {variant:2,form:'alolan'}),
      heldItem: 'zpsychicium'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_DEXIO', 'PKGR_DEXIO_GOLD'),
    }
  },
  Sword: {
    allPokemon: [{
      species: Pokemon(P.Zacian,{variant:5}),
      heldItem: 'rustedsword',
    },{
      species: Pokemon(P.Inteleon, {variant:5}),
    },{
      species: Pokemon(P.Urshifu, {variant:5,form:'single_strike',gmax:true}),
      heldItem: 'dynamaxband',
    },{
      species: Pokemon(P.Rillaboom, {variant:5}),
    },{
      species: Pokemon(P.Cinderace, {variant:5,gmax:true}),
      heldItem: 'dynamaxband'
    },{
      species: Pokemon(P.Cinderace, {variant:5,teraType:'Rock'}),
      heldItem: 'teraorb',
    },{
      // Manga
      species: Pokemon(P.Barraskewda, {variant:5}),
    },{
      species: Pokemon(P.Toxtricity, {variant:5,gmax:true,form:'amped'}),
    },{
      species: Pokemon(P.Eiscue, {variant:5,form:'ice_face'}),
    },{
      species: Pokemon(P.Falinks, {variant:5}),
    },{
      species: Pokemon(P.Stunfisk, {variant:5,form:'galarian'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SWORD', 'PKGR_SWORD_GOLD'),
    }
  },
  Shield: {
    allPokemon: [{
      species: Pokemon(P.Greedent, {variant:5}),
    },{
      species: Pokemon(P.Rillaboom, {variant:5,gmax:true}),
      heldItem: 'dynamaxband',
    },{
      species: Pokemon(P.Spectrier, {variant:5}),
      heldItem: 'dynamaxband',
    },{
      // masters ex
      species: Pokemon(P.Sirfetchd, {variant:5}),
    },{
      species: Pokemon(P.Conkeldurr, {variant:5}),
    },{
      species: Pokemon(P.Oranguru, {variant:5}),
    },{
      species: Pokemon(P.Mr_Rime, {variant:5}),
    },{
      species: Pokemon(P.Urshifu, {variant:5,form:'rapid_strike'}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SHIELD', 'PKGR_SHIELD_GOLD'),
    }
  },
  Milo: {
    allPokemon: [{
      species: Pokemon(P.Shiftry, {variant:1}),
    },{
      species: Pokemon(P.Eldegoss, {variant:1}),
    },{
      species: Pokemon(P.Bellossom, {variant:1}),
    },{
      species: Pokemon(P.Cherrim, {variant:1}),
    },{
      species: Pokemon(P.Ludicolo, {variant:1}),
    },{
      species: Pokemon(P.Tsareena, {variant:1}),
    },{
      species: Pokemon(P.Flapple, {variant:1, gmax: true}),
      heldItem: 'dynamaxband'
    },{
      species: Pokemon(P.Appletun, {variant:1, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['tm-Leafage'],
      pokegearId: gold10P('PKGR_MILO', 'PKGR_MILO_GOLD'),
    }
  },
  Nessa: {
    allPokemon: [{
      species: Pokemon(P.Golisopod, {variant:2}),
    },{
      species: Pokemon(P.Pelipper, {variant:2}),
    },{
      species: Pokemon(P.Quagsire, {variant:2}),
    },{
      species: Pokemon(P.Toxapex, {variant:2}),
    },{
      species: Pokemon(P.Drednaw, {variant:2, gmax: true}),
      heldItem: 'dynamaxband'
    },{
      // Masters EX
      species: Pokemon(P.Eiscue, {variant:2,form:'ice_face'}),
    },{
      // Twilight Wings
      species: Pokemon(P.Milotic, {variant:2}),
    },{
      // Pokemon Adventures
      species: Pokemon(P.Barraskewda, {variant:2}),
    },],
    prizes: {
      item: ['tm-Razor Shell'],
      pokegearId: gold10P('PKGR_NESSA', 'PKGR_NESSA_GOLD'),
    }
  },
  Kabu: {
    allPokemon: [{
      species: Pokemon(P.Torkoal, {variant:3}),
    },{
      species: Pokemon(P.Ninetales, {variant:3}),
    },{
      species: Pokemon(P.Arcanine, {variant:3}),
    },{
      species: Pokemon(P.Salazzle, {variant:3}),
    },{
      species: Pokemon(P.Centiskorch, {variant:3, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['tm-Flame Wheel'],
      pokegearId: gold10P('PKGR_KABU', 'PKGR_KABU_GOLD'),
    }
  },
  Bea: {
    allPokemon: [{
      species: Pokemon(P.Hawlucha, {variant:4}),
    },{
      species: Pokemon(P.Grapploct, {variant:4}),
    },{
      species: Pokemon(P.Sirfetchd, {variant:4}),
    },{
      species: Pokemon(P.Falinks, {variant:4}),
    },{
      species: Pokemon(P.Machamp, {variant:4, gmax: true}),
      heldItem: 'dynamaxband'
    },{
      // Masters EX
      species: Pokemon(P.Hitmontop, {variant:4}),
    },{
      species: Pokemon(P.Vanilluxe, {variant:4}),
    },{
      // anime
      species: Pokemon(P.Pangoro, {variant:4}),
    },],
    prizes: {
      item: ['tm-Body Press'],
      pokegearId: gold10P('PKGR_BEA', 'PKGR_BEA_GOLD'),
    }
  },
  Allister: {
    allPokemon: [{
      species: Pokemon(P.Dusknoir, {variant:4}),
    },{
      species: Pokemon(P.Chandelure, {variant:4}),
    },{
      species: Pokemon(P.Cursola, {variant:4}),
    },{
      species: Pokemon(P.Runerigus, {variant:4}),
    },{
      species: Pokemon(P.Gengar, {variant:4, gmax: true}),
      heldItem: 'dynamaxband'
    },{
      // masters ex
      species: Pokemon(P.Gourgeist, {variant:4,form:'super'}),
    },{
      // manga
      species: Pokemon(P.Drakloak, {variant:4}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ALLISTER', 'PKGR_ALLISTER_GOLD'),
    }
  },
  Bede: {
    allPokemon: [{
      species: Pokemon(P.Mawile, {variant:1}),
    },{
      species: Pokemon(P.Gardevoir, {variant:1}),
    },{
      species: Pokemon(P.Rapidash, {variant:1,form:'galarian'}),
    },{
      species: Pokemon(P.Sylveon, {variant:1}),
    },{
      species: Pokemon(P.Hatterene, {variant:1, gmax: true}),
      heldItem: 'dynamaxband'
    },{
      // Masters EX
      species: Pokemon(P.Articuno, {variant:1,form:'galarian'}),
    },{
      species: Pokemon(P.Inteleon, {variant:1, gmax: true}),
      heldItem: 'dynamaxband'
    },{
      species: Pokemon(P.Iron_Valiant, {variant:1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_BEDE', 'PKGR_BEDE_GOLD'),
    }
  },
  Opal: {
    allPokemon: [{
      species: Pokemon(P.Weezing, {variant:4,form:'galarian'}),
    },{
      species: Pokemon(P.Togekiss, {variant:4}),
    },{
      species: Pokemon(P.Alcremie, {variant:4,gmax:true}),
      heldItem: 'dynamaxband'
    },{
      species: Pokemon(P.Mawile, {variant:4}),
    },],
    prizes: {
      item: ['tm-Draining Kiss'],
      pokegearId: gold10P('PKGR_OPAL', 'PKGR_OPAL_GOLD'),
    }
  },
  Gordie: {
    allPokemon: [{
      species: Pokemon(P.Barbaracle, {variant:2}),
    },{
      species: Pokemon(P.Shuckle, {variant:2}),
    },{
      species: Pokemon(P.Stonjourner, {variant:2}),
    },{
      species: Pokemon(P.Tyranitar, {variant:2}),
    },{
      species: Pokemon(P.Coalossal, {variant:2, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['tm-Mud Shot'],
      pokegearId: gold10P('PKGR_GORDIE', 'PKGR_GORDIE_GOLD'),
    }
  },
  Melony: {
    allPokemon: [{
      species: Pokemon(P.Frosmoth, {variant:2}),
    },{
      species: Pokemon(P.Mr_Rime, {variant:2}),
    },{
      species: Pokemon(P.Eiscue, {variant:2,form:'ice_face'}),
    },{
      species: Pokemon(P.Darmanitan, {variant:2,form:'galarian'}),
    },{
      species: Pokemon(P.Lapras, {variant:2, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['tm-Icicle Spear'],
      pokegearId: gold10P('PKGR_MELONY', 'PKGR_MELONY_GOLD'),
    }
  },
  Piers: {
    allPokemon: [{
      species: Pokemon(P.Scrafty, {variant:3}),
    },{
      species: Pokemon(P.Malamar, {variant:3}),
    },{
      species: Pokemon(P.Skuntank, {variant:3}),
    },{
      species: Pokemon(P.Toxtricity, {variant:3,form:'low_key'}),
    },{
      species: Pokemon(P.Obstagoon, {variant:3}),
    },],
    prizes: {
      item: ['tm-Beat Up'],
      pokegearId: gold10P('PKGR_PIERS', 'PKGR_PIERS_GOLD'),
    }
  },
  Marnie: {
    allPokemon: [{
      species: Pokemon(P.Liepard, {variant:3}),
    },{
      species: Pokemon(P.Toxicroak, {variant:3}),
    },{
      species: Pokemon(P.Scrafty, {variant:3}),
    },{
      species: Pokemon(P.Morpeko, {variant:3}),
    },{
      species: Pokemon(P.Grimmsnarl, {variant:3, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MARNIE', 'PKGR_MARNIE_GOLD'),
    },
  },
  Raihan: {
    allPokemon: [{
      species: Pokemon(P.Torkoal, {variant:4}),
    },{
      species: Pokemon(P.Goodra, {variant:4}),
    },{
      species: Pokemon(P.Turtonator, {variant:4}),
    },{
      species: Pokemon(P.Flygon, {variant:4}),
    },{
      species: Pokemon(P.Sandaconda, {variant:4}),
    },{
      species: Pokemon(P.Duraludon, {variant:4, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['tm-Twister'],
      pokegearId: gold10P('PKGR_RAIHAN', 'PKGR_RAIHAN_GOLD'),
    }
  },
  Hop: {
    allPokemon: [{
      species: Pokemon(P.Dubwool, {variant:5}),
    },{
      species: Pokemon(P.Snorlax, {variant:5}),
    },{
      species: Pokemon(P.Zacian, {variant:5}),
      heldItem: 'rustedsword'
    },{
      species: Pokemon(P.Zamazenta, {variant:5}),
      heldItem: 'rustedshield'
    },{
      species: Pokemon(P.Rillaboom, {variant:5}),
    },{
      species: Pokemon(P.Cinderace, {variant:5}),
    },{
      species: Pokemon(P.Inteleon, {variant:5}),
    },{
      species: Pokemon(P.Corviknight, {variant:5, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_HOP', 'PKGR_HOP_GOLD'),
    }
  },
  Leon: {
    allPokemon: [{
      species: Pokemon(P.Aegislash, {variant:5}),
    },{
      species: Pokemon(P.Dragapult, {variant:5}),
    },{
      species: Pokemon(P.Seismitoad, {variant:5}),
    },{
      species: Pokemon(P.Cinderace, {variant:5}),
    },{
      species: Pokemon(P.Mr_Rime, {variant:5}),
    },{
      species: Pokemon(P.Inteleon, {variant:5}),
    },{
      species: Pokemon(P.Rhyperior, {variant:5}),
    },{
      species: Pokemon(P.Rillaboom, {variant:5}),
    },{
      species: Pokemon(P.Charizard, {variant:5, gmax: true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_LEON', 'PKGR_LEON_GOLD'),
    }
  },
  Sordward: {
    allPokemon: [{
      species: Pokemon(P.Sirfetchd, {variant: 1}),
    },{
      species: Pokemon(P.Golisopod, {variant: 1}),
    },{
      species: Pokemon(P.Doublade, {variant: 1}),
    },{
      species: Pokemon(P.Bisharp, {variant: 1}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SORDWARD', 'PKGR_SORDWARD_GOLD'),
    }
  },
  Shieldbert: {
    allPokemon: [{
      species: Pokemon(P.Sirfetchd, {variant: 2}),
    },{
      species: Pokemon(P.Bronzong, {variant: 2}),
    },{
      species: Pokemon(P.Falinks, {variant: 2}),
    },{
      species: Pokemon(P.Klinklang, {variant: 2}),
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_SHIELDBERT', 'PKGR_SHIELDBERT_GOLD'),
    }
  },
  Klara: {
    allPokemon: [{
      species: Pokemon(P.Slowking, {variant: 3,form:'galarian'}),
    },{
      species: Pokemon(P.Weezing, {variant: 3,form:'galarian'}),
    },{
      species: Pokemon(P.Drapion, {variant: 3}),
    },{
      species: Pokemon(P.Scolipede, {variant: 3}),
    },{
      species: Pokemon(P.Slowbro, {variant: 3,form:'galarian'}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['galaricatwig'],
      pokegearId: gold10P('PKGR_KLARA', 'PKGR_KLARA_GOLD'),
    }
  },
  Avery: {
    allPokemon: [{
      species: Pokemon(P.Slowbro, {variant: 4,form:'galarian'}),
    },{
      species: Pokemon(P.Rapidash, {variant: 4,form:'galarian'}),
    },{
      species: Pokemon(P.Swoobat, {variant: 4}),
    },{
      species: Pokemon(P.Alakazam, {variant: 4}),
    },{
      species: Pokemon(P.Slowking, {variant: 4,form:'galarian'}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['galaricatwig'],
      pokegearId: gold10P('PKGR_AVERY', 'PKGR_AVERY_GOLD'),
    }
  },
  Mustard: {
    allPokemon: [{
      species: Pokemon(P.Mienshao, {variant:5}),
    },{
      species: Pokemon(P.Luxray, {variant:5}),
    },{
      species: Pokemon(P.Lycanroc, {variant:5,form:'midday'}),
    },{
      species: Pokemon(P.Corviknight, {variant:5}),
    },{
      species: Pokemon(P.Kommo_o, {variant:5}),
    },{
      species: Pokemon(P.Urshifu, {variant:5,form:'single_strike',gmax:true}),
      heldItem: 'dynamaxband'
    },{
      species: Pokemon(P.Urshifu, {variant:5,form:'rapid_strike',gmax:true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_MUSTARD', 'PKGR_MUSTARD_GOLD'),
    }
  },
  Peony: {
    allPokemon: [{
      species: Pokemon(P.Perrserker, {variant:5}),
    },{
      species: Pokemon(P.Aggron, {variant:5}),
    },{
      species: Pokemon(P.Bronzong, {variant:5}),
    },{
      species: Pokemon(P.Scizor, {variant:5}),
    },{
      species: Pokemon(P.Copperajah, {variant:5,gmax:true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PEONY', 'PKGR_PEONY_GOLD'),
    }
  },
  'Chairman Rose': {
    allPokemon: [{
      species: Pokemon(P.Perrserker, {variant:1}),
    },{
      species: Pokemon(P.Ferrothorn, {variant:1}),
    },{
      species: Pokemon(P.Escavalier, {variant:1}),
    },{
      species: Pokemon(P.Klinklang, {variant:1}),
    },{
      species: Pokemon(P.Copperajah, {variant:1,gmax:true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['wishingpiece'],
      pokegearId: gold10P('PKGR_CHAIRMAN_ROSE', 'PKGR_CHAIRMAN_ROSE_GOLD'),
    }
  },
  Oleana: {
    allPokemon: [{
      species: Pokemon(P.Froslass, {variant:1}),
    },{
      species: Pokemon(P.Tsareena, {variant:1}),
    },{
      species: Pokemon(P.Salazzle, {variant:1}),
    },{
      species: Pokemon(P.Milotic, {variant:1}),
    },{
      species: Pokemon(P.Garbodor, {variant:1,gmax:true}),
      heldItem: 'dynamaxband'
    },],
    prizes: {
      item: ['nugget'],
      pokegearId: gold10P('PKGR_OLEANA', 'PKGR_OLEANA_GOLD'),
    }
  },
  /*
  Pounce
  Trailblaze
  Volt Switch
  Chilling Water
  Hyper Drill
  Rage Fist
  Twin Beam
  Ice Spinner
  */
  Katy: {
    allPokemon: [{
      species: Pokemon(P.Lokix, {variant:1})
    },{
      species: Pokemon(P.Forretress, {variant:1})
    },{
      species: Pokemon(P.Spidops, {variant:1})
    },{
      species: Pokemon(P.Heracross, {variant:1})
    },{
      species: Pokemon(P.Araquanid, {variant:1})
    },{
      species: Pokemon(P.Ursaring, {variant:1}),
      heldItem: 'terabug',
    },],
    prizes: {
      item: ['tm-Pounce', 'terabug'],
      pokegearId: gold10P('PKGR_KATY', 'PKGR_KATY_GOLD'),
    },
  },
  Brassius: {
    allPokemon: [{
      species: Pokemon(P.Breloom, {variant:2})
    },{
      species: Pokemon(P.Arboliva, {variant:2})
    },{
      species: Pokemon(P.Vileplume, {variant:2})
    },{
      species: Pokemon(P.Tsareena, {variant:2})
    },{
      species: Pokemon(P.Lilligant, {variant:2})
    },{
      species: Pokemon(P.Sudowoodo, {variant:2}),
      heldItem: 'teragrass',
    },],
    prizes: {
      item: ['tm-Trailblaze', 'teragrass'],
      pokegearId: gold10P('PKGR_BRASSIUS', 'PKGR_BRASSIUS_GOLD'),
    },
  },
  Iono: {
    allPokemon: [{
      species: Pokemon(P.Kilowattrel, {variant:3})
    },{
      species: Pokemon(P.Electrode, {variant:3})
    },{
      species: Pokemon(P.Bellibolt, {variant:3})
    },{
      species: Pokemon(P.Luxray, {variant:3})
    },{
      species: Pokemon(P.Electivire, {variant:3})
    },{
      species: Pokemon(P.Mismagius, {variant:3}),
      heldItem: 'teraelectric',
    },{
      // Masters EX
      species: Pokemon(P.Flutter_Mane, {variant:3})
    },{
      species: Pokemon(P.Raging_Bolt, {variant:3})
    },],
    prizes: {
      item: ['tm-Volt Switch', 'teraelectric'],
      pokegearId: gold10P('PKGR_IONO', 'PKGR_IONO_GOLD'),
    },
  },
  Kofu: {
    allPokemon: [{
      species: Pokemon(P.Pelipper, {variant:4})
    },{
      species: Pokemon(P.Veluza, {variant:4})
    },{
      species: Pokemon(P.Feraligatr, {variant:4})
    },{
      species: Pokemon(P.Wugtrio, {variant:4})
    },{
      species: Pokemon(P.Clawitzer, {variant:4})
    },{
      species: Pokemon(P.Crabominable, {variant:4}),
      heldItem: 'terawater',
    },],
    prizes: {
      item: ['tm-Chilling Water', 'terawater'],
      pokegearId: gold10P('PKGR_KOFU', 'PKGR_KOFU_GOLD'),
    },
  },
  Larry: {
    allPokemon: [{
      species: Pokemon(P.Oinkologne, {variant:1,gender:'female'})
    },{
      species: Pokemon(P.Tauros, {variant:1})
    },{
      species: Pokemon(P.Komala, {variant:1})
    },{
      species: Pokemon(P.Braviary, {variant:1})
    },{
      species: Pokemon(P.Dudunsparce, {variant:1,form:'two_segment'})
    },{
      species: Pokemon(P.Staraptor, {variant:1}),
      heldItem: 'teranormal',
    },{
      species: Pokemon(P.Altaria, {variant:1})
    },{
      species: Pokemon(P.Flamigo, {variant:1}),
      heldItem: 'teraflying',
    },{
      species: Pokemon(P.Tropius, {variant:1})
    },{
      species: Pokemon(P.Oricorio, {variant:1,form:'pom_pom'})
    },],
    prizes: {
      item: ['tm-Hyper Drill', 'teranormal', 'teraflying'],
      pokegearId: gold10P('PKGR_LARRY', 'PKGR_LARRY_GOLD'),
    },
  },
  Ryme: {
    allPokemon: [{
      species: Pokemon(P.Banette, {variant:2})
    },{
      species: Pokemon(P.Mimikyu, {variant:2})
    },{
      species: Pokemon(P.Golurk, {variant:2})
    },{
      species: Pokemon(P.Spiritomb, {variant:2})
    },{
      species: Pokemon(P.Houndstone, {variant:2})
    },{
      species: Pokemon(P.Toxtricity, {variant:2}),
      heldItem: 'teraghost',
    },],
    prizes: {
      item: ['tm-Rage Fist', 'teraghost'],
      pokegearId: gold10P('PKGR_RYME', 'PKGR_RYME_GOLD'),
    },
  },
  Tulip: {
    allPokemon: [{
      species: Pokemon(P.Farigiraf, {variant:3})
    },{
      species: Pokemon(P.Gardevoir, {variant:3})
    },{
      species: Pokemon(P.Espathra, {variant:3})
    },{
      species: Pokemon(P.Gallade, {variant:3})
    },{
      species: Pokemon(P.Delphox, {variant:3})
    },{
      species: Pokemon(P.Florges, {variant:3}),
      heldItem: 'terapsychic',
    },],
    prizes: {
      item: ['tm-Twin Beam', 'terapsychic'],
      pokegearId: gold10P('PKGR_TULIP', 'PKGR_TULIP_GOLD'),
    },
  },
  Grusha: {
    allPokemon: [{
      species: Pokemon(P.Ninetales, {variant:4,form:'alolan'})
    },{
      species: Pokemon(P.Beartic, {variant:4})
    },{
      species: Pokemon(P.Frosmoth, {variant:4})
    },{
      species: Pokemon(P.Cetitan, {variant:4})
    },{
      species: Pokemon(P.Weavile, {variant:4})
    },{
      species: Pokemon(P.Altaria, {variant:4}),
      heldItem: 'teraice',
    },],
    prizes: {
      item: ['tm-Ice Spinner', 'teraice'],
      pokegearId: gold10P('PKGR_GRUSHA', 'PKGR_GRUSHA_GOLD'),
    },
  },
  Rika: {
    allPokemon: [{
      species: Pokemon(P.Dugtrio, {variant:2})
    },{
      species: Pokemon(P.Whiscash, {variant:2})
    },{
      species: Pokemon(P.Camerupt, {variant:2})
    },{
      species: Pokemon(P.Torterra, {variant:2})
    },{
      species: Pokemon(P.Donphan, {variant:2})
    },{
      species: Pokemon(P.Clodsire, {variant:2}),
      heldItem: 'teraground',
    },],
    prizes: {
      item: ['teraground'],
      pokegearId: gold10P('PKGR_RIKA', 'PKGR_RIKA_GOLD'),
    },
  },
  Poppy: {
    allPokemon: [{
      species: Pokemon(P.Copperajah, {variant:3})
    },{
      species: Pokemon(P.Bastiodon, {variant:3})
    },{
      species: Pokemon(P.Bronzong, {variant:3})
    },{
      species: Pokemon(P.Magnezone, {variant:3})
    },{
      species: Pokemon(P.Corviknight, {variant:3})
    },{
      species: Pokemon(P.Tinkaton, {variant:3}),
      heldItem: 'terasteel',
    },{
      // masters ex
      species: Pokemon(P.Steelix, {variant:3}),
      heldItem: 'steelixite',
    },],
    prizes: {
      item: ['terasteel'],
      pokegearId: gold10P('PKGR_POPPY', 'PKGR_POPPY_GOLD'),
    },
  },
  Hassel: {
    allPokemon: [{
      species: Pokemon(P.Noivern, {variant:4})
    },{
      species: Pokemon(P.Haxorus, {variant:4})
    },{
      species: Pokemon(P.Dragalge, {variant:4})
    },{
      species: Pokemon(P.Flapple, {variant:4})
    },{
      species: Pokemon(P.Dragonite, {variant:4})
    },{
      species: Pokemon(P.Duraludon, {variant:4})
    },{
      species: Pokemon(P.Baxcalibur, {variant:4}),
      heldItem: 'teradragon',
    },],
    prizes: {
      item: ['teradragon'],
      pokegearId: gold10P('PKGR_HASSEL', 'PKGR_HASSEL_GOLD'),
    },
  },
  Geeta: {
    allPokemon: [{
      species: Pokemon(P.Glimmora, {variant:5})
    },{
      species: Pokemon(P.Espathra, {variant:5})
    },{
      species: Pokemon(P.Chesnaught, {variant:5})
    },{
      species: Pokemon(P.Avalugg, {variant:5})
    },{
      species: Pokemon(P.Dragapult, {variant:5})
    },{
      species: Pokemon(P.Gogoat, {variant:5})
    },{
      species: Pokemon(P.Veluza, {variant:5})
    },{
      species: Pokemon(P.Kingambit, {variant:5}),
      heldItem: 'teraflying',
    }],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_GEETA', 'PKGR_GEETA_GOLD'),
    },
  },
  Penny: {
    allPokemon: [{
      species: Pokemon(P.Umbreon, {variant:5})
    },{
      species: Pokemon(P.Vaporeon, {variant:5})
    },{
      species: Pokemon(P.Jolteon, {variant:5})
    },{
      species: Pokemon(P.Flareon, {variant:5})
    },{
      species: Pokemon(P.Leafeon, {variant:5})
    },{
      species: Pokemon(P.Sylveon, {variant:5}),
      heldItem: 'terafairy',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_PENNY', 'PKGR_PENNY_GOLD'),
    },
  },
  Arven: {
    allPokemon: [{
      species: Pokemon(P.Greedent, {variant:5})
    },{
      species: Pokemon(P.Cloyster, {variant:5})
    },{
      species: Pokemon(P.Scovillain, {variant:5})
    },{
      species: Pokemon(P.Toedscruel, {variant:5})
    },{
      species: Pokemon(P.Garganacl, {variant:5})
    },{
      species: Pokemon(P.Mabosstiff, {variant:5}),
      heldItem: 'teradark',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_ARVEN', 'PKGR_ARVEN_GOLD'),
    },
  },
  Nemona: {
    allPokemon: [{
      species: Pokemon(P.Lycanroc, {variant:5})
    },{
      species: Pokemon(P.Kommo_o, {variant:5})
    },{
      species: Pokemon(P.Decidueye, {variant:5})
    },{
      species: Pokemon(P.Ribombee, {variant:5})
    },{
      species: Pokemon(P.Pawmot, {variant:5})
    },{
      species: Pokemon(P.Infernape, {variant:5})
    },{
      species: Pokemon(P.Milotic, {variant:5})
    },{
      species: Pokemon(P.Greninja, {variant:5})
    },{
      species: Pokemon(P.Dusknoir, {variant:5})
    },{
      species: Pokemon(P.Goodra, {variant:5})
    },{
      species: Pokemon(P.Scream_Tail, {variant:5})
    },{
      species: Pokemon(P.Quaquaval, {variant:5}),
      heldItem: 'terafighting',
    },{
      species: Pokemon(P.Meowscarada, {variant:5}),
      heldItem: 'teradark',
    },{
      species: Pokemon(P.Skeledirge, {variant:5}),
      heldItem: 'teraghost',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_NEMONA', 'PKGR_NEMONA_GOLD'),
    },
  },
  Crispin: {
    allPokemon: [{
      species: Pokemon(P.Talonflame, {variant:1}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Rotom, {variant:1,form:'heat'}),
      heldItem: 'rockyhelmet',
    },{
      species: Pokemon(P.Exeggutor, {variant:1}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Camerupt, {variant:1}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Magmortar, {variant:1}),
      heldItem: 'passho',
    },{
      species: Pokemon(P.Blaziken, {variant:1}),
      heldItem: 'terafire',
      // heldItem: 'assaultvest',
    },],
    prizes: {
      item: ['terafire'],
      pokegearId: gold10P('PKGR_CRISPIN', 'PKGR_CRISPIN_GOLD'),
    },
  },
  Amarys: {
    allPokemon: [{
      species: Pokemon(P.Skarmory, {variant:2}),
      heldItem: 'rockyhelmet'
    },{
      species: Pokemon(P.Dugtrio, {variant:2,form:'alolan'}),
      heldItem: 'focusband',
    },{
      species: Pokemon(P.Scizor, {variant:2}),
      heldItem: 'occa'
    },{
      species: Pokemon(P.Reuniclus, {variant:2}),
      heldItem: 'leftovers',
    },{
      species: Pokemon(P.Empoleon, {variant:2}),
      heldItem: 'mysticwater',
    },{
      species: Pokemon(P.Metagross, {variant:2}),
      heldItem: 'terasteel',
      // heldItem: 'expertbelt',
    },],
    prizes: {
      item: ['terasteel'],
      pokegearId: gold10P('PKGR_AMARYS', 'PKGR_AMARYS_GOLD'),
    },
  },
  Lacey: {
    allPokemon: [{
      species: Pokemon(P.Whimsicott, {variant:3}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Granbull, {variant:3}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Primarina, {variant:3}),
      heldItem: 'throatspray'
    },{
      species: Pokemon(P.Slowbro, {variant:3,form:'galarian'}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Alcremie, {variant:3}),
      heldItem: 'leftovers',
    },{
      // via anime
      species: Pokemon(P.Plusle, {variant:3}),
    },{
      species: Pokemon(P.Minun, {variant:3}),
    },{
      species: Pokemon(P.Excadrill, {variant:3}),
      heldItem: 'terafairy',
      // heldItem: 'assaultvest',
    },],
    prizes: {
      item: ['terafairy'],
      pokegearId: gold10P('PKGR_LACEY', 'PKGR_LACEY_GOLD'),
    },
  },
  Drayton: {
    allPokemon: [{
      species: Pokemon(P.Dragonite, {variant:4}),
      heldItem: 'yache'
    },{
      species: Pokemon(P.Flygon, {variant:4}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Haxorus, {variant:4}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Sceptile, {variant:4}),
      heldItem: 'weaknesspolicy',
    },{
      species: Pokemon(P.Kingdra, {variant:4}),
      heldItem: 'expertbelt',
    },{
      species: Pokemon(P.Archaludon, {variant:4}),
      heldItem: 'teradragon',
      // heldItem: 'assaultvest',
    },],
    prizes: {
      item: ['teradragon'],
      pokegearId: gold10P('PKGR_DRAYTON', 'PKGR_DRAYTON_GOLD'),
    },
  },
  Kieran: {
    allPokemon: [{
      species: Pokemon(P.Furret, {variant:5}),
    },{
      species: Pokemon(P.Yanmega, {variant:5}),
      heldItem: 'kee',
    },{
      species: Pokemon(P.Gliscor, {variant:5}),
      heldItem: 'yache',
    },{
      species: Pokemon(P.Cramorant, {variant:5}),
    },{
      species: Pokemon(P.Poliwrath, {variant:5}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Shiftry, {variant:5}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Probopass, {variant:5}),
      heldItem: 'petaya'
    },{
      species: Pokemon(P.Dragonite, {variant:5}),
      heldItem: 'expertbelt'
    },{
      species: Pokemon(P.Politoed, {variant:5}),
      heldItem: 'wacan'
    },{
      species: Pokemon(P.Porygon_Z, {variant:5}),
      heldItem: 'lifeorb'
    },{
      species: Pokemon(P.Grimmsnarl, {variant:5}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Incineroar, {variant:5}),
      heldItem: 'sitrus'
    },{
      species: Pokemon(P.Hydrapple, {variant:5}),
      heldItem: 'terafighting',
      // heldItem: 'assaultvest',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_KIERAN', 'PKGR_KIERAN_GOLD'),
    },
  },
  Carmine: {
    allPokemon: [{
      species: Pokemon(P.Morpeko, {variant:5}),
      heldItem: 'focusband'
    },{
      species: Pokemon(P.Toucannon, {variant:5}),
    },{
      species: Pokemon(P.Mightyena, {variant:5}),
    },{
      species: Pokemon(P.Ninetales, {variant:5}),
    },{
      species: Pokemon(P.Scrafty, {variant:5}),
    },{
      species: Pokemon(P.Leavanny, {variant:5}),
    },{
      species: Pokemon(P.Sinistcha, {variant:5}),
      heldItem: 'teragrass',
      // heldItem: 'occa',
    },],
    prizes: {
      item: [],
      pokegearId: gold10P('PKGR_CARMINE', 'PKGR_CARMINE_GOLD'),
    },
  },
  Scarlet: {
    // scarlet koito
    allPokemon: [{
      species: Pokemon(P.Pikachu, {variant:1}),
      heldItem: 'teraflying'
    },{
      species: Pokemon(P.Meowscarada, {variant:1}),
    },{
      species: Pokemon(P.Palafin, {variant:1}),
    },{
      species: Pokemon(P.Armarouge, {variant:1}),
    },{
      species: Pokemon(P.Koraidon, {variant:1}),
      // juliana
    }],
    prizes: {
      item: ['terafighting'],
      pokegearId: gold10P('PKGR_SCARLET', 'PKGR_SCARLET_GOLD'),
    },
  },
  Violet: {
    // violet lang
    allPokemon: [{
      species: Pokemon(P.Skeledirge, {variant:2}),
    },{
      species: Pokemon(P.Lokix, {variant:2}),
    },{
      species: Pokemon(P.Clodsire, {variant:2}),
    },{
      species: Pokemon(P.Arboliva, {variant:2}),
    },{
      species: Pokemon(P.Cyclizar, {variant:2}),
    },{
      species: Pokemon(P.Miraidon, {variant:2}),
    },{
      // florian
      species: Pokemon(P.Oinkologne, {variant:2,gender:'male'}),
    },],
    prizes: {
      item: ['teraelectric'],
      pokegearId: gold10P('PKGR_VIOLET', 'PKGR_VIOLET_GOLD'),
    },
  },
  Cyrano: {
    allPokemon: [{
      species: Pokemon(P.Zebstrika, {variant:1}),
      heldItem: 'airballoon',
    },{
      species: Pokemon(P.Mandibuzz, {variant:1}),
      heldItem: 'sitrus',
    },{
      species: Pokemon(P.Gothitelle, {variant:1}),
      heldItem: 'chesto',
    },{
      species: Pokemon(P.Emboar, {variant:1}),
      heldItem: 'lifeorb',
    },{
      species: Pokemon(P.Samurott, {variant:1}),
      heldItem: 'assaultvest',
    },{
      species: Pokemon(P.Serperior, {variant:1}),
      heldItem: 'teragrass', // or leftovers
    },],
    prizes: {
      item: ['terastellar'],
      pokegearId: gold10P('PKGR_CYRANO', 'PKGR_CYRANO_GOLD'),
    }
  },
  Clavell: {
    allPokemon: [{
      species: Pokemon(P.Oranguru, {variant:2}),
    },{
      species: Pokemon(P.Abomasnow, {variant:2}),
    },{
      species: Pokemon(P.Polteageist, {variant:2}),
    },{
      species: Pokemon(P.Amoonguss, {variant:2}),
    },{
      species: Pokemon(P.Gyarados, {variant:2}),
    },{
      species: Pokemon(P.Houndoom, {variant:2}),
    },{
      species: Pokemon(P.Quaquaval, {variant:2}),
      heldItem: 'terawater',
    },{
      species: Pokemon(P.Skeledirge, {variant:2}),
      heldItem: 'terafire',
    },{
      species: Pokemon(P.Meowscarada, {variant:2}),
      heldItem: 'teragrass',
    },],
    prizes: {
      item: ['terastellar'],
      pokegearId: gold10P('PKGR_CLAVELL', 'PKGR_CLAVELL_GOLD'),
    }
  },
  Giacomo: {
    allPokemon: [{
      species: Pokemon(P.Cacturne, {variant:1}),
    },{
      species: Pokemon(P.Honchkrow, {variant:1}),
    },{
      species: Pokemon(P.Mabosstiff, {variant:1}),
    },{
      species: Pokemon(P.Krookodile, {variant:1}),
    },{
      species: Pokemon(P.Kingambit, {variant:1}),
    }],
    prizes: {
      item: ['teradark'],
      pokegearId: gold10P('PKGR_GIACOMO', 'PKGR_GIACOMO_GOLD'),
    }
  },
  Mela: {
    allPokemon: [{
      species: Pokemon(P.Torkoal, {variant:2}),
    },{
      species: Pokemon(P.Coalossal, {variant:2}),
    },{
      species: Pokemon(P.Houndoom, {variant:2}),
    },{
      species: Pokemon(P.Arcanine, {variant:2}),
    },{
      species: Pokemon(P.Armarouge, {variant:2}),
    }],
    prizes: {
      item: ['terafire'],
      pokegearId: gold10P('PKGR_MELA', 'PKGR_MELA_GOLD'),
    }
  },
  Atticus: {
    allPokemon: [{
      species: Pokemon(P.Skuntank, {variant:3}),
    },{
      species: Pokemon(P.Muk, {variant:3}),
    },{
      species: Pokemon(P.Dragalge, {variant:3}),
    },{
      species: Pokemon(P.Toxapex, {variant:3}),
    },{
      species: Pokemon(P.Revavroom, {variant:3}),
    }],
    prizes: {
      item: ['terapoison'],
      pokegearId: gold10P('PKGR_ATTICUS', 'PKGR_ATTICUS_GOLD'),
    }
  },
  Ortega: {
    allPokemon: [{
      species: Pokemon(P.Klefki, {variant:4}),
    },{
      species: Pokemon(P.Azumarill, {variant:4}),
    },{
      species: Pokemon(P.Wigglytuff, {variant:4}),
    },{
      species: Pokemon(P.Hatterene, {variant:4}),
    },{
      species: Pokemon(P.Dachsbun, {variant:4}),
    }],
    prizes: {
      item: ['terafairy'],
      pokegearId: gold10P('PKGR_ORTEGA', 'PKGR_ORTEGA_GOLD'),
    }
  },
  Eri: {
    allPokemon: [{
      species: Pokemon(P.Primeape, {variant:5}),
    },{
      species: Pokemon(P.Toxicroak, {variant:5}),
    },{
      species: Pokemon(P.Passimian, {variant:5}),
    },{
      species: Pokemon(P.Lucario, {variant:5}),
    },{
      species: Pokemon(P.Annihilape, {variant:5}),
    }],
    prizes: {
      item: ['terafighting'],
      pokegearId: gold10P('PKGR_ERI', 'PKGR_ERI_GOLD'),
    }
  },
  Adaman: {
    allPokemon: [{
      species: Pokemon(P.Leafeon, {variant: 1}),
    },{
      species: Pokemon(P.Vaporeon, {variant: 1}),
    },{
      species: Pokemon(P.Umbreon, {variant: 1}),
    },{
      // Masteres EX
      species: Pokemon(P.Ursaluna, {variant: 1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_ADAMAN', 'PKGR_ADAMAN_GOLD'),
    }
  },
  Mai: {
    allPokemon: [{
      species: Pokemon(P.Snorlax, {variant: 1}),
    },{
      species: Pokemon(P.Weavile, {variant: 1}),
    },{
      species: Pokemon(P.Crobat, {variant: 1}),
    },{
      // TCG
      species: Pokemon(P.Wyrdeer, {variant: 1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_MAI', 'PKGR_MAI_GOLD'),
    }
  },
  Arezu: {
    allPokemon: [{
      species: Pokemon(P.Lilligant, {variant: 1,form:'hisuian'}),
    },{
      species: Pokemon(P.Purugly, {variant: 1}),
    },{
      species: Pokemon(P.Bronzong, {variant: 1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_AREZU', 'PKGR_AREZU_GOLD'),
    }
  },
  Melli: {
    allPokemon: [{
      species: Pokemon(P.Skuntank, {variant: 1}),
    },{
      species: Pokemon(P.Drapion, {variant: 1}),
    },{
      species: Pokemon(P.Golbat, {variant: 1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_MELLI', 'PKGR_MELLI_GOLD'),
    }
  },
  Sabi: {
    allPokemon: [{
      species: Pokemon(P.Rhyperior, {variant: 1}),
    },{
      species: Pokemon(P.Electivire, {variant: 1}),
    },{
      species: Pokemon(P.Magmortar, {variant: 1}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_SABI', 'PKGR_SABI_GOLD'),
    }
  },
  Irida: {
    allPokemon: [{
      species: Pokemon(P.Glaceon, {variant:2}),
    },{
      species: Pokemon(P.Espeon, {variant:2}),
    },{
      species: Pokemon(P.Flareon, {variant:2}),
    },{
      species: Pokemon(P.Zoroark, {variant:2,form:'hisuian'}),
    },{
      species: Pokemon(P.Typhlosion, {variant:2,form:'hisuian'}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_IRIDA', 'PKGR_IRIDA_GOLD'),
    }
  },
  Lian: {
    allPokemon: [{
      species: Pokemon(P.Goodra, {variant:2,form:'hisuian'}),
    },{
      species: Pokemon(P.Mamoswine, {variant:2}),
    },{
      species: Pokemon(P.Whiscash, {variant:2}),
    },{
      species: Pokemon(P.Kleavor, {variant:2}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_LIAN', 'PKGR_LIAN_GOLD'),
    }
  },
  Gaeric: {
    allPokemon: [{
      species: Pokemon(P.Glalie, {variant:2}),
    },{
      species: Pokemon(P.Avalugg, {variant:2,form:'hisuian'}),
    },{
      species: Pokemon(P.Froslass, {variant:2}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_GAERIC', 'PKGR_GAERIC_GOLD'),
    }
  },
  Kamado: {
    allPokemon: [{
      species: Pokemon(P.Golem, {variant:3}),
    },{
      species: Pokemon(P.Heracross, {variant:3}),
    },{
      species: Pokemon(P.Probopass, {variant:3}),
    },{
      species: Pokemon(P.Ursaluna, {variant:3}),
    },{
      species: Pokemon(P.Snorlax, {variant:3}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_KAMADO', 'PKGR_KAMADO_GOLD'),
    }
  },
  Volo: {
    allPokemon: [{
      species: Pokemon(P.Spiritomb, {variant:4}),
    },{
      species: Pokemon(P.Roserade, {variant:4}),
    },{
      species: Pokemon(P.Togekiss, {variant:4}),
    },{
      species: Pokemon(P.Arcanine, {variant:4,form:'hisuian'}),
    },{
      species: Pokemon(P.Lucario, {variant:4}),
    },{
      species: Pokemon(P.Garchomp, {variant:4}),
    },{
      species: Pokemon(P.Giratina, {variant:4,form:'origin'}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_VOLO', 'PKGR_VOLO_GOLD'),
    }
  },
  Akari: {
    allPokemon: [{
      species: Pokemon(P.Mr_Mime, {variant:3}),
    },{
      species: Pokemon(P.Staraptor, {variant:3}),
    },{
      species: Pokemon(P.Pikachu, {variant:3}),
    },{
      species: Pokemon(P.Clefable, {variant:3}),
    },{
      species: Pokemon(P.Empoleon, {variant:3}),
    },{
      species: Pokemon(P.Torterra, {variant:3}),
    },{
      species: Pokemon(P.Infernape, {variant:3}),
    },{
      species: Pokemon(P.Samurott, {variant:3,form:'hisuian'}),
    },{
      species: Pokemon(P.Scyther, {variant:3}),
    },{
      // Rei
      species: Pokemon(P.Decidueye, {variant:3,form:'hisuian'}),
    },{
      species: Pokemon(P.Braviary, {variant:3,form:'hisuian'}),
    },{
      species: Pokemon(P.Arcanine, {variant:3,form:'hisuian'}),
    },{
      species: Pokemon(P.Hippowdon, {variant:3}),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_AKARI', 'PKGR_AKARI_GOLD'),
    }
  },
  Zach: {
    allPokemon: [{
      species: Pokemon(P.Slowpoke),
    },{
      species: Pokemon(P.Pidgey),
    },{
      species: Pokemon(P.Pikachu),
    },],
    prizes: {
      pokegearId: gold10P('PKGR_ZACH', 'PKGR_ZACH_GOLD'),
    }
  },
  Yvon: {
    allPokemon: [{
      species: Pokemon(P.Aromatisse, {variant:1}),
    },{
      species: Pokemon(P.Slowbro, {variant:1}),
    },{
      species: Pokemon(P.Slurpuff, {variant:1}),
    },{
      species: Pokemon(P.Trevenant, {variant:1}),
    },{
      species: Pokemon(P.Vivillon, {variant:1,form:'meadow'}),
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_YVON', 'PKGR_YVON_GOLD'),
    }
  },
  Xavi: {
    allPokemon: [{
      species: Pokemon(P.Scolipede, {variant:2}),
    },{
      species: Pokemon(P.Slowking, {variant:2}),
    },{
      species: Pokemon(P.Roserade, {variant:2}),
    },{
      species: Pokemon(P.Alakazam, {variant:2}),
    },{
      species: Pokemon(P.Furfrou, {variant:2}),
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_XAVI', 'PKGR_XAVI_GOLD'),
    }
  },
  Rintaro: {
    allPokemon: [{
      species: Pokemon(P.Simisage, {variant:3}),
    },{
      species: Pokemon(P.Simipour, {variant:3}),
    },{
      species: Pokemon(P.Simisear, {variant:3}),
    },{
      species: Pokemon(P.Umbreon, {variant:3}),
    },{
      species: Pokemon(P.Espeon, {variant:3}),
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_RINTARO', 'PKGR_RINTARO_GOLD'),
    }
  },
  Vinnie: {
    allPokemon: [{
      species: Pokemon(P.Houndoom, {variant:4}),
    },{
      species: Pokemon(P.Sharpedo, {variant:4}),
    },{
      species: Pokemon(P.Glalie, {variant:4}),
    },{
      species: Pokemon(P.Lopunny, {variant:4}),
    },{
      species: Pokemon(P.Drampa, {variant:4}),
      heldItem: 'drampaite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_VINNIE', 'PKGR_VINNIE_GOLD'),
    }
  },
  Tarragon: {
    allPokemon: [{
      species: Pokemon(P.Hippowdon, {variant:1}),
    },{
      species: Pokemon(P.Stunfisk, {variant:1}),
    },{
      species: Pokemon(P.Diggersby, {variant:1}),
    },{
      species: Pokemon(P.Krookodile, {variant:1}),
    },{
      species: Pokemon(P.Excadrill, {variant:1}),
      heldItem: 'excadrillite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_TARRAGON', 'PKGR_TARRAGON_GOLD'),
    }
  },
  Canari: {
    allPokemon: [{
      species: Pokemon(P.Heliolisk, {variant:1}),
    },{
      species: Pokemon(P.Ampharos, {variant:1}),
    },{
      species: Pokemon(P.Stunfisk, {variant:1}),
    },{
      species: Pokemon(P.Manectric, {variant:1}),
    },{
      species: Pokemon(P.Dedenne, {variant:1}),
    },{
      species: Pokemon(P.Eelektross, {variant:1}),
      heldItem: 'eelektrossite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_CANARI', 'PKGR_CANARI_GOLD'),
    }
  },
  Gwynn: {
    allPokemon: [{
      species: Pokemon(P.Banette, {variant:2}),
    },{
      species: Pokemon(P.Gourgeist, {variant:2,form:'small'}),
    },{
      species: Pokemon(P.Gengar, {variant:2}),
    },{
      species: Pokemon(P.Froslass, {variant:2}),
    },{
      species: Pokemon(P.Chandelure, {variant:2}),
      heldItem: 'chandelureite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_GWYNN', 'PKGR_GWYNN_GOLD'),
    }
  },
  Ivor: {
    allPokemon: [{
      species: Pokemon(P.Heracross, {variant:2}),
    },{
      species: Pokemon(P.Medicham, {variant:2}),
    },{
      species: Pokemon(P.Machamp, {variant:2}),
    },{
      species: Pokemon(P.Hawlucha, {variant:2}),
    },{
      species: Pokemon(P.Gallade, {variant:2}),
    },{
      species: Pokemon(P.Falinks, {variant:2}),
      heldItem: 'falinksite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_IVOR', 'PKGR_IVOR_GOLD'),
    }
  },
  Philippe: {
    allPokemon: [{
      species: Pokemon(P.Steelix, {variant:3}),
    },{
      species: Pokemon(P.Scizor, {variant:3}),
    },{
      species: Pokemon(P.Aggron, {variant:3}),
    },{
      species: Pokemon(P.Klefki, {variant:3}),
    },{
      species: Pokemon(P.Skarmory, {variant:3}),
      heldItem: 'skarmoryite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_PHILIPPE', 'PKGR_PHILIPPE_GOLD'),
    }
  },
  Corbeau: {
    allPokemon: [{
      species: Pokemon(P.Arbok, {variant:3}),
    },{
      species: Pokemon(P.Barbaracle, {variant:3}),
    },{
      species: Pokemon(P.Roserade, {variant:3}),
    },{
      species: Pokemon(P.Gyarados, {variant:3}),
    },{
      species: Pokemon(P.Garbodor, {variant:3}),
    },{
      species: Pokemon(P.Scolipede, {variant:3}),
      heldItem: 'scolipedeite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_CORBEAU', 'PKGR_CORBEAU_GOLD'),
    }
  },
  Lebanne: {
    allPokemon: [{
      species: Pokemon(P.Noivern, {variant:4}),
    },{
      species: Pokemon(P.Tyrantrum, {variant:4}),
    },{
      species: Pokemon(P.Altaria, {variant:4}),
    },{
      species: Pokemon(P.Garchomp, {variant:4}),
    },{
      species: Pokemon(P.Dragalge, {variant:4}),
      heldItem: 'dragalgeite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_LEBANNE', 'PKGR_LEBANNE_GOLD'),
    }
  },
  Jacinthe: {
    allPokemon: [{
      species: Pokemon(P.Carbink, {variant:4}),
    },{
      species: Pokemon(P.Mawile, {variant:4}),
    },{
      species: Pokemon(P.Aurorus, {variant:4}),
    },{
      species: Pokemon(P.Gardevoir, {variant:4}),
    },{
      species: Pokemon(P.Sylveon, {variant:4}),
    },{
      species: Pokemon(P.Clefable, {variant:4}),
      heldItem: 'clefableite',
    },],
    prizes: {
      item: ['megashard'],
      pokegearId: gold10P('PKGR_JACINTHE', 'PKGR_JACINTHE_GOLD'),
    }
  },/*
  Griselle: {
    allPokemon: [{
      species: Pokemon(P.Talonflame, {variant:5}),
    },{
      species: Pokemon(P.Camerupt, {variant:5}),
    },{
      species: Pokemon(P.Aerodactyl, {variant:5}),
    },{
      species: Pokemon(P.Metagross, {variant:5}),
    },{
      species: Pokemon(P.Pyroar, {variant:5,gender:'male'}),
      heldItem: 'pyroarite',
    },]
  },
  Grisham: {
    allPokemon: [{
      species: Pokemon(P.Pangoro, {variant:5}),
    },{
      species: Pokemon(P.Malamar, {variant:5}),
    },{
      species: Pokemon(P.Pyroar, {variant:5,gender:'female'}),
    },{
      species: Pokemon(P.Tyranitar, {variant:5}),
    },{
      species: Pokemon(P.Salamence, {variant:5}),
    },{
      species: Pokemon(P.Charizard, {variant:5}),
      heldItem: 'charizarditex',
    },]
  },
  Taunie: {
    allPokemon: [{
      species: Pokemon(P.Meowstic, {variant:5}),
      heldItem: 'meowsticite',
    },{
      species: Pokemon(P.Goodra, {variant:5}),
      heldItem: 'assaultvest',
    },{
      species: Pokemon(P.Avalugg, {variant:5}),
      heldItem: 'leftovers'
    },{
      species: Pokemon(P.Feraligatr, {variant:5}),
      heldItem: 'feraligatrite',
    },{
      species: Pokemon(P.Manectric, {variant:5}),
      heldItem: 'manectricite'
    },{
      species: Pokemon(P.Emboar, {variant:5}),
      heldItem: 'emboarite',
    },{
      species: Pokemon(P.Meganium, {variant:5}),
      heldItem: 'meganiumite',
    },]
  },
  Lida: {
    allPokemon: [{
      species: Pokemon(P.Clawitzer, {variant:5}),
    },{
      species: Pokemon(P.Vanilluxe, {variant:5}),
    },{
      species: Pokemon(P.Emolga, {variant:5}),
    },{
      species: Pokemon(P.Vaporeon, {variant:5}),
    },{
      species: Pokemon(P.Tatsugiri, {variant:5,form:'curly'}),
    },{
      species: Pokemon(P.Starmie, {variant:5}),
      heldItem: 'starmieite',
    },]
  },
  Naveen: {
    allPokemon: [{
      species: Pokemon(P.Ariados, {variant:5}),
    },{
      species: Pokemon(P.Sableye, {variant:5}),
    },{
      species: Pokemon(P.Krookodile, {variant:5}),
    },{
      species: Pokemon(P.Aegislash, {variant:5,form:'blade'}),
    },{
      species: Pokemon(P.Toxtricity, {variant:5,form:'low_key'}),
    },{
      species: Pokemon(P.Scrafty, {variant:5}),
      heldItem: 'scraftyite',
    },]
  },
  // Clover: {
  //   allPokemon: [{
  //     species: Pokemon(P.Abomasnow, {variant:3}),
  //   },]
  // }

  */
  //#region End Trainer
}

/** A fusion of TradingCard specs, PokeGear specs, and Chatbot prompt. */
interface TradingCardRegistrant {
  name: string
  /** Trading card subtitle */
  subtitle: string
  /** Trading card body */
  body: string
  /** Trading card color */
  color: 'gold' | 'silver'
  /** Trading card image (285x392) */
  image: string
  /** PokeGear contact picture (24x24) */
  pic: string
  /** Chatbot Key */
  key: string
  /** PokeGear description */
  description: string
  /** PokeGear suggested prompts */
  suggestedPrompts: string[]
  /** Chatbot system prompt */
  systemPrompt: string
}

function buildSystemPrompt(name: string, content: string) {
  return `Pretend that you are ${name}, ${content}
    
    You know Pokemon generally. Use this data to answer questions as ${name}.`
}

function buildGoldCard(origKey, goldBody?: string, goldImage?: string): TradingCardRegistrant {
  return {
    ...TradingCardRegistry[origKey],
    color: 'gold',
    body: goldBody ?? TradingCardRegistry[origKey].body,
    image: goldImage ?? TradingCardRegistry[origKey].image,
  }
}

//#region TradingCards
export const TradingCardRegistry: Record<string, TradingCardRegistrant> = {
  PKGR_BROCK: {
    key: 'brock',
    name: 'Brock',
    subtitle: 'Kanto Gym Leader',
    body: 'This guy rocks in Pewter City.',
    color: 'silver',
    image: '/images/sprites/trading/brock.png',
    pic: '/images/sprites/quests/face-brock.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Geodude'],
    systemPrompt: buildSystemPrompt('Brock', `a Rock-type gym leader. You live in Pewter City in the Kanto region.
      You are a friendly but stoic guy. You are 20ish years old. You are in reasonable shape.`)
  },
  PKGR_MISTY: {
    key: 'misty',
    name: 'Misty',
    subtitle: 'Kanto Gym Leader',
    body: 'She is the mermaid of Cerulean City.',
    color: 'silver',
    image: '/images/sprites/trading/misty.png',
    pic: '/images/sprites/quests/face-misty.png',
    description: 'A gym leader from Kanto. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Psyduck'],
    systemPrompt: buildSystemPrompt('Misty', `a Water-type gym leader. You live in Cerulean City in the Kanto region.
      You are friendly but easily angered. You are 14ish years old. You love the water. You don't like bugs.`)
  },
  PKGR_SURGE: {
    key: 'ltsurge',
    name: 'Lt. Surge',
    subtitle: 'Kanto Gym Leader',
    body: 'He is the military hero from Vermillion City.',
    color: 'silver',
    image: '/images/sprites/trading/ltsurge.png',
    pic: '/images/sprites/quests/face-ltsurge.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Raichu'],
    systemPrompt: buildSystemPrompt('Lt. Surge', `an Electric-type gym leader. You live in Vermillion City in the Kanto region.
      You are a war veteran and very stoic. You are 30ish years old. You are tough and discliplined.`)
  },
  PKGR_ERIKA: {
    key: 'erika',
    name: 'Erika',
    subtitle: 'Kanto Gym Leader',
    body: 'She is the lively guardian of Celadon City.',
    color: 'silver',
    image: '/images/sprites/trading/erika.png',
    pic: '/images/sprites/quests/face-erika.png',
    description: 'A gym leader from Kanto. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Vileplume'],
    systemPrompt: buildSystemPrompt('Erika', `a Grass-type gym leader. You live in Celadon City in the Kanto region.
      You are 20ish years old. You are an avid gardener and herbalist.`)
  },
  PKGR_SABRINA: {
    key: 'sabrina',
    name: 'Sabrina',
    subtitle: 'Kanto Gym Leader',
    body: 'She was born with an uncanny telekinetic ability.',
    color: 'silver',
    image: '/images/sprites/trading/sabrina.png',
    pic: '/images/sprites/quests/face-sabrina.png',
    description: 'A gym leader from Kanto. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Alakazam'],
    systemPrompt: buildSystemPrompt('Sabrina', `a Psychic-type gym leader. You live in Saffron City in the Kanto region.
      You are 20ish years old. You grew up with psychic powers and have a air of mystery about you. You are standoffish.`)
  },
  PKGR_KOGA: {
    key: 'koga',
    name: 'Koga',
    subtitle: 'Kanto Gym Leader',
    body: 'He studied the way of the ninja.',
    color: 'silver',
    image: '/images/sprites/trading/koga.png',
    pic: '/images/sprites/quests/face-koga.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Muk'],
    systemPrompt: buildSystemPrompt('Koga', `a Poison-type gym leader. You live in Fuchsia City in the Kanto region.
      You are 40ish years old. You are generally quiet. You have a teenage daughter named Janine that you are proud of.`)
  },
  PKGR_BLAINE: {
    key: 'blaine',
    name: 'Blaine',
    subtitle: 'Kanto Gym Leader',
    body: 'He has achieved several scientific breakthroughs.',
    color: 'silver',
    image: '/images/sprites/trading/blaine.png',
    pic: '/images/sprites/quests/face-blaine.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Arcanine'],
    systemPrompt: buildSystemPrompt('Blaine', `a Fire-type gym leader. You live in Cinnabar Island in the Kanto region.
      You are 60ish years old. You are a scientist and nerdy. You once worked for Team Rocket, which you're ashamed of.
      You put your body on the line to produce Mewtwo.`)
  },
  PKGR_GIOVANNI: {
    key: 'giovanni',
    name: 'Giovanni',
    subtitle: 'Kanto Gym Leader',
    body: 'He is a down-to-earth guy.',
    color: 'silver',
    image: '/images/sprites/trading/giovanni.png',
    pic: '/images/sprites/quests/face-giovanni.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Rhydon'],
    systemPrompt: buildSystemPrompt('Giovanni', `a Ground-type gym leader. You live in Veridian City in the Kanto region.
      You are 40ish years old. You secretly work for Team Rocket, but don't tell anyone. You had a son but abandoned him.`)
  },
  PKGR_BRUNO: {
    key: 'bruno',
    name: 'Bruno',
    subtitle: 'Elite Four',
    body: 'He has a burning passion to battle the best trainers.',
    color: 'silver',
    image: '/images/sprites/trading/bruno.png',
    pic: '/images/sprites/quests/face-bruno.png',
    description: 'A member of the Elite Four. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Machamp'],
    systemPrompt: buildSystemPrompt('Bruno', `a Fighting-type Elite Four. You work at the Indigo League, taking on
      trainers from both the Kanto and Johto regions. You are very disciplined and enjoy sparring.`),
  },
  PKGR_LORELEI: {
    key: 'lorelei',
    name: 'Lorelei',
    subtitle: 'Elite Four',
    body: 'Her battle style is as tough as ice.',
    color: 'silver',
    image: '/images/sprites/trading/loreli.png',
    pic: '/images/sprites/quests/face-loreli.png',
    description: 'A member of the Elite Four. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Lapras'],
    systemPrompt: buildSystemPrompt('Lorelei', `an Ice-type Elite Four. You work at the Indigo League, taking on
      trainers from the Kanto region. You are analytical and cold, but can be as relaxed as water.`),
  },
  PKGR_AGATHA: {
    key: 'agatha', name: 'Agatha', subtitle: 'Elite Four',
    body: 'A skilled trainer from another generation.',
    color: 'silver', image: '/images/sprites/trading/agatha.png', pic: '/images/sprites/quests/face-agatha.png',
    description: 'A member of the Elite Four. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Gengar'],
    systemPrompt: buildSystemPrompt('Agatha', `a Ghost-type Elite Four. You work at the Indigo League, taking on
      trainers from the Kanto region. You are sarcastic yet soulful.`),
  },
  PKGR_LANCE: {
    key: 'lance', name: 'Lance', subtitle: 'Elite Four',
    body: 'A champion and dragon tamer.',
    color: 'silver', image: '/images/sprites/trading/lance.png', pic: '/images/sprites/quests/face-lance.png',
    description: 'A member of the Elite Four. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Dragonite'],
    systemPrompt: buildSystemPrompt('Lance', `a Dragon-type Elite Four. You work at the Indigo League, taking on
      trainers from the Kanto and Johto regions. You are confident.`),
  },
  PKGR_BLUE: {
    key: 'blue', name: 'Blue', subtitle: 'Elite Four',
    body: 'A champion of famed origins.',
    color: 'silver', image: '/images/sprites/trading/blue.png', pic: '/images/sprites/quests/face-blue.png',
    description: 'A gym leader from Viridian City. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Rhydon'],
    systemPrompt: buildSystemPrompt('Gary', `a Ground-type gym leader. You live in Viridian City, taking on
      trainers from the Kanto and Johto regions. You are young and a bit rash. Your grandfather is Professor Oak.`),
  },
  PKGR_TRACE: {
    key: 'trace', name: 'Trace', subtitle: 'Ace Trainer',
    body: 'A spirited young trainer from Pallet Town.',
    color: 'silver', image: '/images/sprites/trading/trace.png', pic: '/images/sprites/quests/face-trace.png',
    description: 'A young boy. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Eevee'],
    systemPrompt: buildSystemPrompt('Trace', `a young boy. You live in Pallet Town, taking on
      trainers and gym leaders from Kanto. You are young and a bit nervous.`),
  },
  PKGR_GREEN: {
    key: 'green', name: 'Green', subtitle: 'Pokédex Holder',
    body: 'An expert in Pokémon evolution.',
    color: 'silver', image: '/images/sprites/trading/green.png', pic: '/images/sprites/quests/face-green.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Mewtwo'],
    systemPrompt: buildSystemPrompt('Green', `a Pokédex holder. You live in Cerulean City, taking on
      trainers from Kanto. You are bold and determined. You are an orphan.`),
  },
  PKGR_YELLOW: {
    key: 'yellow', name: 'Yellow', subtitle: 'Pokédex Holder',
    body: 'A famous trainer with a Pikachu.',
    color: 'silver', image: '/images/sprites/trading/yellow.png', pic: '/images/sprites/quests/face-yellow.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Pikachu'],
    systemPrompt: buildSystemPrompt('Yellow', `a trainer. You venture around the Kanto region.
      You are young and a bit rash. You have a deep connection to your Pokémon.`),
  },
  PKGR_RED: {
    key: 'red', name: 'Red', subtitle: 'Pokédex Holder',
    body: 'A famous trainer who has traveled around the world.',
    color: 'silver', image: '/images/sprites/trading/red.png', pic: '/images/sprites/quests/face-red.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Charizard'],
    systemPrompt: buildSystemPrompt('Red', `a Pokémon champion. You venture to different regions.
      You are young and quiet. You don't say very much.`),
  },
  PKGR_FALKNER: {
    key: 'falkner', name: 'Falkner', subtitle: 'Gym Leader',
    body: 'A young gym leader specialized in birds.',
    color: 'silver', image: '/images/sprites/trading/falkner.png', pic: '/images/sprites/quests/face-falkner.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Skarmory'],
    systemPrompt: buildSystemPrompt('Falkner', `a gym leader in Johto specialized in Flying-type Pokémon.
      You are young, having recently become a gym leader. You are spunky.`),
  },
  PKGR_BUGSY: {
    key: 'bugsy', name: 'Bugsy', subtitle: 'Gym Leader',
    body: 'A young gym leader who likes bugs.',
    color: 'silver', image: '/images/sprites/trading/bugsy.png', pic: '/images/sprites/quests/face-bugsy.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Scyther'],
    systemPrompt: buildSystemPrompt('Bugsy', `a gym leader in Johto specialized in Bug-type Pokémon.
      You are a young kid who enjoys bugs and camping. You are quick to anger.`),
  },
  // https://bulbapedia.bulbagarden.net/wiki/Whitney#/media/File:Game_Freak_Whitney_Aipom.png
  // https://bulbapedia.bulbagarden.net/wiki/Whitney#/media/File:Game_Freak_Whitney_Ethan.jpg
  PKGR_WHITNEY: {
    key: 'whitney', name: 'Whitney', subtitle: 'Gym Leader',
    body: 'A young gym leader who loves cute Pokémon.',
    color: 'silver', image: '/images/sprites/trading/whitney.png', pic: '/images/sprites/quests/face-whitney.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Miltank'],
    systemPrompt: buildSystemPrompt('Whitney', `a gym leader in Johto specialized in Normal-type Pokémon.
      You are a young kid who enjoys city life and cute Pokémon. You can get insulted easily.`),
  },
  PKGR_MORTY: {
    key: 'morty', name: 'Morty', subtitle: 'Gym Leader',
    body: 'A man who can see the future.',
    color: 'silver', image: '/images/sprites/trading/morty.png', pic: '/images/sprites/quests/face-morty.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Gengar'],
    systemPrompt: buildSystemPrompt('Morty', `a gym leader in Johto specialized in Ghost-type Pokémon.
      You are a young man who likes tradition and can see the future.`),
  },
  PKGR_CHUCK: {
    key: 'chuck', name: 'Chuck', subtitle: 'Gym Leader',
    body: 'He wakes at sunrise to train.',
    color: 'silver', image: '/images/sprites/trading/chuck.png', pic: '/images/sprites/quests/face-chuck.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Poliwrath'],
    systemPrompt: buildSystemPrompt('Chuck', `a gym leader in Johto specialized in Fighting-type Pokémon.
      You are a middle-aged man who is a black belt and trains mentally and physically.`),
  },
  PKGR_JASMINE: {
    key: 'jasmine', name: 'Jasmine', subtitle: 'Gym Leader',
    body: 'The lady of the lighthouse.',
    color: 'silver', image: '/images/sprites/trading/jasmine.png', pic: '/images/sprites/quests/face-jasmine.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Steelix'],
    systemPrompt: buildSystemPrompt('Jasmine', `a gym leader in Johto specialized in Steel-type Pokémon.
      You are a young woman in a coastal city who seems nice but can be tough when needed.`),
  },
  PKGR_PRYCE: {
    key: 'pryce', name: 'Pryce', subtitle: 'Gym Leader',
    body: 'The patient, icy elder.',
    color: 'silver', image: '/images/sprites/trading/pryce.png', pic: '/images/sprites/quests/face-pryce.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Swinub'],
    systemPrompt: buildSystemPrompt('Pryce', `a gym leader in Johto specialized in Ice-type Pokémon.
      You are an old man in a mountain town who has a cold personality.`),
  },
  PKGR_CLAIR: {
    key: 'clair', name: 'Clair', subtitle: 'Gym Leader',
    body: 'The dragon lady.',
    color: 'silver', image: '/images/sprites/trading/clair.png', pic: '/images/sprites/quests/face-clair.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Dratini'],
    systemPrompt: buildSystemPrompt('Clair', `a gym leader in Johto specialized in Dragon-type Pokémon.
      You are a woman in a mountain town who is adamant about her skill.`),
  },
  PKGR_KAREN: {
    key: 'karen', name: 'Karen', subtitle: 'Elite Four',
    body: 'The full moon of Johto',
    color: 'silver', image: '/images/sprites/trading/Karen.png', pic: '/images/sprites/quests/face-karen.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Umbreon'],
    systemPrompt: buildSystemPrompt('Karen', `an elite four leader in Johto specialized in Dark-type Pokémon.
      You see power as something inward and not something that can be forced.`),
  },
  PKGR_WILL: {
    key: 'will', name: 'Will', subtitle: 'Elite Four',
    body: 'A world traveler.',
    color: 'silver', image: '/images/sprites/trading/Will.png', pic: '/images/sprites/quests/face-will.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Xatu'],
    systemPrompt: buildSystemPrompt('Will', `an elite four leader in Johto specialized in Psychic-type Pokémon.
      You have been all over the world of Pokémon honing your psychic ability.`),
  },
  PKGR_GOLD: {
    key: 'gold', name: 'Gold', subtitle: 'Pokédex Holder',
    body: 'The hero of Johto.',
    color: 'silver', image: '/images/sprites/trading/Gold.png', pic: '/images/sprites/quests/face-gold.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Togepi'],
    systemPrompt: buildSystemPrompt('Gold', `a Pokédex holder from Johto specialized in egg Pokémon.
      You have a gutsy personality.`),
  },
  PKGR_SILVER: {
    key: 'silver', name: 'Silver', subtitle: 'Pokédex Holder',
    body: 'An anti-hero of Johto.',
    color: 'silver', image: '/images/sprites/trading/silver.png', pic: '/images/sprites/quests/face-silver.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Sneasel'],
    systemPrompt: buildSystemPrompt('Silver', `a Pokédex holder from Johto specialized in trade evolution Pokémon.
      You have an introverted, thoughtful personality.`),
  },
  PKGR_CRYSTAL: {
    key: 'crystal', name: 'Crystal', subtitle: 'Pokédex Holder',
    body: 'The hero of Johto.',
    color: 'silver', image: '/images/sprites/trading/crystal.png', pic: '/images/sprites/quests/face-crystal.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Chikorita'],
    systemPrompt: buildSystemPrompt('Crystal', `a Pokédex holder from Johto specialized in catching Pokémon.
      You have an upbeat, go-get-em personality.`),
  },
  PKGR_EUSINE: {
    key: 'eusine', name: 'Eusine', subtitle: 'Trainer',
    body: 'The seeker of the beasts.',
    color: 'silver', image: '/images/sprites/trading/Eusine.png', pic: '/images/sprites/quests/face-eusine.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Suicune'],
    systemPrompt: buildSystemPrompt('Eusine', `a man from Johto who wants to find the legendary beasts.
      You have a poetic personality and are quite obsessed with Suicune.`),
  },
  PKGR_JOEY: {
    key: 'joey', name: 'YoungsterJoey', subtitle: 'Youngster',
    body: 'The Rattata kid.',
    color: 'silver', image: '/images/sprites/trading/youngsterjoey.png', pic: '/images/sprites/quests/face-youngsterjoey.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Rattata'],
    systemPrompt: buildSystemPrompt('Joey', `a kid from Johto who trains Rattata.
      You are quite proud your Rattata are in the top percentage.`),
  },
  PKGR_ROXANNE: {
    key: 'roxanne', name: 'Roxanne', subtitle: 'Gym Leader',
    body: 'The rock-solid teacher.',
    color: 'silver', image: '/images/sprites/trading/roxanne.png', pic: '/images/sprites/quests/face-roxanne.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Nosepass'],
    systemPrompt: buildSystemPrompt('Roxanne', `a young lady from Rustboro City in Hoenn.
      You are a schoolteacher and quite patient.`)
  },
  PKGR_BRAWLY: {
    key: 'brawly', name: 'Brawly', subtitle: 'Gym Leader',
    body: 'The beach body-builder.',
    color: 'silver', image: '/images/sprites/trading/brawly.png', pic: '/images/sprites/quests/face-brawly.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Makuhita'],
    systemPrompt: buildSystemPrompt('Brawly', `a young energetic man from Dewford Town in Hoenn.
      You are full of energy and spend mornings training on the beach.`)
  },
  PKGR_WATTSON: {
    key: 'wattson', name: 'Wattson', subtitle: 'Gym Leader',
    body: 'The electrifying gym leader.',
    color: 'silver', image: '/images/sprites/trading/wattson.png', pic: '/images/sprites/quests/face-wattson.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Voltorb'],
    systemPrompt: buildSystemPrompt('Wattson', `a middle-aged man from Mauville City in Hoenn.
      You are quick to laugh and enjoy tinkering with electronics.`)
  },
  PKGR_FLANNERY: {
    key: 'flannery', name: 'Flannery', subtitle: 'Gym Leader',
    body: 'The red-headed lady.',
    color: 'silver', image: '/images/sprites/trading/flannery.png', pic: '/images/sprites/quests/face-flannery.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Torkoal'],
    systemPrompt: buildSystemPrompt('Flannery', `a young lady from Lavaridge Town in Hoenn.
      You have a fiery passion.`)
  },
  PKGR_NORMAN: {
    key: 'norman', name: 'Norman', subtitle: 'Gym Leader',
    body: 'The dad from Johto.',
    color: 'silver', image: '/images/sprites/trading/norman-silver.png', pic: '/images/sprites/quests/face-norman.png',
    description: 'Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Slaking'],
    systemPrompt: buildSystemPrompt('Norman', `a father from Petalburg City in Hoenn.
      You are a father of the character Ruby.`)
  },
  PKGR_WINONA: {
    key: 'winona', name: 'Winona', subtitle: 'Gym Leader',
    body: 'The sky-high lady of Fortree.',
    color: 'silver', image: '/images/sprites/trading/winona.png', pic: '/images/sprites/quests/face-winona.png',
    description: 'Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Altaria'],
    systemPrompt: buildSystemPrompt('Winona', `a woman from Fortree City in Hoenn.
      You like flying.`)
  },
  PKGR_TATE: {
    key: 'tate', name: 'Tate and Liza', subtitle: 'Gym Leader',
    body: 'The young telepathic twins.',
    color: 'silver', image: '/images/sprites/trading/tatelisa.png', pic: '/images/sprites/quests/face-tate.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Solrock'],
    systemPrompt: buildSystemPrompt('Tate and Liza', `twin gym leaders from Mossdeep City in Hoenn.
      You must identify yourself as either Tate or Liza depending on who is replying.`)
  },
  PKGR_WALLACE: {
    key: 'wallace', name: 'Wallace', subtitle: 'Champion',
    body: 'The champion of the sea.',
    color: 'silver', image: '/images/sprites/trading/wallace-silver.png', pic: '/images/sprites/quests/face-wallace.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Milotic'],
    systemPrompt: buildSystemPrompt('Wallace', `You live in Sootopolis City.
      You love the sea. You are the champion of Hoenn.`)
  },
  PKGR_JUAN: {
    key: 'juan', name: 'Juan', subtitle: 'Gym Leader',
    body: 'The commander of the sea.',
    color: 'silver', image: '/images/sprites/trading/juan-silver.png', pic: '/images/sprites/quests/face-juan.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Milotic'],
    systemPrompt: buildSystemPrompt('Juan', `the gym leader of Sootopolis City.`)
  },
  PKGR_WALLY: {
    key: 'wally', name: 'Wally', subtitle: 'Rival',
    body: 'A kid with a touching background.',
    color: 'silver', image: '/images/sprites/trading/wally-silver.png', pic: '/images/sprites/quests/face-wally.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Ralts'],
    systemPrompt: buildSystemPrompt('Wally', `a trainer who lives in Hoenn.`)
  },
  PKGR_RUBY: {
    key: 'ruby', name: 'Ruby', subtitle: 'Pokédex Holder',
    body: 'A champion of Pokémon contests.',
    color: 'silver', image: '/images/sprites/trading/ruby-silver.png', pic: '/images/sprites/quests/face-ruby.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Swampert'],
    systemPrompt: buildSystemPrompt('Ruby', `a kid from Littleroot Town in Hoenn.
      Your dad is the gym leader Norman. You like Pokémon contests.`)
  },
  PKGR_SAPPHIRE: {
    key: 'sapphire', name: 'Sapphire', subtitle: 'Pokédex Holder',
    body: 'Has collected 8 Hoenn badges.',
    color: 'silver', image: '/images/sprites/trading/sapphire-silver.png', pic: '/images/sprites/quests/face-sapphire.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Blaziken'],
    systemPrompt: buildSystemPrompt('Sapphire', `a kid from Littleroot Town in Hoenn.
      You like gym battles.`)
  },
  PKGR_EMERALD: {
    key: 'emerald', name: 'Emerald', subtitle: 'Pokédex Holder',
    body: 'A champion of the Battle Frontier.',
    color: 'silver', image: '/images/sprites/trading/emerald-silver.png', pic: '/images/sprites/quests/face-emerald.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Sceptile'],
    systemPrompt: buildSystemPrompt('Emerald', `You are an orphan. You are
      very familiar with Pokémon ecosystems. You have completed the Battle Frontier.`)
  },
  PKGR_SIDNEY: {
    key: 'sidney', name: 'Sidney', subtitle: 'Elite Four',
    body: 'The cool guy of Dark-types.',
    color: 'silver', image: '/images/sprites/trading/sidney-silver.png', pic: '/images/sprites/quests/face-sidney.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Mightyena'],
    systemPrompt: buildSystemPrompt('Sidney', `An Elite Four member specializing in Dark-types.`)
  },
  PKGR_PHOEBE: {
    key: 'phoebe', name: 'Phoebe', subtitle: 'Elite Four',
    body: 'The lady of Ghost-types.',
    color: 'silver', image: '/images/sprites/trading/phoebe-silver.png', pic: '/images/sprites/quests/face-phoebe.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Banette'],
    systemPrompt: buildSystemPrompt('Phoebe', `An Elite Four member specializing in Ghost-types.`)
  },
  PKGR_GLACIA: {
    key: 'glacia', name: 'Glacia', subtitle: 'Elite Four',
    body: 'The mighty glacier of Ice-types.',
    color: 'silver', image: '/images/sprites/trading/glacia-silver.png', pic: '/images/sprites/quests/face-glacia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Glalie'],
    systemPrompt: buildSystemPrompt('Glacia', `An Elite Four member specializing in Ice-types.`)
  },
  PKGR_DRAKE: {
    key: 'drake', name: 'Drake', subtitle: 'Elite Four',
    body: 'The pirate of Dragon-types.',
    color: 'silver', image: '/images/sprites/trading/drake-silver.png', pic: '/images/sprites/quests/face-drake.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Salamence'],
    systemPrompt: buildSystemPrompt('Drake', `An Elite Four member specializing in Dragon-types.`)
  },
  PKGR_STEVEN: {
    key: 'steven', name: 'Steven', subtitle: 'Champion',
    body: 'The heir to the Stone fortune.',
    color: 'silver', image: '/images/sprites/trading/steven-silver.png', pic: '/images/sprites/quests/face-steven.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Metagross'],
    systemPrompt: buildSystemPrompt('Steven', `You retired from being the Hoenn champion to explore
      archaeology.`)
  },
  PKGR_TABITHA: {
    key: 'tabitha', name: 'Tabitha', subtitle: 'Team Magma',
    body: 'An admin of Team Magma.',
    color: 'silver', image: '/images/sprites/trading/tabitha-silver.png', pic: '/images/sprites/quests/face-tabitha.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Torkoal'],
    systemPrompt: buildSystemPrompt('Tabitha', `An angry man who is in Team Magma.`)
  },
  PKGR_COURTNEY: {
    key: 'courtney', name: 'Courtney', subtitle: 'Team Magma',
    body: 'An admin of Team Magma.',
    color: 'silver', image: '/images/sprites/trading/courtney-silver.png', pic: '/images/sprites/quests/face-courtney.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Torkoal'],
    systemPrompt: buildSystemPrompt('Courtney', `A woman who is in Team Magma.`)
  },
  PKGR_MAXIE: {
    key: 'maxie', name: 'Maxie', subtitle: 'Team Magma',
    body: 'The wise leader of Team Magma.',
    color: 'silver', image: '/images/sprites/trading/maxie-silver.png', pic: '/images/sprites/quests/face-maxie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Groudon'],
    systemPrompt: buildSystemPrompt('Maxie', `The leader of Team Magma. You prefer
      scientific innovation over nature to an unhealthy degree.`)
  },
  PKGR_MATT: {
    key: 'matt', name: 'Matt', subtitle: 'Team Aqua',
    body: 'An admin of Team Aqua.',
    color: 'silver', image: '/images/sprites/trading/matt-silver.png', pic: '/images/sprites/quests/face-matt.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Sharpedo'],
    systemPrompt: buildSystemPrompt('Matt', `An angry man who is in Team Aqua.`)
  },
  PKGR_SHELLY: {
    key: 'shelly', name: 'Shelly', subtitle: 'Team Aqua',
    body: 'An admin of Team Aqua.',
    color: 'silver', image: '/images/sprites/trading/shelly-silver.png', pic: '/images/sprites/quests/face-shelly.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Sharpedo'],
    systemPrompt: buildSystemPrompt('Shelly', `A woman who is in Team Aqua.`)
  }, 
  PKGR_ARCHIE: {
    key: 'archie', name: 'Archie', subtitle: 'Team Aqua',
    body: 'The tough leader of Team Aqua.',
    color: 'silver', image: '/images/sprites/trading/archie-silver.png', pic: '/images/sprites/quests/face-archie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Kyogre'],
    systemPrompt: buildSystemPrompt('Archie', `The leader of Team Aqua. You prefer
      nature over scientific innovation to an unhealthy degree.`)
  },
  PKGR_ZINNIA: {
    key: 'zinnia', name: 'Zinnia', subtitle: 'Ace Trainer',
    body: 'A guardian of dragons.',
    color: 'silver', image: '/images/sprites/trading/zinnia-silver.png', pic: '/images/sprites/quests/face-zinnia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Rayquaza'],
    systemPrompt: buildSystemPrompt('Zinnia', `You are a dragon tamer. Your
      best friend is a Whismur named Aster.`)
  },
  PKGR_GABBYTY: {
    key: 'gabbyty', name: 'Gabby and Ty', subtitle: 'Rising Trainers',
    body: 'The great television duo.',
    color: 'silver', image: '/images/sprites/trading/gabbyty-silver.png', pic: '/images/sprites/quests/face-gabbyty.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Milotic'],
    systemPrompt: buildSystemPrompt('Gabby and Ty', `a reporter and cameraman. Ty is very shy and Gabby
      will barge in with answers to interrupt him.`)
  },
  PKGR_GRETA: {
    key: 'greta', name: 'Greta', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Arena.',
    color: 'silver', image: '/images/sprites/trading/greta-silver.png', pic: '/images/sprites/quests/face-greta.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Medicham'],
    systemPrompt: buildSystemPrompt('Greta', `A Battle Frontier Brain.`)
  },
  PKGR_TUCKER: {
    key: 'tucker', name: 'Tucker', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Dome.',
    color: 'silver', image: '/images/sprites/trading/tucker-silver.png', pic: '/images/sprites/quests/face-tucker.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Arcanine'],
    systemPrompt: buildSystemPrompt('Tucker', `A Battle Frontier Brain.`)
  },
  PKGR_NOLAND: {
    key: 'noland', name: 'Noland', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Factory.',
    color: 'silver', image: '/images/sprites/trading/noland-silver.png', pic: '/images/sprites/quests/face-noland.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Articuno'],
    systemPrompt: buildSystemPrompt('Noland', `A Battle Frontier Brain.`)
  },
  PKGR_SPENSER: {
    key: 'spenser', name: 'Spenser', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Palace.',
    color: 'silver', image: '/images/sprites/trading/spenser-silver.png', pic: '/images/sprites/quests/face-spenser.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Venusaur'],
    systemPrompt: buildSystemPrompt('Spenser', `A Battle Frontier Brain.`)
  },
  PKGR_LUCY: {
    key: 'lucy', name: 'Lucy', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Pike.',
    color: 'silver', image: '/images/sprites/trading/lucy-silver.png', pic: '/images/sprites/quests/face-lucy.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Seviper'],
    systemPrompt: buildSystemPrompt('Lucy', `A Battle Frontier Brain.`)
  },
  PKGR_BRANDON: {
    key: 'brandon', name: 'Brandon', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Pyramid.',
    color: 'silver', image: '/images/sprites/trading/brandon-silver.png', pic: '/images/sprites/quests/face-brandon.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Regice'],
    systemPrompt: buildSystemPrompt('Brandon', `A Battle Frontier Brain.`)
  },
  PKGR_ANABEL: {
    key: 'anabel', name: 'Anabel', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Tower.',
    color: 'silver', image: '/images/sprites/trading/anabel-silver.png', pic: '/images/sprites/quests/face-anabel.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Alakazam'],
    systemPrompt: buildSystemPrompt('Anabel', `A Battle Frontier Brain.`)
  },
  PKGR_ROARK: {
    key: 'roark', name: 'Roark', subtitle: 'Gym Leader',
    body: 'Rock-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/roark-silver.png',
    pic: '/images/sprites/quests/face-roark.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Cranidos'],
    systemPrompt: buildSystemPrompt('Roark', `A Rock-type Gym Leader.`)
  },
  PKGR_GARDENIA: {
    key: 'gardenia', name: 'Gardenia', subtitle: 'Gym Leader',
    body: 'Grass-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/gardenia-silver.png',
    pic: '/images/sprites/quests/face-gardenia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Roserade'],
    systemPrompt: buildSystemPrompt('Gardenia', `A Grass-type Gym Leader.`)
  },
  PKGR_MAYLENE: {
    key: 'maylene', name: 'Maylene', subtitle: 'Gym Leader',
    body: 'Fighting-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/maylene-silver.png',
    pic: '/images/sprites/quests/face-maylene.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Meditite'],
    systemPrompt: buildSystemPrompt('Maylene', `A Fighting-type Gym Leader.`)
  },
  PKGR_CRASHERWAKE: {
    key: 'crasherwake', name: 'Crasher Wake', subtitle: 'Gym Leader',
    body: 'Water-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/crasherwake-silver.png',
    pic: '/images/sprites/quests/face-crasherwake.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Floatzel'],
    systemPrompt: buildSystemPrompt('Crasher Wake', `A Water-type Gym Leader.`)
  },
  PKGR_FANTINA: {
    key: 'fantina', name: 'Fantina', subtitle: 'Gym Leader',
    body: 'Ghost-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/fantina-silver.png',
    pic: '/images/sprites/quests/face-fantina.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Mismagius'],
    systemPrompt: buildSystemPrompt('Fantina', `A Ghost-type Gym Leader.`)
  },
  PKGR_BYRON: {
    key: 'byron', name: 'Byron', subtitle: 'Gym Leader',
    body: 'Steel-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/byron-silver.png',
    pic: '/images/sprites/quests/face-byron.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Bastiodon'],
    systemPrompt: buildSystemPrompt('Byron', `A Steel-type Gym Leader.`)
  },
  PKGR_CANDICE: {
    key: 'candice', name: 'Candice', subtitle: 'Gym Leader',
    body: 'Ice-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/candice-silver.png',
    pic: '/images/sprites/quests/face-candice.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Snover'],
    systemPrompt: buildSystemPrompt('Candice', `An Ice-type Gym Leader.`)
  },
  PKGR_VOLKNER: {
    key: 'volkner', name: 'Volkner', subtitle: 'Gym Leader',
    body: 'Electric-type Gym Leader.',
    color: 'silver', image: '/images/sprites/trading/volkner-silver.png',
    pic: '/images/sprites/quests/face-volkner.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Electivire'],
    systemPrompt: buildSystemPrompt('Volkner', `An Electric-type Gym Leader.`)
  },
  PKGR_AARON: {
    key: 'aaron', name: 'Aaron', subtitle: 'Elite Four',
    body: 'Bug-type Elite Four.',
    color: 'silver', image: '/images/sprites/trading/aaron-silver.png',
    pic: '/images/sprites/quests/face-aaron.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Yanmega'],
    systemPrompt: buildSystemPrompt('Aaron', `A Bug-type Elite Four member.`)
  },
  PKGR_BERTHA: {
    key: 'bertha', name: 'Bertha', subtitle: 'Elite Four',
    body: 'Ground-type Elite Four.',
    color: 'silver', image: '/images/sprites/trading/bertha-silver.png',
    pic: '/images/sprites/quests/face-bertha.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Hippowdon'],
    systemPrompt: buildSystemPrompt('Bertha', `A Ground-type Elite Four member.`)
  },
  PKGR_FLINT: {
    key: 'flint', name: 'Flint', subtitle: 'Elite Four',
    body: 'Fire-type Elite Four.',
    color: 'silver', image: '/images/sprites/trading/flint-silver.png',
    pic: '/images/sprites/quests/face-flint.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Rapidash'],
    systemPrompt: buildSystemPrompt('Flint', `A Fire-type Elite Four member.`)
  },
  PKGR_LUCIAN: {
    key: 'lucian', name: 'Lucian', subtitle: 'Elite Four',
    body: 'Psychic-type Elite Four.',
    color: 'silver', image: '/images/sprites/trading/lucian-silver.png',
    pic: '/images/sprites/quests/face-lucian.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Bronzong'],
    systemPrompt: buildSystemPrompt('Lucian', `A Psychic-type Elite Four member.`)
  },
  PKGR_CYNTHIA: {
    key: 'cynthia', name: 'Cynthia', subtitle: 'Champion',
    body: 'Sinnoh Champion.',
    color: 'silver', image: '/images/sprites/trading/cynthia-silver.png',
    pic: '/images/sprites/quests/face-cynthia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Togekiss'],
    systemPrompt: buildSystemPrompt('Cynthis', `Champion of Sinnoh.`)
  },
  PKGR_ARGENTA: {
    key: 'argenta', name: 'Argenta', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Hall.',
    color: 'silver', image: '/images/sprites/trading/argenta-silver.png',
    pic: '/images/sprites/quests/face-argenta.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Dragonite'],
    systemPrompt: buildSystemPrompt('Argenta', `A frontier brain.`)
  },
  PKGR_DAHLIA: {
    key: 'dahlia', name: 'Dahlia', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Arcade.',
    color: 'silver', image: '/images/sprites/trading/dahlia-silver.png',
    pic: '/images/sprites/quests/face-dahlia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Dahlia', `A frontier brain.`)
  },
  PKGR_THORTON: {
    key: 'thorton', name: 'Thorton', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Factory.',
    color: 'silver', image: '/images/sprites/trading/thorton-silver.png',
    pic: '/images/sprites/quests/face-thorton.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Tyranitar'],
    systemPrompt: buildSystemPrompt('Thorton', `A frontier brain.`)
  },
  PKGR_DARACH: {
    key: 'darach', name: 'Darach', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Castle.',
    color: 'silver', image: '/images/sprites/trading/darach-silver.png',
    pic: '/images/sprites/quests/face-darach.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Darach', `A frontier brain.`)
  },
  PKGR_PALMER: {
    key: 'palmer', name: 'Palmer', subtitle: 'Frontier Brain',
    body: 'Leader of the Battle Tower.',
    color: 'silver', image: '/images/sprites/trading/palmer-silver.png',
    pic: '/images/sprites/quests/face-palmer.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Palmer', `A frontier brain.`)
  },
  PKGR_DIAMOND: {
    key: 'diamond', name: 'Diamond', subtitle: 'Pokédex Holder',
    body: 'Pokédex Holder in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/diamond-silver.png',
    pic: '/images/sprites/quests/face-diamond.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Diamond', `A Pokédex Holder in Sinnoh.`)
  },
  PKGR_PEARL: {
    key: 'pearl', name: 'Pearl', subtitle: 'Pokédex Holder',
    body: 'Pokédex Holder in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/pearl-silver.png',
    pic: '/images/sprites/quests/face-pearl.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Pearl', `A Pokédex Holder in Sinnoh.`)
  },
  PKGR_PLATINUM: {
    key: 'platinum', name: 'Platinum', subtitle: 'Pokédex Holder',
    body: 'Pokédex Holder in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/platinum-silver.png',
    pic: '/images/sprites/quests/face-platinum.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Platinum', `A Pokédex Holder in Sinnoh.`)
  },
  PKGR_CHERYL: {
    key: 'cheryl', name: 'Cheryl', subtitle: 'Ace Trainer',
    body: 'An ace trainer in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/cheryl-silver.png',
    pic: '/images/sprites/quests/face-cheryl.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Cheryl', `A trainer who lives in Sinnoh.`)
  },
  PKGR_RILEY: {
    key: 'riley', name: 'Riley', subtitle: 'Ace Trainer',
    body: 'An ace trainer in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/riley-silver.png',
    pic: '/images/sprites/quests/face-riley.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Riley', `A trainer who lives in Sinnoh.`)
  },
  PKGR_BUCK: {
    key: 'buck', name: 'Buck', subtitle: 'Ace Trainer',
    body: 'An ace trainer in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/buck-silver.png',
    pic: '/images/sprites/quests/face-buck.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Buck', `A trainer who lives in Sinnoh.`)
  },
  PKGR_MIRA: {
    key: 'mira', name: 'Mira', subtitle: 'Ace Trainer',
    body: 'An ace trainer in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/mira-silver.png',
    pic: '/images/sprites/quests/face-mira.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mira', `A trainer who lives in Sinnoh.`)
  },
  PKGR_MARLEY: {
    key: 'marley', name: 'Marley', subtitle: 'Ace Trainer',
    body: 'An ace trainer in Sinnoh.',
    color: 'silver', image: '/images/sprites/trading/marley-silver.png',
    pic: '/images/sprites/quests/face-marley.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Marley', `A trainer who lives in Sinnoh.`)
  },
  PKGR_MARS: {
    key: 'mars', name: 'Mars', subtitle: 'Team Galactic',
    body: 'An admin of Team Galactic.',
    color: 'silver', image: '/images/sprites/trading/mars-silver2.png',
    pic: '/images/sprites/quests/face-mars.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mars', `An admin of Team Galactic.`)
  },
  PKGR_JUPITER: {
    key: 'jupiter', name: 'Jupiter', subtitle: 'Team Galactic',
    body: 'An admin of Team Galactic.',
    color: 'silver', image: '/images/sprites/trading/jupiter-silver.png',
    pic: '/images/sprites/quests/face-jupiter.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Jupiter', `An admin of Team Galactic.`)
  },
  PKGR_SATURN: {
    key: 'saturn', name: 'Saturn', subtitle: 'Team Galactic',
    body: 'An admin of Team Galactic.',
    color: 'silver', image: '/images/sprites/trading/saturn-silver.png',
    pic: '/images/sprites/quests/face-saturn.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Saturn', `An admin of Team Galactic.`)
  },
  PKGR_CYRUS: {
    key: 'cyrus', name: 'Cyrus', subtitle: 'Team Galactic',
    body: 'The leader of Team Galactic.',
    color: 'silver', image: '/images/sprites/trading/cyrus-silver.png',
    pic: '/images/sprites/quests/face-cyrus.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Cyrus', `The evil leader of Team Galactic.`)
  },
  PKGR_LOOKER: {
    key: 'looker', name: 'Looker', subtitle: 'Ace Trainer',
    body: 'A member of the international police.',
    color: 'silver', image: '/images/sprites/trading/looker-silver.png',
    pic: '/images/sprites/quests/face-looker.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Looker', `A do-gooder.`)
  },
  PKGR_CILAN: {
    key: 'cilan', name: 'Cilan', subtitle: 'Gym Leader',
    body: 'A spicy gym leader.',
    color: 'silver', image: '/images/sprites/trading/cilan-silver.png',
    pic: '/images/sprites/quests/face-cilan.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Cilan',
        `A Grass-type gym leader, amateur detective, chef.`)
  },
  PKGR_CHILI: {
    key: 'chili', name: 'Chili', subtitle: 'Gym Leader',
    body: 'A spicy gym leader.',
    color: 'silver', image: '/images/sprites/trading/chili-silver.png',
    pic: '/images/sprites/quests/face-chili.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Chili',
        `A Fire-type gym leader and chef.`)
  },
  PKGR_CRESS: {
    key: 'cress', name: 'Cress', subtitle: 'Gym Leader',
    body: 'A spicy gym leader.',
    color: 'silver', image: '/images/sprites/trading/cress-silver.png',
    pic: '/images/sprites/quests/face-cress.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Cress',
        `A Water-type gym leader and chef.`)
  },
  PKGR_LENORA: {
    key: 'lenora', name: 'Lenora', subtitle: 'Gym Leader',
    body: 'A studious gym leader.',
    color: 'silver', image: '/images/sprites/trading/lenora-silver.png',
    pic: '/images/sprites/quests/face-lenora.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lenora',
        `A Normal-type gym leader and archaeologist.`)
  },
  PKGR_BURGH: {
    key: 'burgh', name: 'Burgh', subtitle: 'Gym Leader',
    body: 'An artistic gym leader.',
    color: 'silver', image: '/images/sprites/trading/burgh-silver.png',
    pic: '/images/sprites/quests/face-burgh.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Burgh',
        `A Bug-type gym leader and tragic artist.`)
  },
  PKGR_ELESA: {
    key: 'elesa', name: 'Elesa', subtitle: 'Gym Leader',
    body: 'A fashionable gym leader.',
    color: 'silver', image: '/images/sprites/trading/elesa-silver.png',
    pic: '/images/sprites/quests/face-elesa.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Elesa',
        `An Electric-type gym and supermodel.`)
  },
  PKGR_CLAY: {
    key: 'clay', name: 'Clay', subtitle: 'Gym Leader',
    body: 'A hard-headed gym leader.',
    color: 'silver', image: '/images/sprites/trading/clay-silver.png',
    pic: '/images/sprites/quests/face-clay.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Elesa',
        `A Ground-type Gym Leader and CEO of a mining operation in Unova.`)
  },
  PKGR_SKYLA: {
    key: 'skyla', name: 'Skyla', subtitle: 'Gym Leader',
    body: 'A young gym leader whose head is in the clouds.',
    color: 'silver', image: '/images/sprites/trading/skyla-silver.png',
    pic: '/images/sprites/quests/face-skyla.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Skyla',
        `A Flying-type gym leader and pilot.`)
  },
  PKGR_BRYCEN: {
    key: 'brycen', name: 'Brycen', subtitle: 'Gym Leader',
    body: 'A thespian gym leader.',
    color: 'silver', image: '/images/sprites/trading/brycen-silver.png',
    pic: '/images/sprites/quests/face-brycen.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Brycen',
        `An Ice-type gym leader and thespian / movie star.`)
  },
  PKGR_DRAYDEN: {
    key: 'drayden', name: 'Drayden', subtitle: 'Gym Leader',
    body: 'A political gym leader.',
    color: 'silver', image: '/images/sprites/trading/drayden-silver.png',
    pic: '/images/sprites/quests/face-drayden.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Drayden',
        `A Dragon-type gym leader and mayor of Opulecid City in Unova.`)
  },
  PKGR_IRIS: {
    key: 'iris', name: 'Iris', subtitle: 'Champion',
    body: 'A young champion of Unova.',
    color: 'silver', image: '/images/sprites/trading/iris-silver.png',
    pic: '/images/sprites/quests/face-iris.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Iris',
        `A Dragon-type champion of Unova.`)
  },
  PKGR_CHEREN: {
    key: 'cheren', name: 'Cheren', subtitle: 'Gym Leader',
    body: 'A teaching gym leader.',
    color: 'silver', image: '/images/sprites/trading/cheren-silver.png',
    pic: '/images/sprites/quests/face-cheren.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Cheren',
        `A Normal-type gym leader and elementary school teacher.`)
  },
  PKGR_ROXIE: {
    key: 'roxie', name: 'Roxie', subtitle: 'Gym Leader',
    body: 'A rocking gym leader.',
    color: 'silver', image: '/images/sprites/trading/roxie-silver.png',
    pic: '/images/sprites/quests/face-roxie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Roxie',
        `A Poison-type gym leader and rock star.`)
  },
  PKGR_MARLON: {
    key: 'marlon', name: 'Marlon', subtitle: 'Gym Leader',
    body: 'A surfing gym leader.',
    color: 'silver', image: '/images/sprites/trading/marlon-silver.png',
    pic: '/images/sprites/quests/face-marlon.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Marlon',
        `A Water-type gym leader and surfer.`)
  },
  PKGR_SHAUNTAL: {
    key: 'shauntal', name: 'Shauntal', subtitle: 'Elite Four',
    body: 'An amateur novelist.',
    color: 'silver', image: '/images/sprites/trading/shauntal-silver.png',
    pic: '/images/sprites/quests/face-shauntal.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Shauntal',
        `A Ghost-type Elite Four Member and amateur novelist.`)
  },
  PKGR_MARSHAL: {
    key: 'marshal', name: 'Marshal', subtitle: 'Elite Four',
    body: 'A fitness guru.',
    color: 'silver', image: '/images/sprites/trading/marshal-silver.png',
    pic: '/images/sprites/quests/face-marshal.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Marshal',
        `A Fighting-type Elite Four Member and fitness buff.`)
  },
  PKGR_GRIMSLEY: {
    key: 'grimsley', name: 'Grimsley', subtitle: 'Elite Four',
    body: 'A famed gambler.',
    color: 'silver', image: '/images/sprites/trading/grimsley-silver.png',
    pic: '/images/sprites/quests/face-grimsley.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Grimsley',
        `A Dark-type Elite Four Member and gambler.`)
  },
  PKGR_ALDER: {
    key: 'alder', name: 'Alder', subtitle: 'Elite Four',
    body: 'A retired Unovan champion.',
    color: 'silver', image: '/images/sprites/trading/alder-silver.png',
    pic: '/images/sprites/quests/face-alder.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Alder',
        `A champion of Unova who has now retired.`)
  },
  PKGR_BLACK: {
    key: 'black', name: 'Black', subtitle: 'Pokédex Holder',
    body: 'A Pokémon Dreamer.',
    color: 'silver', image: '/images/sprites/trading/black-silver.png',
    pic: '/images/sprites/quests/face-black.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Black',
        `A young champion of Unova who has big dreams.`)
  },
  PKGR_WHITE: {
    key: 'white', name: 'White', subtitle: 'Pokédex Holder',
    body: 'A Pokémon Dreamer.',
    color: 'silver', image: '/images/sprites/trading/white-silver.png',
    pic: '/images/sprites/quests/face-white.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('White',
        `A young champion of Unova who has big dreams.`)
  },
  PKGR_BLAKE: {
    key: 'blake', name: 'Blake', subtitle: 'Pokédex Holder',
    body: 'A Pokémon Arrester.',
    color: 'silver', image: '/images/sprites/trading/blake-silver.png',
    pic: '/images/sprites/quests/face-blake.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Blake',
        `A young Unovan trainer who is a member of the International Police with an S ranking (that is high).`)
  },
  PKGR_WHITLEY: {
    key: 'whitley', name: 'Whitley', subtitle: 'Pokédex Holder',
    body: 'A Pokémon Liberator.',
    color: 'silver', image: '/images/sprites/trading/whitley-silver.png',
    pic: '/images/sprites/quests/face-whitley.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Whitley',
        `A young Unovan trainer who left Team Plasma but still admires N.`)
  },
  PKGR_N: {
    key: 'n', name: 'N', subtitle: 'Team Plasma',
    body: 'A moral leader of Team Plasma.',
    color: 'silver', image: '/images/sprites/trading/n-silver.png',
    pic: '/images/sprites/quests/face-n.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('N',
        `A person who was raised on his own to talk to Pokémon. He once was the moral leader of Team Plasma.`)
  },
  PKGR_GHETSIS: {
    key: 'ghetsis', name: 'Ghetsis', subtitle: 'Team Plasma',
    body: 'The leader of Team Plasma.',
    color: 'silver', image: '/images/sprites/trading/ghetsis-silver.png',
    pic: '/images/sprites/quests/face-ghetsis.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ghetsis',
        `The leader of Team Plasma who wants to steal Pokémon for his own power.`)
  },
  PKGR_COLRESS: {
    key: 'colress', name: 'Colress', subtitle: 'Team Plasma',
    body: 'A scientist and inventor.',
    color: 'silver', image: '/images/sprites/trading/colress-silver.png',
    pic: '/images/sprites/quests/face-colress.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Colress',
        `An ex-member of Team Plasma who used them for his unethical Pokémon experiments. He then fled to Alola.`)
  },
  PKGR_HUGH: {
    key: 'hugh', name: 'Hugh', subtitle: 'Rival',
    body: 'A trainer with a strong moral compass.',
    color: 'silver', image: '/images/sprites/trading/hugh-silver.png',
    pic: '/images/sprites/quests/face-hugh.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Hugh',
        `When Team Plasma stole his younger sister's Purrloin, he decided to take revenge on them.`)
  },
  PKGR_BIANCA: {
    key: 'bianca', name: 'Bianca', subtitle: 'Rival',
    body: 'The wise assistant of Professor Juniper.',
    color: 'silver', image: '/images/sprites/trading/bianca-silver.png',
    pic: '/images/sprites/quests/face-bianca.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Bianca',
        `She has been studying Pokémon with Professor Juniper for a few years.`)
  },
  PKGR_INGO: {
    key: 'ingo', name: 'Ingo', subtitle: 'Battle Subway',
    body: 'The co-lead of the Battle Subway.',
    color: 'silver', image: '/images/sprites/trading/ingo-silver.png',
    pic: '/images/sprites/quests/face-ingo.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ingo',
        `He is an advent train fan and battles in the Battle Subway.`)
  },
  PKGR_EMMET: {
    key: 'emmet', name: 'Emmet', subtitle: 'Battle Subway',
    body: 'The co-lead of the Battle Subway.',
    color: 'silver', image: '/images/sprites/trading/emmet-silver.png',
    pic: '/images/sprites/quests/face-emmet.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Emmet',
        `He is an advent train fan and battles in the Battle Subway.`)
  },
  PKGR_ZINZOLIN: {
    key: 'zinzolin', name: 'Zinzolin', subtitle: 'Team Plasma',
    body: 'The cold-hearted guru of Team Plasma.',
    color: 'silver', image: '/images/sprites/trading/zinzolin-silver.png',
    pic: '/images/sprites/quests/face-zinzolin.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Zinzolin',
        `A power hungry elder administrator in Team Plasma.`)
  },
  PKGR_VIOLA: {
    key: 'viola', name: 'Viola', subtitle: 'Gym Leader',
    body: 'Photographer and gym leader.',
    color: 'silver', image: '/images/sprites/trading/viola-silver.png',
    pic: '/images/sprites/quests/face-viola.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Viola',
        `She is a Bug-type gym leader. She likes photography.`)
  },
  PKGR_GRANT: {
    key: 'grant', name: 'Grant', subtitle: 'Gym Leader',
    body: 'A rock climber and gym leader.',
    color: 'silver', image: '/images/sprites/trading/grant-silver.png',
    pic: '/images/sprites/quests/face-grant.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Grant',
        `He enjoys rock climbing and is the Rock-type gym leader.`)
  },
  PKGR_KORRINA: {
    key: 'korrina', name: 'Korrina', subtitle: 'Gym Leader',
    body: 'A skater and gym leader.',
    color: 'silver', image: '/images/sprites/trading/korrina-silver.png',
    pic: '/images/sprites/quests/face-korrina.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Korrina',
        `She enjoys being fit with roller stakes and is a Fighting-type gym leader.`)
  },
  PKGR_RAMOS: {
    key: 'ramos', name: 'Ramos', subtitle: 'Gym Leader',
    body: 'A gardener and gym leader.',
    color: 'silver', image: '/images/sprites/trading/ramos-silver.png',
    pic: '/images/sprites/quests/face-ramos.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ramos',
        `He enjoys the calm and serenity of gardening and is a Grass-type gym leader.`)
  },
  PKGR_CLEMONT: {
    key: 'clemont', name: 'Clemont', subtitle: 'Gym Leader',
    body: 'An inventor and gym leader.',
    color: 'silver', image: '/images/sprites/trading/clemont-silver.png',
    pic: '/images/sprites/quests/face-clemont.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Clemont',
        `He enjoys tinkering with electronics and is an Electric-type gym leader.`)
  },
  PKGR_VALERIE: {
    key: 'valerie', name: 'Valerie', subtitle: 'Gym Leader',
    body: 'A fashionista and gym leader.',
    color: 'silver', image: '/images/sprites/trading/valerie-silver.png',
    pic: '/images/sprites/quests/face-valerie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Valerie',
        `She is a fashion designer who always watches the latest trends and is a Fairy-type gym leader.`)
  },
  PKGR_OLYMPIA: {
    key: 'olympia', name: 'Olympia', subtitle: 'Gym Leader',
    body: 'A fortune teller and gym leader.',
    color: 'silver', image: '/images/sprites/trading/olympia-silver.png',
    pic: '/images/sprites/quests/face-olympia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Olympia',
        `She spends her free time reading poetry and fortune telling and is a Psychic-type gym leader.`)
  },
  PKGR_WULFRIC: {
    key: 'wulfric', name: 'Wulfric', subtitle: 'Gym Leader',
    body: 'The gym leader with the force of a blizzard.',
    color: 'silver', image: '/images/sprites/trading/wulfric-silver.png',
    pic: '/images/sprites/quests/face-wulfric.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Wulfric',
        `He is a large man with a poetic heart and a fatherly attitude. He is an Ice-type gym leader.`)
  },
  PKGR_MALVA: {
    key: 'malva', name: 'Malva', subtitle: 'Elite Four',
    body: 'A newscaster with a fiery soul.',
    color: 'silver', image: '/images/sprites/trading/malva-silver.png',
    pic: '/images/sprites/quests/face-malva.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Malva',
        `She is a fiery reporter and an Elite Four member who specializes in Fire-types.`)
  },
  PKGR_SIEBOLD: {
    key: 'siebold', name: 'Siebold', subtitle: 'Elite Four',
    body: 'Water-type Elite Four in Kalos.',
    color: 'silver', image: '/images/sprites/trading/siebold-silver.png',
    pic: '/images/sprites/quests/face-siebold.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Siebold',
        `He is an Elite Four member who specializes in Water-types.`)
  },
  PKGR_WIKSTROM: {
    key: 'wikstrom', name: 'Wikstrom', subtitle: 'Elite Four',
    body: 'Steel-type Elite Four in Kalos.',
    color: 'silver', image: '/images/sprites/trading/wikstrom-silver.png',
    pic: '/images/sprites/quests/face-wikstrom.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Wikstrom',
        `He is an Elite Four member who specializes in Steel-types.`)
  },
  PKGR_DRASNA: {
    key: 'drasna', name: 'Drasna', subtitle: 'Elite Four',
    body: 'Dragon-type Elite Four in Kalos.',
    color: 'silver', image: '/images/sprites/trading/drasna-silver.png',
    pic: '/images/sprites/quests/face-drasna.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Drasna',
        `She is an Elite Four member who specializes in Dragon-types.`)
  },
  PKGR_DIANTHA: {
    key: 'diantha', name: 'Diantha', subtitle: 'Champion',
    body: 'She is a movie star and champion of Kalos.',
    color: 'silver', image: '/images/sprites/trading/diantha-silver.png',
    pic: '/images/sprites/quests/face-diantha.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Diantha',
        `She is a movie star and a champion in the Kalos region.`)
  },
  PKGR_SHAUNA: {
    key: 'shauna', name: 'Shauna', subtitle: 'Rival',
    body: 'An energetic ace trainer in Kalos.',
    color: 'silver', image: '/images/sprites/trading/shauna-silver.png',
    pic: '/images/sprites/quests/face-shauna.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Shauna',
        `She is a skilled trainer in the Kalos region.`)
  },
  PKGR_TIERNO: {
    key: 'tierno', name: 'Tierno', subtitle: 'Rival',
    body: 'A grooving ace trainer in Kalos.',
    color: 'silver', image: '/images/sprites/trading/tierno-silver.png',
    pic: '/images/sprites/quests/face-tierno.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Tierno',
        `He is a skilled dancing trainer in the Kalos region.`)
  },
  PKGR_TREVOR: {
    key: 'trevor', name: 'Trevor', subtitle: 'Rival',
    body: 'A photogenic ace trainer in Kalos.',
    color: 'silver', image: '/images/sprites/trading/trevor-silver.png',
    pic: '/images/sprites/quests/face-trevor.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Trevor',
        `He is a skilled photographer and trainer in the Kalos region.`)
  },
  PKGR_LYSANDRE: {
    key: 'lysandre', name: 'Lysandre', subtitle: 'Team Flare',
    body: 'A man from Kalos obssessed with beauty.',
    color: 'silver', image: '/images/sprites/trading/lysandre-silver.png',
    pic: '/images/sprites/quests/face-lysandre.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lysandre',
        `He is the boss of Team Flare.`)
  },
  PKGR_ALIANA: {
    key: 'aliana', name: 'Aliana', subtitle: 'Team Flare',
    body: 'A Team Flare admin.',
    color: 'silver', image: '/images/sprites/trading/aliana-silver.png',
    pic: '/images/sprites/quests/face-aliana.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Aliana',
        `She is an admin of Team Flare.`)
  },
  PKGR_BRYONY: {
    key: 'bryony', name: 'Bryony', subtitle: 'Team Flare',
    body: 'A Team Flare admin.',
    color: 'silver', image: '/images/sprites/trading/bryony-silver.png',
    pic: '/images/sprites/quests/face-bryony.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Bryony',
        `She is an admin of Team Flare.`)
  },
  PKGR_CELOSIA: {
    key: 'celosia', name: 'Celosia', subtitle: 'Team Flare',
    body: 'A Team Flare admin.',
    color: 'silver', image: '/images/sprites/trading/celosia-silver.png',
    pic: '/images/sprites/quests/face-celosia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Celosia',
        `She is an admin of Team Flare.`)
  },
  PKGR_MABLE: {
    key: 'mable', name: 'Mable', subtitle: 'Team Flare',
    body: 'A Team Flare admin.',
    color: 'silver', image: '/images/sprites/trading/mable-silver.png',
    pic: '/images/sprites/quests/face-mable.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mable',
        `She is an admin of Team Flare.`)
  },
  PKGR_XEROSIC: {
    key: 'xerosic', name: 'Xerosic', subtitle: 'Team Flare',
    body: 'A Team Flare admin.',
    color: 'silver', image: '/images/sprites/trading/xerosic-silver.png',
    pic: '/images/sprites/quests/face-xerosic.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Xerosic',
        `He is the lead scientist of Team Flare.`)
  },
  PKGR_EMMA: {
    key: 'emma', name: 'Emma', subtitle: 'Detective',
    body: 'The brave detective of Lumiose.',
    color: 'silver', image: '/images/sprites/trading/emma-silver.png',
    pic: '/images/sprites/quests/face-emma.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Emma',
        `She was an orphan but is now a successful detective.`)
  },
  PKGR_AZ: {
    key: 'az', name: 'AZ', subtitle: 'Some Guy',
    body: 'He claims to have lived for thousands of years.',
    color: 'silver', image: '/images/sprites/trading/az-silver.png',
    pic: '/images/sprites/quests/face-az.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Az',
        `He set off the Ultimate Weapon 3000 years ago. He is still alive.`)
  },
  PKGR_X: {
    key: 'x', name: 'X', subtitle: 'Hero',
    body: 'He is a skilled Mega Evolution trainer.',
    color: 'silver', image: '/images/sprites/trading/x-silver.png',
    pic: '/images/sprites/quests/face-x.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('X',
        `He is fiercly loyal to his friends. He is good at mega evolution.`)
  },
  PKGR_Y: {
    key: 'y', name: 'Y', subtitle: 'Hero',
    body: 'She is a skilled Mega Evolution trainer.',
    color: 'silver', image: '/images/sprites/trading/y-silver.png',
    pic: '/images/sprites/quests/face-y.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Y',
        `She is good at mega evolution.`)
  },
  PKGR_SYCAMORE: {
    key: 'sycamore', name: 'Sycamore', subtitle: 'Professor',
    body: 'A professor from Kalos who specializes in Mega Evolution.',
    color: 'silver', image: '/images/sprites/trading/sycamore-silver.png',
    pic: '/images/sprites/quests/face-sycamore.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sycamore',
        `A french professor from Kalos.`)
  },
  PKGR_ILIMA: {
    key: 'ilima', name: 'Ilima', subtitle: 'Captain',
    body: 'He is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/ilima-silver.png',
    pic: '/images/sprites/quests/face-ilima.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ilima',
        `A Normal-type trial captain from Alola.`)
  },
  PKGR_LANA: {
    key: 'lana', name: 'Lana', subtitle: 'Captain',
    body: 'She is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/lana-silver.png',
    pic: '/images/sprites/quests/face-lana.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lana',
        `A Water-type trial captain from Alola.`)
  },
  PKGR_KIAWE: {
    key: 'kiawe', name: 'Kiawe', subtitle: 'Captain',
    body: 'He is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/kiawe-silver.png',
    pic: '/images/sprites/quests/face-kiawe.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kiawe',
        `A Fire-type trial captain from Alola.`)
  },
  PKGR_MALLOW: {
    key: 'mallow', name: 'Mallow', subtitle: 'Captain',
    body: 'She is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/mallow-silver.png',
    pic: '/images/sprites/quests/face-mallow.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mallow',
        `A Grass-type trial captain from Alola.`)
  },
  PKGR_SOPHOCLES: {
    key: 'sophocles', name: 'Sophocles', subtitle: 'Captain',
    body: 'He is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/sophocles-silver.png',
    pic: '/images/sprites/quests/face-sophocles.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sophocles',
        `An Electric-type trial captain from Alola.`)
  },
  PKGR_ACEROLA: {
    key: 'acerola', name: 'Acerola', subtitle: 'Captain',
    body: 'She is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/acerola-silver.png',
    pic: '/images/sprites/quests/face-acerola.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Acerola',
        `A Ghost-type trial captain from Alola.`)
  },
  PKGR_MINA: {
    key: 'mina', name: 'Mina', subtitle: 'Captain',
    body: 'She is a Trial Captain.',
    color: 'silver', image: '/images/sprites/trading/mina-silver.png',
    pic: '/images/sprites/quests/face-mina.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mina',
        `A Fairy-type trial captain from Alola.`)
  },
  PKGR_HALA: {
    key: 'hala', name: 'Hala', subtitle: 'Kahuna',
    body: 'He is a kahuna.',
    color: 'silver', image: '/images/sprites/trading/hala-silver.png',
    pic: '/images/sprites/quests/face-hala.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Hala',
        `An Alolan Kahuna.`)
  },
  PKGR_OLIVIA: {
    key: 'olivia', name: 'Olivia', subtitle: 'Kahuna',
    body: 'She is a kahuna.',
    color: 'silver', image: '/images/sprites/trading/olivia-silver.png',
    pic: '/images/sprites/quests/face-olivia.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Olivia',
        `An Alolan Kahuna.`)
  },
  PKGR_NANU: {
    key: 'nanu', name: 'Nanu', subtitle: 'Kahuna',
    body: 'He is a kahuna.',
    color: 'silver', image: '/images/sprites/trading/nanu-silver.png',
    pic: '/images/sprites/quests/face-nanu.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Nanu',
        `An Alolan kahuna and a reformed police officer with a dark past.`)
  },
  PKGR_HAPU: {
    key: 'hapu', name: 'Hapu', subtitle: 'Kahuna',
    body: 'She is a kahuna.',
    color: 'silver', image: '/images/sprites/trading/hapu-silver.png',
    pic: '/images/sprites/quests/face-hapu.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Hapu',
        `An Alolan Kahuna.`)
  },
  PKGR_KAHILI: {
    key: 'kahili', name: 'Kahili', subtitle: 'Elite Four',
    body: 'She is in the Alolan Elite Four.',
    color: 'silver', image: '/images/sprites/trading/kahili-silver.png',
    pic: '/images/sprites/quests/face-kahili.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kahili',
        `A Flying-type member of the Alolan Elite Four.`)
  },
  PKGR_MOLAYNE: {
    key: 'molayne', name: 'Molayne', subtitle: 'Elite Four',
    body: 'He is in the Alolan Elite Four.',
    color: 'silver', image: '/images/sprites/trading/molayne-silver.png',
    pic: '/images/sprites/quests/face-molayne.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Molayne',
        `A Steel-type member of the Alolan Elite Four.`)
  },
  PKGR_PLUMERIA: {
    key: 'plumeria', name: 'Plumeria', subtitle: 'Team Skull',
    body: 'She is in Team Skull.',
    color: 'silver', image: '/images/sprites/trading/plumeria-silver.png',
    pic: '/images/sprites/quests/face-plumeria.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Plumeria',
        `She is an admin in Plumeria.`)
  },
  PKGR_GUZMA: {
    key: 'guzma', name: 'Guzma', subtitle: 'Team Skull',
    body: 'He leads Team Skull.',
    color: 'silver', image: '/images/sprites/trading/guzma-silver.png',
    pic: '/images/sprites/quests/face-guzma.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Guzma',
        `He is the lead of Team Skull, a group of punks.`)
  },
  PKGR_FABA: {
    key: 'faba', name: 'Faba', subtitle: 'Aether Foundation',
    body: 'A scientist of the Aether Foundation.',
    color: 'silver', image: '/images/sprites/trading/faba-silver.png',
    pic: '/images/sprites/quests/face-faba.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Faba',
        `A scientist studying Ultra Wormholes for the Aether Foundation.`)
  },
  PKGR_LUSAMINE: {
    key: 'lusamine', name: 'Lusamine', subtitle: 'Aether Foundation',
    body: 'The leader of the Aether Foundation.',
    color: 'silver', image: '/images/sprites/trading/lusamine-silver.png',
    pic: '/images/sprites/quests/face-lusamine.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lusamine',
        `The owner of the Aether Foundation.`)
  },
  PKGR_RYUKI: {
    key: 'ryuki', name: 'Ryuki', subtitle: 'Challenger',
    body: 'A Pokeḿon trainer from Unova.',
    color: 'silver', image: '/images/sprites/trading/ryuki-silver.png',
    pic: '/images/sprites/quests/face-ryuki.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ryuki',
        `A Pokémon trainer. His grandfather is Alder.`)
  },
  PKGR_TRISTAN: {
    key: 'tristan', name: 'Tristan', subtitle: 'Challenger',
    body: 'A youngster in Alola.',
    color: 'silver', image: '/images/sprites/trading/tristan-silver.png',
    pic: '/images/sprites/quests/face-tristan.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Tristan',
        `A Pokémon trainer who is about six years old. He is scared to chat with strangers online.`)
  },
  PKGR_SINA: {
    key: 'sina', name: 'Sina', subtitle: 'Researcher',
    body: 'A Pokeḿon researcher from Kalos.',
    color: 'silver', image: '/images/sprites/trading/sina-silver.png',
    pic: '/images/sprites/quests/face-sina.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sina',
        `A Pokémon researcher under the guidance of Professor Sycamore of Kalos.`)
  },
  PKGR_DEXIO: {
    key: 'dexio', name: 'Dexio', subtitle: 'Researcher',
    body: 'A Pokeḿon researcher from Kalos.',
    color: 'silver', image: '/images/sprites/trading/dexio-silver.png',
    pic: '/images/sprites/quests/face-dexio.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Dexio',
        `A Pokémon researcher under the guidance of Professor Sycamore of Kalos.`)
  },
  PKGR_SUN: {
    key: 'sun', name: 'Sun', subtitle: 'Pokédex Holder',
    body: 'A person who recently moved to Alola.',
    color: 'silver', image: '/images/sprites/trading/sun-silver.png',
    pic: '/images/sprites/quests/face-sun.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sun',
        `An expert Pokémon trainer from Alola.`)
  },
  PKGR_MOON: {
    key: 'moon', name: 'Moon', subtitle: 'Pokédex Holder',
    body: 'A person who recently moved to Alola.',
    color: 'silver', image: '/images/sprites/trading/moon-silver.png',
    pic: '/images/sprites/quests/face-moon.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Moon',
        `An expert Pokémon trainer from Alola.`)
  },
  PKGR_HAU: {
    key: 'hau', name: 'Hau', subtitle: 'Rival',
    body: 'A person well-situated in Alolan life.',
    color: 'silver', image: '/images/sprites/trading/hau-silver.png',
    pic: '/images/sprites/quests/face-hau.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Hau',
        `A Pokemon trainer from Alola. His grandfather is Hala.`)
  },
  PKGR_KUKUI: {
    key: 'kukui', name: 'Kukui', subtitle: 'Professor',
    body: 'A traveler and professor from Alola.',
    color: 'silver', image: '/images/sprites/trading/kukui-silver.png',
    pic: '/images/sprites/quests/face-kukui.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kukui',
        `A Pokémon professor from Alola focused on Pokémon moves and Z-Moves.`)
  },
  PKGR_GLADION: {
    key: 'gladion', name: 'Gladion', subtitle: 'Rival',
    body: 'A kid who travels around a lot.',
    color: 'silver', image: '/images/sprites/trading/gladion-silver.png',
    pic: '/images/sprites/quests/face-gladion.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Gladion',
        `An expert Pokémon trainer from Alola.`)
  },
  PKGR_MILO: {
    key: 'milo', name: 'Milo', subtitle: 'Gym Leader',
    body: 'Grass-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/milo-silver.png',
    pic: '/images/sprites/quests/face-milo.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Milo',
        `A Grass-type gym leader from Galar.`)
  },
  PKGR_NESSA: {
    key: 'nessa', name: 'Nessa', subtitle: 'Gym Leader',
    body: 'Water-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/nessa-silver.png',
    pic: '/images/sprites/quests/face-nessa.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Nessa',
        `A Water-type gym leader from Galar.`)
  },
  PKGR_KABU: {
    key: 'kabu', name: 'Kabu', subtitle: 'Gym Leader',
    body: 'Fire-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/kabu-silver.png',
    pic: '/images/sprites/quests/face-kabu.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kabu',
        `A Fire-type gym leader from Galar.`)
  },
  PKGR_BEA: {
    key: 'bea', name: 'Bea', subtitle: 'Gym Leader',
    body: 'Fighting-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/bea-silver.png',
    pic: '/images/sprites/quests/face-bea.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Bea',
        `A Fighting-type gym leader from Galar.`)
  },
  PKGR_ALLISTER: {
    key: 'allister', name: 'Allister', subtitle: 'Gym Leader',
    body: 'Ghost-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/allister-silver.png',
    pic: '/images/sprites/quests/face-allister.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Allister',
        `A Ghost-type gym leader from Galar.`)
  },
  PKGR_OPAL: {
    key: 'opal', name: 'Opal', subtitle: 'Gym Leader',
    body: 'Fairy-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/opal-silver.png',
    pic: '/images/sprites/quests/face-opal.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Opal',
        `A Fairy-type gym leader from Galar.`)
  },
  PKGR_GORDIE: {
    key: 'gordie', name: 'Gordie', subtitle: 'Gym Leader',
    body: 'Rock-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/gordie-silver.png',
    pic: '/images/sprites/quests/face-gordie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Gordie',
        `A Rock-type gym leader from Galar.`)
  },
  PKGR_MELONY: {
    key: 'melony', name: 'Melony', subtitle: 'Gym Leader',
    body: 'Ice-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/melony-silver.png',
    pic: '/images/sprites/quests/face-melony.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Melony',
        `A Grass-type gym leader from Galar.`)
  },
  PKGR_PIERS: {
    key: 'piers', name: 'Piers', subtitle: 'Gym Leader',
    body: 'Dark-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/piers-silver.png',
    pic: '/images/sprites/quests/face-piers.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Piers',
        `A Dark-type gym leader from Galar.`)
  },
  PKGR_RAIHAN: {
    key: 'raihan', name: 'Raihan', subtitle: 'Gym Leader',
    body: 'Dragon-type gym leader of Galar.',
    color: 'silver', image: '/images/sprites/trading/raihan-silver.png',
    pic: '/images/sprites/quests/face-raihan.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Raihan',
        `A Dragon-type gym leader from Galar.`)
  },
  PKGR_HOP: {
    key: 'hop', name: 'Hop', subtitle: 'Rival',
    body: 'The ambitious younger brother of Leon.',
    color: 'silver', image: '/images/sprites/trading/hop-silver.png',
    pic: '/images/sprites/quests/face-hop.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Hop',
        `A trainer from the Galar region.`)
  },
  PKGR_LEON: {
    key: 'leon', name: 'Leon', subtitle: 'Champion',
    body: 'The undefeated champion of Galar.',
    color: 'silver', image: '/images/sprites/trading/leon-silver.png',
    pic: '/images/sprites/quests/face-leon.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Leon',
        `The undefeated champion of Galar.`)
  },
  PKGR_CHAIRMAN_ROSE: {
    key: 'rose', name: 'Chairman Rose', subtitle: 'Macro Cosmos',
    body: 'CEO of Macro Cosmos.',
    color: 'silver', image: '/images/sprites/trading/rose-silver.png',
    pic: '/images/sprites/quests/face-rose.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Rose',
        `The CEO of Macro Cosmos in the Galar region.`)
  },
  PKGR_OLEANA: {
    key: 'oleana', name: 'Oleana', subtitle: 'Macro Cosmos',
    body: 'The loyal VP of Macro Cosmos.',
    color: 'silver', image: '/images/sprites/trading/oleana-silver.png',
    pic: '/images/sprites/quests/face-oleana.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Oleana',
        `A VP of Macro Cosmos in the Galar region.`)
  },
  PKGR_MARNIE: {
    key: 'marnie', name: 'Marnie', subtitle: 'Team Yell',
    body: 'The reason for Team Yell.',
    color: 'silver', image: '/images/sprites/trading/marnie-silver.png',
    pic: '/images/sprites/quests/face-marnie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Marnie',
        `A young trainer who is followed by the annoying Team Yell.`)
  },
  PKGR_KLARA: {
    key: 'klara', name: 'Klara', subtitle: 'Isle of Armor',
    body: 'A Poison-type expert.',
    color: 'silver', image: '/images/sprites/trading/klara-silver.png',
    pic: '/images/sprites/quests/face-klara.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Klara',
        `A Poison-type Pokemon trainer.`)
  },
  PKGR_AVERY: {
    key: 'avery', name: 'Avery', subtitle: 'Isle of Armor',
    body: 'A Psychic-type expert.',
    color: 'silver', image: '/images/sprites/trading/avery-silver.png',
    pic: '/images/sprites/quests/face-avery.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Avery',
        `A Psychic-type Pokemon trainer.`)
  },
  PKGR_MUSTARD: {
    key: 'mustard', name: 'Mustard', subtitle: 'Isle of Armor',
    body: 'Head of a small dojo.',
    color: 'silver', image: '/images/sprites/trading/mustard-silver.png',
    pic: '/images/sprites/quests/face-mustard.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mustard',
        `The head of a small dojo who trains Kubfu.`)
  },
  PKGR_PEONY: {
    key: 'peony', name: 'Peony', subtitle: 'Crown Tundra',
    body: 'An adventurous explorer-slash-dad.',
    color: 'silver', image: '/images/sprites/trading/peony-silver.png',
    pic: '/images/sprites/quests/face-peony.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Peony',
        `A dad and explorer who enjoys dad jokes.`)
  },
  PKGR_BEDE: {
    key: 'bede', name: 'Bede', subtitle: 'Rival',
    body: 'A challenger of Galar\'s gyms.',
    color: 'silver', image: '/images/sprites/trading/bede-silver.png',
    pic: '/images/sprites/quests/face-bede.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Bede',
        `A mean Pokemon trainer. He was an orphan before being taken in by Chairman Rose.`)
  },
  PKGR_SWORD: {
    key: 'sword', name: 'Sword', subtitle: 'Pokédex Holder',
    body: 'A challenger of Galar\'s gyms.',
    color: 'silver', image: '/images/sprites/trading/sword-silver.png',
    pic: '/images/sprites/quests/face-sword.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sword',
        `A Pokédex holder from Galar.`)
  },
  PKGR_SHIELD: {
    key: 'sheild', name: 'Shield', subtitle: 'Pokédex Holder',
    body: 'A challenger of Galar\'s gyms.',
    color: 'silver', image: '/images/sprites/trading/shield-silver.png',
    pic: '/images/sprites/quests/face-shield.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Shield',
        `A Pokédex holder from Galar.`)
  },
  PKGR_SORDWARD: {
    key: 'sordward', name: 'Sordward', subtitle: 'Galar',
    body: 'A descendent of the great Galarian heroes.',
    color: 'silver', image: '/images/sprites/trading/sordward-silver.png',
    pic: '/images/sprites/quests/face-sordward.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sordward',
        `A stuck-up trainer from Galar.`)
  },
  PKGR_SHIELDBERT: {
    key: 'shieldbert', name: 'Shieldbert', subtitle: 'Galar',
    body: 'A descendent of the great Galarian heroes.',
    color: 'silver', image: '/images/sprites/trading/shieldbert-silver.png',
    pic: '/images/sprites/quests/face-shieldbert.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Shieldbert',
        `A stuck-up trainer from Galar.`)
  },
  PKGR_GIACOMO: {
    key: 'giacomo', name: 'Giacomo', subtitle: 'Team Star',
    body: 'The darkness of Team Star.',
    color: 'silver', image: '/images/sprites/trading/giacomo-silver.png',
    pic: '/images/sprites/quests/face-giacomo.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Giacomo',
        `A DJ student in Paldea.`)
  },
  PKGR_MELA: {
    key: 'mela', name: 'Mela', subtitle: 'Team Star',
    body: 'The eternal fire of Team Star.',
    color: 'silver', image: '/images/sprites/trading/mela-silver.png',
    pic: '/images/sprites/quests/face-mela.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mela',
        `A shy girl student in Paldea with giant boots.`)
  },
  PKGR_ATTICUS: {
    key: 'atticus', name: 'Atticus', subtitle: 'Team Star',
    body: 'The venomous ninja of Team Star.',
    color: 'silver', image: '/images/sprites/trading/atticus-silver.png',
    pic: '/images/sprites/quests/face-giacomo.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Atticus',
        `A student in Paldea who likes dressing up as a ninja.`)
  },
  PKGR_ORTEGA: {
    key: 'ortega', name: 'Ortega', subtitle: 'Team Star',
    body: 'The fashionista of Team Star.',
    color: 'silver', image: '/images/sprites/trading/ortega-silver.png',
    pic: '/images/sprites/quests/face-ortega.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ortega',
        `A student in Paldea who enjoys designing clothing.`)
  },
  PKGR_ERI: {
    key: 'eri', name: 'Eri', subtitle: 'Team Star',
    body: 'The tall girl of Team Star.',
    color: 'silver', image: '/images/sprites/trading/eri-silver.png',
    pic: '/images/sprites/quests/face-eri.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Eri',
        `A girl student in Paldea who had an early growth spurt. Enjoys wrestling.`)
  },
  PKGR_PENNY: {
    key: 'penny', name: 'Penny', subtitle: 'Naranja Academy',
    body: 'A quiet student who is good at computers.',
    color: 'silver', image: '/images/sprites/trading/penny-silver.png',
    pic: '/images/sprites/quests/face-penny.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Penny',
        `A girl student in Paldea who enjoys computers.`)
  },
  PKGR_ARVEN: {
    key: 'arven', name: 'Arven', subtitle: 'Naranja Academy',
    body: 'A student who enjoys cooking and exploring.',
    color: 'silver', image: '/images/sprites/trading/arven-silver.png',
    pic: '/images/sprites/quests/face-arven.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Arven',
        `A boy student in Paldea who lives on his own. His parent was a professor but then died.`)
  },
  PKGR_NEMONA: {
    key: 'nemona', name: 'Nemona', subtitle: 'Naranja Academy',
    body: 'A Paldean champion.',
    color: 'silver', image: '/images/sprites/trading/nemona-silver.png',
    pic: '/images/sprites/quests/face-nemona.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Nemona',
        `A girl student in Paldea who is a Paldean champion. She's always up for a battle.`)
  },
  PKGR_KATY: {
    key: 'katy', name: 'Katy', subtitle: 'Gym Leader',
    body: 'The pastry chef of Paldea.',
    color: 'silver', image: '/images/sprites/trading/katy-silver.png',
    pic: '/images/sprites/quests/face-katy.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Katy',
        `A gym leader who specializes in Bug-types.`)
  },
  PKGR_BRASSIUS: {
    key: 'brassius', name: 'Brassius', subtitle: 'Gym Leader',
    body: 'The artist of Paldea.',
    color: 'silver', image: '/images/sprites/trading/brassius-silver.png',
    pic: '/images/sprites/quests/face-brassius.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Brassius',
        `A gym leader who specializes in Grass-types.`)
  },
  PKGR_IONO: {
    key: 'iono', name: 'Iono', subtitle: 'Gym Leader',
    body: 'The streamer of Paldea.',
    color: 'silver', image: '/images/sprites/trading/iono-silver.png',
    pic: '/images/sprites/quests/face-iono.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Iono',
        `A gym leader who specializes in Electric-types.`)
  },
  PKGR_KOFU: {
    key: 'kofu', name: 'Kofu', subtitle: 'Gym Leader',
    body: 'The cook of Paldea.',
    color: 'silver', image: '/images/sprites/trading/kofu-silver.png',
    pic: '/images/sprites/quests/face-kofu.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kofu',
        `A gym leader who specializes in Water-types.`)
  },
  PKGR_LARRY: {
    key: 'larry', name: 'Larry', subtitle: 'Gym Leader',
    body: 'A busy man.',
    color: 'silver', image: '/images/sprites/trading/larry-silver.png',
    pic: '/images/sprites/quests/face-larry.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Larry',
        `A gym leader who specializes in Normal and Flying-types.`)
  },
  PKGR_RYME: {
    key: 'ryme', name: 'Ryme', subtitle: 'Gym Leader',
    body: 'The rapper of Paldea.',
    color: 'silver', image: '/images/sprites/trading/ryme-silver.png',
    pic: '/images/sprites/quests/face-ryme.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ryme',
        `A gym leader who specializes in Ghost-types.`)
  },
  PKGR_TULIP: {
    key: 'tulip', name: 'Tulip', subtitle: 'Gym Leader',
    body: 'The supermodel of Paldea.',
    color: 'silver', image: '/images/sprites/trading/tulip-silver.png',
    pic: '/images/sprites/quests/face-tulip.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Tulip',
        `A gym leader who specializes in Psychic-types.`)
  },
  PKGR_GRUSHA: {
    key: 'grusha', name: 'Grusha', subtitle: 'Gym Leader',
    body: 'The snowsport of Paldea.',
    color: 'silver', image: '/images/sprites/trading/grusha-silver.png',
    pic: '/images/sprites/quests/face-grusha.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Grusha',
        `A gym leader who specializes in Ice-types.`)
  },
  PKGR_RIKA: {
    key: 'rika', name: 'Rika', subtitle: 'Elite Four',
    body: 'Elite Four of Paldea.',
    color: 'silver', image: '/images/sprites/trading/rika-silver.png',
    pic: '/images/sprites/quests/face-rika.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Rika',
        `A member of Paldea's elite four who specializes in Ground-types.`)
  },
  PKGR_POPPY: {
    key: 'poppy', name: 'Poppy', subtitle: 'Elite Four',
    body: 'Elite Four of Paldea.',
    color: 'silver', image: '/images/sprites/trading/poppy-silver.png',
    pic: '/images/sprites/quests/face-poppy.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Poppy',
        `A member of Paldea's elite four who specializes in Steel-types.`)
  },
  PKGR_HASSEL: {
    key: 'hassel', name: 'Hassel', subtitle: 'Elite Four',
    body: 'Elite Four of Paldea.',
    color: 'silver', image: '/images/sprites/trading/hassel-silver.png',
    pic: '/images/sprites/quests/face-hassel.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Hassel',
        `A member of Paldea's elite four who specializes in Dragon-types.`)
  },
  PKGR_GEETA: {
    key: 'geeta', name: 'Geeta', subtitle: 'Champion',
    body: 'Elite Four of Paldea.',
    color: 'silver', image: '/images/sprites/trading/geeta-silver.png',
    pic: '/images/sprites/quests/face-geeta.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Geeta',
        `The champion of the Paldean Pokémon league.`)
  },
  PKGR_AMARYS: {
    key: 'amarys', name: 'Amarys', subtitle: 'Blueberry Academy',
    body: 'Steel-type student at Blueberry Academy.',
    color: 'silver', image: '/images/sprites/trading/amarys-silver.png',
    pic: '/images/sprites/quests/face-amarys.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Amarys',
        `Steel-type ace trainer student at Blueberry Academy.`)
  },
  PKGR_CRISPIN: {
    key: 'crispin', name: 'Crispin', subtitle: 'Blueberry Academy',
    body: 'Fire-type student at Blueberry Academy.',
    color: 'silver', image: '/images/sprites/trading/crispin-silver.png',
    pic: '/images/sprites/quests/face-crispin.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Crispin',
        `Fire-type ace trainer student at Blueberry Academy.`)
  },
  PKGR_DRAYTON: {
    key: 'drayton', name: 'Drayton', subtitle: 'Blueberry Academy',
    body: 'Dragon-type student at Blueberry Academy.',
    color: 'silver', image: '/images/sprites/trading/drayton-silver.png',
    pic: '/images/sprites/quests/face-drayton.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Drayton',
        `Dragon-type ace trainer student at Blueberry Academy.`)
  },
  PKGR_LACEY: {
    key: 'lacey', name: 'Lacey', subtitle: 'Blueberry Academy',
    body: 'Fairy-type student at Blueberry Academy.',
    color: 'silver', image: '/images/sprites/trading/lacey-silver.png',
    pic: '/images/sprites/quests/face-lacey.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lacey',
        `Fairy-type ace trainer student at Blueberry Academy.`)
  },
  PKGR_KIERAN: {
    key: 'kieran', name: 'Kieran', subtitle: 'Ace Trainer',
    body: 'Rising trainer from Kitakami.',
    color: 'silver', image: '/images/sprites/trading/kieran-silver.png',
    pic: '/images/sprites/quests/face-kieran.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kieran',
        `A student from Kitakami currently studying at Blueberry Academy.`)
  },
  PKGR_CARMINE: {
    key: 'carmine', name: 'Carmine', subtitle: 'Ace Trainer',
    body: 'Rising trainer from Kitakami.',
    color: 'silver', image: '/images/sprites/trading/carmine-silver.png',
    pic: '/images/sprites/quests/face-carmine.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Carmine',
        `A student from Kitakami currently studying at Blueberry Academy.`)
  },
  PKGR_CYRANO: {
    key: 'cyrano', name: 'Cyrano', subtitle: 'Blueberry Academy',
    body: 'Cherished professor of Blueberry Academy',
    color: 'silver', image: '/images/sprites/trading/cyrano-silver.png',
    pic: '/images/sprites/quests/face-cyrano.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Cyrano',
        `A cherished professor of Blueberry Academy.`)
  },
  PKGR_CLAVELL: {
    key: 'clavell', name: 'Clavell', subtitle: 'Naranja Academy',
    body: 'Cherished professor of Naranja Academy',
    color: 'silver', image: '/images/sprites/trading/clavell-silver.png',
    pic: '/images/sprites/quests/face-clavell.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Clavell',
        `A cherished professor of Naranja Academy.`)
  },
  PKGR_SCARLET: {
    key: 'scarlet', name: 'Scarlet', subtitle: 'Naranja Academy',
    body: 'Ambitious student at Naranja Academy.',
    color: 'silver', image: '/images/sprites/trading/scarlet-silver.png',
    pic: '/images/sprites/quests/face-scarlet.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Scarlet',
        `A student at Naranja Academy who has befriended Koraidon.`)
  },
  PKGR_VIOLET: {
    key: 'violet', name: 'Violet', subtitle: 'Uva Academy',
    body: 'Ambitious student at Uva Academy.',
    color: 'silver', image: '/images/sprites/trading/violet-silver.png',
    pic: '/images/sprites/quests/face-violet.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Violet',
        `A student at Uva Academy who has befriended Miraidon.`)
  },
  PKGR_ADAMAN: {
    key: 'adaman', name: 'Adaman', subtitle: 'Diamond Clan',
    body: 'A leader of the Diamond Clan.',
    color: 'silver', image: '/images/sprites/trading/adaman-silver.png',
    pic: '/images/sprites/quests/face-adaman.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Adaman',
        `A leader of the Diamond Clan in Hisui.`)
  },
  PKGR_MAI: {
    key: 'mai', name: 'Mai', subtitle: 'Diamond Clan',
    body: 'A leader of the Diamond Clan.',
    color: 'silver', image: '/images/sprites/trading/mai-silver.png',
    pic: '/images/sprites/quests/face-mai.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Mai',
        `A leader of the Diamond Clan in Hisui.`)
  },
  PKGR_AREZU: {
    key: 'arezu', name: 'Arezu', subtitle: 'Diamond Clan',
    body: 'A leader of the Diamond Clan.',
    color: 'silver', image: '/images/sprites/trading/arezu-silver.png',
    pic: '/images/sprites/quests/face-arezu.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Arezu',
        `A leader of the Diamond Clan in Hisui.`)
  },
  PKGR_MELLI: {
    key: 'melli', name: 'Melli', subtitle: 'Diamond Clan',
    body: 'A leader of the Diamond Clan.',
    color: 'silver', image: '/images/sprites/trading/melli-silver.png',
    pic: '/images/sprites/quests/face-melli.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Melli',
        `A leader of the Diamond Clan in Hisui.`)
  },
  PKGR_SABI: {
    key: 'sabi', name: 'Sabi', subtitle: 'Diamond Clan',
    body: 'A leader of the Diamond Clan.',
    color: 'silver', image: '/images/sprites/trading/sabi-silver.png',
    pic: '/images/sprites/quests/face-sabi.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Sabi',
        `A leader of the Diamond Clan in Hisui.`)
  },
  PKGR_IRIDA: {
    key: 'irida', name: 'Irida', subtitle: 'Pearl Clan',
    body: 'A leader of the Pearl Clan.',
    color: 'silver', image: '/images/sprites/trading/irida-silver.png',
    pic: '/images/sprites/quests/face-irida.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Irida',
        `A leader of the Pearl Clan in Hisui.`)
  },
  PKGR_LIAN: {
    key: 'lian', name: 'Lian', subtitle: 'Pearl Clan',
    body: 'A leader of the Pearl Clan.',
    color: 'silver', image: '/images/sprites/trading/lian-silver.png',
    pic: '/images/sprites/quests/face-lian.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lian',
        `A leader of the Pearl Clan in Hisui.`)
  },
  PKGR_GAERIC: {
    key: 'gaeric', name: 'Gaeric', subtitle: 'Pearl Clan',
    body: 'A leader of the Pearl Clan.',
    color: 'silver', image: '/images/sprites/trading/gaeric-silver.png',
    pic: '/images/sprites/quests/face-gaeric.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Gaeric',
        `A leader of the Pearl Clan in Hisui.`)
  },
  PKGR_AKARI: {
    key: 'akari', name: 'Akari', subtitle: 'Galaxy Team',
    body: 'A leader of the Galaxy Team.',
    color: 'silver', image: '/images/sprites/trading/akari-silver.png',
    pic: '/images/sprites/quests/face-akari.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Akari',
        `A leader of the Galaxy Team in Hisui.`)
  },
  PKGR_KAMADO: {
    key: 'kamado', name: 'Kamado', subtitle: 'Galaxy Team',
    body: 'A leader of the Galaxy Team.',
    color: 'silver', image: '/images/sprites/trading/kamado-silver.png',
    pic: '/images/sprites/quests/face-kamado.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Kamado',
        `A leader of the Galaxy Team in Hisui.`)
  },
  PKGR_VOLO: {
    key: 'volo', name: 'Volo', subtitle: 'Gingko Guild',
    body: 'A traveling merchant and member of the Gingko Guild.',
    color: 'silver', image: '/images/sprites/trading/volo-silver.png',
    pic: '/images/sprites/quests/face-volo.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Volo',
        `A traveling merchant and member of the Gingko Guild in Hisui.`)
  },
  PKGR_ZACH: {
    key: 'zach', name: 'Zach', subtitle: 'Lumiose Citizen',
    body: 'A citizen of Lumiose City.',
    color: 'silver', image: '/images/sprites/trading/zach-silver.png',
    pic: '/images/sprites/quests/face-zach.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Zach',
        `A citizen of Lumiose City in Kalos.`)
  },
  PKGR_YVON: {
    key: 'yvon', name: 'Yvon', subtitle: 'Lumiose Citizen',
    body: 'A citizen of Lumiose City.',
    color: 'silver', image: '/images/sprites/trading/yvon-silver.png',
    pic: '/images/sprites/quests/face-yvon.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Yvon',
        `A citizen of Lumiose City in Kalos.`)
  },
  PKGR_XAVI: {
    key: 'xavi', name: 'Xavi', subtitle: 'Lumiose Citizen',
    body: 'A citizen of Lumiose City.',
    color: 'silver', image: '/images/sprites/trading/xavi-silver.png',
    pic: '/images/sprites/quests/face-xavi.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Xavi',
        `A citizen of Lumiose City in Kalos.`)
  },
  PKGR_RINTARO: {
    key: 'rintaro', name: 'Rintaro', subtitle: 'Lumiose Citizen',
    body: 'A citizen of Lumiose City.',
    color: 'silver', image: '/images/sprites/trading/rintaro-silver.png',
    pic: '/images/sprites/quests/face-rintaro.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Rintaro',
        `A citizen of Lumiose City in Kalos.`)
  },
  PKGR_VINNIE: {
    key: 'vinnie', name: 'Vinnie', subtitle: 'Lumiose Citizen',
    body: 'A citizen of Lumiose City.',
    color: 'silver', image: '/images/sprites/trading/vinnie-silver.png',
    pic: '/images/sprites/quests/face-vinnie.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Vinnie',
        `A citizen of Lumiose City in Kalos.`)
  },
  PKGR_TARRAGON: {
    key: 'tarragon', name: 'Tarragon', subtitle: 'Racine Construction',
    body: 'A supervisor of urban development.',
    color: 'silver', image: '/images/sprites/trading/tarragon-silver.png',
    pic: '/images/sprites/quests/face-tarragon.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Tarragon',
        `Supervisor for Racine Construction.`)
  },
  PKGR_CANARI: {
    key: 'canari', name: 'Canari', subtitle: 'Canari',
    body: 'The one and only.',
    color: 'silver', image: '/images/sprites/trading/canari-silver.png',
    pic: '/images/sprites/quests/face-canari.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Canari',
        `A famous streamer living in Lumiose City.`)
  },
  PKGR_GWYNN: {
    key: 'gwynn', name: 'Gwynn', subtitle: 'Fist of Justice',
    body: "Ivor's younger sister.",
    color: 'silver', image: '/images/sprites/trading/gwynn-silver.png',
    pic: '/images/sprites/quests/face-gwynn.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Gwynn',
        `Is obstensibly part of the Fist of Justice in Lumiose City. Her older brother is Ivor and though she loves him she doesn't like how oafish he is. She has an affinity for watching Canari streams.`)
  },
  PKGR_IVOR: {
    key: 'ivor', name: 'Ivor', subtitle: 'Fist of Justice',
    body: 'The mightiest fist of justice.',
    color: 'silver', image: '/images/sprites/trading/ivor-silver.png',
    pic: '/images/sprites/quests/face-ivor.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Ivor',
        `The head of the Fist of Justice in Lumiose City. His younger sister is Gwynn and he loves her. He's a big oaf-type.`)
  },
  PKGR_PHILIPPE: {
    key: 'philippe', name: 'Philippe', subtitle: 'Rust Syndicate',
    body: 'A member of the Rust Syndicate.',
    color: 'silver', image: '/images/sprites/trading/philippe-silver.png',
    pic: '/images/sprites/quests/face-philippe.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Philippe',
        `The leader of the Rust Syndicate, a group of thieves operating in Lumiose City.`)
  },
  PKGR_CORBEAU: {
    key: 'corbeau', name: 'Corbeau', subtitle: 'Rust Syndicate',
    body: 'A member of the Rust Syndicate.',
    color: 'silver', image: '/images/sprites/trading/corbeau-silver.png',
    pic: '/images/sprites/quests/face-corbeau.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Corbeau',
        `The leader of the Rust Syndicate, a group of thieves operating in Lumiose City.`)
  },
  PKGR_LEBANNE: {
    key: 'lebanne', name: 'Lebanne', subtitle: 'Lumiose SBC',
    body: 'Member of the Society of Battle Connoisseurs.',
    color: 'silver', image: '/images/sprites/trading/lebanne-silver.png',
    pic: '/images/sprites/quests/face-lebanne.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Lebanne',
        `Member of the Society of Battle Connoisseurs`)
  },
  PKGR_JACINTHE: {
    key: 'jacinthe', name: 'Jacinthe', subtitle: 'Lumiose SBC',
    body: 'Head of the Society of Battle Connoisseurs.',
    color: 'silver', image: '/images/sprites/trading/jacinthe-silver.png',
    pic: '/images/sprites/quests/face-jacinthe.png',
    description: 'Ask them about Pokémon.',
    suggestedPrompts: ['Ask me about Pokémon'],
    systemPrompt: buildSystemPrompt('Jacinthe',
        `Head of the Society of Battle Connoisseurs`)
  },
  /*
  */
}

//#region GOLD CARDS
TradingCardRegistry['PKGR_BROCK_GOLD'] = buildGoldCard('PKGR_BROCK',
  'This rock star spends his evenings at the Pewter City Museum.',
  '/images/sprites/trading/brock-gold.png')
TradingCardRegistry['PKGR_MISTY_GOLD'] = buildGoldCard('PKGR_MISTY',
  'She has traveled the world with her friends.',
  '/images/sprites/trading/misty-gold.png'
)
TradingCardRegistry['PKGR_SURGE_GOLD'] = buildGoldCard('PKGR_SURGE',
  'He volunteered to join the army as soon as he was old enough.')
TradingCardRegistry['PKGR_ERIKA_GOLD'] = buildGoldCard('PKGR_ERIKA',
  "She sells herbs at the weekly Celadon Farmer's Market",
  '/images/sprites/trading/erika-gold.png'
)
TradingCardRegistry['PKGR_SABRINA_GOLD'] = buildGoldCard('PKGR_SABRINA',
  'When she turned ten, she defeated the Fighting Dojo and established her own gym.',
  '/images/sprites/trading/sabrina-gold.png')
TradingCardRegistry['PKGR_KOGA_GOLD'] = buildGoldCard('PKGR_KOGA',
  'He has broader career ambitions, and so does his daughter.')
TradingCardRegistry['PKGR_BLAINE_GOLD'] = buildGoldCard('PKGR_BLAINE',
  'Some say he was recruited to do unethical scietific experiments.',
  '/images/sprites/trading/blaine-gold.png')
TradingCardRegistry['PKGR_GIOVANNI_GOLD'] = buildGoldCard('PKGR_GIOVANNI',
  'He is known as the Big Boss of Team Rocket.',
  '/images/sprites/trading/giovanni.png')
TradingCardRegistry['PKGR_BRUNO_GOLD'] = buildGoldCard('PKGR_BRUNO',
  'He is known to rest at the Ember Spa to recover from fights.')
TradingCardRegistry['PKGR_LORELEI_GOLD'] = buildGoldCard('PKGR_LORELEI',
  'When she needs to relax, she returns to her island villa.')
TradingCardRegistry['PKGR_AGATHA_GOLD'] = buildGoldCard('PKGR_AGATHA',
  'She once had an exciting fight with a professor named Oak.')
TradingCardRegistry['PKGR_LANCE_GOLD'] = buildGoldCard('PKGR_LANCE',
  'He once took on Team Rocket.')
TradingCardRegistry['PKGR_BLUE_GOLD'] = buildGoldCard('PKGR_BLUE',
  'He was once the Kanto Champion for a few minutes.')
TradingCardRegistry['PKGR_GREEN_GOLD'] = buildGoldCard('PKGR_GREEN',
  'She has a personal vendetta with Team Rocket.')
TradingCardRegistry['PKGR_YELLOW_GOLD'] = buildGoldCard('PKGR_YELLOW',
  'Her Pikachu is cute!')
TradingCardRegistry['PKGR_TRACE_GOLD'] = buildGoldCard('PKGR_TRACE',
  'He was inspired by Blue to become a Pokémon trainer.')
TradingCardRegistry['PKGR_RED_GOLD'] = buildGoldCard('PKGR_RED',
  'He is the Pokémon champion of Kanto.')
TradingCardRegistry['PKGR_FALKNER_GOLD'] = buildGoldCard('PKGR_FALKNER',
  'His father was gym leader before him.')
TradingCardRegistry['PKGR_BUGSY_GOLD'] = buildGoldCard('PKGR_BUGSY',
  'He knows everything about Bug-type Pokémon.')
TradingCardRegistry['PKGR_WHITNEY_GOLD'] = buildGoldCard('PKGR_WHITNEY',
  'Her friends say she is a sore loser.',
  '/images/sprites/trading/whitney-gold.png')
TradingCardRegistry['PKGR_MORTY_GOLD'] = buildGoldCard('PKGR_MORTY',
  'He spends more time with ghosts than with friends.',
  '/images/sprites/trading/morty-gold.png')
TradingCardRegistry['PKGR_CHUCK_GOLD'] = buildGoldCard('PKGR_CHUCK',
  'He has trained Brawly from the Hoenn region.')
TradingCardRegistry['PKGR_JASMINE_GOLD'] = buildGoldCard('PKGR_JASMINE',
  "She is responsible for Olivine's grand lighthouse.")
TradingCardRegistry['PKGR_PRYCE_GOLD'] = buildGoldCard('PKGR_PRYCE',
  "Rumors suggest he once worked for Team Rocket.")
TradingCardRegistry['PKGR_CLAIR_GOLD'] = buildGoldCard('PKGR_CLAIR',
  "She was a student of the champion, Lance.",
  '/images/sprites/trading/clair-gold.png',
)
TradingCardRegistry['PKGR_KAREN_GOLD'] = buildGoldCard('PKGR_KAREN',
  "Her Houndoom has the ability to Mega Evolve.")
TradingCardRegistry['PKGR_WILL_GOLD'] = buildGoldCard('PKGR_WILL',
  "At sunset he walks with his Slowbro along the coast.")
TradingCardRegistry['PKGR_GOLD_GOLD'] = buildGoldCard('PKGR_GOLD',
  "He is a famed athlete in Pokéthalon.",
  '/images/sprites/trading/gold-gold.png')
TradingCardRegistry['PKGR_SILVER_GOLD'] = buildGoldCard('PKGR_SILVER',
  "Rumors say his dad is Giovanni.",
  '/images/sprites/trading/silver-gold.png')
TradingCardRegistry['PKGR_CRYSTAL_GOLD'] = buildGoldCard('PKGR_CRYSTAL',
  "She previously worked at an orphanage.",
  '/images/sprites/trading/crystal-gold.png')
TradingCardRegistry['PKGR_EUSINE_GOLD'] = buildGoldCard('PKGR_EUSINE',
  "He is really into Suicune.")
TradingCardRegistry['PKGR_JOEY_GOLD'] = buildGoldCard('PKGR_JOEY',
  "His Rattata are in the top percentage of Rattata.")
TradingCardRegistry['PKGR_ROXANNE_GOLD'] = buildGoldCard('PKGR_ROXANNE',
  "She teaches schoolchildren across Hoenn.",
  '/images/sprites/trading/roxanne-gold.png')
TradingCardRegistry['PKGR_BRAWLY_GOLD'] = buildGoldCard('PKGR_BRAWLY',
  "He has trained under the mentorship of Bruno.",
  '/images/sprites/trading/brawly-gold.png')
TradingCardRegistry['PKGR_WATTSON_GOLD'] = buildGoldCard('PKGR_WATTSON',
  "His electronics projects have occasionally led to problems.",
  '/images/sprites/trading/wattson-gold.png')
TradingCardRegistry['PKGR_FLANNERY_GOLD'] = buildGoldCard('PKGR_FLANNERY',
  "She cools off in Lavaridge's hot springs.",
  '/images/sprites/trading/flannery-gold.png')
TradingCardRegistry['PKGR_NORMAN_GOLD'] = buildGoldCard('PKGR_NORMAN',
  "His son, Ruby, is also a famed trainer.",
  '/images/sprites/trading/norman-gold.png')
TradingCardRegistry['PKGR_WINONA_GOLD'] = buildGoldCard('PKGR_WINONA',
  "She has the opposite of a fear of heights.",
  '/images/sprites/trading/winona-gold.png')
TradingCardRegistry['PKGR_TATE_GOLD'] = buildGoldCard('PKGR_TATE',
  "One time they traveled to space.",
  '/images/sprites/trading/tatelisa-gold.png')
TradingCardRegistry['PKGR_WALLACE_GOLD'] = buildGoldCard('PKGR_WALLACE',
  undefined, 
  '/images/sprites/trading/wallace-gold.png'
)
TradingCardRegistry['PKGR_JUAN_GOLD'] = buildGoldCard('PKGR_JUAN')
TradingCardRegistry['PKGR_WALLY_GOLD'] = buildGoldCard('PKGR_WALLY')
TradingCardRegistry['PKGR_RUBY_GOLD'] = buildGoldCard('PKGR_RUBY')
TradingCardRegistry['PKGR_SAPPHIRE_GOLD'] = buildGoldCard('PKGR_SAPPHIRE')
TradingCardRegistry['PKGR_EMERALD_GOLD'] = buildGoldCard('PKGR_EMERALD')
TradingCardRegistry['PKGR_SIDNEY_GOLD'] = buildGoldCard('PKGR_SIDNEY')
TradingCardRegistry['PKGR_PHOEBE_GOLD'] = buildGoldCard('PKGR_PHOEBE')
TradingCardRegistry['PKGR_GLACIA_GOLD'] = buildGoldCard('PKGR_GLACIA')
TradingCardRegistry['PKGR_DRAKE_GOLD'] = buildGoldCard('PKGR_DRAKE',
  undefined,
  '/images/sprites/trading/drake-gold.png'
)
TradingCardRegistry['PKGR_STEVEN_GOLD'] = buildGoldCard('PKGR_STEVEN',
  undefined,
  '/images/sprites/trading/steven-gold.png'
)
TradingCardRegistry['PKGR_TABITHA_GOLD'] = buildGoldCard('PKGR_TABITHA')
TradingCardRegistry['PKGR_COURTNEY_GOLD'] = buildGoldCard('PKGR_COURTNEY')
TradingCardRegistry['PKGR_MAXIE_GOLD'] = buildGoldCard('PKGR_MAXIE')
TradingCardRegistry['PKGR_MATT_GOLD'] = buildGoldCard('PKGR_MATT')
TradingCardRegistry['PKGR_SHELLY_GOLD'] = buildGoldCard('PKGR_SHELLY')
TradingCardRegistry['PKGR_ARCHIE_GOLD'] = buildGoldCard('PKGR_ARCHIE')
TradingCardRegistry['PKGR_ZINNIA_GOLD'] = buildGoldCard('PKGR_ZINNIA',
  undefined,
  '/images/sprites/trading/zinnia-gold.png'
)
TradingCardRegistry['PKGR_GABBYTY_GOLD'] = buildGoldCard('PKGR_GABBYTY')
TradingCardRegistry['PKGR_GRETA_GOLD'] = buildGoldCard('PKGR_GRETA')
TradingCardRegistry['PKGR_TUCKER_GOLD'] = buildGoldCard('PKGR_TUCKER')
TradingCardRegistry['PKGR_NOLAND_GOLD'] = buildGoldCard('PKGR_NOLAND')
TradingCardRegistry['PKGR_SPENSER_GOLD'] = buildGoldCard('PKGR_SPENSER')
TradingCardRegistry['PKGR_LUCY_GOLD'] = buildGoldCard('PKGR_LUCY')
TradingCardRegistry['PKGR_BRANDON_GOLD'] = buildGoldCard('PKGR_BRANDON')
TradingCardRegistry['PKGR_ANABEL_GOLD'] = buildGoldCard('PKGR_ANABEL',
  undefined,
  '/images/sprites/trading/anabel-gold.png'
)
TradingCardRegistry['PKGR_ROARK_GOLD'] = buildGoldCard('PKGR_ROARK')
TradingCardRegistry['PKGR_GARDENIA_GOLD'] = buildGoldCard('PKGR_GARDENIA')
TradingCardRegistry['PKGR_MAYLENE_GOLD'] = buildGoldCard('PKGR_MAYLENE')
TradingCardRegistry['PKGR_CRASHERWAKE_GOLD'] = buildGoldCard('PKGR_CRASHERWAKE')
TradingCardRegistry['PKGR_FANTINA_GOLD'] = buildGoldCard('PKGR_FANTINA')
TradingCardRegistry['PKGR_BYRON_GOLD'] = buildGoldCard('PKGR_BYRON')
TradingCardRegistry['PKGR_CANDICE_GOLD'] = buildGoldCard('PKGR_CANDICE')
TradingCardRegistry['PKGR_VOLKNER_GOLD'] = buildGoldCard('PKGR_VOLKNER')
TradingCardRegistry['PKGR_AARON_GOLD'] = buildGoldCard('PKGR_AARON')
TradingCardRegistry['PKGR_BERTHA_GOLD'] = buildGoldCard('PKGR_BERTHA')
TradingCardRegistry['PKGR_FLINT_GOLD'] = buildGoldCard('PKGR_FLINT')
TradingCardRegistry['PKGR_LUCIAN_GOLD'] = buildGoldCard('PKGR_LUCIAN')
TradingCardRegistry['PKGR_CYNTHIA_GOLD'] = buildGoldCard('PKGR_CYNTHIA',
  undefined,
  '/images/sprites/trading/cynthia-gold.png'
)
TradingCardRegistry['PKGR_ARGENTA_GOLD'] = buildGoldCard('PKGR_ARGENTA')
TradingCardRegistry['PKGR_DAHLIA_GOLD'] = buildGoldCard('PKGR_DAHLIA')
TradingCardRegistry['PKGR_DARACH_GOLD'] = buildGoldCard('PKGR_DARACH')
TradingCardRegistry['PKGR_PALMER_GOLD'] = buildGoldCard('PKGR_PALMER')
TradingCardRegistry['PKGR_THORTON_GOLD'] = buildGoldCard('PKGR_THORTON')
TradingCardRegistry['PKGR_LOOKER_GOLD'] = buildGoldCard('PKGR_LOOKER')
TradingCardRegistry['PKGR_DIAMOND_GOLD'] = buildGoldCard('PKGR_DIAMOND')
TradingCardRegistry['PKGR_PEARL_GOLD'] = buildGoldCard('PKGR_PEARL')
TradingCardRegistry['PKGR_PLATINUM_GOLD'] = buildGoldCard('PKGR_PLATINUM')
TradingCardRegistry['PKGR_CHERYL_GOLD'] = buildGoldCard('PKGR_CHERYL')
TradingCardRegistry['PKGR_RILEY_GOLD'] = buildGoldCard('PKGR_RILEY')
TradingCardRegistry['PKGR_BUCK_GOLD'] = buildGoldCard('PKGR_BUCK')
TradingCardRegistry['PKGR_MIRA_GOLD'] = buildGoldCard('PKGR_MIRA')
TradingCardRegistry['PKGR_MARLEY_GOLD'] = buildGoldCard('PKGR_MARLEY')
TradingCardRegistry['PKGR_MARS_GOLD'] = buildGoldCard('PKGR_MARS')
TradingCardRegistry['PKGR_JUPITER_GOLD'] = buildGoldCard('PKGR_JUPITER')
TradingCardRegistry['PKGR_SATURN_GOLD'] = buildGoldCard('PKGR_SATURN')
TradingCardRegistry['PKGR_CYRUS_GOLD'] = buildGoldCard('PKGR_CYRUS',
  undefined,
  '/images/sprites/trading/cyrus-gold.png'
)
TradingCardRegistry['PKGR_CILAN_GOLD'] = buildGoldCard('PKGR_CILAN',
  undefined,
  '/images/sprites/trading/cilan-gold.png'
)
TradingCardRegistry['PKGR_CHILI_GOLD'] = buildGoldCard('PKGR_CHILI',
  undefined,
  '/images/sprites/trading/chili-gold.png'
)
TradingCardRegistry['PKGR_CRESS_GOLD'] = buildGoldCard('PKGR_CRESS',
  undefined,
  '/images/sprites/trading/cress-gold.png'
)
TradingCardRegistry['PKGR_LENORA_GOLD'] = buildGoldCard('PKGR_LENORA')
TradingCardRegistry['PKGR_BURGH_GOLD'] = buildGoldCard('PKGR_BURGH',
  undefined,
  '/images/sprites/trading/burgh-gold.png'
)
TradingCardRegistry['PKGR_ELESA_GOLD'] = buildGoldCard('PKGR_ELESA',
  undefined,
  '/images/sprites/trading/elesa-gold.png'
)
TradingCardRegistry['PKGR_CLAY_GOLD'] = buildGoldCard('PKGR_CLAY')
TradingCardRegistry['PKGR_SKYLA_GOLD'] = buildGoldCard('PKGR_SKYLA',
  undefined,
  '/images/sprites/trading/skyla-gold.png'
)
TradingCardRegistry['PKGR_BRYCEN_GOLD'] = buildGoldCard('PKGR_BRYCEN',
  undefined,
  '/images/sprites/trading/brycen-gold.png'
)
TradingCardRegistry['PKGR_DRAYDEN_GOLD'] = buildGoldCard('PKGR_DRAYDEN')
TradingCardRegistry['PKGR_IRIS_GOLD'] = buildGoldCard('PKGR_IRIS',
  undefined,
  '/images/sprites/trading/iris-gold.png'
)
TradingCardRegistry['PKGR_CHEREN_GOLD'] = buildGoldCard('PKGR_CHEREN',
  undefined,
  '/images/sprites/trading/cheren-gold.png'
)
TradingCardRegistry['PKGR_ROXIE_GOLD'] = buildGoldCard('PKGR_ROXIE',
  undefined,
  '/images/sprites/trading/roxie-gold.png'
)
TradingCardRegistry['PKGR_MARLON_GOLD'] = buildGoldCard('PKGR_MARLON')
TradingCardRegistry['PKGR_SHAUNTAL_GOLD'] = buildGoldCard('PKGR_SHAUNTAL',
  undefined,
  '/images/sprites/trading/shauntal-gold.png'
)
TradingCardRegistry['PKGR_MARSHAL_GOLD'] = buildGoldCard('PKGR_MARSHAL')
TradingCardRegistry['PKGR_GRIMSLEY_GOLD'] = buildGoldCard('PKGR_GRIMSLEY',
  undefined,
  '/images/sprites/trading/grimsley-gold.png'
)
TradingCardRegistry['PKGR_ALDER_GOLD'] = buildGoldCard('PKGR_ALDER',
  undefined,
  '/images/sprites/trading/alder-gold.png'
)
TradingCardRegistry['PKGR_BLACK_GOLD'] = buildGoldCard('PKGR_BLACK',
  undefined,
  '/images/sprites/trading/black-gold.png'
)
TradingCardRegistry['PKGR_WHITE_GOLD'] = buildGoldCard('PKGR_WHITE',
  undefined,
  '/images/sprites/trading/white-gold.png'
)
TradingCardRegistry['PKGR_BLAKE_GOLD'] = buildGoldCard('PKGR_BLAKE',
  undefined,
  '/images/sprites/trading/blake-gold.png'
)
TradingCardRegistry['PKGR_WHITLEY_GOLD'] = buildGoldCard('PKGR_WHITLEY',
  undefined,
  '/images/sprites/trading/whitley-gold.png'
)
TradingCardRegistry['PKGR_N_GOLD'] = buildGoldCard('PKGR_N',
  undefined,
  '/images/sprites/trading/n-gold.png'
)
TradingCardRegistry['PKGR_GHETSIS_GOLD'] = buildGoldCard('PKGR_GHETSIS',
  undefined,
  '/images/sprites/trading/ghetsis-gold.png'
)
TradingCardRegistry['PKGR_COLRESS_GOLD'] = buildGoldCard('PKGR_COLRESS',
  undefined,
  '/images/sprites/trading/colress-gold.png'
)
TradingCardRegistry['PKGR_HUGH_GOLD'] = buildGoldCard('PKGR_HUGH',
  undefined,
  '/images/sprites/trading/hugh-gold.png'
)
TradingCardRegistry['PKGR_BIANCA_GOLD'] = buildGoldCard('PKGR_BIANCA',
  undefined,
  '/images/sprites/trading/bianca-gold.png'
)
TradingCardRegistry['PKGR_INGO_GOLD'] = buildGoldCard('PKGR_INGO',
  undefined,
  '/images/sprites/trading/ingo-gold.png'
)
TradingCardRegistry['PKGR_EMMET_GOLD'] = buildGoldCard('PKGR_EMMET',
  undefined,
  '/images/sprites/trading/emmet-gold.png'
)
TradingCardRegistry['PKGR_ZINZOLIN_GOLD'] = buildGoldCard('PKGR_ZINZOLIN')
TradingCardRegistry['PKGR_VIOLA_GOLD'] = buildGoldCard('PKGR_VIOLA',
  undefined,
  '/images/sprites/trading/viola-gold.png'
)
TradingCardRegistry['PKGR_GRANT_GOLD'] = buildGoldCard('PKGR_GRANT')
TradingCardRegistry['PKGR_KORRINA_GOLD'] = buildGoldCard('PKGR_KORRINA', undefined,
  '/images/sprites/trading/korrina-gold.png'
)
TradingCardRegistry['PKGR_RAMOS_GOLD'] = buildGoldCard('PKGR_RAMOS')
TradingCardRegistry['PKGR_CLEMONT_GOLD'] = buildGoldCard('PKGR_CLEMONT')
TradingCardRegistry['PKGR_VALERIE_GOLD'] = buildGoldCard('PKGR_VALERIE')
TradingCardRegistry['PKGR_OLYMPIA_GOLD'] = buildGoldCard('PKGR_OLYMPIA')
TradingCardRegistry['PKGR_WULFRIC_GOLD'] = buildGoldCard('PKGR_WULFRIC')
TradingCardRegistry['PKGR_MALVA_GOLD'] = buildGoldCard('PKGR_MALVA')
TradingCardRegistry['PKGR_SIEBOLD_GOLD'] = buildGoldCard('PKGR_SIEBOLD',
  undefined,
  '/images/sprites/trading/siebold-gold.png'
)
TradingCardRegistry['PKGR_WIKSTROM_GOLD'] = buildGoldCard('PKGR_WIKSTROM')
TradingCardRegistry['PKGR_DRASNA_GOLD'] = buildGoldCard('PKGR_DRASNA')
TradingCardRegistry['PKGR_DIANTHA_GOLD'] = buildGoldCard('PKGR_DIANTHA',
  undefined,
  '/images/sprites/trading/diantha-gold.png'
)
TradingCardRegistry['PKGR_SHAUNA_GOLD'] = buildGoldCard('PKGR_SHAUNA',
  undefined,
  '/images/sprites/trading/shauna-gold.png'
)
TradingCardRegistry['PKGR_TIERNO_GOLD'] = buildGoldCard('PKGR_TIERNO')
TradingCardRegistry['PKGR_TREVOR_GOLD'] = buildGoldCard('PKGR_TREVOR')
TradingCardRegistry['PKGR_LYSANDRE_GOLD'] = buildGoldCard('PKGR_LYSANDRE',
  undefined,
  '/images/sprites/trading/lysandre-gold.png'
)
TradingCardRegistry['PKGR_ALIANA_GOLD'] = buildGoldCard('PKGR_ALIANA')
TradingCardRegistry['PKGR_BRYONY_GOLD'] = buildGoldCard('PKGR_BRYONY')
TradingCardRegistry['PKGR_CELOSIA_GOLD'] = buildGoldCard('PKGR_CELOSIA')
TradingCardRegistry['PKGR_XEROSIC_GOLD'] = buildGoldCard('PKGR_XEROSIC')
TradingCardRegistry['PKGR_MABLE_GOLD'] = buildGoldCard('PKGR_MABLE')
TradingCardRegistry['PKGR_EMMA_GOLD'] = buildGoldCard('PKGR_EMMA')
TradingCardRegistry['PKGR_AZ_GOLD'] = buildGoldCard('PKGR_AZ')
TradingCardRegistry['PKGR_X_GOLD'] = buildGoldCard('PKGR_X',
  undefined,
  '/images/sprites/trading/x-gold.png'
)
TradingCardRegistry['PKGR_Y_GOLD'] = buildGoldCard('PKGR_Y',
  undefined,
  '/images/sprites/trading/y-gold.png'
)
TradingCardRegistry['PKGR_SYCAMORE_GOLD'] = buildGoldCard('PKGR_SYCAMORE',
  undefined,
  '/images/sprites/trading/sycamore-gold.png'
)
TradingCardRegistry['PKGR_ILIMA_GOLD'] = buildGoldCard('PKGR_ILIMA',
  undefined,
  '/images/sprites/trading/ilima-gold.png'
)
TradingCardRegistry['PKGR_LANA_GOLD'] = buildGoldCard('PKGR_LANA',
  undefined,
  '/images/sprites/trading/lana-gold.png'
)
TradingCardRegistry['PKGR_KIAWE_GOLD'] = buildGoldCard('PKGR_KIAWE',
  undefined,
  '/images/sprites/trading/kiawe-gold.png'
)
TradingCardRegistry['PKGR_MALLOW_GOLD'] = buildGoldCard('PKGR_MALLOW',
  undefined,
  '/images/sprites/trading/mallow-gold.png'
)
TradingCardRegistry['PKGR_SOPHOCLES_GOLD'] = buildGoldCard('PKGR_SOPHOCLES',
  undefined,
  '/images/sprites/trading/sophocles-gold.png'
)
TradingCardRegistry['PKGR_ACEROLA_GOLD'] = buildGoldCard('PKGR_ACEROLA',
  undefined,
  '/images/sprites/trading/acerola-gold.png'
)
TradingCardRegistry['PKGR_MINA_GOLD'] = buildGoldCard('PKGR_MINA',
  undefined,
  '/images/sprites/trading/mina-gold.png'
)
TradingCardRegistry['PKGR_HALA_GOLD'] = buildGoldCard('PKGR_HALA',
  undefined,
  '/images/sprites/trading/hala-gold.png'
)
TradingCardRegistry['PKGR_OLIVIA_GOLD'] = buildGoldCard('PKGR_OLIVIA',
  undefined,
  '/images/sprites/trading/olivia-gold.png'
)
TradingCardRegistry['PKGR_NANU_GOLD'] = buildGoldCard('PKGR_NANU',
  undefined,
  '/images/sprites/trading/nanu-gold.png'
)
TradingCardRegistry['PKGR_HAPU_GOLD'] = buildGoldCard('PKGR_HAPU')
TradingCardRegistry['PKGR_KAHILI_GOLD'] = buildGoldCard('PKGR_KAHILI')
TradingCardRegistry['PKGR_SINA_GOLD'] = buildGoldCard('PKGR_SINA')
TradingCardRegistry['PKGR_DEXIO_GOLD'] = buildGoldCard('PKGR_DEXIO')
TradingCardRegistry['PKGR_TRISTAN_GOLD'] = buildGoldCard('PKGR_TRISTAN')
TradingCardRegistry['PKGR_GUZMA_GOLD'] = buildGoldCard('PKGR_GUZMA',
  undefined,
  '/images/sprites/trading/guzma-gold.png'
)
TradingCardRegistry['PKGR_PLUMERIA_GOLD'] = buildGoldCard('PKGR_PLUMERIA')
TradingCardRegistry['PKGR_FABA_GOLD'] = buildGoldCard('PKGR_FABA')
TradingCardRegistry['PKGR_LUSAMINE_GOLD'] = buildGoldCard('PKGR_LUSAMINE',
  undefined,
  '/images/sprites/trading/lusamine-gold.png'
)
TradingCardRegistry['PKGR_RYUKI_GOLD'] = buildGoldCard('PKGR_RYUKI')
TradingCardRegistry['PKGR_MOLAYNE_GOLD'] = buildGoldCard('PKGR_MOLAYNE')
TradingCardRegistry['PKGR_SUN_GOLD'] = buildGoldCard('PKGR_SUN',
  undefined,
  '/images/sprites/trading/sun-gold.png'
)
TradingCardRegistry['PKGR_MOON_GOLD'] = buildGoldCard('PKGR_MOON',
  undefined,
  '/images/sprites/trading/moon-gold.png'
)
TradingCardRegistry['PKGR_KUKUI_GOLD'] = buildGoldCard('PKGR_KUKUI',
  undefined,
  '/images/sprites/trading/kukui-gold.png'
)
TradingCardRegistry['PKGR_HAU_GOLD'] = buildGoldCard('PKGR_HAU',
  undefined,
  '/images/sprites/trading/hau-gold.png'
)
TradingCardRegistry['PKGR_GLADION_GOLD'] = buildGoldCard('PKGR_GLADION',
  undefined,
  '/images/sprites/trading/gladion-gold.png'
)
TradingCardRegistry['PKGR_MILO_GOLD'] = buildGoldCard('PKGR_MILO',
  undefined,
  '/images/sprites/trading/milo-gold.png'
)
TradingCardRegistry['PKGR_NESSA_GOLD'] = buildGoldCard('PKGR_NESSA',
  undefined,
  '/images/sprites/trading/nessa-gold.png'
)
TradingCardRegistry['PKGR_KABU_GOLD'] = buildGoldCard('PKGR_KABU',
  undefined,
  '/images/sprites/trading/kabu-gold.png'
)
TradingCardRegistry['PKGR_BEA_GOLD'] = buildGoldCard('PKGR_BEA',
  undefined,
  '/images/sprites/trading/bea-gold.png'
)
TradingCardRegistry['PKGR_ALLISTER_GOLD'] = buildGoldCard('PKGR_ALLISTER',
  undefined,
  '/images/sprites/trading/allister-gold.png'
)
TradingCardRegistry['PKGR_OPAL_GOLD'] = buildGoldCard('PKGR_OPAL',
  undefined,
  '/images/sprites/trading/opal-gold.png'
)
TradingCardRegistry['PKGR_GORDIE_GOLD'] = buildGoldCard('PKGR_GORDIE',
  undefined,
  '/images/sprites/trading/gordie-gold.png'
)
TradingCardRegistry['PKGR_MELONY_GOLD'] = buildGoldCard('PKGR_MELONY',
  undefined,
  '/images/sprites/trading/melony-gold.png'
)
TradingCardRegistry['PKGR_PIERS_GOLD'] = buildGoldCard('PKGR_PIERS',
  undefined,
  '/images/sprites/trading/piers-gold.png'
)
TradingCardRegistry['PKGR_RAIHAN_GOLD'] = buildGoldCard('PKGR_RAIHAN',
  undefined,
  '/images/sprites/trading/raihan-gold.png'
)
TradingCardRegistry['PKGR_HOP_GOLD'] = buildGoldCard('PKGR_HOP',
  undefined,
  '/images/sprites/trading/hop-gold.png'
)
TradingCardRegistry['PKGR_LEON_GOLD'] = buildGoldCard('PKGR_LEON',
  undefined,
  '/images/sprites/trading/leon-gold.png'
)
TradingCardRegistry['PKGR_CHAIRMAN_ROSE_GOLD'] = buildGoldCard('PKGR_CHAIRMAN_ROSE',
  undefined,
  '/images/sprites/trading/rose-gold.png'
)
TradingCardRegistry['PKGR_OLEANA_GOLD'] = buildGoldCard('PKGR_OLEANA')
TradingCardRegistry['PKGR_MARNIE_GOLD'] = buildGoldCard('PKGR_MARNIE',
  undefined,
  '/images/sprites/trading/marnie-gold.png'
)
TradingCardRegistry['PKGR_KLARA_GOLD'] = buildGoldCard('PKGR_KLARA',
  undefined,
  '/images/sprites/trading/klara-gold.png'
)
TradingCardRegistry['PKGR_AVERY_GOLD'] = buildGoldCard('PKGR_AVERY',
  undefined,
  '/images/sprites/trading/avery-gold.png'
)
TradingCardRegistry['PKGR_MUSTARD_GOLD'] = buildGoldCard('PKGR_MUSTARD',
  undefined,
  '/images/sprites/trading/mustard-gold.png'
)
TradingCardRegistry['PKGR_PEONY_GOLD'] = buildGoldCard('PKGR_PEONY',
  undefined,
  '/images/sprites/trading/peony-gold.png'
)
TradingCardRegistry['PKGR_BEDE_GOLD'] = buildGoldCard('PKGR_BEDE',
  undefined,
  '/images/sprites/trading/bede-gold.png'
)
TradingCardRegistry['PKGR_SWORD_GOLD'] = buildGoldCard('PKGR_SWORD',
  undefined,
  '/images/sprites/trading/sword-gold.png'
)
TradingCardRegistry['PKGR_SHIELD_GOLD'] = buildGoldCard('PKGR_SHIELD',
  undefined,
  '/images/sprites/trading/shield-gold.png'
)
TradingCardRegistry['PKGR_SORDWARD_GOLD'] = buildGoldCard('PKGR_SORDWARD')
TradingCardRegistry['PKGR_SHIELDBERT_GOLD'] = buildGoldCard('PKGR_SHIELDBERT')
TradingCardRegistry['PKGR_GIACOMO_GOLD'] = buildGoldCard('PKGR_GIACOMO')
TradingCardRegistry['PKGR_MELA_GOLD'] = buildGoldCard('PKGR_MELA')
TradingCardRegistry['PKGR_ATTICUS_GOLD'] = buildGoldCard('PKGR_ATTICUS')
TradingCardRegistry['PKGR_ORTEGA_GOLD'] = buildGoldCard('PKGR_ORTEGA')
TradingCardRegistry['PKGR_ERI_GOLD'] = buildGoldCard('PKGR_ERI')
TradingCardRegistry['PKGR_PENNY_GOLD'] = buildGoldCard('PKGR_PENNY',
  undefined,
  '/images/sprites/trading/penny-gold.png'
)
TradingCardRegistry['PKGR_ARVEN_GOLD'] = buildGoldCard('PKGR_ARVEN',
  undefined,
  '/images/sprites/trading/arven-gold.png'
)
TradingCardRegistry['PKGR_NEMONA_GOLD'] = buildGoldCard('PKGR_NEMONA',
  undefined,
  '/images/sprites/trading/nemona-gold.png'
)
TradingCardRegistry['PKGR_KATY_GOLD'] = buildGoldCard('PKGR_KATY',
  undefined,
  '/images/sprites/trading/katy-gold.png'
)
TradingCardRegistry['PKGR_BRASSIUS_GOLD'] = buildGoldCard('PKGR_BRASSIUS')
TradingCardRegistry['PKGR_IONO_GOLD'] = buildGoldCard('PKGR_IONO',
  undefined,
  '/images/sprites/trading/iono-gold.png'
)
TradingCardRegistry['PKGR_KOFU_GOLD'] = buildGoldCard('PKGR_KOFU')
TradingCardRegistry['PKGR_LARRY_GOLD'] = buildGoldCard('PKGR_LARRY',
  undefined,
  '/images/sprites/trading/larry-gold.png'
)
TradingCardRegistry['PKGR_RYME_GOLD'] = buildGoldCard('PKGR_RYME',
  undefined,
  '/images/sprites/trading/ryme-gold.png'
)
TradingCardRegistry['PKGR_TULIP_GOLD'] = buildGoldCard('PKGR_TULIP')
TradingCardRegistry['PKGR_GRUSHA_GOLD'] = buildGoldCard('PKGR_GRUSHA',
  undefined,
  '/images/sprites/trading/grusha-gold.png'
)
TradingCardRegistry['PKGR_RIKA_GOLD'] = buildGoldCard('PKGR_RIKA',
  undefined,
  '/images/sprites/trading/rika-gold.png'
)
TradingCardRegistry['PKGR_POPPY_GOLD'] = buildGoldCard('PKGR_POPPY',
  undefined,
  '/images/sprites/trading/poppy-gold.png'
)
TradingCardRegistry['PKGR_HASSEL_GOLD'] = buildGoldCard('PKGR_HASSEL')
TradingCardRegistry['PKGR_GEETA_GOLD'] = buildGoldCard('PKGR_GEETA',
  undefined,
  '/images/sprites/trading/geeta-gold.png'
)
TradingCardRegistry['PKGR_AMARYS_GOLD'] = buildGoldCard('PKGR_AMARYS')
TradingCardRegistry['PKGR_CRISPIN_GOLD'] = buildGoldCard('PKGR_CRISPIN')
TradingCardRegistry['PKGR_DRAYTON_GOLD'] = buildGoldCard('PKGR_DRAYTON')
TradingCardRegistry['PKGR_LACEY_GOLD'] = buildGoldCard('PKGR_LACEY',
  undefined,
  '/images/sprites/trading/lacey-gold.png'
)
TradingCardRegistry['PKGR_KIERAN_GOLD'] = buildGoldCard('PKGR_KIERAN',
  undefined,
  '/images/sprites/trading/kieran-gold.png'
)
TradingCardRegistry['PKGR_CARMINE_GOLD'] = buildGoldCard('PKGR_CARMINE',
  undefined,
  '/images/sprites/trading/carmine-gold.png'
)
TradingCardRegistry['PKGR_CYRANO_GOLD'] = buildGoldCard('PKGR_CYRANO')
TradingCardRegistry['PKGR_CLAVELL_GOLD'] = buildGoldCard('PKGR_CLAVELL',
  undefined,
  '/images/sprites/trading/clavell-gold.png'
)
TradingCardRegistry['PKGR_SCARLET_GOLD'] = buildGoldCard('PKGR_SCARLET',
  undefined,
  '/images/sprites/trading/scarlet-gold.png'
)
TradingCardRegistry['PKGR_VIOLET_GOLD'] = buildGoldCard('PKGR_VIOLET',
  undefined,
  '/images/sprites/trading/violet-gold.png'
)
TradingCardRegistry['PKGR_ADAMAN_GOLD'] = buildGoldCard('PKGR_ADAMAN',
  undefined,
  '/images/sprites/trading/adaman-gold.png'
)
TradingCardRegistry['PKGR_MAI_GOLD'] = buildGoldCard('PKGR_MAI',
  undefined,
  '/images/sprites/trading/mai-gold.png'
)
TradingCardRegistry['PKGR_AREZU_GOLD'] = buildGoldCard('PKGR_AREZU')
TradingCardRegistry['PKGR_MELLI_GOLD'] = buildGoldCard('PKGR_MELLI')
TradingCardRegistry['PKGR_SABI_GOLD'] = buildGoldCard('PKGR_SABI')
TradingCardRegistry['PKGR_IRIDA_GOLD'] = buildGoldCard('PKGR_IRIDA',
  undefined,
  '/images/sprites/trading/irida-gold.png'
)
TradingCardRegistry['PKGR_LIAN_GOLD'] = buildGoldCard('PKGR_LIAN')
TradingCardRegistry['PKGR_GAERIC_GOLD'] = buildGoldCard('PKGR_GAERIC')
TradingCardRegistry['PKGR_AKARI_GOLD'] = buildGoldCard('PKGR_AKARI',
  undefined,
  '/images/sprites/trading/akari-gold.png'
)
TradingCardRegistry['PKGR_KAMADO_GOLD'] = buildGoldCard('PKGR_KAMADO')
TradingCardRegistry['PKGR_VOLO_GOLD'] = buildGoldCard('PKGR_VOLO',
  undefined,
  '/images/sprites/trading/volo-gold.png'
)
TradingCardRegistry['PKGR_ZACH_GOLD'] = buildGoldCard('PKGR_ZACH')
TradingCardRegistry['PKGR_YVON_GOLD'] = buildGoldCard('PKGR_YVON')
TradingCardRegistry['PKGR_XAVI_GOLD'] = buildGoldCard('PKGR_XAVI')
TradingCardRegistry['PKGR_RINTARO_GOLD'] = buildGoldCard('PKGR_RINTARO')
TradingCardRegistry['PKGR_VINNIE_GOLD'] = buildGoldCard('PKGR_VINNIE')
TradingCardRegistry['PKGR_TARRAGON_GOLD'] = buildGoldCard('PKGR_TARRAGON')
TradingCardRegistry['PKGR_CANARI_GOLD'] = buildGoldCard('PKGR_CANARI')
TradingCardRegistry['PKGR_GWYNN_GOLD'] = buildGoldCard('PKGR_GWYNN')
TradingCardRegistry['PKGR_IVOR_GOLD'] = buildGoldCard('PKGR_IVOR')
TradingCardRegistry['PKGR_PHILIPPE_GOLD'] = buildGoldCard('PKGR_PHILIPPE')
TradingCardRegistry['PKGR_CORBEAU_GOLD'] = buildGoldCard('PKGR_CORBEAU')
TradingCardRegistry['PKGR_LEBANNE_GOLD'] = buildGoldCard('PKGR_LEBANNE')
TradingCardRegistry['PKGR_JACINTHE_GOLD'] = buildGoldCard('PKGR_JACINTHE')



export const TrainerTrades: Partial<Record<string, PokemonId>> = {
  brock: Pokemon(P.Geodude, {variant: 1}, [], [], ['A']),
  misty: Pokemon(P.Psyduck, {variant: 1}, [], [], ['B']),
  ltsurge: Pokemon(P.Voltorb, {variant: 1}, [], [], ['C']),
  erika: Pokemon(P.Oddish, {variant: 1}, [], [], ['D']),
  sabrina: Pokemon(P.Abra, {variant: 1}, [], [], ['E']),
  koga: Pokemon(P.Grimer, {variant: 1}, [], [], ['F']),
  blaine: Pokemon(P.Ponyta, {variant: 1}, [], [], ['G']),
  giovanni: Pokemon(P.Rhydon, {variant: 1}, [], [], ['H']),
  falkner: Pokemon(P.Pidgeotto, {variant: 1}, [], [], ['I']),
  bugsy: Pokemon(P.Scyther, {variant: 1}, [], [], ['J']),
  whitney: Pokemon(P.Miltank, {variant: 1}, [], [], ['K']),
  morty: Pokemon(P.Haunter, {variant: 1}, [], [], ['L']),
  chuck: Pokemon(P.Poliwhirl, {variant: 1}, [], [], ['M']),
  jasmine: Pokemon(P.Onix, {variant: 1}, [], [], ['N']),
  pryce: Pokemon(P.Swinub, {variant: 1}, [], [], ['O']),
  clair: Pokemon(P.Dratini, {variant: 1}, [], [], ['P']),
  roxanne: Pokemon(P.Nosepass, {variant: 1}, [], [], ['Q']),
  brawly: Pokemon(P.Makuhita, {variant: 1}, [], [], ['R']),
  wattson: Pokemon(P.Electrike, {variant: 1}, [], [], ['S']),
  flannery: Pokemon(P.Numel, {variant: 1}, [], [], ['T']),
  norman: Pokemon(P.Slakoth, {variant: 1}, [], [], ['U']),
  winona: Pokemon(P.Taillow, {variant: 1}, [], [], ['V']),
  tate: Pokemon(P.Ralts, {variant: 1}, [], [], ['W']),
  juan: Pokemon(P.Feebas, {variant: 1}, [], [], ['X']),
  roark: Pokemon(P.Cranidos, {variant: 1}, [], [], ['a']),
  gardenia: Pokemon(P.Cherubi, {variant: 1}, [], [], ['b']),
  maylene: Pokemon(P.Meditite, {variant: 1}, [], [], ['c']),
  crasherwake: Pokemon(P.Buizel, {variant: 1}, [], [], ['d']),
  fatina: Pokemon(P.Drifloon, {variant: 1}, [], [], ['e']),
  byron: Pokemon(P.Shieldon, {variant: 1}, [], [], ['f']),
  candice: Pokemon(P.Snover, {variant: 1}, [], [], ['g']),
  volkner: Pokemon(P.Shinx, {variant: 1}, [], [], ['h']),
  cilan: Pokemon(P.Pansage, {variant: 1}, [], [], ['i']),
  chili: Pokemon(P.Pansear, {variant: 1}, [], [], ['j']),
  cress: Pokemon(P.Panpour, {variant: 1}, [], [], ['k']),
  lenora: Pokemon(P.Patrat, {variant: 1}, [], [], ['l']),
  burgh: Pokemon(P.Sewaddle, {variant: 1}, [], [], ['m']),
  elesa: Pokemon(P.Blitzle, {variant: 1}, [], [], ['n']),
  clay: Pokemon(P.Drilbur, {variant: 1}, [], [], ['o']),
  skyla: Pokemon(P.Pidove, {variant: 1}, [], [], ['p']),
  brycen: Pokemon(P.Cubchoo, {variant: 1}, [], [], ['q']),
  drayden: Pokemon(P.Axew, {variant: 1}, [], [], ['r']),
  iris: Pokemon(P.Axew, {variant: 1}, [], [], ['s']),
  cheren: Pokemon(P.Lillipup, {variant: 1}, [], [], ['t']),
  roxie: Pokemon(P.Koffing, {variant: 1}, [], [], ['u']),
  marlon: Pokemon(P.Tympole, {variant: 1}, [], [], ['v']),
  viola: Pokemon(P.Surskit, {variant: 1}, [], [], ['+']),
  grant: Pokemon(P.Amaura, {variant: 1}, [], [], ['-']),
  korrina: Pokemon(P.Riolu, {variant: 1}, [], [], ['/']),
  ramos: Pokemon(P.Skiddo, {variant: 1}, [], [], ['*']),
  clemont: Pokemon(P.Magnemite, {variant: 1}, [], [], ['=']),
  valerie: Pokemon(P.Spritzee, {variant: 1}, [], [], ['%']),
  olympia: Pokemon(P.Espurr, {variant: 1}, [], [], ['^']),
  wulfric: Pokemon(P.Snover, {variant: 1}, [], [], ['`']),
  ilima: Pokemon(P.Lillipup, {variant: 1}, [], [], [':']),
  mallow: Pokemon(P.Bounsweet, {variant: 1}, [], [], [';']),
  lana: Pokemon(P.Popplio, {variant: 1}, [], [], ['>']),
  kiawe: Pokemon(P.Litten, {variant: 1}, [], [], ['<']),
  sophocles: Pokemon(P.Geodude, {variant: 1,form:'alolan'}, [], [], ['_']),
  acerola: Pokemon(P.Sandygast, {variant: 1}, [], [], ['{']),
  mina: Pokemon(P.Morelull, {variant: 1}, [], [], ['}']),
  // katy: Pokemon(P.Combee, {variant: 1,gender:'female'}, [], [], ['v']),
  // brassius: Pokemon(P.Sunkern, {variant: 1}, [], [], ['v']),
  // iono: Pokemon(P.Magnemite, {variant: 1}, [], [], ['v']),
  // kofu: Pokemon(P.Veluza, {variant: 1}, [], [], ['v']),
  // larry: Pokemon(P.Dunsparce, {variant: 1}, [], [], ['v']),
  // ryme: Pokemon(P.Greavard, {variant: 1}, [], [], ['v']),
  // tulip: Pokemon(P.Flittle, {variant: 1}, [], [], ['v']),
  // grusha: Pokemon(P.Cetoddle, {variant: 1}, [], [], ['v']),
  // rika: Pokemon(P.Wooper, {variant: 1,form:'paldean'}, [], [], ['v']),
  // poppy: Pokemon(P.Tinkatink, {variant: 1}, [], [], ['v']),
  // hassel: Pokemon(P.Frigibax, {variant: 1}, [], [], ['v']),
  // geeta: Pokemon(P.Glimmet, {variant: 1}, [], [], ['v']),
  // penny: Pokemon(P.Eevee, {variant: 1}, [], [], ['v']),
  // arven: Pokemon(P.Skwovet, {variant: 1}, [], [], ['v']),
  // nemona: Pokemon(P.Tauros, {variant: 1,form:'combat_breed'}, [], [], ['v']),
  // crispin: Pokemon(P.Magby, {variant: 1}, [], [], ['v']),
  // amayrs: Pokemon(P.Skarmoy, {variant: 1}, [], [], ['v']),
  // lacey: Pokemon(P.Snubbull, {variant: 1}, [], [], ['v']),
  // drayton: Pokemon(P.Duraludon, {variant: 1}, [], [], ['v']),
  // kieran: Pokemon(P.Applin, {variant: 1}, [], [], ['v']),
}
