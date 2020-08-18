import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { EOVERFLOW } from 'constants';
import { Badge } from './badge';
import * as Sprite from './sprites';

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;

export interface ItemEntry {
  item: string
  userId: string
  target?: string
  seekingPkmn?: string
  offeredPkmn?: string
  timestamp: FirebaseFirestore.FieldValue | FirebaseFirestore.Timestamp | number
}

export interface ItemEntryAdventureLog {
  timestamp: number
  item: string
  target: string
}

interface EvolutionEntry {
  badge: string,
  name1: string,
  name2: string,
}

type EvolutionEntryFunction = (hours: number) => EvolutionEntry

export interface ItemTransformationMap {
  [key: string]: {
    usable: (target: string, currentPokemon?: string[]) => boolean,
    pokemon: {
      [pkmnId: string]: EvolutionEntry | EvolutionEntryFunction
    }
  }
}

export const genAdventureLog = (docs: ItemEntry[]) => {
  // Design it to be a single doc
  // Primarily used for Pokedex registration
  //   also includes some historical information
  const adventureLogSet = new Set<any>()
  const timestamps: number[] = []
  docs.forEach(doc => {
    const payload = {
      target: doc.target || doc.offeredPkmn,
      item: doc.item
    }
    if (!adventureLogSet.has(payload)) {
      // Only keep important entries in adventure log
      // Silently drop others
      adventureLogSet.add(payload)
      if (typeof doc.timestamp === 'number') {
        timestamps.unshift(doc.timestamp)
      } else {
        const time = doc.timestamp as FirebaseFirestore.Timestamp
        timestamps.unshift(time.toMillis())
      }
    }
  })
  const adventureDoc: ItemEntryAdventureLog[] = [...adventureLogSet]
    .filter(entry => entry.target)
    .map(entry => {
      return {
        ...entry,
        timestamp: timestamps.pop() // Get timestamps from reverse order
      }
    })
  return adventureDoc
}

