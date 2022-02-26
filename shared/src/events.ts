import { PokemonId } from "./pokemon/types";
import { Users } from "./server-types";
import { ItemId } from "./type-item";
import spacetime, { Spacetime } from 'spacetime'
import { Pokemon } from "./badge3";
import * as I from './type-pokemon-ids'
import { Globe } from "./locations-list";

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
  frequentSpecies: PokemonId[]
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

export const Events: EventMap = {
  'MOON_STONE': {
    description: 'In the mountains there appear to be a group of Pokémon coming together.',
    encounterHoldItems: [],
    frequentSpecies: [Pokemon(I.Cleffa), Pokemon(I.Clefairy)],
    shinyRate: 1,
    title: 'Clefairy Dance',
    isActive: () => {
      const date = new Date()
      const dow = date.getUTCDay()
      const hours = date.getUTCHours()
      /* Mondays 8PM - 12AM UTC only */
      return dow === 1 && hours >= 20
    }
  },
  'HAPPY_FRIDAY': {
    description: 'Today is Friday, the end of the week.',
    encounterHoldItems: [],
    frequentSpecies: [Pokemon(I.Lapras), Pokemon(I.Drifloon), Pokemon(I.Drifblim)],
    shinyRate: 1,
    title: 'Happy Friday',
    isActive: (user) => {
      /* Friday */
      return getLocalTime(user).getDay() === 5
    }
  }
}
