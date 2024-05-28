// Via src/daycare-options/generate-options.ts
import {
  compatibleEggGroup,
  daycareItems,
  getEggMoveVariation,
  ItemResponse
} from '../functions/src/day-care.utils';
import { BadgeId, PokemonForm } from '../shared/src/pokemon/types';
import {Badge, IBadge} from '../shared/src/badge';
import {datastore as pokedex, get as getPokemon} from '../shared/src/pokemon';
import {PokemonGender} from '../shared/src/pokemon/types';
import * as path from 'path';
import * as csv from 'fast-csv';
import * as fs from 'fs';
import * as mkdirp from 'mkdirp';
import { ITEMS, ItemId } from '../shared/src/items-list';
import * as daycareClub from '../shared/src/platform/breeding-club';

console.log('Do not forget to switch to Node 12 or higher.')

/** A predicate function. */
export type Predicate<T> = (value: T) => boolean;

/** Negates a predicate function. */
export const not = <T>(predicate: Predicate<T>) => (value: T) => !predicate(value);

/** Ands together multiple predicate functions. */
export const and = <T>(...predicates: Predicate<T>[]) => (value: T) =>
    predicates.every(predicate => predicate(value));

/** Ors together multiple predicate functions. */
export const or = <T>(...predicates: Predicate<T>[]) => (value: T) =>
    predicates.some(predicate => predicate(value));

/** Variations of a badge. */
type BadgeVariations = {
  ids: number[],
  forms: PokemonForm[],
  genders: PokemonGender[],
  variants: (number | undefined)[],
  shininess: boolean[]
};

/** A pool of compatible parents and the children they produce. */
export type Pool = {
  parents: Set<string>;
  children: Set<string>;
};

export type BreedingTable = Map<string, Map<string, Map<ItemId | null, IBadge[]>>>;

/** The result of breeding a mother and father to get some children. */
export type BreedingPair = {mother: string, father: string, children: IBadge[]};

/** An item used in breeding. */
type BreedingItem = {item: ItemId, result: Partial<ItemResponse>};

/** Enumerates all combinations of the given variations applied to the given badge. */
export const enumerateBadges = (badge: IBadge, variations: Partial<BadgeVariations>) => {
  const {ids, forms, genders, variants, shininess} = {
    ids: [badge.id],
    forms: [badge.form],
    genders: [badge.gender],
    variants: [badge.variant],
    shininess: [badge.shiny],
    ...variations
  };
  return ids.flatMap(
      id => forms.flatMap(
          form => genders.flatMap(
              gender => variants.flatMap(
                  variant => shininess.flatMap(
                      shiny => ({...badge, id, form, gender, variant, shiny}))))));
};

/** Gets a list of all Pokemon IDs to use as parents in breeding. */
export const getAllParentIds = () => [...Object.entries(pokedex)].flatMap(([id, data]) => {
  // The undiscovered group can't breed with anything, so eliminate them from consideration.
  if (data.eggGroup?.includes('Undiscovered')) return [];

  const badge = Badge.toBadge(id);
  // Consider all forms (though I'm not sure if this affects breeding).
  const forms = data.syncableForms ?? [badge.form];
  // Consider all genders (though I'm not sure if this affects breeding).
  const genders: PokemonGender[] = data.gender ?? [badge.gender];
  // Consider all non-variant and variant parents (except var 0).
  const variants = [undefined, ...(data.novelMoves ?? []).map((_, i) => i).slice(1)];
  // Enumerate all combinations of form, gender, and variant.
  return enumerateBadges(badge, {...forms, genders, variants}).map(badge => Badge.toString(badge));
});

/** Gets a list of items that affect the given father's breeding outcome. */
export const getBreedingItems = (fatherId: string): BreedingItem[] => Object.entries(daycareItems)
    // Check the father against all items.
    .map(([item, useOn]) => {
      // TODO(mmalerba): Figure out what's going on here.
      try {
        return ({item, result: useOn?.(fatherId as BadgeId)} as BreedingItem)
      } catch {
        return {item} as BreedingItem;
      }
    })
    // Filter out items that don't affect species.
    .filter(({result}) => result?.speciesId);

