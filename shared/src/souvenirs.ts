/**
 * @fileoverview A listing of souvenirs that can be returned as the held item
 * during encounters. Souvenirs require something that they can go inside first
 * such as soot being placed in a soot sack. These items can be collected as
 * the player travels around and used at a particular threshold.
 */

import { WeatherType } from "./locations-list";
import { SouvenirContainerId, SouvenirId } from "./type-item";

/**
 * A representation of a souvenir, some atomic item that can be collected as
 * a held item during encounters.
 */
export interface Souvenir {
  /**
   * The item being given.
   */
  item: SouvenirId | (() => SouvenirId)
  /**
   * The number of this item that will be found.
   */
  quantity: (weather: WeatherType) => number
}

/**
 * A map of souvenirs in the form of `collector: souvenir`,
 * eg. `'sootsack': {soot}`
 */
export const Souvenirs: Record<SouvenirContainerId, Souvenir> = {
  sootsack: {
    item: 'soot',
    quantity: (weather) => {
      const p = Math.random()
      if (weather === 'Rain' || weather === 'Thunderstorm') {
        return 1
      }
      if (weather === 'Sandstorm') {
        return p > 0.45 ? 3 : 1
      }
      return p > 0.85 ? 3 : 1
    }
  },
  zygardecube: {
    item: 'zygardecell',
    quantity: () => 1,
  },
  oddkeystone: {
    item: 'wisp',
    quantity: (weather) => {
      const p = Math.random()
      if (weather === 'Fog') {
        return p > 0.75 ? 2 : 1
      }
      return 1
    }
  }
}