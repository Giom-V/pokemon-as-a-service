/**
 * @fileoverview Generator for Pokémon constants
 */
const {Badge} = require('./functions/lib/shared/badge')
const validBadges = [
    // 'potw-201-a',
    // 'potw-201-b',
    // 'potw-201-c',
    // 'potw-201-d',
    // 'potw-201-e',
    // 'potw-201-f',
    // 'potw-201-g',
    // 'potw-201-h',
    // 'potw-201-i',
    // 'potw-201-j',
    // 'potw-201-k',
    // 'potw-201-l',
    // 'potw-201-m',
    // 'potw-201-n',
    // 'potw-201-o',
    // 'potw-201-p',
    // 'potw-201-q',
    // 'potw-201-r',
    // 'potw-201-s',
    // 'potw-201-t',
    // 'potw-201-u',
    // 'potw-201-v',
    // 'potw-201-w',
    // 'potw-201-x',
    // 'potw-201-y',
    // 'potw-201-z',
    // 'potw-201-?',
    // 'potw-201-!',
    // 'potw-327-a',
    'potw-351-sunny',
    'potw-351-rainy',
    'potw-351-snowy',
    'potw-386-attack',
    'potw-386-defense',
    'potw-386-speed',
    'potw-412-plant-female', 'potw-412-trash-female', 'potw-412-sandy-female',
    'potw-413-plant', 'potw-413-trash', 'potw-413-sandy',
    'potw-479-fan', 'potw-479-frost', 'potw-479-heat', 'potw-479-mow', 'potw-479-wash',
  ]
  for (let i = 1; i <= 493; i++) {
    validBadges.push(`potw-${i.toString().padStart(3, '0')}`)
  }

  for (let i = 495; i <= 503; i++) {
    validBadges.push(`potw-${i.toString().padStart(3, '0')}`)
  }
  validBadges.push(
    // For June 9
    'potw-585', 'potw-586', 'potw-535', 'potw-536', 'potw-537',
    'potw-557', 'potw-558', 'potw-551', 'potw-552', 'potw-553',
    'potw-504', 'potw-505',
    // For June 16
    'potw-554', 'potw-555', 'potw-555-zen', 'potw-540', 'potw-541',
    'potw-542', 'potw-559', 'potw-560', 'potw-529', 'potw-530',
    // For June 22
    'potw-506', 'potw-507', 'potw-508', 'potw-511', 'potw-512',
    'potw-513', 'potw-514', 'potw-515', 'potw-516', 'potw-522',
    'potw-523', 'potw-568', 'potw-569',
    // For June 29
    'potw-509', 'potw-510', 'potw-527', 'potw-528', 'potw-561',
    'potw-582', 'potw-583', 'potw-584', 'potw-605', 'potw-606',
    'potw-627', 'potw-628',
    // For July 7
    'potw-531', 'potw-519', 'potw-520', 'potw-521', 'potw-543',
    'potw-544', 'potw-545', 'potw-574', 'potw-575', 'potw-576',
    'potw-613', 'potw-614',
    // For July 14
    'potw-618', 'potw-587', 'potw-546', 'potw-547', 'potw-548',
    'potw-549', 'potw-607', 'potw-608', 'potw-609', 'potw-622',
    'potw-623', 'potw-580', 'potw-581',
    // For July 21
    'potw-594', 'potw-577', 'potw-578', 'potw-579', 'potw-532',
    'potw-533', 'potw-534', 'potw-524', 'potw-525', 'potw-526',
    'potw-562', 'potw-563',
    'potw-638', 'potw-639', 'potw-640',
    // For July 28 (and August 4/11)
    'potw-626', 'potw-615', 'potw-610', 'potw-611', 'potw-645',
    'potw-612', 'potw-602', 'potw-603', 'potw-604', 'potw-599',
    'potw-600', 'potw-601', 'potw-597', 'potw-598', 'potw-595',
    'potw-596', 'potw-590', 'potw-591', 'potw-570', 'potw-571',
    'potw-572', 'potw-573', 'potw-556', 'potw-550', 'potw-538',
    'potw-539', 'potw-631', 'potw-632', 'potw-641', 'potw-642',
    // For August 18
    'potw-646', 'potw-643', 'potw-644', 'potw-621', 'potw-633',
    'potw-634', 'potw-635', 'potw-629', 'potw-630', 'potw-624',
    'potw-625', 'potw-592', 'potw-593', 'potw-494', 'potw-517',
    'potw-518',
    // For August 25
    'potw-564', 'potw-565', 'potw-566', 'potw-567', 'potw-588',
    'potw-589', 'potw-616', 'potw-617', 'potw-636', 'potw-637',
    'potw-647', 'potw-648', 'potw-649', 'potw-619', 'potw-620',
  )

// FIXME: Remove and switch to `pokemon/types` everywhere.
console.log(`export type BadgeId =`)
console.log(validBadges.map(badge => `'${badge}'`).join(' | '))

validBadges.forEach(badge => {
  if (Badge.toLabel(badge)) {
    const label = Badge.toLabel(badge)
      .replace('♂', 'M')
      .replace('♀', 'F')
      .replace(/ /g, '_')
      .replace('-', '_')
      .replace('.', '')
      .replace("'", '')
    console.log(`export const ${label} = '${badge}'`)
  }
})
