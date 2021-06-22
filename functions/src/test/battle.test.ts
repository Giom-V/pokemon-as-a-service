// Initialize Firebase
const admin = require('firebase-admin');
admin.initializeApp();

import test from 'ava'
import { criticalHit, typeMultiplier, bySpeed, attack, turn, SpeedAlignedAction, byPriority } from '../battle-frontier-2'
import { Movepool, BUFF_STAT } from '../battle/movepool';
import { Inventory } from '../battle/inventory';
import { AbilityDex } from '../battle/ability';
import { Pokemon, Field, MoveInput, Move } from '../battle/types'
import { Weathers } from '../battle/weather';
import { StatusMap } from '../battle/status';

const MAGIKARP: Pokemon = {
  species: 'Magikarp',
  badge: 'potw-129',
  pokedex: '', moveTMs: [],
  currentHp: 100,
  totalHp: 100,
  move: 'Splash',
  movePrimary: Movepool.Splash,
  fainted: false,
  type1: 'Water',
  hp: 1,
  attack: 1,
  defense: 1,
  spAttack: 1,
  spDefense: 1,
  speed: 1,
  heldItemConsumed: false,
  heldItemTotallyConsumed: false,
  moves: {lastMove: ''},
  statBuffs: {
    attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
  },
}

const GOLEM: Pokemon = {
  species: 'Golem',
  badge: 'potw-076',
  pokedex: '', moveTMs: [],
  currentHp: 100,
  totalHp: 100,
  move: 'Tackle',
  movePrimary: Movepool.Tackle,
  fainted: false,
  type1: 'Rock',
  type2: 'Ground',
  hp: 1,
  attack: 1,
  defense: 1,
  spAttack: 1,
  spDefense: 1,
  speed: 2,
  heldItemConsumed: false,
  heldItemTotallyConsumed: false,
  moves: {lastMove: ''},
  statBuffs: {
    attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
  },
}

const ELECTRODE: Pokemon = {
  species: 'Electrode',
  badge: 'potw-101',
  pokedex: '', moveTMs: [],
  currentHp: 100,
  totalHp: 100,
  move: 'Tackle',
  movePrimary: Movepool.Tackle,
  fainted: false,
  type1: 'Electric',
  hp: 1,
  attack: 1,
  defense: 1,
  spAttack: 1,
  spDefense: 1,
  speed: 25,
  heldItemConsumed: false,
  heldItemTotallyConsumed: false,
  moves: {lastMove: ''},
  statBuffs: {
    attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
  },
}

const CUBONE: Pokemon = {
  species: 'Cubone',
  badge: 'potw-104',
  pokedex: '', moveTMs: [],
  currentHp: 100,
  totalHp: 100,
  move: 'Tackle',
  movePrimary: Movepool.Tackle,
  fainted: false,
  type1: 'Ground',
  hp: 1,
  attack: 1,
  defense: 1,
  spAttack: 1,
  spDefense: 1,
  speed: 20,
  heldItemConsumed: false,
  heldItemTotallyConsumed: false,
  moves: {lastMove: ''},
  statBuffs: {
    attack: 0, defense: 0, spAttack: 0, spDefense: 0, speed: 0,
  },
}

const FIELD_BAY: Field = {
  naturePower: 'Normal',
  weather: Weathers.Sunny,
  trickRoom: 0,
  mudSport: 0,
  locationTerrain: 'Bay',
  sides: {
    Opposing: {
      lightscreen: 0,
      mist: 0,
      reflect: 0,
      tailwind: 0,
    },
    Your: {
      lightscreen: 0,
      mist: 0,
      reflect: 0,
      tailwind: 0,
    },
  },
}

test('Critical Hits', t => {
  const splashCrit = criticalHit(CUBONE, Movepool.Splash)
  t.is(splashCrit.crit, false)
  t.is(splashCrit.chance, 0)

  const tackleCrit = criticalHit(CUBONE, Movepool.Tackle)
  t.is(tackleCrit.chance, 0.1)

  const razorLeafCrit = criticalHit(CUBONE, Movepool['Razor Leaf'])
  t.is(razorLeafCrit.chance, 0.2)

  const razorLeafScope = {...Movepool['Razor Leaf']}
  Inventory.scopelens.onCasterMove(MAGIKARP, MAGIKARP, razorLeafScope, false)
  const scopeCrit = criticalHit(CUBONE, razorLeafScope)
  t.is(scopeCrit.chance, 0.4)

  const razorLeafLuck = {...Movepool['Razor Leaf']}
  AbilityDex.SuperLuck.onMoveUsed(MAGIKARP, razorLeafLuck)
  const superluckCrit = criticalHit(CUBONE, razorLeafLuck)
  t.is(superluckCrit.chance, 0.4)

  const razorLeafLuckScope = {...Movepool['Razor Leaf']}
  Inventory.scopelens.onCasterMove(MAGIKARP, MAGIKARP, razorLeafLuckScope, false)
  AbilityDex.SuperLuck.onMoveUsed(MAGIKARP, razorLeafLuckScope)
  const superluckScopeCrit = criticalHit(CUBONE, razorLeafLuckScope)
  t.is(superluckScopeCrit.chance, 0.8)
})

