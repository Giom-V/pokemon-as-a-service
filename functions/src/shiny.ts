import * as P from './type-pokemon'

export const SHINY_LIST_KANTO = [
  'potw-001',  // Bulbasaur
  'potw-002',  // Ivysaur
  'potw-003',  // Venusaur
  'potw-004',  // Charmander
  'potw-005',  // Charmeleon
  'potw-006',  // Charizard
  'potw-007',  // Squirtle
  'potw-008',  // Wartortle
  'potw-009',  // Blastoise
  'potw-013',  // Weedle
  'potw-014',  // Kakuna
  'potw-015',  // Beedrill
  'potw-016',  // Pidgey
  'potw-017',  // Pidgeotto
  'potw-018',  // Pidgeot
  'potw-019',  // Rattata
  'potw-020',  // Raticate
  'potw-021',  // Spearow
  'potw-022',  // Fearow
  'potw-023',  // Ekans
  'potw-024',  // Arbok
  'potw-025',  // Pikachu
  'potw-026',  // Raichu
  'potw-027',  // Sandshrew
  'potw-028',  // Sandslash
  'potw-029',  // Nidoran F
  'potw-030',  // Nidorina
  'potw-031',  // Nidoqueen
  'potw-032',  // Nidoran M
  'potw-033',  // Nidorino
  'potw-034',  // Nidoking
  'potw-035',  // Clefairy
  'potw-036',  // Clefable
  'potw-037',  // Vulpix
  'potw-038',  // Ninetales
  'potw-039',  // Jigglypuff
  'potw-040',  // Wigglytuff
  'potw-041',  // Zubat
  'potw-042',  // Golbat
  'potw-043',  // Oddish
  'potw-044',  // Gloom
  'potw-045',  // Vileplume
  'potw-046',  // Paras
  'potw-047',  // Parasect
  'potw-048',  // Venonat
  'potw-049',  // Venomoth
  'potw-050',  // Diglett
  'potw-051',  // Dugtrio
  'potw-052',  // Meowth
  'potw-053',  // Persain
  'potw-054',  // Psyduck
  'potw-055',  // Golduck
  'potw-056',  // Mankey
  'potw-057',  // Primeape
  'potw-058',  // Growlithe
  'potw-059',  // Arcanine
  'potw-060',  // Poliwag
  'potw-061',  // Poliwhirl
  'potw-062',  // Poliwrath
  'potw-063',  // Abra
  'potw-064',  // Kadabra
  'potw-065',  // Alakazam
  'potw-066',  // Machop
  'potw-067',  // Machoke
  'potw-068',  // Machamp
  'potw-069',  // Bellsprout
  'potw-070',  // Weepinbell
  'potw-071',  // Victreebel
  'potw-072',  // Tentacool
  'potw-073',  // Tentacruel
  'potw-074',  // Geodude
  'potw-075',  // Graveler
  'potw-076',  // Golem
  'potw-077',  // Ponyta
  'potw-078',  // Rapidash
  'potw-079',  // Slowpoke
  'potw-080',  // Slowbro
  'potw-081',  // Magnemite
  'potw-082',  // Magneton
  'potw-083',  // Farfetch'd
  'potw-084',  // Doduo
  'potw-085',  // Dodrio
  'potw-086',  // Seel
  'potw-087',  // Dewgong
  'potw-088',  // Grimer
  'potw-089',  // Muk
  'potw-090',  // Shellder
  'potw-091',  // Cloyster
  'potw-092',  // Gastly
  'potw-093',  // Haunter
  'potw-094',  // Gengar
  'potw-095',  // Onix
  'potw-096',  // Drowzee
  'potw-097',  // Hypno
  'potw-098',  // Krabby
  'potw-099',  // Kingler
  'potw-100',  // Voltorb
  'potw-101',  // Electrode
  'potw-102',  // Exeggcute
  'potw-103',  // Exeggutor
  'potw-104',  // Cubone
  'potw-105',  // Marowak
  'potw-106',  // Hitmonlee
  'potw-107',  // Hitmonchan
  'potw-108',  // Lickitung
  'potw-109',  // Koffing
  'potw-110',  // Weezing
  'potw-111',  // Rhyhorn
  'potw-112',  // Rhydon
  'potw-113',  // Chansey
  'potw-114',  // Tangela
  'potw-115',  // Kangaskhan
  'potw-116',  // Horsea
  'potw-117',  // Seadra
  'potw-118',  // Goldeen
  'potw-119',  // Seaking
  'potw-120',  // Staryu
  'potw-121',  // Starmie
  'potw-122',  // Mr. Mime
  'potw-123',  // Scyther
  'potw-124',  // Jynx
  'potw-125',  // Electabuzz
  'potw-126',  // Magmar
  'potw-127',  // Pinsir
  'potw-128',  // Tauros
  'potw-129',  // Magikarp
  'potw-130',  // Gyarados
  'potw-131',  // Lapras
  'potw-132',  // Ditto
  'potw-133',  // Eevee
  'potw-134',  // Vaporeon
  'potw-135',  // Jolteon
  'potw-136',  // Flareon
  'potw-137',  // Porygon
  'potw-138',  // Omanyte
  'potw-139',  // Omastar
  'potw-140',  // Kabuto
  'potw-141',  // Kabutops
  'potw-142',  // Aerodactyl
  'potw-143',  // Snorlax
  'potw-147',  // Dratini
  'potw-148',  // Dragonair
  'potw-149',  // Dragonite
]

