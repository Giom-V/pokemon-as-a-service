import { Location } from "../locations-list";
import test from "ava";

export const PLACEHOLDER_SANDSTORM: Location = {
  feebas: false,
  forecast: 'Sandstorm',
  label: 'Placeholder',
  region: 'Asia', terrain: 'Bay',
  regice: false, regirock: false, registeel: false,
  weatherSpring: {},
  weatherSummer: {},
  weatherAutumn: {},
  weatherWinter: {},
}

test('Placeholder', t => {
  t.false(PLACEHOLDER_SANDSTORM.feebas)
})
