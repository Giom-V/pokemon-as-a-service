import { ensurePkmnBuilder } from './types'

export const alolaBuilder = {
  'potw-019-alolan': ensurePkmnBuilder({
    species: 'Rattata', type1: 'Dark', type2: 'Normal',
    tiers: ['Tiny Cup'/*, 'Ultra Cup'*/], shiny: 'FALSE',
    eggBase: 'potw-019-alolan', eggGroup: ['Field'],
    levelTo: 'potw-020-alolan', /* Evolution has condition */
    pokedex: `With its incisors, it gnaws through doors and infiltrates people’s homes. Then, with a twitch of its whiskers, it steals whatever food it finds.`,
    hp: 30, attack: 56, defense: 35, spAttack: 25, spDefense: 35, speed: 72,
    move: ['Bite', 'Quick Attack'],
    moveTMs: [],
    novelMoves: [],
  }),
  'potw-020-alolan': ensurePkmnBuilder({
    species: 'Raticate', type1: 'Dark', type2: 'Normal',
    tiers: ['Traditional'/*, 'Ultra Cup'*/], shiny: 'FALSE',
    eggBase: 'potw-019-alolan', eggGroup: ['Field'],
    pokedex: `It forms a group of Rattata, which it assumes command of. Each group has its own territory, and disputes over food happen often.`,
    hp: 75, attack: 71, defense: 80, spAttack: 40, spDefense: 80, speed: 77,
    move: ['Crunch', 'Double-Edge'],
    moveTMs: [],
    novelMoves: [],
  }),
  'potw-026-alolan': ensurePkmnBuilder({
    species: 'Raichu', type1: 'Electric', type2: 'Psychic',
    tiers: ['Traditional'/*, 'Ultra Cup'*/], shiny: 'FALSE',
    eggBase: 'potw-025', eggGroup: ['Field', 'Fairy'],
    pokedex: `It only evolves to this form in the Alola region. According to researchers, its diet is one of the causes of this change.`,
    hp: 60, attack: 85, defense: 50, spAttack: 95, spDefense: 85, speed: 110,
    move: ['Thunderbolt', 'Psychic'],
    moveTMs: [],
    novelMoves: [],
  })
}