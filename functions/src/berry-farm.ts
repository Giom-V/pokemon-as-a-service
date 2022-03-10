import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { BerryPlot, Users } from './db-types'
import {Berry, ITEMS, ItemId} from '../../shared/src/items-list'
import { addPokemon, awardItem, hasItem } from './users.utils'
import { SHINY_CHARM } from '../../shared/src/quests'
import { Badge } from '../../shared/src/badge3'
import { randomItem } from './utils'
import {getTotalPlots, parsePlot, getNextPlotCost, isBerryHarvestable, isEmptyPlot, getYield, encounterRate, fertilizerMutation, getFertilizerPokemon} from '../../shared/src/farming'
import { salamander } from './salamander'
import { BerryId, FertilizerId } from '../../shared/src/type-item'
import { shinyRate } from './game-config'

const db = salamander(admin.firestore())
const FieldValue = admin.firestore.FieldValue;

interface BerryEntry {
  item: BerryId,
  harvest: number,
  fertilizer: FertilizerId
}

export function isMutationPossible(berries: (BerryEntry | undefined)[]): BerryId | boolean {
  const [l, c, r] = berries
  const pairings = [[l, c], [c, l], [c, r], [r, c]]
  for (const pairing of pairings) {
    if (pairing[0]?.item === 'iapapa' && pairing[1]?.item === 'mago') {
      return 'pomeg'
    }
    if (pairing[0]?.item === 'chesto' && pairing[1]?.item === 'persim') {
      return 'kelpsy'
    }
    if (pairing[0]?.item === 'oran' && pairing[1]?.item === 'pecha') {
      return 'qualot'
    }
    if (pairing[0]?.item === 'aspear' && pairing[1]?.item === 'leppa') {
      return 'hondew'
    }
    if (pairing[0]?.item === 'aguav' && pairing[1]?.item === 'figy') {
      return 'grepa'
    }
    if (pairing[0]?.item === 'lum' && pairing[1]?.item === 'sitrus') {
      return 'tamato'
    }
    if (pairing[0]?.item === 'hondew' && pairing[1]?.item === 'yache') {
      return 'liechi'
    }
    if (pairing[0]?.item === 'qualot' && pairing[1]?.item === 'tanga') {
      return 'ganlon'
    }
    if (pairing[0]?.item === 'grepa' && pairing[1]?.item === 'roseli') {
      return 'salac'
    }
    if (pairing[0]?.item === 'pomeg' && pairing[1]?.item === 'kasib') {
      return 'petaya'
    }
    if (pairing[0]?.item === 'kelpsy' && pairing[1]?.item === 'wacan') {
      return 'apicot'
    }
    if (pairing[0]?.item === 'ganlon' && pairing[1]?.item === 'liechi') {
      return 'kee'
    }
    if (pairing[0]?.item === 'salac' && pairing[1]?.item === 'petaya') {
      return 'maranga'
    }
  }

  // No mutation possible
  return false
}

export function mutateBerry(left: BerryPlot, berry: BerryPlot, right: BerryPlot) {
  const bLeft = parsePlot(left || berry)
  const bCenter = parsePlot(berry)!
  const bRight = parsePlot(right || berry)
  const mutation = isMutationPossible([bLeft, bCenter, bRight])
  const mutationMult = fertilizerMutation[bCenter.fertilizer || 'oran']
  if (mutation && Math.random() < 0.05 * mutationMult) {
    return mutation
  }
  return bCenter.item 
}

const weeds: ItemId[] = [
  'tinymushroom', 'bigmushroom', 'absorbbulb', 'miracleseed',
  'healthwing', 'musclewing', 'resistwing', 'geniuswing', 'cleverwing', 'swiftwing',
  'powerherb', 'whiteherb', 'mentalherb',
  'helixfossil', 'domefossil', 'rootfossil',
  /*fossils,*/ /*'tartapple', 'sweetapple',*/ /*'galaricatwig',*/
]

