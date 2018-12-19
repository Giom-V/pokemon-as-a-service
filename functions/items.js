const functions = require('firebase-functions')
const admin = require('firebase-admin');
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
}

exports.use_item = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {userId, item, target} = JSON.parse(request.body)

  if (itemTransformationMap[item] && itemTransformationMap[item].usable(target)) {
    db.collection('users').doc(userId).get().then(doc => {
      if (!doc.exists) {
        response.status(404);
        return;
      }
      const {items, currentBadges} = doc.data()
      if (!items[item] || items[item] <= 0) {
        console.error(item, 'is not available for this user')
        response.status(401).send({
          html: 'Item cannot be found'
        })
        return;
      }
      items[item]-- // Remove item from your bag

      if (!currentBadges.includes(target)) {
        console.error('User does not have', target)
        response.status(401).send({
          html: 'Pokemon cannot be found'
        })
        return;
      }
      const index = currentBadges.indexOf(target)
      const transform = itemTransformationMap[item][target]
      currentBadges[index] = transform.badge
      db.collection('users').doc(userId).update({
        items,
        currentBadges
      }).then(() => {
        db.collection('items-history').add({
          item,
          userId,
          target,
          timestamp: FieldValue.serverTimestamp(),
        })
      }).then(() => {
        response.status(200).send({
          html: `Congratulations! Your ${transform.name1} has evolved into ${transform.name2}!` +
            `<br><img src="https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2F${transform.badge}.png?alt=media" />`
        })
      })
    });
  } else {
    response.status(401).send({
      html: 'There\'s a time and place for everything, but not now.'
    })
  }
});