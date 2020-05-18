import * as Pkmn from './pokemon';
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
        return `${Pkmn.get(key).species} ${Badge.toExtraLabel(key)}`;
    }
    static toExtraLabel(id) {
        const badge = Badge.toBadge(id);
        let res = '';
        if (badge.shiny)
            res += '(Shiny)';
        if (badge.gender === 'male')
            res += 'Male';
        if (badge.gender === 'female')
            res += 'Female';
        if (badge.form) {
            res += badge.form.substring(0, 1).toUpperCase() + badge.form.substring(1);
        }
        if (badge.variant) {
            const superscripts = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶', '⁷', '⁸', '⁹'];
            res += `${superscripts[badge.variant]}`;
        }
        return res;
    }
    static toSimpleString(badge) {
        // potw-201-a
        // ^^^^^^^^
        return badge.substring(0, 8);
    }
    static toString(badge) {
        return `potw-${badge.id.toString().padStart(3, '0')}`
            + (badge.form ? `-${badge.form}` : '')
            + (badge.gender ? `-${badge.gender}` : '')
            + (badge.shiny ? `-shiny` : '')
            + (badge.variant ? `-var${badge.variant}` : '');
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
        return Badge.countOfExactSpecies(badgeList, speciesString) > 0;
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
    static indexOfExactSpecies(badgeList, speciesString) {
        const species = Badge.toBadge(speciesString);
        for (let i = 0; i < badgeList.length; i++) {
            const badgeString = badgeList[i];
            const badge = Badge.toBadge(badgeString);
            if (species.form.length > 0 && species.form !== badge.form) {
                continue;
            }
            if (species.variant && species.variant !== badge.variant) {
                continue;
            }
            if (species.id === badge.id && species.shiny === badge.shiny) {
                return i;
            }
            if (speciesString === Badge.toSimpleString(badgeString)) {
                return i;
            }
            if (speciesString === badgeString) {
                return i;
            }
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
        // Prefers exact searches but will be fuzzy
        let count = 0;
        const species = Badge.toBadge(speciesString);
        for (const badgeString of badgeList) {
            const badge = Badge.toBadge(badgeString);
            if (species.form.length > 0 && species.form !== badge.form) {
                continue;
            }
            if (species.variant && species.variant !== badge.variant) {
                continue;
            }
            if (species.id === badge.id && species.shiny === badge.shiny) {
                count++;
                continue;
            }
            if (speciesString === Badge.toSimpleString(badgeString)) {
                count++;
                continue;
            }
            if (speciesString === badgeString) {
                count++;
                continue;
            }
        }
        return count;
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
}
//# sourceMappingURL=badge.js.map