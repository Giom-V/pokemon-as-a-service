import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { LocationDoc, WeatherType, RegionType } from './db-types'
import { moonstoneEvent, bugcatchingContest } from './encounter'
import { randomItem } from './utils'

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

function getForecast(stats: {[weather: string]: number}): WeatherType {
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
  const locations = await db.collection('locations').get()
  const locationDocPromises: Promise<any>[] = []
  const todaySeason = season(new Date())
  const locationMap = {}

  const thunderstormLocations = []
  const sandstormLocations = []
  const snowLocations = []

  console.log(`Process ${locations.docs.length} weathers during ${todaySeason}`)
  // For each weather, compute its forecast
  locations.docs.forEach(locDoc => {
    if (locDoc.id === '_forecasts') return
    const location = locDoc.data() as LocationDoc
    // Potential weather for today
    const weatherMap = location[`weather${todaySeason}`]
    // Weather prediction
    const forecast = getForecast(weatherMap)
    if (forecast === 'Thunderstorm') {
      thunderstormLocations.push(locDoc.id)
    }
    if (forecast === 'Sandstorm') {
      sandstormLocations.push(locDoc.id)
    }
    if (forecast === 'Snow') {
      snowLocations.push(locDoc.id)
    }
    console.log(locDoc.id, forecast)
    locationMap[locDoc.id] = {
      label: location.label,
      terrain: location.terrain,
      region: location.region,
      forecast,
      weather: {
        spring: location.weatherSpring,
        summer: location.weatherSummer,
        autumn: location.weatherAutumn,
        winter: location.weatherWinter,
      }
    }
    // Apply additional logic for niche events
    // Update document
    locationDocPromises.push(
      db.collection('locations').doc(locDoc.id).update({
        forecast,
        feebas: false,
        registeel: false,
        regirock: false,
        regice: false,
      })
    )
  })
  const feebasLocation = randomItem(thunderstormLocations)
  const registeelLocation = randomItem(thunderstormLocations)
  const regiceLocation = randomItem(snowLocations)
  const regirockLocation = randomItem(sandstormLocations)
  const specialLocationDocPromises: Promise<any>[] = []
  if (feebasLocation) {
    specialLocationDocPromises.push(
      db.collection('locations').doc(feebasLocation).update({ feebas: true })
    )
  }
  if (registeelLocation) {
    specialLocationDocPromises.push(
      db.collection('locations').doc(registeelLocation).update({ registeel: true })
    )
  }
  if (regiceLocation) {
    specialLocationDocPromises.push(
      db.collection('locations').doc(regiceLocation).update({ regice: true })
    )
  }
  if (regirockLocation) {
    specialLocationDocPromises.push(
      db.collection('locations').doc(regirockLocation).update({ regirock: true })
    )
  }
  await Promise.all(locationDocPromises)
  await Promise.all(specialLocationDocPromises)
  // Update forecast in a single doc for cache purposes
  await db.collection('locations').doc('_forecasts').set(locationMap)
})

export const location_list = functions.https.onCall(async (_, __) => {
  const locations = await db.collection('locations').doc('_forecasts').get()
  const data = locations.data()
  const keys = Object.keys(data).sort()
  console.log('Ordered keys', keys)
  return {
    season: season(new Date()),
    events: {
      'Bug catching contest': bugcatchingContest(),
      'Clefairy dancing': moonstoneEvent(),
      'Happy Friday': new Date().getDay() === 5,
    },
    locations: keys.map(key => {
      const loc = data[key]
      return { key, ...loc }
    })
  }
})
