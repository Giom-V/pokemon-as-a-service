const functions = require('firebase-functions');
const admin = require('firebase-admin');
// Initialize Firebase
admin.initializeApp(functions.config().firebase);
// const storage = admin.storage().bucket()
const db = admin.firestore()
const settings = {timestampsInSnapshots: true};
db.settings(settings);
const FieldValue = admin.firestore.FieldValue;

const middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}

// Gotta remove the egg, gotta add a new badge
exports.hatch = functions.https.onRequest((request, response) => {
  middleware(response)
  const {key, userId} = JSON.parse(request.body)

  db.collection('users').doc(userId).get().then(doc => {
    if (!doc.exists) {
      response.status(404).send({
        html: 'Egg is missing'
      });
      return;
    }
    const {eggs, currentBadges} = doc.data();
    if (!eggs[key]) {
      response.status(404).send({
        html: 'Egg is missing'
      });
      return;
    }
    const eggDuration = 60 * 60 * 24 * 10;
    const age = Math.floor((new Date().getTime()/1000) - eggs[key].laid.seconds);
    if (age < eggDuration) {
      response.status(200).send({
        html: 'Egg is not moving much.'
      })
      return;
    }

    delete eggs[key]
    currentBadges.push(key);
    db.collection('users').doc(userId).update({
      eggs,
      currentBadges
    }).then(() => {
      db.collection('badges').doc(key).get().then(doc => {
        const {species} = doc.data();
        getPokemonBadge(key).then(url => {
          response.status(200).send({
            html: `<img src="${url}" /><br>
            Your egg hatched into ${species}!`
          })
        });
      });
    })
  });
});

exports.exchange = functions.https.onRequest((request, response) => {
  middleware(response)
  const {type, userId} = JSON.parse(request.body)

  const RATES = {
    greatball: 2,
    ultraball: 3,
    masterball:5
  }

  if (!RATES[type]) {
    response.status(404)
    return;
  }

  db.collection('users').doc(userId).get().then(doc => {
    if (!doc.exists) {
      response.status(404)
      return;
    }

    const {items} = doc.data()
    if (items.pokeball >= RATES[type]) {
      items.pokeball -= RATES[type];
      if (!items[type]) {
        items[type] = 1
      } else {
        items[type] += 1;
      }
      db.collection('users').doc(userId).update({
        'items': items
      })
      response.status(200).send({
        html: 'Exchanged'
      })
    } else {
      console.error('Need more Pokeballs')
      response.status(400).send({
        html: 'Need more Pokeballs'
      })
      return;
    }
  })
});

exports.throw = functions.https.onRequest((request, response) => {
  middleware(response)
  const {pokeball, userId} = JSON.parse(request.body)
  let currentBadges;
  let items;

  const GROUP = {
    pokeball: 'common',
    greatball: 'uncommon',
    ultraball: 'rare',
    masterball: 'legendary'
  }
  const group = GROUP[pokeball]

  db.collection('users').doc(userId).get().then(doc => {
    if (!doc.exists) {
      response.status(404)
      return;
    }

    currentBadges = doc.data().currentBadges
    items = doc.data().items
    if (!items[pokeball] || items[pokeball] <= 0) {
      console.error('No pokeballs found');
      response.status(400).send({
        html: 'No Pokeballs found'
      })
      return;
    }
    return db.collection('pokemon-categories').doc('pokeballs').collection(group).get()
  }).then(querySnapshot => {
    if (!querySnapshot) {
      console.error(`Error, cannot find find data for group ${group} as ${userId}`)
      response.status(400).send({
        html: 'Cannot find any Pokemon'
      })
      return;
    }
    const availablePokemon = querySnapshot.docs
      .map(i => i.data().badge)
      .filter(i => !currentBadges.includes(i));

    if (availablePokemon.length === 0) {
      console.error('No pokemon left to find in this group')
      response.status(400).send({
        html: 'Cannot find any Pokemon'
      })
      return;
    }

    const selectedPokemon = availablePokemon[Math.floor(Math.random() * availablePokemon.length)];
    return Promise.resolve(selectedPokemon);
  }).then(selectedPokemon => {
    if (!selectedPokemon) { response.status(400); return; }
    // Add to database
    console.log(`Adding ${selectedPokemon}`);
    currentBadges.push(selectedPokemon)

    // Remove current ball from inventory
    console.log(`Remove 1 ${pokeball}`);
    items[pokeball]--;

    return db.collection('users').doc(userId).update({
      currentBadges,
      items
    }).then(() => {
      return selectedPokemon;
    })
  }).then(selectedPokemon => {
    if (!selectedPokemon) { response.status(400); return; }

    return getPokemonBadge(selectedPokemon).then(url => {
      getPokemonDetails(selectedPokemon).then(details => {
        response.status(200).send({
          html: `<img src="${url}" /><br>
                You caught a wild ${details.species}!<br>
                ${details.species} was sent to the PC!<br><br>

                ${details.species}'s information was added to the Pokedex:<br>
                <em>${details.pokedex}</em>
              `
          })
      });
    })
  })
})

