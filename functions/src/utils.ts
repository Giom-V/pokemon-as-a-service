import * as admin from 'firebase-admin'

const db = admin.firestore()

exports.getPokemonDetails = async (key: string) => {
  const doc = await db.collection('badges').doc(key).get()
  const {species, pokedex} = doc.data();
  return {species, pokedex}
}

exports.getPokemonBadge = (key: string) => {
  return `https://firebasestorage.googleapis.com/v0/b/` +
  `pokemon-of-the-week.appspot.com/o/badges%2F${key}.png` +
  `?alt=media&token=cbe2b867-cf92-4719-bff8-33f2d9ddfee7`
}

exports.getItemBadge = (key: string) => {
  return `https://firebasestorage.googleapis.com/v0/b/` +
    `pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-${key}.png` +
    `?alt=media`
}

exports.middleware = (res) => {
  res.set('Access-Control-Allow-Origin', "*")
  res.set('Access-Control-Allow-Methods', 'POST')
}

exports.randomItem = (array: any[]) => {
  return array[Math.floor(array.length * Math.random())]
}

exports.delay = async function(length: number) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve()
    }, length)
  })
}

export interface IBadge {
  id: number
  form: string
  gender: 'male' | 'female' | ''
  shiny: boolean
}

export class Badge implements IBadge {
  id: number
  form: string
  gender: 'male' | 'female' | ''
  shiny: boolean

  static toBadge(badgeString: string): IBadge {
    const [potw, id, ...params] = badgeString.split('-')
    const badge: IBadge = {
      id: parseInt(id),
      form: params.filter(param => { 
        return param !== 'shiny' && param !== 'male' && param !== 'female'
      })[0],
      gender: params.includes('male') ? 'male' : params.includes('female') ? 'female' : '',
      shiny: params.includes('shiny')
    }
    return badge
  }

  static toExtraLabel(id: string) {
    const badge = Badge.toBadge(id)
    if (badge.shiny) return '(Shiny)'
    if (badge.gender === 'male') return 'Male'
    if (badge.gender === 'female') return 'Female'
    if (badge.form) {
        return badge.form.substring(0,1).toUpperCase() + badge.form.substring(1)
    }
    return ''
  }

  static toSimpleString(badge: string) {
    // potw-201-a
    // ^^^^^^^^
    return badge.substring(0, 8)
  }

  static toString(badge: IBadge) {
    return `potw-${badge.id}`
      + (badge.form ? `-${badge.form}` : '')
      + (badge.gender ? `-${badge.gender}` : '')
      + (badge.shiny ? `-shiny` : '')
  }

  static containsSpecies(badgeList: string[], speciesString: string): boolean {
    const species = Badge.toBadge(speciesString)
    for (const badgeString of badgeList) {
      const badge = Badge.toBadge(badgeString)
      if (badge.id === species.id) {
        return true
      }
    }
    return false
  }

  static containsExactSpecies(badgeList: string[], speciesString: string) {
    // Prefers exact searches but will be fuzzy
    const species = Badge.toBadge(speciesString)
    for (const badgeString of badgeList) {
      const badge: Badge = Badge.toBadge(badgeString)
      if (Badge.toString(species) === Badge.toSimpleString(Badge.toString(badge))) {
        return true
      }
      if (speciesString === badge.toString()) {
        return true
      }
    }
    return false
  }

  static indexOfSpecies(badgeList: string[], speciesString: string): number {
    const species = Badge.toBadge(speciesString)
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      const badge = Badge.toBadge(badgeString)
      if (badge.id === species.id) {
        return i
      }
    }
    return -1
  }

  static indexOfExactSpecies(badgeList: string[], speciesString: string): number {
    const species = Badge.toBadge(speciesString)
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      const badge = Badge.toBadge(badgeString)
      if (Badge.toString(species) === Badge.toSimpleString(Badge.toString(badge))) {
        return i
      }
      if (speciesString === badge.toString()) {
        return i
      }
    }
    return -1
  }

  static countOfSpecies(badgeList: string[], speciesString: string): number {
    let count = 0
    const species = Badge.toBadge(speciesString)
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      const badge = Badge.toBadge(badgeString)
      if (badge.id === species.id) {
        count++
      }
    }
    return count
  }
}
