import * as P from './type-pokemon'
import {kanto} from './pokemon/kanto'
import {johto} from './pokemon/johto'
import {hoenn} from './pokemon/hoenn'
import {sinnoh} from './pokemon/sinnoh'
import { unova } from './pokemon/unova'
import { BadgeId, PokemonData } from './pokemon/types'
import { BLUE_ORB, RED_ORB } from './legendary-quests'

export type Tier =
  'Traditional' |
  'Red Cup' |
  'Emerald Cup' |
  'Platinum Cup' |
  'Plasma Cup' |
  'Tiny Cup'

function fromDatabase(tier: Tier) {
  return [
    ...fromRegion(kanto, tier),
    ...fromRegion(johto, tier),
    ...fromRegion(hoenn, tier),
    ...fromRegion(sinnoh, tier),
    ...fromRegion(unova, tier),
  ]
}

function fromRegion(region: PokemonData, tier: Tier) {
  const ids = []
  const entries = Object.entries(region)
  entries.forEach(value => {
    const [key, pokemon] = value
    if (pokemon.tiers?.includes(tier)) {
      ids.push(key)
    }
  })
  return ids
}

/**
 * Represents a style of battle in the Battle Stadium.
 */
interface BattleTier {
  /**
   * User-friendly name of the tier.
   */
  label: string
  /**
   * List of simple Badge IDs for who is eligible to compete.
   * This should be represented as an array of tiers in each <region>.ts file.
   * They are then read into here for convenience.
   */
  eligible: BadgeId[]
  /**
   * Series of rules for this cup.
   */
  rules: {
    /**
     * Number of Pokémon that each side must select.
     */
    slots: number
    /**
     * Number of Pokémon on the field at one time. Used for AOE calculations.
     * (AOE is not available yet, so this field doesn't matter right now.)
     */
    fieldSize: number
  }
  /**
   * Optional prizes that can only be won from this tier.
   */
  prizes?: {
    label: string, giftId: string
  }[]
}

const Traditional: BattleTier = {
  label: 'Traditional',
  eligible: [
    'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015', 'potw-018', 'potw-020',
    'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031', 'potw-034', 'potw-036', 'potw-038',
    'potw-040', 'potw-042', 'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
    'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073', 'potw-076',
    'potw-078', 'potw-080', 'potw-082', 'potw-083', 'potw-085', 'potw-087', 'potw-089', 'potw-091',
    'potw-094', 'potw-095', 'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106', 
    'potw-107',
    'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-117', 'potw-119',
    'potw-121', 'potw-122', 'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
    'potw-130', 'potw-131', 'potw-132',
    'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139', 'potw-141',
    'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146', 'potw-149', 'potw-151',
    'potw-154', 'potw-157',
    'potw-160', 'potw-162', 'potw-164', 'potw-166', 'potw-168', 'potw-169', 'potw-171', 'potw-176',
    'potw-178', 'potw-181', 'potw-182', 'potw-184', 'potw-185', 'potw-186', 'potw-189', 'potw-190',
    'potw-192', 'potw-193', 'potw-195', 'potw-196', 'potw-197', 'potw-198', 'potw-199', 'potw-200',
    'potw-201', 'potw-202', 'potw-203', 'potw-205', 'potw-206', 'potw-207', 'potw-208', 'potw-210', 'potw-211',
    'potw-212', 'potw-213', 'potw-214', 'potw-215', 'potw-217', 'potw-219', 'potw-221', 'potw-222',
    'potw-224', 'potw-225', 'potw-226', 'potw-227', 'potw-229', 'potw-230', 'potw-232', 'potw-233',
    'potw-234', 'potw-235', 'potw-237', 'potw-241', 'potw-242', 'potw-243' ,'potw-244', 'potw-245',
    'potw-248', 'potw-249', 'potw-250', 'potw-251',
    'potw-254', 'potw-257', 'potw-260', 'potw-262',
    'potw-264', 'potw-267', 'potw-269', 'potw-272', 'potw-275', P.Swellow,
    'potw-279', 'potw-282', P.Masquerain, 'potw-286', P.Slaking, P.Ninjask, P.Shedinja,
    P.Exploud, 'potw-297', 'potw-299', 'potw-301', 'potw-302', P.Mawile,
    'potw-306', P.Medicham, 'potw-310', 'potw-311', 'potw-312', 'potw-313', 'potw-314',
    P.Roselia, 'potw-317', 'potw-319', 'potw-321', P.Camerupt, P.Torkoal, P.Grumpig, P.Flygon,
    'potw-332', P.Altaria, P.Lunatone, P.Solrock, P.Whiscash, P.Crawdaunt,
    P.Milotic, 'potw-357', 'potw-362', 'potw-365', P.Huntail, P.Gorebyss, P.Relicanth,
    'potw-370', P.Salamence, P.Kyogre, P.Groudon,
    ...fromDatabase('Traditional')
  ],
  rules: {
    slots: 1,
    fieldSize: 1,
  }
}

