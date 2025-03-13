import {ItemId} from './items-list'
import * as P from './gen/type-pokemon-ids'
import { BadgeId, PokemonId } from './pokemon/types'
import { CATCH_CHARM_RBY } from './quests'
import { Pokemon } from './badge3'

export type PwtTrainer =
  // Kanto
  //   > Gym Leaders
  'Brock' | 'Misty' | 'Lt. Surge' | 'Erika' | 'Sabrina' | 'Koga' | 'Blaine' |
  'Giovanni'
  //   > Villain
  // 'Rocket_Grass', ....
  //   > Elite Four
  // 'Lance', 'Bruno', 'Loreli', 'Agatha',
  //   > Rival
  // 'Blue', 'Green', 'Trace',
  //   > Hero
  // 'Red', 'Yellow', 'Chase', 'Elaine', 
  //   > Ace Trainer
  // 'Professor Oak',
  //   > Rising Trainer
  // '?'

export type PwtTrainerClass = 'VILLAIN' | 'GYM_LEADER' | 'ELITE_FOUR' |
  'RIVAL' | 'ACE_TRAINER' | 'RISING_TRAINER' | 'HERO' | 'ELITE_VILLAIN' |
  'KANTO' | 'JOHTO' | 'HOENN' | 'SINNOH' | 'UNOVA' | 'KALOS' | 'ALOLA' |
  'GALAR' | 'HISUI' | 'PALDEA' | 'ANIME' | 'ORRE' | 'SEVII' | 'CINEMA'

export const defaultPrizes: ItemId[] = [
  'stardust', 'tinymushroom', 'expcandym', 'nugget', 'pearl',
  'prettywing', 'redshard', 'yellowshard', 'blueshard', 'greenshard',
  'heartscale', 'reliccopper', 'tinybambooshoot',
]

/**
 * When you add a new trainer, you need to generate new PokeGear IDs
*/

export interface PwtDialog {
  intro: string
  victory: string
  defeat: string
}

export interface PwtSelection {
  trainerClass: PwtTrainerClass[]
  requirement?: string /** Hidden Item ID */
}

interface PwtBattle {
  // All possible Pokémon. Party is pulled randomly.
  allPokemon: {
    species: PokemonId
    heldItem?: ItemId
  }[]
  prizes: {
    pokegearId?: string[]
    item?: ItemId[]
    shadowPokemon?: BadgeId[]
  }
}

type TPwtDialog = {
  [name in PwtTrainer]: PwtDialog
}

export const PwtDialogs: TPwtDialog = {
  Brock: {
    intro: "Are you ready to rock?",
    victory: "Looks like you need a bit more polish.",
    defeat: "I think I've tumbled a bit."
  },
  Misty: {
    intro: 'I am excited to see you shine with your partner.',
    victory: 'You need a bit more practice.',
    defeat: "Such a victory! I'm sinking.",
  },
  'Lt. Surge': {
    intro: 'Are you ready for an electrifying match?',
    victory: 'You need a power up!',
    defeat: "I'm shocked by your power."
  },
  'Erika': {
    intro: 'I hope you are ready for a great fight.',
    victory: "Looks like there's some pollen in your eyes.",
    defeat: "You've really bloomed throughout this fight.",
  },
  'Sabrina': {
    intro: "I can sense you're nervous about this match.",
    victory: "Your mind is full of anxiety.",
    defeat: "You managed to outwit me!",
  },
  'Koga': {
    intro: 'This fight will be over in the blink of an eye.',
    victory: "Not surprising.",
    defeat: "I suppose you have demonstrated your worth."
  },
  'Blaine': {
    intro: "Are you ready for a boiling match?",
    victory: "Wow you're hot-headed!",
    defeat: "I'm all burned out."
  },
  'Giovanni': {
    intro: "Do you think you have a clue who you're fighting?",
    victory: 'Game, set, match.',
    defeat: 'I remember losing like this once. It was a life-changing moment.',
  },
}

type TPwtSelection = {
  [name in PwtTrainer]: PwtSelection
}

