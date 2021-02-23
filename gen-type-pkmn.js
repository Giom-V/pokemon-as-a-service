/**
 * @fileoverview Generator for Pokémon constants
 */
const {Badge} = require('./functions/lib/badge')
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
    'potw-424', 'potw-429', 'potw-430',
    'potw-433', 'potw-440', 'potw-446',
    'potw-458', 'potw-461', 'potw-465',
    'potw-468', 'potw-469', 'potw-472',
    'potw-473',
    'potw-438', 'potw-439', 'potw-463',
    'potw-442', 'potw-477', 'potw-466', 'potw-464', 'potw-467', 'potw-474',
    'potw-470', 'potw-471', 'potw-462', 'potw-476', 'potw-475', 'potw-478',
    'potw-480', 'potw-481', 'potw-482',
    'potw-420', 'potw-421', 'potw-425', 'potw-426', 'potw-427', 'potw-428',
    'potw-431', 'potw-432', 'potw-441', 'potw-437',
    'potw-422', 'potw-423', 'potw-434', 'potw-435', 'potw-436', 'potw-455',
    'potw-447', 'potw-448', 'potw-449', 'potw-450', 'potw-451', 'potw-452',
    'potw-489', 'potw-490', 'potw-488', 'potw-456', 'potw-457', 'potw-453', 'potw-454',
    'potw-443', 'potw-444', 'potw-445',
    'potw-459', 'potw-460', 'potw-412-plant-female',
    'potw-412-trash-female', 'potw-412-male', 'potw-412-sandy-female',
    'potw-413-plant', 'potw-413-trash', 'potw-413-sandy',
  ]
  for (let i = 1; i <= 419; i++) {
    validBadges.push(`potw-${i.toString().padStart(3, '0')}`)
  }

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