test('Type multipliers', t => {
  const oneEffective = typeMultiplier(MAGIKARP, 'Normal')
  t.is(oneEffective.mult, 1)

  const twoEffective = typeMultiplier(MAGIKARP, 'Electric')
  t.is(twoEffective.mult, 2)

  const halfEffective = typeMultiplier(MAGIKARP, 'Fire')
  t.is(halfEffective.mult, 0.5)

  const fourEffective = typeMultiplier(GOLEM, 'Water')
  t.is(fourEffective.mult, 4)

  const noEffective = typeMultiplier(GOLEM, 'Electric')
  t.is(noEffective.mult, 0)
})

test('Sort by speed', t => {
  const pkmn = [MAGIKARP, ELECTRODE, CUBONE, GOLEM]
  pkmn.sort(bySpeed)
  t.is(pkmn[0].species, 'Electrode')
  t.is(pkmn[1].species, 'Cubone')
  t.is(pkmn[2].species, 'Golem')
  t.is(pkmn[3].species, 'Magikarp')
})

test('Sort by speed with stat boosts', t => {
  const cubone = {...CUBONE}
  const moveInput: MoveInput = {
    caster: cubone,
    target: undefined,
    field: undefined,
    move: undefined,
    prefix: 'Your',
    targetPrefix: 'Your',
    damage: 0,
  }
  BUFF_STAT(cubone, moveInput, 'speed', 1) // Base 20 versus Electrode's 25, now doubled
  const pkmn = [cubone, ELECTRODE, MAGIKARP, GOLEM]
  pkmn.sort(bySpeed)
  t.is(pkmn[0].species, 'Cubone')
  t.is(pkmn[1].species, 'Electrode')
  t.is(pkmn[2].species, 'Golem')
  t.is(pkmn[3].species, 'Magikarp')
})

test('Sort by move priority', t => {
  const cubone = {...CUBONE}
  cubone.statBuffs.speed = 0
  const electrode = {...ELECTRODE}
  electrode.statBuffs.speed = 0
  const actions: SpeedAlignedAction[] = [{
    caster: electrode,
    target: cubone,
    targets: [cubone],
    move: {...Movepool.Counter}, // Move with a negative priority
    label: 'Your',
  }, {
    caster: electrode,
    target: cubone,
    targets: [cubone],
    move: {...Movepool.Acid}, // Move with a neutral priority
    label: 'Your',
  }, {
    caster: cubone,
    target: electrode,
    targets: [electrode],
    move: {...Movepool["Mirror Coat"]}, // Move with negative priority
    label: 'Your',
  }, {
    caster: cubone,
    target: electrode,
    targets: [electrode],
    move: {...Movepool["Bone Club"]}, // Move with neutral priority
    label: 'Your',
  }, {
    caster: cubone,
    target: electrode,
    targets: [electrode],
    move: {...Movepool["Ice Shard"]}, // Move with positive priority
    label: 'Your',
  }]

  // Electrode is faster than Cubone, so it should win priority ties
  actions.sort(byPriority)
  t.log(cubone)
  t.log(electrode)
  t.log(actions.map(action => action.move.name))
  t.log(actions.map(action => action.caster.species))
  t.log(actions.map(action => action.caster.speed))
  t.is(actions[0].move.name, 'Ice Shard')
  t.is(actions[1].move.name, 'Acid')
  t.is(actions[2].move.name, 'Bone Club')
  t.is(actions[3].move.name, 'Counter')
  t.is(actions[4].move.name, 'Mirror Coat')
})

test('Sort by move priority with fainted Pokémon', t => {
  const cubone = {...CUBONE}
  const electrode = {...ELECTRODE}
  electrode.fainted = true
  const actions: SpeedAlignedAction[] = [{
    caster: electrode,
    target: cubone,
    targets: [cubone],
    move: undefined, // Get undefined move selection
    label: 'Your',
  }, {
    caster: cubone,
    target: electrode,
    targets: [electrode],
    move: {...Movepool["Mirror Coat"]}, // Move with negative priority
    label: 'Your',
  }]

  actions.sort(byPriority)
  t.is(actions[0].move?.name, undefined)
  t.is(actions[1].move.name, 'Mirror Coat')
})

