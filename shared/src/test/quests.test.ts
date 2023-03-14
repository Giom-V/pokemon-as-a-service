// Initialize Firebase
const admin = require('firebase-admin');
admin.initializeApp();

import test from 'ava'
import { getAllPokemon } from '../badge-inflate';
import { TeamsBadge } from '../badge2';
import { Pokemon } from '../badge3';
import { toBase64 } from '../baseconv';
import { Requirements, requirePotw, simpleRequirePotw, simpleRequirePotwArr, complexRequirePotw, requireType } from '../legendary-quests';
import { Globe } from '../locations-list';
import * as P from '../type-pokemon'
import * as I from '../type-pokemon-ids'

test('requirePokemon', t => {
  const r: Requirements = {
    battleStadiumRecord: [0, 0, 0, 0],
    berryGrown: 0,
    currentBadges: [],
    pokemon: {
      [Pokemon(I.Bulbasaur)]: 1,
      [Pokemon(I.Castform, {form: 'rainy'})]: 1,
      [Pokemon(I.Shellos, {form: 'east_sea'})]: 1,
      [Pokemon(I.Wormadam, {form: 'plant', gender: 'female', shiny: true})]: 1,
      [Pokemon(I.Wormadam, {form: 'sandy', gender: 'female', variant: 2})]: 1,
      [Pokemon(I.Wormadam, {form: 'trash'})]: 1,
    },
    hiddenItemsFound: [],
    id: '',
    items: {},
    location: Globe['US-MTV'],
    raidRecord: [0, 0, 0, 0],
    researchCompleted: 0,
    userJoinedDate: -1,
    totalTrades: 5+10,
    pokedex: {
      kanto: 1, johto: 1, hoenn: 1, sinnoh: 1, unova: 1, kalos: 1, alola: 1,
    },
    eggsLaid: 0,
    moveTutors: 0,
    friendSafari: 'ABC',
    itemsCrafted: 0,
    voyagesCompleted: 0,
    evolutions: 1,
    forms: 1,
    restorations: 1,
  }
  r.currentBadges = getAllPokemon(r)
  t.true(simpleRequirePotw(P.Bulbasaur)(r))
  const ftt = 422
  t.log('potw-422', new TeamsBadge('potw-422').id, toBase64(ftt.toString(16).toUpperCase()))
  t.log(Object.keys(r.pokemon))
  t.true(simpleRequirePotw(P.Shellos)(r))
  t.true(simpleRequirePotw(P.Castform)(r))
  t.true(complexRequirePotw(P.Castform, {form: 'rainy'})(r))
  t.true(requirePotw([P.Wormadam_Plant, P.Wormadam_Sandy, P.Wormadam_Trash])(r))
  t.true(requireType('Bug', 3)(r))
  
  t.false(requirePotw([P.Bulbasaur, P.Caterpie])(r))
  t.false(simpleRequirePotwArr([P.Castform, P.Chimecho])(r))
  t.false(complexRequirePotw(P.Castform, {form: 'snowy'})(r))
  t.false(requireType('Bug', 100)(r))
})
