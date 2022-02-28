import { BadgeId, PokemonId } from "./pokemon/types";
import { Users } from "./server-types";
import { ItemId } from "./type-item";
import spacetime, { Spacetime } from 'spacetime'
import { Pokemon } from "./badge3";
import * as P from './type-pokemon'
import { Globe } from "./locations-list";
import { ITEMS } from "./items-list";
import { parents } from "./breeding-club";
import { TeamsBadge } from "./badge2";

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

type EventMap = Record<string, Event>

function getLocalTime(user: Users.Doc) {
  if (!user) return new Date()
  const {timezone} = Globe[user.location]
  let st = spacetime()
  st = st.goto(timezone)
  return st.toNativeDate()
}

export const calculateNetWorth = (user: Users.Doc) => {
  if (!user) return -1
  const {items} = user
  let netWorth = 0
  for (const [item, count] of Object.entries(items)) {
    if (!count) {
      continue
    }
    if (ITEMS[item] && !isNaN(count!)) {
      const itemEntry = ITEMS[item]
      netWorth += itemEntry.sell * (count as number)
    }
  }
  netWorth += items.pokeball || 0 // Add Poké Balls though they sell for 0
  netWorth += items.raidpass || 0 // Add Raid Passes though they sell for 0
  return netWorth
}

export const Events: EventMap = {
  'MOON_STONE': {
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
  },
  'BUG_CATCHING': {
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
      const dow = getLocalTime(user).getDay()
      return dow === 2 || dow === 4
    }
  },
  'HAPPY_FRIDAY': {
    title: 'Happy Friday',
    description: 'Today is Friday, the end of the week.',
    encounterHoldItems: [],
    frequentSpecies: [P.Lapras, P.Drifloon, P.Drifblim],
    shinyRate: 1,
    isActive: (user) => {
      /* Friday */
      return getLocalTime(user).getDay() === 5
    }
  },
  'CATCH_RALLY': {
    title: 'Catch Rally for New Players',
    description: 'Welcome to the game! Catch some Pokémon for extra rewards.',
    encounterHoldItems: ['nugget', 'bigmushroom', 'starpiece'],
    shinyRate: 1,
    frequentSpecies: [],
    isActive: (user) => {
      return calculateNetWorth(user) < 10_000
    }
  },
  'BREEDING_CLUB': {
    title: 'Breeding Club',
    description: `The Breeding Club is accepting: ${parents.map(x => new TeamsBadge(x).toLabel())}`,
    encounterHoldItems: [],
    frequentSpecies: [],
    other: [
      'Sending one of these Pokémon to the public daycare may increase the likelihood of a shiny!'
    ],
    shinyRate: 1,
    isActive: () => {
      return parents.length > 0
    }
  },
}
