import { assert } from '@fleker/gents'
import { BadgeId } from "./pokemon/types";
import { Users } from "./server-types";
import * as P from './gen/type-pokemon'
import { Globe, getLocalTime, getMoonPhase, Location, isEclipse, isMeteorShower } from "./locations-list";
import { ITEMS, ItemId } from "./items-list";
import { Potw } from '../../shared/src/badge2'

export interface Event {
  /** Title of the event */
  title: string
  /** More about the event like how to trigger */
  description: string
  /** Multiplier for standard (non-raid) shiny encounters */
  shinyRate: number
  /** List of items that may be obtained from wild Pokémon at 20% rate */
  encounterHoldItems: ItemId[]
  /** Pokémon involved in this event. */
  frequentSpecies: BadgeId[]
  /** Other tangible benefits as a series of strings. */
  other?: string[]
  /** Function that returns true if it is active */
  isActive: (user: Users.Doc) => boolean
}

export const calculateNetWorth = (user: Users.Doc) => {
  if (!user) return -1
  const {items} = user
  let netWorth = 0
  for (const [item, count] of Object.entries(items)) {
    if (!count) {
      continue
    }
    if (ITEMS[item] && Number.isInteger(count!)) {
      const itemEntry = ITEMS[item]
      netWorth += itemEntry.sell * (count as number)
    }
  }
  netWorth += items.pokeball || 0 // Add Poké Balls though they sell for 0
  netWorth += items.raidpass || 0 // Add Raid Passes though they sell for 0
  return netWorth
}

