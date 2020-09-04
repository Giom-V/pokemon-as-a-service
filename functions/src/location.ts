import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { moonstoneEvent, bugcatchingContest } from './encounter'
import { randomItem } from './utils'
import { Location, WeatherType, RegionType, Globe } from './locations-list'

const db = admin.firestore()

export const season = (date: Date) => {
  const compareDates = (date1, date2) => {
    if (date1.getMonth() < date2.getMonth()) return -1
    else if (date1.getMonth() > date2.getMonth()) return 1
    else if (date1.getDate() < date2.getDate()) return -1
    else if (date1.getDate() > date2.getDate()) return 1
    else return 0;
  }
    
  if (compareDates(date, new Date('Mar 20')) < 0) return 'Winter'
  else if (compareDates(date, new Date('Jun 21')) < 0) return 'Spring'
  else if (compareDates(date, new Date('Sep 22')) < 0) return 'Summer'
  else if (compareDates(date, new Date('Dec 21')) < 0) return 'Autumn'
  else return 'Winter'
}

export const hemiNorth: RegionType[] = [
  'North America',
  'North Europe',
]

export const hemiSouth: RegionType[] = [
  'South America',
  'Australia / New Zealand'
]

const DAY = 1000 * 60 * 60 * 24

const lastDayTimestamp = () => {
  return Date.now() - Date.now() % DAY
}

interface ILocationCache {
  lastDay: number
  forecasts: {[locId: string]: Location}
}

const locationCache: ILocationCache = {
  lastDay: 0,
  forecasts: {}
}

export const getLocation = async (locId: string): Promise<Location> => {
  const staticData = Globe[locId]
  if (locationCache.lastDay === lastDayTimestamp()) {
    // Check cache
    if (locationCache.forecasts[locId]) {
      return {...staticData, ...locationCache.forecasts[locId]} as Location
    }
  }
  // Refresh cached data
  const location = await db.collection('locations').doc(locId).get()
  const locData = location.data() as Location
  locationCache.forecasts[locId] = locData
  locationCache.lastDay = lastDayTimestamp()
  return {...staticData, ...locData} as Location
}

export const getForecast = async (locId: string): Promise<WeatherType> => {
  const location = await getLocation(locId)
  return location.forecast
}

const genForecast = (stats: {[weather: string]: number}): WeatherType => {
  // Iterate through every potential weather.
  // If a weather is not defined at all for that season, it should
  // not throw an issue and should never happen.
  if (!stats) {
    console.info('Stats are not defined')
    return 'Sunny'
  }
  const p = Math.random();
  let cummulativeOdds = 0;
  for (const [weather, odds] of Object.entries(stats)) {
    cummulativeOdds += odds;
    if (p < cummulativeOdds) return weather as WeatherType;
  }
  return 'Sunny';
}

// Run every night overnight (3am)
export const location_cron = functions.pubsub.schedule('0 3 */1 * *').onRun(async (_) => {
  // Get all locations
  const locations = Object.entries(Globe)
  const locationDocPromises: Promise<any>[] = []
  const todaySeason = season(new Date())
  const locationMap = {}

  const thunderstormLocations = []
  const sandstormLocations = []
  const snowLocations = []

  console.log(`Process ${locations.length} weathers during ${todaySeason}`)
  // For each weather, compute its forecast
  locations.forEach(([locId, locDoc]) => {
    if (locId === '_forecasts') return
    const location = locDoc as Location
    locationCache.forecasts[locId] = {...location}
    // Potential weather for today
    const weatherMap = location[`weather${todaySeason}`]
    // Weather prediction
    const forecast = genForecast(weatherMap)
    if (forecast === 'Thunderstorm') {
      thunderstormLocations.push(locId)
    }
    if (forecast === 'Sandstorm') {
      sandstormLocations.push(locId)
    }
    if (forecast === 'Snow') {
      snowLocations.push(locId)
    }
    console.log(locId, forecast)
    locationMap[locId] = { forecast }
  })

  const feebasLocation = randomItem(thunderstormLocations)
  const registeelLocation = randomItem(thunderstormLocations)
  const regiceLocation = randomItem(snowLocations)
  const regirockLocation = randomItem(sandstormLocations)
  for (const [locId, locData] of Object.entries(locationMap)) {
    // Apply additional logic for niche events
    // Update document
    const {forecast} = locData as {forecast: WeatherType}

    locationCache.forecasts[locId].forecast = forecast
    locationCache.forecasts[locId].feebas = locId === feebasLocation,
    locationCache.forecasts[locId].registeel = locId === registeelLocation,
    locationCache.forecasts[locId].regirock = locId === regirockLocation,
    locationCache.forecasts[locId].regice = locId === regiceLocation,

    locationDocPromises.push(
      db.collection('locations').doc(locId).update({
        forecast,
        feebas: locId === feebasLocation,
        registeel: locId === registeelLocation,
        regirock: locId === regirockLocation,
        regice: locId === regiceLocation,
      })
    )
  }
  await Promise.all(locationDocPromises)
  // Update forecast in a single doc for cache purposes
  await db.collection('locations').doc('_forecasts').set(locationMap)
})

export const location_list = functions.https.onCall(async (_, context) => {
  if (!context.auth.uid) {
    throw new functions.https.HttpsError('not-found', 'Not found')
  }

  const forecasts = await db.collection('locations').doc('_forecasts').get()
  const data = forecasts.data()
  const keys = Object.keys(data).sort()
  const locations = {}
  keys.forEach(key => {
    locations[key] = {
      forecast: data[key],
      terrain: Globe[key].terrain,
      region: Globe[key].region,
      label: Globe[key].label,
    }
  })
  console.log('Ordered keys', keys)
  return {
    season: season(new Date()),
    events: {
      'Bug catching contest': bugcatchingContest(),
      'Clefairy dancing': moonstoneEvent(),
      'Happy Friday': new Date().getDay() === 5,
    },
    locations: keys.map(key => )
  }
})
