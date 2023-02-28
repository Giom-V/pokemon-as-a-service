import { ensurePkmnBuilder } from './types'

export const paldeaBuilder = {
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
    levelTo: 'potw-020-alolan', levelAt: 20,
    pokedex: `With its incisors, it gnaws through doors and infiltrates people’s homes. Then, with a twitch of its whiskers, it steals whatever food it finds.`,
    hp: 30, attack: 56, defense: 35, spAttack: 25, spDefense: 35, speed: 72,
    move: ['Make It Rain'],
    moveTMs: [],
  }),
}
