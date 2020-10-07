import * as P from '../type-pokemon'
import { WeatherType, RegionType, TerrainType } from '../locations-list'
import { PokemonQuestArgs } from '../dowsing-machine.utils'
import * as L from '../legendary-quests'
import { ItemId } from '../type-item'
import { Badge } from '../badge'

export interface RaidBoss {
  species: string
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: `${P.Bulbasaur}-var1`,
  }, {
    species: `${P.Charmander}-var1`
  }, {
    species: `${P.Squirtle}-var1`
  }, {
    species: `${P.Kabuto}-var1`
  }, {
    species: `${P.Omanyte}-var1`
  }, {
    species: `${P.Eevee}-var1`
  }],
  /* 2-Star */
  [{
    species: `${P.Ivysaur}-var1`,
  }, {
    species: `${P.Charmeleon}-var1`,
  }, {
    species: `${P.Wartortle}-var1`,
  }, {
    species: `${P.Kabuto}-var1`
  }, {
    species: `${P.Omanyte}-var1`
  }, {
    species: `${P.Spinda}-d-var1`
  }, {
    species: `${P.Eevee}-var1`
  }],
  /* 3-Star */
  [{
    species: `${P.Venusaur}-var1`,
  }, {
    species: `${P.Charizard}-var1`,
  }, {
    species: `${P.Blastoise}-var1`,
  }, {
    species: `${P.Omastar}-var1`,
  }, {
    species: `${P.Kabutops}-var1`,
  }, {
    species: `${P.Spinda}-d-var1`
  }],
  /* 4-Star */
  [{
    species: `${P.Lapras}-var2`
  }, {
    species: `${P.Metagross}-var1`
  }, {
    species: `${P.Flygon}-var2`
  }, {
    species: `${P.Snorlax}-var2`
  }],
  /* 5-Star */
  [{
    species: `${P.Articuno}-var2`
  }, {
    species: `${P.Zapdos}-var2`
  }, {
    species: `${P.Moltres}-var2`
  }],
  /* 6-Star */
  [{
    species: `${P.Lugia}-shiny-var1`
  }]
]

// 1-2*
export const timeBoss: {'Day': RaidBoss[], 'Night': RaidBoss[]} = {
  'Day': [{
    species: `${P.Pidgeotto}-var1`
  }, {
    species: `${P.Espeon}-var1`
  }],
  'Night': [{
    species: `${P.Golbat}-var1`
  }, {
    species: `${P.Umbreon}-var1`
  }]
}

// 1-3*
export const regionBoss: {[key in RegionType]: RaidBoss[]} = {
  'North America': [{
    species: `${P.Masquerain}-var1`,
  }, {
    species: `${P.Ninjask}-var1`
  }],
  'South America': [{
    species: `${P.Tentacruel}-var2`
  }, {
    species: `${P.Ariados}-var2`
  }],
  'North Europe': [{
    species: `${P.Tangela}-var2`,
  }, {
    species: `${P.Vileplume}-var2`
  }],
  'Mediterranean': [{
    species: `${P.Corsola}-var2`
  }, {
    species: `${P.Azumarill}-var1`
  }],
  'Africa / Middle East': [{
    species: `${P.Houndoom}-var1`
  }, {
    species: `${P.Raticate}-var1`
  }],
  'Asia': [{
    species: `${P.Hitmonlee}-var1`,
  }, {
    species: `${P.Hitmonchan}-var1`
  }],
  'Pacific Islands': [{
    species: `${P.Quagsire}-var1`,
  }, {
    species: `${P.Nosepass}-var1`
  }],
  'Australia / New Zealand': [{
    species: `${P.Gligar}-var2`
  }, {
    species: `${P.Qwilfish}-var2`
  }],
}

// 3-4*
export const forecastBoss: {[key in WeatherType]: RaidBoss[]} = {
  Cloudy: [{
    species: `${P.Castform}-var1`,
  }, {
    species: `${P.Fearow}-var2`
  }],
  'Diamond Dust': [{
    species: `${P.Piloswine}-var1`,
  }, {
    species: `${P.Sneasel}-var2`
  }],
  Fog: [{
    species: `${P.Banette}-var1`
  }, {
    species: `${P.Dusclops}-var1`
  }],
  'Heat Wave': [{
    species: `${P.Sunflora}-var1`,
  }, {
    species: `${P.Arcanine}-var2`
  }],
  Rain: [{
    species: `${P.Castform_Rainy}-var1`
  }, {
    species: `${P.Slowbro}-var2`
  }],
  Sandstorm: [{
    species: `${P.Golem}-var1`,
  }, {
    species: `${P.Whiscash}-var2`
  }],
  Snow: [{
    species: `${P.Piloswine}-var1`,
  }, {
    species: `${P.Sneasel}-var2`
  }],
  Thunderstorm: [{
    species: `${P.Electrode}-var1`,
  }, {
    species: `${P.Manectric}-var2`
  }],
  Sunny: [{
    species: `${P.Lickitung}-var2`,
  }, {
    species: `${P.Aipom}-var2`
  }]
}