/**
 * Gets a map of item to list of all possible child badges from breeding the given parents with that
 * item.
 */
export const getPossibleChildren = (
    motherId: string,
    fatherId: string,
    items: BreedingItem[]): Map<ItemId | null, IBadge[]> => {
  const [mother, father] = [motherId, fatherId].map(getPokemon);
  const breedResult = compatibleEggGroup(mother?.eggGroup!, father?.eggGroup!);
  if (breedResult === 'INVALID') return new Map();
  const eggSpecies = [(breedResult === 'FATHER-LIKE' ? father : mother)?.eggBase ?? []].flat();
  return [...new Set(eggSpecies.flatMap(eggId => {
    // Determine the variant we'll get.
    // TODO(mmalerba): find a more accurate fix
    let variant: number | undefined;
    try {
      variant = getEggMoveVariation(motherId, fatherId)
    } catch {
      return [];
    }
    const variantBadge = {
      ...Badge.toBadge(eggId),
      variant
    };
    // Enumerate children over all items we could hold.
    return [{item: null, result: {speciesId: null}}, ...items].map(({item, result}) => {
      const eggPokemon = getPokemon(result.speciesId || eggId);
      const eggBadge = {
        ...(result.speciesId ? Badge.toBadge(result.speciesId) : variantBadge),
        form: variantBadge.form,
        variant: variantBadge.variant
      };
      // Form is randomized from among all possible forms.
      const forms = eggPokemon?.syncableForms ?? [eggBadge.form];
      // Gender is randomized from among all possible genders.
      const genders = eggPokemon?.gender ?? [eggBadge.gender];
      // Enumerate all combinations of form and gender.
      return [item, enumerateBadges(eggBadge, {...forms, genders})] as const;
    });
  }))].reduce((acc, [item, children]) => {
    if (children.length) {
      acc.set(item, [...new Set([...(acc.get(item) ?? []), ...children])]);
    }
    return acc;
  }, new Map<ItemId | null, IBadge[]>())
};

/** Gets a map of mother => father => item => possible child badges. */
export const getBreedingTable = (
    parentIds: string[],
    breedingItems: Map<string, BreedingItem[]>) => {
  return new Map(parentIds
      .map(motherId => [
        motherId,
        new Map(parentIds
            .map(fatherId => [
              fatherId,
              getPossibleChildren(motherId, fatherId, breedingItems.get(fatherId) ?? [])
            ] as const)
            // Filter out father that produce no children with this mother.
            .filter(([_, children]) => children.size))
      ] as const)
      // Filter out mothers that produce no children with any father.
      .filter(([_, fatherMap]) => fatherMap.size));
};

/**
 * Whether the given parents can be added to the same breeding pool. To be compatible for pooling,
 * we require that the pairing is productive according to the given breeding table no matter which
 * is the mother and which is the father.
 */
const canPool = (breedingTable: BreedingTable, parent1: string, parent2: string) => !!(
    // parent1 as mother is productive.
    [...breedingTable.get(parent1)?.get(parent2)?.values() ?? []].flat().length &&
    // parent2 as mother is productive.
    [...breedingTable.get(parent2)?.get(parent1)?.values() ?? []].flat().length
);

/** Gets a new pool representing the given parent added to the given pool. */
const addToPool = (breedingTable: BreedingTable, pool: Pool, parent: string) => {
  // Make a copy of the pool with the new parent.
  pool = {parents: new Set([parent, ...pool.parents]), children: new Set(pool.children)};
  // Add all of the possible child IDs generated by the new parent to the children set.
  for (const poolParent of pool.parents) {
    // Add all of the children where the new parent is the mother and all of the children where
    // the new parent is the father.
    [
      ...breedingTable.get(parent)!.get(poolParent)!.values() ?? [],
      ...breedingTable.get(poolParent)!.get(parent)!.values() ?? [],
    ].flat()
        .map(badge => Badge.toString(badge))
        .forEach(child => pool.children.add(child));
  }
  return pool;
}

