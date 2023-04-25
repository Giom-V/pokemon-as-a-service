import { ensurePkmnBuilder } from './types'

export const hisuiBuilder = {
  'potw-058-hisuian': ensurePkmnBuilder({
    species: 'Growlithe', type1: 'Fire', type2: 'Rock', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 22.7,
    eggBase: 'potw-058-hisuian', eggGroup: ['Field'], eggCycles: 20,
    evolveTo: ['potw-059-hisuian'],
    pokedex: `They patrol their territory in pairs. I believe the igneous rock components in the fur of this species are the result of volcanic activity in its habitat.`,
    hp: 60, attack: 75, defense: 45, spAttack: 65, spDefense: 50, speed: 55,
    move: ['Fire Fang', 'Rock Slide'],
    moveTMs: []
  }),
  'potw-059-hisuian': ensurePkmnBuilder({
    species: 'Arcanine', type1: 'Fire', type2: 'Rock', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 168,
    eggBase: 'potw-058-hisuian', eggGroup: ['Field'], eggCycles: 20,
    pokedex: `Snaps at its foes with fangs cloaked in blazing flame. Despite its bulk, it deftly feints every which way, leading opponents on a deceptively merry chase as it all but dances around them.`,
    hp: 95, attack: 115, defense: 80, spAttack: 95, spDefense: 80, speed: 90,
    move: ['Raging Fury', 'Rock Slide'],
    moveTMs: []
  }),
  'potw-100-hisuian': ensurePkmnBuilder({
    species: 'Voltorb', type1: 'Electric', type2: 'Grass', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 13, evolveTo: ['potw-101-hisuian'],
    eggBase: 'potw-100-hisuian', eggGroup: ['Mineral'], eggCycles: 20,
    pokedex: `An enigmatic Pokémon that happens to bear a resemblance to a Poké Ball. When excited, it discharges the electric current it has stored in its belly, then lets out a great, uproarious laugh.`,
    hp: 40, attack: 30, defense: 50, spAttack: 55, spDefense: 55, speed: 100,
    move: ['Spark', 'Energy Ball'],
    moveTMs: []
  }),
  'potw-101-hisuian': ensurePkmnBuilder({
    species: 'Electrode', type1: 'Electric', type2: 'Grass', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 71,
    eggBase: 'potw-100-hisuian', eggGroup: ['Mineral'], eggCycles: 20,
    pokedex: `The tissue on the surface of its body is curiously similar in composition to an Apricorn. When irritated, this Pokémon lets loose an electric current equal to 20 lightning bolts.`,
    hp: 60, attack: 50, defense: 70, spAttack: 80, spDefense: 80, speed: 150,
    move: ['Thunderbolt', 'Chloroblast'],
    moveTMs: []
  }),
  'potw-157-hisuian': ensurePkmnBuilder({
    species: 'Typhlosion', type1: 'Fire', type2: 'Ghost', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 69.8,
    eggBase: 'potw-155', eggGroup: ['Field'], eggCycles: 20,
    pokedex: `Said to purify lost, forsaken souls with its flames and guide them to the afterlife. I believe its form has been influenced by the energy of the sacred mountain towering at Hisui’s center.`,
    hp: 73, attack: 84, defense: 78, spAttack: 119, spDefense: 85, speed: 95,
    move: ['Flamethrower', 'Infernal Parade'],
    moveTMs: []
  }),
  'potw-211-hisuian': ensurePkmnBuilder({
    species: 'Qwilfish', type1: 'Dark', type2: 'Poison', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 3.9,
    eggBase: 'potw-211-hisuian', eggGroup: ['Water 2'], eggCycles: 20,
    evolveTo: ['potw-904'],
    pokedex: `Fishers detest this troublesome Pokémon because it sprays poison from its spines, getting it everywhere. A different form of Qwilfish lives in other regions.`,
    hp: 65, attack: 95, defense: 85, spAttack: 55, spDefense: 55, speed: 85,
    move: ['Dark Pulse', 'Poison Jab'],
    moveTMs: []
  }),
  'potw-215-hisuian': ensurePkmnBuilder({
    species: 'Sneasel', type1: 'Fighting', type2: 'Poison', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 27, evolveTo: ['potw-903'],
    eggBase: 'potw-215-hisuian', eggGroup: ['Field'], eggCycles: 20,
    pokedex: `Its sturdy, curved claws are ideal for traversing precipitous cliffs. From the tips of these claws drips a venom that infiltrates the nerves of any prey caught in Sneasel’s grasp.`,
    hp: 55, attack: 95, defense: 55, spAttack: 35, spDefense: 75, speed: 115,
    move: ['Rock Smash', 'Poison Jab'],
    moveTMs: []
  }),
  'potw-503-hisuian': ensurePkmnBuilder({
    species: 'Samurott', type1: 'Water', type2: 'Dark', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 58.2,
    eggBase: 'potw-501', eggGroup: ['Field'], eggCycles: 20,
    pokedex: `Hard of heart and deft of blade, this rare form of Samurott is a product of the Pokémon’s evolution in the region of Hisui. Its turbulent blows crash into foes like ceaseless pounding waves.    `,
    hp: 90, attack: 108, defense: 80, spAttack: 100, spDefense: 65, speed: 85,
    move: ['Aqua Tail'/*, 'Ceaseless Edge*/],
    moveTMs: []
  }),
  'potw-549-hisuian': ensurePkmnBuilder({
    species: 'Lilligant', type1: 'Grass', type2: 'Fighting', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 19.2,
    eggBase: 'potw-548', eggGroup: ['Grass'], eggCycles: 20,
    pokedex: `I suspect that its well-developed legs are the result of a life spent on mountains covered in deep snow. The scent it exudes from its flower crown heartens those in proximity.`,
    hp: 70, attack: 105, defense: 75, spAttack: 50, spDefense: 75, speed: 105,
    move: ['Leaf Blade', 'Close Combat'],
    moveTMs: []
  }),
  // TODO: Add gender/form test for this one
  'potw-550-white_stripe': ensurePkmnBuilder({
    species: 'Basculin', type1: 'Water',
    tiers: ['Traditional', 'Arceus Cup'], gender: ['male', 'female'],
    shiny: 'FALSE', weight: 18,
    eggBase: 'potw-550', eggGroup: ['Water 2'], eggCycles: 40,
    pokedex: `Though it differs from other Basculin in several respects, including demeanor—this one is gentle—I have categorized it as a regional form given the vast array of shared qualities.`,
    hp: 70, attack: 92, defense: 65, spAttack: 80, spDefense: 55, speed: 98,
    move: ['Double-Edge'],
    moveTMs: [
      'Snore', 'Double-Edge', 'Dive', 'Bubble Beam', 'Icy Wind', 
      'Swift', 'Facade', 'Brine', 'Chip Away', 'Head Smash', 
      'Liquidation', 'Secret Power', 'Superpower', 'Surf', 'Cut', 
      'Whirlpool', 'Waterfall', 'Protect', 'Swagger', 'Agility', 
      'Hail', 'Rain Dance', 'Endeavor', 'Attract', 'Substitute', 
      'Soak', 'Confide', 'Taunt', 
    ],
    novelMoves: [],
  }),
  'potw-570-hisuian': ensurePkmnBuilder({
    species: 'Zorua', type1: 'Normal', type2: 'Ghost', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 12.5, levelAt: 30, levelTo: 'potw-571-hisuian',
    eggBase: 'potw-570-hisuian', eggGroup: ['Field'], eggCycles: 25,
    pokedex: `A once-departed soul, returned to life in Hisui. Derives power from resentment, which rises as energy atop its head and takes on the forms of foes. In this way, Zorua vents lingering malice.`,
    hp: 35, attack: 60, defense: 40, spAttack: 85, spDefense: 40, speed: 70,
    move: ['Swift', 'Bitter Malice'],
    moveTMs: []
  }),
  'potw-571-hisuian': ensurePkmnBuilder({
    species: 'Zoroark', type1: 'Normal', type2: 'Ghost', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 73,
    eggBase: 'potw-570-hisuian', eggGroup: ['Field'], eggCycles: 25,
    pokedex: `With its disheveled white fur, it looks like an embodiment of death. Heedless of its own safety, Zoroark attacks its nemeses with a bitter energy so intense, it lacerates Zoroark’s own body.`,
    hp: 55, attack: 100, defense: 60, spAttack: 125, spDefense: 60, speed: 110,
    move: ['Swift', 'Bitter Malice'],
    moveTMs: []
  }),
  'potw-628-hisuian': ensurePkmnBuilder({
    species: 'Braviary', type1: 'Psychic', type2: 'Flying', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 43.4,
    eggBase: 'potw-627', eggGroup: ['Flying'], eggCycles: 20,
    pokedex: `Screaming a bloodcurdling battle cry, this huge and ferocious bird Pokémon goes out on the hunt. It blasts lakes with shock waves, then scoops up any prey that float to the water’s surface.`,
    hp: 110, attack: 83, defense: 70, spAttack: 112, spDefense: 70, speed: 65,
    move: ['Esper Wing', 'Hurricane'],
    moveTMs: []
  }),
  'potw-705-hisuian': ensurePkmnBuilder({
    species: 'Sliggoo', type1: 'Steel', type2: 'Dragon', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 68.5, evolveTo: ['potw-706-hisuian'],
    eggBase: 'potw-704', eggGroup: ['Dragon'], eggCycles: 40,
    pokedex: `A creature given to melancholy. I suspect its metallic shell developed as a result of the mucus on its skin reacting with the iron in Hisui’s water.`,
    hp: 110, attack: 83, defense: 70, spAttack: 112, spDefense: 70, speed: 65,
    move: ['Iron Head', 'Dragon Pulse'],
    moveTMs: []
  }),
  'potw-706-hisuian': ensurePkmnBuilder({
    species: 'Goodra', type1: 'Steel', type2: 'Dragon', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 334.1,
    eggBase: 'potw-704', eggGroup: ['Dragon'], eggCycles: 40,
    pokedex: `Able to freely control the hardness of its metallic shell. It loathes solitude and is extremely clingy—it will fume and run riot if those dearest to it ever leave its side.`,
    hp: 80, attack: 100, defense: 100, spAttack: 110, spDefense: 150, speed: 60,
    move: ['Iron Head', 'Dragon Pulse'],
    moveTMs: []
  }),
  'potw-713-hisuian': ensurePkmnBuilder({
    species: 'Avalugg', type1: 'Ice', type2: 'Rock', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 262.4,
    eggBase: 'potw-712', eggGroup: ['Monster', 'Mineral'], eggCycles: 20,
    pokedex: `The armor of ice covering its lower jaw puts steel to shame and can shatter rocks with ease. This Pokémon barrels along steep mountain paths, cleaving through the deep snow.`,
    hp: 95, attack: 127, defense: 184, spAttack: 34, spDefense: 36, speed: 38,
    move: ['Mountain Gale', 'Rock Slide'],
    moveTMs: []
  }),
  'potw-724-hisuian': ensurePkmnBuilder({
    species: 'Decidueye', type1: 'Grass', type2: 'Fighting', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 37,
    eggBase: 'potw-723', eggGroup: ['Flying'], eggCycles: 20,
    pokedex: `The air stored inside the rachises of Decidueye’s feathers insulates the Pokémon against Hisui’s extreme cold. This is firm proof that evolution can be influenced by environment.`,
    hp: 88, attack: 112, defense: 80, spAttack: 95, spDefense: 95, speed: 60,
    move: ['Leaf Blade', 'Triple Arrows'],
    moveTMs: []
  }),
  'potw-483-origin': ensurePkmnBuilder({
    species: 'Dialga', type1: 'Steel', type2: 'Dragon', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 850,
    eggGroup: [], eggCycles: -1,
    pokedex: `Radiant light caused Dialga to take on a form bearing a striking resemblance to the creator Pokémon. Dialga now wields such colossal strength that one must conclude this is its true form.`,
    hp: 100, attack: 100, defense: 120, spAttack: 150, spDefense: 120, speed: 90,
    move: ['Flash Cannon', 'Roar of Time'],
    moveTMs: []
  }),
  'potw-484-origin': ensurePkmnBuilder({
    species: 'Palkia', type1: 'Water', type2: 'Dragon', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 660,
    eggGroup: [], eggCycles: -1,
    pokedex: `It soars across the sky in a form that greatly resembles the creator of all things. Perhaps this imitation of appearance is Palkia’s strategy for gaining Arceus’s powers.`,
    hp: 90, attack: 100, defense: 100, spAttack: 150, spDefense: 120, speed: 120,
    move: ['Hydro Pump', 'Spacial Rend'],
    moveTMs: []
  }),
  'potw-899': ensurePkmnBuilder({
    species: 'Wyrdeer', type1: 'Normal', type2: 'Psychic', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 95.1,
    eggBase: 'potw-234', eggGroup: [], eggCycles: -1,
    pokedex: `The black orbs shine with an uncanny light when the Pok&eacute;mon is erecting invisible barriers. The fur shed from its beard retains heat well and is a highly useful material for winter clothing.`,
    hp: 103, attack: 105, defense: 72, spAttack: 105, spDefense: 75, speed: 65,
    move: ['Double-Edge', 'Psyshield Bash'],
    moveTMs: []
  }),
  'potw-900': ensurePkmnBuilder({
    species: 'Kleavor', type1: 'Bug', type2: 'Rock', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 89,
    eggBase: 'potw-123', eggGroup: [], eggCycles: -1,
    pokedex: `A violent creature that fells towering trees with its crude axes and shields itself with hard stone. If one should chance upon this Pok&eacute;mon in the wilds, one's only recourse is to flee.`,
    hp: 70, attack: 135, defense: 95, spAttack: 45, spDefense: 70, speed: 85,
    move: ['X-Scissor'/*, 'Stone Axe' */],
    moveTMs: []
  }),
  'potw-901': ensurePkmnBuilder({
    species: 'Ursaluna', type1: 'Ground', type2: 'Normal', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 290,
    eggBase: 'potw-216', eggGroup: [], eggCycles: -1,
    pokedex: `I believe it was Hisui's swampy terrain that gave Ursaluna its burly physique and newfound capacity to manipulate peat at will.`,
    hp: 130, attack: 140, defense: 105, spAttack: 45, spDefense: 80, speed: 50,
    move: ['Headlong Rush', 'Double-Edge'],
    moveTMs: []
  }),
  'potw-902': ensurePkmnBuilder({
    species: 'Basculegion', type1: 'Water', type2: 'Ghost', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 110, gender: ['male', 'female'],
    eggBase: 'potw-550-white_stripe', eggGroup: [], eggCycles: -1,
    pokedex: `Clads itself in the souls of comrades that perished before fulfilling their goals of journeying upstream. No other species throughout all Hisui's rivers is Basculegion's equal.`,
    hp: 120, attack: 112, defense: 65, spAttack: 80, spDefense: 75, speed: 78,
    move: ['Wave Crash', 'Shadow Ball'],
    moveTMs: []
  }),
  'potw-902-male': ensurePkmnBuilder({
    species: 'Basculegion', type1: 'Water', type2: 'Ghost', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 110,
    eggBase: 'potw-550-white_stripe', eggGroup: [], eggCycles: -1,
    pokedex: `Clads itself in the souls of comrades that perished before fulfilling their goals of journeying upstream. No other species throughout all Hisui's rivers is Basculegion's equal.`,
    hp: 120, attack: 112, defense: 65, spAttack: 80, spDefense: 75, speed: 78,
    move: ['Wave Crash', 'Shadow Ball'],
    moveTMs: []
  }),
  'potw-902-female': ensurePkmnBuilder({
    species: 'Basculegion', type1: 'Water', type2: 'Ghost', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 110,
    eggBase: 'potw-550-white_stripe', eggGroup: [], eggCycles: -1,
    pokedex: `Clads itself in the souls of comrades that perished before fulfilling their goals of journeying upstream. No other species throughout all Hisui's rivers is Basculegion's equal.`,
    hp: 120, attack: 92, defense: 65, spAttack: 100, spDefense: 75, speed: 78,
    move: ['Wave Crash', 'Shadow Ball'],
    moveTMs: []
  }),
  'potw-903': ensurePkmnBuilder({
    species: 'Sneasler', type1: 'Fighting', type2: 'Poison', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 43,
    eggBase: 'potw-215-hisuian', eggGroup: [], eggCycles: -1,
    pokedex: `Because of Sneasler's virulent poison and daunting physical prowess, no other species could hope to best it on the frozen highlands. Preferring solitude, this species does not form packs.`,
    hp: 80, attack: 130, defense: 60, spAttack: 40, spDefense: 80, speed: 120,
    move: ['Close Combat', 'Dire Claw'],
    moveTMs: []
  }),
  'potw-904': ensurePkmnBuilder({
    species: 'Overqwil', type1: 'Dark', type2: 'Poison', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 60.5,
    eggBase: 'potw-211-hisuian', eggGroup: [], eggCycles: -1,
    pokedex: `Its lancelike spikes and savage temperament have earned it the nickname &#8220;sea fiend.&#8221; It slurps up poison to nourish itself.`,
    hp: 85, attack: 115, defense: 95, spAttack: 65, spDefense: 65, speed: 85,
    move: ['Dark Pulse', 'Barb Barrage'],
    moveTMs: []
  }),
  'potw-905': ensurePkmnBuilder({
    species: 'Enamorus', type1: 'Fairy', type2: 'Flying', 
    syncableForms: ['incarnate', 'therian'], needForm: 'incarnate',
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 48,
    eggGroup: [], eggCycles: -1,
    pokedex: `When it flies to this land from across the sea, the bitter winter comes to an end. According to legend, this Pok&eacute;mon's love gives rise to the budding of fresh life across Hisui.</tr><tr><td class="cen" rowspan="1" width="32"><img src="/pokedex-swsh/icon/905-s.png" loading="lazy" alt="Enamorus Sprite" /><td class="fooeevee">Legends: Arceus<td class="fooinfo">A different guise from its feminine humanoid form. From the clouds, it descends upon those who treat any form of life with disrespect and metes out wrathful, ruthless punishment.</tr></table><br /><br /><table class="anctab" align="center"><tr><td class="fooblack" width="10%"><h2>Attacks</h2><td class="fooblack" align="center" width="30%"><a href="#legendsattacks">Level Up</a><td class="fooblack" align="center" width="30%"><a href="#moveshop">Move Shop</a><td class="fooblack" align="center" width="30%"><a href="#research">Research Tasks</a>`,
    hp: 74, attack: 115, defense: 70, spAttack: 135, spDefense: 80, speed: 106,
    move: ['Springtide Storm'],
    moveTMs: []
  }),
  'potw-905-incarnate': ensurePkmnBuilder({
    species: 'Enamorus', type1: 'Fairy', type2: 'Flying', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 48,
    eggGroup: [], eggCycles: -1,
    pokedex: `When it flies to this land from across the sea, the bitter winter comes to an end. According to legend, this Pok&eacute;mon's love gives rise to the budding of fresh life across Hisui.</tr><tr><td class="cen" rowspan="1" width="32"><img src="/pokedex-swsh/icon/905-s.png" loading="lazy" alt="Enamorus Sprite" /><td class="fooeevee">Legends: Arceus<td class="fooinfo">A different guise from its feminine humanoid form. From the clouds, it descends upon those who treat any form of life with disrespect and metes out wrathful, ruthless punishment.</tr></table><br /><br /><table class="anctab" align="center"><tr><td class="fooblack" width="10%"><h2>Attacks</h2><td class="fooblack" align="center" width="30%"><a href="#legendsattacks">Level Up</a><td class="fooblack" align="center" width="30%"><a href="#moveshop">Move Shop</a><td class="fooblack" align="center" width="30%"><a href="#research">Research Tasks</a>`,
    hp: 74, attack: 115, defense: 70, spAttack: 135, spDefense: 80, speed: 106,
    move: ['Springtide Storm'],
    moveTMs: []
  }),
  'potw-905-therian': ensurePkmnBuilder({
    species: 'Enamorus', type1: 'Fairy', type2: 'Flying', 
    tiers: ['Traditional', 'Arceus Cup'], shiny: 'FALSE',
    weight: 48,
    eggGroup: [], eggCycles: -1,
    pokedex: `When it flies to this land from across the sea, the bitter winter comes to an end. According to legend, this Pok&eacute;mon's love gives rise to the budding of fresh life across Hisui.</tr><tr><td class="cen" rowspan="1" width="32"><img src="/pokedex-swsh/icon/905-s.png" loading="lazy" alt="Enamorus Sprite" /><td class="fooeevee">Legends: Arceus<td class="fooinfo">A different guise from its feminine humanoid form. From the clouds, it descends upon those who treat any form of life with disrespect and metes out wrathful, ruthless punishment.</tr></table><br /><br /><table class="anctab" align="center"><tr><td class="fooblack" width="10%"><h2>Attacks</h2><td class="fooblack" align="center" width="30%"><a href="#legendsattacks">Level Up</a><td class="fooblack" align="center" width="30%"><a href="#moveshop">Move Shop</a><td class="fooblack" align="center" width="30%"><a href="#research">Research Tasks</a>`,
    hp: 74, attack: 115, defense: 110, spAttack: 135, spDefense: 100, speed: 46,
    move: ['Springtide Storm'],
    moveTMs: []
  }),
}
