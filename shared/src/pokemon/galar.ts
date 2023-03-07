import { ensurePkmnBuilder } from './types'

export const galarBuilder = {
  'potw-810': ensurePkmnBuilder({
    // FIXME: Everything
    species: 'Grookey', type1: 'Ghost',
    shiny: 'FALSE', weight: 3.8,
    eggCycles: 40,
    pokedex: `With its incisors, it gnaws through doors and infiltrates people’s homes. Then, with a twitch of its whiskers, it steals whatever food it finds.`,
    hp: 30, attack: 56, defense: 35, spAttack: 25, spDefense: 35, speed: 72,
    move: ['Branch Poke'],
    moveTMs: [],
  }),
}