export const SHINY_LIST_JOHTO = [
  P.Chikorita, P.Bayleef, P.Meganium,
  P.Cyndaquil, P.Quilava, P.Typhlosion,
  P.Totodile, P.Croconaw, P.Feraligatr,
  'potw-161',  // Sentret
  'potw-162',  // Furret
  'potw-163',  // Hoothoot
  'potw-164',  // Noctowl
  'potw-165',  // Ledyba
  'potw-166',  // Ledian
  'potw-167',  // Spinarak
  'potw-168',  // Ariados
  'potw-169',  // Crobat
  'potw-170',  // Chinchou
  'potw-171',  // Lanturn
  'potw-172',  // Pichu
  'potw-173',  // Cleffa
  'potw-174',  // Igglybuff
  'potw-175', 'potw-176', 'potw-177', 'potw-178',
  'potw-179',  // Mareep
  'potw-180',  // Flaafy
  'potw-181',  // Ampharos
  'potw-182',  // Bellossom
  'potw-183', 'potw-184',
  'potw-185',  // Sudowoodo
  'potw-186',  // Politoed
  'potw-187',  // Hoppip
  'potw-188',  // Skiploom
  'potw-189',  // Jumpluff
  'potw-190',  // Aipom
  'potw-191',  // Sunkern
  'potw-192',  // Sunflora
  'potw-193',  // Yanma
  'potw-194',  // Wooper
  'potw-195',  // Quagsire
  'potw-196',  // Espeon
  'potw-197',  // Umbreon
  'potw-198',  // Murkrow
  'potw-199',  // Slowking
  'potw-200',  // Misdreavus
  'potw-202',  // Wobbuffet
  'potw-203',  // Girafarig
  'potw-204',  // Pineco
  'potw-205',  // Forretress
  'potw-206',  // Dunsparce
  'potw-207',  // Gligar
  'potw-208',  // Steelix
  'potw-209', 'potw-210',
  'potw-211',  // Qwilfish
  'potw-212',  // Scizor
  'potw-213',  // Shuckle
  'potw-214',  // Heracross
  'potw-215',  // Sneasel
  'potw-216', 'potw-217',
  'potw-218',  // Slugma
  'potw-219',  // Magcargo
  'potw-220', 'potw-221',
  'potw-222',  // Corsola
  'potw-223', 'potw-224',
  'potw-225',  // Delibird
  'potw-226',  // Mantine
  'potw-227',  // Skarmory
  'potw-228', 'potw-229',
  'potw-230',  // Kingdra
  'potw-231',  // Phanpy
  'potw-232',  // Donphan
  'potw-233',  // Porygon2
  'potw-234',  // Stantler
  'potw-235',  // Smeargle
  'potw-236',  // Tyrogue
  'potw-237',  // Hitmontop
  'potw-238',  // Smoochum
  'potw-239',  // Elekid
  'potw-240',  // Magby
  'potw-241',  // Miltank
  'potw-242',  // Blissey
  'potw-246',  // Larvitar
  'potw-247',  // Pupitar
  'potw-248',  // Tyranitar
]

export const SHINY_LIST_HOENN = [
]

// Generally available shiny Pokemon, for encounters and eggs and such
export const SHINY_LIST = [
  ...SHINY_LIST_KANTO,
  ...SHINY_LIST_JOHTO,
  ...SHINY_LIST_HOENN,
]

// Additionally available shiny Pokemon in other situations
// Need to be marked to show up in the Pokedex
// Also used for syncing to Teams badges
export const SHINY_KANTO_EXTRA = [
  // 'potw-010', // 'potw-011',
  P.Butterfree,
  P.Articuno, P.Zapdos, P.Moltres,
  P.Mewtwo, // 'potw-151',
]

export const SHINY_JOHTO_EXTRA = [
  'potw-243', 'potw-244', 'potw-245',
  //'potw-249', 'potw-250', 'potw-251',
]

export const SHINY_HOENN_EXTRA = [
  P.Treecko, P.Grovyle, P.Sceptile, P.Torchic, P.Combusken,
  P.Blaziken, P.Mudkip, P.Marshtomp, P.Swampert, P.Beautifly,
  P.Linoone, P.Swellow, P.Shiftry, P.Gardevoir, P.Volbeat,
  P.Illumise, P.Flygon, P.Crawdaunt, P.Swalot, P.Whiscash,
  P.Glalie, P.Cradily, P.Armaldo, P.Zangoose, P.Seviper,
  P.Mightyena, P.Meditite, P.Medicham, P.Manectric,
  P.Deoxys, P.Deoxys_Attack, P.Deoxys_Defense, P.Deoxys_Speed,
  P.Spinda,
  'potw-279', 'potw-306', 'potw-357', 'potw-332',
  'potw-315', 'potw-286', 'potw-295', 'potw-289', 'potw-321'
]

export const SHINY_KANTO = SHINY_LIST_KANTO.length + SHINY_KANTO_EXTRA.length
export const SHINY_JOHTO = SHINY_LIST_JOHTO.length + SHINY_JOHTO_EXTRA.length
export const SHINY_HOENN = SHINY_LIST_HOENN.length + SHINY_HOENN_EXTRA.length

export const SHINY_LIST_ALL = [
  ...SHINY_LIST,
  ...SHINY_KANTO_EXTRA,
  ...SHINY_JOHTO_EXTRA,
  ...SHINY_HOENN_EXTRA,
]
