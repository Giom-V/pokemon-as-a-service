import { Move, Pokemon, Stat } from "./types"

export type TargetingLogic = (self: Pokemon, turnCount: number, targets: Pokemon[]) => Pokemon
export type MoveLogic = (self: Pokemon, turnCount: number, inTurnCount: number) => Move | undefined

export type Nature = 'Adamant' | 'Neutral'

export const statAdjustment: Record<Nature, {buff?: Stat, nerf?: Stat}> = {
  Adamant: { buff: 'attack', nerf: 'spAttack' },
  Neutral: {},
}

export const targetingLogic: Record<Nature, TargetingLogic> = {
  Adamant: (_, __, t) => t[0],
  Neutral: (_, __, t) => t[0],
}

export const moveLogic: Record<Nature, MoveLogic> = {
  Adamant: (s) => s.movepool[0],  
  Neutral: (s) => s.movepool[0],  
}