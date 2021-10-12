import test from 'ava'
import { EvolutionEntry, EvolutionEntryFunction, ItemAvailability, useItem, getPokemonLevel, getVariantForMove, getEligiblePokemonForMove } from '../items-availablity'
import * as P from '../type-pokemon'
import * as Pkmn from '../pokemon'
import { Globe } from '../locations-list'
import { ItemId } from '../items-list'
import { BadgeId } from '../pokemon/types'
import { Badge, Pokemon } from '../badge2'

test('Eevee hours', t => {
  const friendship = ItemAvailability.kelpsy!
  const eevee = P.Eevee
  const eeveeData = Pkmn.get(eevee)!
  const evolution = friendship.pokemon[eevee] as EvolutionEntryFunction
  t.is(evolution(6, eeveeData).badge, P.Umbreon)
  t.is(evolution(7, eeveeData).badge, P.Espeon)
  t.is(evolution(17, eeveeData).badge, P.Espeon)
  t.is(evolution(18, eeveeData).badge, P.Umbreon)
  t.is(evolution(19, eeveeData).badge, P.Umbreon)
})

test('Chingling hours', t => {
  const friendship = ItemAvailability.kelpsy!
  const chingling = P.Chingling
  const chinglingData = Pkmn.get(chingling)!
  const evolution = friendship.pokemon[chingling] as EvolutionEntryFunction
  t.is(evolution(6, chinglingData).badge, P.Chimecho)
  t.is(evolution(7, chinglingData).badge, P.Chingling)
  t.is(evolution(17, chinglingData).badge, P.Chingling)
  t.is(evolution(18, chinglingData).badge, P.Chimecho)
  t.is(evolution(19, chinglingData).badge, P.Chimecho)
})

test('Gligar and razor fang', t => {
  const razorfang = ItemAvailability.razorfang!
  const gligar = P.Gligar
  const evolution = razorfang.pokemon[gligar] as EvolutionEntry
  t.is(evolution.badge, P.Gliscor)
  t.false(razorfang.usable(gligar, [], 15))
  t.true(razorfang.usable(gligar, [], 18))
})

test('Use item fail precondition', t => {
  const currentBadges = []
  const location = Globe['US-MTV']
  const hours = 1
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  // Cannot use Poké Ball
  t.throws(() => useItem({
    target: P.Abomasnow,
    item: 'pokeball',
    location, currentBadges, hours, items,
  }))

  // Abomasnow does not evolve
  t.throws(() => useItem({
    target: P.Abomasnow,
    item: 'rarecandy',
    location, currentBadges, hours, items,
  }))

  // Cannot use item at this time
  t.throws(() => useItem({
    target: P.Riolu,
    item: 'kelpsy',
    location, currentBadges, hours, items,
  }))
})