/** Gets a new list of pools based on the given pools plus a new parent. */
const updatePools = (breedingTable: BreedingTable, pools: Pool[], parent: string) => {
  const matchingPools = [
    // We can always add the parent to a new empty pool.
    {parents: new Set(), children: new Set()} as Pool,
    // Check if there are any existing pools that parent could be added to.
    // In order to add it, it would have to be compatible with every other parent in the pool.
    ...pools.filter(pool => [...pool.parents].every(
        poolParent => canPool(breedingTable, poolParent, parent)))
  ];
  // Add the new parent to all matching pools, merge the new pools with the existing pools, and
  // remove any redundant pools.
  return removeRedundantPools(
      [...pools, ...matchingPools.map(pool => addToPool(breedingTable, pool, parent))]);
};

/**
 * Removes any pool from the given list of pools where the parent set of the pool is a strict
 * subset of another pool's parent set.
 */
export const removeRedundantPools = (pools: Pool[]) => {
  const completePools: Pool[] = [];
  // Sort the pools from largest parent set to smallest parent set.
  pools = [...pools].sort((a, b) => b.parents.size - a.parents.size);
  for (const pool of pools) {
    // Add to complete pools if there is not already some pool in the complete list that has all of
    // the same parents as the current pool.
    if (!completePools.some(
        completePool => [...pool.parents].every(parent => completePool.parents.has(parent)))) {
      completePools.push(pool);
    }
  }
  return completePools;
}

/** Creates pools of compatible parents from the given breeding table. */
export const createPools = (breedingTable: BreedingTable) => {
  const parents = [...breedingTable.keys()];
  let pools: Pool[] = [];
  // Try each parent to see if it can be added to any pools.
  for (const parent of parents) {
    // Make sure the parent can pool with itself (not a given, e.g. Ditto).
    if (canPool(breedingTable, parent, parent)) {
      pools = updatePools(breedingTable, pools, parent);
    }
  }
  return pools;
};

/** Filter a breeding table based on a predicate. */
export const filterTable = (breedingTable: BreedingTable, predicate: Predicate<BreedingPair>) =>
    new Map([...breedingTable.entries()]
        .map(([mother, fatherTable]) => [
          mother,
          new Map([...fatherTable.entries()]
              .map(([father, itemTable]) => [
                  father,
                  new Map([...itemTable]
                      .filter(([_, children]) => predicate({mother, father, children})))
              ] as const)
              .filter(([_, itemTable]) => itemTable.size))
        ] as const)
        .filter(([_, fatherTable]) => fatherTable.size));

// Interestingness
/** Predicate that checks whether the given badge is a variant. */
export const isVariant: Predicate<IBadge> = (badge: IBadge) => badge.variant != undefined;

