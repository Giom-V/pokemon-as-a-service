const admin = require('firebase-admin');
import { Users } from '../shared/src/server-types';
import * as Sprite from '../shared/src/sprites'
import * as P from '../shared/src/gen/type-pokemon'
import { Potw } from '../shared/src/badge2'
import { weeklyId } from '../shared/src/platform/weekly';

admin.initializeApp({
  credential: admin.credential.cert(require('../service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
'3QjnCsZdgFAm5ruzUH8z', // potw-encounter-headbutt          potw-214
'3VKUA50C1MahtTWs0vkN', // potw-encounter-surfing          potw-194
'6gs9abwx37oQPcItVN3x', // potw-item-blackapricorn          heavyball
'7LWTmIv7zPvz9AYbapkT', // potw-npc-radio          undefined
'9ypUvoemXYu8tJz0MYl9', // potw-encounter-surfing          potw-194
'AnlPBaDc5O9abaFDhmE8', // potw-encounter-honey          potw-412-plant-female
'BZznh7YJGMMgxmwfR1oi', // potw-npc-haircutbros          undefined
'G2SGNYcXY3GHzX1hbPKd', // potw-encounter-headbutt          potw-214
'L1vxI8nA0HNeMXBT00uh', // potw-location-cave          potw-527
'L9doPeooVLVVOElVa0Hi', // potw-item-pokeball          pokeball
'NfOU3RoqlnnTmNZLdH7S', // potw-npc-steven          potw-079
'PjAHp88QouU1Aykd3GhR', // potw-npc-steven          potw-079
'Qh423tWfaUqz7h4N7Bmj', // potw-location-cave          potw-527
'S0W33qDHD9Ru9moWxM7c', // potw-encounter-honey          potw-412-plant-female
'TpfNbRiGHTIzYHzph6NO', // potw-npc-steven          waterstone
'V7FENb9zrNCOHiDBzYuM', // potw-encounter-grass          potw-328
'apMIFrVdNbwH4eKZXk1y', // potw-encounter-grass          potw-328
'bMgwrAqqGL01XN7l0wiJ', // potw-npc-haircutbros          undefined
'fdx32L2D5psWD5I3xYxF', // potw-encounter-fishing          potw-116
'h0amZe2SHUh3B52uK7AU', // potw-npc-radio          undefined
'hhY9v78obvFYc7KVYkRX', // potw-item-pokeball          pokeball
'iCXx1zsS11os5YZTA1QB', // potw-encounter-egg          undefined
'ng83tmACBZ3gUUpmGet6', // potw-npc-steven          waterstone
'rDDQICCbltIDGkd9ZdPy', // potw-encounter-fishing          potw-116
'tRNoGjPHniMSlDQJm7v4', // potw-encounter-rocksmash          potw-767
'uji2OecLALn0O5QtuQtC', // potw-item-blackapricorn          heavyball
'unown-potw-333', // undefined          undefined
'unown-potw-334', // undefined          undefined
'unown-potw-335', // undefined          undefined
'unown-potw-336', // undefined          undefined
'y8B1x8HuNVif58iC49tY', // potw-encounter-rocksmash          potw-767
'yjc4cgVxconRsgZwWQss', // potw-encounter-egg          undefined
]

const APRICORN_BLACK = {
  id: '3356342806669950977',
  badge: 'potw-item-blackapricorn',
  description: `A black Apricorn. It has a scent beyond ones experience.`,
  sprite: Sprite.item('blackapricorn'),
  item: 'heavyball',
}

const APRICORN_BLUE = {
  id: '2949734610625363969',
  badge: 'potw-item-blueapricorn',
  description: `A blue Apricorn. It smells a bit like grass.`,
  sprite: Sprite.item('blueapricorn'),
  item: 'lureball',
}

const APRICORN_GREEN = {
  id: '2247384174988099585',
  badge: 'potw-item-greenapricorn',
  description: `A green Apricorn. It has a mysterious, aromatic scent.`,
  sprite: Sprite.item('greenapricorn'),
  item: 'friendball',
}

const APRICORN_PINK = {
  id: '75470478130544641',
  badge: 'potw-item-pinkapricorn',
  description: `A pink Apricorn. It has a nice, sweet scent.`,
  sprite: Sprite.item('pinkapricorn'),
  item: 'loveball',
}

const APRICORN_RED = {
  id: '5881577968043556865',
  badge: 'potw-item-redapricorn',
  description: `A red Apricorn. It assails your nostrils.`,
  sprite: Sprite.item('redapricorn'),
  item: 'levelball',
}

const APRICORN_WHITE = {
  id: '693431197312745473',
  badge: 'potw-item-whiteapricorn',
  description: `A white Apricorn. It does not smell like anything.`,
  sprite: Sprite.item('whiteapricorn'),
  item: 'fastball',
}

const APRICORN_YELLOW = {
  id: '5895299873158201345',
  badge: 'potw-item-yellowapricorn',
  description: `A yellow Apricorn. It has an invigorating scent.`,
  sprite: Sprite.item('yellowapricorn'),
  item: 'moonball',
}

const DOWSE_GRASS = (encounter) => {
  return {
    id: '7741775720380104705',
    badge: 'potw-encounter-grass',
    description: 'Stay out of the tall grass.',
    sprite: Sprite.quest('potw-encounter-grass'),
    encounter,
  }
}

const DOWSE_FISHING = (seed) => {
  const options = [
    P.Horsea,
    P.Goldeen,
    P.Staryu,
    P.Magikarp,
    P.Remoraid,
    P.Carvanha,
    P.Barboach,
    P.Finneon,
    'potw-550-red_stripe', // Basculin-Red
    'potw-550-blue_stripe', // Basculin-Blue
    P.Wishiwashi,
    P.Arrokuda,
    P.Veluza,
  ]
  const encounter = options[seed % options.length]
  return {
    id: '6673243932228321281',
    badge: 'potw-encounter-fishing',
    description: '!! Something is biting!',
    sprite: Sprite.quest('potw-encounter-fishing'),
    encounter
  }
}

const DOWSE_ROCKSMASH = (seed) => {
  const options = [
    P.Geodude,
    P.Krabby,
    P.Dunsparce,
    P.Shuckle,
    P.Corsola,
    P.Roggenrola,
    P.Dwebble,
    P.Binacle,
    P.Wimpod,
    Potw(P.Stunfisk, {form: 'galarian'}),
    P.Nacli,
  ]
  const encounter = options[seed % options.length]
  return {
    id: '2044511085523894273',
    badge: 'potw-encounter-rocksmash',
    description: 'These rocks appear to be breakable. Want to use ROCKSMASH?',
    sprite: Sprite.quest('potw-encounter-rocksmash'),
    encounter
  }
}

const DOWSE_SURFING = (seed) => {
  const options = [
    P.Tentacool,
    P.Lapras,
    P.Wooper,
    P.Mantine,
    P.Wingull,
    P.Barboach,
    P.Corphish,
  ]
  const encounter = options[seed % options.length]
  return {
    id: '3403630602757341185',
    badge: 'potw-encounter-surfing',
    description: 'The water is a deep blue color. Want to use SURF?',
    sprite: Sprite.quest('potw-encounter-surfing'),
    encounter
  }
}

const DOWSE_CAVE = (seed) => {
  const options = [
    P.Zubat,
    P.Golbat,
    P.Diglett,
    P.Graveler,
    P.Slugma,
    P.Swinub,
    P.Sableye,
    P.Mawile,
    P.Woobat,
    P.Salandit,
    P.Glimmet,
  ]
  const encounter = options[seed % options.length]
  return {
    id: '7106557066688331777',
    badge: 'potw-location-cave',
    description: 'Looks dark in here. Something may be lurking.',
    sprite: Sprite.quest('potw-location-cave'),
    encounter
  }
}

const DOWSE_HEADBUTT = (seed) => {
  const options = [
    P.Butterfree,
    P.Beedrill,
    P.Exeggcute,
    P.Aipom,
    P.Pineco,
    P.Heracross,
    P.Crabrawler,
    P.Skwovet,
    P.Tarountula,
  ]
  const encounter = options[seed % options.length]
  return {
    id: '603359204765335553',
    description: 'A Pokemon could be hiding in these trees. Want to use HEADBUTT?',
    badge: 'potw-encounter-headbutt',
    sprite: Sprite.quest('potw-encounter-headbutt'),
    encounter
  }
}

const DOWSE_EGG = (seed) => {
  const options = [
    P.Pichu,
    P.Cleffa,
    P.Igglybuff,
    P.Togepi,
    P.Tyrogue,
    P.Smoochum,
    P.Elekid,
    P.Magby,
    P.Azurill,
    P.Wynaut,
  ]
  const egg = options[seed % options.length]
  return {
    id: '4831271684633788417',
    badge: 'potw-encounter-egg',
    description: 'This egg was found! We have no idea where it came from.',
    sprite: Sprite.egg('potw-001'), // any
    egg
  }
}

const DOWSE_HONEY = (seed) => {
  const options = [
    P.Aipom,
    P.Heracross,
    Potw(P.Burmy, {form: 'plant', gender: 'female'}),
    Potw(P.Burmy, {form: 'plant', gender: 'male'}),
    Potw(P.Combee, {gender: 'male'}),
    P.Cherubi,
    P.Munchlax,
  ]
  const encounter = options[seed % options.length]
  return {
    id: '6876372108390170625',
    badge: 'potw-encounter-honey',
    description: 'A Pokémon is attracted to the sweet scent.',
    sprite: Sprite.quest('potw-encounter-honey'),
    encounter
  }
}

const DOWSE_POKEBALL = () => ({
  id: '2908234643746586625',
  badge: 'potw-item-pokeball',
  description: `A device for catching wild Pokémon. It is thrown like a ball at a Pokémon, comfortably encapsulating its target.`,
  sprite: Sprite.item('pokeball'),
  item: 'pokeball'
})

const DOWSE_APRICORN = (seed) => {
  const options = [
    APRICORN_WHITE,
    APRICORN_GREEN,
    APRICORN_BLACK,
    APRICORN_RED,
    APRICORN_PINK,
    APRICORN_BLUE,
    APRICORN_YELLOW,
  ]
  return options[seed % options.length]
}

const DOWSE_WEIRDTREE = () => ({
  id: '4021802428172075009',
  badge: 'potw-encounter-weirdtree',
  description: 'A weird tree is blocking your path.',
  sprite: Sprite.quest('potw-encounter-weirdtree'),
  encounter: 'potw-185'
})

const DOWSE_NOTHING = () => ({
  id: '6762559460775821313',
  description: 'You see nothing in front of you.',
  badge: 'potw-encounter-nothing',
  sprite: Sprite.quest('potw-encounter-nothing'),
  encounter: P.Kecleon,
})

const DOWSE_ART = () => ({
  // id: 'potw-encounter-nothing',
  description: 'You see nothing in front of you.',
  badge: 'potw-235',
  sprite: Sprite.quest('potw-encounter-nothing'),
  encounter: P.Smeargle,
})

const DOWSE_HAIRCUTBROS = () => ({
  id: '1873374299683815425',
  badge: 'potw-npc-haircutbros',
  description: 'Would you be interested in improving the bond between you and your Pokemon?',
  sprite: Sprite.quest('potw-npc-haircutbros'),
})

const DOWSE_RADIO = () => ({
  id: '9152475527095779329',
  badge: 'potw-npc-radio',
  description: `Tune to station 10.5, it is almost time for the Buena Quiz Show!`,
  sprite: Sprite.quest('potw-npc-radio'),
})

const DOWSE_STEVEN = (seed) => {
  const options = [
    'leafstone',
    'firestone',
    'waterstone',
    'thunderstone',
    'sunstone',
    'moonstone',
  ]
  const item = options[seed % options.length]
  return {
    id: '7374486060144787457',
    badge: 'potw-npc-steven',
    description: 'It is the champion, Steven Stone!',
    sprite: Sprite.quest('potw-npc-steven'),
    item,
  }
}

const DOWSE_MAGNETTRAIN = (seed) => {
  const encounters = [
    P.Golbat,
    P.Poliwhirl,
    P.Slowpoke,
    P.Onix,
    P.Chansey,
    P.Seadra,
    P.Scyther,
    P.Porygon,
  ]
  const encounter = encounters[seed % encounters.length]
  const items = [
    'kingsrock', //
    'metalcoat', //
    'dragonscale', //
    'upgrade', //
  ]
  const item = items[seed % items.length]
  return {
    id: '7374486060144787457',
    badge: 'potw-npc-steven',
    description: 'It is the champion, Steven Stone!',
    sprite: Sprite.quest('potw-npc-steven'),
    magnet: true,
    encounter,
    item,
  }
}

const FOSSIL_AMBER = () => ({
  id: '3026295804290662401',
  badge: 'potw-fossil-oldamber',
  description: 'A piece of amber that still contains the genetic material of an ancient Pokémon. It is clear with a tawny, reddish tint.',
  sprite: Sprite.quest('potw-fossil-oldamber'),
  encounter: 'potw-142',
})

const FOSSIL_DOME = () => ({
  id: '2912738243373957121',
  badge: 'potw-fossil-dome',
  description: `A fossil from a prehistoric Pokémon that once lived in the sea. It could be a shell or carapace.`,
  sprite: Sprite.quest('potw-fossil-dome'),
  encounter: 'potw-140',
})

const FOSSIL_HELIX = () => ({
  id: '1283613854730813441',
  badge: 'potw-fossil-helix',
  description: 'A fossil from a prehistoric Pokémon that once lived in the sea. It might be a piece of a seashell.',
  sprite: Sprite.quest('potw-fossil-helix'),
  encounter: 'potw-138',
})

const FOSSIL_ROOT = () => ({
  id: '6401708540632760321',
  badge: 'potw-fossil-root',
  description: 'A fossil from a prehistoric Pokémon that once lived in the sea. It looks as if it could be part of a plant root.',
  sprite: Sprite.quest('potw-fossil-root'),
  encounter: 'potw-345'
})

const FOSSIL_CLAW = () => ({
  id: '6509794931689652225',
  badge: 'potw-fossil-claw',
  description: 'A fossil from a prehistoric Pokémon that once lived in the sea. It appears to be a fragment of a claw.',
  sprite: Sprite.quest('potw-fossil-claw'),
  encounter: 'potw-347'
})

const FOSSIL_SKULL = () => ({
  id: '7092544890503954433',
  badge: 'potw-fossil-skull',
  description: `A fossil of a prominent forehead.`,
  sprite: Sprite.quest('potw-fossil-skull'),
  encounter: 'potw-408',
})

const FOSSIL_ARMOR = () => ({
  id: '8992817642649681921',
  badge: 'potw-fossil-armor',
  description: 'A fossil of a fortified forehead.',
  sprite: Sprite.quest('potw-fossil-armor'),
  encounter: 'potw-410',
})

const FOSSIL_COVER = () => ({
  id: '922367110401753089',
  badge: 'potw-fossil-cover',
  description: 'An ancient fossil. Whatever it came from, it had a hard shell.',
  sprite: Sprite.quest('potw-fossil-cover'),
  encounter: 'potw-564',
})

const FOSSIL_PLUME = () => ({
  id: '5534053128829140993',
  badge: 'potw-fossil-plume',
  description: 'An ancient fossil. Whatever it came from, it could fly poorly.',
  sprite: Sprite.quest('potw-fossil-plume'),
  encounter: 'potw-566',
})

const FOSSIL_JAW = () => ({
  id: '3402531091129565185',
  badge: 'potw-fossil-jaw',
  description: 'It is hard to say what this fossil may have come from. All that is left is a jaw.',
  sprite: Sprite.quest('potw-fossil-jaw'),
  encounter: 'potw-696',
})

const FOSSIL_SAIL = () => ({
  id: '5870503686928596993',
  badge: 'potw-fossil-sail',
  description: 'It is hard to say what this fossil may have come from. All that is left is a sail.',
  sprite: Sprite.quest('potw-fossil-sail'),
  encounter: 'potw-698',
})

const seed = weeklyId

const active = [
  DOWSE_GRASS(P.Swablu),
  DOWSE_FISHING(seed),
  DOWSE_ROCKSMASH(seed),
  DOWSE_SURFING(seed),
  DOWSE_CAVE(seed),
  DOWSE_HEADBUTT(seed),
  DOWSE_EGG(seed),
  DOWSE_HONEY(seed),
  DOWSE_POKEBALL(),
  DOWSE_APRICORN(seed),
  DOWSE_MAGNETTRAIN(seed),
  DOWSE_HAIRCUTBROS(),
  DOWSE_RADIO(),
  DOWSE_STEVEN(seed),
  // DOWSE_WEIRDTREE(),
  // DOWSE_NOTHING(),
  // FOSSIL_AMBER(),
  // FOSSIL_ARMOR(),
  // FOSSIL_CLAW(),
  // FOSSIL_COVER(),
  // FOSSIL_DOME(),
  // FOSSIL_HELIX(),
  // FOSSIL_JAW(),
  // FOSSIL_PLUME(),
  // FOSSIL_ROOT(),
  // FOSSIL_SAIL(),
  // FOSSIL_SKULL(),
];

const shuffle = [
  'RDYwoV8ZGOpBSdrp7vUc', // Mew truck
  'Xv6mAuwg9cnNykghYYEl', // Fab Mail
  'geEzpCyuSiPxeaVUuCen', // Dream Mail
  'hDcDXWmJgszg2w01NsYT', // Bead Mail
  'mKB5KRO0zXgdYRX5IT9u', // Air Mail
  // Ditto gen 1
  'eumLWmbJz5bTJtP3g9d1',
  'fkRVdArfT9Ar6LSBf9UO',
  'jPtqR5h7bhZCQCWS0qdk',
  'ZgfdGOEsnr5Xa7DIjFBB',
  'i6JxFNB0vflDn6EVCzCK',
  // Ditto gen 2
  '9pMpzklpko0uWo9LxXG6',
  'tv035IHt8ZXhiHbrcL9p',
  'E37CUdJXNmD0EjHmv5BS',
  // Ditto gen 3
  'Wp3NrkugXF5oDtAA2x4R',
  'O6RiCJARLgrlcKFiIF9I',
  'NKWk2SSzfDR1GBuw5Gte',
  's233iymSHWm4HxT3Q2M4', // Squirtbottle
  '36NAlRfdNYXVi0Nh2Xvz', // Poké Doll
  'nYMmUHukrSWQA6dKVhT9', // Lugia
  'acEfMaNcEAbk3ZHOUJUn', // Ho-Oh
  'uKy8bueq7RfB2Ia6akfq', // Celebi
  'anOUNkH5HIfmTJJW0gbU', // Devon Scope
  'oscgmHCCtAgoVD15KG1e', // Kyogre
  'vf0sLO0DvvXFDvb23mlf', // Groudon
  'ggJHm8iE2YI0bxlyXxjo', // Regice
  '4rIca77rI58p349pgWEK', // Regirock
  'u77F1gEHfRe5kbMN5hP5', // Registeel
  'KT67Urw7EtzXitZ4KFa0', // Rayquaza
  'BZNDy1Hccc6xO03MdStA', // Jirachi
  'Xv1vMdFBFFqitJNgmPrU', // Deoxys
  'BillPRwi517H2SsXdXk6', // Deoxys-A
  'aCSab2jD3CkpIKUqmMp7', // Deoxys-D
  'xdDzQkmHNctK2tLbGwd7', // Deoxys-S
  // 'GZejp1VvyFQ9jGAv2fTS', // Spiritomb
  '4F6X3icebjZ0zVT26aEh', // Armor Fossil
  'o07k1kbYzbEi9e4e9gB4', // Skull Fossil
  'nPzUgf2rVIKixiGpRYpL', // Plume Fossil
  'ex3P3kSgF1e3tXtfZuju', // Cover Fossil
];

const { exec } = require('child_process');

async function getRecipients(internalBadgeCode) {
  // function reassignOwners(internalBadgeCode, recipients) {
  const command =
    `/google/data/ro/projects/gaiamint/bin/get_mint --type=loas --text --endusercreds > /tmp/euc.txt
  echo "
    badge_id: ${internalBadgeCode}
    page_size:1000
    user_id_format: 3
    " \\
      | stubby --rpc_creds_file=/tmp/euc.txt \\
      call blade:google.corp.moma.badges.v1.badgesservice-prod BadgesService.GetMembership
  `

  return new Promise((res, rej) => {
    exec(command, (err, stdout, stderr) => {
      if (stdout) {
        const lines = stdout.split('\n')
        const list = lines.filter(l => l.trim().startsWith('key: '))
          .map(l => l.replace('key: "', ''))
          .map(l => l.replace('@google.com"', ''))
          .map(l => l.trim())
        res(list)
        return;
      }
      if (err) {
        console.log(`error: ${err.message}`);
        rej(stderr)
        return;
      }
      if (stderr) {
        console.log(`stderr: ${stderr}`);
        rej(stderr)
        return;
      }
    })
  })
}
  
async function removeRecipients(internalBadgeCode, recipients) {
  const command =
    `/google/data/ro/projects/gaiamint/bin/get_mint --type=loas --text --endusercreds > /tmp/euc.txt
  echo "
    badge_id: ${internalBadgeCode}
    users {
      ${recipients.map(r => `user_ids { username: '${r}' }`)}
    }
    " \\
      | stubby --rpc_creds_file=/tmp/euc.txt \\
      call blade:google.corp.moma.badges.v1.badgesservice-prod BadgesService.DeleteMembership
  `

  return new Promise((res, rej) => {
    exec(command, (err, stdout, stderr) => {
      if (stdout) {
        const lines = stdout.split('\n')
        const list = lines.filter(l => l.trim().startsWith('key: '))
          .map(l => l.replace('key: "', ''))
          .map(l => l.replace('@google.com"', ''))
          .map(l => l.trim())
        res(list)
        return;
      }
      if (err) {
        console.log(`error: ${err.message}`);
        rej(stderr)
        return;
      }
      if (stderr) {
        console.log(`stderr: ${stderr}`);
        rej(stderr)
        return;
      }
    })
  })
}
  
async function addRecipients(internalBadgeCode, recipients) {
  const command =
    `/google/data/ro/projects/gaiamint/bin/get_mint --type=loas --text --endusercreds > /tmp/euc.txt
  echo "
    badge_id: ${internalBadgeCode}
    users {
      ${recipients.map(r => `user_ids { username: '${r}' }`)}
    }
    " \\
      | stubby --rpc_creds_file=/tmp/euc.txt \\
      call blade:google.corp.moma.badges.v1.badgesservice-prod BadgesService.AddMembership
  `

  return new Promise((res, rej) => {
    exec(command, (err, stdout, stderr) => {
      if (stdout) {
        const lines = stdout.split('\n')
        const list = lines.filter(l => l.trim().startsWith('key: '))
          .map(l => l.replace('key: "', ''))
          .map(l => l.replace('@google.com"', ''))
          .map(l => l.trim())
        res(list)
        return;
      }
      if (err) {
        console.log(`error: ${err.message}`);
        rej(stderr)
        return;
      }
      if (stderr) {
        console.log(`stderr: ${stderr}`);
        rej(stderr)
        return;
      }
    })
  })
}

async function reassignMembers(internalBadgeCode, newRecipients) {
  const existingOwners = await getRecipients(internalBadgeCode)
  await removeRecipients(internalBadgeCode, existingOwners)
  await addRecipients(internalBadgeCode, newRecipients)
}

async function updateBadge(internalBadgeCode, name, description, image, url) {
  const command =
  `/google/data/ro/projects/gaiamint/bin/get_mint --type=loas --text --endusercreds > /tmp/euc.txt
echo "
  badge {
    badge_id: ${internalBadgeCode}
    owners {
      user_ids {
        username: 'fleker'
      }
      user_ids {
        email: 'sheets-badge-updater@prod.google.com'
      }
    }
    name: '${name}'
    url: '${url}'
    description: '${description}'
    compliance_status: API_OWNER_COMPLIANCE_RECORDED
  }
  " \\
    | stubby --rpc_creds_file=/tmp/euc.txt \\
    call blade:google.corp.moma.badges.v1.badgesservice-prod BadgesService.UpdateBadge \\
    --set_field "badge.image_bytes=readfile(.${image})" \\
    --field badge.badge_id
`

  return new Promise<void>((res, rej) => {
    exec(command, (err, stdout, stderr) => {
      if (stdout) {
        console.debug(`Update badge ${name} to ${url}`)
        res()
        return;
      }
      if (err) {
        console.log(`error: ${err.message}`);
        rej(stderr)
        return;
      }
      if (stderr) {
        console.log(`stderr: ${stderr}`);
        rej(stderr)
        return;
      }
    })
  })
}

(async function() {
  if (process.argv.length <= 2) {
    return console.log('Needs an action: list or deploy')
  }
  const action = process.argv[2]
  if (action === 'list') {
    // List instead of computing
    const items = await db.collection('hiddenItems').where('active', '==', true).get()

    const datas = items.docs
      .map(d => ({...d.data(), id: d.id}))
      .map(d => ({
        id: d.id,
        badge: d.badge,
        encounter: d.encounter,
        keyItem: d.keyItem,
      }))
    console.log(JSON.stringify(datas))

    for (const doc of items.docs) {
      if (doc.data().keyItem) {
        console.log(doc.id, doc.data().badge, '          ', doc.data().encounter || doc.data().item)
      }
    }
    console.log('---')
    for (const doc of items.docs) {
      if (!doc.data().keyItem) {
        console.log(`'${doc.id}', // ${doc.data().badge}          ${doc.data().encounter || doc.data().item}`)
      }
    }
    return
  }

  // Else action is 'deploy'

  const usersSnapshot = await db.collection('users').get()
  const playerSet: string[] = []
  usersSnapshot.forEach(doc => {
    const {ldap} = doc.data() as Users.Doc
    if (ldap) {
      playerSet.push(doc.data().ldap)
    }
  })

  console.log('Deactivating old items...')
  for (let i = 0; i < inactive.length; i++) {
    const hiddenId = inactive[i]
    await db.collection('hiddenItems').doc(hiddenId).update({
      active: false
    })
  }
 
  console.log('Activating new items...')
  for (let i = 0; i < active.length; i++) {
    const item = active[i];
    const playerItemSet: string[] = []
    for (let j = 0; j < 10; j++) {
      const index = Math.floor(Math.random() * playerSet.length)
      const ldap = playerSet[index]
      playerSet.splice(index, 1) // Remove from set to avoid dupes
      playerItemSet.push(ldap)
    }
    item['active'] = true
    item['ldaps'] = playerItemSet
    const response = await db.collection('hiddenItems').add(item)
    const hiddenId = response.id
    const url = `https://pokemon-of-the-week.firebaseapp.com/dowsing?${hiddenId}`
    await updateBadge(item.id, item.badge, item.description, item.sprite, url)
    console.log(`  ${item.badge}  ${url}`)
  }

  console.log('Shuffling key items...')
  for (let i = 0; i < shuffle.length; i++) {
    const hiddenId = shuffle[i];
    const ldaps: string[] = []
    for (let j = 0; j < 10; j++) {
      const index = Math.floor(Math.random() * playerSet.length)
      const ldap = playerSet[index]
      playerSet.splice(index, 1) // Remove from set to avoid dupes
      ldaps.push(ldap)
    }
    await db.collection('hiddenItems').doc(hiddenId).update({
      ldaps
    })
    console.log(`  ${hiddenId}`)
  }
})()