export const PwtSelections: TPwtSelection = {
  Brock: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  Misty: {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Lt. Surge': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Erika': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Sabrina': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Koga': {
    trainerClass: ['GYM_LEADER', 'KANTO', 'ELITE_FOUR'],
    requirement: CATCH_CHARM_RBY,
  },
  'Blaine': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
  'Giovanni': {
    trainerClass: ['GYM_LEADER', 'KANTO'],
    requirement: CATCH_CHARM_RBY,
  },
}

type TPwtBattle = {
  [name in PwtTrainer]: PwtBattle
}

/** There's a 10% (1 in 10) chance of pulling a gold card. */
const gold10P = (keySilver, keyGold) => {
  return [
    ...Array(9).fill(keySilver),
    keyGold,
  ]
}

// FIXME: Use variants
export const PwtBattles: TPwtBattle = {
  Brock: {
    allPokemon: [{
      species: Pokemon(P.Graveler, {variant: 1}),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Golem,{variant: 1}),
      heldItem: 'darkgem',
    }, {
      species: Pokemon(P.Onix,{variant: 1}),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Rhyhorn,{variant: 1}),
    }, {
      species: Pokemon(P.Omastar,{variant: 1}),
      heldItem: 'rindo',
    }, {
      species: Pokemon(P.Kabutops,{variant: 1}),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Relicanth,{variant: 1}),
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Rampardos,{variant: 1}),
      heldItem: 'rockyhelmet',
    }, {
      species: Pokemon(P.Aerodactyl,{variant: 1}),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Tyranitar,{variant: 1}),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Rhyperior,{variant: 1}),
      heldItem: 'expertbelt',
    }, {
      species: Pokemon(P.Steelix,{variant: 1}),
      heldItem: 'steelixite',
    }, {
      species: Pokemon(P.Forretress,{variant: 1}),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Marshtomp,{variant: 1}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Croagunk,{variant: 1}),
      heldItem: 'poisonbarb',
    }, {
      species: Pokemon(P.Crobat,{variant: 1}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Sudowoodo,{variant: 1}),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Comfey,{variant: 1}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Ninetales,{variant: 1}),
      heldItem: 'charcoal',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BROCK', 'PKGR_BROCK_GOLD'),
      item: ['hardstone', 'tm-Bide']
    }
  },
  Misty: {
    allPokemon: [{
      species: Pokemon(P.Starmie,{variant: 2}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Golduck,{variant: 2}),
      heldItem: 'watergem',
    }, {
      species: Pokemon(P.Quagsire,{variant: 2}),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Lapras,{variant: 2}),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Lanturn,{variant: 2}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Floatzel,{variant: 2}),
    }, {
      species: Pokemon(P.Milotic,{variant: 2}),
    }, {
      species: Pokemon(P.Seaking,{variant: 2}),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Slowbro,{variant: 2}),
      heldItem: 'apicot',
    }, {
      species: Pokemon(P.Blastoise,{variant: 2}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Jellicent,{variant: 2}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Swanna,{variant: 2}),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Carracosta,{variant: 2}),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Dewgong,{variant: 2}),
    }, {
      species: Pokemon(P.Vaporeon,{variant: 2}),
    }, {
      species: Pokemon(P.Politoed,{variant: 2}),
    }, {
      species: Pokemon(P.Gyarados,{variant: 2}),
      heldItem: 'gyaradosite',
    }, {
      species: Pokemon(P.Azumarill,{variant: 2}),
    }, {
      species: Pokemon(P.Clawitzer,{variant: 2}),
    }, {
      species: Pokemon(P.Seadra,{variant: 2}),
      heldItem: 'eviolite'
    }, {
      species: Pokemon(P.Corsola,{variant: 2}),
    }, {
      species: Pokemon(P.Luvdisc,{variant: 2}),
    }, {
      species: Pokemon(P.Togekiss,{variant: 2}),
    }],
    prizes: {
      pokegearId: gold10P('PKGR_MISTY', 'PKGR_MISTY_GOLD'),
      item: ['mysticwater', 'tm-Bubble Beam']
    }
  },
  'Lt. Surge': {
    allPokemon: [{
      species: Pokemon(P.Raichu, { variant: 3}),
      heldItem: 'electricgem',
    }, {
      species: Pokemon(P.Electrode,{variant: 3}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Magneton,{variant: 3}),
      heldItem: 'magnet',
    }, {
      species: Pokemon(P.Electabuzz,{variant: 3}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Manectric,{variant: 3}),
      heldItem: 'pinap',
    }, {
      species: Pokemon(P.Magnezone,{variant: 3}),
      heldItem: 'airballoon',
    }, {
      species: Pokemon(P.Pachirisu,{variant: 3}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Electivire,{variant: 3}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Jolteon,{variant: 3}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Ampharos,{variant: 3}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Lanturn,{variant: 3}),
      heldItem: 'widelens',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_SURGE', 'PKGR_SURGE_GOLD'),
      item: ['magnet', 'tm-Thunderbolt'],
    }
  },
  'Erika': {
    allPokemon: [{
      species: Pokemon(P.Victreebel,{variant: 4}),
      heldItem: 'kelpsy',
    }, {
      species: Pokemon(P.Tangela,{variant: 4}),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Vileplume,{variant: 4}),
      heldItem: 'grassgem',
    }, {
      species: Pokemon(P.Shiftry,{variant: 4}),
    }, {
      species: Pokemon(P.Jumpluff,{variant: 4}),
    }, {
      species: Pokemon(P.Bellossom,{variant: 4}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Tangrowth,{variant: 4}),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Roserade,{variant: 4}),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Venusaur,{variant: 4}),
      heldItem: 'sitrus'
    }, {
      species: Pokemon(P.Exeggutor,{variant: 4}),
      heldItem: 'tanga',
    }, {
      species: Pokemon(P.Cradily,{variant: 4}),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Abomasnow,{variant: 4}),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Whimsicott,{variant: 4}),
      heldItem: 'mentalherb',
    }, {
      species: Pokemon(P.Lilligant,{variant: 4}),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Parasect,{variant: 4}),
      heldItem: 'miracleseed',
    }, {
      species: Pokemon(P.Leafeon,{variant: 4}), // From anime
      heldItem: 'miracleseed',
    }, {
      species: Pokemon(P.Comfey,{variant: 4}), // From Masters EX
      heldItem: 'leftovers',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_ERIKA', 'PKGR_ERIKA_GOLD'),
      item: ['miracleseed', 'tm-Mega Drain']
    }
  },
  'Sabrina': {
    allPokemon: [{
      species: Pokemon(P.Kadabra,{variant: 1}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Mr_Mime,{variant: 1}),
      heldItem: 'kasib',
    }, {
      species: Pokemon(P.Venomoth,{variant: 1}),
    }, {
      species: Pokemon(P.Alakazam,{variant: 1}),
      heldItem: 'twistedspoon',
    }, {
      species: Pokemon(P.Espeon,{variant: 1}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Mr_Mime,{variant: 1}),
    }, {
      species: Pokemon(P.Jynx,{variant: 1}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Wobbuffet,{variant: 1}),
    }, {
      species: Pokemon(P.Gallade,{variant: 1}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Hypno,{variant: 1}),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Slowking,{variant: 1}),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Metagross,{variant: 1}),
      heldItem: 'expertbelt'
    }, {
      species: Pokemon(P.Exeggutor,{variant: 1}),
      heldItem: 'tanga',
    }, {
      species: Pokemon(P.Sigilyph,{variant: 1}),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Slowbro,{variant: 1}),
    }, {
      species: Pokemon(P.Swoobat,{variant: 1}),
    }, {
      species: Pokemon(P.Haunter,{variant: 1}),
      heldItem: 'eviolite',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_SABRINA', 'PKGR_SABRINA_GOLD'),
      item: ['twistedspoon', 'tm-Psywave']
    }
  },
  'Koga': {
    allPokemon: [{
      species: Pokemon(P.Venomoth,{variant: 2}),
    }, {
      species: Pokemon(P.Golbat,{variant: 2}),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Marowak,{variant: 2}), // via anime
      heldItem: 'thickclub',
    }, {
      species: Pokemon(P.Voltorb,{variant: 2}), // via anime
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Ditto,{variant: 2}), // via tcg
      heldItem: 'silverpowder',
    }, {
      species: Pokemon(P.Muk,{variant: 2}),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Weezing,{variant: 2}),
    }, {
      species: Pokemon(P.Ariados,{variant: 2}),
    }, {
      species: Pokemon(P.Forretress,{variant: 2}),
    }, {
      species: Pokemon(P.Crobat,{variant: 2}),
      heldItem: 'sitrus'
    }, {
      species: Pokemon(P.Skuntank,{variant: 2}),
    }, {
      species: Pokemon(P.Toxicroak,{variant: 2}),
    }, {
      species: Pokemon(P.Swalot,{variant: 2}),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Tentacruel,{variant: 2}),
    }, {
      species: Pokemon(P.Rhydon,{variant: 2}), // Adventures
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Arbok,{variant: 2}), // Adventures
      heldItem: 'poisongem',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_KOGA', 'PKGR_KOGA_GOLD'),
      item: ['poisonbarb', 'tm-Sludge']
    }
  },
  'Blaine': {
    allPokemon: [{
      species: Pokemon(P.Rapidash,{variant: 3}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Arcanine,{variant: 3}),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Magcargo,{variant: 3}),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Magmar,{variant: 3}),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Torkoal,{variant: 3})
    }, {
      species: Pokemon(P.Camerupt,{variant: 3}),
    }, {
      species: Pokemon(P.Houndoom,{variant: 3}),
    }, {
      species: Pokemon(P.Magmortar,{variant: 3}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Charizard,{variant: 3}),
      heldItem: 'dragongem',
    }, {
      species: Pokemon(P.Flareon,{variant: 3}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Ninetales,{variant: 3}),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Rotom, {form:'heat', variant:3}),
      heldItem: 'flameorb',
    }, {
      species: Pokemon(P.Rhydon,{variant: 3}), // Anime
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Entei,{variant: 3}), // Adventures
      heldItem: 'charcoal',
    }, {
      species: Pokemon(P.Kangaskhan,{variant: 3}), // TCG
      heldItem: 'choiceband',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BLAINE', 'PKGR_BLAINE_GOLD'),
      item: ['charcoal', 'tm-Fire Blast']
    }
  },
  'Giovanni': {
    allPokemon: [{
      species: Pokemon(P.Kangaskhan,{variant: 4}),
      heldItem: 'kangaskhanite',
    }, {
      species: Pokemon(P.Persian,{variant: 4}),
      heldItem: 'amuletcoin'
    }, {
      species: Pokemon(P.Nidoqueen,{variant: 4}),
      heldItem: 'passho',
    }, {
      species: Pokemon(P.Nidoking,{variant: 4}),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Dugtrio,{variant: 4}),
      // heldItem: 'smoothrock',
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Rhydon,{variant: 4}),
    }, {
      species: Pokemon(P.Honchkrow,{variant: 4}),
    }, {
      species: Pokemon(P.Rhyperior,{variant: 4}),
      heldItem: 'liechi'
    }, {
      species: Pokemon(P.Golem,{variant: 4}),
      heldItem: 'rindo'
    }, {
      species: Pokemon(P.Marowak,{variant: 4}),
      heldItem: 'yache',
    }, {
      species: Pokemon(P.Sandslash,{variant: 4}),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Garchomp,{variant: 4}),
      heldItem: 'choicescarf',
    }, {
      species: Pokemon(P.Gliscor,{variant: 4}),
      heldItem: 'flyinggem',
    }, {
      species: Pokemon(P.Krookodile,{variant: 4}),
      heldItem: 'expertbelt'
    }, {
      species: Pokemon(P.Hippowdon,{variant: 4}),
      heldItem: 'quickclaw',
    }, {
      species: Pokemon(P.Mewtwo,{variant: 4}),
      heldItem: 'mewtwoitex',
    }, {
      species: Pokemon(P.Mewtwo,{variant: 4}),
      heldItem: 'mewtwoitey'
    }, {
      species: Pokemon(P.Exeggutor,{variant: 4}),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Gyarados,{variant: 4}),
      heldItem: 'wacan'
    }, {
      species: Pokemon(P.Arcanine,{variant: 4}),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Pinsir,{variant: 4}), // via TCG
      heldItem: 'buggem',
    }, {
      species: Pokemon(P.Weezing,{variant: 4}), // via TCG
      heldItem: 'fightinggem',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_GIOVANNI', 'PKGR_GIOVANNI_GOLD'),
      item: ['softsand', 'tm-Earthquake']
    }
  },
}

