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
  ]
  testCases.forEach(i => {
    const res = stringToBadge(i[0])
    t.is(res[0], i[1])
    t.is(res[1], i[2])
  })
})

test('Negative test cases', t => {
  const testCases = [
    ['Stuffull v3'],
    ['Stunky v3 w/ coin'],
    ['Giratina Origin v4 w/ lum'],
    ['Giratina Snowy v5'],
    ['Giratina Altered v5'],
  ]
  testCases.forEach(i => {
    t.throws(() => {
      const res = stringToBadge(i[0])
      console.debug(res)
    })
  })
})
