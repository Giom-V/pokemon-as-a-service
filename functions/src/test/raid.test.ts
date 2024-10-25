// Keep this for running test
// Initialize Firebase
const admin = require('firebase-admin');
// Initialize Firebase
admin.initializeApp({
  credential: admin.credential.cert(require('../fb-credentials.json')),
  databaseURL: "https://pokemon-of-the-week.firebaseio.com",
  storageBucket: "pokemon-of-the-week.appspot.com",
});

import test from 'ava'
import { Pokemon, Badge, fromPersonality } from '../../../shared/src/badge3';
import { BadgeId } from '../../../shared/src/pokemon/types';
import {violatesSpeciesClause, violatesRoomSize, raidSelectPreconditionCheck, CREATED} from '../battle-raid.utils'
import { DbRaid, Users } from '../db-types'
import { F } from '../../../shared/src/server-types';

// Placeholders,
const boss = 'potw-130'
const host = 'placeholder'
const location = 'US-MTV'
const locationLabel = 'Mountain View'
const locationWeather = 'Rain'
const timestamp = {
  toMillis: () => Date.now() - 1000
} as any
const timestampLastUpdated = {
  toMillis: () => Date.now() - 1000
} as any

const emptyRaid = () => {
  const raid: DbRaid = {
    boss,
    host,
    location,
    locationLabel,
    locationWeather,
    playerList: [],
    timestamp,
    rating: 1,
    state: 0,
    timestampLastUpdated,
    isPublic: false,
    wishes: 0,
  }
  return raid
}

const emptyUser = () => {
  const user: Users.Doc = {
    battleStadiumRecord: [0, 0, 0, 0],
    eggs: [],
    eggsLaid: 0,
    hiddenItemsFound: [],
    items: {},
    lastPokeball: 1,
    ldap: 'nobody-else',
    location: 'US-MTV',
    moveTutors: 0,
    raidRecord: [0, 0, 0, 0],
    settings: {
      disableRealtime: false, disableSyncTeams: false,
      pokeindex: false, theme: 'dark', union: false,
      flagLocation2: false, flagSearch2: false,
      flagTag: false, flagAchievementService: false,
      notification: {
        BATTLE_LEADERBOARD: {inapp: true, push: true},
        GTS_COMPLETE: {inapp: true, push: true},
        ITEM_DISPENSE: {inapp: true, push: true},
        RAID_CLAIM: {inapp: true, push: true},
        RAID_COMPLETE: {inapp: true, push: true},
        RAID_EXPIRE: {inapp: true, push: true},
        RAID_RESET: {inapp: true, push: true},
        VOYAGE_COMPLETE: {inapp: true, push: true},
        PLAYER_EVENT: {inapp: true, push: true},
        GAME_EVENT: {inapp: true, push: true},
      }
    },
    strikes: 0,
    pokemon: {
      // Basic forms of Bulbasaur, Charmander, Squirtle
      '1': {
        [fromPersonality({pokeball: 'pokeball', location: 'US-MTV', shiny: false, affectionate: false, gender: ''}, 1)]: 1
      },
      '4': {
        [fromPersonality({pokeball: 'pokeball', location: 'US-MTV', shiny: false, affectionate: false, gender: ''}, 4)]: 1
      },
      '7': {
        [fromPersonality({pokeball: 'pokeball', location: 'US-MTV', shiny: false, affectionate: false, gender: ''}, 7)]: 1
      }
    },
    pokedex: {
      kanto: 0, johto: 0, hoenn: 0, sinnoh: 0,
      unova: 0, kalos: 0, alola: 0, galar: 0,
      hisui: 0, paldea: 0, lost: 0,
    },
    researchCurrent: {},
    researchCompleted: 0,
  }
  return user
}

const select: F.RaidSelect.PlayerSelect = {
  raidId: '123',
  species: 'null',
  ready: false,
}

test('Species Clause - Novel Pkmn', t => {
  const raid = emptyRaid()
  t.false(violatesSpeciesClause(raid, 'user123', Badge.fromLegacy('potw-001').toString()))
})

test('Species Clause - Shiny Pkmn', t => {
  const raid = emptyRaid()
  raid.players = {
    user123: {
      ldap: 'user123',
      ready: false,
      species: 'potw-001',
    }
  }
  const shinyBulb = Pokemon(1, {shiny: true})
  t.false(violatesSpeciesClause(raid, 'user456', shinyBulb))
})

test('Species Clause - Replace Pkmn', t => {
  const raid = emptyRaid()
  raid.players = {
    user123: {
      ldap: 'user123',
      ready: false,
      species: 'potw-001',
    }
  }
  const bulb1 = Pokemon(1, {variant: 1})
  t.false(violatesSpeciesClause(raid, 'user123', bulb1))
});

