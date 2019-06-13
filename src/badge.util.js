export class Badge {
    static toBadge(badgeString) {
      const [potw, id, ...params] = badgeString.split('-')
      const badge = {
        id: parseInt(id),
        form: params.filter(param => { 
          param !== 'shiny' && param !== 'm' && param !== 'f'
        })[0],
        gender: params.includes('m') ? 'm' : params.includes('f') ? 'f' : '',
        shiny: params.includes('shiny')
      }
      return badge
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