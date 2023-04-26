// Usage:
// npm run-script script raid-sim
//   run default doTeamSearch.
// npm run-script script raid-sim <boss> <rating> <forecast> <terrain>
//   Run a specific doTeamSearch. For example:
//   npm run-script script raid-sim potw-383-var1 10 Sunny Bay

// README: This is a bundle. The interesting functions are at the bottom.
// Usually you'll want to run one of: simulateTeams(<raid and team
// description>) to simulate one or more arbitrary teams (syntax example at
// the very bottom).
// doTeamSearch(<boss>, <rating>) to do an automated search for a good team.
// This can take a while.
import * as admin from 'firebase-admin'

// Initialize a dummy app, so that we can import matchup from ../functions.
admin.initializeApp({
  storageBucket: 'pokemon-of-the-week.appspot.com',
});
// Save console.log before it is overwritten by
// firebase-functions/lib/logger/compat
const consoleLog = console.log;

import {Location} from '../shared/src/locations-list';
import {BadgeId} from '../shared/src/pokemon/types';
import {Badge} from '../shared/src/badge3'
import {matchup} from '../functions/src/battle-raid'
import * as Pkmn from '../shared/src/pokemon'
import {TeamsBadge, Potw} from '../shared/src/badge2';
import * as P from '../shared/src/type-pokemon'
import {ItemId} from '../shared/src/items-list';

type Team = {
  id: string;
  item?: string;
}[];

const RESULT_PLAYER_VICTORY = 1;

function teamToLists(team: Team): [Badge[], ItemId[]]{return [
  team.map((x: {id: string;}) => Badge.fromLegacy(x.id)),
  team.map((x: {item?: string;}) => (x.item as ItemId)),
]}

async function getSuccessRate(
    team: Team, opponent: BadgeId, rating: number, location: Location,
    trials = 10000, printBattleLogs = false) {
  const [players, items] = teamToLists(team);
  let wins = 0;
  for (let i = 0; i < trials; i++) {
    if ((i & 1023) == 0) {
      await new Promise(r => setTimeout(r, 0));
      ;
    }
    const {result, msg} =
        await matchup(players, items, opponent, rating, location);
    if (result === RESULT_PLAYER_VICTORY) wins++;
    if (printBattleLogs) {
      for (const line of msg) {
        consoleLog(line);
      }
    }
  }
  return wins / trials;
}

async function simulateTeams(
    opponent: string, rating: number, teams: {id: string; item?: string;}[][],
    location: any, trials = 10000, printResult = true,
    printBattleLogs = false) {
  if (printResult) {
    consoleLog('Opponent:', `${rating}☆ ${opponent}`);
    consoleLog('Evaluating…');
  }
  var bestRate = 0;
  for (var team of teams) {
    if (printResult) {
      consoleLog('='.repeat(16));
    }
    const rate = await getSuccessRate(
        team, (opponent as BadgeId), rating, (location as Location), trials,
        printBattleLogs);
    const sortedTeam = [
      team[0],
      ...team.slice(1).sort((a, b) => a.id.localeCompare(b.id)),
    ];
    if (printResult) {
      consoleLog('Players:', sortedTeam);
      consoleLog('Success Rate:', (100 * rate).toFixed(1) + '%');
    }
    bestRate = Math.max(bestRate, rate);
  }
  return bestRate;
}

const getValidPokemon = async (rating: number) => {
  const idMap = {};
  for (const id of Object.keys(Pkmn.datastore)) {
    const legacy = new TeamsBadge(id)
    if (legacy.form && !Pkmn.datastore[id].syncableForms) {
      continue;
    }
    const idBadge = Badge.fromLegacy(id);
    idBadge.personality.shiny = false;
    idBadge.personality.gender = '';
    idMap[idBadge.toLegacyString()] = 1;
    for (const variant of [1, 2, 3, 4]) {
      idBadge.personality.variant = variant
      idMap[idBadge.toLegacyString()] = 1;
    }
  }
  return Object.keys(idMap).filter(
      id => rating != 7 ||
          Pkmn.datastore[id.slice(0, 8)]?.tiers?.includes('Tiny Cup'));
};

