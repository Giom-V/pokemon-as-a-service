import { generalTms } from './types';
export const sinnoh = {
    'potw-442': {
        species: 'Spiritomb',
        type1: 'Ghost', type2: 'Dark',
        pokedex: `A Pokémon that was formed by 108 spirits. It is bound to a fissure in an odd keystone.`,
        eggBase: 'potw-442', eggGroup: ['Amorphous'],
        hp: 50, attack: 92, defense: 108, spAttack: 92, spDefense: 108, speed: 35,
        move: ['Ominous Wind', 'Dark Pulse'],
        moveTMs: [...generalTms,
            'Hyper Beam', 'Dream Eater', 'Shadow Ball', 'Icy Wind', 'Rock Tomb',
            'Shock Wave', 'Water Pulse', 'Giga Impact', 'Swagger', 'Confuse Ray',
            'Hypnosis', 'Will-O-Wisp', 'Calm Mind', 'Sunny Day', 'Rain Dance',
            'Embargo', 'Switcheroo',
        ],
        novelMoves: [[],
            ['Shadow Sneak', 'Shock Wave']
        ],
    },
    'potw-477': {
        species: 'Dusknoir',
        type1: 'Ghost',
        pokedex: `The antenna on its head captures radio waves from the world of spirits that command it to take people there.`,
        eggBase: 'potw-355', eggGroup: ['Amorphous'],
        hp: 45, attack: 100, defense: 135, spAttack: 65, spDefense: 135, speed: 45,
        move: ['Shadow Punch'],
        moveTMs: [...generalTms,
            'Hyper Beam', 'Ice Punch', 'Thunder Punch', 'Fire Punch', 'Earthquake',
            'Shadow Ball', 'Mud-Slap', 'Icy Wind', 'Focus Punch', 'Dream Eater',
            'Giga Impact', 'Dark Pulse', 'Calm Mind', 'Sunny Day',
        ]
    },
};
//# sourceMappingURL=sinnoh.js.map