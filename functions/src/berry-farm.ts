import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { BerryPlot, UserDoc } from './db-types'
import {Berry, ITEMS} from './items-list'
import { PokemonDoc } from './pokemon/types'
import { BadgeId } from './type-pokemon'
import * as P from './type-pokemon'
import { ItemId } from './type-item'
import { awardItem, hasItem } from './users.utils'
import { SHINY_CHARM } from './quests'
import { Badge, IBadge } from './badge'
import { randomItem } from './utils'
import * as Pkmn from './pokemon'
import {getTotalPlots, getNextPlotCost, isBerryHarvestable} from './farming'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

export function getYield(berry: Berry, fertilizer: ItemId) {
  let count = Math.random() * (berry.yield.max - berry.yield.min) + berry.yield.min
  return Math.floor(fertilizerYield[fertilizer](count))
}

export function randomVariant(pkmn: PokemonDoc) {
  if (pkmn.novelMoves.length) {
    return Math.ceil(Math.random() * pkmn.novelMoves.length)
  }
  return 0 // No variant, not a var0
}

export function encounterRate(user: UserDoc) {
  return Math.min(Math.pow(2, 1 - user.berryPlots), 3)
}

const SHINY_RATE = (hiddenItemsFound: string[]) => {
  if (hiddenItemsFound.includes(SHINY_CHARM)) {
    return 3/512
  }
  return 1/512
}

export function getFertilizerPokemon(fertilizer?: ItemId): IBadge {
  const pkmn: BadgeId = (() => {
    if (!fertilizer) {
      return randomItem(feritilizerPokemon.oran) // Some generic value
    }
    return randomItem(feritilizerPokemon[fertilizer])
  })()
  if (!pkmn) {
    return undefined
  }
  const badge = Badge.toBadge(pkmn)
  badge.variant = randomVariant(Pkmn.get(pkmn))
  // TODO gender
  return badge
}

type FertilizerEncounters = {
  [fertilizer in ItemId]?: BadgeId[]
}

