import { Injectable } from '@angular/core';
import { CelSpec, TextFormatter } from '@fleker/cel-js';
import { Badge } from '../../../../shared/src/badge3';
import { get, getAllPreEvolutions, getAllEvolutions } from '../../../../shared/src/pokemon';
import { PokemonId } from '../../../../shared/src/pokemon/types';
import { MoveTypeMap } from '../../../../shared/src/type-move-meta';
import { FirebaseService } from './firebase.service';

type Entries = [PokemonId, number][]

@Injectable({
  providedIn: 'root'
})
export class CelServiceService {
  // worker: Worker
  customTags: string[] = []

  constructor(private firebase: FirebaseService) {
    this.firebase.subscribeUser(user => {
      if (user) {
        this.customTags = user.customTags ?? []
      }
    })
    // if (!window.Worker) {
    //   console.error('This browser does not have a web worker. CEL is not supported.')
    // }
    // this.worker = new Worker('/assets/cel.js', {type: 'module'})
  }

  run(inputEntries: Entries, expr: string) {
    if (!expr || !expr.length) expr = 'true'
    const celSpec = new CelSpec()
    const ast = celSpec.toAST(expr, {});
    const filteredEntries = inputEntries.filter(entry => {
      // Create CEL-compatible bindings
      const badge = new Badge(entry[0])
      const pkmn = get(badge.toLegacyString())

      const species = pkmn.species.replace(/[♀]/g, 'Female').replace(/[♂]/g, 'Male')

      const tags = (() => {
        const allTags = []
        if (badge.defaultTags) {
          allTags.push(...badge.defaultTags)
        }
        if (badge.tags) {
          for (const tagId of badge.tags) {
            allTags.push(this.customTags[tagId])
          }
        }
        return allTags
      })()

      if (badge.toString() === '8y#gfY_' as PokemonId) {
        console.log(badge, pkmn)
      }
      
      const family = [...getAllPreEvolutions(badge.toLegacyString()),
          ...getAllEvolutions(badge.toLegacyString()), badge.toLegacyString()]
          .map(x => x.replace(/[?]/, 'Question').replace(/[!]/, 'Exclamation')) // Unown fix
      if (badge.toLegacyString() === 'potw-133' || badge.toLegacyString() === 'potw-134') {
        console.debug('Family', badge.toLegacyString(), family)
      }

      const bindings = {
        species: `"${species}"`,
        id: `${badge.id}`,
        shiny: `${badge.personality.shiny}`,
        affectionate: `${badge.personality.affectionate}`,
        // FIXME Hack for Unown
        form: `'${badge.personality.form?.replace(/[?]/, 'Question').replace(/[!]/, 'Exclamation')}'`,
        gender: `'${badge.personality.gender}'`,
        moves: Array.isArray(pkmn.move) ?
          `[${pkmn.move.map(m => `"${MoveTypeMap[m].name}", `).join('')}]` :
          `["${pkmn.move}"]`,
        tms: `[${pkmn.moveTMs.map(m => `"${m}", `).join('')}]`,
        family: `[${family.map(m => `"${m}", `).join('')}]`,
        types: pkmn.type2 ?
          `["${pkmn.type1}", "${pkmn.type2}"]` :
          `["${pkmn.type1}"]`,
        var: `${badge.personality.variant || null}`,
        count: `${entry[1]}`,
        tags: `[${tags.map(t => `"${t}", `).join('')}]`,
        ball: `"${badge.personality.pokeball}"`,
        location: `"${badge.personality.location}"`,
        egg: Array.isArray(pkmn.eggGroup) ?
          `[${pkmn.eggGroup.map(m => `"${m}", `).join('')}]` :
          `["${pkmn.eggGroup}"]`,
      }

      if (badge.toString() === '8y#gfY_' as PokemonId) {
        console.log(bindings)
      }

      const bindingsAst = (() => {
        if (!bindings) return {}
        const tf = new TextFormatter({}, bindings)
        let res = {}
        for (const [key, entry] of Object.entries(bindings)) {
          const entryAst = celSpec.toAST(`${entry}`)
          try {
            const entryCel = tf.format(entryAst)
            res[key] = entryCel
          } catch (e) {
            console.error(`Cannot CEL bind ${key} as ${entry} at ${badge.toString()}: ${e}`)
          }
        }
        return res
      })()
      const tf = new TextFormatter({}, bindingsAst)
      const cel = tf.format(ast) as any
      if (cel.bool_value) {
        return true
      }
      return false
    })
    return filteredEntries
    // this.worker.postMessage([inputEntries, celSearch])
    // return new Promise((res, rej) => {
    //   this.worker.onmessage = (data) => {
    //     res(data)
    //   }
    //   this.worker.onerror = (err) => {
    //     rej(err)
    //   }
    //   this.worker.onmessageerror = (err) => {
    //     rej(err)
    //   }
    // })
  }
}
