import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { LocationDoc, WeatherType } from './db-types'

const db = admin.firestore()

export const season = (date: Date) => {
  if (date.getMonth() < 2 || date.getMonth() === 11) {
    // Jan, Feb, Dec
    return 'Winter'
  }
  if (date.getMonth() < 5) {
    // Mar, Apr, May
    return 'Spring'
  }
  if (date.getMonth() < 8) {
    // Jun, Jul, Aug
    return 'Summer'
  }
  return 'Autumn'
}

const getForecast = (stats: Map<WeatherType, number>): WeatherType => {
  // Iterate through every potential weather.
  // If a weather is not defined at all for that season, it should
  // not throw an issue and should never happen.
  for (const [weather, odds] of Object.entries(stats)) {
    if (Math.random() < odds) {
      return weather as WeatherType
    }
  }
  return 'Sunny'
}

// Run every night overnight (3am)
export const location_cron = functions.pubsub.schedule('0 3 */1 * *').onRun(async (_) => {
  // Get all locations
  const locations = await db.collection('locations').get()
  const todaySeason = season(new Date())
  const promises = []
  // For each weather, compute its forecast
  locations.docs.forEach(locDoc => {
    const location = locDoc.data() as LocationDoc
    // Potential weather for today
    const weatherMap = location[`weather${todaySeason}`]
    // Weather prediction
    const forecast = getForecast(weatherMap)
    // Apply additional logic for niche events
    // Update forecast
    promises.push(locDoc.ref.update({ forecast }))
  })
  return await promises
})

export const location_list = functions.https.onCall(async (data, context) => {
  const locations = await db.collection('locations').get()
  return {
    season: season(new Date()),
    locations: locations.docs.map(locationDoc => {
      const data = locationDoc.data() as LocationDoc
      return {
        key: locationDoc.id,
        label: data.label,
        terrain: data.terrain,
        region: data.region,
        forecast: data.forecast,
        weather: {
          spring: data.weatherSpring,
          summer: data.weatherSummer,
          autumn: data.weatherAutumn,
          winter: data.weatherWinter
        }
      }
    })
  }
})
