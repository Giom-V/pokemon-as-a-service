import { datastore } from "./pokemon";
import * as P from './type-pokemon';
const friendshipList = [
    P.Golbat, P.Chansey, P.Eevee, P.Pichu, P.Cleffa, P.Igglybuff, P.Togepi,
    P.Azurill,
];
const friendshipPokemon = {
    [P.Golbat]: {
        badge: P.Crobat
    },
    [P.Chansey]: {
        badge: P.Blissey
    },
    [P.Eevee]: (hours) => {
        if (hours > 6 && hours < 18) {
            return {
                badge: P.Espeon,
            };
        }
        else {
            return {
                badge: P.Umbreon,
            };
        }
    },
    [P.Pichu]: {
        badge: P.Pikachu,
    },
    [P.Cleffa]: {
        badge: P.Clefairy,
    },
    [P.Igglybuff]: {
        badge: P.Jigglypuff,
    },
    [P.Togepi]: {
        badge: P.Togetic,
    },
    [P.Azurill]: {
        badge: P.Marill
    },
};
function getPokemonLevel(level) {
    return Object.entries(datastore).filter(([key, value]) => {
        if (value.levelAt <= level) {
            return true;
        }
        return false;
    }).map(([key, _]) => key);
}
const randomItem = (array) => {
    return array[Math.floor(array.length * Math.random())];
};
function getPokemonMap(level) {
    const map = {};
    Object.entries(datastore).forEach(([key, value]) => {
        if (value.levelAt <= level) {
            if (Array.isArray(value.levelTo)) {
                map[key] = {
                    badge: randomItem(value.levelTo)
                };
            }
            else {
                map[key] = {
                    badge: value.levelTo
                };
            }
        }
    });
    return map;
}
export const ItemAvailability = {
    firestone: {
        filter: [
            P.Vulpix,
            P.Growlithe,
            P.Eevee,
        ],
        pokemon: {
            [P.Vulpix]: {
                badge: P.Ninetales,
            },
            [P.Growlithe]: {
                badge: P.Arcanine,
            },
            [P.Eevee]: {
                badge: P.Flareon
            },
        },
        usable: () => true,
    },
    leafstone: {
        filter: [
            P.Gloom,
            P.Weepinbell,
            P.Exeggcute,
            P.Nuzleaf,
        ],
        pokemon: {
            [P.Gloom]: {
                badge: P.Vileplume,
            },
            [P.Weepinbell]: {
                badge: P.Victreebel,
            },
            [P.Exeggcute]: {
                badge: P.Exeggutor,
            },
            [P.Nuzleaf]: {
                badge: P.Shiftry,
            }
        },
        usable: () => true,
    },
    thunderstone: {
        filter: [
            P.Pikachu,
            P.Eevee,
        ],
        pokemon: {
            [P.Pikachu]: {
                badge: P.Raichu,
            },
            [P.Eevee]: {
                badge: P.Jolteon,
            }
        },
        usable: () => true,
    },
    waterstone: {
        filter: [
            P.Poliwhirl,
            P.Shellder,
            P.Staryu,
            P.Eevee,
            P.Lombre,
        ],
        pokemon: {
            [P.Poliwhirl]: {
                badge: P.Poliwrath,
            },
            [P.Shellder]: {
                badge: P.Cloyster,
            },
            [P.Staryu]: {
                badge: P.Starmie,
            },
            [P.Eevee]: {
                badge: P.Vaporeon,
            },
            [P.Lombre]: {
                badge: P.Ludicolo,
            }
        },
        usable: () => true,
    },
    moonstone: {
        filter: [
            P.Nidorina,
            P.Nidorino,
            P.Clefairy,
            P.Jigglypuff,
            P.Skitty,
        ],
        pokemon: {
            [P.Nidorina]: {
                badge: P.Nidoqueen,
            },
            [P.Nidorino]: {
                badge: P.Nidoking,
            },
            [P.Clefairy]: {
                badge: P.Clefable,
            },
            [P.Jigglypuff]: {
                badge: P.Wigglytuff,
            },
            [P.Skitty]: {
                badge: P.Delcatty,
            },
        },
        usable: () => true,
    },
    sunstone: {
        filter: [
            P.Gloom,
            P.Sunkern,
        ],
        pokemon: {
            [P.Gloom]: {
                badge: P.Bellossom,
            },
            [P.Sunkern]: {
                badge: P.Sunflora,
            },
        },
        usable: () => true,
    },
    protein: {
        filter: [
            P.Tyrogue
        ],
        pokemon: {
            [P.Tyrogue]: {
                badge: P.Hitmonlee,
            }
        },
        usable: () => true,
    },
    iron: {
        filter: [
            P.Tyrogue
        ],
        pokemon: {
            [P.Tyrogue]: {
                badge: P.Hitmonchan,
            }
        },
        usable: () => true,
    },
    carbos: {
        filter: [
            P.Tyrogue,
        ],
        pokemon: {
            [P.Tyrogue]: {
                badge: P.Hitmontop,
            }
        },
        usable: () => true,
    },
    pomeg: {
        filter: friendshipList,
        pokemon: friendshipPokemon,
        usable: (badge, currentBadges) => {
            // Check that this is not a recent Pokemon
            if (currentBadges.indexOf(badge) > currentBadges.length - 5) {
                console.warn('This Pokemon needs to spend more time with you');
                return false;
            }
            return true;
        },
    },
    kelpsy: {
        filter: friendshipList,
        pokemon: friendshipPokemon,
        usable: (badge, currentBadges) => {
            // Check that this is not a recent Pokemon, but more recent
            if (currentBadges.indexOf(badge) > currentBadges.length - 3) {
                console.warn('This Pokemon needs to spend more time with you');
                return false;
            }
            return true;
        },
    },
    prismscale: {
        filter: [
            P.Feebas,
        ],
        pokemon: {
            [P.Feebas]: {
                badge: P.Milotic,
            }
        },
        usable: () => true,
    },
    'tm-Rollout': {
        filter: [P.Lickitung],
        pokemon: {
            [P.Lickitung]: {
                badge: P.Lickilicky,
            }
        },
        usable: () => true,
    },
    'tr-Mimic': {
        filter: [P.Bonsly, P.Mime_Jr],
        pokemon: {
            [P.Bonsly]: {
                badge: P.Sudowoodo,
            },
            [P.Mime_Jr]: {
                badge: P.Mr_Mime,
            }
        },
        usable: () => true
    },
    expcandyxs: {
        // 4/(x * .75) <= 1/2, x ~ 12
        filter: getPokemonLevel(12),
        pokemon: getPokemonMap(12),
        usable: () => true
    },
    expcandys: {
        // 4/(x * .5) <= 1/2, x ~ 16
        filter: getPokemonLevel(16),
        pokemon: getPokemonMap(16),
        usable: () => true
    },
    expcandym: {
        // 4/(x * .33) <= 1/2, x ~ 24
        filter: getPokemonLevel(24),
        pokemon: getPokemonMap(24),
        usable: () => true
    },
    expcandyl: {
        // 4/(x * .25) <= 1/2, x ~ 36
        filter: getPokemonLevel(36),
        pokemon: getPokemonMap(36),
        usable: () => true
    },
    expcandyxl: {
        // 4/(x * .15) <= 1/2, x ~ 54
        filter: getPokemonLevel(54),
        pokemon: getPokemonMap(54),
        usable: () => true
    },
    rarecandy: {
        // x = yes
        filter: getPokemonLevel(100),
        pokemon: getPokemonMap(100),
        usable: () => true
    },
};
//# sourceMappingURL=items-availablity.js.map