test('Species Clause - Same Pkmn', t => {
  const raid = emptyRaid()
  raid.players = {
    user123: {
      ldap: 'user123',
      ready: false,
      species: 'potw-001',
    }
  }
  t.true(violatesSpeciesClause(raid, 'user456', Badge.fromLegacy('potw-001').toString()))
})

test('Species Clause - Variant Pkmn', t => {
  const raid = emptyRaid()
  raid.players = {
    user123: {
      ldap: 'user123',
      ready: false,
      species: 'potw-001',
    }
  }
  const bulb1 = Pokemon(1, {variant: 1})
  t.true(violatesSpeciesClause(raid, 'user456', bulb1))
})

test('Species Clause - Form Pkmn', t => {
  const raid = emptyRaid()
  raid.players = {
    user123: {
      ldap: 'user123',
      ready: false,
      species: 'potw-025-kantonian' as BadgeId,
    },
    user124: {
      ldap: 'user123',
      ready: false,
      species: 'potw-001-shiny' as BadgeId,
    }
  }
  const pik = Pokemon(25, {})
  t.true(violatesSpeciesClause(raid, 'user456', pik))
})

test('Room Size - First Player', t => {
  const raid = emptyRaid()
  t.false(violatesRoomSize(raid, 'user123', select))
})

test('Room Size - Too many players', t => {
  const raid = emptyRaid()
  raid.players = {} // Make non-undefined for testing
  raid.playerList = ['user123', 'user456', 'user789', 'userABC']
  t.true(violatesRoomSize(raid, 'userDEF', select))
})

test('Room Size - Too many players sans host', t => {
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.players = {} // Make non-undefined for testing
  raid.playerList = ['user456', 'user789', 'userABC']
  t.true(violatesRoomSize(raid, 'userDEF', select))
})

test('Room Size - Too many players but there is the host', t => {
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.players = {} // Make non-undefined for testing
  raid.playerList = ['user123', 'user456', 'user789']
  t.false(violatesRoomSize(raid, 'userABC', select))
})

test('Room Size - Update selection', t => {
  const raid = emptyRaid()
  raid.playerList = ['user123', 'user456', 'user789', 'userABC']
  t.false(violatesRoomSize(raid, 'userABC', select))
})

test('Room Size - Host updates selection', t => {
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.playerList = ['user123', 'user456', 'user789', 'userABC']
  t.false(violatesRoomSize(raid, 'user123', select))
})

test('Room Size - Host joins', t => {
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.playerList = ['user456', 'user789', 'userABC']
  t.false(violatesRoomSize(raid, 'user123', select))
})

test('Leave raid - User not in raid', async t => {
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.players = {
    user456: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
    user789: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
    userABC: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
  }
  raid.playerList = ['user456', 'user789', 'userABC']
  const user = emptyUser()
  user.ldap = 'user123'
  await t.throwsAsync(async () => {
    await raidSelectPreconditionCheck(raid, user, 'userBCD', select)
  })
})

test.skip('Leave raid - User is host', async t => {
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.players = {
    user456: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
    user789: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
    userABC: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
  }
  raid.playerList = ['user456', 'user789', 'userABC']
  const user = emptyUser()
  user.ldap = 'user123'
  const res = await raidSelectPreconditionCheck(raid, user, 'user123', select)
  t.is(res.state, 'LEAVE')
})

test('Leave raid - User partially in raid', async t => {
  // Some kind of DB glitch results in the player in playerList
  // but not in players map.
  const raid = emptyRaid()
  raid.host = 'user123'
  raid.players = {
    user456: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
    user789: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
    userABC: {
      ldap: 'user456',
      ready: false,
      species: 'potw-001',
    },
  }
  raid.playerList = ['user456', 'user789', 'userBCD']
  const user = emptyUser()
  user.ldap = 'user123'
  const select: F.RaidSelect.PlayerSelect = {
    raidId: 'raid123',
    species: 'null',
    ready: false,
  }
  await t.throwsAsync(async () => {
    await raidSelectPreconditionCheck(raid, user, 'userBCD', select)
  })
})

test('Precondition', async t => {
  const timestamp = {
    toMillis: () => 1
  }
  const raid: DbRaid = {
    boss: 'potw-151',
    host: 'nobody',
    isPublic: false,
    location: 'US-MTV',
    locationLabel: 'Mountain View',
    locationWeather: 'Sunny',
    playerList: [],
    rating: 1,
    state: CREATED,
    timestamp: timestamp as FirebaseFirestore.Timestamp,
    timestampLastUpdated: timestamp as FirebaseFirestore.Timestamp,
    wishes: 0,
  }

  const user = emptyUser()

  await t.throwsAsync(async () => {
    await raidSelectPreconditionCheck(raid, user, 'nobody-else', select)
  })
})
