import { ensurePkmnBuilder, PokemonDoc } from './types'

export const kalosBuilder = {
  'potw-650': ensurePkmnBuilder({
    species: 'Chespin', type1: 'Grass', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-650', eggGroup: ['Field'],
    levelAt: 16, levelTo: 'potw-651',
    pokedex: `The quills on its head are usually soft. When it flexes them, the points become so hard and sharp that they can pierce rock.`,
    hp: 56, attack: 61, defense: 65, spAttack: 48, spDefense: 45, speed: 38,
    move: ['Vine Whip'],
    moveTMs: [
      'Solar Beam', 'Thunder Punch', 'Snore', 'Dig', 'Rollout', 
      'Iron Tail', 'Rock Tomb', 'Focus Punch', 'Facade', 'Aerial Ace', 
      'Rock Slide', 'Stone Edge', 'Shadow Claw', 'Bulldoze', 'Dual Chop', 
      'Nature Power', 'Secret Power', 'Superpower', 'Protect', 'Swagger', 
      'Defense Curl', 'Bulk Up', 'Iron Defense', 'Sunny Day', 'Swords Dance', 
      'Reflect', 'Belly Drum', 'Endeavor', 'Attract', 'Substitute', 
      'Leech Seed', 'Quick Guard', 'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Rollout', 'Leech Seed'],
    ]
  }),
  'potw-651': ensurePkmnBuilder({
    species: 'Quilladin', type1: 'Grass', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-650', eggGroup: ['Field'],
    levelAt: 36, levelTo: 'potw-652',
    pokedex: `It relies on its sturdy shell to deflect predators' attacks. It counterattacks with its sharp quills.`,
    hp: 61, attack: 78, defense: 95, spAttack: 56, spDefense: 58, speed: 57,
    move: ['Needle Arm'],
    moveTMs: [
      'Solar Beam', 'Thunder Punch', 'Snore', 'Dig', 'Rollout', 
      'Iron Tail', 'Rock Tomb', 'Focus Punch', 'Facade', 'Aerial Ace', 
      'Rock Slide', 'Stone Edge', 'Shadow Claw', 'Bulldoze', 'Dual Chop', 
      'Nature Power', 'Secret Power', 'Superpower', 'Protect', 'Swagger', 
      'Defense Curl', 'Bulk Up', 'Iron Defense', 'Sunny Day', 'Swords Dance', 
      'Reflect', 'Belly Drum', 'Endeavor', 'Attract', 'Substitute', 
      'Leech Seed', 'Hone Claws', 'Quick Guard', 'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Rollout', 'Leech Seed'],
    ]
  }),
  'potw-652': ensurePkmnBuilder({
    species: 'Chesnaught', type1: 'Grass', type2: 'Fighting', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball',
    eggBase: 'potw-650', eggGroup: ['Field'],
    pokedex: `Its Tackle is forceful enough to flip a 50-ton tank. It shields its allies from danger with its own body.`,
    hp: 88, attack: 107, defense: 122, spAttack: 74, spDefense: 75, speed: 64,
    move: ['Wood Hammer', 'Hammer Arm'],
    moveTMs: [
      'Hyper Beam', 'Solar Beam', 'Thunder Punch', 'Snore', 'Dig', 
      'Earthquake', 'Rollout', 'Iron Tail', 'Rock Tomb', 'Focus Punch', 
      'Facade', 'Aerial Ace', 'Rock Slide', 'Stone Edge', 'Shadow Claw', 
      'Bulldoze', 'Dual Chop', 'Giga Impact', 'Nature Power', 'Secret Power', 
      'Superpower', 'Protect', 'Swagger', 'Defense Curl', 'Bulk Up', 
      'Frenzy Plant', 'Iron Defense', 'Sunny Day', 'Swords Dance', 'Reflect', 
      'Belly Drum', 'Endeavor', 'Attract', 'Substitute', 'Leech Seed', 
      'Hone Claws', 'Quick Guard', 'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Stone Edge', 'Spiky Shield'],
    ],
  }),
  'potw-653': ensurePkmnBuilder({
    species: 'Fennekin', type1: 'Fire', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-653', eggGroup: ['Field'],
    levelAt: 16, levelTo: 'potw-654',
    pokedex: `Eating a twig fills it with energy,  and its roomy ears give vent to air  hotter than 390 degrees Fahrenheit.`,
    hp: 40, attack: 45, defense: 40, spAttack: 62, spDefense: 60, speed: 60,
    move: ['Ember'],
    moveTMs: [
      'Solar Beam', 'Dream Eater', 'Snore', 'Fire Blast', 'Iron Tail', 
      'Overheat', 'Facade', 'Secret Power', 'Fire Spin', 'Protect', 
      'Swagger', 'Hypnosis', 'Will-O-Wisp', 'Sunny Day', 'Rain Dance', 
      'Light Screen', 'Safeguard', 'Embargo', 'Wish', 'Attract', 
      'Substitute', 'Magic Room', 'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Fire Spin', 'Psyshock', 'Lucky Chant'],
    ],
  }),
  'potw-654': ensurePkmnBuilder({
    species: 'Braixen', type1: 'Fire', 
    tiers: [], shiny: 'FALSE', release: 'ultraball',
    eggBase: 'potw-653', eggGroup: ['Field'],
    levelAt: 36, levelTo: 'potw-655',
    pokedex: `It has a twig stuck in its tail. With  friction from its tail fur, it sets the  twig on fire and launches into battle.`,
    hp: 59, attack: 59, defense: 58, spAttack: 90, spDefense: 70, speed: 73,
    move: ['Flamethrower'],
    moveTMs: [
      'Solar Beam', 'Thunder Punch', 'Fire Punch', 'Dream Eater', 'Snore', 
      'Fire Blast', 'Iron Tail', 'Shock Wave', 'Overheat', 'Facade', 
      'Secret Power', 'Fire Spin', 'Protect', 'Swagger', 'Hypnosis', 
      'Will-O-Wisp', 'Sunny Day', 'Rain Dance', 'Light Screen', 'Safeguard', 
      'Embargo', 'Wish', 'Attract', 'Substitute', 'Wonder Room', 
      'Magic Room', 'Work Up', 'Telekinesis', 'Confide', 
    ],
    novelMoves: [[],
      ['Psyshock', 'Lucky Chant'],
    ],
  }),
  'potw-655': ensurePkmnBuilder({
    species: 'Delphox', type1: 'Fire', type2: 'Psychic', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball',
    eggBase: 'potw-653', eggGroup: ['Field'],
    pokedex: `It gazes into the flame at the tip of its branch to achieve a focused state, which allows it to see into the future.`,
    hp: 75, attack: 69, defense: 72, spAttack: 114, spDefense: 100, speed: 104,
    move: ['Mystical Fire', 'Psyshock'],
    moveTMs: [
      'Hyper Beam', 'Solar Beam', 'Thunder Punch', 'Fire Punch', 'Dream Eater', 
      'Snore', 'Fire Blast', 'Shadow Ball', 'Iron Tail', 'Shock Wave', 
      'Overheat', 'Facade', 'Giga Impact', 'Dazzling Gleam', 'Secret Power', 
      'Fire Spin', 'Protect', 'Swagger', 'Hypnosis', 'Will-O-Wisp', 
      'Calm Mind', 'Blast Burn', 'Sunny Day', 'Rain Dance', 'Light Screen', 
      'Safeguard', 'Embargo', 'Switcheroo', 'Trick Room', 'Wish', 
      'Attract', 'Substitute', 'Wonder Room', 'Magic Room', 'Work Up', 
      'Telekinesis', 'Confide', 
    ],
    novelMoves: [[],
      ['Thunder', 'Lucky Chant'],
    ],
  }),
  'potw-656': ensurePkmnBuilder({
    species: 'Froakie', type1: 'Water', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-656', eggGroup: ['Water 1'],
    levelAt: 16, levelTo: 'potw-657',
    pokedex: `It secretes flexible bubbles from its chest and back. The bubbles reduce the damage it would otherwise take when attacked.`,
    hp: 41, attack: 56, defense: 40, spAttack: 62, spDefense: 44, speed: 71,
    move: ['Bubble'],
    moveTMs: [
      'Snore', 'Dive', 'Dig', 'Icy Wind', 'Rock Tomb', 
      'Facade', 'Aerial Ace', 'Water Pulse', 'Rock Slide', 'Secret Power', 
      'Surf', 'Protect', 'Swagger', 'Mud Sport', 'Rain Dance', 
      'Quick Attack', 'Attract', 'Substitute', 'Work Up', 'Confide', 
      
    ],
    novelMoves: [[],
      ['Lick', 'Smokescreen'],
    ]
  }),
  'potw-657': ensurePkmnBuilder({
    species: 'Frogadier', type1: 'Water', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-656', eggGroup: ['Water 1'],
    levelAt: 36, levelTo: 'potw-658',
    pokedex: `It can throw bubble-covered pebbles with precise control, hitting empty cans up to a hundred feet away.`,
    hp: 54, attack: 63, defense: 52, spAttack: 83, spDefense: 56, speed: 97,
    move: ['Water Pulse'],
    moveTMs: [
    'Ice Punch', 'Snore', 'Dive', 'Dig', 'Icy Wind', 
    'Rock Tomb', 'Facade', 'Aerial Ace', 'Water Pulse', 'Rock Slide', 
    'Dark Pulse', 'Secret Power', 'Surf', 'Protect', 'Swagger', 
    'Mud Sport', 'Rain Dance', 'Quick Attack', 'Attract', 'Substitute', 
    'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Ice Beam', 'Smokescreen'],
    ],
  }),
  'potw-658': ensurePkmnBuilder({
    species: 'Greninja', type1: 'Water', type2: 'Dark', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball',
    eggBase: 'potw-656', eggGroup: ['Water 1'],
    pokedex: `It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.`,
    hp: 72, attack: 95, defense: 67, spAttack: 103, spDefense: 71, speed: 122,
    move: ['Water Shuriken', 'Night Slash'],
    moveTMs: [
      'Hyper Beam', 'Ice Punch', 'Snore', 'Dive', 'Dig', 
      'Icy Wind', 'Rock Tomb', 'Facade', 'Aerial Ace', 'Extrasensory', 
      'Water Pulse', 'Rock Slide', 'Giga Impact', 'Dark Pulse', 'Secret Power', 
      'Surf', 'Protect', 'Swagger', 'Mud Sport', 'Hydro Cannon', 
      'Rain Dance', 'Haze', 'Quick Attack', 'Attract', 'Substitute', 
      'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Blizzard', 'Smokescreen',]
    ],
  }),
  'potw-659': ensurePkmnBuilder({
    species: 'Bunnelby', type1: 'Normal', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-659', eggGroup: ['Field'],
    levelAt: 20, levelTo: 'potw-660',
    pokedex: `They use their large ears to dig burrows.  They will dig the whole night through.`,
    hp: 38, attack: 36, defense: 38, spAttack: 32, spDefense: 36, speed: 57,
    move: ['Quick Attack'],
    moveTMs: [
    'Snore', 'Dig', 'Earthquake', 'Mud-Slap', 'Rollout', 
    'Iron Tail', 'Rock Tomb', 'Facade', 'Rock Slide', 'Stone Edge', 
    'Bulldoze', 'Nature Power', 'Secret Power', 'Surf', 'Protect', 
    'Swagger', 'Defense Curl', 'Bulk Up', 'Agility', 'Sandstorm', 
    'Quick Attack', 'Endeavor', 'Attract', 'Substitute', 'Work Up', 
    'Confide', 
  ]

  }),
  'potw-660': ensurePkmnBuilder({
    species: 'Diggersby', type1: 'Normal', type2: 'Ground', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-659', eggGroup: ['Field'],
    pokedex: `With their powerful ears, they can heft boulders of a ton or more with ease. They can be a big help at construction sites.`,
    hp: 85, attack: 56, defense: 77, spAttack: 50, spDefense: 77, speed: 78,
    move: ['Take Down', 'Bulldoze'],
    moveTMs: [
      'Hyper Beam', 'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Snore', 
      'Dig', 'Earthquake', 'Mud-Slap', 'Rollout', 'Iron Tail', 
      'Rock Tomb', 'Focus Punch', 'Facade', 'Rock Slide', 'Stone Edge', 
      'Bulldoze', 'Giga Impact', 'Nature Power', 'Secret Power', 'Superpower', 
      'Surf', 'Protect', 'Swagger', 'Defense Curl', 'Bulk Up', 
      'Agility', 'Sandstorm', 'Knock Off', 'Swords Dance', 'Quick Attack', 
      'Endeavor', 'Attract', 'Substitute', 'Work Up', 'Confide', 
      
    ]
  }),
  'potw-661': ensurePkmnBuilder({
    species: 'Fletchling', type1: 'Normal', type2: 'Flying', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-661', eggGroup: ['Flying'],
    levelAt: 17, levelTo: 'potw-662',
    pokedex: `These friendly Pokémon send signals to one another with beautiful chirps and tail-feather movements.`,
    hp: 45, attack: 50, defense: 43, spAttack: 40, spDefense: 38, speed: 62,
    move: ['Tackle', 'Peck'],
    moveTMs: [
      'Snore', 'Steel Wing', 'Overheat', 'Facade', 'Aerial Ace', 
      'Fly', 'Secret Power', 'Protect', 'Swagger', 'Agility', 
      'Defog', 'Sunny Day', 'Swords Dance', 'Quick Attack', 'Tailwind', 
      'Attract', 'Substitute', 'Quick Guard', 'Work Up', 'Confide', 
      
    ]
  }),
  'potw-662': ensurePkmnBuilder({
    species: 'Fletchinder', type1: 'Fire', type2: 'Flying', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-661', eggGroup: ['Flying'],
    levelAt: 35, levelTo: 'potw-663',
    pokedex: `From its beak, it expels embers that set  the tall grass on fire. Then it pounces on  the bewildered prey that pop out of the grass.`,
    hp: 62, attack: 73, defense: 55, spAttack: 56, spDefense: 52, speed: 84,
    move: ['Flame Charge', 'Acrobatics'],
    moveTMs: [
    'Snore', 'Fire Blast', 'Steel Wing', 'Overheat', 'Facade', 
    'Aerial Ace', 'Fly', 'Secret Power', 'Protect', 'Swagger', 
    'Will-O-Wisp', 'Agility', 'Defog', 'Sunny Day', 'Swords Dance', 
    'Quick Attack', 'Tailwind', 'Attract', 'Substitute', 'Quick Guard', 
    'Work Up', 'Confide', 
  ]

  }),
  'potw-663': ensurePkmnBuilder({
    species: 'Talonflame', type1: 'Fire', type2: 'Flying', 
    tiers: ['Traditional', 'Kalos Cup', 'Sky Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-661', eggGroup: ['Flying'],
    pokedex: `In the fever of an exciting battle, it showers embers from the gaps between its feathers and takes to the air.`,
    hp: 78, attack: 81, defense: 71, spAttack: 74, spDefense: 69, speed: 126,
    move: ['Flare Blitz', 'Brave Bird'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Snore', 'Fire Blast', 'Steel Wing', 
    'Overheat', 'Facade', 'Aerial Ace', 'Giga Impact', 'Fly', 
    'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 'Bulk Up', 
    'Agility', 'Defog', 'Sunny Day', 'Swords Dance', 'Quick Attack', 
    'Tailwind', 'Attract', 'Substitute', 'Hone Claws', 'Quick Guard', 
    'Work Up', 'Confide', 
  ]

  }),
  'potw-664': ensurePkmnBuilder({
    species: 'Scatterbug', type1: 'Bug', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-664', eggGroup: ['Bug'],
    levelAt: 9, levelTo: 'potw-665',
    pokedex: `When under attack from bird Pokémon, it spews a poisonous black powder that causes paralysis on contact.`,
    hp: 38, attack: 35, defense: 40, spAttack: 27, spDefense: 25, speed: 35,
    move: ['Bug Bite'],
    moveTMs: [
    'String Shot', 'Poison Powder', 
  ]

  }),
  'potw-665': ensurePkmnBuilder({
    species: 'Spewpa', type1: 'Bug', 
    tiers: [], shiny: 'FALSE',
    eggBase: 'potw-664', eggGroup: ['Bug'],
    levelAt: 12, levelTo: 'potw-666',
    pokedex: `It lives hidden within thicket shadows. When predators attack, it quickly bristles the fur  covering its body in an effort to threaten them.`,
    hp: 45, attack: 22, defense: 60, spAttack: 27, spDefense: 30, speed: 29,
    move: ['Bug Bite'],
    moveTMs: [
    'Electroweb', 'String Shot', 'Protect', 'Poison Powder', 'Iron Defense', 
    
  ]

  }),
  'potw-666': ensurePkmnBuilder({
    species: 'Vivillon', type1: 'Bug', type2: 'Flying', 
    tiers: ['Traditional', 'Kalos Cup', 'Sky Cup'], shiny: 'FALSE', release: 'greatball',
    syncableForms: [
      'archipelago', 'continental', 'elegant', 'garden', 'highplains', 'icysnow',
      'jungle', 'marine', 'meadow', 'modern', 'monsoon', 'ocean', 'polar', 'river',
      'sandstorm', 'savanna', 'sun', 'tundra', 'pokeball', /*'fancy',*/
    ],
    eggBase: 'potw-664', eggGroup: ['Bug'],
    pokedex: `Vivillon with many different patterns are  found all over the world. These patterns  are affected by the climate of their habitat.`,
    hp: 80, attack: 52, defense: 50, spAttack: 90, spDefense: 50, speed: 89,
    move: ['Bug Buzz', 'Hurricane'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Snore', 'Facade', 
    'Aerial Ace', 'Electroweb', 'Giga Impact', 'Secret Power', 'String Shot', 
    'Protect', 'Swagger', 'Poison Powder', 'Calm Mind', 'Defog', 
    'Sunny Day', 'Rain Dance', 'Light Screen', 'Safeguard', 'Tailwind', 
    'Endeavor', 'Attract', 'Substitute', 'Confide', 
  ],
  novelMoves: [[],
    /* ['Powder'] */
  ],

  }),
  'potw-667': ensurePkmnBuilder({
    species: 'Litleo', type1: 'Fire', type2: 'Normal', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', gender: ['male', 'female'],
    eggBase: 'potw-667', eggGroup: ['Field'],
    levelAt: 35, levelTo: 'potw-668',
    pokedex: `The stronger the opponent it faces, the more heat surges from its mane and the more power flows through its body.`,
    hp: 62, attack: 50, defense: 58, spAttack: 73, spDefense: 54, speed: 72,
    move: ['Echoed Voice', 'Ember'],
    moveTMs: [
    'Solar Beam', 'Snore', 'Dig', 'Fire Blast', 'Iron Tail', 
    'Overheat', 'Facade', 'Hyper Voice', 'Bulldoze', 'Dark Pulse', 
    'Secret Power', 'Fire Spin', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Sunny Day', 'Rain Dance', 'Endeavor', 'Attract', 'Substitute', 
    'Work Up', 'Confide', 
  ]

  }),
  'potw-668': ensurePkmnBuilder({
    species: 'Pyroar', type1: 'Fire', type2: 'Normal', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', gender: ['male', 'female'], release: 'greatball',
    eggBase: 'potw-667', eggGroup: ['Field'],
    pokedex: `The male with the largest mane of fire is the leader of the pride.`,
    hp: 86, attack: 68, defense: 72, spAttack: 109, spDefense: 66, speed: 106,
    move: ['Incinerate', 'Hyper Voice'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Snore', 'Dig', 'Fire Blast', 
    'Iron Tail', 'Overheat', 'Facade', 'Hyper Voice', 'Bulldoze', 
    'Giga Impact', 'Dark Pulse', 'Secret Power', 'Fire Spin', 'Protect', 
    'Swagger', 'Will-O-Wisp', 'Sunny Day', 'Rain Dance', 'Endeavor', 
    'Attract', 'Substitute', 'Work Up', 'Confide', 
  ],
    novelMoves: [[],
      ['Noble Roar'],
    ],

  }),
  'potw-669': ensurePkmnBuilder({
    species: 'Flabébé', type1: 'Fairy',
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    syncableForms: ['yellow', 'red', 'orange', 'blue', 'white'],
    eggBase: 'potw-669', eggGroup: ['Fairy'],
    levelAt: 19, levelTo: 'potw-670',
    pokedex: `It draws out and controls the hidden power of flowers. The flower Flabébé holds is most likely part of its body.`,
    hp: 44, attack: 38, defense: 39, spAttack: 61, spDefense: 79, speed: 42,
    move: ['Fairy Wind'],
    moveTMs: [
    'Solar Beam', 'Snore', 'Facade', 'Petal Blizzard', 'Dazzling Gleam', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Calm Mind', 
    'Sunny Day', 'Rain Dance', 'Safeguard', 'Wish', 'Endeavor', 
    'Attract', 'Captivate', 'Substitute', 'Confide', 
  ],
  novelMoves: [[],
    ['Magical Leaf', 'Aromatherapy'],
  ],

  }),
  'potw-670': ensurePkmnBuilder({
    species: 'Floette', type1: 'Fairy', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    syncableForms: ['yellow', 'red', 'orange', 'blue', 'white', 'eternal'],
    eggBase: 'potw-669', eggGroup: ['Fairy'],
    levelTo: 'potw-671',
    pokedex: `It flutters around fields of flowers and cares for flowers that are starting to wilt. It draws out the hidden power of flowers to battle.`,
    hp: 54, attack: 45, defense: 47, spAttack: 75, spDefense: 98, speed: 52,
    move: ['Fairy Wind'],
    moveTMs: [
    'Solar Beam', 'Snore', 'Facade', 'Petal Blizzard', 'Dazzling Gleam', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Calm Mind', 
    'Sunny Day', 'Rain Dance', 'Safeguard', 'Wish', 'Endeavor', 
    'Attract', 'Captivate', 'Substitute', 'Confide', 
  ],
  novelMoves: [[],
    ['Petal Blizzard', 'Aromatherapy'],
  ],

  }),
  /* Defined as separate because it cannot evolve */
  'potw-670-eternal': ensurePkmnBuilder({
    species: 'Floette', type1: 'Fairy', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-669', eggGroup: ['Fairy'],
    levelTo: 'potw-671',
    pokedex: `It flutters around fields of flowers and cares for flowers that are starting to wilt. It draws out the hidden power of flowers to battle.`,
    hp: 54, attack: 45, defense: 47, spAttack: 75, spDefense: 98, speed: 52,
    move: ['Light of Ruin'],
    moveTMs: [
    'Solar Beam', 'Snore', 'Facade', 'Petal Blizzard', 'Dazzling Gleam', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Calm Mind', 
    'Sunny Day', 'Rain Dance', 'Safeguard', 'Wish', 'Endeavor', 
    'Attract', 'Captivate', 'Substitute', 'Confide', 
  ],
  novelMoves: [[],
    ['Petal Dance', 'Aromatherapy'],
  ],

  }),
  'potw-671': ensurePkmnBuilder({
    species: 'Florges', type1: 'Fairy', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    syncableForms: ['yellow', 'red', 'orange', 'blue', 'white'],
    eggBase: 'potw-669', eggGroup: ['Fairy'],
    pokedex: `It claims exquisite flower gardens as its territory, and it obtains power from basking in the energy emitted by flowering plants.`,
    hp: 78, attack: 65, defense: 68, spAttack: 112, spDefense: 154, speed: 75,
    move: ['Moonblast'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Snore', 'Facade', 'Petal Blizzard', 
    'Giga Impact', 'Dazzling Gleam', 'Nature Power', 'Secret Power', 'Protect', 
    'Swagger', 'Calm Mind', 'Defog', 'Sunny Day', 'Rain Dance', 
    'Light Screen', 'Safeguard', 'Wish', 'Endeavor', 'Attract', 
    'Captivate', 'Substitute', 'Confide', 
  ],
  novelMoves: [[],
    ['Petal Dance', 'Aromatherapy'],
  ],
  }),
  'potw-672': ensurePkmnBuilder({
    species: 'Skiddo', type1: 'Grass', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-672', eggGroup: ['Field'],
    levelAt: 32, levelTo: 'potw-673',
    pokedex: `Thought to be one of the first Pokémon to live in harmony with humans, it has a placid disposition.`,
    hp: 66, attack: 65, defense: 48, spAttack: 62, spDefense: 57, speed: 52,
    move: ['Razor Leaf'],
    moveTMs: [
      'Solar Beam', 'Snore', 'Double-Edge', 'Dig', 'Rollout', 
      'Iron Tail', 'Facade', 'Rock Slide', 'Bulldoze', 'Nature Power', 
      'Secret Power', 'Surf', 'Protect', 'Swagger', 'Defense Curl', 
      'Bulk Up', 'Sunny Day', 'Rain Dance', 'Attract', 'Substitute', 
      'Leech Seed', 'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Take Down', 'Leech Seed'],
    ],
  }),
  'potw-673': ensurePkmnBuilder({
    species: 'Gogoat', type1: 'Grass', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-672', eggGroup: ['Field'],
    pokedex: `It can tell how its Trainer is feeling by subtle shifts in the grip on its horns. This empathic sense lets them run as if one being.`,
    hp: 123, attack: 100, defense: 62, spAttack: 97, spDefense: 81, speed: 68,
    move: ['Horn Leech'],
    moveTMs: [
      'Hyper Beam', 'Solar Beam', 'Snore', 'Double-Edge', 'Dig', 
      'Earthquake', 'Rollout', 'Iron Tail', 'Facade', 'Aerial Ace', 
      'Rock Slide', 'Bulldoze', 'Giga Impact', 'Nature Power', 'Secret Power', 
      'Superpower', 'Surf', 'Protect', 'Swagger', 'Defense Curl', 
      'Bulk Up', 'Sunny Day', 'Rain Dance', 'Attract', 'Substitute', 
      'Leech Seed', 'Work Up', 'Confide', 
    ],
    novelMoves: [[],
      ['Aerial Ace', 'Leech Seed'],
    ],
  }),
  'potw-674': ensurePkmnBuilder({
    species: 'Pancham', type1: 'Fighting', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-674', eggGroup: ['Field'],
    levelTo: 'potw-675',
    pokedex: `It does its best to be taken seriously by its enemies, but its glare is not sufficiently intimidating. Chewing on a leaf is its trademark.`,
    hp: 67, attack: 82, defense: 62, spAttack: 46, spDefense: 48, speed: 43,
    move: ['Karate Chop'],
    moveTMs: [
    'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Snore', 'Dig', 
    'Rock Tomb', 'Focus Punch', 'Facade', 'Aerial Ace', 'Rock Slide', 
    'Stone Edge', 'Shadow Claw', 'Hyper Voice', 'Bulldoze', 'Dual Chop', 
    'Dark Pulse', 'Secret Power', 'Superpower', 'Surf', 'Protect', 
    'Swagger', 'Bulk Up', 'Sunny Day', 'Rain Dance', 'Knock Off', 
    'Swords Dance', 'Endeavor', 'Attract', 'Substitute', 'Quick Guard', 
    'Work Up', 'Confide', 
  ],
  novelMoves: [[],
    ['Vital Throw', 'Crunch', 'Work Up'],
  ],

  }),
  'potw-675': ensurePkmnBuilder({
    species: 'Pangoro', type1: 'Fighting', type2: 'Dark', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-674', eggGroup: ['Field'],
    pokedex: `Although it posses a violent temperament, it won't put up with bullying. It uses the leaf in its mouth to sense the movements of its enemies.`,
    hp: 95, attack: 124, defense: 78, spAttack: 69, spDefense: 71, speed: 58,
    move: ['Sky Uppercut', 'Crunch'],
    moveTMs: [
    'Hyper Beam', 'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Snore', 
    'Dig', 'Earthquake', 'Rock Tomb', 'Focus Punch', 'Facade', 
    'Aerial Ace', 'Rock Slide', 'Stone Edge', 'Shadow Claw', 'Hyper Voice', 
    'Bulldoze', 'Dual Chop', 'Giga Impact', 'Dark Pulse', 'Secret Power', 
    'Superpower', 'Surf', 'Protect', 'Swagger', 'Bulk Up', 
    'Sunny Day', 'Rain Dance', 'Knock Off', 'Swords Dance', 'Embargo', 
    'Endeavor', 'Attract', 'Substitute', 'Hone Claws', 'Quick Guard', 
    'Work Up', 'Confide', 
  ],
  novelMoves: [[],
    ['Hammer Arm', 'Thunder Punch', 'Taunt']
  ],
  }),
  'potw-676': ensurePkmnBuilder({
    species: 'Furfrou', type1: 'Normal', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE',
    syncableForms: ['natural', 'heart', 'star', 'diamond', 'deputante', 'matron', 'dandy', 'lareine', 'kabuki', 'pharaoh'],
    eggBase: 'potw-676', eggGroup: ['Field'],
    pokedex: `Trimming its fluffy fur not only makes  it more elegant but also increases the  swiftness of its movements.`,
    hp: 75, attack: 80, defense: 60, spAttack: 65, spDefense: 90, speed: 102,
    move: ['Headbutt'],
    moveTMs: [
      'Snore', 'Dig', 'Iron Tail', 'Facade', 'Charge Beam', 
      'Hyper Voice', 'Giga Impact', 'Dark Pulse', 'Secret Power', 'Surf', 
      'Protect', 'Swagger', 'Mimic', 'Thunder Wave', 'Sunny Day', 
      'Rain Dance', 'Charm', 'Endeavor', 'Attract', 'Captivate', 
      'Substitute', 'Work Up', 'Cotton Guard', 'Confide', 
    ],
    novelMoves: [[],
      ['Wild Charge', 'Cotton Guard'],
    ],
  }),
  'potw-677': ensurePkmnBuilder({
    species: 'Espurr', type1: 'Psychic', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', gender: ['female', 'male'],
    eggBase: 'potw-677', eggGroup: ['Field'],
    levelAt: 25, levelTo: 'potw-678',
    pokedex: `The organ that emits its intense psychic power is sheltered by its ears to keep power from leaking out.`,
    hp: 62, attack: 48, defense: 54, spAttack: 63, spDefense: 60, speed: 68,
    move: ['Confusion'],
    moveTMs: [
    'Dream Eater', 'Snore', 'Thunderbolt', 'Iron Tail', 'Shock Wave', 
    'Facade', 'Charge Beam', 'Dark Pulse', 'Secret Power', 'Protect', 
    'Swagger', 'Thunder Wave', 'Calm Mind', 'Sunny Day', 'Rain Dance', 
    'Reflect', 'Light Screen', 'Safeguard', 'Trick Room', 'Fake Out', 
    'Attract', 'Substitute', 'Wonder Room', 'Magic Room', 'Work Up', 
    'Telekinesis', 'Confide', 
  ],
  novelMoves: [[],
    ['Charge Beam', 'Light Screen'],
  ],
  }),
  'potw-678': ensurePkmnBuilder({
    species: 'Meowstic', type1: 'Psychic', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', gender: ['female', 'male'], release: 'greatball',
    eggBase: 'potw-677', eggGroup: ['Field'],
    pokedex: `When in danger, it raises its ears and releases enough psychic power to grind a 10-ton truck into dust.`,
    hp: 74, attack: 48, defense: 76, spAttack: 83, spDefense: 81, speed: 104,
    move: ['Psyshock'],
    moveTMs: [
    'Hyper Beam', 'Dream Eater', 'Snore', 'Dig', 'Thunderbolt', 
    'Shadow Ball', 'Iron Tail', 'Shock Wave', 'Facade', 'Extrasensory', 
    'Charge Beam', 'Giga Impact', 'Dark Pulse', 'Secret Power', 'Protect', 
    'Swagger', 'Thunder Wave', 'Calm Mind', 'Sunny Day', 'Rain Dance', 
    'Reflect', 'Light Screen', 'Safeguard', 'Charm', 'Trick Room', 
    'Fake Out', 'Attract', 'Substitute', 'Quick Guard', 'Wonder Room', 
    'Magic Room', 'Work Up', 'Telekinesis', 'Imprison', 'Confide', 
    
  ],
  novelMoves: [[],
    ['Thunderbolt', 'Light Screen'],
  ],
  }),
  'potw-679': ensurePkmnBuilder({
    species: 'Honedge', type1: 'Steel', type2: 'Ghost', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-679', eggGroup: ['Mineral'],
    levelAt: 35, levelTo: 'potw-680',
    pokedex: `Apparently this Pokémon is born when a departed spirit inhabits a sword. It attaches itself to people and drinks their life force.`,
    hp: 45, attack: 80, defense: 100, spAttack: 35, spDefense: 37, speed: 28,
    move: ['Gyro Ball', 'Shadow Sneak'],
    moveTMs: [
    'Snore', 'Fury Cutter', 'Shock Wave', 'Facade', 'Aerial Ace', 
    'Rock Slide', 'Shadow Claw', 'Flash Cannon', 'Secret Power', 'Protect', 
    'Swagger', 'Iron Defense', 'Rain Dance', 'Swords Dance', 'Reflect', 
    'Power Trick', 'Attract', 'Substitute', 'Wide Guard', 'Autotomize', 
    'Confide', 
  ],
    novelMoves: [[],
      ['Fury Cutter', 'Autotomize'],
    ],
  }),
  'potw-680': ensurePkmnBuilder({
    species: 'Doublade', type1: 'Steel', type2: 'Ghost', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-679', eggGroup: ['Mineral'],
    levelTo: 'potw-681',
    pokedex: `When Honedge evolves, it divides into two swords, which cooperate via telepathy to coordinate attacks and slash their enemies to ribbons.`,
    hp: 59, attack: 110, defense: 150, spAttack: 45, spDefense: 49, speed: 35,
    move: ['Gyro Ball', 'Shadow Sneak'],
    moveTMs: [
    'Snore', 'Fury Cutter', 'Shock Wave', 'Facade', 'Aerial Ace', 
    'Rock Slide', 'Shadow Claw', 'Flash Cannon', 'Secret Power', 'Protect', 
    'Swagger', 'Iron Defense', 'Rain Dance', 'Swords Dance', 'Reflect', 
    'Power Trick', 'Attract', 'Substitute', 'Wide Guard', 'Autotomize', 
    'Confide', 
  ],
  novelMoves: [[],
    ['Fury Cutter', 'Autotomize'],
  ],
  }),
  'potw-681': ensurePkmnBuilder({
    species: 'Aegislash', type1: 'Steel', type2: 'Ghost', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    syncableForms: ['blade', 'shield'],
    eggBase: 'potw-679', eggGroup: ['Mineral'],
    pokedex: `Generations of kings were attended by these Pokémon, which used their spectral power to manipulate and control people and Pokémon.`,
    hp: 60, attack: 50, defense: 150, spAttack: 50, spDefense: 150, speed: 60,
    move: ['Iron Head', 'Shadow Claw'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Fury Cutter', 'Shadow Ball', 'Shock Wave', 
    'Facade', 'Aerial Ace', 'Rock Slide', 'Shadow Claw', 'Flash Cannon', 
    'Giga Impact', 'Secret Power', 'Protect', 'Swagger', 'Iron Defense', 
    'Sunny Day', 'Rain Dance', 'Swords Dance', 'Reflect', 'Power Trick', 
    'Attract', 'Substitute', 'Wide Guard', 'Autotomize', 'Confide', 
    
  ],
  novelMoves: [[],
    ['Sacred Sword', "King's Shield"]
  ]

  }),
  'potw-681-blade': ensurePkmnBuilder({
    species: 'Aegislash', type1: 'Steel', type2: 'Ghost', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-679', eggGroup: ['Mineral'],
    pokedex: `Generations of kings were attended by these Pokémon, which used their spectral power to manipulate and control people and Pokémon.`,
    hp: 60, attack: 150, defense: 50, spAttack: 150, spDefense: 50, speed: 60,
    move: ['Iron Head', 'Shadow Claw'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Fury Cutter', 'Shadow Ball', 'Shock Wave', 
    'Facade', 'Aerial Ace', 'Rock Slide', 'Shadow Claw', 'Flash Cannon', 
    'Giga Impact', 'Secret Power', 'Protect', 'Swagger', 'Iron Defense', 
    'Sunny Day', 'Rain Dance', 'Swords Dance', 'Reflect', 'Power Trick', 
    'Attract', 'Substitute', 'Wide Guard', 'Autotomize', 'Confide', 
    
  ],
  novelMoves: [[],
    ['Sacred Sword', "King's Shield"]
  ]

  }),
  'potw-681-shield': ensurePkmnBuilder({
    species: 'Aegislash', type1: 'Steel', type2: 'Ghost',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-679', eggGroup: ['Mineral'],
    pokedex: `Generations of kings were attended by these Pokémon, which used their spectral power to manipulate and control people and Pokémon.`,
    hp: 60, attack: 50, defense: 150, spAttack: 50, spDefense: 150, speed: 60,
    move: ['Iron Head', 'Shadow Claw'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Fury Cutter', 'Shadow Ball', 'Shock Wave', 
    'Facade', 'Aerial Ace', 'Rock Slide', 'Shadow Claw', 'Flash Cannon', 
    'Giga Impact', 'Secret Power', 'Protect', 'Swagger', 'Iron Defense', 
    'Sunny Day', 'Rain Dance', 'Swords Dance', 'Reflect', 'Power Trick', 
    'Attract', 'Substitute', 'Wide Guard', 'Autotomize', 'Confide', 
    
  ],
  novelMoves: [[],
    ['Sacred Sword', "King's Shield"]
  ]

  }),
  'potw-682': ensurePkmnBuilder({
    species: 'Spritzee', type1: 'Fairy', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-682', eggGroup: ['Fairy'],
    levelTo: 'potw-683',
    pokedex: `It emits a scent that enraptures those who smell it. This fragance changes depending on what it has eaten.`,
    hp: 78, attack: 52, defense: 60, spAttack: 63, spDefense: 65, speed: 23,
    move: ['Draining Kiss'],
    moveTMs: [
    'Dream Eater', 'Snore', 'Thunderbolt', 'Facade', 'Flash Cannon', 
    'Charge Beam', 'Dazzling Gleam', 'Secret Power', 'Protect', 'Swagger', 
    'Calm Mind', 'Sunny Day', 'Rain Dance', 'Nasty Plot', 'Reflect', 
    'Light Screen', 'Charm', 'Trick Room', 'Wish', 'Endeavor', 
    'Attract', 'Captivate', 'Substitute', 'Telekinesis', 'Confide', 
    
  ]

  }),
  'potw-683': ensurePkmnBuilder({
    species: 'Aromatisse', type1: 'Fairy', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-682', eggGroup: ['Fairy'],
    pokedex: `It devises various scents, pleasant and unpleasant, and emits scents that its enemies dislike in order to gain an edge in battle.`,
    hp: 101, attack: 72, defense: 72, spAttack: 99, spDefense: 89, speed: 29,
    move: ['Moonblast'],
    moveTMs: [
    'Hyper Beam', 'Dream Eater', 'Snore', 'Thunderbolt', 'Facade', 
    'Flash Cannon', 'Charge Beam', 'Giga Impact', 'Dazzling Gleam', 'Secret Power', 
    'Protect', 'Swagger', 'Calm Mind', 'Sunny Day', 'Rain Dance', 
    'Nasty Plot', 'Reflect', 'Light Screen', 'Charm', 'Trick Room', 
    'Wish', 'Endeavor', 'Attract', 'Captivate', 'Substitute', 
    'Telekinesis', 'Confide', 
  ],
  novelMoves: [[],
    ['Aromatic Mist'],
  ],

  }),
  'potw-684': ensurePkmnBuilder({
    species: 'Swirlix', type1: 'Fairy', 
    tiers: ['Tiny Cup'], shiny: 'FALSE',
    eggBase: 'potw-684', eggGroup: ['Fairy'],
    levelTo: 'potw-685',
    pokedex: `To entangle its opponents in battle, it extrudes  white threads as sweet and sticky as cotton candy.`,
    hp: 62, attack: 48, defense: 66, spAttack: 59, spDefense: 57, speed: 49,
    move: ['Draining Kiss'],
    moveTMs: [
    'Dream Eater', 'Snore', 'Thunderbolt', 'Facade', 'Dazzling Gleam', 
    'Secret Power', 'Surf', 'Protect', 'Swagger', 'Calm Mind', 
    'Fake Tears', 'Sunny Day', 'Rain Dance', 'Light Screen', 'Belly Drum', 
    'Cotton Spore', 'Safeguard', 'Wish', 'Endeavor', 'Attract', 
    'Substitute', 'Cotton Guard', 'Confide', 
  ]

  }),
  'potw-685': ensurePkmnBuilder({
    species: 'Slurpuff', type1: 'Fairy', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-684', eggGroup: ['Fairy'],
    pokedex: `It can distinguish the faintest of scents. It puts its sensitive sense of smell to use by helping pastry chefs in their work.`,
    hp: 82, attack: 80, defense: 86, spAttack: 85, spDefense: 75, speed: 72,
    move: ['Dazzling Gleam'],
    moveTMs: [
    'Hyper Beam', 'Dream Eater', 'Snore', 'Thunderbolt', 'Facade', 
    'Giga Impact', 'Dazzling Gleam', 'Secret Power', 'Surf', 'Protect', 
    'Swagger', 'Calm Mind', 'Fake Tears', 'Sunny Day', 'Rain Dance', 
    'Light Screen', 'Belly Drum', 'Cotton Spore', 'Safeguard', 'Wish', 
    'Endeavor', 'Attract', 'Substitute', 'Cotton Guard', 'Confide', 
    
  ]

  }),
  'potw-686': ensurePkmnBuilder({
    species: 'Inkay', type1: 'Dark', type2: 'Psychic', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-686', eggGroup: ['Water 1'],
    levelAt: 30, levelTo: 'potw-687', // FIXME
    pokedex: `Opponents who stare at the flashing of the  light-emitting spots on its body become dazed and lose their will to fight.`,
    hp: 53, attack: 54, defense: 53, spAttack: 37, spDefense: 46, speed: 45,
    move: ['Foul Play', 'Psywave'],
    moveTMs: [
    'Snore', 'Thunderbolt', 'Psywave', 'Facade', 'Aerial Ace', 
    'Rock Slide', 'Dark Pulse', 'Secret Power', 'Superpower', 'Protect', 
    'Swagger', 'Flatter', 'Hypnosis', 'Calm Mind', 'Sunny Day', 
    'Rain Dance', 'Knock Off', 'Reflect', 'Light Screen', 'Embargo', 
    'Guard Swap', 'Switcheroo', 'Trick Room', 'Attract', 'Substitute', 
    'Power Split', 'Telekinesis', 'Confide', 
  ]

  }),
  'potw-687': ensurePkmnBuilder({
    species: 'Malamar', type1: 'Dark', type2: 'Psychic', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-686', eggGroup: ['Water 1'],
    pokedex: `It wields the most compelling hypnotic powers of any Pokémon, and it forces others to do whatever it wants.`,
    hp: 86, attack: 92, defense: 88, spAttack: 68, spDefense: 75, speed: 73,
    move: ['Night Slash', 'Psycho Cut'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Thunderbolt', 'Psywave', 'Facade', 
    'Aerial Ace', 'Rock Slide', 'Giga Impact', 'Dark Pulse', 'Secret Power', 
    'Superpower', 'Protect', 'Swagger', 'Flatter', 'Hypnosis', 
    'Calm Mind', 'Sunny Day', 'Rain Dance', 'Knock Off', 'Reflect', 
    'Light Screen', 'Embargo', 'Guard Swap', 'Switcheroo', 'Trick Room', 
    'Attract', 'Substitute', 'Power Split', 'Telekinesis', 'Confide', 
    
  ],
  novelMoves: [[],
    /* ['Topsy-Turvy'], */
  ],

  }),
  'potw-688': ensurePkmnBuilder({
    species: 'Binacle', type1: 'Rock', type2: 'Water', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-688', eggGroup: ['Water 3'],
    levelAt: 39, levelTo: 'potw-689',
    pokedex: `Two Binacle live together on one rock. When they fight, one of them will move to a different rock.`,
    hp: 42, attack: 52, defense: 67, spAttack: 39, spDefense: 56, speed: 50,
    move: ['Rock Tomb', 'Water Gun'],
    moveTMs: [
    'Snore', 'Dig', 'Earthquake', 'Mud-Slap', 'Fury Cutter', 
    'Icy Wind', 'Rock Tomb', 'Facade', 'Aerial Ace', 'Water Pulse', 
    'Rock Slide', 'Stone Edge', 'Shadow Claw', 'Sludge Wave', 'Bulldoze', 
    'Dual Chop', 'Nature Power', 'Secret Power', 'Ancient Power', 'Surf', 
    'Protect', 'Swagger', 'Iron Defense', 'Tickle', 'Sandstorm', 
    'Rain Dance', 'Swords Dance', 'Safeguard', 'Embargo', 'Rock Polish', 
    'Switcheroo', 'Endeavor', 'Attract', 'Substitute', 'Hone Claws', 
    'Shell Smash', 'Confide', 
  ]

  }),
  'potw-689': ensurePkmnBuilder({
    species: 'Barbaracle', type1: 'Rock', type2: 'Water',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-688', eggGroup: ['Water 3'],
    pokedex: `When they evolve, two Binacle multiply into seven. They fight with the power of seven Binacle.`,
    hp: 72, attack: 105, defense: 115, spAttack: 54, spDefense: 86, speed: 68,
    move: ['Razor Shell', 'Rock Slide'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Earthquake', 'Mud-Slap', 
    'Fury Cutter', 'Icy Wind', 'Rock Tomb', 'Facade', 'Aerial Ace', 
    'Water Pulse', 'Rock Slide', 'Stone Edge', 'Shadow Claw', 'Sludge Wave', 
    'Bulldoze', 'Dual Chop', 'Giga Impact', 'Nature Power', 'Secret Power', 
    'Ancient Power', 'Superpower', 'Surf', 'Protect', 'Swagger', 
    'Bulk Up', 'Iron Defense', 'Tickle', 'Sandstorm', 'Rain Dance', 
    'Swords Dance', 'Safeguard', 'Embargo', 'Rock Polish', 'Switcheroo', 
    'Endeavor', 'Attract', 'Substitute', 'Hone Claws', 'Shell Smash', 
    'Confide', 
  ]

  }),
  'potw-690': ensurePkmnBuilder({
    species: 'Skrelp', type1: 'Poison', type2: 'Water',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-690', eggGroup: ['Water 1'],
    levelAt: 48, levelTo: 'potw-691',
    pokedex: `Camouflaged as rotten kelp, they spray liquid poison on prey that approaches unawares and then finish it off.`,
    hp: 50, attack: 60, defense: 60, spAttack: 60, spDefense: 60, speed: 30,
    move: ['Acid', 'Water Gun'],
    moveTMs: [
    'Snore', 'Dive', 'Thunderbolt', 'Shadow Ball', 'Iron Tail', 
    'Icy Wind', 'Shock Wave', 'Facade', 'Water Pulse', 'Sludge Wave', 
    'Secret Power', 'Surf', 'Protect', 'Swagger', 'Hail', 
    'Rain Dance', 'Haze', 'Attract', 'Substitute', 'Confide', 
    'Venom Drench', 
  ]

  }),
  'potw-691': ensurePkmnBuilder({
    species: 'Dragalge', type1: 'Poison', type2: 'Dragon',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-690', eggGroup: ['Water 1'],
    pokedex: `Their poison is strong enough to eat through the hull of a tanker, and they spit it indiscriminately at anything that enters their territory.`,
    hp: 65, attack: 75, defense: 90, spAttack: 97, spDefense: 123, speed: 44,
    move: ['Sludge Bomb', 'Dragon Pulse'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dive', 'Thunderbolt', 'Shadow Ball', 
    'Iron Tail', 'Icy Wind', 'Shock Wave', 'Facade', 'Water Pulse', 
    'Sludge Wave', 'Giga Impact', 'Secret Power', 'Surf', 'Protect', 
    'Swagger', 'Draco Meteor', 'Hail', 'Rain Dance', 'Haze', 
    'Attract', 'Substitute', 'Confide', 'Venom Drench', 
  ]

  }),
  'potw-692': ensurePkmnBuilder({
    species: 'Clauncher', type1: 'Water', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-692', eggGroup: ['Water 1'],
    levelAt: 37, levelTo: 'potw-693',
    pokedex: `They knock down flying prey by firing  compressed water from their massive  claws like shooting a pistol.`,
    hp: 50, attack: 53, defense: 62, spAttack: 58, spDefense: 63, speed: 44,
    move: ['Bubble Beam'],
    moveTMs: [
    'Snore', 'Dive', 'Bubble Beam', 'Iron Tail', 'Icy Wind', 
    'Facade', 'Water Pulse', 'Rock Slide', 'Flash Cannon', 'Sludge Wave', 
    'Secret Power', 'Surf', 'Protect', 'Swagger', 'Rain Dance', 
    'Swords Dance', 'Attract', 'Substitute', 'Endure', 'Confide', 
    
  ]

  }),
  'potw-693': ensurePkmnBuilder({
    species: 'Clawitzer', type1: 'Water', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-692', eggGroup: ['Water 1'],
    pokedex: `Their enormous claws launch cannonballs of water powerful enough to pierce tanker hulls.`,
    hp: 71, attack: 73, defense: 88, spAttack: 120, spDefense: 89, speed: 59,
    move: ['Water Pulse'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dive', 'Bubble Beam', 'Shadow Ball', 
    'Iron Tail', 'Icy Wind', 'Facade', 'Water Pulse', 'Rock Slide', 
    'Flash Cannon', 'Sludge Wave', 'Giga Impact', 'Dark Pulse', 'Secret Power', 
    'Surf', 'Protect', 'Swagger', 'Rain Dance', 'Swords Dance', 
    'Attract', 'Substitute', 'Endure', 'Confide', 
  ]

  }),
  'potw-694': ensurePkmnBuilder({
    species: 'Helioptile', type1: 'Electric', type2: 'Normal', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-694', eggGroup: ['Monster'],
    levelTo: 'potw-695',
    pokedex: `They make their home in deserts. They can  generate their energy from basking in the sun,  so eating food is not a requirement. `,
    hp: 44, attack: 38, defense: 33, spAttack: 61, spDefense: 43, speed: 70,
    move: ['Parabolic Charge', 'Quick Attack'],
    moveTMs: [
    'Snore', 'Dig', 'Thunderbolt', 'Mud-Slap', 'Iron Tail', 
    'Rock Tomb', 'Shock Wave', 'Facade', 'Rock Slide', 'Charge Beam', 
    'Electroweb', 'Bulldoze', 'Dark Pulse', 'Secret Power', 'Surf', 
    'Protect', 'Swagger', 'Thunder Wave', 'Agility', 'Sandstorm', 
    'Rain Dance', 'Light Screen', 'Quick Attack', 'Attract', 'Substitute', 
    'Confide', 
  ],
    // novelMoves: [[],
    //   ['Electrify'],
    // ],

  }),
  'potw-695': ensurePkmnBuilder({
    species: 'Heliolisk', type1: 'Electric', type2: 'Normal', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-694', eggGroup: ['Monster'],
    pokedex: `They flare their frills and generate energy. A single Heliolisk can generate sufficient electricity to power a skyscraper.`,
    hp: 62, attack: 55, defense: 52, spAttack: 109, spDefense: 94, speed: 109,
    move: ['Thunderbolt', 'Razor Wind'],
    moveTMs: [
    'Hyper Beam', 'Thunder Punch', 'Fire Punch', 'Snore', 'Dig', 
    'Thunderbolt', 'Iron Tail', 'Rock Tomb', 'Shock Wave', 'Facade', 
    'Rock Slide', 'Charge Beam', 'Hyper Voice', 'Electroweb', 'Bulldoze', 
    'Giga Impact', 'Dark Pulse', 'Secret Power', 'Surf', 'Protect', 
    'Swagger', 'Thunder Wave', 'Agility', 'Sandstorm', 'Rain Dance', 
    'Light Screen', 'Quick Attack', 'Attract', 'Substitute', 'Confide', 
    
  ],
  novelMoves: [[],
    // ['Electrify'],
  ],

  }),
  'potw-696': ensurePkmnBuilder({
    species: 'Tyrunt', type1: 'Rock', type2: 'Dragon', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-696', eggGroup: ['Monster'],
    levelAt: 39, levelTo: 'potw-697', // FIXME
    pokedex: `This Pokémon was restored from a fossil. If something happens that it doesn't like, it throws a tantrum and runs wild.`,
    hp: 58, attack: 89, defense: 77, spAttack: 45, spDefense: 45, speed: 48,
    move: ['Rock Throw', 'Dragon Claw'],
    moveTMs: [
    'Snore', 'Dig', 'Bide', 'Earthquake', 'Iron Tail', 
    'Rock Tomb', 'Facade', 'Aerial Ace', 'Rock Slide', 'Stone Edge', 
    'Hyper Voice', 'Bulldoze', 'Dark Pulse', 'Secret Power', 'Ancient Power', 
    'Superpower', 'Protect', 'Swagger', 'Dragon Dance', 'Draco Meteor', 
    'Iron Defense', 'Sandstorm', 'Sunny Day', 'Charm', 'Rock Polish', 
    'Attract', 'Substitute', 'Hone Claws', 'Confide', 
  ]

  }),
  'potw-697': ensurePkmnBuilder({
    species: 'Tyrantrum', type1: 'Rock', type2: 'Dragon', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-696', eggGroup: ['Monster'],
    pokedex: `Thanks to its gargantuan jaws, which could shred thick metal plates as if they were paper, it was invincible in the ancient world it once inhabited.`,
    hp: 82, attack: 121, defense: 119, spAttack: 69, spDefense: 59, speed: 71,
    move: ['Head Smash', 'Dragon Claw'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Bide', 'Earthquake', 
    'Iron Tail', 'Rock Tomb', 'Facade', 'Aerial Ace', 'Rock Slide', 
    'Stone Edge', 'Hyper Voice', 'Bulldoze', 'Giga Impact', 'Dark Pulse', 
    'Secret Power', 'Ancient Power', 'Superpower', 'Protect', 'Swagger', 
    'Dragon Dance', 'Draco Meteor', 'Iron Defense', 'Sandstorm', 'Sunny Day', 
    'Charm', 'Rock Polish', 'Attract', 'Substitute', 'Hone Claws', 
    'Confide', 
  ]

  }),
  'potw-698': ensurePkmnBuilder({
    species: 'Amaura', type1: 'Rock', type2: 'Ice', 
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-698', eggGroup: ['Monster'],
    levelAt: 39, levelTo: 'potw-699', // FIXME
    pokedex: `This ancient Pokémon was restored  from part of its body that had been  frozen in ice for over 100 million years.`,
    hp: 77, attack: 59, defense: 50, spAttack: 67, spDefense: 63, speed: 46,
    move: ['Ancient Power', 'Aurora Beam'],
    moveTMs: [
    'Hyper Beam', 'Dream Eater', 'Snore', 'Thunderbolt', 'Iron Tail', 
    'Icy Wind', 'Rock Tomb', 'Facade', 'Water Pulse', 'Rock Slide', 
    'Stone Edge', 'Flash Cannon', 'Charge Beam', 'Hyper Voice', 'Bulldoze', 
    'Frost Breath', 'Dark Pulse', 'Nature Power', 'Secret Power', 'Ancient Power', 
    'Protect', 'Swagger', 'Thunder Wave', 'Calm Mind', 'Iron Defense', 
    'Hail', 'Sandstorm', 'Rain Dance', 'Reflect', 'Light Screen', 
    'Haze', 'Safeguard', 'Rock Polish', 'Attract', 'Substitute', 
    'Mist', 'Confide', 
  ]

  }),
  'potw-699': ensurePkmnBuilder({
    species: 'Aurorus', type1: 'Rock', type2: 'Ice', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-698', eggGroup: ['Monster'],
    pokedex: `The diamond-shaped crystals on its body expel air as cold as -240 degrees Fahrenheit, surrounding its enemies and encasing them in ice.`,
    hp: 123, attack: 77, defense: 72, spAttack: 99, spDefense: 92, speed: 58,
    move: ['Ancient Power', 'Freeze-Dry'],
    moveTMs: [
    'Hyper Beam', 'Dream Eater', 'Snore', 'Thunderbolt', 'Earthquake', 
    'Iron Tail', 'Icy Wind', 'Rock Tomb', 'Facade', 'Water Pulse', 
    'Rock Slide', 'Stone Edge', 'Flash Cannon', 'Charge Beam', 'Hyper Voice', 
    'Bulldoze', 'Frost Breath', 'Giga Impact', 'Dark Pulse', 'Nature Power', 
    'Secret Power', 'Ancient Power', 'Protect', 'Swagger', 'Thunder Wave', 
    'Calm Mind', 'Iron Defense', 'Hail', 'Sandstorm', 'Rain Dance', 
    'Reflect', 'Light Screen', 'Haze', 'Safeguard', 'Rock Polish', 
    'Attract', 'Substitute', 'Mist', 'Confide', 
  ]

  }),
  'potw-700': ensurePkmnBuilder({
    species: 'Sylveon', type1: 'Fairy', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-133', eggGroup: ['Field'],
    pokedex: `It sends a soothing aura from its ribbonlike feelers to calm fights.`,
    hp: 95, attack: 65, defense: 65, spAttack: 110, spDefense: 130, speed: 60,
    move: ['Moonblast'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Shadow Ball', 'Iron Tail', 
    'Swift', 'Facade', 'Hyper Voice', 'Giga Impact', 'Dazzling Gleam', 
    'Secret Power', 'Protect', 'Swagger', 'Calm Mind', 'Tickle', 
    'Fake Tears', 'Sunny Day', 'Rain Dance', 'Reflect', 'Light Screen', 
    'Safeguard', 'Quick Attack', 'Charm', 'Wish', 'Attract', 
    'Captivate', 'Substitute', 'Work Up', 'Telekinesis', 'Endure', 
    'Confide', 
  ]

  }),
  'potw-701': ensurePkmnBuilder({
    species: 'Hawlucha', type1: 'Fighting', type2: 'Flying', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-701', eggGroup: ['Human-Like'],
    pokedex: `Although its body is small, its proficient fighting skills enable it to keep up with big bruisers like Machamp and Hariyama.`,
    hp: 78, attack: 92, defense: 75, spAttack: 74, spDefense: 63, speed: 118,
    move: ['Flying Press', 'Sky Drop'],
    moveTMs: [
    'Thunder Punch', 'Fire Punch', 'Snore', 'Dig', 'Steel Wing', 
    'Rock Tomb', 'Focus Punch', 'Facade', 'Aerial Ace', 'Rock Slide', 
    'Stone Edge', 'Sky Drop', 'Dual Chop', 'Giga Impact', 'Fly', 
    'Secret Power', 'Superpower', 'Protect', 'Swagger', 'Bulk Up', 
    'Mud Sport', 'Agility', 'Feather Dance', 'Defog', 'Sunny Day', 
    'Rain Dance', 'Swords Dance', 'Tailwind', 'Endeavor', 'Attract', 
    'Substitute', 'Hone Claws', 'Quick Guard', 'Work Up', 'Confide', 
    
  ]

  }),
  'potw-702': ensurePkmnBuilder({
    species: 'Dedenne', type1: 'Electric', type2: 'Fairy',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-702', eggGroup: ['Field'],
    pokedex: `Its whiskers serve as antennas. By sending and  receiving electrical waves, it can communicate  with others over vast distances.`,
    hp: 67, attack: 58, defense: 57, spAttack: 81, spDefense: 67, speed: 101,
    move: ['Parabolic Charge', 'Play Rough'],
    moveTMs: [
    'Thunder Punch', 'Snore', 'Dig', 'Thunderbolt', 'Iron Tail', 
    'Shock Wave', 'Facade', 'Aerial Ace', 'Charge Beam', 'Electroweb', 
    'Giga Impact', 'Secret Power', 'Protect', 'Swagger', 'Thunder Wave', 
    'Sunny Day', 'Rain Dance', 'Charm', 'Attract', 'Substitute', 
    'Confide', 
  ]

  }),
  'potw-703': ensurePkmnBuilder({
    species: 'Carbink', type1: 'Rock', type2: 'Fairy',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-703', eggGroup: ['Fairy'],
    pokedex: `Born from the temperatures and pressures deep underground, it fires beams from the stone in its head.`,
    hp: 50, attack: 50, defense: 150, spAttack: 50, spDefense: 150, speed: 50,
    move: ['Stone Edge', 'Moonblast'],
    moveTMs: [
    'Snore', 'Rock Tomb', 'Facade', 'Rock Slide', 'Stone Edge', 
    'Dazzling Gleam', 'Nature Power', 'Secret Power', 'Ancient Power', 'Protect', 
    'Swagger', 'Calm Mind', 'Iron Defense', 'Hail', 'Sandstorm', 
    'Sunny Day', 'Reflect', 'Light Screen', 'Safeguard', 'Rock Polish', 
    'Trick Room', 'Substitute', 'Guard Split', 'Wonder Room', 'Telekinesis', 
    'Confide', 
  ]

  }),
  'potw-704': ensurePkmnBuilder({
    species: 'Goomy', type1: 'Dragon',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-704', eggGroup: ['Dragon'],
    levelAt: 40, levelTo: 'potw-705',
    pokedex: `The weakest Dragon-Type Pokémon, it lives in damp, shady places, so its body doesn't dry out.`,
    hp: 45, attack: 50, defense: 35, spAttack: 55, spDefense: 75, speed: 40,
    move: ['Dragon Breath'],
    moveTMs: [
    'Snore', 'Bide', 'Thunderbolt', 'Iron Tail', 'Dragon Breath', 
    'Shock Wave', 'Facade', 'Water Pulse', 'Rock Slide', 'Sludge Wave', 
    'Secret Power', 'Protect', 'Swagger', 'Draco Meteor', 'Sunny Day', 
    'Rain Dance', 'Attract', 'Substitute', 'Endure', 'Confide', 
    
  ]

  }),
  'potw-705': ensurePkmnBuilder({
    species: 'Sliggoo', type1: 'Dragon', 
    tiers: [], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-704', eggGroup: ['Dragon'],
    levelAt: 50, levelTo: 'potw-706',
    pokedex: `It drives away opponents by excreting a  sticky liquid that can dissolve anything.  Its eyes devolved, so it can't see anything. `,
    hp: 68, attack: 75, defense: 53, spAttack: 83, spDefense: 113, speed: 60,
    move: ['Dragon Pulse'],
    moveTMs: [
    'Snore', 'Bide', 'Thunderbolt', 'Iron Tail', 'Dragon Breath', 
    'Shock Wave', 'Facade', 'Water Pulse', 'Rock Slide', 'Sludge Wave', 
    'Secret Power', 'Protect', 'Swagger', 'Draco Meteor', 'Sunny Day', 
    'Rain Dance', 'Attract', 'Substitute', 'Endure', 'Confide', 
    
  ]

  }),
  'potw-706': ensurePkmnBuilder({
    species: 'Goodra', type1: 'Dragon', 
    tiers: ['Traditional', 'Kalos Cup', 'Arceus Cup'], shiny: 'FALSE', release: 'ultraball',
    eggBase: 'potw-704', eggGroup: ['Dragon'],
    pokedex: `This very friendly Dragon-type Pokémon will hug its beloved Trainer, leaving that Trainer covered in sticky slime.`,
    hp: 90, attack: 100, defense: 70, spAttack: 110, spDefense: 150, speed: 80,
    move: ['Dragon Pulse'],
    moveTMs: [
    'Hyper Beam', 'Thunder Punch', 'Fire Punch', 'Snore', 'Bide', 
    'Thunderbolt', 'Fire Blast', 'Earthquake', 'Iron Tail', 'Dragon Breath', 
    'Focus Punch', 'Shock Wave', 'Facade', 'Water Pulse', 'Rock Slide', 
    'Sludge Wave', 'Bulldoze', 'Giga Impact', 'Secret Power', 'Superpower', 
    'Protect', 'Swagger', 'Draco Meteor', 'Hail', 'Sunny Day', 
    'Rain Dance', 'Attract', 'Substitute', 'Endure', 'Confide', 
    
  ]

  }),
  'potw-707': ensurePkmnBuilder({
    species: 'Klefki', type1: 'Steel', type2: 'Fairy',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-707', eggGroup: ['Mineral'],
    pokedex: `These key collectors threaten any attackers by fiercely jingling their keys at them.`,
    hp: 57, attack: 80, defense: 91, spAttack: 80, spDefense: 87, speed: 75,
    move: ['Mirror Shot', 'Play Rough'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Facade', 'Flash Cannon', 'Giga Impact', 
    'Dazzling Gleam', 'Secret Power', 'Protect', 'Swagger', 'Thunder Wave', 
    'Calm Mind', 'Iron Defense', 'Defog', 'Sunny Day', 'Rain Dance', 
    'Reflect', 'Light Screen', 'Safeguard', 'Switcheroo', 'Attract', 
    'Substitute', 'Magic Room', 'Imprison', 'Confide', 
  ],
    novelMoves: [[],
      // ['Crafty Shield'],
    ],

  }),
  'potw-708': ensurePkmnBuilder({
    species: 'Phantump', type1: 'Ghost', type2: 'Grass',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-708', eggGroup: ['Grass'],
    levelTo: 'potw-709',
    pokedex: `These Pokémon are created when spirits possess rotten tree stumps. They prefer to live in abandoned forests.`,
    hp: 43, attack: 70, defense: 48, spAttack: 50, spDefense: 60, speed: 38,
    move: ['Astonish', 'Seed Bomb'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Snore', 'Dig', 'Shadow Ball', 
    'Facade', 'Rock Slide', 'Shadow Claw', 'Bulldoze', 'Dark Pulse', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Confuse Ray', 'Sunny Day', 'Reflect', 'Safeguard', 'Ingrain', 
    'Trick Room', 'Attract', 'Substitute', 'Leech Seed', 'Telekinesis', 
    'Imprison', 'Confide', 'Venom Drench', 
  ]

  }),
  'potw-709': ensurePkmnBuilder({
    species: 'Trevenant', type1: 'Ghost', type2: 'Grass',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-708', eggGroup: ['Grass'],
    pokedex: `It can control trees at will. It will trap people who harm the forest, so they can never leave.`,
    hp: 85, attack: 110, defense: 76, spAttack: 65, spDefense: 82, speed: 56,
    move: ['Phantom Force', 'Wood Hammer'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Snore', 'Dig', 
    'Earthquake', 'Shadow Ball', 'Facade', 'Rock Slide', 'Shadow Claw', 
    'Bulldoze', 'Giga Impact', 'Dark Pulse', 'Nature Power', 'Secret Power', 
    'Protect', 'Swagger', 'Will-O-Wisp', 'Confuse Ray', 'Calm Mind', 
    'Sunny Day', 'Reflect', 'Safeguard', 'Ingrain', 'Trick Room', 
    'Attract', 'Substitute', 'Leech Seed', 'Hone Claws', 'Telekinesis', 
    'Imprison', 'Confide', 'Venom Drench', 
  ],
  novelMoves: [[],
    // ["Forest's Curse"]
  ],

  }),
  'potw-710': ensurePkmnBuilder({
    species: 'Pumpkaboo', type1: 'Ghost', type2: 'Grass',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    syncableForms: ['small', 'average', 'large', 'super'],
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    levelTo: 'potw-711',
    pokedex: `The pumpkin body is inhabited by a spirit trapped in this world. As the sun sets, it becomes restless and active.`,
    hp: 49, attack: 66, defense: 70, spAttack: 44, spDefense: 55, speed: 51,
    move: ['Astonish', 'Bullet Seed'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 'Facade', 
    'Rock Slide', 'Charge Beam', 'Dark Pulse', 'Nature Power', 'Secret Power', 
    'Protect', 'Swagger', 'Will-O-Wisp', 'Confuse Ray', 'Sunny Day', 
    'Light Screen', 'Safeguard', 'Trick Room', 'Attract', 'Substitute', 
    'Leech Seed', 'Telekinesis', 'Confide', 
  ]

  }),
  'potw-710-small': ensurePkmnBuilder({
    species: 'Pumpkaboo', type1: 'Ghost', type2: 'Grass',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    levelTo: 'potw-711',
    pokedex: `The pumpkin body is inhabited by a spirit trapped in this world. As the sun sets, it becomes restless and active.`,
    hp: 44, attack: 66, defense: 70, spAttack: 44, spDefense: 55, speed: 56,
    move: ['Astonish', 'Bullet Seed'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 'Facade', 
    'Rock Slide', 'Charge Beam', 'Dark Pulse', 'Nature Power', 'Secret Power', 
    'Protect', 'Swagger', 'Will-O-Wisp', 'Confuse Ray', 'Sunny Day', 
    'Light Screen', 'Safeguard', 'Trick Room', 'Attract', 'Substitute', 
    'Leech Seed', 'Telekinesis', 'Confide', 
  ]

  }),
  'potw-710-average': ensurePkmnBuilder({
    species: 'Pumpkaboo', type1: 'Ghost', type2: 'Grass',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    levelTo: 'potw-711',
    pokedex: `The pumpkin body is inhabited by a spirit trapped in this world. As the sun sets, it becomes restless and active.`,
    hp: 49, attack: 66, defense: 70, spAttack: 44, spDefense: 55, speed: 51,
    move: ['Astonish', 'Bullet Seed'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 'Facade', 
    'Rock Slide', 'Charge Beam', 'Dark Pulse', 'Nature Power', 'Secret Power', 
    'Protect', 'Swagger', 'Will-O-Wisp', 'Confuse Ray', 'Sunny Day', 
    'Light Screen', 'Safeguard', 'Trick Room', 'Attract', 'Substitute', 
    'Leech Seed', 'Telekinesis', 'Confide', 
  ]

  }),
  'potw-710-large': ensurePkmnBuilder({
    species: 'Pumpkaboo', type1: 'Ghost', type2: 'Grass',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    levelTo: 'potw-711',
    pokedex: `The pumpkin body is inhabited by a spirit trapped in this world. As the sun sets, it becomes restless and active.`,
    hp: 54, attack: 66, defense: 70, spAttack: 44, spDefense: 55, speed: 46,
    move: ['Astonish', 'Bullet Seed'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 'Facade', 
    'Rock Slide', 'Charge Beam', 'Dark Pulse', 'Nature Power', 'Secret Power', 
    'Protect', 'Swagger', 'Will-O-Wisp', 'Confuse Ray', 'Sunny Day', 
    'Light Screen', 'Safeguard', 'Trick Room', 'Attract', 'Substitute', 
    'Leech Seed', 'Telekinesis', 'Confide', 
  ]

  }),
  'potw-710-super': ensurePkmnBuilder({
    species: 'Pumpkaboo', type1: 'Ghost', type2: 'Grass',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    levelTo: 'potw-711',
    pokedex: `The pumpkin body is inhabited by a spirit trapped in this world. As the sun sets, it becomes restless and active.`,
    hp: 59, attack: 66, defense: 70, spAttack: 44, spDefense: 55, speed: 41,
    move: ['Astonish', 'Bullet Seed'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 'Facade', 
    'Rock Slide', 'Charge Beam', 'Dark Pulse', 'Nature Power', 'Secret Power', 
    'Protect', 'Swagger', 'Will-O-Wisp', 'Confuse Ray', 'Sunny Day', 
    'Light Screen', 'Safeguard', 'Trick Room', 'Attract', 'Substitute', 
    'Leech Seed', 'Telekinesis', 'Confide', 
  ]

  }),
  'potw-711': ensurePkmnBuilder({
    species: 'Gourgeist', type1: 'Ghost', type2: 'Grass',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    syncableForms: ['small', 'average', 'large', 'super'],
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    pokedex: `Singing in eerie voices, they wander town streets on the night of the new moon. Anyone who hears their song is cursed.`,
    hp: 65, attack: 90, defense: 122, spAttack: 58, spDefense: 75, speed: 84,
    move: ['Seed Bomb', 'Phantom Force'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 
    'Facade', 'Rock Slide', 'Charge Beam', 'Giga Impact', 'Dark Pulse', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Confuse Ray', 'Sunny Day', 'Light Screen', 'Safeguard', 'Trick Room', 
    'Attract', 'Substitute', 'Leech Seed', 'Telekinesis', 'Confide', 
    
  ],
  novelMoves: [[],
    // ['Trick-or-Treat']
  ],

  }),
  'potw-711-small': ensurePkmnBuilder({
    species: 'Gourgeist', type1: 'Ghost', type2: 'Grass',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    pokedex: `Singing in eerie voices, they wander town streets on the night of the new moon. Anyone who hears their song is cursed.`,
    hp: 55, attack: 85, defense: 122, spAttack: 58, spDefense: 75, speed: 99,
    move: ['Seed Bomb', 'Phantom Force'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 
    'Facade', 'Rock Slide', 'Charge Beam', 'Giga Impact', 'Dark Pulse', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Confuse Ray', 'Sunny Day', 'Light Screen', 'Safeguard', 'Trick Room', 
    'Attract', 'Substitute', 'Leech Seed', 'Telekinesis', 'Confide', 
    
  ],
  novelMoves: [[],
    // ['Trick-or-Treat']
  ],

  }),
  'potw-711-average': ensurePkmnBuilder({
    species: 'Gourgeist', type1: 'Ghost', type2: 'Grass',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    pokedex: `Singing in eerie voices, they wander town streets on the night of the new moon. Anyone who hears their song is cursed.`,
    hp: 65, attack: 90, defense: 122, spAttack: 58, spDefense: 75, speed: 84,
    move: ['Seed Bomb', 'Phantom Force'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 
    'Facade', 'Rock Slide', 'Charge Beam', 'Giga Impact', 'Dark Pulse', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Confuse Ray', 'Sunny Day', 'Light Screen', 'Safeguard', 'Trick Room', 
    'Attract', 'Substitute', 'Leech Seed', 'Telekinesis', 'Confide', 
    
  ],
  novelMoves: [[],
    // ['Trick-or-Treat']
  ],

  }),
  'potw-711-large': ensurePkmnBuilder({
    species: 'Gourgeist', type1: 'Ghost', type2: 'Grass',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    pokedex: `Singing in eerie voices, they wander town streets on the night of the new moon. Anyone who hears their song is cursed.`,
    hp: 75, attack: 95, defense: 122, spAttack: 58, spDefense: 75, speed: 69,
    move: ['Seed Bomb', 'Phantom Force'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 
    'Facade', 'Rock Slide', 'Charge Beam', 'Giga Impact', 'Dark Pulse', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Confuse Ray', 'Sunny Day', 'Light Screen', 'Safeguard', 'Trick Room', 
    'Attract', 'Substitute', 'Leech Seed', 'Telekinesis', 'Confide', 
    
  ],
  novelMoves: [[],
    // ['Trick-or-Treat']
  ],

  }),
  'potw-711-super': ensurePkmnBuilder({
    species: 'Gourgeist', type1: 'Ghost', type2: 'Grass',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-710', eggGroup: ['Amorphous'],
    pokedex: `Singing in eerie voices, they wander town streets on the night of the new moon. Anyone who hears their song is cursed.`,
    hp: 85, attack: 100, defense: 122, spAttack: 58, spDefense: 75, speed: 54,
    move: ['Seed Bomb', 'Phantom Force'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Fire Blast', 'Shadow Ball', 
    'Facade', 'Rock Slide', 'Charge Beam', 'Giga Impact', 'Dark Pulse', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Confuse Ray', 'Sunny Day', 'Light Screen', 'Safeguard', 'Trick Room', 
    'Attract', 'Substitute', 'Leech Seed', 'Telekinesis', 'Confide', 
    
  ],
  novelMoves: [[],
    // ['Trick-or-Treat']
  ],

  }),
  'potw-712': ensurePkmnBuilder({
    species: 'Bergmite', type1: 'Ice',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'pokeball',
    eggBase: 'potw-712', eggGroup: ['Monster'],
    levelAt: 37, levelTo: 'potw-713',
    pokedex: `It blocks opponents' attacks with the ice that shields its body. It uses cold air to repair any cracks with new ice.`,
    hp: 55, attack: 69, defense: 85, spAttack: 32, spDefense: 35, speed: 28,
    move: ['Ice Ball'],
    moveTMs: [
    'Snore', 'Double-Edge', 'Icy Wind', 'Rock Tomb', 'Facade', 
    'Water Pulse', 'Rock Slide', 'Stone Edge', 'Flash Cannon', 'Frost Breath', 
    'Secret Power', 'Surf', 'Protect', 'Swagger', 'Iron Defense', 
    'Hail', 'Rain Dance', 'Safeguard', 'Rock Polish', 'Attract', 
    'Substitute', 'Mist', 'Confide', 
  ]

  }),
  'potw-713': ensurePkmnBuilder({
    species: 'Avalugg', type1: 'Ice',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-712', eggGroup: ['Monster'],
    pokedex: `Its ice-covered body is as hard as steel. Its cumbersome frame crushes anything that stands in its way.`,
    hp: 95, attack: 117, defense: 184, spAttack: 44, spDefense: 46, speed: 28,
    move: ['Avalanche'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Double-Edge', 'Earthquake', 'Icy Wind', 
    'Rock Tomb', 'Facade', 'Water Pulse', 'Rock Slide', 'Stone Edge', 
    'Flash Cannon', 'Bulldoze', 'Frost Breath', 'Giga Impact', 'Secret Power', 
    'Superpower', 'Surf', 'Protect', 'Swagger', 'Iron Defense', 
    'Hail', 'Rain Dance', 'Safeguard', 'Rock Polish', 'Attract', 
    'Substitute', 'Wide Guard', 'Mist', 'Confide', 
  ]

  }),
  'potw-714': ensurePkmnBuilder({
    species: 'Noibat', type1: 'Flying', type2: 'Dragon',
    tiers: ['Tiny Cup'], shiny: 'FALSE', release: 'greatball',
    eggBase: 'potw-714', eggGroup: ['Flying'],
    levelAt: 48, levelTo: 'potw-715',
    pokedex: `They live in pitch-black caves. Their enormous ears can emit ultrasonic waves of 200,000 hertz.`,
    hp: 40, attack: 30, defense: 35, spAttack: 45, spDefense: 40, speed: 55,
    move: ['Gust', 'Dragon Pulse'],
    moveTMs: [
    'Solar Beam', 'Dream Eater', 'Snore', 'Steel Wing', 'Shadow Ball', 
    'Iron Tail', 'Facade', 'Aerial Ace', 'Water Pulse', 'Shadow Claw', 
    'Hyper Voice', 'Fly', 'Dark Pulse', 'Secret Power', 'Protect', 
    'Swagger', 'Draco Meteor', 'Agility', 'Defog', 'Sunny Day', 
    'Screech', 'Switcheroo', 'Tailwind', 'Attract', 'Substitute', 
    'Confide', 
  ]

  }),
  'potw-715': ensurePkmnBuilder({
    species: 'Noivern', type1: 'Flying', type2: 'Dragon',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball',
    eggBase: 'potw-714', eggGroup: ['Flying'],
    pokedex: `They fly around on moonless nights and attack careless prey. Nothing can beat them in a battle in the dark.`,
    hp: 85, attack: 70, defense: 80, spAttack: 97, spDefense: 80, speed: 123,
    move: ['Hurricane', 'Draco Meteor'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Dream Eater', 'Snore', 'Steel Wing', 
    'Shadow Ball', 'Iron Tail', 'Facade', 'Aerial Ace', 'Water Pulse', 
    'Shadow Claw', 'Hyper Voice', 'Giga Impact', 'Fly', 'Dark Pulse', 
    'Secret Power', 'Protect', 'Swagger', 'Draco Meteor', 'Agility', 
    'Defog', 'Sunny Day', 'Screech', 'Switcheroo', 'Tailwind', 
    'Attract', 'Substitute', 'Hone Claws', 'Confide', 
  ]

  }),
  'potw-716': ensurePkmnBuilder({
    species: 'Xerneas', type1: 'Fairy', 
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'LEGENDARY',
    pokedex: `Legends say it can share eternal life. It slept for a thousand years in the form of a tree before its revival.`,
    hp: 126, attack: 131, defense: 95, spAttack: 131, spDefense: 98, speed: 99,
    move: ['Moonblast', 'Geomancy'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Thunderbolt', 'Facade', 'Rock Slide', 
    'Close Combat', 'Flash Cannon', 'Hyper Voice', 'Giga Impact', 'Dazzling Gleam', 
    'Nature Power', 'Secret Power', 'Protect', 'Swagger', 'Thunder Wave', 
    'Calm Mind', 'Defog', 'Hail', 'Sunny Day', 'Rain Dance', 
    'Reflect', 'Light Screen', 'Ingrain', 'Endeavor', 'Substitute', 
    'Wonder Room', 'Confide', 
  ]

  }),
  'potw-717': ensurePkmnBuilder({
    species: 'Yveltal', type1: 'Dark', type2: 'Flying', 
    tiers: ['Traditional', 'Kalos Cup', 'Sky Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'LEGENDARY',
    pokedex: `When this legendary Pokémon's wings and tail feathers spread wide and glow red, it absorbs the life force of living creatures.`,
    hp: 126, attack: 131, defense: 95, spAttack: 131, spDefense: 98, speed: 99,
    move: ['Dark Pulse', 'Oblivion Wing'],
    moveTMs: [
    'Hyper Beam', 'Dream Eater', 'Snore', 'Steel Wing', 'Shadow Ball', 
    'Facade', 'Aerial Ace', 'Rock Slide', 'Shadow Claw', 'Hyper Voice', 
    'Sky Drop', 'Giga Impact', 'Fly', 'Dark Pulse', 'Secret Power', 
    'Protect', 'Swagger', 'Defog', 'Sunny Day', 'Rain Dance', 
    'Knock Off', 'Embargo', 'Tailwind', 'Substitute', 'Hone Claws', 
    'Confide', 
  ]

  }),
  'potw-718': ensurePkmnBuilder({
    species: 'Zygarde', type1: 'Dragon', type2: 'Ground',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'LEGENDARY',
    syncableForms: ['ten', 'fifty', 'complete'],
    pokedex: `When the Kalos region's ecosystem falls into disarray, it appears and reveals its secret power.  `,
    hp: 108, attack: 100, defense: 121, spAttack: 81, spDefense: 95, speed: 95,
    move: ["Land's Wrath", 'Outrage'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Earthquake', 'Iron Tail', 
    'Dragon Breath', 'Shock Wave', 'Facade', 'Rock Slide', 'Stone Edge', 
    'Hyper Voice', 'Sludge Wave', 'Bulldoze', 'Giga Impact', 'Secret Power', 
    'Superpower', 'Protect', 'Swagger', 'Dragon Dance', 'Draco Meteor', 
    'Sandstorm', 'Sunny Day', 'Haze', 'Safeguard', 'Substitute', 
    'Coil', 'Confide', 
  ],
  novelMoves: [[],
    // ['Thousand Arrows']
  ]

  }),
  'potw-718-ten': ensurePkmnBuilder({
    species: 'Zygarde', type1: 'Dragon', type2: 'Ground',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'LEGENDARY',
    pokedex: `When the Kalos region's ecosystem falls into disarray, it appears and reveals its secret power.  `,
    hp: 54, attack: 100, defense: 71, spAttack: 61, spDefense: 85, speed: 115,
    move: ["Stomping Tantrum", 'Dragon Pulse'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Earthquake', 'Iron Tail', 
    'Dragon Breath', 'Shock Wave', 'Facade', 'Rock Slide', 'Stone Edge', 
    'Hyper Voice', 'Sludge Wave', 'Bulldoze', 'Giga Impact', 'Secret Power', 
    'Superpower', 'Protect', 'Swagger', 'Dragon Dance', 'Draco Meteor', 
    'Sandstorm', 'Sunny Day', 'Haze', 'Safeguard', 'Substitute', 
    'Coil', 'Confide', 
  ],
  novelMoves: [[],
    // ['Thousand Arrows']
  ]

  }),
  'potw-718-fifty': ensurePkmnBuilder({
    species: 'Zygarde', type1: 'Dragon', type2: 'Ground',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'LEGENDARY',
    pokedex: `When the Kalos region's ecosystem falls into disarray, it appears and reveals its secret power.  `,
    hp: 108, attack: 100, defense: 121, spAttack: 81, spDefense: 95, speed: 95,
    move: ["Land's Wrath", 'Outrage'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Earthquake', 'Iron Tail', 
    'Dragon Breath', 'Shock Wave', 'Facade', 'Rock Slide', 'Stone Edge', 
    'Hyper Voice', 'Sludge Wave', 'Bulldoze', 'Giga Impact', 'Secret Power', 
    'Superpower', 'Protect', 'Swagger', 'Dragon Dance', 'Draco Meteor', 
    'Sandstorm', 'Sunny Day', 'Haze', 'Safeguard', 'Substitute', 
    'Coil', 'Confide', 
  ],
  novelMoves: [[],
    // ['Thousand Arrows']
  ]

  }),
  'potw-718-complete': ensurePkmnBuilder({
    species: 'Zygarde', type1: 'Dragon', type2: 'Ground',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'LEGENDARY',
    pokedex: `When the Kalos region's ecosystem falls into disarray, it appears and reveals its secret power.  `,
    hp: 216, attack: 100, defense: 121, spAttack: 91, spDefense: 95, speed: 85,
    move: ["Land's Wrath", 'Outrage'],
    moveTMs: [
    'Hyper Beam', 'Snore', 'Dig', 'Earthquake', 'Iron Tail', 
    'Dragon Breath', 'Shock Wave', 'Facade', 'Rock Slide', 'Stone Edge', 
    'Hyper Voice', 'Sludge Wave', 'Bulldoze', 'Giga Impact', 'Secret Power', 
    'Superpower', 'Protect', 'Swagger', 'Dragon Dance', 'Draco Meteor', 
    'Sandstorm', 'Sunny Day', 'Haze', 'Safeguard', 'Substitute', 
    'Coil', 'Confide', 
  ],
  novelMoves: [[],
    // ['Thousand Arrows']
  ]

  }),
  'potw-719': ensurePkmnBuilder({
    species: 'Diancie', type1: 'Rock', type2: 'Fairy',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'MYTHICAL',
    pokedex: `A sudden transformation of Carbink, its pink, glimmering body is said to be the loveliest sight in the whole world.`,
    hp: 50, attack: 100, defense: 150, spAttack: 100, spDefense: 150, speed: 50,
    move: ['Diamond Storm', 'Moonblast'],
    moveTMs: [
      'Hyper Beam', 'Snore', 'Rock Tomb', 'Facade', 'Rock Slide', 
      'Stone Edge', 'Giga Impact', 'Dazzling Gleam', 'Nature Power', 'Secret Power', 
      'Ancient Power', 'Protect', 'Swagger', 'Calm Mind', 'Iron Defense', 
      'Hail', 'Sandstorm', 'Sunny Day', 'Reflect', 'Light Screen', 
      'Safeguard', 'Rock Polish', 'Trick Room', 'Endeavor', 'Substitute', 
      'Guard Split', 'Wonder Room', 'Telekinesis', 'Confide', 
    ],
    mega: {
      attack: 160, defense: 110, spAttack: 160, spDefense: 110, speed: 110,
      move: ['Diamond Storm', 'Moonblast'],
    }
  }),
  'potw-720': ensurePkmnBuilder({
    species: 'Hoopa', type1: 'Psychic', type2: 'Ghost',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'MYTHICAL',
    syncableForms: ['confined', 'unbound'],
    pokedex: `It gathers things it likes and pushes them through its loop to teleport them to a secret place.`,
    hp: 80, attack: 110, defense: 60, spAttack: 150, spDefense: 130, speed: 70,
    move: ['Hyperspace Hole', 'Shadow Ball'],
    moveTMs: [
    'Hyper Beam', 'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Dream Eater', 
    'Snore', 'Thunderbolt', 'Shadow Ball', 'Focus Punch', 'Shock Wave', 
    'Facade', 'Charge Beam', 'Dual Chop', 'Giga Impact', 'Dark Pulse', 
    'Secret Power', 'Protect', 'Swagger', 'Thunder Wave', 'Calm Mind', 
    'Sunny Day', 'Rain Dance', 'Knock Off', 'Nasty Plot', 'Reflect', 
    'Light Screen', 'Safeguard', 'Embargo', 'Trick Room', 'Substitute', 
    'Power Split', 'Guard Split', 'Wonder Room', 'Magic Room', 'Telekinesis', 
    'Confide', 
  ]

  }),
  'potw-720-confined': ensurePkmnBuilder({
    species: 'Hoopa', type1: 'Psychic', type2: 'Ghost',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'MYTHICAL',
    pokedex: `It gathers things it likes and pushes them through its loop to teleport them to a secret place.`,
    hp: 80, attack: 110, defense: 60, spAttack: 150, spDefense: 130, speed: 70,
    move: ['Hyperspace Hole', 'Shadow Ball'],
    moveTMs: [
    'Hyper Beam', 'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Dream Eater', 
    'Snore', 'Thunderbolt', 'Shadow Ball', 'Focus Punch', 'Shock Wave', 
    'Facade', 'Charge Beam', 'Dual Chop', 'Giga Impact', 'Dark Pulse', 
    'Secret Power', 'Protect', 'Swagger', 'Thunder Wave', 'Calm Mind', 
    'Sunny Day', 'Rain Dance', 'Knock Off', 'Nasty Plot', 'Reflect', 
    'Light Screen', 'Safeguard', 'Embargo', 'Trick Room', 'Substitute', 
    'Power Split', 'Guard Split', 'Wonder Room', 'Magic Room', 'Telekinesis', 
    'Confide', 
  ]

  }),
  'potw-720-unbound': ensurePkmnBuilder({
    species: 'Hoopa', type1: 'Psychic', type2: 'Dark',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'MYTHICAL',
    pokedex: `It gathers things it likes and pushes them through its loop to teleport them to a secret place.`,
    hp: 80, attack: 160, defense: 60, spAttack: 170, spDefense: 130, speed: 80,
    move: ['Hyperspace Hole', 'Hyperspace Fury'],
    moveTMs: [
    'Hyper Beam', 'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Dream Eater', 
    'Snore', 'Thunderbolt', 'Shadow Ball', 'Focus Punch', 'Shock Wave', 
    'Facade', 'Charge Beam', 'Dual Chop', 'Giga Impact', 'Dark Pulse', 
    'Secret Power', 'Protect', 'Swagger', 'Thunder Wave', 'Calm Mind', 
    'Sunny Day', 'Rain Dance', 'Knock Off', 'Nasty Plot', 'Reflect', 
    'Light Screen', 'Safeguard', 'Embargo', 'Trick Room', 'Substitute', 
    'Power Split', 'Guard Split', 'Wonder Room', 'Magic Room', 'Telekinesis', 
    'Confide', 
  ]

  }),
  'potw-721': ensurePkmnBuilder({
    species: 'Volcanion', type1: 'Fire', type2: 'Water',
    tiers: ['Traditional', 'Kalos Cup'], shiny: 'FALSE', release: 'ultraball', rarity: 'MYTHICAL',
    pokedex: `It expels its internal steam from the arms on its back. It has enough power to blow away a mountain.`,
    hp: 80, attack: 110, defense: 120, spAttack: 130, spDefense: 90, speed: 70,
    move: ['Overheat', 'Steam Eruption'],
    moveTMs: [
    'Hyper Beam', 'Solar Beam', 'Snore', 'Fire Blast', 'Earthquake', 
    'Overheat', 'Facade', 'Water Pulse', 'Rock Slide', 'Stone Edge', 
    'Flash Cannon', 'Sludge Wave', 'Bulldoze', 'Giga Impact', 'Secret Power', 
    'Superpower', 'Weather Ball', 'Protect', 'Swagger', 'Will-O-Wisp', 
    'Defog', 'Sandstorm', 'Sunny Day', 'Haze', 'Substitute', 
    'Mist', 'Confide', 
  ]

  }),
}
