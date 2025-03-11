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

export const PwtBattles: TPwtBattle = {
  Brock: {
    allPokemon: [{
      species: Pokemon(P.Graveler),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Golem),
      heldItem: 'darkgem',
    }, {
      species: Pokemon(P.Onix),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Rhyhorn),
    }, {
      species: Pokemon(P.Omastar),
      heldItem: 'rindo',
    }, {
      species: Pokemon(P.Kabutops),
      heldItem: 'liechi',
    },{
      species: Pokemon(P.Relicanth),
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Rampardos),
      heldItem: 'rockyhelmet',
    }, {
      species: Pokemon(P.Aerodactyl),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Tyranitar),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Rhyperior),
      heldItem: 'expertbelt',
    }, {
      species: Pokemon(P.Steelix),
      heldItem: 'steelixite',
    }, {
      species: Pokemon(P.Forretress),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Marshtomp),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Croagunk),
      heldItem: 'poisonbarb',
    }, {
      species: Pokemon(P.Crobat),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Sudowoodo),
      heldItem: 'hardstone',
    }, {
      species: Pokemon(P.Comfey),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Ninetales),
      heldItem: 'charcoal',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BROCK', 'PKGR_BROCK_GOLD'),
      item: ['hardstone', 'tm-Bide']
    }
  },
  Misty: {
    allPokemon: [{
      species: Pokemon(P.Starmie),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Golduck),
      heldItem: 'watergem',
    }, {
      species: Pokemon(P.Quagsire),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Lapras),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Lanturn),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Floatzel),
    }, {
      species: Pokemon(P.Milotic),
    }, {
      species: Pokemon(P.Seaking),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Slowbro),
      heldItem: 'apicot',
    }, {
      species: Pokemon(P.Blastoise),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Jellicent),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Swanna),
      heldItem: 'wacan',
    }, {
      species: Pokemon(P.Carracosta),
      heldItem: 'chople',
    }, {
      species: Pokemon(P.Dewgong),
    }, {
      species: Pokemon(P.Vaporeon),
    }, {
      species: Pokemon(P.Politoed),
    }, {
      species: Pokemon(P.Gyarados),
      heldItem: 'gyaradosite',
    }, {
      species: Pokemon(P.Azumarill),
    }, {
      species: Pokemon(P.Clawitzer),
    }, {
      species: Pokemon(P.Seadra),
      heldItem: 'eviolite'
    }, {
      species: Pokemon(P.Corsola),
    }, {
      species: Pokemon(P.Luvdisc),
    }, {
      species: Pokemon(P.Togekiss),
    }],
    prizes: {
      pokegearId: gold10P('PKGR_MISTY', 'PKGR_MISTY_GOLD'),
      item: ['mysticwater', 'tm-Bubble Beam']
    }
  },
  'Lt. Surge': {
    allPokemon: [{
      species: Pokemon(P.Raichu, { variant: 1 }),
      heldItem: 'electricgem',
    }, {
      species: Pokemon(P.Electrode),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Magneton),
      heldItem: 'magnet',
    }, {
      species: Pokemon(P.Electabuzz),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Manectric),
      heldItem: 'pinap',
    }, {
      species: Pokemon(P.Magnezone),
      heldItem: 'airballoon',
    }, {
      species: Pokemon(P.Pachirisu),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Electivire),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Jolteon),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Ampharos),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Lanturn),
      heldItem: 'widelens',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_SURGE', 'PKGR_SURGE_GOLD'),
      item: ['magnet', 'tm-Thunderbolt'],
    }
  },
  'Erika': {
    allPokemon: [{
      species: Pokemon(P.Victreebel),
      heldItem: 'kelpsy',
    }, {
      species: Pokemon(P.Tangela),
      heldItem: 'lum',
    }, {
      species: Pokemon(P.Vileplume),
      heldItem: 'grassgem',
    }, {
      species: Pokemon(P.Shiftry),
    }, {
      species: Pokemon(P.Jumpluff),
    }, {
      species: Pokemon(P.Bellossom),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Tangrowth),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Roserade),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Venusaur),
      heldItem: 'sitrus'
    }, {
      species: Pokemon(P.Exeggutor),
      heldItem: 'tanga',
    }, {
      species: Pokemon(P.Cradily),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Abomasnow),
      heldItem: 'focusband',
    }, {
      species: Pokemon(P.Whimsicott),
      heldItem: 'mentalherb',
    }, {
      species: Pokemon(P.Lilligant),
      heldItem: 'occa',
    }, {
      species: Pokemon(P.Parasect),
      heldItem: 'miracleseed',
    }, {
      species: Pokemon(P.Leafeon), // From anime
    }, {
      species: Pokemon(P.Comfey), // From Masters EX
    }],
    prizes: {
      pokegearId: gold10P('PKGR_ERIKA', 'PKGR_ERIKA_GOLD'),
      item: ['miracleseed', 'tm-Mega Drain']
    }
  },
  'Sabrina': {
    allPokemon: [{
      species: Pokemon(P.Kadabra),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Mr_Mime),
      heldItem: 'kasib',
    }, {
      species: Pokemon(P.Venomoth),
    }, {
      species: Pokemon(P.Alakazam),
      heldItem: 'twistedspoon',
    }, {
      species: Pokemon(P.Espeon),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Mr_Mime),
    }, {
      species: Pokemon(P.Jynx),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Wobbuffet),
    }, {
      species: Pokemon(P.Gallade),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Hypno),
      heldItem: 'sitrus',
    }, {
      species: Pokemon(P.Slowking),
      heldItem: 'ganlon',
    }, {
      species: Pokemon(P.Metagross),
      heldItem: 'expertbelt'
    }, {
      species: Pokemon(P.Exeggutor),
      heldItem: 'tanga',
    }, {
      species: Pokemon(P.Sigilyph),
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Slowbro),
    }, {
      species: Pokemon(P.Swoobat),
    }, {
      species: Pokemon(P.Haunter),
      heldItem: 'eviolite',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_SABRINA', 'PKGR_SABRINA_GOLD'),
      item: ['twistedspoon', 'tm-Psywave']
    }
  },
  'Koga': {
    allPokemon: [{
      species: Pokemon(P.Venomoth),
    }, {
      species: Pokemon(P.Golbat),
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Marowak), // via anime
      heldItem: 'thickclub',
    }, {
      species: Pokemon(P.Voltorb), // via anime
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Ditto), // via tcg
      heldItem: 'silverpowder',
    }, {
      species: Pokemon(P.Muk),
      heldItem: 'blacksludge',
    }, {
      species: Pokemon(P.Weezing),
    }, {
      species: Pokemon(P.Ariados),
    }, {
      species: Pokemon(P.Forretress),
    }, {
      species: Pokemon(P.Crobat),
      heldItem: 'sitrus'
    }, {
      species: Pokemon(P.Skuntank),
    }, {
      species: Pokemon(P.Toxicroak),
    }, {
      species: Pokemon(P.Swalot),
      heldItem: 'leftovers',
    }, {
      species: Pokemon(P.Tentacruel),
    }, {
      species: Pokemon(P.Rhydon), // Adventures
      heldItem: 'rockgem',
    }, {
      species: Pokemon(P.Arbok), // Adventures
      heldItem: 'poisongem',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_KOGA', 'PKGR_KOGA_GOLD'),
      item: ['poisonbarb', 'tm-Sludge']
    }
  },
  'Blaine': {
    allPokemon: [{
      species: Pokemon(P.Rapidash),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Arcanine),
      heldItem: 'liechi',
    }, {
      species: Pokemon(P.Magcargo),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Magmar),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Torkoal)
    }, {
      species: Pokemon(P.Camerupt),
    }, {
      species: Pokemon(P.Houndoom),
    }, {
      species: Pokemon(P.Magmortar),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Charizard),
      heldItem: 'dragongem',
    }, {
      species: Pokemon(P.Flareon),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Ninetales),
      heldItem: 'charti',
    }, {
      species: Pokemon(P.Rotom, {form:'heat'}),
      heldItem: 'flameorb',
    }, {
      species: Pokemon(P.Rhydon), // Anime
      heldItem: 'eviolite',
    }, {
      species: Pokemon(P.Entei), // ADventures
      heldItem: 'charcoal',
    }, {
      species: Pokemon(P.Kangaskhan), // TCG
      heldItem: 'choiceband',
    }],
    prizes: {
      pokegearId: gold10P('PKGR_BLAINE', 'PKGR_BLAINE_GOLD'),
      item: ['charcoal', 'tm-Fire Blast']
    }
  },
  'Giovanni': {
    allPokemon: [{
      species: Pokemon(P.Kangaskhan),
      heldItem: 'kangaskhanite',
    }, {
      species: Pokemon(P.Persian),
      heldItem: 'amuletcoin'
    }, {
      species: Pokemon(P.Nidoqueen),
      heldItem: 'passho',
    }, {
      species: Pokemon(P.Nidoking),
      heldItem: 'shuca',
    }, {
      species: Pokemon(P.Dugtrio),
      // heldItem: 'smoothrock',
      heldItem: 'lifeorb',
    }, {
      species: Pokemon(P.Rhydon),
    }, {
      species: Pokemon(P.Honchkrow),
    }, {
      species: Pokemon(P.Rhyperior),
      heldItem: 'liechi'
    }, {
      species: Pokemon(P.Golem),
      heldItem: 'rindo'
    }, {
      species: Pokemon(P.Marowak),
      heldItem: 'yache',
    }, {
      species: Pokemon(P.Sandslash),
      heldItem: 'salac',
    }, {
      species: Pokemon(P.Garchomp),
      heldItem: 'choicescarf',
    }, {
      species: Pokemon(P.Gliscor),
      heldItem: 'flyinggem',
    }, {
      species: Pokemon(P.Krookodile),
      heldItem: 'expertbelt'
    }, {
      species: Pokemon(P.Hippowdon),
      heldItem: 'quickclaw',
    }, {
      species: Pokemon(P.Mewtwo),
      heldItem: 'mewtwoitex',
    }, {
      species: Pokemon(P.Mewtwo),
      heldItem: 'mewtwoitey'
    }, {
      species: Pokemon(P.Exeggutor),
      heldItem: 'petaya',
    }, {
      species: Pokemon(P.Gyarados),
      heldItem: 'wacan'
    }, {
      species: Pokemon(P.Arcanine),
      heldItem: 'whiteherb',
    }, {
      species: Pokemon(P.Pinsir), // via TCG
      heldItem: 'buggem',
    }, {
      species: Pokemon(P.Weezing), // via TCG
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
  'He goes somewhere at night, but nobody knows where.')