exports.gts_query = functions.https.onRequest((request, response) => {
  middleware(response)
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
  middleware(response)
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
  middleware(response)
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

exports.gts_trade = functions.https.onRequest((request, response) => {
  middleware(response)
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
  middleware(response)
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

exports.dowse = functions.https.onRequest((request, response) => {
  middleware(response)
  const {hiddenId, userId} = JSON.parse(request.body)

  db.collection('hiddenItems').doc(hiddenId).get().then(doc => {
    if (doc.exists) {
      const hiddenItem = doc.id;
      const {item, egg, encounter} = doc.data();
      if (item) {
        foundItem(userId, item, hiddenItem, response);
      } else if (egg) {
        foundEgg(userId, egg, hiddenItem, response);
      } else if (encounter) {
        foundPokemon(userId, encounter, hiddenItem, response);
      } else {
        response.status(200).send({
          html: `Nothing was found nearby.`
        })
      }
    } else {
      response.status(404).send({
        html: `Nothing was found nearby.`
      })
    }
  });
});

const foundItem = (userId, item, hiddenItem, response) => {
  // Check if the user has already gotten this item
  db.collection('users').doc(userId).get().then(doc => {
    const {items, hiddenItemsFound} = doc.data();
    if (hiddenItemsFound && hiddenItemsFound.includes(hiddenItem)) {
      response.status(200).send({
        html: `There was something here before, but you have picked it up.`
      })
    } else {
      hiddenItemsFound.push(hiddenItem);
      items[item] = !items[item] ? 1 : items[item] + 1;
      db.collection('users').doc(userId).update({
        hiddenItemsFound,
        items
      })
      console.log(item);
      getItemBadge(item)
        .then(url => {
          response.status(200).send({
            html: `You found a ${item}! The ${item} was placed in your bag.<br>
            <img src="${url}" title="${item}" />`
          })
        })
    }
  });
}

const foundEgg = (userId, egg, hiddenItem, response) => {
  // Check if the user has already gotten this Pokemon
  db.collection('users').doc(userId).get().then(doc => {
    const {currentBadges, eggs, hiddenItemsFound} = doc.data();
    if (currentBadges.includes(egg) || eggs[egg]) {
      response.status(200).send({
        html: `There was Pokemon nest here, but it is empty now.`
      })
    } else {
      eggs[egg] = {laid: FieldValue.serverTimestamp()};
      hiddenItemsFound.push(hiddenItem);
      db.collection('users').doc(userId).update({
        eggs,
        hiddenItemsFound
      })
      console.log(egg);
      response.status(200).send({
        html: `You found an egg! You carefully picked up the egg.<br>
        <img src="https://firebasestorage.googleapis.com/v0/b/` +
        `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-egg-g7.png`+
        `?alt=media&token=9669453b-2845-4361-bee8-22276a03b20b" title="Egg" />`
      })
    }
  });
}

const foundPokemon = (userId, pokemon, hiddenItem, response) => {
  // Check if the user has already gotten this Pokemon
  db.collection('users').doc(userId).get().then(doc => {
    const {currentBadges, hiddenItemsFound} = doc.data();
    if (currentBadges.includes(pokemon)) {
      response.status(200).send({
        html: `You spotted some footprints, but the owner appears to be long gone.`
      })
    } else {
      currentBadges.push(pokemon);
      hiddenItemsFound.push(hiddenItem);
      db.collection('users').doc(userId).update({
        currentBadges,
        hiddenItemsFound
      })
      db.collection('badges').doc(pokemon).get().then(doc => {
        const {species} = doc.data();
        console.log(pokemon);
        getPokemonBadge(pokemon)
          .then(url => {
            response.status(200).send({
              html: `You found a wild ${species}! Looks like it wants to stay with you.<br>
              <img src="${url}" title="${species}" />`
            })
          })
      });

    }
  });
}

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
  middleware(response)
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

exports.create_user = functions.https.onRequest((request, response) => {
  middleware(response)
  const {userId, email} = JSON.parse(request.body)

  const usersRef = db.collection('users').doc(userId);
  usersRef.set({
    items: {
      pokeball: 3, // Start with 3 Pokeballs
      greatball: 0,
      ultraball: 0,
      masterball: 0,
    },
    ldap: email.substring(0, email.indexOf('@google.com')),
    currentBadges: [
      'potw-001',
      'potw-002',
      'potw-003',
      'potw-004',
      'potw-005',
      'potw-006',
      'potw-007',
      'potw-008',
      'potw-009',
    ],
    lastPokeball: FieldValue.serverTimestamp(),
    hiddenItemsFound: [],
    eggs: {}
  }).then(() => {
    response.status(200).send({
      html: 'Welcome to the world of Pokemon'
    })
  })
});

exports.settings = functions.https.onRequest((request, response) => {
  middleware(response)
  const {userId, union, pokeindex} = JSON.parse(request.body)

  const usersRef = db.collection('users').doc(userId);
  if (union !== undefined) {
    usersRef.get().then(doc => {
      const {currentBadges} = doc.data()
      const mailingBadges = [
        'potw-010',
        'potw-011',
        'potw-012',
        'potw-013',
        'potw-014',
        'potw-015',
        'potw-016',
      ]
      if (union) {
        mailingBadges.forEach(badge => {
          currentBadges.push(badge)
        })
      } else {
        mailingBadges.forEach(badge => {
          currentBadges.splice(currentBadges.lastIndexOf(badge), 1)
        })
      }
      usersRef.update({
        'settings.union': union,
        currentBadges
      }).then(() => {
        response.status(200).send({
          html: 'ok'
        })
      })
    })
  }

  if (pokeindex !== undefined) {
    usersRef.update({
      'settings.pokeindex': pokeindex
    }).then(() => {
      response.status(200).send({
        html: 'ok'
      })
    })
  }
})

exports.npc = functions.https.onRequest((request, response) => {
  middleware(response)
  const {userId} = JSON.parse(request.body)
  db.collection('users').doc(userId).get().then(doc => {
    db.collection('users').doc(`npc-${userId}`).set(doc.data()).then(() => {
      db.collection('users').doc(userId).delete().then(() => {
        response.status(200).send({
          html: 'You have reset your account.'
        })
      })
    })
  });
});

const getPokemonDetails = (key) => {
  return new Promise((resolve, reject) => {
    db.collection('badges').doc(key).get().then(doc => {
      const {species, pokedex} = doc.data();
      resolve({species, pokedex});
    });
  });
}

const getPokemonBadge = (key) => {
  return Promise.resolve(`https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
    `?alt=media&token=cbe2b867-cf92-4719-bff8-33f2d9ddfee7`);
}

const getItemBadge = (key) => {
  return Promise.resolve(`https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-${key}.png` +
    `?alt=media`)
}