test('Test attack flow - Items', t => {
  const magikarp = {...MAGIKARP}
  magikarp.heldItem = {...Inventory.lifeorb}
  const golem = {...GOLEM}
  golem.heldItem = {...Inventory.chilan}
  const field: Field = {
    naturePower: 'Normal',
    weather: {...Weathers.Cloudy},
    trickRoom: 0,
    mudSport: 0,
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
    locationTerrain: 'Bay',
  }
  const tackle = {...Movepool.Tackle}
  tackle.power = 0.6
  t.is(tackle.power, 0.6)
  tackle.criticalHit = 0 // Prevent flaky critical hits
  const attackLog = attack(magikarp, golem, tackle, field, 'Your')

  t.is(magikarp.currentHp, 90, 'Magikarp did not take 10% damage with the Life Orb')
  t.is(tackle.power, 0.39, 'The power Tackle was not halved by Chilan Berry')
  t.not(golem.currentHp, golem.totalHp, 'Golem did not take any damage')
  t.assert(golem.heldItemConsumed)
  t.assert(attackLog.msg.includes('Magikarp: 100 -> 90'))

  // Verify that the Chilan Berry was consumed
  const tackleTurn2 = {...Movepool.Tackle}
  tackleTurn2.power = 0.6 // Reset
  attack(magikarp, golem, tackleTurn2, field, 'Your')
  t.is(magikarp.currentHp, 80, 'Magikarp did not take 10% damage with the Life Orb')
  t.is(tackleTurn2.power, 0.78, 'The power Tackle was not just increased with the Life Orb')
  t.not(golem.currentHp, golem.totalHp, 'Golem did not take any damage')
})

test('Test attack flow - Move effect', t => {
  const electrode = {...ELECTRODE}
  const cubone = {...CUBONE}
  cubone.statBuffs.speed = 0
  const pkmn = [electrode, cubone]
  pkmn.sort(bySpeed)
  t.is(pkmn[0].species, 'Electrode')
  t.is(pkmn[1].species, 'Cubone')
  const stringShot = {...Movepool['String Shot']}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Cloudy,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  
  attack(cubone, electrode, stringShot, field, 'Your')
  t.is(electrode.statBuffs.speed, -1, 'Electrode did not half speed')
  t.is(electrode.currentHp, electrode.totalHp, 'Electrode took damage from a non-damaging move')
  pkmn.sort(bySpeed)
  t.is(pkmn[0].species, 'Cubone')
  t.is(pkmn[1].species, 'Electrode')
})

test('Test attack flow - No effect', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Cloudy,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  const spark = {...Movepool.Spark}

  const log = attack(magikarp, golem, spark, field, 'Your')
  t.is(golem.currentHp, golem.totalHp, 'Golem took damage with Spark')
  t.is(log.msg[log.msg.length - 1], 'It had no effect...')
})

test('Test attack flow - Miss', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Cloudy,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  const noop = {...Movepool.Noop}

  const log = attack(magikarp, golem, noop, field, 'Your')
  t.is(golem.currentHp, golem.totalHp, 'Golem took damage with Noop')
  t.is(log.msg[log.msg.length - 1], 'The attack missed!')
})

test('Stat buffing and clamps', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Cloudy,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }

  const placeholderInput: MoveInput = {
    caster: magikarp,
    target: golem,
    field,
    move: undefined,
    prefix: 'Opposing',
    targetPrefix: 'Opposing',
    damage: 0,
  }

  const log = BUFF_STAT(magikarp, placeholderInput, 'attack', 1)
  t.is(log.msg[0], `Magikarp's attack rose`)

  const log2 = BUFF_STAT(magikarp, placeholderInput, 'attack', 3)
  t.is(log2.msg[0], `Magikarp's attack rose dramatically`)
  BUFF_STAT(magikarp, placeholderInput, 'attack', 2)
  t.is(magikarp.statBuffs.attack, 6)

  const log3 = BUFF_STAT(magikarp, placeholderInput, 'attack', 3)
  t.is(log3.msg[0], `Magikarp's attack won't go any higher!`)

  BUFF_STAT(golem, placeholderInput, 'defense', -3)
  BUFF_STAT(golem, placeholderInput, 'defense', -3)
  const waterfall = {...Movepool.Waterfall}
  attack(magikarp, golem, waterfall, field, 'Your')
  t.is(golem.currentHp, 0, 'Golem did not faint!')
})