// 2-4*
export const terrainBoss: {[key in TerrainType]: RaidBoss[]} = {
  Bay: [{
    species: `${P.Luvdisc}-var1`
  }, {
    species: `${P.Cloyster}-var1`
  }],
  Beach: [{
    species: `${P.Lapras}-var1`
  }, {
    species: `${P.Rhydon}-var2`
  }],
  Mountain: [{
    species: `${P.Aggron}-var1`
  }, {
    species: `${P.Lunatone}-var1`
  }, {
    species: `${P.Solrock}-var1`
  }],
  Tropical: [{
    species: `${P.Bellossom}-var1`
  }, {
    species: `${P.Ninetales}-var2`
  }],
  Rural: [{
    species: `${P.Absol}-var1`
  }, {
    species: `${P.Kecleon}-var1`
  }],
  Desert: [{
    species: `${P.Claydol}-var1`
  }, {
    species: `${P.Cacturne}-var1`
  }],
  Grasslands: [{
    species: `${P.Lickitung}-var1`
  }, {
    species: `${P.Dunsparce}-var1`
  }],
  Gardens: [{
    species: `${P.Granbull}-var1`
  }, {
    species: `${P.Roselia}-var1`
  }],
  Forest: [{
    species: `${P.Aipom}-var1`
  }, {
    species: `${P.Parasect}-var1`
  }],
  Urban: [{
    species: `${P.Gengar}-var1`
  }, {
    species: `${P.Chimecho}-var1`
  }],
  Rainforest: [{
    species: `${P.Scizor}-var1`
  }, {
    species: `${P.Exeggutor}-var2`
  }],
  Oceanic: [{
    species: `${P.Relicanth}-var1`
  }, {
    species: `${P.Seaking}-var1`
  }]
}

// Additional T5 raids
export const conditionalBosses = {
  [`${P.Deoxys_Attack}-var1`]: L.captureDeoxysAtk,
  // [`${P.Deoxys_Defense}-var1`]: captureDeoxys,
  // [`${P.Deoxys_Speed}-var1`]: captureDeoxys,
  // [`${P.Latias}-var1`]: captureLatias,
  // [`${P.Latios}-var1`]: captureLatios,
}

const captureUnown: L.LegendaryQuest = {
  hints: [{
    completed: (r) => {
      const {currentBadges} = r
      const unownSet = new Set<string>()
      currentBadges.forEach(id => {
        const badge = Badge.toBadge(id)
        const isUnown = badge.id === 201 // Unown
        if (isUnown) {
          unownSet.add(badge.form)
        }
      })
      return unownSet.size === 28
    },
    msg: 'The quick fox jumps over the lazy dog?!'
  }]
}

// Will be reset upon importing, which may not directly align with days
const dayOfMonth = new Date().getDate()
// a-z => days 1-26 (and day 0)
// !-? => days 27-31 (up to 31 days/month)
const unownForm = ['a', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k',
  'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
  '!', '?', '!', '?', '!']
conditionalBosses[`${P.Unown}-${unownForm[dayOfMonth]}`] = captureUnown

function captureLatias(args: PokemonQuestArgs) {
  if (!args.hiddenItemsFound.includes(L.RED_ORB)) {
    return {
      html: 'Missing something of a ruby hue'
    }
  }
  return undefined
}

function captureLatios(args: PokemonQuestArgs) {
  if (!args.hiddenItemsFound.includes(L.BLUE_ORB)) {
    return {
      html: 'Missing something of a sapphire tint'
    }
  }
  return undefined
}

export const bossPrizes: {[badge: string]: ItemId[]} = {
  [`${P.Pidgeotto}-var1`]: ['sharpbeak'],
  [`${P.Golbat}-var1`]: ['poisonbarb'],
  [`${P.Espeon}-var1`]: ['sunstone'],
  [`${P.Umbreon}-var1`]: ['moonstone'],
}