export const berry_plot = functions.https.onCall(async (data, context) => {
  const userId = context.auth!.uid
  const plots = await db.runTransaction(async t => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(userId)._raw)
    // TODO: Check user precondition
    const user = userDoc.data()
    const cost = getNextPlotCost(user.berryPlots)
    if (!hasItem(user, 'pokeball', cost)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You need ${cost} Poké Balls`)
    }
    let {items, berryPlots} = user
    if (!berryPlots) {
      berryPlots = 0
    }
    berryPlots++
    items.pokeball! -= cost
    await t.update(userDoc.ref, { items, berryPlots })
    return berryPlots
  })
  return {
    plots: 6 * plots
  }
})

interface BerryPlantParams {
  berry: BerryId
  index: number
}

export const berry_plant = functions.https.onCall(async (data: BerryPlantParams, context) => {
  const userId = context.auth!.uid
  const berry = ITEMS[data.berry] as Berry
  if (!berry?.yield) {
    throw new functions.https.HttpsError('failed-precondition',
      `What is a ${data.berry}?`)
  }
  if (data.index === null || data.index === undefined) {
    throw new functions.https.HttpsError('data-loss',
      `Index ${data.index} is invalid`)
  }
  const args = await db.runTransaction(async t => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(userId)._raw)
    const user = userDoc.data()
    const {items} = user
    const plots = getTotalPlots(user.berryPlots)
    if (!user.berryPlanted) {
      user.berryPlanted = Array(plots).fill({})
    }
    if (data.index < 0) {
      throw new functions.https.HttpsError('failed-precondition', `Cannot write to plot ${data.index}`)
    }
    if (!isEmptyPlot(user.berryPlanted[data.index])) {
      throw new functions.https.HttpsError('failed-precondition', `A berry is already planted at index ${data.index}`)
    }
    
    if (plots <= data.index) {
      throw new functions.https.HttpsError('failed-precondition', `Cannnot write to plot ${data.index}`)
    }
    if (!hasItem(user, data.berry)) {
      throw new functions.https.HttpsError('failed-precondition', `You do not have item ${data.berry}`)
    }
    // Apply data
    items[data.berry]!--
    user.berryPlanted[data.index] = {
      [data.berry]: Date.now()
    }
    console.debug(user.berryPlanted)
    await t.update(userDoc.ref, { items, berryPlanted: user.berryPlanted })
    return {
      berry: data.berry,
      berryPlanted: user.berryPlanted,
    }
  })
  return args
})

interface BerryHarvestParams {
  index: number
}

export const berry_harvest = functions.https.onCall(async (data: BerryHarvestParams, context) => {
  const userId = context.auth!.uid
  const args = await db.runTransaction(async t => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(userId)._raw)
    const user = userDoc.data()
    const {berryPlanted} = user
    if (isEmptyPlot(berryPlanted![data.index])) {
      throw new functions.https.HttpsError('failed-precondition', `No berry plot at index ${data.index}`)
    }
    const entries = Object.entries(berryPlanted![data.index]!)
    // Parse entry
    let berry, harvest, fertilizer
    for (const entry of entries) {
      if (entry[0] === 'fertilizer') {
        fertilizer = entry[1]
      } else {
        berry = entry[0]
        harvest = entry[1]
      }
    }
    // Verify entry
    const ready = isBerryHarvestable(berry, harvest, fertilizer)
    if (!ready) {
      throw new functions.https.HttpsError('out-of-range', `${berry} is not ready to harvest`)
    }
    const berryMeta = ITEMS[berry] as Berry

    berry = mutateBerry(
      berryPlanted![data.index - 1]!,
      berryPlanted![data.index]!,
      berryPlanted![data.index + 1]!
    )
    // Check on wild Pokémon
    const willEncounter = (Math.random() / 1.5) < encounterRate(user.berryPlots)
    let badge: Badge | undefined
    if (willEncounter) {
      console.log('Will create an encounter')
      badge = getFertilizerPokemon(fertilizer)
      if (badge) {
        console.log('Got badge', badge)
        if (badge) {
          if (Math.random() < shinyRate('farm', user.hiddenItemsFound)) {
            badge.personality.shiny = true
            console.log('Is shiny', badge)
          }
          badge.personality.location = user.location
          addPokemon(user, badge)
        }
      }
    }
    // Update bag
    const berryYield = getYield(berryMeta, fertilizer)
    awardItem(user, berry, berryYield)
    let weed
    if (Math.random() < 0.075) {
      weed = randomItem(weeds)
      awardItem(user, weed)
    }
    // Remove array entry
    berryPlanted![data.index]! = {}

    await t.update(userDoc.ref, {
      pokemon: user.pokemon,
      berryPlanted,
      items: user.items,
      berryGrown: FieldValue.increment(1),
    })

    // TODO AdventureLog update

    return {
      // Legacy badge format
      badge: badge ? badge.toLegacyString() : undefined,
      // New badge format
      species: badge ? badge.toString() : undefined,
      berryYield,
      berry,
      weed,
    }
  })
  return args
})

interface BerryFertilizeParams {
  index: number
  fertilizer: FertilizerId | FertilizerId[]
}

export const berry_fertilize = functions.https.onCall(async (data: BerryFertilizeParams, context) => {
  const userId = context.auth!.uid
  const fertilizer: ItemId = (() => {
    if (Array.isArray(data.fertilizer)) {
      return data.fertilizer[0]
    }
    return data.fertilizer
  })()
  const args = await db.runTransaction(async t => {
    const userDoc = await t.get<Users.Doc>(db.collection('users').doc(userId)._raw)
    const user = userDoc.data()
    const {berryPlanted, items} = user
    if (!ITEMS[fertilizer]?.label) {
      throw new functions.https.HttpsError('failed-precondition',
        `Cannot use fertilizer ${fertilizer}`)
    }
    if (ITEMS[fertilizer].category !== 'fertilizer') {
      throw new functions.https.HttpsError('failed-precondition',
        `Is not a fertilizer ${fertilizer}`)
    }
    if (!hasItem(user, fertilizer)) {
      throw new functions.https.HttpsError('failed-precondition',
        `Do not have ${fertilizer}`)
    }
    if (isEmptyPlot(berryPlanted![data.index]!)) {
      throw new functions.https.HttpsError('failed-precondition',
        'Cannot put fertilizer in an empty plot')
    }
    if (berryPlanted![data.index]!.fertilizer) {
      throw new functions.https.HttpsError('failed-precondition',
        'There is already fertilizer in this plot.')
    }
    items[fertilizer]!--
    berryPlanted![data.index]!.fertilizer = fertilizer

    await t.update(userDoc.ref, {
      berryPlanted,
      items,
    })

    // TODO AdventureLog update

    return {
      fertilizer,
      berryPlanted,
    }
  })
  return args
})