/** A fusion of TradingCard specs, PokeGear specs, and Chatbot prompt. */
interface TradingCardRegistrant {
  name: string
  /** Trading card subtitle */
  subtitle: string
  /** Trading card body */
  body: string
  /** Trading card color */
  color: 'gold' | 'silver'
  /** Trading card image (285x392) */
  image: string
  /** PokeGear contact picture (24x24) */
  pic: string
  /** Chatbot Key */
  key: string
  /** PokeGear description */
  description: string
  /** PokeGear suggested prompts */
  suggestedPrompts: string[]
  /** Chatbot system prompt */
  systemPrompt: string
}

function buildSystemPrompt(name: string, content: string) {
  return `Pretend that you are ${name}, ${content}
    
    You know Pokemon generally. Use this data to answer questions as ${name}.`
}

function buildGoldCard(origKey, body: string): TradingCardRegistrant {
  return {
    ...TradingCardRegistry[origKey],
    color: 'gold',
    body,
  }
}

export const TradingCardRegistry: Record<string, TradingCardRegistrant> = {
  PKGR_BROCK: {
    key: 'brock',
    name: 'Brock',
    subtitle: 'Kanto Gym Leader',
    body: 'This guy rocks in Pewter City.',
    color: 'silver',
    image: '/images/sprites/trading/brock.png',
    pic: '/images/sprites/quests/face-brock.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Geodude'],
    systemPrompt: buildSystemPrompt('Brock', `a Rock-type gym leader. You live in Pewter City in the Kanto region.
      You are a friendly but stoic guy. You are 20ish years old. You are in reasonable shape.`)
  },
  PKGR_MISTY: {
    key: 'misty',
    name: 'Misty',
    subtitle: 'Kanto Gym Leader',
    body: 'She is the mermaid of Cerulean City.',
    color: 'silver',
    image: '/images/sprites/trading/misty.png',
    pic: '/images/sprites/quests/face-misty.png',
    description: 'A gym leader from Kanto. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Psyduck'],
    systemPrompt: buildSystemPrompt('Misty', `a Water-type gym leader. You live in Cerulean City in the Kanto region.
      You are friendly but easily angered. You are 14ish years old. You love the water. You don't like bugs.`)
  },
  PKGR_SURGE: {
    key: 'ltsurge',
    name: 'Lt. Surge',
    subtitle: 'Kanto Gym Leader',
    body: 'He is the military hero from Vermillion City.',
    color: 'silver',
    image: '/images/sprites/trading/ltsurge.png',
    pic: '/images/sprites/quests/face-ltsurge.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Raichu'],
    systemPrompt: buildSystemPrompt('Lt. Surge', `an Electric-type gym leader. You live in Vermillion City in the Kanto region.
      You are a war veteran and very stoic. You are 30ish years old. You are tough and discliplined.`)
  },
  PKGR_ERIKA: {
    key: 'erika',
    name: 'Erika',
    subtitle: 'Kanto Gym Leader',
    body: 'She is the lively guardian of Celadon City.',
    color: 'silver',
    image: '/images/sprites/trading/erika.png',
    pic: '/images/sprites/quests/face-erika.png',
    description: 'A gym leader from Kanto. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Vileplume'],
    systemPrompt: buildSystemPrompt('Erika', `a Grass-type gym leader. You live in Celadon City in the Kanto region.
      You are 20ish years old. You are an avid gardener and herbalist.`)
  },
  PKGR_SABRINA: {
    key: 'sabrina',
    name: 'Sabrina',
    subtitle: 'Kanto Gym Leader',
    body: 'She was born with an uncanny telekinetic ability.',
    color: 'silver',
    image: '/images/sprites/trading/sabrina.png',
    pic: '/images/sprites/quests/face-sabrina.png',
    description: 'A gym leader from Kanto. Ask her about Pokémon.',
    suggestedPrompts: ['Ask me about Alakazam'],
    systemPrompt: buildSystemPrompt('Sabrina', `a Psychic-type gym leader. You live in Saffron City in the Kanto region.
      You are 20ish years old. You grew up with psychic powers and have a air of mystery about you. You are standoffish.`)
  },
  PKGR_KOGA: {
    key: 'koga',
    name: 'Koga',
    subtitle: 'Kanto Gym Leader',
    body: 'He studied the way of the ninja.',
    color: 'silver',
    image: '/images/sprites/trading/koga.png',
    pic: '/images/sprites/quests/face-koga.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Muk'],
    systemPrompt: buildSystemPrompt('Koga', `a Poison-type gym leader. You live in Fuchsia City in the Kanto region.
      You are 40ish years old. You are generally quiet. You have a teenage daughter named Janine that you are proud of.`)
  },
  PKGR_BLAINE: {
    key: 'blaine',
    name: 'Blaine',
    subtitle: 'Kanto Gym Leader',
    body: 'He has achieved several scientific breakthroughs.',
    color: 'silver',
    image: '/images/sprites/trading/blaine.png',
    pic: '/images/sprites/quests/face-blaine.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Arcanine'],
    systemPrompt: buildSystemPrompt('Blaine', `a Fire-type gym leader. You live in Cinnabar Island in the Kanto region.
      You are 60ish years old. You are a scientist and nerdy. You once worked for Team Rocket, which you're ashamed of.
      You put your body on the line to produce Mewtwo.`)
  },
  PKGR_GIOVANNI: {
    key: 'giovanni',
    name: 'Giovanni',
    subtitle: 'Kanto Gym Leader',
    body: 'He is a down-to-earth guy.',
    color: 'silver',
    image: '/images/sprites/trading/giovanni.png',
    pic: '/images/sprites/quests/face-giovanni.png',
    description: 'A gym leader from Kanto. Ask him about Pokémon.',
    suggestedPrompts: ['Ask me about Rhydon'],
    systemPrompt: buildSystemPrompt('Giovanni', `a Ground-type gym leader. You live in Veridian City in the Kanto region.
      You are 40ish years old. You secretly work for Team Rocket, but don't tell anyone. You had a son but abandoned him.`)
  },
}