// array
/** Shuffles an array. */
export const shuffle = <T>(it: Iterable<T>) => {
  const arr = [...it];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Comparator
/** A function used to compare two values. */
export type Comparator<T> = (a: T, b: T) => number;

/** Compares two values. */
const compare = (a: number | string, b: number | string) => a === b ? 0 : (a < b ? -1 : 1);

/** Gets a comparator that compares based on the given value function. */
export const compareBy =
    <T>(valueFn: (v: T) => number | string, direction: 'asc' | 'desc' = 'desc'): Comparator<T> =>
        (a: T, b: T) => (direction === 'asc' ? 1 : -1) * compare(valueFn(a), valueFn(b));

/** Sequences together several comparators into a single comparator. */
export const sequenceComparators = <T>(comparators: Comparator<T>[]): Comparator<T> =>
    comparators.reduce((acc, comp) => (a: T, b: T) => acc(a, b) || comp(a, b), () => 0);

// Recommendations
/** An interesting category to generate recommendations for. */
export interface InterestingCategory {
  /** The name of the category. */
  name: string;
  /** A predicate to apply to children to determine if they fit this category. */
  child: Predicate<IBadge>;
  /** The number of options to recommend from this cateogry. */
  recommend: number;
}

/** A daycare recommendation. */
export interface Recommendation extends Pool {
  /** The reason this was recommended. */
  reason: string;
  /** A description of how to get the children in this recommendation. */
  how: string;
}

/** A map of category to all possible options as well as recommended options. */
export interface Recommendations {
  /** All options for each category. */
  allOptions: Map<InterestingCategory, Pool[]>;
  /** Recommendations for each category. */
  recommendations: Map<InterestingCategory, Recommendation[]>;
  /** Recommendations for previously requested IDs. */
  requested?: Recommendation[];
}

/**
 * Gets a pool based on picking a random child from the set of possible children.
 * The returned pool will be trimmed to the given max number of pool children.
 */
const getPoolWithRandomChild = (
    breedingTable: BreedingTable,
    pools: Pool[],
    maxPoolChildren: number,
): Pool | null => {
  // Shuffle all of the possible children and pick one.
  const children = shuffle(new Set(pools.flatMap(pool => [...pool.children])));
  const child = children.pop();
  if (!child) return null;
  // Shuffle all of the pools that include that child and pick one.
  const selected = shuffle(pools.filter(pool => pool.children.has(child)))[0];
  // Trim the pool, making sure to keep the child that caused us to pick it in the first place.
  return trimPool(breedingTable, selected, [child], maxPoolChildren);
}

/**
 * Trims a pool down to a maximum children set size, prioritizing keeping the specified keep
 * children.
 */
const trimPool = (breedingTable: BreedingTable, pool: Pool, keep: string[], size: number): Pool => {
  const childSpecies = shuffle(new Set([...pool.children].map(id => Badge.toSimpleString(id))));
  const keepSpecies = new Set(shuffle(keep).slice(0, size).map(id => Badge.toSimpleString(id)));
  while (keepSpecies.size < Math.min(size, childSpecies.length)) {
    keepSpecies.add(childSpecies.pop()!);
  }
  const children =
      new Set([...pool.children].filter(id => keepSpecies.has(Badge.toSimpleString(id))));
  const parents = new Set<string>();
  for (const parent of shuffle(pool.parents)) {
    if ([parent, ...parents].every(otherParent =>
        [...breedingTable.get(parent)!.get(otherParent)!.values()]
            .some(children => children.every(id =>
                keepSpecies.has(Badge.toSimpleString(Badge.toString(id))))) &&
        [...breedingTable.get(otherParent)!.get(parent)!.values()]
            .some(children => children.every(id =>
                keepSpecies.has(Badge.toSimpleString(Badge.toString(id))))))) {
      parents.add(parent);
    }
  }
  return {children, parents};
};

/** Explains what you get from sending each parent in the pool. */
const explain = (breedingTable: BreedingTable, pool: Pool) => {
  const sendMap = new Map<string, Map<ItemId | null, Set<string>>>();
  for (const father of pool.parents) {
    for (const mother of pool.parents) {
      const itemTable = breedingTable.get(mother)!.get(father)!;
      for (const item of itemTable.keys()) {
        sendMap.set(father, sendMap.get(father) ?? new Map());
        sendMap.get(father)!.set(item, sendMap.get(father)!.get(item) ?? new Set());
        itemTable.get(item)!.forEach(child => sendMap.get(father)!.get(item)!
            .add(Badge.toString(child)));
      }
    }
  }
  const message = [];
  for (const father of [...sendMap.keys()].sort(compareBy(father => father))) {
    for (const item of
        [...sendMap.get(father)!.keys()].sort(compareBy(item => item || '', 'asc'))) {
      message.push(`Send ${Badge.toLabel(father)} (${father}) with ${item ?? 'everstone'} for:\\n${
        [...sendMap.get(father)!.get(item)!]
            .sort(compareBy(child => child, 'asc'))
            .map(child => `  ${Badge.toLabel(child)} (${child})`)
            .join('\\n')
      }`);
    }
  }
  return message.join('\\n\\n');
};

/** Checks if te given pool statisfies the requested id. */
const satisfyRequest = (pool: Pool, requestedId: string): string | null => {
  const requestedBadge = Badge.toBadge(requestedId);
  return shuffle([...pool.children].filter(child => {
    const childBadge = Badge.toBadge(child);
    // A matching id and variant is all we need to satisfy.
    // Gender, form, and shininess are all random.
    return childBadge.id === requestedBadge.id &&
        childBadge.variant === requestedBadge.variant;
  }))[0] ?? null;
};

/** Get a list of recommendations to satisfy the given requested IDs. */
const getRequestedRecommendations = (
    breedingTable: BreedingTable,
    pools: Pool[],
    requestedIds: Set<string>,
    maxChildrenPerPool: number
): Recommendation[] => {
  const recommendations: Recommendation[] = [];
  const recommendedChildren = new Set<string>();
  for (const requestedId of requestedIds) {
    // Check if we have a pre-existing pool that we can use to satisfy this request.
    const satisfyingPools = pools
        .filter(pool => [...pool.children].every(child => !recommendedChildren.has(child)))
        .map(pool => [pool, satisfyRequest(pool, requestedId)] as const)
        .filter(([_, satisfyingId]) => satisfyingId)
    if (satisfyingPools.length) {
      const [satisfyingPool, satisfyingId] = shuffle(satisfyingPools)[0];
      const pool = trimPool(breedingTable, satisfyingPool, [satisfyingId!], maxChildrenPerPool);
      recommendations.push({
        ...pool,
        reason: 'Previously requested',
        how: explain(breedingTable, pool)
      });
      pool.children.forEach(child => recommendedChildren.add(child));
    } else {
      // If we don't have any pre-existing pools that satisfy it, create one on the fly from a
      // random mother and father that produce the ID we want.
      for (const [mother, fatherTable] of shuffle(breedingTable.entries())) {
        for (const [father, itemTable] of shuffle(fatherTable.entries())) {
          const reverseItemTable = breedingTable.get(father)?.get(mother);
          if (reverseItemTable) {
            const pool: Pool = {
              parents: new Set([mother, father]),
              children: new Set([...itemTable.values(), ...reverseItemTable.values()]
                  .flat()
                  .map(badge => Badge.toString(badge)))
            };
            if ([...pool.children].every(child => !recommendedChildren.has(child)) &&
                satisfyRequest(pool, requestedId)) {
              recommendations.push({
                ...pool,
                reason: 'Previously requested',
                how: explain(breedingTable, pool)
              });
              pool.children.forEach(child => recommendedChildren.add(child));
            }
          }
        }
      }
    }
  }
  return recommendations;
};

/** Gets a map of all options as well as recommended options for each category. */
export const recommend = (
  breedingTable: BreedingTable,
  categories: InterestingCategory[],
  requestedIds: Set<string>,
  maxChildrenPerPool: number
): Recommendations => {
  const pools = new Map(categories.map(category => [
    category,
    createPools(filterTable(breedingTable, isInterestingPair({child: category.child})))
  ]));
  const requestedRecommendations = getRequestedRecommendations(
      breedingTable, [...pools.values()].flat(), requestedIds, maxChildrenPerPool);
  const recommendations = new Map(categories.map(category => [category, [] as Recommendation[]]));
  const recommendedChildren = new Set<string>(
      requestedRecommendations.flatMap(({children}) => [...children]));
  const remainingCategories = new Set(categories.filter(category => category.recommend));
  while (remainingCategories.size) {
    const category = shuffle(remainingCategories)[0];
    const pool = getPoolWithRandomChild(
        breedingTable,
        pools.get(category)!
            .filter(pool => [...pool.children].every(child => !recommendedChildren.has(child))),
        maxChildrenPerPool);
    if (pool) {
      pool.children.forEach(child => recommendedChildren.add(child));
      recommendations.get(category)!.push({
        ...pool,
        reason: category.name,
        how: explain(breedingTable, pool),
      });
      if (recommendations.get(category)!.length < category.recommend) continue;
    }
    remainingCategories.delete(category);
  }
  return {
    allOptions: pools,
    recommendations,
    ...(requestedRecommendations.length ? {requested: requestedRecommendations} : {})
  };
};

export const isInterestingPair = (check: {child: Predicate<IBadge>}): Predicate<BreedingPair> =>
    ({children}: BreedingPair) => children.some(child => check.child(child));

/** Predicate that checks whether the given badge is a current or past raid. */
export const getIsCurrentOrPastRaid =
    (historicalRaids: BadgeId[]): Predicate<IBadge> =>
        (badge: IBadge) => historicalRaids.includes(Badge.toString(badge));

/** Predicate that checks whether the given badge is a current or past daycare club choice. */
export const getIsCurrentOrPastDaycare =
    (historicalDaycare: BadgeId[]): Predicate<IBadge> =>
        (badge: IBadge) => historicalDaycare.includes(Badge.toString(badge));

/** Gets the egg bases for the given ID while preserving the variant. */
export const getVariantBases = (id: string) => [getPokemon(id)?.eggBase ?? [id]]
    .flat()
    .map(base => Badge.toString({...Badge.toBadge(base), variant: Badge.toBadge(id).variant}))

/** Gets the set of currently available raid bosses. */
// const getCurrentRaids = () => [...new Set<BadgeId>([
//   // Collect all of the bosses in the normal rotation.
//   // ...standardBosses.flat(),
//   ...Object.values(timeBoss.Day).flat(),
//   ...Object.values(timeBoss.Night).flat(),
//   // ...Object.values(terrainBoss).flat(),
//   // ...Object.values(regionBoss).flat(),
//   // ...Object.values(forecastBoss).flat(),
// ].map(boss => boss.species as string)
//     // Expand each ID to include all potential genders.
//     .flatMap(id => {
//       // Ignore guaranteed shininess for our purposes.
//       const badge = {...Badge.toBadge(id), shiny: false};
//       const genders = getPokemon(id)?.gender ?? [badge.gender];
//       return enumerateBadges(badge, {genders});
//     })
//     .map(badge => Badge.toString(badge)))];

const isCurrentOrPastDaycare =  getIsCurrentOrPastDaycare(daycareClub.history);
// const isCurrentOrPastRaid = getIsCurrentOrPastRaid(getCurrentRaids());


// historical-data
/** Gets the set of current shiny boosted IDs from daycare club. */
const getCurrentDaycareClub = () => {
  const children: Set<IBadge> = new Set();
  // Find all of the children the current daycare club parents can breed.
  for (const mother of daycareClub.parents) {
    for (const father of daycareClub.parents) {
      [...getPossibleChildren(mother, father, getBreedingItems(father)).values()].flat()
          .forEach(child => children.add(child))
    }
  }
  // Filter to just the ones boosted by daycare club.
  return new Set([...children].map(badge => Badge.toString(badge) as string)
      .filter(child => daycareClub.babyProduced.some(baby => child.includes(baby))));
};

/** Represents a serialized row where all properties are strings. */
export type Serialized<R extends {}> = {[k in keyof R]: string};

/** Save data to a TSV file. */
export const saveTSV = async <R>(
  filename: string,
  data: Serialized<R>[]
) => new Promise<void>((resolve, reject) => {
  mkdirp.sync(path.dirname(filename));
  const stream = csv.format({headers: true, delimiter: '\t'});
  stream.pipe(fs.createWriteStream(filename))
      .on('error', reject)
      .on('finish', resolve);
  data.forEach(row => stream.write(row));
  stream.end();
});

export const saveJSON = async<R>(
  filename: string,
  data: Serialized<R>[]
) => new Promise((resolve, reject) => {
  mkdirp.sync(path.dirname(filename));
  const jsonData = JSON.stringify(data)
  const stream = fs.createWriteStream(filename)
  stream.on('error', reject)
      .on('finish', resolve);
  stream.write(jsonData)
  stream.end();
})

/** Format a list of ids to be outputted in TSV. */
const formatIds = (ids: string[]) => ids.map(id => `${Badge.toLabel(id)} (${id})`).join('\\n');

/** Formats the text to be copy/pasted into the poll. */
const formatPollText = (children: string[], parents: string[]) => `${
  children.map(id => Badge.toLabel(id)).join(', ')
}\u00A0\u00A0(Send: ${
  parents.map(id => Badge.toLabel(id)).join(', ')
})`;

/** Saves a set of daycare recommendations to a TSV file. */
const saveRecommendations = async (
  filename: string,
  recommendations: Map<InterestingCategory, Recommendation[]>) => {
    await saveJSON(filename, [...recommendations.values()].flat()
        .map(({reason, parents, children, how}) => ({
          reason,
          parents: formatIds([...parents]),
          children: formatIds([...children]),
          pollText: formatPollText([...children], [...parents]),
          how
        })));
  };

/** Save a breeding table to a TSV file. */
const saveBreedingTable = async (filename: string, breedingTable: BreedingTable) => {
  await saveTSV(filename, [...breedingTable.entries()]
      .flatMap(([mother, fatherTable]) => [...fatherTable.entries()]
          .flatMap(([father, itemTable]) => [...itemTable.entries()]
              .flatMap(([item, children]) => ({
                mother: formatIds([mother]),
                father: formatIds([father]),
                item: ITEMS[item ?? 'everstone'].label,
                children: formatIds(children.map(child => Badge.toString(child)))
              })))));
};

/** Saves a set of daycare options to a TSV file. */
const saveOptions = async (filename: string, options: Pool[]) => {
  await saveTSV(filename, options.map(({parents, children}) => ({
    parents: formatIds([...parents]),
    children: formatIds([...children]),
  })));
};

/* Execution */
const MAX_CHILDREN_PER_POOL = 3;

/** The directory for our script to output results to. */
export const OUTPUT_DIRECTORY = path.join(__dirname, 'daycareclub');

/** The output file to dump our compiled list of recommended options. */
const RECOMMENDED_OPTIONS_FILE = path.join(OUTPUT_DIRECTORY, 'recommended-options.json');

/** The output file to dump the list of all possible daycare pairings. */
const ALL_PAIRINGS_FILE = path.join(OUTPUT_DIRECTORY, 'all-daycare-pairings.tsv');

(async () => {
  const allParentIds = getAllParentIds();

  console.log('Finding useful daycare items...');
  const breedingItems = new Map(allParentIds.map(id => [id, getBreedingItems(id)] as const));

  console.log('Generating breeding table...');
  const breedingTable = getBreedingTable(allParentIds, breedingItems);

  const {allOptions, recommendations, requested} = recommend(breedingTable, [
    {
      name: 'Variants',
      child: isVariant,
      recommend: 15,
    },
    {
      name: 'Past daycare',
      child: isCurrentOrPastDaycare,
      recommend: 5,
    },
  ], new Set(), MAX_CHILDREN_PER_POOL);

  console.log('Saving results...')
  for (const [{name}, options] of allOptions) {
    await saveOptions(
        path.join(OUTPUT_DIRECTORY, `${name.replace(/\s/g, '-').toLowerCase()}.tsv`), options);
  }

  await saveBreedingTable(ALL_PAIRINGS_FILE, breedingTable)
  await saveRecommendations(RECOMMENDED_OPTIONS_FILE, recommendations)
  console.log('Visit this link to create a poll from the TSV file')
  console.log('https://script.google.com/corp/home/projects/1TK4xdYxaBU8LqomqQk5V6pUKb_C5IUBSl-pBVYAPKYuscPUrZkISh5uz/edit')
  console.log('https://script.google.com/a/macros/google.com/s/AKfycby8MCFonc7Dv3hPw54a5_qBE7lhxPP_ZNEZ8_cba_U8_PSkr9LGqUTtMqoWiLMAyeLcJQ/exec')
})()
