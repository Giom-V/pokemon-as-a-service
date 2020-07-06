"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const badge_1 = require("./badge");
// https://pokemon-of-the-week.firebaseapp.com/dowsing?FpDkDv9bHqJ91XupNWGt
exports.CLEAR_BELL = 'yTIJvMaSvvpsjdLQ0nsE';
exports.SQUIRTBOTTLE = 's233iymSHWm4HxT3Q2M4';
exports.POKEDOLL = '36NAlRfdNYXVi0Nh2Xvz';
exports.DEVONSCOPE = 'anOUNkH5HIfmTJJW0gbU';
exports.MAGNETTRAIN_PASS = 'C4Nkyuy7Dsdpoutsv3K9';
exports.MEW = 'RDYwoV8ZGOpBSdrp7vUc'; // Truck
exports.MEWTWO = 'mKB5KRO0zXgdYRX5IT9u'; // Air Mail
exports.FAB_MAIL = 'Xv6mAuwg9cnNykghYYEl';
exports.DREAM_MAIL = 'geEzpCyuSiPxeaVUuCen';
exports.BEAD_MAIL = 'hDcDXWmJgszg2w01NsYT';
exports.LUGIA = 'nYMmUHukrSWQA6dKVhT9';
exports.HO_OH = 'acEfMaNcEAbk3ZHOUJUn';
exports.GS_BALL = 'uKy8bueq7RfB2Ia6akfq';
exports.RED_ORB = 'JuCHMym4GZdwCHJeq9bw';
exports.GROUDON = 'vf0sLO0DvvXFDvb23mlf';
exports.BLUE_ORB = 'VGYhxusMAeeqQHuOW3Ew';
exports.KYOGRE = 'oscgmHCCtAgoVD15KG1e';
exports.RAYQUAZA = 'KT67Urw7EtzXitZ4KFa0';
exports.JIRACHI = 'BZNDy1Hccc6xO03MdStA';
exports.DEOXYS = 'Xv1vMdFBFFqitJNgmPrU';
exports.DEOXYS_ATK = 'BillPRwi517H2SsXdXk6';
exports.DEOXYS_DEF = 'aCSab2jD3CkpIKUqmMp7';
exports.DEOXYS_SPE = 'xdDzQkmHNctK2tLbGwd7';
exports.REGICE = 'ggJHm8iE2YI0bxlyXxjo';
exports.REGIROCK = '4rIca77rI58p349pgWEK';
exports.REGISTEEL = 'u77F1gEHfRe5kbMN5hP5';
exports.SHINY_CHARM = '93Nj1QmwJlx8eGW9Vq18';
exports.CATCH_CHARM_RBY = 'yuQPa32crRiPBJvi9HU9';
exports.CATCH_CHARM_GSC = 'LcyYjBeK4KAq1BkYgzlx';
exports.KEY_ITEM_QUESTS = [{
        docId: exports.SQUIRTBOTTLE,
        badge: 'potw-item-squirtbottle',
        title: 'Encountering a Weird Tree',
        hint: ['A weird tree stands in your way. Looks like it needs water.']
    }, {
        docId: exports.POKEDOLL,
        badge: 'potw-item-pokedoll',
        title: 'Finding a Lost Doll',
        hint: ['A little girl has put up a poster for a missing doll near the train station.']
    }, {
        docId: exports.DEVONSCOPE,
        badge: 'potw-item-devonscope',
        title: 'Seeing the Unseeable',
        hint: ['Can you identify the invisible force blocking your path?']
    }];
exports.LEGENDARY_ITEM_QUESTS = [{
        docId: exports.MEWTWO,
        badge: 'potw-item-airmail',
        title: 'Cinnabar Island Journals',
        hint: ['There are lost pages from an old journal. Can they all be recovered?']
    }, {
        docId: exports.MEW,
        badge: 'potw-encounter-truck',
        title: 'Mysterious Truck',
        hint: ['Is something underneath the truck? May need to push it out of the way.']
    }, {
        docId: exports.CLEAR_BELL,
        badge: 'potw-item-clearbell',
        title: 'Collect the Clear Bell',
        hint: ['Try your luck at trivia knowledge on the radio.']
    }, {
        docId: exports.LUGIA,
        badge: 'potw-item-silverwing',
        title: 'The Pristine Silver Wing',
        hint: ['It has been said that a mysterious creature will present itself to strong trainers holding the wing.']
    }, {
        docId: exports.HO_OH,
        badge: 'potw-item-rainbowwing',
        title: 'The Brilliant Rainbow Wing',
        hint: ['Myths state that a strong creature will show itself to trainers who are strong while holding the wing.']
    }, {
        docId: exports.GS_BALL,
        badge: 'potw-item-gsball',
        title: 'The Foresty Shrine',
        hint: ['You want to build a small wooden shrine in the woods. You will need to collect some materials.']
    }];
