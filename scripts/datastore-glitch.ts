/**
 * Script thanks to snthomas@
 * See b/270724539
 */
import { Potw } from "../shared/src/badge2";
import { Badge } from "../shared/src/badge3";
import { datastore, get } from "../shared/src/pokemon";
import { PokemonId } from "../shared/src/pokemon/types";

function* enumerate(iterable, iter_start=0, iter_step=1) {
  let i = iter_start;
  for (const it of iterable) {
    yield [i, it];
    i += iter_step;
  }
}

const mapping = Object.keys(datastore).reduce((acc, k)=>{
    let {gender, syncableForms, novelMoves, shiny, needForm} = get(k)!;
    let to_test = [k];
    for (const [variant, moves] of enumerate(novelMoves??[])) {
        if (moves?.length) to_test.push(Potw(k as any, {var: variant as any as number}));
    }
    if (gender?.length) {
        to_test = gender.map(gender=>to_test.map(pkmn=>Potw(pkmn as any, {gender}))).flat(); 
    }
    if (needForm && syncableForms?.length) {
        to_test = syncableForms.map(form=>to_test.map(pkmn=>Potw(pkmn as any, {form}))).flat(); 
    }
    if (shiny !== 'FALSE') {
        to_test = [false, true].map(shiny=>to_test.map(pkmn=>Potw(pkmn as any, {shiny}))).flat(); 
    }
    for (const legacy of to_test) {
        const { key } = get(legacy)!;
        if (k===key || acc[k]?.[key]) continue;
        acc[k] ??= {};
        acc[k][key] = Badge.fromLegacy(legacy).toLabel();
    }
    return acc;
}, {});

console.log(mapping)
