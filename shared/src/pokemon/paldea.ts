import { ensurePkmnBuilder } from './types'

export const paldeaBuilder = {
  'potw-906': ensurePkmnBuilder({
    species: 'Sprigatito', type1: 'Grass', 
    tiers: [/* 'SV Cup', 'SV DLC Cup' */], shiny: 'FALSE',
    weight: 4.1,
    eggBase: 'potw-906', eggGroup: ['Field'], eggCycles: 10,
    levelAt: 16, levelTo: 'potw-906', // FIXME
    pokedex: `Its fluffy fur is similar in composition to plants. This Pokémon frequently washes its face to keep it from drying out.`,
    hp: 40, attack: 61, defense: 54, spAttack: 45, spDefense: 45, speed: 65,
    move: ['Leafage'],
    moveTMs: []
  }),
  'potw-999': ensurePkmnBuilder({
    species: 'Gimmighoul', type1: 'Ghost',
    shiny: 'FALSE', weight: 3.8,
    eggCycles: 40,
    pokedex: `With its incisors, it gnaws through doors and infiltrates people’s homes. Then, with a twitch of its whiskers, it steals whatever food it finds.`,
    hp: 30, attack: 56, defense: 35, spAttack: 25, spDefense: 35, speed: 72,
    move: ['Astonish'],
    moveTMs: [],
  }),
  'potw-1000': ensurePkmnBuilder({
    species: 'Gholdengo', type1: 'Ghost', type2: 'Steel',
    shiny: 'FALSE', weight: 3.8,
    eggCycles: 40,
    pokedex: `With its incisors, it gnaws through doors and infiltrates people’s homes. Then, with a twitch of its whiskers, it steals whatever food it finds.`,
    hp: 30, attack: 56, defense: 35, spAttack: 25, spDefense: 35, speed: 72,
    move: ['Make It Rain'],
    moveTMs: [],
  }),
  'potw-1099': ensurePkmnBuilder({
    species: 'Dripplin', type1: 'Grass', type2: 'Dragon',
    shiny: 'SYNCABLE', weight: 999, eggCycles: 40,
    pokedex: `Supersweet Syrup`,
    hp: 1, attack: 1, defense: 1, spAttack: 1, spDefense: 1, speed: 1,
    move: ['Grav Apple'],
    moveTMs: [],
  }),
}
