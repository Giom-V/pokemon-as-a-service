import test from 'ava'

import stringToBadge from '../string-pokemon'

test('Positive test cases', t => {
  const testCases = [
    ['Primarina¹ w/ leftovers', 'potw-730-var1', 'leftovers'],
    ['Umbreon¹ w/ leftovers', 'potw-197-var1', 'leftovers'],
    ['Probopass² w/ leftovers', 'potw-476-var2', 'leftovers'],
    ['Hippopotas¹ w/ leftovers', 'potw-449-var1', 'leftovers'],
    ['Munchlax v1 w/ leftovers', 'potw-446-var1', 'leftovers'],
    ['Stufful v3 w/ leftovers', 'potw-759-var3', 'leftovers'],
    // ['Flareon w/ leftovers', 'potw-136', 'leftovers'],
    // ['Flareon', 'potw-136', undefined],
    ['Flareon v2', 'potw-136-var2', undefined],
  ]
  testCases.forEach(i => {
    const res = stringToBadge(i[0]!)
    t.is(res[0], i[1], `Error matching ${i[0]}`)
    t.is(res[1], i[2], `Error item matching ${i[0]}`)
  })
})

test('Negative test cases', t => {
  const testCases = [
    ['Stuffull v3'], // Typo in name
    ['Stunky v3 w/ coin'], // Not a valid item
    ['Arceus Origin v4 w/ lum'],
    ['Giratina Snowy v1'], // Not a valid form
    ['Giratina Altered v5'], // No var5
    ['Flareon w/ leftovers', 'potw-136', 'leftovers'], // Needs var to parse
    ['Flareon', 'potw-136', undefined], // Needs var to parse
  ]
  testCases.forEach(i => {
    t.throws(() => {
      const res = stringToBadge(i[0])
      console.debug(res)
    }, undefined, `Passes but should not: ${i[0]}`)
  })
})
