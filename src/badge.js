import * as Pkmn from './pokemon';
export const pokemonForms = ['', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',
    'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u',
    'v', 'w', 'x', 'y', 'z', '?', '!', 'sunny', 'rainy', 'snowy',
    'attack', 'defense', 'speed', 'plant', 'sandy', 'trash',
    'overcast', 'sunshine', 'westsea', 'eastsea', 'altered', 'origin', 'land', 'sky',
    'fan', 'frost', 'heat', 'mow', 'wash'];
export function Pokemon(id, other) {
    const pkmn = Badge.toBadge(id);
    pkmn.gender = other.gender;
    pkmn.variant = other.var;
    pkmn.shiny = other.shiny;
    pkmn.form = other.form;
    return Badge.toString(pkmn);
}
export class Badge {
    static toBadge(badgeString) {
        const [potw, id, ...params] = badgeString.split('-');
        const badge = {
            id: parseInt(id),
            form: params.filter(param => {
                return param !== 'shiny'
                    && param !== 'male'
                    && param !== 'female'
                    && param.substring(0, 3) !== 'var';
            })[0] || '',
            gender: params.includes('male') ? 'male' : params.includes('female') ? 'female' : '',
            shiny: params.includes('shiny'),
        };
        const variations = params.filter(param => {
            return param.substring(0, 3) === 'var';
        })[0];
        if (variations) {
            badge.variant = parseInt(variations.substring(3)); // "var0" -> 0
        }
        return badge;
    }
    static toLabel(key) {
        const species = Pkmn.get(key);
        if (!species) {
            return undefined;
        }
        const badge = Badge.toBadge(key);
        let res = Pkmn.get(key).species;
        if (badge.form && pokemonForms.includes(badge.form)) {
            res += ' ' + badge.form.substring(0, 1).toUpperCase() + badge.form.substring(1);
        }
        if (badge.variant !== undefined) {
            const superscripts = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
            res += `${superscripts[badge.variant]}`;
        }
        if (badge.gender === 'male')
            res += ' Male';
        if (badge.gender === 'female')
            res += ' Female';
        if (badge.shiny)
            res += ' (Shiny)';
        return res;
    }
    static toSimpleString(badge) {
        // potw-201-a
        // ^^^^^^^^
        return badge.substring(0, 8);
    }
    static toString(badge) {
        const string = `potw-${badge.id.toString().padStart(3, '0')}`
            + (badge.form ? `-${badge.form}` : '')
            + (badge.gender ? `-${badge.gender}` : '')
            + (badge.shiny ? `-shiny` : '')
            + (badge.variant !== undefined ? `-var${badge.variant}` : '');
        return string;
    }
    static toSprite(id) {
        const badge = Badge.toBadge(id);
        // Encode to support `potw-201-?`
        return encodeURIComponent(`potw-${badge.id.toString().padStart(3, '0')}`
            + (badge.form ? `-${badge.form}` : '')
            + (badge.gender ? `-${badge.gender}` : '')
            + (badge.shiny ? `-shiny` : ''));
    }
    static containsSpecies(badgeList, speciesString) {
        const species = Badge.toBadge(speciesString);
        for (const badgeString of badgeList) {
            const badge = Badge.toBadge(badgeString);
            if (badge.id === species.id) {
                return true;
            }
        }
        return false;
    }
    static containsExactSpecies(badgeList, speciesString) {
        return Badge.exactSpecies(badgeList, speciesString).length > 0;
    }
    static indexOfSpecies(badgeList, speciesString) {
        const species = Badge.toBadge(speciesString);
        for (let i = 0; i < badgeList.length; i++) {
            const badgeString = badgeList[i];
            const badge = Badge.toBadge(badgeString);
            if (badge.id === species.id) {
                return i;
            }
        }
        return -1;
    }
    static exactSpecies(badgeList, speciesString) {
        // Prefers exact searches but will be fuzzy
        let count = [];
        const species = Badge.toBadge(speciesString);
        badgeList.forEach((badgeString, index) => {
            const badge = Badge.toBadge(badgeString);
            if (species.form.length > 0 && species.form !== badge.form) {
                return;
            }
            if (species.variant !== undefined && species.variant !== badge.variant) {
                return;
            }
            if (species.id === badge.id && species.shiny === badge.shiny) {
                count.push(index);
                return;
            }
            if (speciesString === Badge.toSimpleString(badgeString)) {
                count.push(index);
                return;
            }
            if (speciesString === badgeString) {
                count.push(index);
                return;
            }
        });
        return count;
    }
    static indexOfExactSpecies(badgeList, speciesString) {
        const speciesIndices = Badge.exactSpecies(badgeList, speciesString);
        if (speciesIndices.length) {
            return speciesIndices[0];
        }
        return -1;
    }
    static countOfSpecies(badgeList, speciesString) {
        let count = 0;
        const species = Badge.toBadge(speciesString);
        for (let i = 0; i < badgeList.length; i++) {
            const badgeString = badgeList[i];
            const badge = Badge.toBadge(badgeString);
            if (badge.id === species.id) {
                count++;
            }
        }
        return count;
    }
    static countOfExactSpecies(badgeList, speciesString) {
        return Badge.exactSpecies(badgeList, speciesString).length;
    }
    static setOfSpecies(badgeList, speciesString) {
        const set = new Set();
        for (let i = 0; i < badgeList.length; i++) {
            const badgeString = badgeList[i];
            if (speciesString === badgeString) {
                set.add(badgeString);
            }
            if (speciesString === Badge.toSimpleString(badgeString)) {
                set.add(badgeString);
            }
        }
        return [...set];
    }
    static setOfExactSpecies(badgeList, speciesString) {
        const set = new Set();
        const exactSpecies = Badge.exactSpecies(badgeList, speciesString);
        for (let i = 0; i < exactSpecies.length; i++) {
            set.add(badgeList[exactSpecies[i]]);
        }
        return [...set];
    }
}
//# sourceMappingURL=badge.js.map