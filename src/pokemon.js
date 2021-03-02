import { Badge } from "./badge";
import { MoveTypeMap, SupportMoves } from "./type-move-meta";
import { kanto } from "./pokemon/kanto";
import { johto } from "./pokemon/johto";
import { hoenn } from "./pokemon/hoenn";
import { sinnoh } from "./pokemon/sinnoh";
export const datastore = Object.assign(Object.assign(Object.assign(Object.assign({}, kanto), johto), hoenn), sinnoh);
export const get = (id) => {
    const badge = Badge.toBadge(id.trim());
    const simpleId = Badge.toSimpleString(id.trim());
    const lookupId = `${simpleId}-${badge.form}`;
    const baseDoc = (() => {
        if (!(id in datastore)) {
            if (!(lookupId in datastore)) {
                if (!(simpleId in datastore)) {
                    return undefined;
                }
                return Object.assign({}, datastore[simpleId]);
            }
            return Object.assign({}, datastore[lookupId]);
        }
        return Object.assign({}, datastore[id]);
    })();
    if (!baseDoc)
        return undefined;
    // Now we are guaranteeing baseDoc.move is an array
    baseDoc.move = [...(Array.isArray(baseDoc.move) ? [...baseDoc.move] : [baseDoc.move])];
    baseDoc.moveSupport = []; // Reset
    baseDoc.moveAll = [...baseDoc.move];
    if (baseDoc.novelMoves) {
        baseDoc.novelMoves.forEach(variant => {
            if (variant) {
                baseDoc.moveAll = [...baseDoc.moveAll, ...variant];
            }
        });
    }
    if (badge.variant !== undefined) {
        if (baseDoc.novelMoves && baseDoc.novelMoves[badge.variant]) {
            baseDoc.novelMoves[badge.variant].forEach(move => {
                if (SupportMoves.includes(move)) {
                    // This is a support move, add there instead
                    baseDoc.moveSupport = [...baseDoc.moveSupport, move];
                }
                else {
                    const moveDetails = MoveTypeMap[move];
                    if (Array.isArray(baseDoc.move)) {
                        const oldMove0 = MoveTypeMap[baseDoc.move[0]];
                        const oldMove1 = MoveTypeMap[baseDoc.move[1]];
                        if (oldMove0 && oldMove0.type === (moveDetails === null || moveDetails === void 0 ? void 0 : moveDetails.type)) {
                            // Replace slot 0
                            baseDoc.move[0] = move;
                        }
                        else if (oldMove1 && oldMove1.type === (moveDetails === null || moveDetails === void 0 ? void 0 : moveDetails.type)) {
                            // Replace slot 1
                            baseDoc.move[1] = move;
                        }
                        else {
                            // Append move
                            baseDoc.move = [...baseDoc.move, move];
                        }
                    }
                    else {
                        const oldMove = MoveTypeMap[baseDoc.move];
                        if (oldMove && oldMove.type === (moveDetails === null || moveDetails === void 0 ? void 0 : moveDetails.type)) {
                            // Replace only slot
                            baseDoc.move = [move];
                        }
                        else {
                            baseDoc.move = [baseDoc.move, move];
                        }
                    }
                }
            });
        }
    }
    return baseDoc;
};
//# sourceMappingURL=pokemon.js.map