const itemTransformationMap: ItemTransformationMap = {
  firestone: {
    usable: (target) => {
      return [
        'potw-037',
        'potw-058',
        'potw-133',
        'potw-513',
      ].indexOf(target) > -1
    },
    pokemon: {
      'potw-037': {
        badge: 'potw-038',
        name1: 'Vulpix',
        name2: 'Ninetales'
      },
      'potw-058': {
        badge: 'potw-059',
        name1: 'Growlithe',
        name2: 'Arcanine'
      },
      'potw-133': {
        badge: 'potw-136',
        name1: 'Eevee',
        name2: 'Flareon',
      },
    }
  },
  leafstone: {
    usable: (badge) => {
      return [
        'potw-044',
        'potw-070',
        'potw-102',
        'potw-274',
        'potw-511',
      ].indexOf(badge) > -1
    },
    pokemon: {
      'potw-044': {
        badge: 'potw-045',
        name1: 'Gloom',
        name2: 'Vileplume',
      },
      'potw-070': {
        badge: 'potw-071',
        name1: 'Weepinbell',
        name2: 'Victreebel',
      },
      'potw-102': {
        badge: 'potw-103',
        name1: 'Exeggcute',
        name2: 'Exeggutor',
      },
      'potw-274': {
        badge: 'potw-275',
        name1: 'Nuzleaf',
        name2: 'Shiftry',
      }
    }
  },
  thunderstone: {
    usable: (target) => {
      return [
        'potw-025',
        'potw-133',
      ].indexOf(target) > -1
    },
    pokemon: {
      'potw-025': {
        badge: 'potw-026',
        name1: 'Pikachu',
        name2: 'Raichu'
      },
      'potw-133': {
        badge: 'potw-135',
        name1: 'Eevee',
        name2: 'Jolteon',
      }
    }
  },
  waterstone: {
    usable: (badge) => {
      return [
        'potw-061',
        'potw-090',
        'potw-120',
        'potw-133',
        'potw-271',
        'potw-515',
      ].indexOf(badge) > -1
    },
    pokemon: {
      'potw-061': {
        badge: 'potw-062',
        name1: 'Poliwhirl',
        name2: 'Poliwrath',
      },
      'potw-090': {
        badge: 'potw-091',
        name1: 'Shellder',
        name2: 'Cloyster'
      },
      'potw-120': {
        badge: 'potw-121',
        name1: 'Staryu',
        name2: 'Starmie'
      },
      'potw-133': {
        badge: 'potw-134',
        name1: 'Eevee',
        name2: 'Vaporeon',
      },
      'potw-271': {
        badge: 'potw-272',
        name1: 'Lombre',
        name2: 'Ludicolo',
      }
    }
  },
  moonstone: {
    usable: (badge) => {
      return [
        'potw-030',
        'potw-033',
        'potw-035',
        'potw-039',
        'potw-300',
        'potw-517',
      ].indexOf(badge) > -1
    },
    pokemon: {
      'potw-030': {
        badge: 'potw-031',
        name1: 'Nidorina',
        name2: 'Nidoqueen',
      },
      'potw-033': {
        badge: 'potw-034',
        name1: 'Nidorino',
        name2: 'Nidoking',
      },
      'potw-035': {
        badge: 'potw-036',
        name1: 'Clefairy',
        name2: 'Clefable',
      },
      'potw-039': {
        badge: 'potw-040',
        name1: 'Jigglypuff',
        name2: 'Wigglytuff',
      },
      'potw-300': {
        badge: 'potw-301',
        name1: 'Skitty',
        name2: 'Delcatty',
      },
      'potw-517': {
        badge: 'potw-517',
        name1: 'Munna',
        name2: 'Musharna',
      },
    }
  },
  sunstone: {
    usable: (badge) => {
      return [
        'potw-044',
        'potw-191',
        'potw-546',
        'potw-548',
        'potw-694',
      ].includes(badge)
    },
    pokemon: {
      'potw-044': {
        badge: 'potw-182',
        name1: 'Gloom',
        name2: 'Bellossom'
      },
      'potw-191': {
        badge: 'potw-192',
        name1: 'Sunkern',
        name2: 'Sunflora'
      },
      'potw-546': {
        badge: 'potw-547',
        name1: 'Cottonee',
        name2: 'Whimsicott',
      },
      'potw-548': {
        badge: 'potw-549',
        name1: 'Petilil',
        name2: 'Lilligant',
      },
      'potw-694': {
        badge: 'potw-695',
        name1: 'Helioptile',
        name2: 'Heliolisk',
      }
    }
  },
  protein: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    pokemon: {
      'potw-236': {
        badge: 'potw-106',
        name1: 'Tyrogue',
        name2: 'Hitmonlee',
      }
    }
  },
  calcium: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    pokemon: {
      'potw-236': {
        badge: 'potw-106',
        name1: 'Tyrogue',
        name2: 'Hitmonlee',
      }
    }
  },
  iron: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    pokemon: {
      'potw-236': {
        badge: 'potw-107',
        name1: 'Tyrogue',
        name2: 'Hitmonchan',
      }
    }
  },
  zinc: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    pokemon: {
      'potw-236': {
        badge: 'potw-107',
        name1: 'Tyrogue',
        name2: 'Hitmonchan',
      }
    }
  },
  hpup: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    pokemon: {
      'potw-236': {
        badge: 'potw-237',
        name1: 'Tyrogue',
        name2: 'Hitmontop',
      }
    }
  },
  carbos: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    pokemon: {
      'potw-236': {
        badge: 'potw-237',
        name1: 'Tyrogue',
        name2: 'Hitmontop',
      }
    }
  },
  pomeg: {
    usable: (badge, currentBadges) => {
      // Check that this is not a recent Pokemon
      if (currentBadges.indexOf(badge) > currentBadges.length - 5) {
        console.warn('This Pokemon needs to spend more time with you')
        return false
      }
      return [
        'potw-042',
        'potw-113',
        'potw-133',
        'potw-172',
        'potw-173',
        'potw-174',
        'potw-175',
      ].includes(badge)
    },
    pokemon: {
      'potw-042': {
        badge: 'potw-169',
        name1: 'Golbat',
        name2: 'Crobat',
      },
      'potw-113': {
        badge: 'potw-242',
        name1: 'Chansey',
        name2: 'Blissey',
      },
      'potw-133': (hours) => {
        if (hours > 6 && hours < 18) {
          return {
            badge: 'potw-196',
            name1: 'Eevee',
            name2: 'Espeon'
          }
        } else {
          return {
            badge: 'potw-197',
            name1: 'Eevee',
            name2: 'Umbreon'
          }
        }
      },
      'potw-172': {
        badge: 'potw-025',
        name1: 'Pichu',
        name2: 'Pikachu',
      },
      'potw-173': {
        badge: 'potw-035',
        name1: 'Cleffa',
        name2: 'Clefairy',
      },
      'potw-174': {
        badge: 'potw-039',
        name1: 'Igglybuff',
        name2: 'Jigglypuff',
      },
      'potw-175': {
        badge: 'potw-176',
        name1: 'Togepi',
        name2: 'Togetic',
      }
    }
  },
  kelpsy: {
    usable: (badge, currentBadges) => {
      // Check that this is not a recent Pokemon, but more recent
      if (currentBadges.indexOf(badge) > currentBadges.length - 3) {
        console.warn('This Pokemon needs to spend more time with you')
        return false
      }
      return [
        'potw-042',
        'potw-113',
        'potw-133',
        'potw-172',
        'potw-173',
        'potw-174',
        'potw-175',
      ].includes(badge)
    },
    pokemon: {
      'potw-042': {
        badge: 'potw-169',
        name1: 'Golbat',
        name2: 'Crobat',
      },
      'potw-113': {
        badge: 'potw-242',
        name1: 'Chansey',
        name2: 'Blissey',
      },
      'potw-133': (hours) => {
        if (hours > 6 && hours < 18) {
          return {
            badge: 'potw-196',
            name1: 'Eevee',
            name2: 'Espeon'
          }
        } else {
          return {
            badge: 'potw-197',
            name1: 'Eevee',
            name2: 'Umbreon'
          }
        }
      },
      'potw-172': {
        badge: 'potw-025',
        name1: 'Pichu',
        name2: 'Pikachu',
      },
      'potw-173': {
        badge: 'potw-035',
        name1: 'Cleffa',
        name2: 'Clefairy',
      },
      'potw-174': {
        badge: 'potw-039',
        name1: 'Igglybuff',
        name2: 'Jigglypuff',
      },
      'potw-175': {
        badge: 'potw-176',
        name1: 'Togepi',
        name2: 'Togetic',
      }
    }
  },
  prismscale: {
    usable: (badge) => {
      return [
        'potw-349'
      ].includes(badge)
    },
    pokemon: {
      'potw-349': {
        badge: 'potw-350',
        name1: 'Feebas',
        name2: 'Milotic',
      }
    }
  }
}