const RedCup: BattleTier = {
  label: 'Red Cup',
  eligible: [
    'potw-003', 'potw-006', 'potw-009', 'potw-010', 'potw-012', 'potw-015', 'potw-018', 'potw-020',
    'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031', 'potw-034', 'potw-036', 'potw-038',
    'potw-040', 'potw-042', 'potw-045', 'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055',
    'potw-057', 'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073', 'potw-076',
    'potw-078', 'potw-080', 'potw-082', 'potw-083', 'potw-085', 'potw-087', 'potw-089', 'potw-091',
    'potw-094', 'potw-095', 'potw-097', 'potw-099', 'potw-101', 'potw-103', 'potw-105', 'potw-106', 
    'potw-107',
    'potw-108', 'potw-110', 'potw-112', 'potw-113', 'potw-114', 'potw-115', 'potw-117', 'potw-119',
    'potw-121', 'potw-122', 'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
    'potw-130', 'potw-131', 'potw-132',
    'potw-134', 'potw-135', 'potw-136', 'potw-137', 'potw-139', 'potw-141',
    'potw-142', 'potw-143', 'potw-144', 'potw-145', 'potw-146', 'potw-149', 'potw-151',
    ...fromDatabase('Red Cup')
  ],
  rules: {
    fieldSize: 1,
    slots: 1,
  }
}

const EmeraldCup: BattleTier = {
  label: 'Emerald Cup',
  eligible: [
    P.Sceptile, P.Blaziken, P.Swampert, P.Mightyena, P.Linoone, P.Beautifly,
    P.Dustox, P.Ludicolo, P.Shiftry, P.Swellow, P.Pelipper, P.Gardevoir, P.Masquerain,
    P.Breloom, P.Slaking, P.Alakazam, P.Ninjask, P.Shedinja, P.Exploud,
    P.Hariyama, P.Seaking, P.Gyarados, P.Azumarill, P.Golem, P.Nosepass,
    P.Delcatty, P.Crobat, P.Tentacruel, P.Sableye, P.Mawile, P.Aggron,
    P.Machamp, P.Medicham, P.Manectric, P.Plusle, P.Minun, P.Magneton,
    P.Electrode, P.Volbeat, P.Illumise, P.Vileplume, P.Bellossom, P.Dodrio,
    P.Roselia, P.Swalot, P.Sharpedo, P.Wailord, P.Camerupt, P.Magcargo,
    P.Torkoal, P.Muk, P.Weezing, P.Grumpig, P.Sandslash, P.Spinda,
    P.Skarmory, P.Flygon, P.Cacturne, P.Altaria, P.Zangoose, P.Seviper,
    P.Lunatone, P.Solrock, P.Whiscash, P.Crawdaunt, P.Claydol,
    P.Cradily, P.Armaldo, P.Wigglytuff, P.Milotic, P.Castform,
    P.Starmie, P.Kecleon, P.Banette, P.Dusclops, P.Tropius, P.Chimecho,
    P.Absol, P.Ninetales, P.Raichu, P.Golduck, P.Wobbuffet, P.Xatu,
    P.Girafarig, P.Donphan, P.Pinsir, P.Heracross, P.Rhydon, P.Glalie,
    P.Walrein, P.Huntail, P.Gorebyss, P.Relicanth, P.Corsola, P.Lanturn,
    P.Luvdisc, P.Kingdra, P.Salamence, P.Metagross, P.Regirock, P.Regice,
    P.Registeel, P.Latias, P.Latios, P.Kyogre, P.Groudon, P.Rayquaza,
    P.Jirachi, P.Deoxys,
    ...fromDatabase('Emerald Cup')
  ],
  rules: {
    fieldSize: 2,
    slots: 2,
  },
  prizes: [{
    label: 'redorb',
    giftId: RED_ORB
  }, {
    label: 'blueorb',
    giftId: BLUE_ORB
  }]
}