test('Location evolutions', t => {
  const Nosepass = Pokemon(P.Nosepass, {var: 1})
  const Magneton = Pokemon(P.Magneton, {shiny: true})
  const Eevee2 = Pokemon(P.Eevee, {var: 1, shiny: true})
  const currentBadges: BadgeId[] = [P.Eevee, Nosepass, Magneton, Eevee2]
  const hours = 1
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  t.deepEqual(useItem({
    target: P.Eevee,
    item: 'rarecandy',
    location: Globe['BR-GRU'],
    currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 0,
    output: P.Leafeon,
  })

  t.deepEqual(useItem({
    target: P.Eevee,
    item: 'rarecandy',
    location: Globe['FI-HEL'],
    currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 0,
    output: P.Glaceon,
  })

  t.deepEqual(useItem({
    target: Nosepass,
    item: 'rarecandy',
    location: Globe['US-BLD'],
    currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 1,
    output: Pokemon(P.Probopass, {var: 1}),
  })

  t.deepEqual(useItem({
    target: Magneton,
    item: 'rarecandy',
    location: Globe['US-BLD'],
    currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 2,
    output: Pokemon(P.Magnezone, {shiny: true}),
  })

  t.throws(() => useItem({
    target: P.Eevee,
    item: 'rarecandy',
    location: Globe['US-MTV'],
    currentBadges, hours, items,
  }))

  t.deepEqual(useItem({
    target: Eevee2,
    item: 'rarecandy',
    location: Globe['FI-HEL'],
    currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 3,
    output: Pokemon(P.Glaceon, {shiny: true, var: 1}),
  })
})

test('Basic evolutions', t => {
  const currentBadges: BadgeId[] = [
    P.Eevee,
    P.Metapod,
    P.Magneton,
    Pokemon(P.Snorunt, {gender: 'female'}),
    Pokemon(P.Bidoof, {gender: 'female'}),
    P.Cherubi,
    Pokemon(P.Kirlia, {gender: 'male'}),
  ]
  const hours = 1
  const location = Globe['US-MTV']
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  t.deepEqual(useItem({
    target: P.Eevee,
    item: 'firestone',
    location, currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 0,
    output: P.Flareon,
  })

  t.deepEqual(useItem({
    target: P.Metapod,
    item: 'expcandyxl',
    location, currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 1,
    output: P.Butterfree,
  })

  t.deepEqual(useItem({
    target: Pokemon(P.Snorunt, {gender: 'female'}),
    item: 'dawnstone',
    location, currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 3,
    output: Pokemon(P.Froslass, {gender: 'female'}),
  })

  t.deepEqual(useItem({
    target: Pokemon(P.Bidoof, {gender: 'female'}),
    item: 'rarecandy',
    location, currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 4,
    output: Pokemon(P.Bibarel, {gender: 'female'}),
  })

  const unformedCherubiToFormedCherrim = useItem({
    target: P.Cherubi,
    item: 'rarecandy',
    location, currentBadges, hours, items,
  })
  const cherrim = new Badge(unformedCherubiToFormedCherrim.output)
  t.true(['overcast', 'sunshine'].includes(cherrim.form))

  t.deepEqual(useItem({
    target: Pokemon(P.Kirlia, {gender: 'male'}),
    item: 'dawnstone',
    location, currentBadges, hours, items,
  }), {
    consumedItem: true,
    index: 6,
    output: Pokemon(P.Gallade, {gender: 'male'}),
  })
})

test('Form shifts', t => {
  const currentBadges: BadgeId[] = [
    P.Eevee, P.Metapod, P.Castform, P.Castform_Rainy, P.Rotom_Fan,
    Pokemon(P.Cherrim, {form: 'overcast', shiny: true, var: 1})
  ]
  const hours = 1
  const location = Globe['US-MTV']
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  t.deepEqual(useItem({
    target: P.Castform,
    item: 'tr-Sunny Day',
    location, currentBadges, hours, items,
  }), {
    consumedItem: false,
    index: 2,
    output: P.Castform_Sunny,
  })

  t.deepEqual(useItem({
    target: P.Castform_Rainy,
    item: 'tr-Sunny Day',
    location, currentBadges, hours, items,
  }), {
    consumedItem: false,
    index: 3,
    output: P.Castform_Sunny,
  })

  t.deepEqual(useItem({
    target: P.Castform_Rainy,
    item: 'tr-Defog',
    location, currentBadges, hours, items,
  }), {
    consumedItem: false,
    index: 3,
    output: P.Castform,
  })

  t.deepEqual(useItem({
    target: P.Rotom_Fan,
    item: 'brokenlight',
    location, currentBadges, hours, items,
  }), {
    consumedItem: false,
    index: 4,
    output: P.Rotom,
  })

  t.deepEqual(useItem({
    target: Pokemon(P.Cherrim, {form: 'overcast', shiny: true, var: 1}),
    item: 'tr-Sunny Day',
    location, currentBadges, hours, items,
  }), {
    consumedItem: false,
    index: 5,
    output: Pokemon(P.Cherrim, {form: 'sunshine', shiny: true, var: 1}),
  })
})

test('Functional evolutions', t => {
  const currentBadges: BadgeId[] = [P.Riolu, P.Nincada, P.Abomasnow, P.Abra, P.Aerodactyl]
  const hours = 1
  const location = Globe['US-MTV']
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  t.deepEqual(useItem({
    target: P.Riolu,
    item: 'kelpsy',
    hours: 12,
    location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 0,
    output: P.Lucario
  })

  t.throws(() => {
    // Noop evolution b/c it's too late at night
    useItem({
      target: P.Riolu,
      item: 'kelpsy',
      hours: 24,
      location, currentBadges, items,
    })
  })

  t.deepEqual(useItem({
    target: P.Nincada,
    item: 'rarecandy',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 1,
    output: P.Ninjask,
    others: [P.Shedinja]
  })
})

test('Burmy evolution', t => {
  const currentBadges: BadgeId[] = [
    Pokemon(P.Burmy, {gender: 'male'}),
    P.Burmy_Plant_Female,
    P.Burmy_Sandy_Female,
    P.Burmy_Trash_Female,
    P.Burmy,
    Pokemon(P.Burmy, {gender: 'male', form: 'plant'}),
    Pokemon(P.Burmy, {gender: 'male', form: 'plant', var: 1}),
  ]
  const hours = 1
  const location = Globe['US-MTV']
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  t.deepEqual(useItem({
    target: Pokemon(P.Burmy, {gender: 'male'}),
    item: 'rarecandy',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 0,
    output: Pokemon(P.Mothim, {gender: 'male'}),
  })

  t.deepEqual(useItem({
    target: P.Burmy,
    item: 'rarecandy',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 4,
    output: P.Mothim,
  })

  t.deepEqual(useItem({
    target: P.Burmy_Trash_Female,
    item: 'rarecandy',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 3,
    output: Pokemon(P.Wormadam, {form: 'trash', gender: 'female'}),
  })

  t.deepEqual(useItem({
    target: Pokemon(P.Burmy, {gender: 'male', form: 'plant'}),
    item: 'expcandym',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 5,
    output: Pokemon(P.Mothim, {gender:'male'}),
  })

  t.deepEqual(useItem({
    target: Pokemon(P.Burmy, {gender: 'male', form: 'plant', var: 1}),
    item: 'expcandym',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 6,
    output: Pokemon(P.Mothim, {gender:'male', var: 1}),
  })
})

test('Combee evo', t => {
  const currentBadges: BadgeId[] = [
    Pokemon(P.Combee, {gender: 'female'}),
    Pokemon(P.Combee, {gender: 'male'}),
  ]
  const hours = 1
  const location = Globe['US-MTV']
  const items = {
    pokeball: 1
  } as Record<ItemId, number>

  t.deepEqual(useItem({
    target: Pokemon(P.Combee, {gender: 'female'}),
    item: 'rarecandy',
    hours, location, currentBadges, items,
  }), {
    consumedItem: true,
    index: 0,
    output: Pokemon(P.Vespiquen, {gender: 'female'}),
  })

  t.throws(() => {
    useItem({
      target: Pokemon(P.Combee, {gender: 'male'}),
      item: 'rarecandy',
      hours, location, currentBadges, items,
    })
  })
})

test('getPokemonLevel', t => {
  const twenty = getPokemonLevel(50)
  t.false(twenty.includes(Pokemon(P.Combee, {})))
  t.true(twenty.includes(Pokemon(P.Combee, {gender: 'female'})))
})

test('getEligiblePokemonForMove', t => {
  const filterOutrage = getEligiblePokemonForMove('Outrage', false)
  t.true(filterOutrage.filter.includes('potw-001'))
  t.false(filterOutrage.filter.includes('potw-129'))
})

test('getVariantForMove', t => {
  t.is(getVariantForMove(P.Bulbasaur, 'Mud-Slap'), 1)
  t.is(getVariantForMove(P.Bulbasaur, 'Growth'), 2)
  t.is(getVariantForMove(P.Bulbasaur, 'Outrage'), 3)
  t.is(getVariantForMove(P.Bulbasaur, 'Flamethrower'), undefined)
  t.is(getVariantForMove(P.Bulbasaur, 'Flamethrower'), undefined)
  t.is(getVariantForMove(P.Butterfree, 'Confusion'), undefined)
})