exports.POKEDEX_QUESTS = [{
        docId: exports.CATCH_CHARM_RBY,
        badge: 'potw-item-catchingcharm-rby',
        title: 'Kanto Catching Charm',
        hint: ['Professor Oak will award you this charm when you catch 60 or more Pokemon from Kanto.'],
    }, {
        docId: exports.CATCH_CHARM_GSC,
        badge: 'potw-item-catchingcharm-gsc',
        title: 'Johto Catching Charm',
        hint: ['Professor Elm will award you this charm when you catch 40 or more Pokemon from Johto.']
    }, {
        docId: exports.SHINY_CHARM,
        badge: 'potw-item-shinycharm',
        title: 'Shiny Charm',
        hint: ['You will receive this charm when you have registered every Pokemon in your Pokedex.']
    }];
exports.GLOBAL_QUESTS = [{
        docId: 'unavailable',
        badge: 'potw-151-shiny',
        title: 'Shiny Mew Raids',
        count: 750000,
        hint: ['A global pot of 750,000 Pokeballs will unlock a day of Shiny Mew raids.']
    }];
exports.ONEP_ACHIEVEMENTS = [{
        badge: 'potw-dex-kanto',
        title: `Oak's Evaluation`,
        condition: ({ pokedex }) => {
            return pokedex.kanto >= 151;
        },
        hint: ['Professor Oak wants you to find all the Pokemon in Kanto'],
    }, {
        badge: 'potw-dex-johto',
        title: `Elm's Evaluation`,
        condition: ({ pokedex }) => {
            return pokedex.johto >= 100;
        },
        hint: ['Professor Elm wants you to find all the Pokemon in Johto'],
    }, {
        badge: 'potw-201-a',
        title: 'The Mysterious Ways of the Unown',
        condition: ({ currentBadges }) => {
            const unownSet = new Set();
            currentBadges.forEach(id => {
                const badge = badge_1.Badge.toBadge(id);
                const isUnown = badge.id === 201; // Unown
                if (isUnown) {
                    unownSet.add(badge.form);
                }
            });
            return unownSet.size === 28;
        },
        hint: ['Can you find all of the Unown?']
    }];
exports.COMMUNITY_ACHIEVEMENTS = [{
        badge: 'potw-010',
        title: 'Bug Catcher',
        condition: ({ battleSpecies }) => {
            let comboCount = 0;
            let maxCount = 0;
            for (const species of battleSpecies) {
                if (species === 10) { // Caterpie
                    comboCount++;
                    if (comboCount > maxCount) {
                        maxCount = comboCount;
                    }
                }
                else {
                    comboCount = 0;
                }
            }
            if (maxCount >= 255) { // Caterpie achievement
                return true;
            }
            return false;
        },
        hint: ['Send 255+ Caterpie to the Battle Stadium']
    }, {
        badge: 'potw-152',
        title: 'Chonkorita',
        condition: ({ currentBadges }) => {
            return currentBadges.filter(pkmn => badge_1.Badge.toBadge(pkmn).id === 152).length >= 255;
        },
        hint: ['Collect 255+ Chikorita']
    }];
// [key]: Species
exports.DITTOS = {
    'eumLWmbJz5bTJtP3g9d1': 'Bulbasaur',
    'fkRVdArfT9Ar6LSBf9UO': 'Charmander',
    'jPtqR5h7bhZCQCWS0qdk': 'Squirtle',
    'ZgfdGOEsnr5Xa7DIjFBB': 'Caterpie',
    'i6JxFNB0vflDn6EVCzCK': 'Weedle',
    '9pMpzklpko0uWo9LxXG6': 'Chikorita',
    'tv035IHt8ZXhiHbrcL9p': 'Cyndaquil',
    'E37CUdJXNmD0EjHmv5BS': 'Totodile',
    'Wp3NrkugXF5oDtAA2x4R': 'Treecko',
    'O6RiCJARLgrlcKFiIF9I': 'Torchic',
    'NKWk2SSzfDR1GBuw5Gte': 'Mudkip',
};
//# sourceMappingURL=quests.js.map