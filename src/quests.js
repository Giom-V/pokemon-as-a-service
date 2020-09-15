import { Badge } from "./badge";
import * as P from './type-pokemon';
import * as L from "./legendary-quests";
// https://pokemon-of-the-week.firebaseapp.com/dowsing?FpDkDv9bHqJ91XupNWGt
export const CLEAR_BELL = 'yTIJvMaSvvpsjdLQ0nsE';
export const SQUIRTBOTTLE = 's233iymSHWm4HxT3Q2M4';
export const POKEDOLL = '36NAlRfdNYXVi0Nh2Xvz';
export const DEVONSCOPE = 'anOUNkH5HIfmTJJW0gbU';
export const MAGNETTRAIN_PASS = 'C4Nkyuy7Dsdpoutsv3K9';
export const MEW = 'RDYwoV8ZGOpBSdrp7vUc'; // Truck
export const MEWTWO = 'mKB5KRO0zXgdYRX5IT9u'; // Air Mail
export const FAB_MAIL = 'Xv6mAuwg9cnNykghYYEl';
export const DREAM_MAIL = 'geEzpCyuSiPxeaVUuCen';
export const BEAD_MAIL = 'hDcDXWmJgszg2w01NsYT';
export const LUGIA = 'nYMmUHukrSWQA6dKVhT9';
export const HO_OH = 'acEfMaNcEAbk3ZHOUJUn';
export const GS_BALL = 'uKy8bueq7RfB2Ia6akfq';
export const RED_ORB = 'JuCHMym4GZdwCHJeq9bw';
export const GROUDON = 'vf0sLO0DvvXFDvb23mlf';
export const BLUE_ORB = 'VGYhxusMAeeqQHuOW3Ew';
export const KYOGRE = 'oscgmHCCtAgoVD15KG1e';
export const RAYQUAZA = 'KT67Urw7EtzXitZ4KFa0';
export const JIRACHI = 'BZNDy1Hccc6xO03MdStA';
export const DEOXYS = 'Xv1vMdFBFFqitJNgmPrU';
export const DEOXYS_ATK = 'BillPRwi517H2SsXdXk6';
export const DEOXYS_DEF = 'aCSab2jD3CkpIKUqmMp7';
export const DEOXYS_SPE = 'xdDzQkmHNctK2tLbGwd7';
export const REGIROCK = '4rIca77rI58p349pgWEK';
export const REGICE = 'ggJHm8iE2YI0bxlyXxjo';
export const REGISTEEL = 'u77F1gEHfRe5kbMN5hP5';
export const SHINY_CHARM = '93Nj1QmwJlx8eGW9Vq18';
export const CATCH_CHARM_RBY = 'yuQPa32crRiPBJvi9HU9';
export const CATCH_CHARM_GSC = 'LcyYjBeK4KAq1BkYgzlx';
export const KEY_ITEM_QUESTS = [{
        docId: SQUIRTBOTTLE,
        badge: 'potw-item-squirtbottle',
        title: 'Encountering a Weird Tree',
        hint: ['A weird tree stands in your way. Looks like it needs water.']
    }, {
        docId: POKEDOLL,
        badge: 'potw-item-pokedoll',
        title: 'Finding a Lost Doll',
        hint: ['A little girl has put up a poster for a missing doll near the train station.']
    }, {
        docId: DEVONSCOPE,
        badge: 'potw-item-devonscope',
        title: 'Seeing the Unseeable',
        hint: ['Can you identify the invisible force blocking your path?']
    }];
