import spacetime from "spacetime"
import { PokemonForm } from "./pokemon/types"
import { Users } from "./server-types"
import * as SunCalc from 'suncalc'
import { LocationId } from "./type-location"

export type TerrainType = 'Bay' | 'Beach' | 'Mountain' | 'Tropical' | 'Rural' |
  'Desert' | 'Grasslands' | 'Gardens' | 'Forest' | 'Urban' | 'Rainforest' |
  'Oceanic'

export type RegionType = 'North America' | 'South America' | 'North Europe' |
  'Mediterranean' | 'Africa / Middle East' | 'Asia' | 'Pacific Islands' |
  'Australia / New Zealand'

export type WeatherType = 'Rain' | 'Thunderstorm' | 'Cloudy' | 'Sunny' | 'Heat Wave' |
  'Snow' | 'Diamond Dust' | 'Sandstorm' | 'Fog' | 'Windy'

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter'

export type TimeOfDay = 'Day' | 'Night' | 'Dusk'

export interface Location {
  label: string
  /**
   * ID to use for `badge3.ts` identifier.
   * As more locations get added, ensure order remains constant
   * while keeping the map alphabetical.
   */
  id: number
  terrain: TerrainType
  region: RegionType
  weatherSpring: {[weather in WeatherType]?: number}
  weatherSummer: {[weather in WeatherType]?: number}
  weatherAutumn: {[weather in WeatherType]?: number}
  weatherWinter: {[weather in WeatherType]?: number}
  hemiLat: 'North' | 'South'
  hemiLong: 'West' | 'East'
  timezone: Timezone
  /**
   * Emoji flag.
   */
  flag: string
  mossyRock?: boolean
  icyRock?: boolean
  magneticField?: boolean
  /**
   * The form that Spewpa will evolve into based on location.
   * @see https://bulbapedia.bulbagarden.net/wiki/List_of_Pok%C3%A9mon_with_form_differences#Vivillon
   */
  vivillon: PokemonForm
  /**
   * The form of Flabebe and Oricorio that will appear.
   * Where blue => purple and white/red => pink
   */
  flower?: 'red' | 'yellow' | 'orange' | 'blue' | 'white'
  /**
   * A fun fact about this office which will appear when an Unown is catchable
   * at this location.
   */
  fact?: string
  forecast?: WeatherType // Changes daily
  feebas?: boolean // Changes daily
  regice?: boolean // Changes daily
  regirock?: boolean // Changes daily
  registeel?: boolean // Changes daily
  unown?: boolean // Changes daily
}

// Try to put timezone strings here for type-safety
export type Timezone =
  'Africa/Johannesburg' |
  'Africa/Lagos' /* Africa/West */ |
  'Africa/Nairobi' /* Africa/East */ |
  'America/Argentina/Buenos_Aires' |
  'America/Bogota' |
  'America/Chicago' /* US/Central */ |
  'America/Denver' /* US/Mountain */ |
  'America/Los_Angeles' /* US/Pacific */ |
  'America/New_York' /* US/Eastern */ |
  'America/Lima' |
  'America/Santiago' |
  'America/Sao_Paulo' |
  'Asia/Bangkok' |
  'Asia/Dubai' |
  'Asia/Hong_Kong' |
  'Asia/Jakarta' |
  'Asia/Jerusalem' |
  'Asia/Kolkata' |
  'Asia/Kuala_Lumpur' |
  'Asia/Manila' |
  'Asia/Seoul' |
  'Asia/Shanghai' /* China Standard Time */ |
  'Asia/Singapore' |
  'Asia/Taipei' |
  'Asia/Tokyo' |
  'Australia/Melbourne' |
  'Australia/Sydney' |
  'Etc/GMT' |
  'Europe/Athens' /* Europe/Eastern */ |
  'Europe/Berlin' |
  'Europe/Brussels' |
  'Europe/Dublin' |
  'Europe/Istanbul' |
  'Europe/London' /* Europe/Western */ |
  'Europe/Moscow' |
  'Europe/Prague' |
  'Europe/Vienna' /* Europe/Central */ |
  'Europe/Zurich' |
  'Pacific/Auckland' |
  'US/Mountain'

const qToSeason = {
  North: {
    Q1: 'Winter',
    Q2: 'Spring',
    Q3: 'Summer',
    Q4: 'Autumn',
  },
  South: {
    Q1: 'Summer',
    Q2: 'Autumn',
    Q3: 'Winter',
    Q4: 'Spring',
  },
}

export const season = (location: Location, date: Date) => {
  const compareDates = (date1, date2) => {
    if (date1.getMonth() < date2.getMonth()) return -1
    else if (date1.getMonth() > date2.getMonth()) return 1
    else if (date1.getDate() < date2.getDate()) return -1
    else if (date1.getDate() > date2.getDate()) return 1
    else return 0;
  }

  const quarter = (() => {
    if (compareDates(date, new Date('Mar 20')) < 0) return 'Q1'
    else if (compareDates(date, new Date('Jun 21')) < 0) return 'Q2'
    else if (compareDates(date, new Date('Sep 22')) < 0) return 'Q3'
    else if (compareDates(date, new Date('Dec 21')) < 0) return 'Q4'
    else return 'Q1'
  })()

  return qToSeason[location.hemiLat][quarter]
}

export function getLocalTime(user: Users.Doc) {
  if (!user || !user.location) return new Date()
  if (!user.location) {
    console.error(`User ${user.ldap} has no canonical location`)
  }
  if (!Globe[user.location]) {
    console.error(`Cannot get timezone of undefined location ${user.location} for ${user.ldap}`)
    return new Date()
  }
  const {timezone} = Globe[user.location]
  let st = spacetime()
  st = st.goto(timezone)
  return st.toLocalDate()
}

export type MoonPhase = 'New Moon' | 'Waxing Crescent' | 'First Quarter' |
  'Waxing Gibbous' | 'Full Moon' | 'Waning Gibbous' | 'Last Quarter' |
  'Waning Crescent'

export function getMoonPhase(): MoonPhase {
  const {phase} = SunCalc.getMoonIllumination(new Date())
  if (phase > 0.0625 && phase <= 0.1875) {
    return 'Waxing Crescent'
  } else if (phase > 0.1875 && phase <= 0.3125) {
    return 'First Quarter'
  } else if (phase > 0.3125 && phase <= 0.4375) {
    return 'Waxing Gibbous'
  } else if (phase > 0.4375 && phase <= 0.5625) {
    return 'Full Moon'
  } else if (phase > 0.5625 && phase <= 0.6875) {
    return 'Waxing Gibbous'
  } else if (phase > 0.6875 && phase <= 0.8125) {
    return 'Last Quarter'
  } else if (phase > 0.8125 && phase <= 0.9375) {
    return 'Waning Crescent'
  }
  return 'New Moon'
}

export type Tides = 'Low Tide' | 'High Tide'

export function getTides(location: LocationId): Tides {
  const {timezone} = Globe[location]
  let st = spacetime()
  st = st.goto(timezone)
  const local = st.toLocalDate()
  const hours = local.getHours()
  // Simplification
  if (hours < 6 || (hours >= 12 && hours < 18)) {
    return 'Low Tide'
  }
  return 'High Tide'
}


