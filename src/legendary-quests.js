import * as P from './type-pokemon';
import { Badge } from "./badge";
// Gen 1 DB IDs
export const MEWTWO = 'mKB5KRO0zXgdYRX5IT9u'; // Air Mail
export const FAB_MAIL = 'Xv6mAuwg9cnNykghYYEl';
export const DREAM_MAIL = 'geEzpCyuSiPxeaVUuCen';
export const BEAD_MAIL = 'hDcDXWmJgszg2w01NsYT';
export const MEW = 'RDYwoV8ZGOpBSdrp7vUc'; // Truck
// Gen 2 DB IDs
export const LUGIA = 'nYMmUHukrSWQA6dKVhT9';
export const HO_OH = 'acEfMaNcEAbk3ZHOUJUn';
export const GS_BALL = 'uKy8bueq7RfB2Ia6akfq';
// Gen 3 DB IDs
export const REGIROCK = '4rIca77rI58p349pgWEK';
export const REGICE = 'ggJHm8iE2YI0bxlyXxjo';
export const REGISTEEL = 'u77F1gEHfRe5kbMN5hP5';
const oneWeekAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).getTime();
const ONE_WEEK_ERR = `You sense a powerful force. It doesn't seem to think you have proven yourself yet.`;
export const Mewtwo = {
    hints: [{
            completed: (r) => r.userJoinedDate <= oneWeekAgo,
            msg: ONE_WEEK_ERR
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Onix),
            msg: 'Have you battled the Gym Leader Brock? He has a powerful <b>Onix</b>.'
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Starmie),
            msg: 'Have you battled the Gym Leader Misty? She has a strong <b>Starmie</b>.'
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Raichu),
            msg: 'Have you battled the Gym Leader Lt. Surge? He has a capable <b>Raichu</b>.'
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Vileplume),
            msg: 'Have you battled the Gym Leader Erika? She has an intimidating <b>Vileplume</b>.'
        }]
};
export const Mew = {
    hints: [{
            completed: (r) => r.userJoinedDate <= oneWeekAgo,
            msg: 'You see a truck on a platform.'
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Machamp),
            msg: 'There is a truck. It is too heavy to move. If only you had a strong ' +
                'Pokemon that could use its strength...'
        }, {
            completed: (r) => r.hiddenItemsFound.includes(MEWTWO) &&
                r.hiddenItemsFound.includes(BEAD_MAIL) &&
                r.hiddenItemsFound.includes(DREAM_MAIL) &&
                r.hiddenItemsFound.includes(FAB_MAIL),
            msg: 'The truck was pushed forward. There is nothing under the truck.'
        }]
};
const captureLugiaHoOh = (which) => {
    const baseMap = {
        Lugia: 'You pick up the wing. It has a metallic look.',
        HoOh: 'You pick up the feather. It has a magnificient glow.'
    };
    const msgMap = {
        Lugia: 'You can sense it came from something ' +
            `mysterious, although it doesn't seem to think you're very strong.`,
        HoOh: 'You know it was dropped by a ' +
            'strong Pokemon. However, it seems to be ignoring you.'
    };
    const humilityMap = {
        Lugia: 'You feel a powerful being hovering above you. It seems intrigued by you, but sees you as ' +
            'overconfident.',
        HoOh: 'You notice a large presence flying in front of you. It looks with some interest, but ' +
            'does not know whether you are humble.'
    };
    // Check battle stadium record, with two tiers depending on which you get first
    // Tier 1 - 6 wins
    // Tier 2 - 18 wins
    const playerRecord = (r) => {
        return ((which === 'Lugia' && r.hiddenItemsFound.includes(HO_OH)) ||
            (which === 'HoOh' && r.hiddenItemsFound.includes(LUGIA))) ? 18 : 6;
    };
    return {
        hints: [{
                completed: (r) => r.userJoinedDate <= oneWeekAgo,
                msg: baseMap[which]
            }, {
                completed: (r) => r.battleStadiumRecord && r.battleStadiumRecord[1] >= playerRecord(r),
                msg: msgMap[which]
            }, {
                completed: (r) => r.battleStadiumRecord && r.battleStadiumRecord[2] > 0,
                // Be humble. Lose once.
                msg: humilityMap[which]
            }]
    };
};
export const captureLugia = captureLugiaHoOh('Lugia');
export const captureHoOh = captureLugiaHoOh('HoOh');
export const captureCelebi = {
    hints: [{
            completed: (r) => r.userJoinedDate <= oneWeekAgo,
            msg: 'You want to craft something, but you do not know how. ' +
                'You may need to visit a library and read for a while.'
        }, {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Farfetchd),
            msg: 'You want to build something out of wood, but you will need some help cutting down trees.'
        }, {
            // Check that we have a Heracross, proxy for headbutting
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Heracross),
            msg: 'As you approach the trees, you hear something buzzing inside. You should probably find ' +
                'out what is hiding in the trees.'
        }, {
            // Check that we have caught Apricorn-exclusive Pokemon
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Jumpluff) &&
                Badge.containsExactSpecies(r.currentBadges, P.Togetic) &&
                Badge.containsExactSpecies(r.currentBadges, P.Pupitar) &&
                Badge.containsExactSpecies(r.currentBadges, P.Flaaffy) &&
                Badge.containsExactSpecies(r.currentBadges, P.Miltank) &&
                Badge.containsExactSpecies(r.currentBadges, P.Chinchou) &&
                Badge.containsExactSpecies(r.currentBadges, P.Qwilfish) &&
                Badge.containsExactSpecies(r.currentBadges, P.Murkrow),
            msg: 'The tree dropped several apricorns. These may be good to turn into Pokeballs.'
        }, {
            // Check that we have Yanma, proxy for bug catching
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Yanma),
            msg: 'You take a step back. You have finished the woodwork on your shrine. It is a good ' +
                'time to take a break. The park is close.'
        }, {
            // Check that we have a bigmushroom
            completed: (r) => r.items.bigmushroom && r.items.bigmushroom > 0,
            msg: 'Your shrine looks good, but a bit sparse. It may be good to add a decoration to ' +
                'give it more of a forest-y aesthetic.'
        }, {
            // Check that we have charcoal
            completed: (r) => r.items.charcoal && r.items.charcoal > 0,
            msg: 'You are happy with how the shrine looks. You shiver. It is getting pretty cold. You ' +
                'should find some way to keep warm.'
        }]
};
const commonRegi = [{
        completed: (r) => r.userJoinedDate <= oneWeekAgo,
        msg: ONE_WEEK_ERR
    }, {
        completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Relicanth),
        msg: 'There are rumors of an ancient fish that has not actually gone extinct.'
    }, {
        completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Wailord),
        msg: 'There seems to be something hidden under the water that only the largest Pokemon can reach.'
    }, {
        completed: (r) => r.items['tm-Dive'] && r.items['tm-Dive'] > 0,
        msg: 'You can tell there is an ancient temple at the bottom of the sea. Your Pokemon will need to learn a way to reach it.'
    }, {
        completed: (r) => r.items['tm-Dig'] && r.items['tm-Dig'] > 0,
        msg: 'You have reached the top of the temple, but you will need a way to burrow into it.'
    }];