// A curated list of pokemon that are known to often be useful in raids,
// so we can bias the search towards them
const STRONG_POKEMON = [
  // Charm
  Potw(P.Granbull, {var : 2}),
  Potw(P.Vaporeon, {var : 2}),
  Potw(P.Jolteon, {var : 2}),
  Potw(P.Flareon, {var : 2}),
  Potw(P.Espeon, {var : 2}),
  Potw(P.Umbreon, {var : 1}),
  Potw(P.Leafeon, {var : 2}),
  Potw(P.Glaceon, {var : 2}),
  Potw(P.Wigglytuff, {var : 2}),
  Potw(P.Gardevoir, {var : 2}),
  Potw(P.Gallade, {var : 2}),
  // Feather Dance
  Potw(P.Empoleon, {var : 2}),
  // Reflect
  Potw(P.Nidoqueen, {var : 3}),
  Potw(P.Cloyster, {var : 2}),
  // Eerie Impulse
  Potw(P.Lanturn, {var : 2}),
  Potw(P.Quagsire, {var : 2}),
  Potw(P.Stunfisk, {var : 3}),
  Potw(P.Luxray, {var : 1}),
  // Snarl
  Potw(P.Umbreon, {var : 1}),
  // Light Screen
  Potw(P.Metagross, {var : 2}),
  // Taunt
  Potw(P.Hydreigon, {var : 3}),
  Potw(P.Pangoro, {var : 1}),
  Potw(P.Chatot, {var : 3}),
  // Sandstorm
  Potw(P.Regirock, {var : 1}),
  Potw(P.Registeel, {var : 1}),
  Potw(P.Tyranitar, {var : 3}),
  Potw(P.Rhyperior, {var : 2}),
  Potw(P.Pangoro, {var : 1}),
  Potw(P.Bastiodon, {var : 2}),
  // Hail
  Potw(P.Regice, {var : 1}),
  Potw(P.Articuno, {var : 3}),
  Potw(P.Milotic, {var : 2}),
  Potw(P.Walrein, {var : 2}),
  Potw(P.Aurorus, {var : 3}),
  Potw(P.Abomasnow, {var : 1}),
  // Screech
  Potw(P.Rampardos, {var : 1}),
  // Iron Defense
  Potw(P.Bastiodon, {var : 1}),
  // Aqua Ring
  Potw(P.Mantine, {var : 2}),
  Potw(P.Empoleon, {var : 3}),
  Potw(P.Palkia, {var : 1}),
  // Ingrain
  Potw(P.Abomasnow, {var : 3}),
  Potw(P.Ferrothorn, {var : 1}),
  // Sky Drop
  Potw(P.Hawlucha),
  // Dig
  Potw(P.Leafeon, {var : 1}),
  // Dive
  Potw(P.Phione),
  // Fly
  Potw(P.Pangoro),
  // Giga Drain
  Potw(P.Tentacruel, {var : 1}),
];
const DEFAULT_STRONG_POKEMON_CHANCE = 0.2;
var strongPokemonChance: number;
const randomItem = (array: string|any[]) => {
  return array[Math.floor(array.length * Math.random())];
};
const getRandomPokemon = (userPokemon: any) => {
  if (Math.random() < strongPokemonChance) {
    return randomItem(STRONG_POKEMON);
  } else {
    return randomItem(userPokemon);
  }
};
const getRandomTeam = (size: number, userPokemon: any) => {
  const item = Math.random() < 0.5 ? 'leftovers' : 'amuletcoin';
  const team: any = [];
  for (var i = 0; i < size; i++) {
    team.push({id: getRandomPokemon(userPokemon), item: item});
  }
  return team;
};
const mutateTeam = (team: string|any[], userPokemon: string[]) => {
  const index = Math.floor(Math.random() * team.length);
  const newTeam = [...team];
  newTeam[index] = {id: getRandomPokemon(userPokemon), item: team[index].item};
  return newTeam;
};