// TODO: Find a place for Ocean pattern.
export const Globe: {[locId: string]: Location} = {
  'AE-DXB': {
    label: 'Dubai', region: 'Africa / Middle East', terrain: 'Desert', flag: '🇦🇪', id: 1,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Dubai', vivillon: 'sandstorm',
    weatherSpring: {Cloudy: 0.125, Fog: 0.1, 'Heat Wave': 0.1, Rain: 0.025, Sandstorm: 0.125, Windy: 0.025},
    weatherSummer: {Cloudy: 0.125, Fog: 0.1, 'Heat Wave': 0.2, Rain: 0.025, Sandstorm: 0.125, Thunderstorm: 0.025, Windy: 0.025},
    weatherAutumn: {Cloudy: 0.125, Fog: 0.125, 'Heat Wave': 0.1, Rain: 0.025, Sandstorm: 0.125, Windy: 0.025},
    weatherWinter: {Cloudy: 0.125, Fog: 0.15, 'Heat Wave': 0.05, Rain: 0.025, Sandstorm: 0.125, Windy: 0.025},
  },
  'AR-BUE': {
    label: 'Buenos Aires', region: 'South America', terrain: 'Oceanic', flag: '🇦🇷', id: 2,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Argentina/Buenos_Aires', vivillon: 'continental',
    weatherAutumn: {"Cloudy":0.175, "Heat Wave":0.025, "Rain":0.1, "Fog":0.125, "Thunderstorm":0.05, "Snow":0.01},
    weatherWinter: {"Cloudy":0.2, "Diamond Dust":0.0015, "Snow":0.175, "Fog":0.15, "Rain":0.125},
    weatherSpring: {"Cloudy":0.175, "Rain":0.1, "Snow":0.025, "Thunderstorm":0.05, "Fog":0.125, "Heat Wave":0.025},
    weatherSummer: {"Cloudy":0.175, "Heat Wave":0.1, "Thunderstorm":0.1, "Fog":0.1, "Rain":0.075},
  },
  'AT-VIE': {
    label:"Vienna", region:"North Europe", terrain:"Urban", flag: '🇦🇹', id: 3,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Thunderstorm":0.05,"Fog":0.025,"Cloudy":0.2,"Rain":0.15, Windy: 0.025},
    weatherSummer:{"Cloudy":0.2,"Thunderstorm":0.1,"Rain":0.1,"Fog":0.01, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.2,"Thunderstorm":0.01,"Snow":0.025,"Fog":0.025,"Rain":0.1, Windy: 0.025},
    weatherWinter:{"Rain":0.1,"Fog":0.075,"Diamond Dust":0.0025,"Snow":0.175,"Cloudy":0.2, Windy: 0.025},
  },
  'AU-MEL': {
    label:"Melbourne", region:"Australia / New Zealand", terrain:"Oceanic", flag: '🇦🇺', id: 4,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Australia/Melbourne', vivillon: 'river',
    weatherAutumn:{"Heat Wave":0.025,"Thunderstorm":0.05,"Fog":0.1,"Cloudy":0.1,"Rain":0.05, Windy: 0.05},
    weatherWinter:{"Fog":0.15,"Diamond Dust":0.005,"Snow":0.1,"Rain":0.075,"Cloudy":0.15, Windy: 0.05},
    weatherSpring:{"Rain":0.1,"Fog":0.1,"Thunderstorm":0.05,"Cloudy":0.1, Windy: 0.05},
    weatherSummer:{"Heat Wave":0.05,"Cloudy":0.075,"Fog":0.075,"Thunderstorm":0.125,"Rain":0.025, Windy: 0.05},
  },
  'AU-SYD': {
    label:"Sydney", region:"Australia / New Zealand", terrain:"Oceanic", flag: '🇦🇺', id: 5,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Australia/Sydney', vivillon: 'river',
    weatherAutumn:{"Fog":0.1,"Cloudy":0.15,"Rain":0.1,"Thunderstorm":0.1, Windy: 0.05},
    weatherWinter:{"Rain":0.05,"Thunderstorm":0.05,"Fog":0.1,"Snow":0.15,"Cloudy":0.15, Windy: 0.05},
    weatherSpring:{"Rain":0.1,"Thunderstorm":0.1,"Snow":0.025,"Fog":0.1,"Cloudy":0.15, Windy: 0.05},
    weatherSummer:{"Fog":0.1,"Rain":0.1,"Cloudy":0.15,"Heat Wave":0.15,"Thunderstorm":0.2, Windy: 0.05},
  },
  'BE-BRU': {
    label:"Brussels", region:"North Europe", terrain:"Urban", flag: '🇧🇪', id: 6,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Brussels', vivillon: 'polar',
    weatherSpring:{Cloudy:0.25, Rain:0.1, Snow:0.025},
    weatherSummer:{"Thunderstorm":0.1,"Heat Wave":0.025,"Rain":0.05,"Cloudy":0.25},
    weatherAutumn:{"Cloudy":0.25,"Snow":0.025,"Rain":0.1},
    weatherWinter:{"Diamond Dust":0.005,"Cloudy":0.25,"Rain":0.05,"Snow":0.175}
  },
  'BE-GBL': {
    label:"Baudour", region:"North Europe", terrain:"Grasslands", flag: '🇧🇪', id: 7,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Brussels', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.2,"Heat Wave":0.01,"Rain":0.15},
    weatherSummer:{"Rain":0.05,"Heat Wave":0.075,"Cloudy":0.2,"Thunderstorm":0.125},
    weatherAutumn:{"Snow":0.025,"Rain":0.15,"Heat Wave":0.025,"Cloudy":0.2},
    weatherWinter:{"Diamond Dust":0.005,"Rain":0.05,"Snow":0.175,"Cloudy":0.225},
  },
  'BR-BHZ': {
    label:"Belo Horizonte", region:"South America", terrain:"Rainforest", mossyRock: true, flag: '🇧🇷', id: 8,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Sao_Paulo', vivillon: 'marine',
    weatherAutumn:{"Cloudy":0.1,"Thunderstorm":0.1,"Rain":0.1,"Fog":0.1},
    weatherWinter:{"Rain":0.175,"Cloudy":0.1,"Thunderstorm":0.025,"Fog":0.1},
    weatherSpring:{"Thunderstorm":0.05,"Rain":0.125,"Heat Wave":0.025,"Cloudy":0.1},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.15,"Cloudy":0.1,"Rain":0.05},
  },
  'BR-GRU': {
    label:"Sao Paulo", region:"South America", terrain:"Rainforest", mossyRock: true, flag: '🇧🇷', id: 9,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Sao_Paulo', vivillon: 'marine',
    weatherAutumn:{"Fog":0.15,"Rain":0.125,"Thunderstorm":0.125,"Heat Wave":0.025,"Cloudy":0.225},
    weatherWinter:{"Thunderstorm":0.025,"Rain":0.175,"Fog":0.175,"Cloudy":0.225},
    weatherSpring:{"Cloudy":0.225,"Heat Wave":0.025,"Thunderstorm":0.1,"Fog":0.15,"Rain":0.15},
    weatherSummer:{"Rain":0.1,"Cloudy":0.225,"Thunderstorm":0.15,"Fog":0.125,"Heat Wave":0.125},
  },
  'BR-PRA': {
    label:"Praja Grande", region:"South America", terrain:"Rainforest", mossyRock: true, flag: '🇧🇷', id: 10,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Sao_Paulo', vivillon: 'marine',
    weatherAutumn:{"Fog":0.15,"Cloudy":0.225,"Rain":0.125,"Heat Wave":0.05,"Thunderstorm":0.125},
    weatherWinter:{"Cloudy":0.225,"Thunderstorm":0.05,"Fog":0.175,"Rain":0.175},
    weatherSpring:{"Thunderstorm":0.1,"Fog":0.15,"Rain":0.15,"Cloudy":0.225,"Heat Wave":0.025},
    weatherSummer:{"Cloudy":0.225,"Heat Wave":0.1,"Rain":0.1,"Fog":0.125,"Thunderstorm":0.175},
  },
  'BR-RIO': {
    label:"Rio de Janeiro", region:"South America", terrain:"Rainforest", mossyRock: true, flag: '🇧🇷', id: 11,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Sao_Paulo', vivillon: 'marine',
    weatherAutumn:{"Cloudy":0.225,"Heat Wave":0.025,"Fog":0.075,"Rain":0.175,"Thunderstorm":0.125},
    weatherWinter:{"Cloudy":0.225,"Fog":0.1,"Thunderstorm":0.05,"Rain":0.2},
    weatherSpring:{"Thunderstorm":0.125,"Fog":0.075,"Cloudy":0.225,"Rain":0.175,"Heat Wave":0.025},
    weatherSummer:{"Fog":0.05,"Heat Wave":0.125,"Thunderstorm":0.175,"Cloudy":0.2,"Rain":0.1}
  },
  'BR-SAO': {
    label:"Sao Paulo", region:"South America", terrain:"Rainforest", mossyRock: true, flag: '🇧🇷', id: 12,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Sao_Paulo', vivillon: 'marine',
    weatherAutumn:{"Rain":0.15,"Cloudy":0.15,"Fog":0.1},
    weatherWinter:{"Cloudy":0.15,"Snow":0.025,"Fog":0.1,"Rain":0.125},
    weatherSpring:{"Rain":0.125,"Fog":0.1,"Heat Wave":0.025,"Thunderstorm":0.025,"Cloudy":0.15},
    weatherSummer:{"Cloudy":0.15,"Rain":0.075,"Thunderstorm":0.125,"Fog":0.1,"Heat Wave":0.1},
  },
  'CA-CAL': {
    label:"Calgary", region:"North America", terrain:"Mountain", magneticField: true, flag: '🇨🇦', id: 13,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'icysnow',
    weatherSpring:{"Rain":0.1,"Cloudy":0.15,"Snow":0.075,"Fog":0.075, Windy: 0.05},
    weatherSummer:{"Rain":0.075,"Fog":0.05,"Heat Wave":0.01,"Thunderstorm":0.075,"Cloudy":0.15, Windy: 0.05},
    weatherAutumn:{"Fog":0.075,"Rain":0.125,"Cloudy":0.175, Snow: 0.075, Windy: 0.05},
    weatherWinter:{"Fog":0.125,"Snow":0.25,"Cloudy":0.225,"Rain":0.05,"Diamond Dust":0.01, Windy: 0.05},
  },
  'CA-MON': {
    label:"Montreal", region:"North America", terrain:"Rural", flag: '🇨🇦', id: 14,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'icysnow',
    weatherSpring:{"Rain":0.1,"Snow":0.05,"Fog":0.05,"Cloudy":0.15,"Thunderstorm":0.05, Windy: 0.025},
    weatherSummer:{"Fog":0.05,"Rain":0.1,"Thunderstorm":0.1,"Cloudy":0.15, Windy: 0.025},
    weatherAutumn:{"Rain":0.15,"Snow":0.05,"Fog":0.05,"Cloudy":0.15, Windy: 0.025},
    weatherWinter:{"Diamond Dust":0.01,"Rain":0.05,"Fog":0.05,"Cloudy":0.15,"Snow":0.2, Windy: 0.025},
  },
  'CA-OTT': {
    label:"Ottawa", region:"North America", terrain:"Grasslands", flag: '🇨🇦', id: 15,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'icysnow',
    weatherSpring:{"Fog":0.05,"Cloudy":0.2,"Rain":0.1,"Snow":0.05, Windy: 0.025},
    weatherSummer:{"Cloudy":0.175,"Rain":0.1,"Thunderstorm":0.05,"Heat Wave":0.025,"Fog":0.025, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.2,"Snow":0.05,"Fog":0.075,"Rain":0.1, Windy: 0.025},
    weatherWinter:{"Cloudy":0.225,"Snow":0.225,"Diamond Dust":0.008,"Fog":0.125, Windy: 0.025},
  },
  'CA-TOR': {
    label:"Toronto", region:"North America", terrain:"Bay", flag: '🇨🇦', id: 16,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'icysnow',
    weatherWinter:{"Rain":0.025,"Diamond Dust":0.0075,"Fog":0.175,"Cloudy":0.25,"Snow":0.225, Windy: 0.025},
    weatherAutumn:{"Rain":0.125,"Cloudy":0.225,"Snow":0.05,"Fog":0.125, Windy: 0.025},
    weatherSpring:{"Rain":0.15,"Fog":0.125,"Snow":0.05,"Cloudy":0.2, Windy: 0.025},
    weatherSummer:{"Heat Wave":0.025,"Rain":0.1,"Cloudy":0.2,"Fog":0.1,"Thunderstorm":0.075, Windy: 0.025}
  },
  'CA-VAN': {
    label:"Vancouver", region:"North America", terrain:"Bay", flag: '🇨🇦', id: 17,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'icysnow',
    weatherSpring:{"Fog":0.2,"Cloudy":0.25,"Rain":0.125,"Snow":0.025, Windy: 0.025},
    weatherSummer:{"Heat Wave":0.025,"Thunderstorm":0.15,"Fog":0.15,"Cloudy":0.25,"Rain":0.1, Windy: 0.025},
    weatherAutumn:{"Snow":0.025,"Cloudy":0.275,"Rain":0.125,"Fog":0.175, Windy: 0.025},
    weatherWinter:{"Snow":0.175,"Diamond Dust":0.005,"Rain":0.05,"Cloudy":0.3,"Fog":0.225, Windy: 0.025},
  },
  'CA-WAT': {
    label:"Waterloo", region:"North America", terrain:"Grasslands", flag: '🇨🇦', id: 18,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'icysnow',
    weatherSpring:{"Snow":0.025,"Fog":0.075,"Cloudy":0.2,"Rain":0.1, Windy: 0.025},
    weatherSummer:{"Cloudy":0.2,"Thunderstorm":0.075,"Rain":0.075,"Fog":0.05,"Heat Wave":0.075, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.225,"Rain":0.1,"Snow":0.025,"Thunderstorm":0.025,"Fog":0.075, Windy: 0.025},
    weatherWinter:{"Diamond Dust":0.0075,"Cloudy":0.25,"Fog":0.1,"Rain":0.075,"Snow":0.2, Windy: 0.025},
  },
  'CA-YEG': {
    label:"Edmonton", region:"North America", terrain:"Rural", flag: '🇨🇦', id: 19,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'icysnow',
    weatherSpring:{"Fog":0.025,"Cloudy":0.125,"Diamond Dust":0.001,"Rain":0.075,"Snow":0.075, Windy: 0.025},
    weatherSummer:{"Fog":0.01,"Rain":0.075,"Thunderstorm":0.05,"Cloudy":0.15, Windy: 0.025},
    weatherAutumn:{"Rain":0.075,"Fog":0.025,"Snow":0.075,"Cloudy":0.15, Windy: 0.025},
    weatherWinter:{"Fog":0.05,"Cloudy":0.175,"Diamond Dust":0.01,"Snow":0.275,"Rain":0.05, Windy: 0.025},
  },
  'CH-ZRH': {
    label:"Zürich", region:"North Europe", terrain:"Mountain", flag: '🇨🇭', id: 20,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Zurich', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.25,"Rain":0.1,"Fog":0.05,"Diamond Dust":0.001,"Snow":0.1, Windy: 0.05},
    weatherSummer:{"Cloudy":0.25,"Rain":0.1,"Fog":0.1,"Thunderstorm":0.1,"Heat Wave":0.05, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.25,"Rain":0.1,"Snow":0.075,"Thunderstorm":0.05,"Fog":0.1,"Diamond Dust":0.001, Windy: 0.05},
    weatherWinter:{"Cloudy":0.2,"Diamond Dust":0.025,"Fog":0.05,"Snow":0.25, Windy: 0.05},
  },
  'CL-SCL': {
    label:"Santiago", region:"South America", terrain:"Mountain", flag: '🇨🇱', id: 21,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Santiago', vivillon: 'marine',
    weatherAutumn:{"Fog":0.125,"Rain":0.1,"Thunderstorm":0.05,"Cloudy":0.2, Snow: 0.01, Windy: 0.025},
    weatherWinter:{"Snow":0.125,"Rain":0.075,"Fog":0.15,"Diamond Dust":0.001,"Cloudy":0.225, Windy: 0.025},
    weatherSpring:{"Snow":0.025,"Cloudy":0.15,"Rain":0.125,"Fog":0.125,"Heat Wave":0.01, Windy: 0.025},
    weatherSummer:{"Rain":0.075,"Fog":0.1,"Cloudy":0.175,"Heat Wave":0.075,"Thunderstorm":0.15, Windy: 0.025},
  },
  'CN-GUA': {
    label:"Guangzhou", region:"Asia", terrain:"Urban", flag: '🇨🇳', id: 22,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Shanghai', vivillon: 'continental',
    weatherSpring:{"Heat Wave":0.025,"Rain":0.1,"Thunderstorm":0.025,"Cloudy":0.15,"Fog":0.15},
    weatherSummer:{"Fog":0.175,"Thunderstorm":0.1,"Cloudy":0.15,"Heat Wave":0.1,"Rain":0.05},
    weatherAutumn:{"Thunderstorm":0.025,"Rain":0.125,"Fog":0.15,"Heat Wave":0.025,"Cloudy":0.15},
    weatherWinter:{"Rain":0.125,"Snow":0.125,"Cloudy":0.175,"Fog":0.175,"Diamond Dust":0.0025},
  },
  'CN-PEK': {
    label:"Beijing", region:"Asia", terrain:"Urban", flag: '🇨🇳', id: 23,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Shanghai', vivillon: 'continental',
    weatherSpring:{"Heat Wave":0.025,"Snow":0.025,"Rain":0.1,"Fog":0.2,"Cloudy":0.2},
    weatherSummer:{"Heat Wave":0.1,"Fog":0.25,"Thunderstorm":0.1,"Cloudy":0.2,"Rain":0.075},
    weatherAutumn:{"Thunderstorm":0.025,"Snow":0.025,"Cloudy":0.2,"Fog":0.2,"Rain":0.1},
    weatherWinter:{"Snow":0.15,"Cloudy":0.225,"Diamond Dust":0.0025,"Rain":0.05,"Fog":0.2},
  },
  'CN-SHA': {
    label:"Shanghai", region:"Asia", terrain:"Urban", flag: '🇨🇳', id: 24,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Shanghai', vivillon: 'continental',
    weatherSpring:{"Heat Wave":0.025,"Cloudy":0.2,"Rain":0.1,"Fog":0.15},
    weatherSummer:{"Heat Wave":0.125,"Cloudy":0.2,"Thunderstorm":0.1,"Rain":0.1,"Fog":0.2},
    weatherAutumn:{"Fog":0.2,"Thunderstorm":0.025,"Cloudy":0.2,"Rain":0.1},
    weatherWinter:{"Fog":0.225,"Snow":0.1,"Cloudy":0.2,"Rain":0.05}
  },
  'CN-SZX': {
    label:"Shenzhen", region:"Asia", terrain:"Urban", flag: '🇨🇳', id: 25,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Shanghai', vivillon: 'continental',
    weatherSpring:{"Rain":0.125,"Cloudy":0.175,"Heat Wave":0.025,"Fog":0.15},
    weatherSummer:{"Fog":0.15,"Thunderstorm":0.1,"Rain":0.1,"Heat Wave":0.1,"Cloudy":0.175},
    weatherAutumn:{"Cloudy":0.175,"Heat Wave":0.01,"Rain":0.125,"Fog":0.15,"Thunderstorm":0.025},
    weatherWinter:{"Fog":0.175,"Diamond Dust":0.0025,"Snow":0.1,"Cloudy":0.2,"Rain":0.1},
  },
  'CO-BOG': {
    label:"Bogota", region:"South America", terrain:"Rainforest", flag: '🇨🇴', id: 26,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Bogota', vivillon: 'archipelago',
    weatherAutumn:{"Rain":0.1,"Cloudy":0.15,"Thunderstorm":0.2,"Sunny":0.5},
    weatherWinter:{"Thunderstorm":0.25,"Sunny":0.5,"Rain":0.05,"Snow":0.01},
    weatherSpring:{"Rain":0.1,"Sunny":0.5,"Heat Wave":0.05,"Thunderstorm":0.2,"Cloudy":0.1},
    weatherSummer:{"Thunderstorm":0.25,"Heat Wave":0.2,"Rain":0.1,"Cloudy":0.1,"Sunny":0.35},
  },
  'CZ-PRG': {
    label:"Prague", region: "North Europe", terrain:"Grasslands", flag: '🇨🇿', id: 27,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Prague', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.25,"Thunderstorm":0.025,"Rain":0.125, Snow: 0.01, Windy: 0.025},
    weatherSummer:{"Rain":0.1,"Heat Wave":0.025,"Thunderstorm":0.1,"Cloudy":0.25, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.275,"Rain":0.125,"Thunderstorm":0.025, Snow: 0.01, Windy: 0.025},
    weatherWinter:{"Diamond Dust":0.005,"Cloudy":0.275,"Snow":0.125,"Rain":0.075, Windy: 0.025},
  },
  'DE-BER': {
    label:"Berlin", region:"North Europe", terrain:"Urban", flag: '🇩🇪', id: 28,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Berlin', vivillon: 'continental',
    weatherSpring:{"Cloudy":0.225,"Rain":0.1,"Snow":0.025},
    weatherSummer:{"Heat Wave":0.025,"Rain":0.075,"Thunderstorm":0.075,"Cloudy":0.225},
    weatherAutumn:{"Rain":0.1,"Snow":0.025,"Cloudy":0.225},
    weatherWinter:{"Diamond Dust":0.005,"Rain":0.1,"Cloudy":0.25,"Snow":0.2},
  },
  'DE-FRA': {
    label:"Frankfurt", region:"North Europe", terrain:"Grasslands", flag: '🇩🇪', id: 29,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Berlin', vivillon: 'continental',
    weatherSpring:{"Cloudy":0.25,"Fog":0.05,"Thunderstorm":0.01,"Rain":0.15, Snow: 0.01, Windy: 0.03},
    weatherSummer:{"Cloudy":0.25,"Thunderstorm":0.1,"Heat Wave":0.075,"Rain":0.075, Windy: 0.03},
    weatherAutumn:{"Fog":0.075,"Rain":0.1,"Cloudy":0.25,"Snow":0.025,"Thunderstorm":0.025, Windy: 0.03},
    weatherWinter:{"Cloudy":0.275,"Diamond Dust":0.005,"Rain":0.05,"Snow":0.175,"Fog":0.125, Windy: 0.03},
  },
  'DE-HAM': {
    label:"Hamburg", region:"North Europe", terrain:"Bay", flag: '🇩🇪', id: 30,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Berlin', vivillon: 'continental',
    weatherSpring:{"Snow":0.025,"Fog":0.1,"Cloudy":0.15,"Rain":0.1, Windy: 0.025},
    weatherSummer:{"Fog":0.1,"Cloudy":0.15,"Rain":0.05,"Thunderstorm":0.1, Windy: 0.025},
    weatherAutumn:{"Rain":0.1,"Thunderstorm":0.05,"Fog":0.1,"Cloudy":0.15, Snow: 0.05, Windy: 0.025},
    weatherWinter:{"Cloudy":0.15,"Fog":0.1,"Diamond Dust":0.005,"Snow":0.2,"Rain":0.05, Windy: 0.025},
  },
  'DE-MUC': {
    label:"Munich", region:"North Europe", terrain:"Urban", flag: '🇩🇪', id: 31,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Berlin', vivillon: 'continental',
    weatherSpring:{"Cloudy":0.15,"Rain":0.1,"Thunderstorm":0.05,"Fog":0.025},
    weatherSummer:{"Fog":0.025,"Thunderstorm":0.125,"Heat Wave":0.075,"Rain":0.05,"Cloudy":0.15},
    weatherAutumn:{"Fog":0.025,"Rain":0.1,"Cloudy":0.15, Snow: 0.025},
    weatherWinter:{"Fog":0.05,"Rain":0.05,"Cloudy":0.15,"Snow":0.1}
  },
  'DK-AAR': {
    label:"Aarhus", region:"North Europe", terrain:"Bay", flag: '🇩🇰', id: 32,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'continental',
    weatherSpring:{"Fog":0.15,"Rain":0.175,"Cloudy":0.25,"Snow":0.075, Windy: 0.03},
    weatherSummer:{"Rain":0.15,"Fog":0.1,"Thunderstorm":0.05,"Cloudy":0.25, Windy: 0.03},
    weatherAutumn:{"Thunderstorm":0.01,"Snow":0.075,"Rain":0.15,"Fog":0.15,"Cloudy":0.25, Windy: 0.03},
    weatherWinter:{"Snow":0.25,"Diamond Dust":0.0085,"Fog":0.2,"Cloudy":0.25,"Rain":0.05, Windy: 0.03},
  },
  'DK-BLL': {
    label:"Frederica", region:"North Europe", terrain:"Bay", flag: '🇩🇰', id: 33,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'continental',
    weatherSpring:{"Fog":0.15,"Rain":0.18,"Cloudy":0.25,"Snow":0.07, Windy: 0.03},
    weatherSummer:{"Rain":0.16,"Fog":0.1,"Thunderstorm":0.06,"Cloudy":0.25, Windy: 0.03},
    weatherAutumn:{"Thunderstorm":0.02,"Snow":0.07,"Rain":0.16,"Fog":0.15,"Cloudy":0.25, Windy: 0.03},
    weatherWinter:{"Snow":0.225,"Diamond Dust":0.008,"Fog":0.2,"Cloudy":0.25,"Rain":0.065, Windy: 0.03},
  },
  'DK-CPH': {
    label:"Copenhagen", region:"North Europe", terrain:"Bay", flag: '🇩🇰', id: 34,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'continental',
    weatherSpring:{"Rain":0.15,"Fog":0.1,"Cloudy":0.2,"Snow":0.05, Windy: 0.03},
    weatherSummer:{"Heat Wave":0.01,"Rain":0.125,"Cloudy":0.2,"Fog":0.075,"Thunderstorm":0.1, Windy: 0.03},
    weatherAutumn:{"Thunderstorm":0.025,"Rain":0.125,"Snow":0.05,"Fog":0.075,"Cloudy":0.2, Windy: 0.03},
    weatherWinter:{"Diamond Dust":0.0075,"Cloudy":0.25,"Fog":0.125,"Rain":0.05,"Snow":0.2, Windy: 0.03},
  },
  'EG-CAI': {
    label:"Cairo", region:"Mediterranean", terrain:"Bay", flag: '🇪🇬', id: 35,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'marine',
    weatherSpring:{"Fog":0.1,"Sandstorm":0.125,"Cloudy":0.15,"Heat Wave":0.025,"Rain":0.05, Windy: 0.075},
    weatherSummer:{"Sandstorm":0.125,"Cloudy":0.175,"Rain":0.05,"Fog":0.1,"Heat Wave":0.075, Windy: 0.075},
    weatherAutumn:{"Rain":0.05,"Cloudy":0.15,"Sandstorm":0.125,"Fog":0.1,"Heat Wave":0.025, Windy: 0.075},
    weatherWinter:{"Cloudy":0.15,"Fog":0.15,"Sandstorm":0.125,"Rain":0.05,"Snow":0.01, Windy: 0.075},
  },
  'ES-MAD': {
    label:"Madrid", region:"North Europe", terrain:"Rural", flag: '🇪🇸', id: 36,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'marine',
    weatherSpring:{"Rain":0.15,"Heat Wave":0.025,"Thunderstorm":0.025,"Cloudy":0.15, Snow: 0.01, Windy: 0.025},
    weatherSummer:{"Cloudy":0.15,"Thunderstorm":0.1,"Rain":0.075,"Heat Wave":0.1, Windy: 0.025},
    weatherAutumn:{"Thunderstorm":0.025,"Rain":0.1,"Cloudy":0.15, Snow: 0.01, Windy: 0.025},
    weatherWinter:{"Rain":0.075,"Diamond Dust":0.004,"Cloudy":0.175,"Snow":0.125, Windy: 0.025},
  },
  'ES-MLG': {
    label:"Malaga", region:"Mediterranean", terrain:"Beach", flag: '🇪🇸', id: 37,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'marine',
    weatherSpring:{"Thunderstorm":0.01,"Cloudy":0.1,"Heat Wave":0.01,"Fog":0.11,"Rain":0.1, Sandstorm: 0.05, Windy: 0.05},
    weatherSummer:{"Heat Wave":0.125,"Thunderstorm":0.1,"Fog":0.075,"Cloudy":0.1,"Rain":0.075, Sandstorm: 0.05, Windy: 0.05},
    weatherAutumn:{"Heat Wave":0.01,"Cloudy":0.125,"Thunderstorm":0.05,"Rain":0.075,"Fog":0.1, Sandstorm: 0.05, Windy: 0.05},
    weatherWinter:{"Rain":0.125,"Fog":0.125,"Cloudy":0.15,"Snow":0.025, Sandstorm: 0.05, Windy: 0.05},
  },
  'ES-REMOTE-GEN': {
    label:"Spain (Remote)", region:"North Europe", terrain:"Grasslands", flag: '🇪🇸', id: 38,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'meadow',
    weatherSpring:{"Cloudy":0.15,"Thunderstorm":0.05,"Rain":0.15,"Fog":0.1},
    weatherSummer:{"Rain":0.1,"Cloudy":0.15,"Heat Wave":0.05,"Thunderstorm":0.15,"Fog":0.1},
    weatherAutumn:{"Thunderstorm":0.025,"Fog":0.1,"Cloudy":0.15,"Rain":0.15},
    weatherWinter:{"Rain":0.05,"Fog":0.15,"Snow":0.15,"Cloudy":0.2},
  },
  'FI-HEL': {
    label:"Helsinki", region:"North Europe", terrain:"Bay", icyRock: true, flag: '🇫🇮', id: 39,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'icysnow',
    weatherSpring:{"Fog":0.1,"Snow":0.05,"Rain":0.1,"Cloudy":0.2},
    weatherSummer:{"Cloudy":0.2,"Rain":0.1,"Fog":0.075,"Thunderstorm":0.1},
    weatherAutumn:{"Cloudy":0.2,"Snow":0.05,"Rain":0.1,"Thunderstorm":0.05,"Fog":0.125},
    weatherWinter:{"Fog":0.15,"Cloudy":0.2,"Diamond Dust":0.005,"Snow":0.2,"Rain":0.05},
  },
  'FI-LPP': {
    label:"Hamina", region:"North Europe", terrain:"Bay", icyRock: true, flag: '🇫🇮', id: 40,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'icysnow',
    weatherSpring:{"Rain":0.15,"Cloudy":0.225,"Fog":0.125,"Snow":0.075},
    weatherSummer:{"Cloudy":0.2,"Thunderstorm":0.1,"Fog":0.1,"Rain":0.125},
    weatherAutumn:{"Thunderstorm":0.025,"Cloudy":0.2,"Snow":0.05,"Rain":0.15,"Fog":0.125},
    weatherWinter:{"Fog":0.175,"Diamond Dust":0.008,"Rain":0.05,"Snow":0.225,"Cloudy":0.25},
  },
  'FR-GNB': {
    label:"Grenoble", region:"North Europe", terrain: "Mountain", flag: '🇫🇷', id: 41,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'meadow',
    weatherSpring:{"Rain":0.125,"Thunderstorm":0.01,"Snow":0.05,"Cloudy":0.2, Windy: 0.05},
    weatherSummer:{"Rain":0.1,"Thunderstorm":0.1,"Cloudy":0.2,"Heat Wave":0.1, Windy: 0.05},
    weatherAutumn:{"Rain":0.15,"Thunderstorm":0.025,"Snow":0.05,"Cloudy":0.2, Windy: 0.05},
    weatherWinter:{"Cloudy":0.2,"Snow":0.2,"Diamond Dust":0.005,"Rain":0.05, Windy: 0.05},
  },
  'FR-PAR': {
    label:"Paris", region:"North Europe", terrain:"Gardens", flag: '🇫🇷', id: 42,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'meadow', flower: 'blue',
    weatherSpring:{"Cloudy":0.1,"Thunderstorm":0.1,"Rain":0.1, Snow: 0.01},
    weatherSummer:{"Heat Wave":0.1,"Rain":0.1,"Thunderstorm":0.15,"Cloudy":0.1},
    weatherAutumn:{"Rain":0.1,"Thunderstorm":0.1,"Cloudy":0.1,"Heat Wave":0.05, Snow: 0.025},
    weatherWinter:{"Diamond Dust":0.01,"Rain":0.05,"Cloudy":0.15,"Snow":0.1,},
  },
  'FR-RNS': {
    label:"Rennes", region:"North Europe", terrain:"Gardens", flag: '🇫🇷', id: 43,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'meadow', flower: 'orange',
    weatherSpring:{"Thunderstorm":0.025,"Rain":0.1,"Cloudy":0.2, Snow: 0.01},
    weatherSummer:{"Rain":0.05,"Thunderstorm":0.1,"Cloudy":0.2,"Heat Wave":0.05},
    weatherAutumn:{"Rain":0.075,"Thunderstorm":0.025,"Cloudy":0.2,"Snow":0.025},
    weatherWinter:{"Cloudy":0.2,"Diamond Dust":0.0025,"Rain":0.05,"Snow":0.15},
  },
  'GH-ACC': {
    label:"Accra", region:"Africa / Middle East", terrain:"Grasslands", flag: '🇬🇭', id: 44,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Etc/GMT', vivillon: 'jungle',
    weatherSpring:{"Heat Wave":0.1,"Cloudy":0.15,"Fog":0.15,"Rain":0.1,"Thunderstorm":0.1, Windy: 0.05},
    weatherSummer:{"Cloudy":0.15,"Rain":0.01,"Fog":0.15,"Heat Wave":0.2,"Thunderstorm":0.2, Windy: 0.05},
    weatherAutumn:{"Fog":0.15,"Rain":0.1,"Thunderstorm":0.1,"Heat Wave":0.1,"Cloudy":0.15, Windy: 0.05},
    weatherWinter:{"Fog":0.15,"Heat Wave":0.05,"Thunderstorm":0.025,"Cloudy":0.15,"Rain":0.15, Windy: 0.05},
  },
  'GR-ATH': {
    label:"Athens", region:"Mediterranean", terrain:"Bay", flag: '🇬🇷', id: 45,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.2,"Fog":0.1,"Rain":0.125,"Thunderstorm":0.05,"Heat Wave":0.05, Windy: 0.05},
    weatherSummer:{"Rain":0.1,"Cloudy":0.2,"Heat Wave":0.125,"Thunderstorm":0.125,"Fog":0.075, Windy: 0.05},
    weatherAutumn:{"Fog":0.1,"Rain":0.1,"Cloudy":0.2,"Thunderstorm":0.025, Windy: 0.05},
    weatherWinter:{"Cloudy":0.225,"Rain":0.1,"Fog":0.15,"Diamond Dust":0.005,"Snow":0.125, Windy: 0.05},
  },
  'HK-HKG': {
    label:"Hong Kong", region:"Asia", terrain:"Urban", flag: '🇭🇰', id: 46,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Hong_Kong', vivillon: 'monsoon',
    weatherSpring:{"Heat Wave":0.025,"Rain":0.1,"Fog":0.15,"Thunderstorm":0.025,"Cloudy":0.15},
    weatherSummer:{"Fog":0.125,"Heat Wave":0.075,"Thunderstorm":0.1,"Rain":0.05,"Cloudy":0.15},
    weatherAutumn:{"Rain":0.1,"Fog":0.15,"Cloudy":0.15,"Thunderstorm":0.025},
    weatherWinter:{"Rain":0.1,"Fog":0.175,"Snow":0.125,"Cloudy":0.175,"Diamond Dust":0.001},
  },
  'HR-ZAG': {
    label:"Zagreb", terrain:"Grasslands", region: "Mediterranean", flag: '🇭🇷', id: 47,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Rain":0.1,"Cloudy":0.15,"Thunderstorm":0.05,"Fog":0.1, Windy: 0.025},
    weatherSummer:{"Cloudy":0.15,"Heat Wave":0.125,"Fog":0.05,"Rain":0.1,"Thunderstorm":0.125, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.15,"Rain":0.15,"Fog":0.1, Windy: 0.025},
    weatherWinter:{"Diamond Dust":0.001,"Cloudy":0.15,"Fog":0.125,"Snow":0.125,"Rain":0.075, Windy: 0.025},
  },
  'HU-BUD': {
    label:"Budapest", region:"North Europe", terrain:"Rural", flag: '🇭🇺', id: 48,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Rain":0.125,"Heat Wave":0.025,"Cloudy":0.2,"Thunderstorm":0.025, Windy: 0.025},
    weatherSummer:{"Cloudy":0.2,"Thunderstorm":0.1,"Rain":0.1,"Heat Wave":0.1, Windy: 0.025},
    weatherAutumn:{"Thunderstorm":0.025,"Cloudy":0.2,"Rain":0.1, Snow: 0.025, Windy: 0.025},
    weatherWinter:{"Diamond Dust":0.0025,"Cloudy":0.2,"Snow":0.15,"Rain":0.05, Windy: 0.025},
  },
  'ID-CGK': {
    label:"Jakarta", region:"Pacific Islands", terrain:"Tropical", flag: '🇮🇩', id: 49,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Asia/Jakarta', vivillon: 'sun',
    weatherAutumn:{"Cloudy":0.1,"Heat Wave":0.1,"Fog":0.15,"Thunderstorm":0.05,"Rain":0.15, Windy: 0.01},
    weatherWinter:{"Thunderstorm":0.05,"Fog":0.15,"Cloudy":0.1,"Rain":0.2, Windy: 0.01},
    weatherSpring:{"Rain":0.15,"Fog":0.15,"Heat Wave":0.05,"Cloudy":0.1,"Thunderstorm":0.1, Windy: 0.01},
    weatherSummer:{"Rain":0.1,"Heat Wave":0.15,"Thunderstorm":0.2,"Cloudy":0.1,"Fog":0.15, Windy: 0.01},
  },
  'IE-DUB': {
    label:"Dublin", region:"North Europe", terrain:"Grasslands", flag: '🇮🇪', id: 50,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Dublin', vivillon: 'garden',
    weatherSpring:{"Fog":0.05,"Thunderstorm":0.15,"Cloudy":0.2,"Rain":0.15, Snow: 0.025, Windy: 0.025},
    weatherSummer:{"Fog":0.05,"Cloudy":0.2,"Thunderstorm":0.2,"Heat Wave":0.1,"Rain":0.1, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.2,"Snow":0.075,"Fog":0.1,"Thunderstorm":0.15,"Rain":0.15, Windy: 0.025},
    weatherWinter:{"Rain":0.05,"Cloudy":0.2,"Diamond Dust":0.01,"Fog":0.1,"Snow":0.25,"Thunderstorm":0.05, Windy: 0.025},
  },
  'IL-HFA': {
    label:"Haifa", region:"Africa / Middle East", terrain:"Desert", flag: '🇮🇱', id: 51,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Jerusalem', vivillon: 'sandstorm',
    weatherSpring:{"Sandstorm":0.125,"Fog":0.025,"Cloudy":0.05,"Rain":0.025, Windy: 0.03},
    weatherSummer:{"Cloudy":0.05,"Sandstorm":0.125,"Fog":0.025,"Thunderstorm":0.05,"Rain":0.01,"Heat Wave":0.05, Windy: 0.03},
    weatherAutumn:{"Sandstorm":0.125,"Cloudy":0.05,"Rain":0.025,"Fog":0.025,"Heat Wave":0.025, Windy: 0.03},
    weatherWinter:{"Fog":0.025,"Rain":0.025,"Cloudy":0.05,"Sandstorm":0.125, Windy: 0.03}
  },
  'IL-TLV': {
    label:"Tel Aviv", region:"Africa / Middle East", terrain:"Desert", flag: '🇮🇱', id: 52,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Jerusalem', vivillon: 'sandstorm',
    weatherSpring:{"Heat Wave":0.1,"Sandstorm":0.125,"Fog":0.05,"Cloudy":0.05,"Rain":0.01, Windy: 0.05},
    weatherSummer:{"Sandstorm":0.125,"Cloudy":0.05,"Heat Wave":0.25,"Fog":0.05,"Rain":0.05, Windy: 0.05},
    weatherAutumn:{"Sandstorm":0.125,"Heat Wave":0.1,"Cloudy":0.05,"Fog":0.05,"Rain":0.05, Windy: 0.05},
    weatherWinter:{"Rain":0.01,"Fog":0.05,"Cloudy":0.05,"Sandstorm":0.125, Windy: 0.05}
  },
  'IN-BLR': {
    label:"Bangalore", region:"Asia", terrain:"Urban", flag: '🇮🇳', id: 53,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Asia/Kolkata', vivillon: 'monsoon',
    weatherSpring:{"Rain":0.1,"Cloudy":0.075,"Fog":0.075},
    weatherSummer:{"Cloudy":0.075,"Rain":0.05,"Fog":0.075, 'Heat Wave': 0.025, 'Thunderstorm': 0.1},
    weatherAutumn:{"Cloudy":0.075,"Rain":0.1,"Fog":0.075,"Heat Wave":0.05, 'Thunderstorm': 0.1},
    weatherWinter:{"Heat Wave":0.15,"Rain":0.05,"Cloudy":0.075,"Fog":0.075}
  },
  'IN-HYD': {
    label:"Hyderabad", region:"Asia", terrain:"Urban", flag: '🇮🇳', id: 54,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Asia/Kolkata', vivillon: 'monsoon',
    weatherSpring:{"Rain":0.125,"Cloudy":0.075,"Fog":0.075},
    weatherSummer:{"Cloudy":0.075,"Rain":0.05,"Fog":0.075, 'Thunderstorm': 0.1, "Heat Wave":0.1},
    weatherAutumn:{"Cloudy":0.075,"Rain":0.05,"Fog":0.075,"Heat Wave":0.025, 'Thunderstorm': 0.05},
    weatherWinter:{"Rain":0.1,"Cloudy":0.075,"Fog":0.075}
  },
  'IT-MIL': {
    label:"Milan", region:"North Europe", terrain:"Grasslands", flag: '🇮🇹', id: 55,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'marine',
    weatherSpring:{"Thunderstorm":0.05,"Heat Wave":0.025,"Cloudy":0.125,"Rain":0.125, Snow: 0.01, Windy: 0.05},
    weatherSummer:{"Thunderstorm":0.1,"Cloudy":0.125,"Heat Wave":0.1,"Rain":0.125, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.125,"Heat Wave":0.025,"Rain":0.15, Snow: 0.025, Windy: 0.05},
    weatherWinter:{"Rain":0.1,"Snow":0.175,"Cloudy":0.175,"Diamond Dust":0.005, Windy: 0.05},
  },
  'IT-ROM': {
    label:"Rome", region:"Mediterranean", terrain:"Gardens", flag: '🇮🇹', id: 56,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'marine', flower: 'red',
    weatherSpring:{"Heat Wave":0.05,"Thunderstorm":0.05,"Rain":0.1,"Cloudy":0.15, Windy: 0.05},
    weatherSummer:{"Rain":0.1,"Cloudy":0.15,"Thunderstorm":0.15,"Heat Wave":0.15, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.15,"Thunderstorm":0.1,"Rain":0.1,"Heat Wave":0.05, Snow: 0.025, Windy: 0.05},
    weatherWinter:{"Snow":0.1,"Rain":0.05,"Thunderstorm":0.05,"Cloudy":0.15, Windy: 0.05},
  },
  'JP-FUK': {
    label:"Fukuoka", region:"Asia", terrain:"Beach", flag: '🇯🇵', id: 57,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Tokyo', vivillon: 'elegant',
    weatherSpring:{"Rain":0.15,"Snow":0.025,"Cloudy":0.15,"Fog":0.1, Sandstorm: 0.025},
    weatherSummer:{"Rain":0.1,"Thunderstorm":0.1,"Fog":0.075,"Heat Wave":0.05,"Cloudy":0.15, Sandstorm: 0.025},
    weatherAutumn:{"Rain":0.125,"Snow":0.025,"Fog":0.1,"Cloudy":0.15, Sandstorm: 0.025},
    weatherWinter:{"Cloudy":0.2,"Diamond Dust":0.0025,"Snow":0.15,"Rain":0.05,"Fog":0.15, Sandstorm: 0.025},
  },
  'JP-KIX': {
    label:"Sanda", region:"Asia", terrain:"Rural", flag: '🇯🇵', id: 58,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Tokyo', vivillon: 'elegant',
    weatherSpring:{"Snow":0.025,"Rain":0.1,"Fog":0.01,"Cloudy":0.125},
    weatherSummer:{"Thunderstorm":0.1,"Fog":0.01,"Rain":0.1,"Cloudy":0.1},
    weatherAutumn:{"Rain":0.125,"Cloudy":0.125,"Snow":0.025,"Fog":0.02},
    weatherWinter:{"Diamond Dust":0.0025,"Snow":0.15,"Rain":0.075,"Fog":0.025,"Cloudy":0.15},
  },
  'JP-NRT': {
    label:"Chiba", region:"Asia", terrain:"Urban", flag: '🇯🇵', id: 59,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Tokyo', vivillon: 'elegant',
    weatherSpring:{"Snow":0.01,"Cloudy":0.15,"Rain":0.125,"Fog":0.1},
    weatherSummer:{"Fog":0.075,"Rain":0.1,"Thunderstorm":0.1,"Cloudy":0.15,"Heat Wave":0.05},
    weatherAutumn:{"Cloudy":0.175,"Fog":0.1,"Rain":0.125,"Snow":0.025},
    weatherWinter:{"Diamond Dust":0.004,"Snow":0.15,"Fog":0.125,"Cloudy":0.2,"Rain":0.075},
  },
  'JP-OSA': {
    label:"Osaka", region:"Asia", terrain:"Beach", flag: '🇯🇵', id: 60,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Tokyo', vivillon: 'elegant',
    weatherSpring:{"Snow":0.025,"Rain":0.125,"Fog":0.1,"Cloudy":0.175, Sandstorm: 0.025},
    weatherSummer:{"Rain":0.1,"Thunderstorm":0.1,"Cloudy":0.175,"Heat Wave":0.025,"Fog":0.1, Sandstorm: 0.025},
    weatherAutumn:{"Fog":0.125,"Rain":0.125,"Cloudy":0.2,"Thunderstorm":0.025,"Snow":0.03, Sandstorm: 0.025},
    weatherWinter:{"Snow":0.125,"Diamond Dust":0.002,"Fog":0.15,"Cloudy":0.25,"Rain":0.1, Sandstorm: 0.025},
  },
  'JP-TOK': {
    label:"Tokyo", region:"Asia", terrain:"Urban", flag: '🇯🇵', id: 61,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Tokyo', vivillon: 'elegant',
    weatherSpring:{"Thunderstorm":0.05,"Rain":0.05,"Snow":0.05,"Fog":0.05,"Cloudy":0.2},
    weatherSummer:{"Cloudy":0.2,"Thunderstorm":0.1,"Heat Wave":0.1,"Rain":0.1,"Fog":0.05},
    weatherAutumn:{"Cloudy":0.2,"Thunderstorm":0.05,"Snow":0.05,"Fog":0.05,"Rain":0.1},
    weatherWinter:{"Rain":0.05,"Snow":0.2,"Thunderstorm":0.05,"Cloudy":0.2,"Fog":0.05,"Diamond Dust":0.01},
  },
  'KE-NBO': {
    label:"Nairobi", region:"Africa / Middle East", terrain:"Grasslands", flag: '🇰🇪', id: 62,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Africa/Nairobi', vivillon: 'river',
    weatherAutumn:{"Thunderstorm":0.075,"Rain":0.1,"Cloudy":0.15,"Heat Wave":0.025, Windy: 0.025},
    weatherWinter:{"Thunderstorm":0.125,"Cloudy":0.2,"Heat Wave":0.1,"Rain":0.075, Windy: 0.025},
    weatherSpring:{"Cloudy":0.175,"Heat Wave":0.025,"Rain":0.1,"Thunderstorm":0.025, Windy: 0.025},
    weatherSummer:{"Cloudy":0.2,"Rain":0.1,"Snow":0.05, Windy: 0.025},
  },
  'KR-ICN': {
    label:"Anyang-Si", region:"Asia", terrain:"Beach", flag: '🇰🇷', id: 63,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Seoul', vivillon: 'continental',
    weatherSpring:{"Cloudy":0.175,"Snow":0.025,"Fog":0.1,"Rain":0.175,"Thunderstorm":0.05, Sandstorm: 0.025},
    weatherSummer:{"Cloudy":0.15,"Thunderstorm":0.125,"Rain":0.1,"Fog":0.075,"Heat Wave":0.05, Sandstorm: 0.025},
    weatherAutumn:{"Snow":0.025,"Fog":0.1,"Rain":0.125,"Cloudy":0.175,"Thunderstorm":0.025, Sandstorm: 0.025},
    weatherWinter:{"Fog":0.15,"Rain":0.05,"Cloudy":0.2,"Snow":0.15,"Diamond Dust":0.0025, Sandstorm: 0.025},
  },
  'KR-SEO': {
    label:"Seoul", region:"Asia", terrain:"Beach", flag: '🇰🇷', id: 64,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Seoul', vivillon: 'continental',
    weatherSpring:{"Thunderstorm":0.05,"Cloudy":0.1,"Rain":0.1,"Snow":0.025,"Fog":0.1, Sandstorm: 0.025},
    weatherSummer:{"Fog":0.1,"Heat Wave":0.075,"Thunderstorm":0.125,"Rain":0.025,"Cloudy":0.1, Sandstorm: 0.025},
    weatherAutumn:{"Fog":0.1,"Rain":0.075,"Thunderstorm":0.075,"Cloudy":0.1, Snow: 0.05, Sandstorm: 0.025},
    weatherWinter:{"Fog":0.1,"Cloudy":0.1,"Diamond Dust":0.005,"Rain":0.05,"Snow":0.15, Sandstorm: 0.025},
  },
  'LT-VNO': {
    label:"Vilnius", region:"North Europe", terrain:"Rural", flag: '🇱🇹', id: 65,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.2,"Rain":0.1,"Snow":0.025, Windy: 0.025},
    weatherSummer:{"Rain":0.1,"Cloudy":0.2,"Thunderstorm":0.05, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.225,"Snow":0.025,"Rain":0.125, Windy: 0.025},
    weatherWinter:{"Diamond Dust":0.005,"Rain":0.075,"Cloudy":0.25,"Snow":0.2, Windy: 0.025},
  },
  'MX-MEX': {
    label:"Mexico City", region:"North America", terrain:"Desert", flag: '🇲🇽', id: 66,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'archipelago',
    weatherSpring:{"Cloudy":0.15,"Rain":0.025,"Sandstorm":0.125,"Heat Wave":0.025, Windy: 0.1},
    weatherSummer:{"Sandstorm":0.125,"Heat Wave":0.15,"Thunderstorm":0.05,"Cloudy":0.15,"Rain":0.025, Windy: 0.1},
    weatherAutumn:{"Sandstorm":0.125,"Heat Wave":0.05,"Rain":0.025,"Cloudy":0.15, Windy: 0.1},
    weatherWinter:{"Cloudy":0.15,"Rain":0.05,"Sandstorm":0.125, Windy: 0.1},
  },
  'MY-KUL': {
    label:"Kuala Lumpur", region:"Pacific Islands", terrain:"Tropical", flag: '🇲🇾', id: 67,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Kuala_Lumpur', vivillon: 'jungle',
    weatherSpring:{"Rain":0.1,"Fog":0.05, "Thunderstorm":0.15,"Cloudy":0.1,"Heat Wave":0.05},
    weatherSummer:{"Thunderstorm":0.1,"Cloudy":0.1,"Fog":0.05,"Rain":0.15},
    weatherAutumn:{"Thunderstorm":0.15,"Fog":0.05,"Rain":0.15,"Heat Wave":0.05,"Cloudy":0.1},
    weatherWinter:{"Cloudy":0.1,"Heat Wave":0.15,"Thunderstorm":0.2,"Fog":0.05,"Rain":0.1},
  },
  'NG-LAG': {
    label:"Lagos", region:"Africa / Middle East", terrain:"Beach", flag: '🇳🇬', id: 68,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Africa/Lagos', vivillon: 'river',
    weatherSpring:{"Fog":0.1,"Rain":0.15,"Cloudy":0.175,"Thunderstorm":0.05,"Heat Wave":0.05, Sandstorm: 0.025},
    weatherSummer:{"Rain":0.075,"Thunderstorm":0.2,"Heat Wave":0.25,"Fog":0.1,"Cloudy":0.175, Sandstorm: 0.025},
    weatherAutumn:{"Fog":0.125,"Cloudy":0.175,"Thunderstorm":0.1,"Rain":0.1,"Heat Wave":0.1, Sandstorm: 0.025},
    weatherWinter:{"Rain":0.125,"Fog":0.15,"Thunderstorm":0.025,"Cloudy":0.175,"Heat Wave":0.025, Sandstorm: 0.025}
  },
  'NL-GRQ': {
    label:"Groningen", region:"North Europe", terrain:"Bay", flag: '🇳🇱', id: 69,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Rain":0.125,"Fog":0.15,"Snow":0.1,"Cloudy":0.175,"Diamond Dust":0.0025},
    weatherSummer:{"Rain":0.1,"Fog":0.125,"Heat Wave":0.025,"Cloudy":0.175,"Thunderstorm":0.025},
    weatherAutumn:{"Fog":0.15,"Rain":0.125,"Cloudy":0.175,"Snow":0.05},
    weatherWinter:{"Cloudy":0.2,"Diamond Dust":0.0075,"Snow":0.225,"Rain":0.05,"Fog":0.175},
  },
  'NO-OSL': {
    label:"Oslo", region:"North Europe", terrain:"Bay", flag: '🇳🇴', id: 70,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'tundra',
    weatherSpring:{"Fog":0.125,"Cloudy":0.15,"Snow":0.1,"Diamond Dust":0.001,"Rain":0.075},
    weatherSummer:{"Fog":0.1,"Cloudy":0.175,"Rain":0.125},
    weatherAutumn:{"Snow":0.075,"Rain":0.1,"Fog":0.125,"Diamond Dust":0.001,"Cloudy":0.2},
    weatherWinter:{"Cloudy":0.225,"Snow":0.25,"Fog":0.15,"Diamond Dust":0.0085,"Rain":0.025},
  },
  'NZ-AKL': {
    label:"Auckland", region:"Australia / New Zealand", terrain:"Oceanic", flag: '🇳🇿', id: 71,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Pacific/Auckland', vivillon: 'garden',
    weatherAutumn:{"Fog":0.125,"Thunderstorm":0.075,"Cloudy":0.15,"Rain":0.125, Windy: 0.05},
    weatherWinter:{"Fog":0.15,"Rain":0.075,"Snow":0.05,"Diamond Dust":0.001,"Cloudy":0.175, Windy: 0.05},
    weatherSpring:{"Rain":0.15,"Fog":0.125,"Cloudy":0.15,"Thunderstorm":0.025, Windy: 0.05},
    weatherSummer:{"Thunderstorm":0.1,"Cloudy":0.15,"Fog":0.1,"Rain":0.1, Windy: 0.05},
  },
  'NZ-WLG': {
    label:"Wellington", region:"Australia / New Zealand", terrain:"Oceanic", flag: '🇳🇿', id: 72,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Pacific/Auckland', vivillon: 'garden',
    weatherAutumn:{"Fog":0.15,"Cloudy":0.125,"Thunderstorm":0.05,"Rain":0.1, Windy: 0.05},
    weatherWinter:{"Fog":0.175,"Diamond Dust":0.002,"Snow":0.075,"Cloudy":0.15,"Rain":0.075, Windy: 0.05},
    weatherSpring:{"Cloudy":0.125,"Thunderstorm":0.025,"Rain":0.125,"Snow":0.01,"Fog":0.15, Windy: 0.05},
    weatherSummer:{"Thunderstorm":0.1,"Cloudy":0.125,"Rain":0.075,"Fog":0.125, Windy: 0.05},
  },
  'PE-LIM': {
    label:"Lima", region:"South America", terrain:"Mountain", flag: '🇵🇪', id: 73,
    hemiLat: 'South', hemiLong: 'West', timezone: 'America/Lima', vivillon: 'savanna',
    weatherAutumn:{"Heat Wave":0.05,"Rain":0.2,"Thunderstorm":0.1,"Cloudy":0.2,"Fog":0.15},
    weatherWinter:{"Snow":0.025,"Cloudy":0.225,"Thunderstorm":0.025,"Fog":0.1,"Rain":0.2},
    weatherSpring:{"Cloudy":0.225,"Fog":0.125,"Heat Wave":0.025,"Rain":0.15,"Thunderstorm":0.1},
    weatherSummer:{"Heat Wave":0.125,"Fog":0.125,"Rain":0.1,"Thunderstorm":0.2,"Cloudy":0.225},
  },
  'PH-CEB': {
    label:"Cebu City", region:"Pacific Islands", terrain:"Beach", flag: '🇵🇭', id: 74,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Manila', vivillon: 'ocean',
    weatherSpring:{"Rain":0.1,"Cloudy":0.15,"Fog":0.05,"Heat Wave":0.1,"Thunderstorm":0.1, Sandstorm: 0.025},
    weatherSummer:{"Fog":0.05,"Heat Wave":0.15,"Rain":0.025,"Thunderstorm":0.2,"Cloudy":0.15, Sandstorm: 0.025},
    weatherAutumn:{"Rain":0.1,"Thunderstorm":0.1,"Heat Wave":0.1,"Fog":0.05,"Cloudy":0.15, Sandstorm: 0.025},
    weatherWinter:{"Fog":0.075,"Cloudy":0.175,"Rain":0.15,"Thunderstorm":0.025, Sandstorm: 0.025},
  },
  'PH-MNL': {
    label:"Manila", region:"Pacific Islands", terrain:"Beach", flag: '🇵🇭', id: 75,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Manila', vivillon: 'ocean',
    weatherSpring:{"Thunderstorm":0.1,"Fog":0.05,"Cloudy":0.15,"Heat Wave":0.05,"Rain":0.075, Sandstorm: 0.025},
    weatherSummer:{"Rain":0.05,"Fog":0.05,"Heat Wave":0.125,"Thunderstorm":0.125,"Cloudy":0.15, Sandstorm: 0.025},
    weatherAutumn:{"Thunderstorm":0.125,"Fog":0.05,"Cloudy":0.15,"Heat Wave":0.025,"Rain":0.075, Sandstorm: 0.025},
    weatherWinter:{"Fog":0.1,"Cloudy":0.175,"Rain":0.15, Sandstorm: 0.025},
  },
  'PH-QZT': {
    label:"Quezon City", region:"Pacific Islands", terrain:"Beach", flag: '🇵🇭', id: 76,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Manila', vivillon: 'ocean',
    weatherSpring:{"Fog":0.05,"Rain":0.125,"Thunderstorm":0.075,"Heat Wave":0.075,"Cloudy":0.15, Sandstorm: 0.025},
    weatherSummer:{"Fog":0.025,"Thunderstorm":0.125,"Heat Wave":0.15,"Rain":0.075,"Cloudy":0.15, Sandstorm: 0.025},
    weatherAutumn:{"Heat Wave":0.05,"Fog":0.05,"Cloudy":0.15,"Rain":0.125,"Thunderstorm":0.075, Sandstorm: 0.025},
    weatherWinter:{"Rain":0.2,"Fog":0.075,"Cloudy":0.175, Sandstorm: 0.025},
  },
  'PL-KRK': {
    label:"Krakow", region:"North Europe", terrain:"Grasslands", flag: '🇵🇱', id: 77,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Rain":0.15,"Snow":0.03,"Cloudy":0.225,"Thunderstorm":0.025, Windy: 0.05},
    weatherSummer:{"Cloudy":0.225,"Heat Wave":0.075,"Rain":0.1,"Thunderstorm":0.1, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.225,"Snow":0.03,"Rain":0.125,"Thunderstorm":0.025, Windy: 0.05},
    weatherWinter:{"Rain":0.1,"Diamond Dust":0.005,"Snow":0.15,"Cloudy":0.25, Windy: 0.05},
  },
  'PL-WAW': {
    label:"Warsaw", region:"North Europe", terrain:"Grasslands", flag: '🇵🇱', id: 78,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Thunderstorm":0.05,"Fog":0.05,"Cloudy":0.25,"Rain":0.1, Snow: 0.025, Windy: 0.05},
    weatherSummer:{"Fog":0.05,"Cloudy":0.25,"Heat Wave":0.025,"Rain":0.05,"Thunderstorm":0.1, Windy: 0.05},
    weatherAutumn:{"Fog":0.075,"Snow":0.025,"Rain":0.1,"Cloudy":0.25, Windy: 0.05},
    weatherWinter:{"Diamond Dust":0.002,"Rain":0.025,"Cloudy":0.25,"Fog":0.075,"Snow":0.15, Windy: 0.05}
  },
  'PL-WRO': {
    label:"Wroclaw", region:"North Europe", terrain:"Rural", flag: '🇵🇱', id: 79,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.225,"Rain":0.15,"Thunderstorm":0.05,"Snow":0.025, Windy: 0.025},
    weatherSummer:{"Heat Wave":0.05,"Cloudy":0.225,"Rain":0.075,"Thunderstorm":0.1, Windy: 0.025},
    weatherAutumn:{"Cloudy":0.225,"Thunderstorm":0.025,"Snow":0.025,"Rain":0.125, Windy: 0.025},
    weatherWinter:{"Rain":0.15,"Snow":0.125,"Cloudy":0.225,"Diamond Dust":0.0025, Windy: 0.025},
  },
  'PT-LIS': {
    label:"Lisbon", region:"North Europe", terrain:"Beach", flag: '🇵🇹', id: 80,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/London', vivillon: 'marine',
    weatherSpring:{"Fog":0.1,"Rain":0.1,"Thunderstorm":0.01,"Cloudy":0.15,"Heat Wave":0.01, Sandstorm: 0.025},
    weatherSummer:{"Thunderstorm":0.075,"Fog":0.1,"Heat Wave":0.1,"Cloudy":0.125,"Rain":0.075, Sandstorm: 0.025},
    weatherAutumn:{"Fog":0.125,"Rain":0.1,"Cloudy":0.15,"Thunderstorm":0.01, Sandstorm: 0.025},
    weatherWinter:{"Cloudy":0.175,"Rain":0.1,"Fog":0.15,"Snow":0.15,"Diamond Dust":0.001, Sandstorm: 0.025}
  },
  'RO-BUH': {
    label:"Bucharest", region:"North Europe", terrain:"Rural", flag: '🇷🇴', id: 81,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'polar',
    weatherSpring:{"Rain":0.125,"Thunderstorm":0.025,"Fog":0.025,"Cloudy":0.2, Windy: 0.025},
    weatherSummer:{"Cloudy":0.175,"Rain":0.075,"Heat Wave":0.1,"Thunderstorm":0.1, Windy: 0.025},
    weatherAutumn:{"Thunderstorm":0.025,"Fog":0.025,"Cloudy":0.2,"Rain":0.1, Snow: 0.025, Windy: 0.025},
    weatherWinter:{"Fog":0.05,"Snow":0.15,"Diamond Dust":0.0025,"Cloudy":0.225,"Rain":0.1, Windy: 0.025},
  },
  'RU-MSK': {
    label:"Moscow", region:"North Europe", terrain:"Urban", flag: '🇷🇺', id: 82,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Moscow', vivillon: 'icysnow',
    weatherSpring:{"Cloudy":0.2,"Rain":0.1,"Snow":0.05},
    weatherSummer:{"Cloudy":0.2,"Heat Wave":0.01,"Rain":0.075,"Thunderstorm":0.075},
    weatherAutumn:{"Cloudy":0.225,"Snow":0.05,"Rain":0.15},
    weatherWinter:{"Diamond Dust":0.0075,"Snow":0.225,"Rain":0.025,"Cloudy":0.25},
  },
  'SE-STO': {
    label:"Stockholm", region:"North Europe", terrain:"Bay", flag: '🇸🇪', id: 83,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Snow":0.05,"Fog":0.15,"Cloudy":0.15,"Rain":0.125},
    weatherSummer:{"Thunderstorm":0.05,"Rain":0.1,"Fog":0.125,"Cloudy":0.15},
    weatherAutumn:{"Snow":0.05,"Fog":0.15,"Cloudy":0.175,"Rain":0.125},
    weatherWinter:{"Cloudy":0.2,"Snow":0.2,"Rain":0.075,"Fog":0.175,"Diamond Dust":0.0075},
  },
  'SG-SIN': {
    label:"Singapore", region:"Pacific Islands", terrain:"Tropical", flag: '🇸🇬', id: 84,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Asia/Singapore', vivillon: 'sun',
    weatherAutumn:{"Rain":0.15,"Thunderstorm":0.15,"Fog":0.15,"Cloudy":0.15},
    weatherWinter:{"Heat Wave":0.2,"Rain":0.1,"Fog":0.15,"Cloudy":0.15,"Thunderstorm":0.2},
    weatherSpring:{"Fog":0.15,"Cloudy":0.15,"Thunderstorm":0.15,"Heat Wave":0.05,"Rain":0.15},
    weatherSummer:{"Rain":0.2,"Thunderstorm":0.2,"Fog":0.15,"Cloudy":0.15},
  },
  'SK-BTS': {
    label:"Bratislava", region:"North Europe", terrain:"Rural", flag: '🇸🇰', id: 85,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Vienna', vivillon: 'polar',
    weatherSpring:{"Heat Wave":0.025,"Thunderstorm":0.025,"Cloudy":0.2,"Rain":0.125,"Fog":0.025, Windy: 0.025},
    weatherSummer:{"Cloudy":0.2,"Rain":0.1,"Thunderstorm":0.125,"Heat Wave":0.125, Windy: 0.025},
    weatherAutumn:{"Fog":0.075,"Cloudy":0.2,"Rain":0.1,"Snow":0.025, Windy: 0.025},
    weatherWinter:{"Rain":0.1,"Cloudy":0.2,"Fog":0.125,"Diamond Dust":0.003,"Snow":0.175, Windy: 0.025},
  },
  'TH-BKK': {
    label:"Bangkok", region:"Asia", terrain:"Grasslands", flag: '🇹🇭', id: 86,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Bangkok', vivillon: 'sun',
    weatherSpring:{"Fog":0.05,"Rain":0.1,"Cloudy":0.1,"Thunderstorm":0.1},
    weatherSummer:{"Thunderstorm":0.05,"Rain":0.1,"Fog":0.075,"Cloudy":0.15},
    weatherAutumn:{"Rain":0.075,"Thunderstorm":0.125,"Fog":0.05,"Heat Wave":0.05,"Cloudy":0.1},
    weatherWinter:{"Rain":0.05,"Heat Wave":0.15,"Cloudy":0.1,"Fog":0.05,"Thunderstorm":0.15},
  },
  'TR-IST': {
    label:"Istanbul", region:"Mediterranean", terrain:"Bay", flag: '🇹🇷', id: 87,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Istanbul', vivillon: 'sandstorm',
    weatherSpring:{"Cloudy":0.2,"Rain":0.15,"Fog":0.175,"Heat Wave":0.05,"Thunderstorm":0.05},
    weatherSummer:{"Thunderstorm":0.15,"Heat Wave":0.15,"Fog":0.15,"Cloudy":0.2,"Rain":0.1},
    weatherAutumn:{"Fog":0.175,"Cloudy":0.2,"Heat Wave":0.025,"Thunderstorm":0.025,"Rain":0.125, Snow: 0.025},
    weatherWinter:{"Cloudy":0.225,"Snow":0.125,"Diamond Dust":0.001,"Rain":0.1,"Fog":0.2}
  },
  'TW-CHG': {
    label:"Changhua", region:"Pacific Islands", terrain:"Beach", flag: '🇹🇼', id: 88,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Taipei', vivillon: 'monsoon',
    weatherSpring:{"Fog":0.1,"Heat Wave":0.025,"Rain":0.1,"Thunderstorm":0.025,"Cloudy":0.15, Sandstorm: 0.025},
    weatherSummer:{"Thunderstorm":0.125,"Fog":0.1,"Heat Wave":0.125,"Cloudy":0.15,"Rain":0.075, Sandstorm: 0.025},
    weatherAutumn:{"Heat Wave":0.025,"Thunderstorm":0.025,"Cloudy":0.175,"Fog":0.125,"Rain":0.1, Sandstorm: 0.025},
    weatherWinter:{"Fog":0.15,"Snow":0.1,"Cloudy":0.2,"Rain":0.1, Sandstorm: 0.025},
  },
  'TW-NTC': {
    label:"New Taipei City", region:"Pacific Islands", terrain:"Urban", flag: '🇹🇼', id: 89,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Taipei', vivillon: 'monsoon',
    weatherSpring:{"Cloudy":0.15,"Heat Wave":0.05,"Fog":0.05,"Rain":0.125,"Thunderstorm":0.05},
    weatherSummer:{"Fog":0.025,"Rain":0.05,"Cloudy":0.15,"Thunderstorm":0.125,"Heat Wave":0.1},
    weatherAutumn:{"Rain":0.125,"Fog":0.05,"Cloudy":0.175},
    weatherWinter:{"Fog":0.1,"Cloudy":0.2,"Snow":0.125,"Diamond Dust":0.005},
  },
  'TW-TAO': {
    label:"Taoyuan City", region:"Pacific Islands", terrain:"Gardens", flag: '🇹🇼', id: 90,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Taipei', vivillon: 'monsoon', flower: 'white',
    weatherSpring:{"Rain":0.125,"Thunderstorm":0.025,"Fog":0.125,"Cloudy":0.15,"Heat Wave":0.025},
    weatherSummer:{"Cloudy":0.15,"Rain":0.05,"Thunderstorm":0.125,"Heat Wave":0.1,"Fog":0.1},
    weatherAutumn:{"Fog":0.125,"Cloudy":0.15,"Thunderstorm":0.05,"Rain":0.1},
    weatherWinter:{"Fog":0.15,"Cloudy":0.15,"Rain":0.1,"Snow":0.05},
  },
  'TW-TNN': {
    label:"Tainan City", region:"Pacific Islands", terrain:"Beach", flag: '🇹🇼', id: 91,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Taipei', vivillon: 'monsoon',
    weatherSpring:{"Cloudy":0.15,"Heat Wave":0.025,"Thunderstorm":0.025,"Fog":0.1,"Rain":0.1, Sandstorm: 0.025},
    weatherSummer:{"Thunderstorm":0.1,"Fog":0.1,"Heat Wave":0.1,"Cloudy":0.15,"Rain":0.05, Sandstorm: 0.025},
    weatherAutumn:{"Rain":0.125,"Thunderstorm":0.025,"Fog":0.125,"Cloudy":0.15, Sandstorm: 0.025},
    weatherWinter:{"Snow":0.075,"Rain":0.075,"Cloudy":0.15,"Fog":0.15, Sandstorm: 0.025},
  },
  'TW-TPE': {
    label:"Taipei", region:"Pacific Islands", terrain:"Beach", flag: '🇹🇼', id: 92,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Taipei', vivillon: 'monsoon',
    weatherSpring:{"Cloudy":0.175,"Heat Wave":0.05,"Fog":0.175,"Thunderstorm":0.05,"Rain":0.125, Sandstorm: 0.025},
    weatherSummer:{"Heat Wave":0.125,"Fog":0.15,"Cloudy":0.2,"Rain":0.05,"Thunderstorm":0.125, Sandstorm: 0.025},
    weatherAutumn:{"Thunderstorm":0.075,"Fog":0.175,"Rain":0.075,"Cloudy":0.2, Sandstorm: 0.025},
    weatherWinter:{"Rain":0.085,"Cloudy":0.225,"Fog":0.2,"Snow":0.1,"Diamond Dust":0.001, Sandstorm: 0.025},
  },
  'TW-ZBC': {
    label:"Zhubei City", region:"Pacific Islands", terrain:"Beach", flag: '🇹🇼', id: 93,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Asia/Taipei', vivillon: 'monsoon',
    weatherSpring:{"Thunderstorm":0.025,"Cloudy":0.15,"Heat Wave":0.025,"Rain":0.125,"Fog":0.125, Sandstorm: 0.025},
    weatherSummer:{"Fog":0.1,"Cloudy":0.15,"Heat Wave":0.1,"Thunderstorm":0.1,"Rain":0.1, Sandstorm: 0.025},
    weatherAutumn:{"Cloudy":0.175,"Fog":0.125,"Thunderstorm":0.025,"Rain":0.125, Sandstorm: 0.025},
    weatherWinter:{"Cloudy":0.2,"Snow":0.05,"Fog":0.15,"Rain":0.125, Sandstorm: 0.025},
  },
  'UA-KIE': {
    label:"Kyiv", region:"North Europe", terrain:"Urban", flag: '🇺🇦', id: 94,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/Athens', vivillon: 'icysnow',
    weatherSpring:{"Fog":0.125,"Thunderstorm":0.025,"Cloudy":0.175,"Heat Wave":0.025,"Rain":0.125, Snow: 0.025, Windy: 0.02},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.125,"Cloudy":0.175,"Fog":0.1,"Rain":0.1, Windy: 0.02},
    weatherAutumn:{"Thunderstorm":0.025,"Cloudy":0.2,"Rain":0.125,"Snow":0.05,"Fog":0.125, Windy: 0.02},
    weatherWinter:{"Rain":0.1,"Fog":0.15,"Cloudy":0.225,"Snow":0.15,"Diamond Dust":0.0025, Windy: 0.02},
  },
  'UK-CBG': {
    label:"Cambridge, UK", region:"North Europe", terrain:"Gardens", flag: '🇬🇧', id: 95,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/London', vivillon: 'garden', flower: 'yellow',
    weatherSpring:{"Rain":0.2,"Thunderstorm":0.1,"Fog":0.05,"Cloudy":0.2, Snow: 0.025},
    weatherSummer:{"Rain":0.15,"Thunderstorm":0.15,"Fog":0.05,"Cloudy":0.2,"Heat Wave":0.05},
    weatherAutumn:{"Fog":0.05,"Rain":0.15,"Snow":0.05,"Cloudy":0.2,"Thunderstorm":0.1},
    weatherWinter:{"Cloudy":0.25,"Thunderstorm":0.05,"Fog":0.05,"Diamond Dust":0.01,"Rain":0.05,"Snow":0.225},
  },
  'UK-LON': {
    label:"London", region:"North Europe", terrain:"Urban", flag: '🇬🇧', id: 96,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/London', vivillon: 'garden',
    weatherSpring:{"Thunderstorm":0.1,"Cloudy":0.25,"Rain":0.2,"Fog":0.25, Snow: 0.025},
    weatherSummer:{"Rain":0.15,"Fog":0.25,"Cloudy":0.25,"Thunderstorm":0.25},
    weatherAutumn:{"Cloudy":0.25,"Rain":0.15,"Fog":0.25,"Thunderstorm":0.15, Snow: 0.05},
    weatherWinter:{"Fog":0.1,"Snow":0.175,"Thunderstorm":0.05,"Rain":0.05,"Diamond Dust":0.01,"Cloudy":0.2},
  },
  'UK-MAN': {
    label:"Manchester", region:"North Europe", terrain:"Grasslands", flag: '🇬🇧', id: 97,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/London', vivillon: 'garden',
    weatherSpring:{"Cloudy":0.2,"Rain":0.2,"Thunderstorm":0, Snow: 0.025},
    weatherSummer:{"Rain":0.2,"Thunderstorm":0.2,"Cloudy":0.2,"Heat Wave":0.05},
    weatherAutumn:{"Cloudy":0.2,"Thunderstorm":0.1,"Rain":0.17,"Snow":0.03},
    weatherWinter:{"Rain":0.05,"Thunderstorm":0.05,"Diamond Dust":0.005,"Cloudy":0.2,"Snow":0.2},
  },
  'UK-OXF': {
    label:"Oxford", region:"North Europe", terrain:"Grasslands", flag: '🇬🇧', id: 98,
    hemiLat: 'North', hemiLong: 'East', timezone: 'Europe/London', vivillon: 'garden',
    weatherSpring:{"Fog":0.075,"Snow":0.01,"Cloudy":0.2,"Rain":0.1},
    weatherSummer:{"Rain":0.075,"Fog":0.05,"Cloudy":0.175,"Heat Wave":0.05,"Thunderstorm":0.125},
    weatherAutumn:{"Cloudy":0.2,"Snow":0.025,"Rain":0.1,"Thunderstorm":0.05,"Fog":0.075},
    weatherWinter:{"Snow":0.15,"Cloudy":0.225,"Fog":0.1,"Diamond Dust":0.005,"Rain":0.125},
  },
  'US-ARB': {
    label:"Ann Arbor", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 99,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Rain":0.15,"Thunderstorm":0.05,"Cloudy":0.15, Snow: 0.025},
    weatherSummer:{"Heat Wave":0.05,"Rain":0.1,"Thunderstorm":0.15,"Cloudy":0.15},
    weatherAutumn:{"Rain":0.15,"Cloudy":0.15,"Thunderstorm":0.05, Snow: 0.025},
    weatherWinter:{"Cloudy":0.15,"Snow":0.15,"Rain":0.1,"Diamond Dust":0.005}
  },
  'US-AST': {
    label:"Lithia Springs", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 100,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Thunderstorm":0.1,"Cloudy":0.2,"Heat Wave":0.05,"Rain":0.1, Windy: 0.025},
    weatherSummer:{"Thunderstorm":0.2,"Rain":0.05,"Heat Wave":0.15,"Cloudy":0.2, Windy: 0.025},
    weatherAutumn:{"Rain":0.15,"Cloudy":0.2,"Thunderstorm":0.05,"Heat Wave":0.05, Windy: 0.025},
    weatherWinter:{"Rain":0.2,"Snow":0.01,"Cloudy":0.2, Windy: 0.025},
  },
  'US-ATL': {
    label:"Atlanta", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 101,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Rain":0.1,"Thunderstorm":0.05,"Cloudy":0.2,"Heat Wave":0.05},
    weatherSummer:{"Cloudy":0.2,"Heat Wave":0.15,"Rain":0.05,"Thunderstorm":0.15},
    weatherAutumn:{"Rain":0.1,"Thunderstorm":0.05,"Heat Wave":0.025,"Cloudy":0.2},
    weatherWinter:{"Cloudy":0.25,"Snow":0.01,"Rain":0.2},
  },
  'US-AUS': {
    label:"Austin", region:"North America", terrain:"Grasslands", flag: '🇺🇸', id: 102,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'modern',
    weatherSpring:{"Heat Wave":0.025,"Cloudy":0.1,"Sandstorm":0.1,"Rain":0.05, Windy: 0.025},
    weatherSummer:{"Thunderstorm":0.075,"Sandstorm":0.1,"Heat Wave":0.125,"Rain":0.025,"Cloudy":0.1, Windy: 0.025},
    weatherAutumn:{"Rain":0.05,"Thunderstorm":0.025,"Heat Wave":0.025,"Sandstorm":0.1,"Cloudy":0.1, Windy: 0.025},
    weatherWinter:{"Cloudy":0.15,"Snow":0.05,"Sandstorm":0.1,"Rain":0.05, Windy: 0.025},
  },
  'US-BEV': {
    label:"Beverly Hills", region:"North America", terrain:"Mountain", flag: '🇺🇸', id: 103,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Cloudy":0.15,"Rain":0.1,"Heat Wave":0.01,"Fog":0.05, Windy: 0.05},
    weatherSummer:{"Fog":0.05,"Heat Wave":0.125,"Rain":0.05,"Cloudy":0.15,"Thunderstorm":0.1, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.175,"Rain":0.075,"Fog":0.075,"Thunderstorm":0.01,"Heat Wave":0.025, Windy: 0.05},
    weatherWinter:{"Rain":0.125,"Cloudy":0.2,"Fog":0.125, Windy: 0.05},
  },
  'US-BLD': {
    label:"Boulder", region:"North America", terrain:"Mountain", magneticField: true, flag: '🇺🇸', id: 104,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'highplains',
    weatherSpring:{"Rain":0.1,"Thunderstorm":0.1,"Snow":0.075,"Fog":0.05, Windy: 0.05},
    weatherSummer:{"Rain":0.1,"Heat Wave":0.2,"Thunderstorm":0.1,"Fog":0.05,Snow:0.03, Windy: 0.05},
    weatherAutumn:{"Fog":0.05,"Thunderstorm":0.1,"Rain":0.1,"Snow":0.1,"Cloudy":0.05, Windy: 0.05},
    weatherWinter:{"Thunderstorm":0.05,"Snow":0.275,"Cloudy":0.3,"Rain":0.01,"Diamond Dust":0.01, Windy: 0.05},
  },
  'US-BNA': {
    label:"Nashville", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 105,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'modern',
    weatherSpring:{"Heat Wave":0.05,"Cloudy":0.15,"Thunderstorm":0.05,"Rain":0.1, Windy: 0.075},
    weatherSummer:{"Rain":0.05,"Cloudy":0.15,"Heat Wave":0.1,"Thunderstorm":0.125, Windy: 0.125},
    weatherAutumn:{"Rain":0.15,"Cloudy":0.15, Windy: 0.075},
    weatherWinter:{"Snow":0.01,"Cloudy":0.15,"Rain":0.15, Windy: 0.025},
  },
  'US-BOS': {
    label:"Boston", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 106,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.1,"Rain":0.1,"Thunderstorm":0.1, Snow: 0.025},
    weatherSummer:{"Cloudy":0.1,"Rain":0.1,"Thunderstorm":0.1},
    weatherAutumn:{"Rain":0.1,"Snow":0.05,"Thunderstorm":0.1,"Cloudy":0.15},
    weatherWinter:{"Rain":0.05,"Cloudy":0.2,"Diamond Dust":0.005,"Thunderstorm":0.05,"Snow":0.25},
  },
  'US-BOT': {
    label:"Bothell", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 107,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Cloudy":0.15,"Rain":0.15,"Snow":0.025,"Fog":0.15, Windy: 0.025},
    weatherSummer:{"Fog":0.125,"Heat Wave":0.01,"Rain":0.1,"Cloudy":0.175,"Thunderstorm":0.1, Windy: 0.025},
    weatherAutumn:{"Fog":0.15,"Rain":0.125,"Thunderstorm":0.025,"Cloudy":0.2, Snow: 0.025, Windy: 0.025},
    weatherWinter:{"Fog":0.2,"Rain":0.075,"Diamond Dust":0.005,"Cloudy":0.225,"Snow":0.2, Windy: 0.025},
  },
  'US-BVE': {
    label:"Bellevue", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 108,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Cloudy":0.25,"Rain":0.1,"Thunderstorm":0.025,"Fog":0.125,"Snow":0.01, Windy: 0.025},
    weatherSummer:{"Fog":0.1,"Thunderstorm":0.1,"Cloudy":0.25,"Heat Wave":0.025,"Rain":0.075, Windy: 0.025},
    weatherAutumn:{"Thunderstorm":0.025,"Cloudy":0.25,"Snow":0.025,"Fog":0.125,"Rain":0.1,"Heat Wave":0.01, Windy: 0.025},
    weatherWinter:{"Rain":0.1,"Diamond Dust":0.009,"Snow":0.2,"Cloudy":0.25,"Fog":0.2, Windy: 0.025},
  },
  'US-CAM': {
    label:"Cambridge, MA", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 109,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Snow":0.025,"Fog":0.15,"Cloudy":0.15,"Rain":0.15},
    weatherSummer:{"Thunderstorm":0.1,"Fog":0.15,"Cloudy":0.15,"Rain":0.1,"Heat Wave":0.05},
    weatherAutumn:{"Rain":0.125,"Thunderstorm":0.025,"Snow":0.025,"Fog":0.15,"Cloudy":0.15},
    weatherWinter:{"Diamond Dust":0.005,"Fog":0.15,"Rain":0.1,"Snow":0.2,"Cloudy":0.15},
  },
  'US-CBF': {
    label:"Council Bluffs", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 110,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Thunderstorm":0.05,"Heat Wave":0.05,"Rain":0.15,"Cloudy":0.15, Snow: 0.01, Windy: 0.025},
    weatherSummer:{"Thunderstorm":0.25,"Rain":0.1,"Cloudy":0.15,"Heat Wave":0.1, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.15,"Rain":0.1,"Thunderstorm":0.1,"Heat Wave":0.025, Snow: 0.01, Windy: 0.025},
    weatherWinter:{"Snow":0.15,"Diamond Dust":0.005,"Rain":0.1,"Cloudy":0.2, Windy: 0.025},
  },
  'US-CHAP': {
    label:"Chapel Hill", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 111,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Cloudy":0.2,"Thunderstorm":0.05,"Rain":0.1, Windy: 0.025},
    weatherSummer:{"Cloudy":0.2,"Rain":0.05,"Heat Wave":0.1,"Thunderstorm":0.15, Windy: 0.05},
    weatherAutumn:{"Thunderstorm":0.05,"Cloudy":0.2,"Rain":0.1, Windy: 0.025},
    weatherWinter:{"Cloudy":0.2,"Snow":0.025,"Rain":0.15, Windy: 0.025},
  },
  'US-CHD': {
    label:"Chandler", region:"North America", terrain:"Desert", flag: '🇺🇸', id: 112,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'highplains',
    weatherSpring:{"Sandstorm":0.2,"Heat Wave":0.05,"Rain":0.01, Windy: 0.1},
    weatherSummer:{"Sandstorm":0.2,"Rain":0.01,"Heat Wave":0.2,"Thunderstorm":0.04, Windy: 0.1},
    weatherAutumn:{"Rain":0.01,"Heat Wave":0.1,"Sandstorm":0.2, Windy: 0.1},
    weatherWinter:{"Rain":0.01,"Sandstorm":0.2, Windy: 0.1},
  },
  'US-CHI': {
    label:"Chicago", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 113,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Rain":0.15,"Snow":0.025,"Cloudy":0.2,"Fog":0.1,"Thunderstorm":0.05},
    weatherSummer:{"Thunderstorm":0.15,"Rain":0.05,"Cloudy":0.2,"Heat Wave":0.025,"Fog":0.1},
    weatherAutumn:{"Snow":0.025,"Thunderstorm":0.05,"Cloudy":0.2,"Fog":0.1,"Rain":0.15},
    weatherWinter:{"Fog":0.1,"Rain":0.1,"Diamond Dust":0.01,"Cloudy":0.2,"Snow":0.25},
  },
  'US-CKV': {
    label:"Clarksville", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 114,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Heat Wave":0.025,"Thunderstorm":0.025,"Cloudy":0.15,"Rain":0.1, Windy: 0.05},
    weatherSummer:{"Heat Wave":0.075,"Thunderstorm":0.1,"Cloudy":0.15,"Rain":0.05, Windy: 0.075},
    weatherAutumn:{"Cloudy":0.15,"Rain":0.125, Windy: 0.05},
    weatherWinter:{"Rain":0.125,"Snow":0.05,"Cloudy":0.15, Windy: 0.05},
  },
  'US-CLT': {
    label:"Charlotte", region:"North America", terrain:"Forest", flag: '🇺🇸', id: 115,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Thunderstorm":0.05,"Cloudy":0.15,"Heat Wave":0.01,"Rain":0.15,"Fog":0.05, Windy: 0.05},
    weatherSummer:{"Cloudy":0.15,"Heat Wave":0.1,"Fog":0.05,"Rain":0.1,"Thunderstorm":0.15, Windy: 0.05},
    weatherAutumn:{"Fog":0.1,"Heat Wave":0.01,"Rain":0.15,"Thunderstorm":0.05,"Cloudy":0.15, Windy: 0.05},
    weatherWinter:{"Fog":0.1,"Rain":0.2,"Cloudy":0.15,"Snow":0.01, Windy: 0.05},
  },
  'US-CMH': {
    label: 'Columbus', region: 'North America', terrain: 'Forest', flag: '🇺🇸', id: 116,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring: {'Cloudy': 0.1, 'Heat Wave': 0.01, Rain: 0.1, Thunderstorm: 0.05, Snow: 0.01, Fog: 0.025},
    weatherSummer: {Cloudy: 0.1, 'Heat Wave': 0.075, Rain: 0.05, Thunderstorm: 0.125, Fog: 0.025},
    weatherAutumn: {Cloudy: 0.1, 'Heat Wave': 0.025, Rain: 0.075, Thunderstorm: 0.075, Snow: 0.01, Fog: 0.025},
    weatherWinter: {Cloudy: 0.1, Rain: 0.05, Snow: 0.1, 'Diamond Dust': 0.005, Fog: 0.025},
  },
  'US-CMH-NBY': {
    label: 'New Albany', region: 'North America', terrain: 'Forest', flag: '🇺🇸', id: 117,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring: {'Cloudy': 0.1, 'Heat Wave': 0.01, Rain: 0.1, Thunderstorm: 0.05, Snow: 0.01, Fog: 0.025},
    weatherSummer: {Cloudy: 0.1, 'Heat Wave': 0.075, Rain: 0.05, Thunderstorm: 0.125, Fog: 0.025},
    weatherAutumn: {Cloudy: 0.1, 'Heat Wave': 0.025, Rain: 0.075, Thunderstorm: 0.075, Snow: 0.01, Fog: 0.025},
    weatherWinter: {Cloudy: 0.1, Rain: 0.05, Snow: 0.1, 'Diamond Dust': 0.005, Fog: 0.025},
  },
  'US-DAL': {
    label:"Dallas", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 118,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'modern',
    weatherSpring:{"Thunderstorm":0.05,"Rain":0.075,"Heat Wave":0.05,"Cloudy":0.15, Windy: 0.05},
    weatherSummer:{"Rain":0.05,"Thunderstorm":0.1,"Cloudy":0.15,"Heat Wave":0.1, Windy: 0.075},
    weatherAutumn:{"Heat Wave":0.05,"Rain":0.125,"Cloudy":0.15,"Thunderstorm":0.05, Windy: 0.05},
    weatherWinter:{"Cloudy":0.15,"Snow":0.01,"Rain":0.15, Windy: 0.05},
  },
  'US-DEN': {
    label:"Denver", region:"North America", terrain:"Mountain", magneticField: true, flag: '🇺🇸', id: 119,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'highplains',
    weatherSpring:{"Fog":0.05,"Cloudy":0.2,"Rain":0.1,"Snow":0.075, Windy: 0.075},
    weatherSummer:{"Cloudy":0.175,"Rain":0.075,"Fog":0.025,"Heat Wave":0.075,"Thunderstorm":0.1,Snow:0.03, Windy: 0.075},
    weatherAutumn:{"Fog":0.05,"Rain":0.075,"Thunderstorm":0.05,"Cloudy":0.2,"Snow":0.075, Windy: 0.075},
    weatherWinter:{"Diamond Dust":0.005,"Snow":0.175,"Rain":0.1,"Fog":0.075,"Cloudy":0.2, Windy: 0.075},
  },
  'US-DFW': {
    label:"Midlothian", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 120,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Rain":0.05,"Thunderstorm":0.1,"Heat Wave":0.05,"Cloudy":0.1, Windy: 0.05},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.1,"Cloudy":0.1, Windy: 0.075},
    weatherAutumn:{"Rain":0.1,"Cloudy":0.1,"Heat Wave":0.025, Windy: 0.05},
    weatherWinter:{"Rain":0.15,"Cloudy":0.15,"Snow":0.01, Windy: 0.05},
  },
  'US-DTW': {
    label:"Detroit", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 121,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.2,"Rain":0.15,"Fog":0.1,"Thunderstorm":0.1, Snow: 0.01},
    weatherSummer:{"Fog":0.1,"Rain":0.05,"Thunderstorm":0.15,"Cloudy":0.2,"Heat Wave":0.05},
    weatherAutumn:{"Fog":0.1,"Rain":0.1,"Cloudy":0.2,"Thunderstorm":0.1, Snow: 0.025},
    weatherWinter:{"Snow":0.2,"Cloudy":0.15,"Rain":0.05,"Fog":0.1,"Diamond Dust":0.005},
  },
  'US-HEN': {
    label:"Henderson", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 122,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Sandstorm":0.1,"Rain":0.025,"Cloudy":0.075,"Heat Wave":0.05,"Thunderstorm":0.025},
    weatherSummer:{"Cloudy":0.075,"Heat Wave":0.1,"Thunderstorm":0.05,"Sandstorm":0.1},
    weatherAutumn:{"Sandstorm":0.1,"Heat Wave":0.075,"Cloudy":0.075,"Thunderstorm":0.025,"Rain":0.025},
    weatherWinter:{"Heat Wave":0.075,"Cloudy":0.075,"Rain":0.075,"Sandstorm":0.1},
  },
  'US-IAD': {
    label:"Ashburn, Leesburg, Sterling", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 123,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Cloudy":0.2,"Rain":0.1,"Thunderstorm":0.1,"Heat Wave":0.05, Windy: 0.05},
    weatherSummer:{"Thunderstorm":0.175,"Rain":0.025,"Cloudy":0.2,"Heat Wave":0.15, Windy: 0.075},
    weatherAutumn:{"Thunderstorm":0.1,"Cloudy":0.2,"Rain":0.05,"Heat Wave":0.025, Windy: 0.05},
    weatherWinter:{"Cloudy":0.2,"Rain":0.15,"Snow":0.01, Windy: 0.05},
  },
  'US-IRV': {
    label:"Irvine", region:"North America", terrain:"Beach", flag: '🇺🇸', id: 124,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Cloudy":0.05,"Rain":0.05,"Heat Wave":0.05, Sandstorm: 0.02},
    weatherSummer:{"Heat Wave":0.1,"Cloudy":0.05,"Rain":0.05, Sandstorm: 0.02},
    weatherAutumn:{"Rain":0.05,"Heat Wave":0.05,"Cloudy":0.05, Sandstorm: 0.02},
    weatherWinter:{"Rain":0.075,"Cloudy":0.075, Sandstorm: 0.02},
  },
  'US-KCI': {
    label:"Kansas City", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 125,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.15,"Heat Wave":0.025,"Rain":0.15,"Thunderstorm":0.05, Windy: 0.075},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.15,"Cloudy":0.15,"Rain":0.05, Windy: 0.1},
    weatherAutumn:{"Heat Wave":0.025,"Cloudy":0.15,"Thunderstorm":0.1,"Rain":0.1, Windy: 0.075},
    weatherWinter:{"Rain":0.15,"Cloudy":0.2,"Snow":0.05, Windy: 0.075},
  },
  'US-KIR': {
    label:"Kirkland", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 126,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Rain":0.15,"Thunderstorm":0.025,"Fog":0.1,"Cloudy":0.2, Snow: 0.025},
    weatherSummer:{"Rain":0.1,"Cloudy":0.2,"Heat Wave":0.05,"Thunderstorm":0.1,"Fog":0.1},
    weatherAutumn:{"Cloudy":0.2,"Thunderstorm":0.05,"Fog":0.1,"Snow":0.025,"Rain":0.1},
    weatherWinter:{"Snow":0.15,"Diamond Dust":0.005,"Cloudy":0.2,"Fog":0.1,"Rain":0.05},
  },
  'US-LAX': {
    label:"Los Angeles", region:"North America", terrain:"Beach", flag: '🇺🇸', id: 127,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Rain":0.05,"Cloudy":0.05,"Heat Wave":0.05, Sandstorm: 0.03},
    weatherSummer:{"Cloudy":0.05,"Rain":0.05,"Heat Wave":0.15, Sandstorm: 0.03},
    weatherAutumn:{"Heat Wave":0.05,"Rain":0.075,"Cloudy":0.05, Sandstorm: 0.03},
    weatherWinter:{"Cloudy":0.05,"Rain":0.075, Sandstorm: 0.03},
  },
  'US-LNR': {
    label:"Lenoir", region:"North America", terrain:"Forest", flag: '🇺🇸', id: 128,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Rain":0.15,"Thunderstorm":0.1,"Cloudy":0.2, Fog: 0.025},
    weatherSummer:{"Cloudy":0.2,"Heat Wave":0.1,"Rain":0.1,"Thunderstorm":0.15, Fog: 0.025},
    weatherAutumn:{"Thunderstorm":0.15,"Rain":0.1,"Cloudy":0.2, Fog: 0.025},
    weatherWinter:{"Rain":0.1,"Snow":0.05,"Cloudy":0.2,"Thunderstorm":0.1, Fog: 0.025},
  },
  'US-MIA': {
    label:"Miami", region:"North America", terrain:"Beach", flag: '🇺🇸', id: 129,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Heat Wave":0.15,"Rain":0.15,"Thunderstorm":0.15,Sandstorm: 0.035},
    weatherSummer:{"Heat Wave":0.2,"Thunderstorm":0.2,"Rain":0.1,Sandstorm: 0.035},
    weatherAutumn:{"Heat Wave":0.1,"Rain":0.1,"Thunderstorm":0.15,Sandstorm: 0.035},
    weatherWinter:{"Snow":0.001,"Rain":0.1,"Thunderstorm":0.15,Sandstorm: 0.035},
  },
  'US-MNK': {
    label:"Moncks Corner", region:"North America", terrain:"Forest", flag: '🇺🇸', id: 130,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Fog":0.1,"Cloudy":0.15,"Rain":0.15},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.15,"Cloudy":0.15,"Rain":0.05,"Fog":0.1},
    weatherAutumn:{"Fog":0.1,"Rain":0.05,"Cloudy":0.15,"Thunderstorm":0.05},
    weatherWinter:{"Fog":0.15,"Rain":0.1,"Cloudy":0.15,"Snow":0.05},
  },
  'US-MSN': {
    label:"Madison", region:"North America", terrain:"Gardens", flag: '🇺🇸', id: 131,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'modern', flower: 'blue',
    weatherSpring:{"Rain":0.15,"Cloudy":0.15,"Fog":0.15,"Snow":0.05,"Thunderstorm":0.025},
    weatherSummer:{"Fog":0.15,"Cloudy":0.15,"Thunderstorm":0.15,"Rain":0.05},
    weatherAutumn:{"Snow":0.05,"Thunderstorm":0.025,"Fog":0.15,"Cloudy":0.15,"Rain":0.075},
    weatherWinter:{"Diamond Dust":0.005,"Cloudy":0.15,"Fog":0.05,"Snow":0.2,"Rain":0.05},
  },
  'US-MTV': {
    label:"Mountain View", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 132,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Thunderstorm":0.01,"Cloudy":0.05,"Heat Wave":0.05,"Rain":0.01},
    weatherSummer:{"Cloudy":0.05,"Thunderstorm":0.01,"Heat Wave":0.05,"Rain":0.01,"Fog":0.05},
    weatherAutumn:{"Rain":0.02,"Cloudy":0.05,"Heat Wave":0.05,"Thunderstorm":0.02},
    weatherWinter:{"Thunderstorm":0.1,"Cloudy":0.1,"Rain":0.1},
  },
  'US-NYC': {
    label:"New York City", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 133,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.175,"Heat Wave":0.01,"Rain":0.125,"Fog":0.15,"Thunderstorm":0.05, Snow: 0.03},
    weatherSummer:{"Fog":0.125,"Heat Wave":0.1,"Rain":0.1,"Thunderstorm":0.1,"Cloudy":0.175},
    weatherAutumn:{"Thunderstorm":0.05,"Fog":0.15,"Heat Wave":0.01,"Cloudy":0.175,"Rain":0.125, Snow: 0.025},
    weatherWinter:{"Fog":0.175,"Cloudy":0.25,"Rain":0.05,"Diamond Dust":0.0075,"Snow":0.15},
  },
  'US-PCT': {
    label:"Princeton", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 134,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Thunderstorm":0.05,"Rain":0.1,"Cloudy":0.1, Snow: 0.01},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.1,"Rain":0.1,"Cloudy":0.15},
    weatherAutumn:{"Rain":0.1,"Cloudy":0.15,"Sunny":0.64,"Thunderstorm":0.1,"Snow":0.01},
    weatherWinter:{"Diamond Dust":0.001,"Rain":0.05,"Snow":0.125,"Cloudy":0.2},
  },
  'US-PIT': {
    label:"Pittsburgh", region:"North America", terrain:"Forest", flag: '🇺🇸', id: 135,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Thunderstorm":0.05,"Snow":0.05,"Fog":0.025,"Cloudy":0.2,"Rain":0.15},
    weatherSummer:{"Fog":0.025,"Rain":0.05,"Heat Wave":0.1,"Thunderstorm":0.15,"Cloudy":0.2},
    weatherAutumn:{"Fog":0.025,"Cloudy":0.2,"Heat Wave":0.025,"Snow":0.05,"Rain":0.1},
    weatherWinter:{"Cloudy":0.2,"Rain":0.05,"Snow":0.2,"Fog":0.025,"Diamond Dust":0.005},
  },
  'US-PLV': {
    label:"Playa Vista", region:"North America", terrain:"Beach", flag: '🇺🇸', id: 136,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Thunderstorm":0.05,"Cloudy":0.1,"Heat Wave":0.025,"Rain":0.025,"Fog":0.1, Sandstorm: 0.035},
    weatherSummer:{"Heat Wave":0.125,"Cloudy":0.1,"Fog":0.1,"Thunderstorm":0.075, Sandstorm: 0.035},
    weatherAutumn:{"Cloudy":0.125,"Fog":0.125,"Heat Wave":0.01,"Rain":0.05, Sandstorm: 0.035},
    weatherWinter:{"Fog":0.15,"Cloudy":0.15,"Rain":0.075, Sandstorm: 0.035}
  },
  'US-PRY': {
    label:"Pryor Creek", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 137,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.1,"Rain":0.05,"Heat Wave":0.05,"Thunderstorm":0.15, Snow: 0.01, Windy: 0.075},
    weatherSummer:{"Thunderstorm":0.2,"Rain":0.025,"Cloudy":0.1,"Heat Wave":0.1, Windy: 0.1},
    weatherAutumn:{"Cloudy":0.1,"Heat Wave":0.025,"Thunderstorm":0.1,"Rain":0.075, Snow: 0.01, Windy: 0.075},
    weatherWinter:{"Rain":0.05,"Cloudy":0.15,"Snow":0.075, Windy: 0.075},
  },
  'US-PVU': {
    label:"Provo", region:"North America", terrain:"Mountain", magneticField: true, flag: '🇺🇸', id: 138,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'highplains',
    weatherSpring:{"Cloudy":0.125,"Rain":0.15,"Snow":0.01,"Thunderstorm":0.025,"Fog":0.125, Windy: 0.05},
    weatherSummer:{"Fog":0.125,"Cloudy":0.125,"Rain":0.05,"Thunderstorm":0.15,"Heat Wave":0.05, Windy: 0.05},
    weatherAutumn:{"Fog":0.15,"Snow":0.025,"Thunderstorm":0.025,"Cloudy":0.15,"Rain":0.125, Windy: 0.05},
    weatherWinter:{"Cloudy":0.175,"Fog":0.175,"Diamond Dust":0.005,"Rain":0.1,"Snow":0.15, Windy: 0.05},
  },
  'US-RDU': {
    label:"Durham", region:"North America", terrain:"Forest", flag: '🇺🇸', id: 139,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern',
    weatherSpring:{"Cloudy":0.2,"Rain":0.15,"Thunderstorm":0.1, Fog: 0.05},
    weatherSummer:{"Heat Wave":0.1,"Thunderstorm":0.15,"Cloudy":0.2,"Rain":0.05, Fog: 0.05},
    weatherAutumn:{"Cloudy":0.2,"Heat Wave":0.05,"Rain":0.15,"Thunderstorm":0.05, Fog: 0.05},
    weatherWinter:{"Rain":0.15,"Snow":0.05,"Cloudy":0.2, Fog: 0.05},
  },
  'US-RES': {
    label:"Reston", region:"North America", terrain:"Gardens", flag: '🇺🇸', id: 140,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'modern', flower: 'red',
    weatherSpring:{"Heat Wave":0.025,"Thunderstorm":0.05,"Rain":0.15,"Cloudy":0.15},
    weatherSummer:{"Thunderstorm":0.1,"Cloudy":0.125,"Rain":0.1,"Heat Wave":0.075},
    weatherAutumn:{"Rain":0.125,"Cloudy":0.175,"Heat Wave":0.025,"Thunderstorm":0.025},
    weatherWinter:{"Rain":0.15,"Cloudy":0.2},
  },
  'US-RMD': {
    label:"Redmond", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 141,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Rain":0.1,"Fog":0.125,"Cloudy":0.15,"Snow":0.01},
    weatherSummer:{"Thunderstorm":0.1,"Cloudy":0.175,"Rain":0.1,"Fog":0.1,"Heat Wave":0.01},
    weatherAutumn:{"Rain":0.125,"Fog":0.15,"Cloudy":0.2,"Snow":0.025,"Thunderstorm":0.025},
    weatherWinter:{"Fog":0.2,"Diamond Dust":0.005,"Snow":0.2,"Rain":0.075,"Cloudy":0.2},
  },
  'US-SAN': {
    label:"San Diego", region:"North America", terrain:"Mountain", flag: '🇺🇸', id: 142,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Rain":0.025,"Fog":0.05,"Heat Wave":0.025,"Thunderstorm":0.05,"Cloudy":0.2},
    weatherSummer:{"Fog":0.05,"Heat Wave":0.1,"Thunderstorm":0.075,"Cloudy":0.2},
    weatherAutumn:{"Cloudy":0.2,"Fog":0.05,"Rain":0.05,"Heat Wave":0.05,"Thunderstorm":0.025},
    weatherWinter:{"Cloudy":0.2,"Rain":0.1,"Fog":0.05},
  },
  'US-SAT': {
    label:"San Antonio", region:"North America", terrain:"Grasslands", flag: '🇺🇸', id: 143,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Chicago', vivillon: 'modern',
    weatherSpring:{"Rain":0.1,"Heat Wave":0.075,"Cloudy":0.15,"Thunderstorm":0.05},
    weatherSummer:{"Cloudy":0.15,"Thunderstorm":0.1,"Heat Wave":0.125,"Rain":0.05},
    weatherAutumn:{"Rain":0.1,"Cloudy":0.15,"Heat Wave":0.05,"Thunderstorm":0.05},
    weatherWinter:{"Rain":0.15,"Cloudy":0.2},
  },
  'US-SBO': {
    label:"San Bruno", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 144,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Rain":0.025,"Fog":0.05,"Cloudy":0.15},
    weatherSummer:{"Fog":0.05,"Thunderstorm":0.025,"Cloudy":0.15,"Rain":0.025,"Heat Wave":0.05},
    weatherAutumn:{"Fog":0.05,"Cloudy":0.15,"Rain":0.025},
    weatherWinter:{"Fog":0.05,"Cloudy":0.15,"Rain":0.075}
  },
  'US-SEA': {
    label:"Seattle", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 145,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Rain":0.3,"Fog":0.1,"Cloudy":0.3,"Thunderstorm":0.1, Snow: 0.025},
    weatherSummer:{"Heat Wave":0.025,"Rain":0.2,"Thunderstorm":0.2,"Cloudy":0.3,"Fog":0.1},
    weatherAutumn:{"Fog":0.1,"Cloudy":0.3,"Thunderstorm":0.05,"Snow":0.05,"Rain":0.3},
    weatherWinter:{"Fog":0.1,"Cloudy":0.35,"Rain":0.15,"Diamond Dust":0.0025,"Snow":0.15},
  },
  'US-SFO': {
    label:"San Francisco", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 146,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Thunderstorm":0.01,"Rain":0.01,"Cloudy":0.05,"Fog":0.15},
    weatherSummer:{"Rain":0.01,"Cloudy":0.05,"Heat Wave":0.1,"Fog":0.25,"Thunderstorm":0.01},
    weatherAutumn:{"Fog":0.25,"Cloudy":0.05,"Thunderstorm":0.01,"Rain":0.05},
    weatherWinter:{"Cloudy":0.1,"Rain":0.05,"Fog":0.2,"Snow":0.005,"Thunderstorm":0.1},
  },
  'US-SLC': {
    label:"Salt Lake City", region:"North America", terrain:"Mountain", magneticField: true, flag: '🇺🇸', id: 147,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'highplains',
    weatherSpring:{"Fog":0.15,"Thunderstorm":0.025,"Rain":0.125,"Cloudy":0.15, Snow: 0.01, Windy: 0.05},
    weatherSummer:{"Heat Wave":0.1,"Rain":0.1,"Fog":0.15,"Thunderstorm":0.1,"Cloudy":0.15, Windy: 0.05},
    weatherAutumn:{"Cloudy":0.175,"Thunderstorm":0.025,"Rain":0.125,"Snow":0.025,"Fog":0.175, Windy: 0.05},
    weatherWinter:{"Diamond Dust":0.005,"Rain":0.05,"Cloudy":0.2,"Fog":0.2,"Snow":0.2, Windy: 0.05}
  },
  'US-SVL': {
    label:"Sunnyvale", region:"North America", terrain:"Bay", flag: '🇺🇸', id: 148,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Los_Angeles', vivillon: 'highplains',
    weatherSpring:{"Thunderstorm":0.025,"Rain":0.025,"Cloudy":0.05},
    weatherSummer:{"Fog":0.025,"Cloudy":0.05,"Rain":0.01,"Thunderstorm":0.04,"Heat Wave":0.05},
    weatherAutumn:{"Rain":0.025,"Heat Wave":0.025,"Cloudy":0.05},
    weatherWinter:{"Thunderstorm":0.075,"Rain":0.05,"Cloudy":0.1},
  },
  'US-THN': {
    label:"Thornton", region:"North America", terrain:"Mountain", magneticField: true, flag: '🇺🇸', id: 149,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/Denver', vivillon: 'highplains',
    weatherSpring:{"Rain":0.15,"Thunderstorm":0.05,"Cloudy":0.1,"Fog":0.1,"Snow":0.05, Windy: 0.05},
    weatherSummer:{"Thunderstorm":0.15,"Rain":0.05,"Heat Wave":0.05,"Cloudy":0.1,"Fog":0.1, Windy: 0.05},
    weatherAutumn:{"Fog":0.075,"Rain":0.15,"Snow":0.05,"Thunderstorm":0.05,"Cloudy":0.125, Windy: 0.05},
    weatherWinter:{"Fog":0.05,"Cloudy":0.15,"Rain":0.1,"Diamond Dust":0.002,"Snow":0.2, Windy: 0.05},
  },
  'US-UOS': {
    label:"Bridgeport", region:"North America", terrain:"Forest", flag: '🇺🇸', id: 150,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.2,"Thunderstorm":0.05,"Fog":0.05,"Rain":0.1},
    weatherSummer:{"Cloudy":0.2,"Thunderstorm":0.125,"Fog":0.05,"Rain":0.05,"Heat Wave":0.1},
    weatherAutumn:{"Cloudy":0.2,"Rain":0.1,"Thunderstorm":0.05,"Fog":0.05},
    weatherWinter:{"Fog":0.05,"Cloudy":0.2,"Snow":0.025,"Rain":0.15},
  },
  'US-WAS': {
    label:"Washington, DC", region:"North America", terrain:"Urban", flag: '🇺🇸', id: 151,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.15,"Thunderstorm":0.1,"Heat Wave":0.025,"Rain":0.1},
    weatherSummer:{"Heat Wave":0.15,"Rain":0.1,"Cloudy":0.1,"Thunderstorm":0.15},
    weatherAutumn:{"Cloudy":0.1,"Heat Wave":0.05,"Rain":0.125,"Thunderstorm":0.075},
    weatherWinter:{"Snow":0.025,"Cloudy":0.2,"Rain":0.15},
  },
  'US-WRJ': {
    label:"White River Junction", region:"North America", terrain:"Rural", flag: '🇺🇸', id: 152,
    hemiLat: 'North', hemiLong: 'West', timezone: 'America/New_York', vivillon: 'polar',
    weatherSpring:{"Cloudy":0.1,"Rain":0.1,"Snow":0.05,"Thunderstorm":0.05,"Diamond Dust":0.001, Windy: 0.05},
    weatherSummer:{"Thunderstorm":0.125,"Cloudy":0.1,"Rain":0.05, Windy: 0.075},
    weatherAutumn:{"Diamond Dust":0.001,"Cloudy":0.1,"Rain":0.05,"Thunderstorm":0.05,"Snow":0.15, Windy: 0.05},
    weatherWinter:{"Thunderstorm":0.05,"Rain":0,"Diamond Dust":0.01,"Snow":0.35,"Cloudy":0.15, Windy: 0.05},
  },
  'ZA-JNB': {
    label:"Johannesburg", region:"Africa / Middle East", terrain:"Grasslands", flag: '🇿🇦', id: 153,
    hemiLat: 'South', hemiLong: 'East', timezone: 'Africa/Johannesburg', vivillon: 'river',
    weatherAutumn:{"Cloudy":0.2,"Heat Wave":0.025,"Rain":0.125,"Thunderstorm":0.025, Windy: 0.025},
    weatherWinter: {"Snow":0.075,"Rain":0.15,"Cloudy":0.2, Windy: 0.025},
    weatherSpring:{"Rain":0.1,"Cloudy":0.2,"Heat Wave":0.075,"Thunderstorm":0.1, Windy: 0.025},
    weatherSummer:{"Thunderstorm":0.125,"Cloudy":0.2,"Rain":0.075,"Heat Wave":0.15, Windy: 0.05},
  },
}