export const LEGENDARY_ITEM_QUESTS = [{
        docId: MEWTWO,
        badge: 'potw-item-airmail',
        title: 'Cinnabar Island Journals',
        hint: ['There are lost pages from an old journal. Can they all be recovered?'],
        quest: L.Mewtwo,
    }, {
        docId: MEW,
        badge: 'potw-encounter-truck',
        title: 'Mysterious Truck',
        hint: ['Is something underneath the truck? May need to push it out of the way.']
    }, {
        docId: CLEAR_BELL,
        badge: 'potw-item-clearbell',
        title: 'Collect the Clear Bell',
        hint: ['Try your luck at trivia knowledge on the radio.']
    }, {
        docId: LUGIA,
        badge: 'potw-item-silverwing',
        title: 'The Pristine Silver Wing',
        hint: ['It has been said that a mysterious creature will present itself to strong trainers holding the wing.']
    }, {
        docId: HO_OH,
        badge: 'potw-item-rainbowwing',
        title: 'The Brilliant Rainbow Wing',
        hint: ['Myths state that a strong creature will show itself to trainers who are strong while holding the wing.']
    }, {
        docId: GS_BALL,
        badge: 'potw-item-gsball',
        title: 'The Foresty Shrine',
        hint: ['You want to build a small wooden shrine in the woods. You will need to collect some materials.']
    }, {
        docId: GROUDON,
        badge: 'potw-item-redorb',
        title: 'The Mystery of the Red Orb',
        hint: ['A trainer may give you a Red Orb if you prove yourself. What does it do?']
    }, {
        docId: KYOGRE,
        badge: 'potw-item-blueorb',
        title: 'The Legend of the Blue ORb',
        hint: ['A trainer may give you a Blue Orb if you prove yourself. What does it do?']
    }, {
        docId: REGIROCK,
        badge: 'potw-encounter-regir',
        title: 'Rocky Cavern',
        hint: ['A rocky cavern is rumored to appear in the midst of a sandstorm.']
    }, {
        docId: REGICE,
        badge: 'potw-encounter-regii',
        title: 'Icy Cavern',
        hint: ['The mirage of an ice cave is said to show up in the snow.']
    }, {
        docId: REGISTEEL,
        badge: 'potw-encounter-regis',
        title: 'Iron Cavern',
        hint: ['Intimidating bolts of lightning are said to strike a cave made of metal.']
    }, {
        docId: RAYQUAZA,
        badge: 'potw-encounter-skypillar',
        title: 'Entering Sky Pillar',
        hint: ['There is a pillar that appears to touch the sky while in the middle of the ocean. Who built it?']
    }, {
        docId: JIRACHI,
        badge: 'potw-encounter-wish',
        title: 'Wishing Star',
        hint: ['Professor Birch has spoken about shooting stars at night and a comet that comes once a millennium!']
    }, {
        docId: DEOXYS,
        badge: 'potw-encounter-meteorite',
        title: 'A strange lifeform',
        hint: ['A strange lifeform has been identified in the middle of a meteorite from outer space!']
    }, {
        docId: DEOXYS_ATK,
        badge: 'potw-encounter-meteorite',
        title: 'The strange lifeform attacks!',
        hint: ['The strange lifeform is growing to an intimidating size!']
    }, {
        docId: DEOXYS_DEF,
        badge: 'potw-encounter-meteorite',
        title: 'The strange lifeform protects!',
        hint: ['Attempts to subdue the lifeform are being nullified with its shielding!']
    }, {
        docId: DEOXYS_SPE,
        badge: 'potw-encounter-meteorite',
        title: 'The strange lifeform vanishes!',
        hint: ['During the encounter with the lifeform, it has quickly vanished into the unknown!']
    }];
export const POKEDEX_QUESTS = [{
        docId: CATCH_CHARM_RBY,
        badge: 'potw-item-catchingcharm-rby',
        title: 'Kanto Catching Charm',
        hint: ['Professor Oak will award you this charm when you catch 60 or more Pokemon from Kanto.'],
    }, {
        docId: CATCH_CHARM_GSC,
        badge: 'potw-item-catchingcharm-gsc',
        title: 'Johto Catching Charm',
        hint: ['Professor Elm will award you this charm when you catch 40 or more Pokemon from Johto.']
    }, {
        docId: SHINY_CHARM,
        badge: 'potw-item-shinycharm',
        title: 'Shiny Charm',
        hint: ['You will receive this charm when you have registered every Pokemon in your Pokedex.']
    }];
export const GLOBAL_QUEST_DATE = (() => {
    const legendaryDate = new Date();
    return legendaryDate.getUTCMonth() === 8 && // September (8)
        legendaryDate.getUTCDate() === 2; // September 2nd
});
export const GLOBAL_QUESTS = [{
        // docId: 'available',
        docId: 'unavailable',
        dbKey: 'shinyHoOh',
        badge: 'potw-250-shiny',
        title: 'Shiny Ho-Oh Raids',
        count: 1000000,
        hint: ['A global pot of 1,000,000 Pokeballs will unlock a day of Shiny Ho-Oh raids.']
    }];
export const ONEP_ACHIEVEMENTS = [{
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
        badge: 'potw-dex-hoenn',
        title: `Birch's Evaluation`,
        condition: ({ pokedex }) => {
            return pokedex.hoenn >= 135;
        },
        hint: ['Professor Birch wants you to find all the Pokemon in Hoenn'],
    }, {
        badge: 'potw-201-a',
        title: 'The Mysterious Ways of the Unown',
        condition: ({ currentBadges }) => {
            const unownSet = new Set();
            currentBadges.forEach(id => {
                const badge = Badge.toBadge(id);
                const isUnown = badge.id === 201; // Unown
                if (isUnown) {
                    unownSet.add(badge.form);
                }
            });
            return unownSet.size === 28;
        },
        hint: ['Can you find all of the Unown?']
    }];
export const COMMUNITY_ACHIEVEMENTS = [{
        badge: 'potw-010',
        title: 'Bug Catcher',
        condition: ({ battleBoxSpecies, battleStadiumSpecies }) => {
            let comboCount = 0;
            let maxCount = 0;
            const CATERPIE = Badge.toBadge(P.Caterpie).id;
            for (const species of battleBoxSpecies) {
                if (species === CATERPIE) { // Caterpie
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
            comboCount = 0;
            maxCount = 0;
            for (const species of battleStadiumSpecies) {
                if (species === CATERPIE) { // Caterpie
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
            return currentBadges.filter(pkmn => Badge.toBadge(pkmn).id === 152).length >= 255;
        },
        hint: ['Collect 255+ Chikorita']
    }];
// [key]: Species
export const DITTOS = {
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