const PlatinumCup: BattleTier = {
  label: 'Platinum Cup',
  eligible: [
    P.Alakazam, P.Gyarados, P.Crobat, P.Golem, P.Steelix, P.Machamp,
    P.Golduck, P.Beautifly, P.Dustox, P.Heracross, P.Gengar, P.Seaking,
    P.Whiscash, P.Chimecho, P.Medicham, P.Rapidash, P.Sudowoodo,
    P.Mr_Mime, P.Blissey, P.Clefable, P.Raichu, P.Noctowl, P.Snorlax,
    P.Unown, P.Quagsire, P.Pelipper, P.Girafarig, P.Azumarill, P.Octillery,
    P.Tentacruel, P.Milotic, P.Mantine, P.Gardevoir, P.Vaporeon, P.Jolteon,
    P.Flareon, P.Espeon, P.Umbreon, P.Altaria, P.Houndoom, P.Tropius,
    P.Scizor, P.Glalie, P.Absol,
    ...fromDatabase('Platinum Cup')
  ],
  rules: {
    fieldSize: 2,
    slots: 2,
  },
}

const PlasmaCup: BattleTier = {
  label: 'Plasma Cup',
  eligible: fromDatabase('Plasma Cup'),
  rules: {
    fieldSize: 3,
    slots: 3,
  },
}

const TinyCup: BattleTier = {
  label: 'Tiny Cup',
  eligible: [
    'potw-001', 'potw-004', 'potw-007', 'potw-010', 'potw-013', 'potw-016', 'potw-019', 'potw-021',
    'potw-023', 'potw-025', 'potw-027', 'potw-029', 'potw-032', 'potw-035', 'potw-037', 'potw-039',
    'potw-041', 'potw-043', 'potw-046', 'potw-048', 'potw-050', 'potw-052', 'potw-054', 'potw-056',
    'potw-058', 'potw-060', 'potw-063', 'potw-066', 'potw-069', 'potw-072', 'potw-074', 'potw-077',
    'potw-079', 'potw-081', 'potw-084', 'potw-086', 'potw-088', 'potw-090', 'potw-092', 'potw-096',
    'potw-098', 'potw-100', 'potw-102', 'potw-104', 'potw-109', 'potw-116', 'potw-118', 'potw-120',
    'potw-129', 'potw-132', 'potw-133', 'potw-138', 'potw-140', 'potw-147', 'potw-152',
    'potw-155', 'potw-158', 'potw-161', 'potw-163', 'potw-165', 'potw-167', 'potw-170', 'potw-172',
    'potw-173', 'potw-174', 'potw-179', 'potw-187', 'potw-194', 'potw-204', 'potw-209', 'potw-216',
    'potw-218', 'potw-220', 'potw-223', 'potw-228', 'potw-236', 'potw-238', 'potw-239', 'potw-240',
    'potw-246',
    'potw-252', 'potw-255', 'potw-261',
    'potw-263', 'potw-265', 'potw-270', 'potw-273', 'potw-278', 'potw-280', 'potw-285', 'potw-296',
    'potw-298', 'potw-300', 'potw-304', 'potw-309', 'potw-316', 'potw-318', P.Wailmer,
    'potw-331', 'potw-360', 'potw-361', 'potw-363', 'potw-370', P.Bagon,
    ...fromDatabase('Tiny Cup')
  ],
  rules: {
    fieldSize: 1,
    slots: 1,
  }
}

export const BATTLE_TIERS: Record<Tier, BattleTier> = {
  Traditional,
  'Red Cup': RedCup,
  'Emerald Cup': EmeraldCup,
  'Platinum Cup': PlatinumCup,
  'Plasma Cup': PlasmaCup,
  'Tiny Cup': TinyCup
}