const feritilizerPokemon: FertilizerEncounters = {
  oran: [],
  growthmulch: [
    P.Starly, /* P.Kricketot,*/ P.Roselia, /* P.Burmy */, P.Wurmple,
    /*P.Combee,*/ /*P.Pachirisu,*/ /*P.Cherubi,*/ P.Tangela,
  ],
  dampmulch: [
    P.Psyduck, /*P.Buizel,*/ /*P.Shellos,*/ P.Goldeen, P.Barboach,
    P.Wooper, P.Wingull, P.Marill, P.Remoraid, P.Tentacool, P.Mantyke,
  ],
  stablemulch: [
    P.Geodude, P.Onix, P.Machop, P.Bonsly, P.Nosepass, P.Rhyhorn,
  ],
  gooeymulch: [
    P.Roselia, P.Cascoon, /*P.Stunky,*/ P.Weedle, P.Venonat,
  ],
  amazemulch: [
    P.Marill, P.Ralts, /*P.Flabebe,*/ /*P.Spritzee,*/ /*P.Swirlix,*/
    P.Mawile, P.Snubbull, P.Mr_Mime, /*P.Carbink,*/ /*P.Klefki,*/
    P.Jigglypuff,
  ],
  boostmulch: [
    P.Ledyba, P.Volbeat, P.Illumise, /*P.Combee,*/ /*P.Burmy,*/ /*P.Spewpa,*/
  ],
  richmulch: [
    P.Mawile, /*P.Durant,*/ P.Aron, P.Magnemite, /*P.Pawniard,*/ /*P.Ferroseed,*/
    /* P.Honedge,*/
  ],
  surprisemulch: [
    P.Meditite, /*P.Espurr,*/ P.Abra, P.Ralts, P.Spoink, /*P.Inkay,*/
    P.Solrock, P.Lunatone, /*P.Woobat,*/ /*P.Sigilyph,*/ /*P.Solosis,*/
    /*P.Gothita,*/ P.Wobbuffet, P.Slowpoke, P.Exeggcute, P.Jynx,
  ],
  honey: [
    P.Wurmple, /*P.Combee,*/ P.Aipom, /*P.Burmy,*/ /*P.Cherubi,*/
    P.Heracross, P.Munchlax,
  ],
  apricorncompost: [
    P.Caterpie, P.Metapod, P.Weedle, P.Kakuna, P.Spearow, P.Venonat,
    P.Exeggcute, P.Hoothoot, P.Ledyba, P.Spinarak, P.Aipom, P.Pineco,
    P.Wurmple, P.Seedot, P.Taillow, P.Shroomish, P.Slakoth, P.Starly,
    /*P.Burmy,*/ /*P.Combee,*/ /*P.Cherubi,*/
  ],
  featheredmulch: [
    P.Pidgey, P.Rattata, P.Spearow, P.Vulpix, P.Zubat, P.Oddish, P.Meowth,
    P.Psyduck, P.Mankey, P.Growlithe , P.Poliwag, P.Abra, P.Bellsprout,
    P.Tentacool, P.Ponyta, P.Slowpoke, P.Farfetchd, P.Doduo, P.Shellder,
    P.Gastly, P.Drowzee, P.Krabby, P.Exeggcute, P.Lickitung, P.Koffing,
    P.Rhyhorn, P.Tangela, P.Kangaskhan, P.Horsea, P.Goldeen, P.Staryu,
    P.Mr_Mime, P.Scyther, P.Tauros, P.Magikarp, P.Eevee, P.Dratini,
  ],
  classicmulch: [
    /*P.Lillipup,*/ /*P.Sewaddle,*/ /*P.Zorua,*/ /*P.Tympole,*/ /*P.Gothita,*/
    /*P.Shellos,*/ /*P.Chatot,*/ /*P.Pidove,*/ P.Krabby, /*P.Frillish,*/
    /*P.Skrelp,*/ /*P.Clawitzer,*/ /*P.Trubbish,*/ /*P.Gible,*/ /*P.Sandile,*/
    /*P.Dwebble,*/ P.Ponyta, P.Tyrogue, /*P.Throh,*/ /*P.Sawk,*/ /*P.Scraggy,*/
    /*P.Bouffalant,*/ /*P.Klefki,*/ P.Misdreavus, /*P.Skorupi,*/ P.Clefairy,
    P.Eevee, /*P.Joltik,*/ P.Rattata, P.Seel, /*P.Deerling,*/ P.Aipom, /*P.Shinx,*/
    P.Drowzee, /*P.Beeheeyem,*/ /*P.Alomomola,*/ /*P.Finneon,*/
  ],
  pokefood: [
    P.Sandshrew, P.Gligar, P.Trapinch, P.Hoppip, P.Phanpy, P.Surskit,
    P.Zubat, P.Aron, P.Wooper,
  ],
  berrymulch: [
    /*P.Skowvet,*/ /*P.Cherubi,*/ /*P.Greedent,*/ /*P.Applin,*/ /*P.Emolga,*/
  ],
  pokebeans: [
    P.Spearow, P.Zubat, P.Poliwag, P.Magnemite, P.Shellder, P.Gastly,
    P.Staryu, P.Scyther, P.Pinsir, P.Murkrow, P.Skarmory, P.Wingull,
    P.Beldum, /*P.Drifloon,*/ /*P.Emolga,*/ /*P.Rufflet,*/ /*P.Vullaby,*/
    /*P.Fletchling,*/ /*P.Carbink,*/ /*P.Klefki,*/ /*P.Phantump,*/ /*P.Pikipek,*/
    /*P.Pyukumuku,*/
  ]
}

type FertilizerYield = {
  [fertilizer in ItemId]?: (count: number) => number
}

const fertilizerYield: FertilizerYield = {
  oran: (n) => n,
  growthmulch: (n) => n / 1.5,
  dampmulch: (n) => n * 1.5,
  stablemulch: (n) => n,
  gooeymulch: (n) => n + 1,
  amazemulch: (n) => n,
  boostmulch: (n) => n,
  richmulch: (n) => n + 3,
  surprisemulch: (n) => n,
  honey: (n) => n,
  apricorncompost: (n) => n + 1,
  featheredmulch: (n) => n * 1.5,
  classicmulch: (n) => n,
  pokefood: (n) => n + 1,
  berrymulch: (n) => n + 1,
  pokebeans: (n) => n,
}

type FertilizerMutation = {
  [fertilizer in ItemId]?: number
}

