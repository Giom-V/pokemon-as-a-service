import { Type } from "./pokemon"

export type MoveId = 'Acid' | 'Acrobatics' | 'Aerial Ace' | 'Aeroblast' |
    'Air Cutter' | 'Air Slash' | 'Ancient Power' | 'Aqua Tail' | 'Astonish' |
    'Aurora Beam' | 'Bide' | 'Bite' | 'Blizzard' | 'Body Slam' | 'Bone Club' |
    'Brave Bird' | 'Brick Break' | 'Brine' | 'Bubble' | 'Bubble Beam' |
    'Bug Bite' | 'Bug Buzz' | 'Bulldoze' | 'Bullet Seed' | 'Confusion' |
    'Counter' | 'Crabhammer' | 'Crunch' | 'Crush Claw' | 'Dazzling Gleam' |
    'Defense Curl' | 'Disarming Voice' | 'Discharge' | 'Dizzy Punch' |
    'Double-Edge' | 'Dragon Breath' | 'Dragon Pulse' | 'Dragon Rage' |
    'Draining Kiss' | 'Dream Eater' | 'Drill Peck' | 'Dynamic Punch' |
    'Earthquake' | 'Egg Bomb' | 'Electroweb' | 'Ember' | 'Energy Ball' |
    'Eruption' | 'Extrasensory' | 'Facade' | 'Fairy Wind' | 'Fake Out' |
    'Feint Attack' | 'Fell Stinger' | 'Fire Blast' | 'Fire Fang' |
    'Fire Punch' | 'Flamethrower' | 'Flare Blitz' | 'Flash Cannon' |
    'Flatter' | 'Foul Play' | 'Fury Cutter' | 'Giga Drain' | 'Giga Impact' |
    'Gunk Shot' | 'Gyro Ball' | 'Head Smash' | 'Hidden Power' |
    'High Jump Kick' | 'Hurricane' | 'Hydro Pump' | 'Hyper Beam' |
    'Hyper Fang' | 'Hyper Voice' | 'Hypnosis' | 'Ice Beam' | 'Ice Fang' |
    'Ice Punch' | 'Icicle Crash' | 'Icy Wind' | 'Iron Defense' | 'Iron Head' |
    'Iron Tail' | 'Lava Plume' | 'Leaf Blade' | 'Lick' | 'Luster Purge' |
    'Magical Leaf' | 'Magnitude' | 'Megahorn' | 'Mega Drain' | 'Meteor Mash' |
    'Metronome' | 'Mimic' | 'Mist Ball' | 'Mirror Coat' | 'Moonblast' |
    'Mud-Slap' | 'Needle Arm' | 'Noop' | 'Octazooka' | 'Outrage' | 'Overheat' |
    'Peck' | 'Petal Blizzard' | 'Petal Dance' | 'Pin Missile' |
    'Play Rough' | 'Pluck' | 'Poison Fang' | 'Poison Jab' | 'Poison Sting' |
    'Poison Tail' | 'Pound' | 'Powder Snow' | 'Power Whip' | 'Present' |
    'Protect' | 'Psychic' | 'Psycho Boost' | 'Psywave' | 'Razor Leaf' |
    'Return' | 'Rock Blast' | 'Rock Slide' | 'Rock Tomb' | 'Rollout' |
    'Sacred Fire' | 'Scald' | 'Self-Destruct' | 'Shadow Ball' | 'Shadow Claw' |
    'Shock Wave' | 'Silver Wind' | 'Sky Uppercut' | 'Slam' | 'Slash' |
    'Sludge' | 'Sludge Bomb' | 'Smelling Salts' | 'Smog' | 'Snarl' | 'Snore' |
    'Spark' | 'Splash' | 'Steel Wing' | 'Stomp' | 'Stone Edge' | 'String Shot' |
    'Struggle' | 'Superpower' | 'Surf' | 'Swagger' | 'Swift' | 'Swords Dance' |
    'Tackle' | 'Take Down' | 'Thrash' | 'Thunder' | 'Thunderbolt' |
    'Thunder Punch' | 'Thunder Wave' | 'Transform' | 'Tri Attack' |
    'Triple Kick' | 'Uproar' | 'Volt Tackle' | 'X-Scissor' | 'Waterfall' |
    'Water Gun' | 'Water Pulse' | 'Water Spout' | 'Wing Attack' |
    'Zap Cannon' | 'Zen Headbutt' |
    'Solar Beam' | 'Dig' | 'Will-O-Wisp' | 'Poison Powder' | 'Bulk Up' |
    'Calm Mind' | 'Dragon Dance' | 'Agility' | 'Dive' | 'Weather Ball' | 'Fly' |
    'Focus Blast' | 'Knock Off' | 'Hammer Arm' | 'Heat Wave' | 'Signal Beam' |
    'Earth Power' | 'Double Kick' | 'Double Slap' | 'Wake-Up Slap' | 'Leech Life' |
    'Cross Poison' | 'Night Slash' | 'Power Gem' | 'Focus Punch' |
    'Frenzy Plant' | 'Blast Burn' | 'Hydro Cannon' |
    'Tickle' | 'Fake Tears' | 'Feather Dance' | 'Knock Off' | 'Nasty Plot' |
    'Grass Whistle' | 'Charm' | 'Sing' | 'Thunder Fang' | 'Shadow Punch' |
    'Amnesia' | 'Submission' | 'Quiver Dance' | 'Confuse Ray' | 'Mud Sport' |
    'Hail' | 'Sandstorm' | 'Sunny Day' | 'Rain Dance' | 'Draco Meteor' |
    'Wring Out' | 'Barrier' | 'Blaze Kick' | 'Throat Chop' | 'Smart Strike' |
    'Toxic Thread' | 'Reversal' | 'Ominous Wind' | 'Metal Claw' | 'Psycho Cut' |
    'Raid Heal' | 'Raid Protect' | 'Raid Sword' | 'Raid Shield'

