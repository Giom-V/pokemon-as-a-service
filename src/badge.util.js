export class Badge {
    static toBadge(badgeString) {
      const [potw, id, ...params] = badgeString.split('-')
      const badge = {
        id: parseInt(id),
        form: params.filter(param => { 
          return param !== 'shiny' && param !== 'male' && param !== 'female'
        })[0],
        gender: params.includes('male') ? 'male' : params.includes('female') ? 'female' : '',
        shiny: params.includes('shiny')
      }
      return badge
    }

    static toExtraLabel(id) {
        const badge = Badge.toBadge(id)
        if (badge.shiny) return '(Shiny)'
        if (badge.gender === 'male') return 'Male'
        if (badge.gender === 'female') return 'Female'
        if (badge.form) {
            return badge.form.substring(0,1).toUpperCase() + badge.form.substring(1)
        }
        return ''
    }

    static toSimpleString(badge) {
        // potw-201-a
        // ^^^^^^^^
        return badge.substring(0, 8)
    }
  
    static toString(badge) {
      return `potw-${badge.id}`
        + (badge.form ? `-${badge.form}` : '')
        + (badge.gender ? `-${badge.gender}` : '')
        + (badge.shiny ? `-shiny` : '')
    }
  
    static containsSpecies(badgeList, speciesString) {
      const species = Badge.toBadge(speciesString)
      for (const badgeString of badgeList) {
        const badge = Badge.toBadge(badgeString)
        if (badge.id === species.id) {
          return true
        }
      }
      return false
    }

    static containsExactSpecies(badgeList, speciesString) {
      if (!badgeList) return false
      // Prefers exact searches but will be fuzzy
      for (const badgeString of badgeList) {
        if (speciesString === badgeString) {
          return true
        }
        if (speciesString === Badge.toSimpleString(badgeString)) {
          return true
        }
      }
      return false
    }
  
    static indexOfSpecies(badgeList, speciesString) {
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

    static countOfSpecies(badgeList, speciesString) {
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

    static countOfExactSpecies(badgeList, speciesString) {
      let count = 0
      for (let i = 0; i < badgeList.length; i++) {
        const badgeString = badgeList[i]
        if (speciesString === badgeString) {
          count++
        }
        if (speciesString === Badge.toSimpleString(badgeString)) {
          count++
        }
      }
      return count
    }

  static setOfSpecies(badgeList, speciesString) {
    const set = new Set();
    for (let i = 0; i < badgeList.length; i++) {
      const badgeString = badgeList[i]
      if (speciesString === badgeString) {
        set.add(badgeString)
      }
      if (speciesString === Badge.toSimpleString(badgeString)) {
        set.add(badgeString)
      }
    }
    return [...set]
  }
}
