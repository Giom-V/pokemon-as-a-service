import * as P from '../type-pokemon'
import { WeatherType, RegionType, TerrainType } from '../locations-list'
import { PokemonQuestArgs } from '../dowsing-machine.utils'
import * as Q from '../quests'

export interface RaidBoss {
  species: string
}

export const standardBosses: RaidBoss[][] = [
  [],
  /* 1-Star */
  [{
    species: `${P.Treecko}-var1`,
  }, {
    species: `${P.Torchic}-var1`
  }, {
    species: `${P.Mudkip}-var1`
  }, {
    species: `${P.Lileep}-var2`
  }, {
    species: `${P.Anorith}-var2`
  }, {
    species: `${P.Plusle}-var1`
  }, {
    species: `${P.Minun}-var1`
  }],
  /* 2-Star */
  [{
    species: `${P.Grovyle}-var1`,
  }, {
    species: `${P.Combusken}-var1`,
  }, {
    species: `${P.Marshtomp}-var1`,
  }, {
    species: `${P.Lileep}-var2`
  }, {
    species: `${P.Anorith}-var2`
  }, {
    species: `${P.Spinda}-c-var1`
  }, {
    species: `${P.Plusle}-var1`
  }, {
    species: `${P.Minun}-var1`
  }],
  /* 3-Star */
  [{
    species: `${P.Sceptile}-var1`,
  }, {
    species: `${P.Blaziken}-var1`,
  }, {
    species: `${P.Swampert}-var1`,
  }, {
    species: `${P.Cradily}-var2`,
  }, {
    species: `${P.Armaldo}-var2`,
  }, {
    species: `${P.Spinda}-c-var1`
  }, {
    species: `${P.Porygon}-var1`
  }, {
    species: `${P.Clefable}-var2`
  }],
  /* 4-Star */
  [{
    species: `${P.Dragonite}-var2`
  }, {
    species: `${P.Tyranitar}-var2`
  }, {
    species: `${P.Salamence}-var2`
  }, {
    species: `${P.Porygon2}-var1`
  }, {
    species: `${P.Clefable}-var2`
  }],
  /* 5-Star */
  [{
    species: `${P.Raikou}-var1`
  }, {
    species: `${P.Entei}-var1`
  }, {
    species: `${P.Suicune}-var1`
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
  }],
  'Night': [{
    species: `${P.Golbat}-var1`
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
    species: `${P.Altaria}-var1`
  }],
  'Diamond Dust': [{
    species: `${P.Castform_Snowy}-var1`,
  }, {
    species: `${P.Delibird}-var1`
  }],
  Fog: [{
    species: `${P.Grumpig}-var1`
  }, {
    species: `${P.Alakazam}-var1`
  }],
  'Heat Wave': [{
    species: `${P.Castform_Sunny}-var1`,
  }, {
    species: `${P.Torkoal}-var1`
  }],
  Rain: [{
    species: `${P.Castform_Rainy}-var1`
  }, {
    species: `${P.Starmie}-var1`
  }],
  Sandstorm: [{
    species: `${P.Golem}-var1`,
  }, {
    species: `${P.Whiscash}-var2`
  }],
  Snow: [{
    species: `${P.Castform_Snowy}-var1`,
  }, {
    species: `${P.Delibird}-var1`
  }],
  Thunderstorm: [{
    species: `${P.Electrode}-var1`,
  }, {
    species: `${P.Ampharos}-var2`
  }],
  Sunny: [{
    species: `${P.Delcatty}-var1`,
  }, {
    species: `${P.Sunflora}-var1`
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
  // [`${P.Deoxys_Attack}-var1`]: captureDeoxys,
  // [`${P.Deoxys_Defense}-var1`]: captureDeoxys,
  // [`${P.Deoxys_Speed}-var1`]: captureDeoxys,
  [`${P.Latias}-var1`]: captureLatias,
  [`${P.Latios}-var1`]: captureLatios,
}

function captureLatias(args: PokemonQuestArgs) {
  if (!args.hiddenItemsFound.includes(Q.RED_ORB)) {
    return {
      html: 'Missing something of a ruby hue'
    }
  }
  return undefined
}

function captureLatios(args: PokemonQuestArgs) {
  if (!args.hiddenItemsFound.includes(Q.BLUE_ORB)) {
    return {
      html: 'Missing something of a sapphire tint'
    }
  }
  return undefined
}