interface UseItemRequest {
  item: string,
  target: string,
  hours: number
}

exports.use_item = functions.https.onCall(async (data: UseItemRequest, context) => {
  const userId = context.auth.uid
  const {item, target, hours} = data
  const simpleTarget = Badge.toSimpleString(target)
  console.log(`Use ${item} on ${target} at ${hours} hours`)

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }
  if (!item) {
    throw new functions.https.HttpsError('invalid-argument', 'Item does not exist');
  }

  const {items, currentBadges} = doc.data()

  if (itemTransformationMap[item] && itemTransformationMap[item].usable(simpleTarget, currentBadges)) {
    if (!items[item] || items[item] <= 0) {
      console.error(`${item} is not available for this user`)
      throw new functions.https.HttpsError('invalid-argument', 
        `Item ${item} cannot be found`);
    }
    items[item]-- // Remove item from your bag

    if (!currentBadges.includes(target)) {
      console.error(`User does not have ${target}`)
      throw new functions.https.HttpsError('invalid-argument', 
        `Pokemon ${target} cannot be found`);
    }

    const index = currentBadges.indexOf(target)
    let transform;
    if (typeof itemTransformationMap[item].pokemon[simpleTarget] === 'object') {
      transform = itemTransformationMap[item].pokemon[simpleTarget]
    } else {
      // Evaluate based on the time.
      const evoFunction = itemTransformationMap[item].pokemon[simpleTarget] as EvolutionEntryFunction
      transform = evoFunction(hours)
    }
    const transformBadge = Badge.toBadge(transform.badge)
    const currentBadge = Badge.toBadge(currentBadges[index])
    currentBadge.id = transformBadge.id
    currentBadges[index] = Badge.toString(currentBadge)

    await db.collection('users').doc(userId).update({
      items,
      currentBadges
    })

    const itemEntry: ItemEntry = {
      item,
      userId,
      target,
      timestamp: FieldValue.serverTimestamp(),
    }
    await db.collection('items-history').add(itemEntry)

    try {
      const simpleItemEntry: ItemEntryAdventureLog = {
        timestamp: Date.now(),
        target,
        item,
      }
      await db.collection('users').doc(userId).collection('adventureLog').doc('itemHistory').update({
        upToDate: true,
        items: FieldValue.arrayUnion(simpleItemEntry)
      })
    } catch (e) {
      console.warn('Items - User does not have an adventure log', e)
    }

    return {
      html: `Congratulations! Your ${transform.name1} has evolved into ${transform.name2}!` +
        `<br><img src="${Sprite.pkmnBadge(currentBadge)}" />`
    }
  } else {
    throw new functions.https.HttpsError('invalid-argument', 
        `There's a time and place for everything, but not now.`);
  }
});
