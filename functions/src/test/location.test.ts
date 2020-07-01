import { LocationDoc } from "../db-types";
import test from "ava";

export const PLACEHOLDER_SANDSTORM: LocationDoc = {
  feebas: false,
  forecast: 'Sandstorm',
  label: 'Placeholder',
  region: 'Asia', terrain: 'Bay',
  regice: false, regirock: false, registeel: false,
  weatherSpring: new Map(),
  weatherSummer: new Map(),
  weatherAutumn: new Map(),
  weatherWinter: new Map(),
}

test('Placeholder', t => {
  t.false(PLACEHOLDER_SANDSTORM.feebas)
})