// The initial number of trials to run for each prospective team
const INITIAL_TRIAL_COUNT = 100;
// The total number of trials to run in each generation; as the number of
// trials per simulation grows, the pool of solutions generated will
// shrink
const TRIALS_PER_GENERATION = 12800;
// The number of iterations before we double the number of trials per
// simulation
const GENERATIONS_PER_STEP = 5;
const chooseParent = (numParents: number, teams: any[][]) => {
  // weight towards earlier parents
  const r = Math.random();
  return teams[Math.floor(r * r * r * numParents)][1];
};
const simulateTeamWithBoost = async (
    opponent: BadgeId, rating: number, team: any[], location: Location,
    trials: number|undefined, printResult: boolean|undefined) => {
  var result = await simulateTeams(
      opponent, rating, [team], location, trials, printResult);
  if (team[0].item === 'amuletcoin' && result > 0) {
    result += 0.001;
  }
  return result;
};
const executeGeneration = async (
    boss: BadgeId, rating: number, raidParameters: Location, trialCount: number,
    teams: any[][], userPokemon: string[]) => {
  const numChildren = TRIALS_PER_GENERATION / trialCount;
  for (var i = 0; i < numChildren; i++) {
    const child = mutateTeam(chooseParent(numChildren, teams), userPokemon);
    teams.push([
      await simulateTeamWithBoost(
          boss, rating, child, raidParameters, trialCount, false),
      child
    ]);
  }
  return teams.sort((a, b) => b[0] - a[0]).slice(0, numChildren);
};
const raidSize = (rating: number) => {
  if (rating > 6) {
    return 4;
  }
  return rating * 4;
};
// Example usage: `await doTeamSearch('potw-638-var1', 10)`
// Additional params you can pass through optionalParams:
//   `forecast`: the weather to simulate in; defaults to "Sunny"
//   `terrain`: the terrain to simulate in; defaults to "Bay"
const doTeamSearch =
    async (boss: string, rating: number, optionalParams: any = {}) => {
  const location = ({
    forecast: optionalParams.forecast || 'Sunny',
    terrain: optionalParams.terrain || 'Bay',
  } as Location);
  strongPokemonChance = rating == 7 ? 0 : DEFAULT_STRONG_POKEMON_CHANCE;
  consoleLog('Generating list of valid pokemon to use . . .');
  let userPokemon = await getValidPokemon(rating);
  const size = raidSize(rating);
  consoleLog(
      'Beginning search for a good team against T' + rating + ' ' + boss);
  let teams: any = [];
  var minLength = 2 * TRIALS_PER_GENERATION / INITIAL_TRIAL_COUNT;
  while (teams.length < minLength) {
    for (var i = 0; i < TRIALS_PER_GENERATION / INITIAL_TRIAL_COUNT; i += 1) {
      const team = getRandomTeam(size, userPokemon);
      const successRate = await simulateTeamWithBoost(
          (boss as BadgeId), rating, team, location, INITIAL_TRIAL_COUNT,
          false);
      if (successRate > 0) {
        teams.push([successRate, team]);
      }
    }
    minLength = Math.max(minLength / 2, 8);
  }
  const initialLength = teams.length;
  while (teams.length < TRIALS_PER_GENERATION / INITIAL_TRIAL_COUNT) {
    const team = mutateTeam(
        teams[Math.floor(Math.random() * initialLength)][1], userPokemon);
    const successRate = await simulateTeamWithBoost(
        (boss as BadgeId), rating, team, location, INITIAL_TRIAL_COUNT, false);
    if (successRate > 0) {
      teams.push([successRate, team]);
    }
  }
  teams.sort((a: number[], b: number[]) => b[0] - a[0]);
  if (teams.length > TRIALS_PER_GENERATION / INITIAL_TRIAL_COUNT) {
    teams = teams.slice(0, TRIALS_PER_GENERATION / INITIAL_TRIAL_COUNT);
  }
  consoleLog('Finished seeding teams; best so far is:', teams[0]);
  var trials = INITIAL_TRIAL_COUNT;
  while (trials <= TRIALS_PER_GENERATION) {
    for (var i = 0; i < GENERATIONS_PER_STEP; i++) {
      teams = await executeGeneration(
          (boss as BadgeId), rating, location, trials, teams, userPokemon);
      if (teams[0][0] >= 1.001) {
        // If we think we've found a 100% coin team, up the trials per
        // simulation immediately
        break;
      }
    }
    consoleLog(
        'Best team so far (with ' + trials + ' trials per sim):', teams[0]);
    trials *= 2;
    if (trials <= TRIALS_PER_GENERATION) {
      teams = teams.slice(0, TRIALS_PER_GENERATION / trials);
      for (const entry of teams) {
        entry[0] = await simulateTeamWithBoost(
            (boss as BadgeId), rating, entry[1], location, trials, false);
      }
    }
  }
  return teams;
}

// Disables logging from BattleFrontier and other files from functions/.
// They are very spammy!
// We can still log using consoleLog.
function disableConsoleLog() {
  console.log = () => {};
  console.debug = () => {};
  console.warn = () => {};
}

async function main() {
  disableConsoleLog();
  // Use this script to generate a simulateTeams expression for a raid you have:
  // https://paste.googleplex.com/5595651529244672
  // await simulateTeams(
  //     'potw-053-alolan-var1', 1,  // Persian Alolan v1 1☆
  //     [
  //       [
  //         {id: 'potw-197-var1', item: 'amuletcoin'},  // umbreon v1
  //         {id: 'potw-484-var1', item: 'amuletcoin'},  // palkia v1
  //         {id: 'potw-395-var2', item: 'amuletcoin'},  // empoleon v2
  //         {id: 'potw-378-var1', item: 'amuletcoin'},  // Regice v1
  //       ],
  //     ],
  //     {
  //       forecast: 'Sunny',
  //       terrain: 'Rainforest',
  //     },
  //     /*trials=*/ 10000, /*printResult=*/ true, /*printBattleLogs=*/ false);

  // The following are equivalent:
  // 'potw-383-var1'
  // Potw(P.Groudon, {var: 1})
  const boss = process.argv[2] || Potw(P.Groudon, {var : 1});
  const rating = process.argv[3] || 10;
  const forecast = process.argv[4] || 'Sunny';
  const terrain = process.argv[5] || 'Bay';
  await doTeamSearch(boss, (rating as number), {
    forecast,
    terrain,
  });
}(async () => {await main()})()