export const captureRegice = {
    hints: [
        ...commonRegi,
        {
            completed: (r) => r.location.forecast === 'Snow' && r.location.regice,
            msg: 'You must find the hidden temple in a location where the snow quietly falls.'
        }, {
            completed: async (r) => new Promise((res, rej) => {
                setTimeout(() => {
                    // Wait a long time
                    res();
                }, 45 * 1000);
            }),
            msg: 'It is good to have patience.'
        }
    ]
};
export const captureRegirock = {
    hints: [
        ...commonRegi,
        {
            completed: (r) => Badge.containsExactSpecies(r.currentBadges, P.Machamp),
            msg: 'Artifacts from the ancient wall hold an inscription: Be sure to use your strength.'
        },
        {
            completed: (r) => r.location.forecast === 'Sandstorm' && r.location.regirock,
            msg: 'You must find the hidden temple in a location where the sand blows past.'
        }
    ]
};
export const captureRegisteel = {
    hints: [
        ...commonRegi,
        {
            completed: (r) => r.items['tm-Fly'] && r.items['tm-Fly'] > 0,
            msg: 'An inscription is on the wall: The sky will one day clear, then you can aim to the sky.'
        },
        {
            completed: (r) => r.location.forecast === 'Thunderstorm' && r.location.registeel,
            msg: 'You must find the hidden temple in a location where as the storm cracks and flashes.'
        }
    ]
};
//# sourceMappingURL=legendary-quests.js.map