const functions = require('firebase-functions');
const admin = require('firebase-admin');
const FieldValue = admin.firestore.FieldValue;
const Utils = require('./utils')

const tradeEvolutionsMap = {
  'potw-067': {
    badge: 'potw-068',
    name1: 'Machoke',
    name2: 'Machamp',
  },
  'potw-064': {
    badge: 'potw-065',
    name1: 'Kadabra',
    name2: 'Alakazam',
  },
  'potw-075': {
    badge: 'potw-076',
    name1: 'Graveler',
    name2: 'Golem',
  },
  'potw-093': {
    badge: 'potw-094',
    name1: 'Haunter',
    name2: 'Gengar',
  },
}

exports.gts_query = functions.https.onRequest((request, response) => {
    Utils.middleware(response)
    const {userId} = JSON.parse(request.body)
    const entries = []
    db.collection('gts').where('completed', '==', false).get().then(querySnapshot => {
      querySnapshot.forEach(doc => {
        entries.push({
          id: doc.id,
          data: {
            species: doc.data().species,
            lookingFor: doc.data().lookingFor,
            user: userId == doc.data().user ? userId : undefined
          }
        })
      })
      response.status(200).send(entries)
    })
  })

exports.gts_history = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {userId} = JSON.parse(request.body)
  const entriesCreated = []
  const entriesCompleted = []
  db.collection('gts')
    .where('user', '==', userId)
    .where('completed', '==', true)
    .get()
    .then(querySnapshot => {
      querySnapshot.forEach(doc => {
        entriesCreated.push({
          species: doc.data().species,
          lookingFor: doc.data().lookingFor,
        })
      })

      // Now do it for the set of users
      return db.collection('gts')
        .where('user2', '==', userId)
        .where('completed', '==', true)
        .get()
    }).then(querySnapshot => {
      querySnapshot.forEach(doc => {
        entriesCompleted.push({
          species: doc.data().species,
          lookingFor: doc.data().lookingFor,
        })
      })
      response.status(200).send({
        entriesCreated,
        entriesCompleted
      })
    })
})

exports.gts_upload = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {species, lookingFor, user} = JSON.parse(request.body)

  db.collection('users').doc(user).get().then(doc => {
    if (!doc.exists) {
      response.status(404);
      return;
    }
    const {currentBadges} = doc.data();
    console.log(user, currentBadges, lookingFor)
    db.collection('badges').where('species', '==', species).get().then(snapshot => {
      if (!snapshot.empty) {
        const badge = snapshot.docs[0].id
        console.log('Creating listing for', badge)
        if (!currentBadges.includes(badge)) {
          console.error('User does not have mon')
          response.status(400).send({
            html: 'You do not have the Pokemon to trade'
          })
          return;
        }
        db.collection('badges').where('species', '==', lookingFor).get().then(snapshot => {
          if (!snapshot.empty) {
            db.collection('gts').add({
              user,
              species,
              lookingFor,
              completed: false,
              timestampInitiated: FieldValue.serverTimestamp(),
            }).then(docRef => {
              response.status(200).send({
                html: `OK ${docRef.id}`
              })
              return;
            }).catch((e) => {
              console.error(e)
              response.status(500).send({
                html: 'Error happened'
              })
            })
          } else {
            console.error('Looking for error')
            response.status(400).send({
              html: 'Looking for not a Pokemon'
            })
            return;
          }
        });
      } else {
        console.error('Looking for error')
        response.status(400).send({
          html: 'Trying to upload not a Pokemon'
        })
        return;
      }
    })
  });
});

exports.gts_trade = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {tradeId, userId} = JSON.parse(request.body)
  let userBadges;
  console.log(tradeId, userId);

  db.collection('users').doc(userId).get().then(userDoc => {
    if (!userDoc.exists) {
      response.status(404).send({
        html: 'User does not exist'
      })
    }
    userBadges = userDoc.data().currentBadges;
    console.log(userBadges);
    db.collection('gts').doc(tradeId).get().then(gtsDoc => {
      if (!gtsDoc.exists) {
        response.status(404).send({
          html: 'Trade does not exist'
        })
      }
      const {species, lookingFor, user} = gtsDoc.data();
      console.log(species, lookingFor, user)

      const getIdsPromises = [
        db.collection('badges').where('species', '==', species).get(),
        db.collection('badges').where('species', '==', lookingFor).get()
      ];
      Promise.all(getIdsPromises).then(values => {
        // Grant you a badge, remove the previous one
        const userPkmn = values[1].docs[0].id;
        const otherPkmn = values[0].docs[0].id
        console.log(userPkmn, otherPkmn)
        if (!userBadges.includes(userPkmn)) {
          response.status(400).send({
            html: 'User does not have that Pokemon'
          })
          return;
        }

        userBadges.splice(userBadges.indexOf(userPkmn), 1)
        if (tradeEvolutionsMap[otherPkmn]) {
          // Evolve Pokemon first
          userBadges.push(tradeEvolutionsMap[otherPkmn].badge)
          console.log('Evolving other Pokemon as it arrives')
        } else {
          userBadges.push(otherPkmn)
        }

        db.collection('users').doc(userId).update({
          currentBadges: userBadges
        }).then(() => {
          // Grant the other user a badge
          db.collection('users').doc(user).get().then(otherDoc => {
            const otherBadges = otherDoc.data().currentBadges;

            otherBadges.splice(otherBadges.indexOf(otherPkmn), 1)
            if (tradeEvolutionsMap[userPkmn]) {
              // Evolve Pokemon first
              otherBadges.push(tradeEvolutionsMap[userPkmn].badge)
              console.log('Evolving your Pokemon as it leaves')
            } else {
              otherBadges.push(userPkmn);
            }

            db.collection('users').doc(user).update({
              currentBadges: otherBadges
            })
          })
        }).then(() => {
          // Update the GTS entry to remove it from active listings
          db.collection('gts').doc(tradeId).update({
            // Log this trade for posterity
            timestampCompleted: FieldValue.serverTimestamp(),
            completed: true,
            user2: userId,
          }).then(() => {
            response.status(200).send({
              html: 'Trade completed'
            })
          })
        })
      })
    })
  });
});

exports.gts_cancel = functions.https.onRequest((request, response) => {
  Utils.middleware(response)
  const {tradeId, userId} = JSON.parse(request.body)
  console.log(tradeId, userId)

  db.collection('gts').doc(tradeId).get().then(gtsDoc => {
    if (!gtsDoc.exists) {
      response.status(404).send({
        html: 'Trade ID not found'
      });
      return;
    }
    const {user} = gtsDoc.data();
    if (user !== userId) {
      response.status(400).send({
        html: 'Cannot cancel this GTS listing'
      });
      return;
    }

    db.collection('gts').doc(tradeId).delete().then(() => {
      response.status(200).send({
        html: 'Trade completed'
      })
    })
  });
});
