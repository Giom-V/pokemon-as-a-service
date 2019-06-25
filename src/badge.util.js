export class Badge {
    static toBadge(badgeString) {
      const [potw, id, ...params] = badgeString.split('-')
      if (id === '201') {
          console.log(badgeString)
      }
      const badge = {
        id: parseInt(id),
        form: params.filter(param => { 
          return param !== 'shiny' && param !== 'm' && param !== 'f'
        })[0],
        gender: params.includes('m') ? 'm' : params.includes('f') ? 'f' : '',
        shiny: params.includes('shiny')
      }
      return badge
    }

    static toExtraLabel(id) {
        const badge = Badge.toBadge(id)
        if (badge.shiny) return '(Shiny)'
        if (badge.gender === 'm') return 'Male'
        if (badge.gender === 'f') return 'Female'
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
      // Prefers exact searches but will be fuzzy
      const species = Badge.toBadge(speciesString)
      for (const badgeString of badgeList) {
        const badge = Badge.toBadge(badgeString)
        if (Badge.toString(species) === Badge.toSimpleString(Badge.toString(badge))) {
          return true
        }
        if (speciesString === badge.toString()) {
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
  }