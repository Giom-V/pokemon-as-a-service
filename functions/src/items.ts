import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'

const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

const itemTransformationMap = {
  firestone: {
    usable: (target) => {
      return [
        'potw-037',
        'potw-058',
        'potw-133',
        'potw-513',
      ].indexOf(target) > -1
    },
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
  },
  thunderstone: {
    usable: (target) => {
      return [
        'potw-025',
        'potw-133',
      ].indexOf(target) > -1
    },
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
  },
  protein: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    'potw-236': {
      badge: 'potw-106',
      name1: 'Tyrogue',
      name2: 'Hitmonlee',
    }
  },
  calcium: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    'potw-236': {
      badge: 'potw-106',
      name1: 'Tyrogue',
      name2: 'Hitmonlee',
    }
  },
  iron: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    'potw-236': {
      badge: 'potw-107',
      name1: 'Tyrogue',
      name2: 'Hitmonchan',
    }
  },
  zinc: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    'potw-236': {
      badge: 'potw-107',
      name1: 'Tyrogue',
      name2: 'Hitmonchan',
    }
  },
  hpup: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    'potw-236': {
      badge: 'potw-237',
      name1: 'Tyrogue',
      name2: 'Hitmontop',
    }
  },
  carbos: {
    usable: (badge) => {
      return [
        'potw-236'
      ].includes(badge)
    },
    'potw-236': {
      badge: 'potw-237',
      name1: 'Tyrogue',
      name2: 'Hitmontop',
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
  },
}

exports.use_item = functions.https.onCall(async (data, context) => {
  const userId = context.auth.uid
  const {item, target, hours} = data
  console.log(`Use ${item} on ${target} at ${hours} hours`)

  const doc = await db.collection('users').doc(userId).get()
  if (!doc.exists) {
    throw new functions.https.HttpsError('invalid-argument', 'User does not exist');
  }

  const {items, currentBadges} = doc.data()

  if (itemTransformationMap[item] && itemTransformationMap[item].usable(target, currentBadges)) {
    if (!items[item] || items[item] <= 0) {
      console.error(item, 'is not available for this user')
      throw new functions.https.HttpsError('invalid-argument', 
        `Item ${item} cannot be found`);
    }
    items[item]-- // Remove item from your bag

    if (!currentBadges.includes(target)) {
      console.error('User does not have', target)
      throw new functions.https.HttpsError('invalid-argument', 
        `Pokemon ${target} cannot be found`);
    }

    const index = currentBadges.indexOf(target)
    let transform;
    if (typeof itemTransformationMap[item][target] === 'object') {
      transform = itemTransformationMap[item][target]
    } else {
      // Evaluate based on the time.
      transform = itemTransformationMap[item][target](hours)
    }
    currentBadges[index] = transform.badge

    await db.collection('users').doc(userId).update({
      items,
      currentBadges
    })

    await db.collection('items-history').add({
      item,
      userId,
      target,
      timestamp: FieldValue.serverTimestamp(),
    })

    // As a temporary measure, invalidate the adventureLog
    try {
      await db.collection('users').doc(userId).collection('adventureLog').doc('itemHistory').update({
        upToDate: false
      })
    } catch (e) {
      console.warn('User does not have an adventure log')
    }

    return {
      html: `Congratulations! Your ${transform.name1} has evolved into ${transform.name2}!` +
        `<br><img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${transform.badge}.png?alt=media" />`
    }
  } else {
    throw new functions.https.HttpsError('invalid-argument', 
        `There's a time and place for everything, but not now.`);
  }
});