export const Events = {
  'MOON_STONE': assert<Event>({
    title: 'Clefairy Dance',
    description: 'In the mountains there appear to be a group of Pokémon coming together.',
    encounterHoldItems: [],
    frequentSpecies: [P.Cleffa, P.Clefairy],
    other: [
      'Cleffa may appear in Poké Balls',
      'Clefable may appear in Ultra Balls',
      'Cleffa/Clefairy are guaranteed to hold Moon Stone',
    ],
    shinyRate: 1,
    isActive: () => {
      const date = new Date()
      const dow = date.getUTCDay()
      const hours = date.getUTCHours()
      /* Mondays 8PM - 12AM UTC only */
      return dow === 1 && hours >= 20
    }
  }),
  'FULL_MOON': assert<Event>({
    title: 'Full Moon',
    description: 'The moon is shining brightly overhead in all its lunar glory.',
    encounterHoldItems: [],
    frequentSpecies: [],
    other: [
      'Clefable may appear in Ultra Balls',
      'Ursaring is looking antsy',
    ],
    shinyRate: 1,
    isActive: () => {
      return getMoonPhase() === 'Full Moon'
    }
  }),
  'SOLAR_ECLIPSE': assert<Event>({
    title: 'Solar Eclipse',
    description: 'Step aside sun. The moon is in charge now.',
    encounterHoldItems: ['starpiece'],
    frequentSpecies: [P.Lunatone],
    other: [
      'Lycanroc may appear in Ultra Balls',
      'A legendary Pokémon may be found in the wild!',
      'A legendary Pokémon may be found in 5-Star Raids!',
    ],
    shinyRate: 1.1,
    isActive: (user) => {
      const {location} = user
      if (typeof user.location === 'string') {
        return isEclipse(Globe[location ?? 'US-MTV'])
      }
      return isEclipse(location as unknown as Location)
    }
  }),
  'METEOR_SHOWER': assert<Event>({
    title: 'Meteor Shower',
    description: 'Look up to the skies. Stars are shooting across in vivid colors.',
    encounterHoldItems: ['starpiece'],
    frequentSpecies: [P.Minior],
    other: [
      'A mythical Pokémon may be found in 5-Star Raids!'
    ],
    shinyRate: 1.1,
    isActive: (user) => {
      const {location} = user
      console.log('se.ia', user.location)
      if (typeof user.location === 'string') {
        return isMeteorShower(Globe[location ?? 'US-MTV'])
      }
      return isMeteorShower(location as unknown as Location)
    }
  }),
  'BUG_CATCHING': assert<Event>({
    title: 'Bug Catching Contest',
    description: 'Today is a good day to catch bugs at the National Park.',
    frequentSpecies: [P.Scyther, P.Pinsir, P.Yanma],
    other: [
      'Pokémon guaranteed to hold Tiny Mushroom in Sport Ball',
      'Forretress guaranteed to hold Big Mushroom in Sport Ball',
    ],
    encounterHoldItems: [],
    shinyRate: 1,
    isActive: (user) => {
      const dow = getLocalTime(user).day()
      const hour = getLocalTime(user).hour()
      // Tuesday and Thursday, between the peak hours of 10am and 4pm, local
      return (dow === 2 || dow === 4) && (hour >= 10 && hour <= 16)
    }
  }),
  'HAPPY_FRIDAY': assert<Event>({
    title: 'Happy Friday',
    description: 'Today is Friday, the end of the week.',
    encounterHoldItems: [],
    frequentSpecies: [P.Lapras, P.Drifloon, P.Drifblim],
    shinyRate: 1,
    isActive: (user) => {
      /* Friday */
      return getLocalTime(user).day() === 5
    }
  }),
  'CATCH_RALLY': assert<Event>({
    title: 'Catch Rally for New Players',
    description: 'Welcome to the game! Catch some Pokémon for extra rewards.',
    encounterHoldItems: ['nugget', 'bigmushroom', 'starpiece'],
    shinyRate: 1,
    frequentSpecies: [],
    isActive: (user) => {
      return calculateNetWorth(user) < 10_000
    }
  }),
  'FRIDAY_THIRTEEN': assert<Event>({
    title: 'Friday the Thirteenth',
    description: 'Today is not a day for good luck.',
    encounterHoldItems: ['apricorncompost'], // Something awful
    frequentSpecies: [P.Misdreavus],
    shinyRate: 0.25, // Very bad luck
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.day() === 5 && date.date() === 13
    }
  }),
  'THREE_KINGS': assert<Event>({
    title: 'Three Kings Day',
    description: 'Three Kings have traveled from far away. Perhaps they will share their riches.',
    frequentSpecies: [],
    encounterHoldItems: ['kingsrock', 'kingsleaf'],
    other: [
      'Nidoking may be found with Ultra Balls.',
      'Slowking may be found with Ultra Balls.',
      'Kingdra may be found with Ultra Balls.',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 0 && date.date() === 6
    }
  }),
  'HOUSEPLANT': assert<Event>({
    title: 'Houseplant Appreciation Day',
    description: 'Some people will really put wild plants in their homes.',
    frequentSpecies: [P.Bulbasaur],
    encounterHoldItems: ['leafstone'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 0 && date.date() === 10
    }
  }),
  'MILK': assert<Event>({
    title: 'National Milk Day',
    description: 'Get some cookies and a fresh beverage.',
    frequentSpecies: [P.Miltank],
    encounterHoldItems: ['sleepimilk'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 0 && date.date() === 11
    }
  }),
  'DRAGODAY': assert<Event>({
    title: 'Dragon Appreciation Day',
    description: 'Appreciate a dragon or else.',
    frequentSpecies: [P.Axew],
    encounterHoldItems: ['dragonfang'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // Every January 16th
      return date.month() === 0 && date.date() === 16
    }
  }),
  'LUNAR_NY': assert<Event>({
    title: 'Lunar New Year',
    description: 'Another year over, the new one just the same (except with Snakes)',
    frequentSpecies: [P.Ponyta],
    encounterHoldItems: ['charcoal'],
    shinyRate: 1.1, // Moderate increase
    isActive: (user) => {
      const date = getLocalTime(user)
      // Officially on the 10th but celebrations start on Friday.
      // February 17 2026
      return date.month() === 1 && date.date() >= 16 && date.date() <= 18
    }
  }),
  'MEWTWO_BIRTHDAY': assert<Event>({
    title: 'The Birthday of Mewtwo',
    description: 'On this day, long ago, Mewtwo was born.',
    frequentSpecies: [P.Abra],
    encounterHoldItems: ['twistedspoon'],
    other: [
      'Mewtwo appears in raids.',
      'Alakazam may be found with Ultra Balls.'
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 1 && date.date() === 6
    }
  }),
  'VALENTINES_DAY': assert<Event>({
    title: "Valentine's Day",
    description: 'Today is a day to celebrate with your loved ones: your Pokémon!',
    encounterHoldItems: ['heartscale'],
    frequentSpecies: [P.Luvdisc, P.Alomomola],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 1 && date.date() === 14
    }
  }),
  'POKEMON_DAY': assert<Event>({
    title: 'Pokémon Day',
    description: 'Pokémon Red and Green came out on this day in 1996.',
    frequentSpecies: [P.Pikachu],
    encounterHoldItems: [],
    other: [],
    shinyRate: 2,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 1 && date.date() === 27
    }
  }),
  'ST_PATRICKS': assert<Event>({
    title: 'St. Patricks',
    description: 'Are you feeling the luck of the Irish?',
    frequentSpecies: [P.Petilil],
    encounterHoldItems: ['powerherb'],
    other: [],
    shinyRate: 1.3,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 2 && date.date() === 17
    }
  }),
  'SPRING': assert<Event>({
    title: 'Spring Equinox',
    description: 'In the northern hemisphere, days will be getting longer and warmer.',
    frequentSpecies: [P.Cherubi],
    encounterHoldItems: ['miracleseed'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 2 && date.date() === 21
    }
  }),
  'MARDI_GRAS': assert<Event>({
    title: 'Mardi Gras',
    description: 'Today is a good day to chill and eat some food.',
    frequentSpecies: [P.Munchlax],
    encounterHoldItems: ['lavacookie'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // February 17 2026
      return date.month() === 1 && date.date() === 17
    }
  }),
  'PIDAY': assert<Event>({
    title: 'Pi Day',
    description: 'Chill with a slice of pie.',
    frequentSpecies: [P.Applin],
    encounterHoldItems: ['tartapple'],
    other: [
      'Appletun can be caught in Ultra Balls'
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 2 && date.date() === 14
    }
  }),
  'GLACIER': assert<Event>({
    title: 'Glacier Day',
    description: 'Whether shaken or stirred, ice is really nice.',
    frequentSpecies: [P.Bergmite],
    encounterHoldItems: ['nevermeltice'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 2 && date.date() === 21
    }
  }),
  'CHINCHILLA': assert<Event>({
    title: 'Chinchilla Day',
    description: 'They are like mice, but better somehow.',
    frequentSpecies: [P.Minccino],
    encounterHoldItems: ['tmm_minccino'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // Every March 23rd
      return date.month() === 2 && date.date() === 23
    }
  }),
  'TRANSDAY': assert<Event>({
    title: 'Trans Day of Visibility',
    description: 'Celebrate and see people around you for who they are.',
    frequentSpecies: [],
    encounterHoldItems: [],
    other: [
      'Sylveon can be caught in Ultra Balls'
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 2 && date.date() === 31
    }
  }),
  'APRIL_FOOLS': assert<Event>({
    title: 'April Fools',
    description: 'Trololol',
    frequentSpecies: [],
    encounterHoldItems: [],
    other: ['Something strange is happening.'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 3 && date.date() === 1
    }
  }),
  'EASTER': assert<Event>({
    title: 'Easter',
    description: 'Pastel eggs are everywhere, but chocolate is inside??',
    frequentSpecies: [P.Buneary],
    encounterHoldItems: ['ragecandybar'],
    other: ['Lopunny may be found in Ultra Balls.'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // April 5 2026
      return date.month() === 3 && date.date() === 5
    }
  }),
  'CLOUD_NEXT': assert<Event>({
    title: 'Cloud Next Week',
    description: 'Look up to the sky. You see the Clouds? Some of those are Google Clouds.',
    frequentSpecies: [P.Swablu],
    encounterHoldItems: ['prettywing'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 3 && (date.date() >= 9 && date.date() <= 12)
    }
  }),
  'UNICORN': assert<Event>({
    title: 'National Unicorn Day',
    description: 'Only the pure of heart can celebrate today. That means you!',
    frequentSpecies: [Potw(P.Ponyta, {form:'galarian'})],
    encounterHoldItems: ['heartscale'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // Every April 9th
      return date.month() === 3 && date.date() === 9
    }
  }),
  'EARTH_DAY': assert<Event>({
    title: 'Earth Day',
    description: 'Today let us celebrate the planet and all it has given us, for life has no Ctrl-Z.',
    frequentSpecies: [P.Corsola],
    encounterHoldItems: ['blacksludge'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 3 && date.date() === 22
    }
  }),
  'ARBOR_DAY': assert<Event>({
    title: 'Arbor Day',
    description: 'Celebrate the planting of trees!.',
    frequentSpecies: [P.Bonsly],
    encounterHoldItems: ['miracleseed'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 3 && date.date() === 28
    }
  }),
  'STARWARS_DAY': assert<Event>({
    title: 'Star Wars Day',
    description: 'May the Fourth be with you.',
    frequentSpecies: [P.Elgyem, P.Beheeyem],
    encounterHoldItems: ['stardust'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 4 && date.date() === 4
    }
  }),
  'GOOGLE_IO': assert<Event>({
    title: 'Google I/O Developer Conference',
    description: "Learn about the latest news from Google. Stream the sessions in the background while you keep playing.",
    frequentSpecies: [],
    encounterHoldItems: ['cellbattery'],
    other: [],
    shinyRate: 1.25,
    isActive: (user) => {
      const date = getLocalTime(user)
      // May 20-21 2025
      return date.month() === 4 && date.date() >= 20 && date.date() <= 21
    }
  }),
  'MOTHERS_DAY': assert<Event>({
    title: "Mother's Day",
    description: "Celebrate the Queens in your life.",
    frequentSpecies: [P.Nidoqueen],
    encounterHoldItems: ['pearl'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.day() === 0 && // Sunday
        date.month() === 4 && // May
        date.date() > 7 && date.date() <= 14 // 2nd Sunday
    }
  }),
  'WINE_DAY': assert<Event>({
    title: "International Wine Day",
    description: "A glass of fermented fruit juice can make for a cozy way to spend the day.",
    frequentSpecies: [P.Shuckle],
    encounterHoldItems: ['grepa'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 4 && // May
        date.date() === 25 // May 25th
    }
  }),
  'FATHERS_DAY': assert<Event>({
    title: "Father's Day",
    description: "Celebrate the Kings in your life.",
    frequentSpecies: [P.Nidoking],
    encounterHoldItems: ['stardust'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.day() === 0 && // Sunday
        date.month() === 5 && // June
        date.date() > 7 && date.date() <= 14 // 2nd Sunday
    }
  }),
  'SUMMER': assert<Event>({
    title: 'Summer Solstice',
    description: 'In the northern hemisphere, we have reached peak summer.',
    frequentSpecies: [P.Cottonee],
    encounterHoldItems: ['watmel'],
    other: [
      'Whimsicott may appear in Ultra Balls',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 5 && date.date() === 21
    }
  }),
  'CATFISH': assert<Event>({
    title: 'Catfish Day',
    description: 'A fish, with whiskers? More likely than you think.',
    frequentSpecies: [P.Barboach],
    encounterHoldItems: ['tmm_barboach'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // June 25th
      return date.month() === 5 && date.date() === 25
    }
  }),
  'ICE_CREAM_DAY': assert<Event>({
    title: 'National Ice Cream Day',
    description: 'A day to grab a cold treat.',
    frequentSpecies: [P.Vanillite, P.Vanillish, P.Vanilluxe],
    encounterHoldItems: ['casteliacone'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 6 && date.day() === 0 /* Sunday */
        && date.date() < 21 && date.date() >= 14 /* Third Sunday */
    }
  }),
  'SNEK': assert<Event>({
    title: 'World Snake Day',
    description: 'Today celebate those critters with no legs.',
    frequentSpecies: [P.Ekans, P.Seviper, P.Onix, P.Silicobra],
    encounterHoldItems: ['shedshell'],
    other: ['Dudunsparce may appear in raids'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 6 && date.date() === 16 /* July 16 */
    }
  }),
  'INTERN_DAY': assert<Event>({
    title: 'International Intern Day',
    description: "If you're an intern, way to go!",
    frequentSpecies: [P.Azurill],
    encounterHoldItems: ['lavacookie'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      // America celebrates National Intern Day on the last Thursday in July.
      const date = getLocalTime(user)
      return date.month() === 6 && date.day() === 5 /* Thursday */
        && date.date() < 28 && date.date() >= 21 /* Fourth Thursday */
    }
  }),
  'TIGER': assert<Event>({
    title: 'World Tiger Day',
    description: 'Today celebate those great cats.',
    frequentSpecies: [P.Luxray, P.Purugly],
    encounterHoldItems: ['quickclaw'],
    other: ['Raikou may appear in raids'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 6 && date.date() === 29 /* July 29 */
    }
  }),
  'CHICKENWING': assert<Event>({
    title: 'Chicken Wing Day',
    description: 'A day to eat some wings.',
    frequentSpecies: [P.Torchic],
    encounterHoldItems: ['svcchilisauce'],
    other: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 6 && date.date() === 29 /* July 29 */
    }
  }),
  'POTW_ANNIVERSARY': assert<Event>({
    title: 'Pokémon of the Week Anniversary',
    description: 'Several years ago this game started. Wow, how things have changed.',
    frequentSpecies: [],
    encounterHoldItems: [],
    other: [
      'There are special raids happening',
    ],
    shinyRate: 3,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 7 && date.day() === 3 /* August & Wednesday */
        && date.date() < 14 && date.date() >= 7 /* Second Wed */
    }
  }),
  'MOCHI': assert<Event>({
    title: 'National Mochi Day',
    description: 'M̶̧̝̻̫̪͈̜̬͑̊̽̾̿̚Ó̶͚̹̳͎̺̙̜̜̆C̷̡̛̹̗̩͓̜̔̊͑̍̾̾̉̓H̵̯̑̐̈́͆̄̿͋̾I̶̝̦̠͉̝̰͎͖̻͑̐̓̇ ̶͉̪̭̬̘̩̠͐͗̍̓̇̇̿̍̚M̸̥͔̼͍̺̳͖͓͌̍͋O̸̙̹͖͂̈́̄̈́̀̌̕C̷͚̱͓̈͗͊͆̑H̷̭̊̿Í̷̧͔̙̻̟̻͔͎̿͊́̀̚͝ ̵̡̝̖͍̋̇̽̋̈̃́̉͘M̵̖̹͉̩̣͛͂̿͌̃̂̈́͌̕Ò̷̙̯͊̈͊͗Ç̸̧̺̓̈́͌H̸͙̔̂̀́̽͌̔Ḭ̴̬̥̄̊̐̍͠',
    frequentSpecies: [],
    encounterHoldItems: ['mochimuscle', 'mochiresist', 'mochigenius', 'mochiclever', 'mochiswift', 'mochihealth'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // August 8th
      return date.month() === 7 && date.date() === 8
    }
  }),
  'LION': assert<Event>({
    title: 'World Lion Day',
    description: 'Today let us celebrate these big cats.',
    frequentSpecies: [P.Litleo],
    encounterHoldItems: ['razorclaw'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // August 10th
      return date.month() === 7 && date.date() === 10
    }
  }),
  'ELEPHANT_DAY': assert<Event>({
    title: 'World Elephant Day',
    description: 'These animals always make me smile. They really tickle my ivories.',
    frequentSpecies: [P.Phanpy, P.Cufant],
    encounterHoldItems: ['razorfang'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // August 12th
      return date.month() === 7 && date.date() === 12
    }
  }),
  'YOUTH_DAY': assert<Event>({
    title: 'International Youth Day',
    description: 'Kids have it easy. Wow I wish I was still a kid so I could play Pokémon instead of working.',
    frequentSpecies: [P.Cleffa, P.Togepi, P.Pichu, P.Igglybuff],
    encounterHoldItems: ['expcandyxs', 'expcandys'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 7 && date.date() === 12
    }
  }),
  'BANANA': assert<Event>({
    title: 'Banana Lovers Day',
    description: 'This holiday is bananas.',
    frequentSpecies: [P.Tropius],
    encounterHoldItems: ['nanab'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // August 27th
      return date.month() === 7 && date.date() === 27
    }
  }),
  'VULTURE_AWARENESS': assert<Event>({
    title: 'Vulture Awareness Day',
    description: 'Acknowledge the vultures in our lives.',
    frequentSpecies: [P.Mandibuzz],
    encounterHoldItems: ['rarebone'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // First Saturday of September
      return date.month() === 8 && date.date() <= 7 && date.day() === 6
    }
  }),
  'DOLPHIN_DAY': assert<Event>({
    title: 'World Dolphin Day',
    description: 'Dolphins are friendly to you if they like you, much like people.',
    frequentSpecies: [P.Finizen],
    encounterHoldItems: [],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 8 && date.date() === 12
    }
  }),
  'SOFTWARE_FREEDOM_DAY': assert<Event>({
    title: 'Software Freedom Day',
    description: 'What does it mean for software to be free? Free as in beer, or as in speech? Let us celebrate the free software underpinning global infrastructure.',
    frequentSpecies: [P.Porygon],
    encounterHoldItems: ['upgrade'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 8 && date.date() === 15
    }
  }),
  'MONTREAL_PROTOCOL': assert<Event>({
    title: 'Montreal Protocol Anniversary',
    description: 'The Montreal Protocols were signed on this day in 1987, providing a path forward to ending the depletion of the ozone layer.',
    frequentSpecies: [],
    encounterHoldItems: ['smokeball'],
    other: [
      'Galarian Weezing can be found in Ultra Balls.'
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 8 && date.date() === 16
    }
  }),
  'PIRATE_DAY': assert<Event>({
    title: 'Talk Like a Pirate Day',
    description: 'Arr matey.',
    frequentSpecies: [P.Chatot],
    encounterHoldItems: ['rarebone'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 8 && date.date() === 19
    }
  }),
  'AUTUMN': assert<Event>({
    title: 'Autumn Equinox',
    description: 'In the northern hemisphere days will grow colder and darker.',
    frequentSpecies: [P.Sunkern],
    encounterHoldItems: ['cornn'],
    other: [
      'Sunflora may appear in Ultra Balls',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 8 && date.date() === 21
    }
  }),
  'LOBSTER': assert<Event>({
    title: 'National Lobster Day',
    description: 'Time to celebrate our favorite crustaceans.',
    frequentSpecies: [P.Corphish, P.Crawdaunt],
    encounterHoldItems: ['heartscale'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 8 && date.date() === 25
    }
  }),
  'EGGDAY': assert<Event>({
    title: 'World Egg Day',
    description: 'Let us consider the versatility of the mighty yet fragile egg.',
    frequentSpecies: [P.Happiny],
    encounterHoldItems: ['boiledegg', 'sviegg'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 9 && date.date() === 11
    }
  }),
  'MOLE_DAY': assert<Event>({
    title: 'Mole Day',
    description: "From dawn til dusk, chemists celebrate Avogadro's number.",
    frequentSpecies: [P.Diglett],
    encounterHoldItems: ['silverpowder'],
    shinyRate: 1.00369012667,
    isActive: (user) => {
      const date = getLocalTime(user)
      // 10 23, b/w 6 & 6
      return date.month() === 9 && date.date() === 23
        && date.hour() >= 6 && date.hour() <= 18
    }
  }),
  'WOMBAT': assert<Event>({
    title: 'World Wombat Day',
    description: 'These are fascinating animals who come from Australia.',
    frequentSpecies: [P.Komala], // I guess
    encounterHoldItems: ['tmm_komala'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // October 22nd
      return date.month() === 9 && date.date() === 22
    }
  }),
  'CATDAY': assert<Event>({
    title: 'National Cat Day',
    description: 'Are you aware of cats? You are now.',
    frequentSpecies: [P.Meowth],
    encounterHoldItems: ['tmm_tandemaus'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // October 29
      return date.month() === 9 && date.date() === 29
    }
  }),
  'HALLOWEEN': assert<Event>({
    title: 'Halloween',
    description: 'On this eve, our connection to the ghost world becomes eerily close.',
    frequentSpecies: [P.Gastly, P.Haunter, P.Gengar],
    encounterHoldItems: ['spelltag', 'reapercloth'],
    other: [
      'Gengar may appear in Ultra Balls',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 9 && date.date() === 31
    }
  }),
  'KINDNESS': assert<Event>({
    title: 'World Kindness Day',
    description: 'Can we just have one day where people are kind to each other?',
    frequentSpecies: [],
    encounterHoldItems: ['tr-Power Split'],
    other: [
      'Togetic may appear in Great Balls',
      'Togekiss may appear in Ultra Balls',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 10 && date.date() === 13
    }
  }),
  'EEVEE': assert<Event>({
    title: 'Eevee Day',
    description: 'A day to celebrate what is obviously the cutest Pokémon.',
    frequentSpecies: [P.Eevee],
    encounterHoldItems: [
      'thunderstone', 'firestone', 'waterstone', 'pomeg', 'tr-Charm'
    ],
    other: [
      'Eevee-lutions may be appear in Great Balls',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 10 && date.date() === 21
    }
  }),
  'THANKSGIVING': assert<Event>({
    title: 'Thanksgiving',
    description: 'Take a day to be grateful for what you have, and share with those close to you.',
    frequentSpecies: [P.Unfezant],
    encounterHoldItems: ['leftovers'],
    other: [
      'Cramorant may find itself particularly stuffed today.',
    ],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 10 && date.day() === 4
        && date.date() >= 21 && date.date() < 28
    }
  }),
  'SOIL': assert<Event>({
    title: 'World Soil Day',
    description: 'It turns out dirt is more valuable than just dirt.',
    frequentSpecies: [P.Mudbray],
    encounterHoldItems: ['growthmulch'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      // December 5th
      return date.month() === 11 && date.date() === 5
    }
  }),
  'WINTER': assert<Event>({
    title: 'Winter Solstice',
    description: 'We have reached peak Winter.',
    frequentSpecies: [P.Snover],
    encounterHoldItems: ['snowball'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 11 && date.date() === 21
    }
  }),
  'CHRISTMAS': assert<Event>({
    title: 'Christmas',
    description: 'We have reached peak gift-giving.',
    frequentSpecies: [P.Delibird],
    encounterHoldItems: ['charcoal'],
    shinyRate: 1,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 11 &&
        date.date() >= 23 && date.date() <= 26
    }
  }),
  'NEW_YEARS_EVE': assert<Event>({
    title: "New Year's Eve",
    description: 'Another year over -- The new one just the same.',
    frequentSpecies: [],
    encounterHoldItems: ['wishingpiece'],
    shinyRate: 2,
    isActive: (user) => {
      const date = getLocalTime(user)
      return date.month() === 11 &&
        date.date() >= 30
    }
  }),
}

export type EventId = keyof typeof Events