const fertilizerMutation: FertilizerMutation = {
  oran: 1,
  growthmulch: 1,
  dampmulch: 1,
  stablemulch: 0,
  gooeymulch: 2,
  amazemulch: 2,
  boostmulch: 1,
  richmulch: 1,
  surprisemulch: Infinity,
  honey: 3,
  apricorncompost: 1.5,
  featheredmulch: 1.5,
  classicmulch: 1.5,
  pokefood: 1.5,
  berrymulch: 1.5,
  pokebeans: 1.5,
}

interface BerryEntry {
  item: ItemId,
  harvest: number,
  fertilizer: ItemId
}

export function isMutationPossible(berries: BerryEntry[]): ItemId | boolean {
  const [l, c, r] = berries
  const pairings = [[l, c], [c, l], [c, r], [r, c]]
  for (const pairing of pairings) {
    /*if (pairing[0].item === 'iapapa' && pairing[0].item === 'mago') {
      return 'pomeg'
    }
    if (pairing[0].item === 'chesto' && pairing[0].item === 'persim') {
      return 'kelpsy'
    }
    if (pairing[0].item === 'oran' && pairing[0].item === 'pecha') {
      return 'qualot'
    }
    if (pairing[0].item === 'aspear' && pairing[0].item === 'leppa') {
      return 'hondew'
    }
    if (pairing[0].item === 'aguav' && pairing[0].item === 'figy') {
      return 'grepa'
    }
    if (pairing[0].item === 'lum' && pairing[0].item === 'sitrus') {
      return 'tamato'
    }
    if (pairing[0].item === 'hondew' && pairing[0].item === 'yache') {
      return 'liechi'
    }
    if (pairing[0].item === 'qualot' && pairing[0].item === 'tanga') {
      return 'ganlon'
    }
    if (pairing[0].item === 'grepa' && pairing[0].item === 'roseli') {
      return 'salac'
    }
    if (pairing[0].item === 'pomeg' && pairing[0].item === 'kasib') {
      return 'petaya'
    }
    if (pairing[0].item === 'kelpsy' && pairing[0].item === 'wacan') {
      return 'apicot'
    }
    if (pairing[0].item === 'ganlon' && pairing[0].item === 'liechi') {
      return 'kee'
    }
    if (pairing[0].item === 'salac' && pairing[0].item === 'petaya') {
      return 'maranga'
    }*/
  }

  // No mutation possible
  return false
}

export function mutateBerry(left: BerryPlot, berry: BerryPlot, right: BerryPlot) {
  const parseBerry = (berry: BerryPlot) => {
    // Parse entry
    const entries = Object.entries(berry)
    let item, harvest, fertilizer
    for (const entry of entries) {
      if (entry[0] === 'fertilizer') {
        fertilizer = entry[1]
      } else {
        item = entry[0]
        harvest = entry[1]
      }
    }
    return {
      item, harvest, fertilizer,
    }
  }
  const bLeft = parseBerry(left || berry)
  const bCenter = parseBerry(berry)
  const bRight = parseBerry(right || berry)
  const mutation = isMutationPossible([bLeft, bCenter, bRight])
  const mutationMult = fertilizerMutation[bCenter.fertilizer || 'oran']
  if (mutation && Math.random() < 0.05 * mutationMult) {
    return mutation
  }
  return bCenter.item
}

const weeds: ItemId[] = [
  'tinymushroom', 'bigmushroom', /*absorbbulb,*/ 'miracleseed',
  /*fossils,*/ /*'tartapple', 'sweetapple',*/ /*'galaricatwig',*/
  /*feathers*/
]

export const berry_plot = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const plots = await db.runTransaction(async t => {
    const userDoc = await t.get(db.collection('users').doc(userId))
    // TODO: Check user precondition
    const user = userDoc.data() as UserDoc
    const cost = getNextPlotCost(user.berryPlots)
    if (!hasItem(user, 'pokeball', cost)) {
      throw new functions.https.HttpsError('failed-precondition',
        `You need ${cost} Pokeballs`)
    }
    let {items, berryPlots} = user
    if (!berryPlots) {
      berryPlots = 0
    }
    berryPlots++
    items.pokeball -= cost
    await t.update(userDoc.ref, { items, berryPlots })
    return berryPlots
  })
  return {
    plots: 6 * plots
  }
})