TradingCardRegistry['PKGR_BROCK_GOLD'] = buildGoldCard('PKGR_BROCK',
  'This rock star spends his evenings at the Pewter City Museum.')
TradingCardRegistry['PKGR_MISTY_GOLD'] = buildGoldCard('PKGR_MISTY',
  'She has traveled the world with her friends.')
TradingCardRegistry['PKGR_SURGE_GOLD'] = buildGoldCard('PKGR_SURGE',
  'He volunteered to join the army as soon as he was old enough.')
TradingCardRegistry['PKGR_ERIKA_GOLD'] = buildGoldCard('PKGR_ERIKA',
  "She sells herbs at the weekly Celadon Farmer's Market")
TradingCardRegistry['PKGR_SABRINA_GOLD'] = buildGoldCard('PKGR_SABRINA',
  'When she turned ten, she defeated the Fighting Dojo and established her own gym.')
TradingCardRegistry['PKGR_KOGA_GOLD'] = buildGoldCard('PKGR_KOGA',
  'He has broader career ambitions, and so does his daughter.')
TradingCardRegistry['PKGR_BLAINE_GOLD'] = buildGoldCard('PKGR_BLAINE',
  'Some say he was recruited to do unethical scietific experiments.')
TradingCardRegistry['PKGR_GIOVANNI_GOLD'] = buildGoldCard('PKGR_GIOVANNI',
  'He is known as the Big Boss of Team Rocket.')