// This is a hack to get pokemon.ts to work correctly
// At some point this should be merged with 'movepool.ts'
interface IMoveTypeMap {
    type: Type
}
export const MoveTypeMap: {[key in MoveId]?: IMoveTypeMap} = {
    // For Murkrow
    'Wing Attack': { type: 'Flying' },
    'Brave Bird': { type: 'Flying' },
    // For Dewgong
    'Aurora Beam': { type: 'Ice' },
    'Ice Beam': { type: 'Ice' },
    // For Magneton
    'Thunderbolt': { type: 'Electric' },
    'Electroweb': { type: 'Electric' },
    // For Ludicolo
    'Energy Ball': { type: 'Grass' },
    'Giga Drain': { type: 'Grass' },
    // For Kingdra
    'Waterfall': { type: 'Water' },
    'Hydro Pump': { type: 'Water' },
    'Outrage': { type: 'Dragon' },
    'Dragon Breath': { type: 'Dragon' },
    // For Armaldo
    'Fury Cutter': { type: 'Bug' },
    'X-Scissor': { type: 'Bug' },
    // For Ariados
    'Poison Fang': { type: 'Poison' },
    'Cross Poison': { type: 'Poison' },
    // For Tangela
    'Power Whip': { type: 'Grass' },
    // For Vileplume
    'Petal Dance': { type: 'Grass' },
    'Solar Beam': { type: 'Grass' },
    // For Whiscash
    'Brine': { type: 'Water' },
    'Aqua Tail': { type: 'Water' },
    'Water Gun': { type: 'Water' },
    // For Dunsparce
    'Tackle': { type: 'Normal' },
    'Double-Edge': { type: 'Normal' },
    // For Torkoal
    'Overheat': { type: 'Fire' },
    'Flamethrower': { type: 'Fire' },
}

export const SupportMoves: MoveId[] = [
    'Will-O-Wisp', // Weezing
    'Sing', // Wigglytuff
    'Grass Whistle', // Sunflora
    'Amnesia', // Furret
    'Quiver Dance', // Dustox
    'Poison Powder', // Tangela
    'Calm Mind', // Lati@s
    'Hail', // Kyogre
    'Swords Dance', // Armaldo
    'Barrier', // Tentacruel
    'Toxic Thread', // Ariados
    'Sunny Day', // Vileplume
    'Iron Defense', // Corsola
    'Thunder Wave', // Qwilfish
    'Rain Dance', // Ampharos
    'Sandstorm', // Rhydon
    'Nasty Plot', // Ninetales
    'Hypnosis', // Exeggutor
    'Tickle', // Tangela
]