interface BerryPlantParams {
  berry: ItemId
  index: number
}

export const berry_plant = functions.https.onCall(async (data: BerryPlantParams, context) => {
  const userId = context.auth.uid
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
    const userDoc = await t.get(db.collection('users').doc(userId))
    const user = userDoc.data() as UserDoc
    const {berryPlanted, items} = user
    if (data.index < 0) {
      throw new functions.https.HttpsError('failed-precondition', `Cannot write to plot ${data.index}`)
    }
    if (JSON.stringify(berryPlanted[data.index]) !== '{}') {
      throw new functions.https.HttpsError('failed-precondition', `A berry is already planted at index ${data.index}`)
    }
    const plots = getTotalPlots(user.berryPlots)
    if (plots <= data.index) {
      throw new functions.https.HttpsError('failed-precondition', `Cannnot write to plot ${data.index}`)
    }
    if (!hasItem(user, data.berry)) {
      throw new functions.https.HttpsError('failed-precondition', `You do not have item ${data.berry}`)
    }
    if (!user.berryPlanted) {
      user.berryPlanted = Array(plots).fill({})
    }
    // Apply data
    items[data.berry]--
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
  const userId = context.auth.uid
  const args = await db.runTransaction(async t => {
    const userDoc = await t.get(db.collection('users').doc(userId))
    const user = userDoc.data() as UserDoc
    const {berryPlanted, currentBadges} = user
    if (!berryPlanted[data.index]) {
      throw new functions.https.HttpsError('failed-precondition', `No berry plot at index ${data.index}`)
    }
    if (JSON.stringify(berryPlanted[data.index]) === '{}') {
      throw new functions.https.HttpsError('failed-precondition', `No berry plot at index ${data.index}`)
    }
    const entries = Object.entries(berryPlanted[data.index])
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
      berryPlanted[data.index - 1],
      berryPlanted[data.index],
      berryPlanted[data.index + 1]
    )
    // Check on wild Pokemon
    const willEncounter = Math.random() < encounterRate(user)
    let badge
    if (willEncounter) {
      badge = getFertilizerPokemon(fertilizer)
      if (badge) {
        if (Math.random() < SHINY_RATE(user.hiddenItemsFound)) {
          badge.shiny = true
        }
        currentBadges.push(Badge.toString(badge))
      }
    }
    // Update bag
    const berryYield = getYield(berryMeta, fertilizer || 'oran')
    awardItem(user, berry, berryYield)
    let weed
    if (Math.random() < 0.05) {
      weed = randomItem(weeds)
      awardItem(user, weed)
    }
    // Remove array entry
    berryPlanted[data.index] = {}

    await t.update(userDoc.ref, {
      currentBadges,
      berryPlanted,
      items: user.items,
      berryGrown: FieldValue.increment(1),
    })

    // TODO AdventureLog update

    return {
      badge,
      berryYield,
      berry,
      weed,
    }
  })
  return args
})

interface BerryFertilizeParams {
  index: number
  fertilizer: ItemId
}

export const berry_fertilize = functions.https.onCall(async (data: BerryFertilizeParams, context) => {
  const userId = context.auth.uid
  const args = await db.runTransaction(async t => {
    const userDoc = await t.get(db.collection('users').doc(userId))
    const user = userDoc.data() as UserDoc
    const {berryPlanted, items} = user
    if (!ITEMS[data.fertilizer]?.label) {
      throw new functions.https.HttpsError('failed-precondition', `Cannot use fertilizer ${data.fertilizer}`)
    }
    if (ITEMS[data.fertilizer].category !== 'fertilizer') {
      throw new functions.https.HttpsError('failed-precondition', `Is not a fertilizer ${data.fertilizer}`)
    }
    if (!hasItem(user, data.fertilizer)) {
      throw new functions.https.HttpsError('failed-precondition', `Do not have ${data.fertilizer}`)
    }
    items[data.fertilizer]--
    berryPlanted[data.index].fertilizer = data.fertilizer

    await t.update(userDoc.ref, {
      berryPlanted,
      items,
    })

    // TODO AdventureLog update

    return {
      fertilizer: data.fertilizer,
      berryPlanted,
    }
  })
  return args
})
