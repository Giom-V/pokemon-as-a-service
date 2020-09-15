import * as P from './type-pokemon';
import { Badge } from "./badge";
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
//# sourceMappingURL=legendary-quests.js.map