// Initialize Firebase
const admin = require('firebase-admin');
admin.initializeApp();

import test from 'ava'
import { Pokemon } from '../badge2';
import { Requirements, requirePokemon, requireType } from '../legendary-quests';
import { Globe } from '../locations-list';
import * as P from '../type-pokemon'

test('requirePokemon', t => {
  const r: Requirements = {
    battleStadiumRecord: [0, 0, 0, 0],
    berryGrown: 0,
    currentBadges: [
      P.Bulbasaur,
      P.Castform_Rainy,
      Pokemon(P.Shellos, {form: 'eastsea'}),
      Pokemon(P.Wormadam, {form: 'plant', gender: 'female', shiny: true}),
      Pokemon(P.Wormadam, {form: 'sandy', gender: 'female', var: 2}),
      Pokemon(P.Wormadam, {form: 'trash'}),
    ],
    hiddenItemsFound: [],
    id: '',
    items: {},
    location: Globe['US-MTV'],
    raidRecord: [0, 0, 0, 0],
    researchCompleted: 0,
    userJoinedDate: -1,
    totalTrades: 5+10,
    pokedex: {
      kanto: 1, johto: 1, hoenn: 1, sinnoh: 1, unova: 1,
    },
    eggsLaid: 0,
    moveTutors: 0,
  }
  t.true(requirePokemon(P.Bulbasaur)(r))
  t.true(requirePokemon(P.Shellos)(r))
  t.true(requirePokemon(P.Castform)(r))
  t.true(requirePokemon(P.Castform_Rainy)(r))
  t.true(requirePokemon([P.Wormadam_Plant, P.Wormadam_Sandy, P.Wormadam_Trash])(r))
  t.true(requireType('Bug', 3)(r))
  
  t.false(requirePokemon([P.Bulbasaur, P.Caterpie])(r))
  t.false(requirePokemon(P.Castform_Snowy)(r))
  t.false(requireType('Bug', 100)(r))

})