test('Solar Beam instant', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers["Heat Wave"],
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }

  const solarBeam = {...Movepool["Solar Beam"]}
  attack(magikarp, golem, solarBeam, field, 'Your')
  t.not(golem.currentHp, golem.totalHp, 'Golem did not take damage!')
})

test.skip('Weather activation', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Sandstorm,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  field.weather.onActivation([magikarp, golem])
  t.is(golem.spDefense, 1.5, 'Golem did not get a sandstorm boost!')
})

test('Weather damage', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Sandstorm,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  field.weather.onTurnEnd([magikarp, golem])
  t.is(golem.currentHp, golem.totalHp, 'Golem did took sandstorm damage!')
  t.not(magikarp.currentHp, magikarp.totalHp, 'Magikarp did not take sandstorm damage!')
})

test('Protection', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Sunny,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  magikarp.conditions = [{...StatusMap.Protect}]
  const log = attack(golem, magikarp, Movepool.Tackle, field, 'Your')
  t.is(magikarp.currentHp, magikarp.totalHp, 'Magikarp did not protect itself')
  t.log(log.msg)
  t.true(log.msg.includes('Magikarp protected itself!'))
})

// This test is flaky. It resolves itself after running a second time.
test('Knock Off', t => {
  const magikarp = {...MAGIKARP}
  magikarp.heldItem = {...Inventory.amuletcoin}
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Sunny,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }
  const knockOffMsg = `Golem knocked off Magikarp's Amulet Coin!`

  const knockOff = {...Movepool["Knock Off"]}
  knockOff.power = 0.75 // Reset
  const log = attack(golem, magikarp, knockOff, field, 'Your')
  t.is(knockOff.power, 1.5)
  t.not(magikarp.currentHp, magikarp.totalHp, 'Magikarp did not take damage')
  t.true(log.msg.includes(knockOffMsg))
  t.is(magikarp.heldItemConsumed, true)
  // Check that during the second time the move has changed effect
  const knockOff2 = {...Movepool["Knock Off"]}
  knockOff2.power = 0.75 // Reset
  t.is(knockOff2.power, 0.75)
  const log2 = attack(golem, magikarp, knockOff2, field, 'Your')
  t.is(knockOff2.power, 0.75)
  t.false(log2.msg.includes(knockOffMsg)) 
})

test('Technical Record replacement', t => {
  const magikarp = {...MAGIKARP}
  magikarp.heldItem = {...Inventory["tr-Agility"]}
  magikarp.movePrimary = Movepool.Agility // Force replace
  magikarp.conditions = [{...StatusMap.Encore}]
  const golem = {...GOLEM}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Sunny,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }

  const log = turn([magikarp], [golem], field, 0)
  t.true(log.msg.includes('Your Magikarp used Agility'))
  // Verify that the move returns at the end of the turn
  t.is(magikarp.movePrimary.name, 'Splash')
})

test('Technical Record plucked', t => {
  // Using the move Pluck. Also applicable to moves like
  //   Bug Bite and Knock Off.
  const magikarp = {...MAGIKARP}
  magikarp.heldItem = {...Inventory["tr-Agility"]}
  magikarp.movePrimary = {...Movepool.Agility} // Force replace
  magikarp.conditions = [{...StatusMap.Encore}]
  const golem = {...GOLEM}
  golem.movePrimary = {...Movepool.Pluck}
  const field: Field = {
    naturePower: 'Normal',
    weather: Weathers.Sunny,
    trickRoom: 0,
    mudSport: 0,
    locationTerrain: 'Bay',
    sides: {
      Opposing: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
      Your: {
        lightscreen: 0,
        mist: 0,
        reflect: 0,
        tailwind: 0,
      },
    },
  }

  const log = turn([magikarp], [golem], field, 0)
  console.log(log.msg)
  t.true(log.msg.includes('Your Magikarp used Agility'))
  t.true(log.msg.includes(`Golem plucked the Magikarp's TR Agility!`))
  // Verify that the move returns at the end of the turn
  // t.is(magikarp.movePrimary.name, 'Splash')
})

test('Move - Power Split', t => {
  const magikarp = {...MAGIKARP}
  const golem = {...GOLEM}
  const log = attack(magikarp, golem, Movepool['Power Split'], FIELD_BAY, 'Your')
  t.is(magikarp.attack, golem.attack)
  t.is(magikarp.spAttack, golem.spAttack)
})
