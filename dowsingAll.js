const admin = require('firebase-admin');
const Sprite = require('./functions/lib/shared/sprites')

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '53oxeHb6zvtazTaTuMYx', // potw-encounter-rocksmash          potw-213
  '6Ma4BstMfupf0ziNGYD8', // potw-npc-steven          firestone
  '8Q0WzCxai3fsehXpQ9Zv', // potw-encounter-egg          undefined
  '8zMf5zdbxKwh3h7EPBMG', // potw-encounter-honey          potw-214
  'BIsYePpzj2qTkOUbNC8T', // potw-location-cave          potw-303
  'BrPZ0XIz5RCdT9OrFZZG', // potw-encounter-honey          potw-214
  'D2QTz7iwQnmzTFGDjHQZ', // potw-npc-steven          firestone
  'DRF7bwkix1DeBQ9g3HJH', // potw-encounter-grass          potw-441
  'DbQR1GzDKB4JqWOwKJrV', // potw-item-yellowapricorn          moonball
  'E3kL4MH9PSltAI0ku8JV', // potw-item-yellowapricorn          moonball
  'GtoNxLDMw71j0rjuqxky', // potw-encounter-honey          potw-214
  'K0QdfL4ExbFoUB4mDA5T', // potw-item-pokeball          pokeball
  'L0wfZOI5umfdahg29km7', // potw-encounter-headbutt          potw-214
  'MpqZ5DeOzKwDOS5Yk2V4', // potw-item-pokeball          pokeball
  'PjZy6PfVz4ITGOrxKKvu', // potw-encounter-fishing          potw-120
  'Qq9BUL9xmULXMHxs3geo', // potw-encounter-grass          potw-441
  'SAMZjPzI8sIMUirCVBVH', // potw-encounter-rocksmash          potw-213
  'T1CpWWpFUQwR5grc6tw1', // potw-encounter-egg          undefined
  'WaDJ2R9sy9z4nJ4GrRSt', // potw-npc-radio          undefined
  'WbhWphD8NapMV2ggGT10', // potw-encounter-surfing          potw-339
  'YvWbvFr1dRg4A43zYi1v', // potw-encounter-headbutt          potw-214
  'aDV3NFph2ysrKfB84pMx', // potw-npc-radio          undefined
  'agegUUKGIkYUQzNbkyRa', // potw-item-pokeball          pokeball
  'cJmgTZFFcRXMwjtJ3zkv', // potw-encounter-headbutt          potw-214
  'cV5TIlRZgXxsFYGUoqbW', // potw-npc-haircutbros          undefined
  'dLfTEATy50lh52UsBRzQ', // potw-encounter-surfing          potw-339
  'f6Y1f3zI2kw5yEHk0Bmz', // potw-npc-steven          firestone
  'hMn2zJvNMTBD7yj8k5bX', // potw-encounter-rocksmash          potw-213
  'hdyzZI9LyfQBFI9GPtNu', // potw-location-cave          potw-303
  'jpjd54uxPT8mnu4trOek', // potw-encounter-grass          potw-441
  'llMcdfaJIGjxY8DwrsUn', // potw-item-yellowapricorn          moonball
  'nHxpOi31oxmGa6LpPsur', // potw-encounter-fishing          potw-120
  'pZnk2gDeEOG5uR6GxyPi', // potw-npc-radio          undefined
  'vULFICV1PcZOJka2s94q', // potw-encounter-surfing          potw-339
  'w7q6H14Z969szHJp8VQT', // potw-location-cave          potw-303
  'yCpcnmwTXbpjjwbYlhtG', // potw-encounter-egg          undefined
  'yGKEQD7YYozRSzGjQ2Vt', // potw-encounter-fishing          potw-120
  'ymkt5OsGUysCicdH3kUM', // potw-npc-haircutbros          undefined
  'zDqFWqnqVomp4AjsZmIv', // potw-npc-haircutbros          undefined
];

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
  badge: 'potw-item-whiteeapricorn',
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

const active = [
{
  id: '7741775720380104705',
  badge: 'potw-encounter-grass',
  description: 'Stay out of the tall grass.',
  sprite: Sprite.quest('potw-encounter-grass'),
  encounter: 'potw-443', // Gible
  // encounter: 'potw-447', // Riolu
  // encounter: 'potw-449-female', // Hippopotas
  // encounter: 'potw-451', // Skorpi
  // encounter: 'potw-453', // Croagunk
  // encounter: 'potw-455', // Carnivine
  // encounter: 'potw-459', // Snover
}, {
  id: '6673243932228321281',
  badge: 'potw-encounter-fishing',
  description: '!! Something is biting!',
  sprite: Sprite.quest('potw-encounter-fishing'),
  // encounter: 'potw-116', // Horsea
  // encounter: 'potw-118', // Goldeen
  // encounter: 'potw-120', // Staryu
  encounter: 'potw-129', // Magikarp
  // encounter: 'potw-223', // Remoraid
  // encounter: 'potw-318', // Carvanha
  // encounter: 'potw-339', // Barboach
  // encounter: 'potw-456', // Finneon
  // encounter: 'potw-550-redstripe', // Basculin-Red
  // encounter: 'potw-550-bluestripe', // Basculin-Blue
}, {
  id: '2044511085523894273',
  badge: 'potw-encounter-rocksmash',
  description: 'These rocks appear to be breakable. Want to use ROCKSMASH?',
  sprite: Sprite.quest('potw-encounter-rocksmash'),
  // encounter: 'potw-074' // Geodude
  // encounter: 'potw-098' // Krabby
  // encounter: 'potw-206' // Dunsparce
  // encounter: 'potw-213' // Shuckle
  encounter: 'potw-222' // Corsola
  // encounter: 'potw-524' // Roggenrola
}, {
  id: '3403630602757341185',
  badge: 'potw-encounter-surfing',
  description: 'The water is a deep blue color. Want to use SURF?',
  sprite: Sprite.quest('potw-encounter-surfing'),
  // encounter: 'potw-072', // Tentacool
  // encounter: 'potw-073', // Tentacruel
  // encounter: 'potw-131', // Lapras
  // encounter: 'potw-195', // Quagsire
  // encounter: 'potw-226', // Mantine
  // encounter: 'potw-339', // Barboach
  encounter: 'potw-341', // Corphish
}, {
  id: '7106557066688331777',
  badge: 'potw-location-cave',
  description: 'Looks dark in here. Something may be lurking.',
  sprite: Sprite.quest('potw-location-cave'),
  // encounter: 'potw-041', // Zubat
  // encounter: 'potw-042', // Golbat
  // encounter: 'potw-050', // Diglett
  // encounter: 'potw-075', // Graveler
  // encounter: 'potw-218', // Slugma
  // encounter: 'potw-220', // Swinub
  // encounter: 'potw-302', // Sableye
  // encounter: 'potw-303', // Mawile
  encounter: 'potw-527', // Woobat
}, {
  id: '603359204765335553',
  description: 'A Pokemon could be hiding in these trees. Want to use HEADBUTT?',
  badge: 'potw-encounter-headbutt',
  sprite: Sprite.quest('potw-encounter-headbutt'),
  encounter: 'potw-012' // Butterfree
  // encounter: 'potw-015' // Beedrill
  // encounter: 'potw-102' // Exeggcute
  // encounter: 'potw-190' // Aipom
  // encounter: 'potw-204' // Pineco
  // encounter: 'potw-214' // Heracross
}, {
  id: '4831271684633788417',
  badge: 'potw-encounter-egg',
  description: 'This egg was found! We have no idea where it came from.',
  sprite: Sprite.egg('potw-001'), // any
  // egg: 'potw-172', // Pichu
  // egg: 'potw-173', // Cleffa
  // egg: 'potw-174', // Igglybuff
  egg: 'potw-175' // Togepi
  // egg: 'potw-236' // Tyrogue
  // egg: 'potw-238' // Smoochum
  // egg: 'potw-239' // Elekid
  // egg: 'potw-240' // Magby
  // egg: 'potw-298', // Azurill
  // egg: 'potw-360', // Wynaut
}, {
  id: '6876372108390170625',
  badge: 'potw-encounter-honey',
  description: 'A Pokémon is attracted to the sweet scent.',
  sprite: Sprite.quest('potw-encounter-honey'),
  // encounter: 'potw-190',
  // encounter: 'potw-214',
  encounter: 'potw-412-plant-male',
  // encounter: 'potw-412-plant-female',
  // encounter: 'potw-415-male',
  // encounter: 'potw-420',
  // encounter: 'potw-446',
}, {
  id: '2908234643746586625',
  badge: 'potw-item-pokeball',
  description: `A device for catching wild Pokémon. It is thrown like a ball at a Pokémon, comfortably encapsulating its target.`,
  sprite: Sprite.item('pokeball'),
  item: 'pokeball'
},
{
  ...APRICORN_WHITE,
  // ...APRICORN_GREEN,
  // ...APRICORN_BLACK,
  // ...APRICORN_RED,
  // ...APRICORN_PINK,
  // ...APRICORN_BLUE,
  // ...APRICORN_YELLOW,
},
// {
//   id: '4021802428172075009',
//   badge: 'potw-encounter-weirdtree',
//     description: 'A weird tree is blocking your path.',
//     sprite: Sprite.quest('potw-encounter-weirdtree'),
//   encounter: 'potw-185'
// },
// {
//   id: 'potw-encounter-nothing',
//   description: 'You see nothing in front of you.',
//   badge: 'potw-encounter-nothing',
//   sprite: Sprite.quest('potw-encounter-nothing'),
//   encounter: 'potw-352'
// },
// {
//   badge: 'potw-235',
//   encounter: 'potw-235',
//   description: 'Smeargle',
// },
{
  id: '1873374299683815425',
  badge: 'potw-npc-haircutbros',
  description: 'Would you be interested in improving the bond between you and your Pokemon?',
  sprite: Sprite.quest('potw-npc-haircutbros'),
},
{
  id: '9152475527095779329',
  badge: 'potw-npc-radio',
  description: `Tune to station 10.5, it is almost time for the Buena Quiz Show!`,
  sprite: Sprite.quest('potw-npc-radio'),
},
{
  id: '7374486060144787457',
  badge: 'potw-npc-steven',
  description: 'It is the champion, Steven Stone!',
  sprite: Sprite.quest('potw-npc-steven'),
  // item: 'leafstone',
  // item: 'firestone',
  item: 'waterstone',
  // item: 'thunderstone',
  // item: 'sunstone',
  // item: 'moonstone',
},
// {
//   id: '4205271336429289473',
//   badge: 'potw-item-magnettrainpass',
//   description: `A card that grants you access to the maglev train traveling between Kanto and Johto.`,
//   sprite: Sprite.quest('potw-item-magnettrainpass'),
//     // encounter: 'potw-042', // Golbat
//     // encounter: 'potw-061', // Poliwhirl
//     // encounter: 'potw-079', // Slowpoke
//     // encounter: 'potw-095', // Onix
//     // encounter: 'potw-113', // Chansey
//     encounter: 'potw-117', // Seadra
//     // encounter: 'potw-123', // Scyther
//     // encounter: 'potw-137', // Porygon
//     // itemGift: 'kingsrock',
//     // itemGift: 'metalcoat',
//     itemGift: 'dragonscale',
//     // itemGift: 'upgrade',
//     magnet: true,
// }

/*{
  id: '3026295804290662401',
  badge: 'potw-fossil-amber',
  description: 'A piece of amber that still contains the genetic material of an ancient Pokémon. It is clear with a tawny, reddish tint.',
  sprite: Sprite.quest('potw-fossil-oldamber'),
  encounter: 'potw-142',
},
{
  id: '2912738243373957121',
  badge: 'potw-fossil-dome',
  description: `A fossil from a prehistoric Pokémon that once lived in the sea. It could be a shell or carapace.`,
  sprite: Sprite.quest('potw-fossil-dome'),
  encounter: 'potw-140',
},
{
  id: '1283613854730813441',
  badge: 'potw-fossil-helix',
  description: 'A fossil from a prehistoric Pokémon that once lived in the sea. It might be a piece of a seashell.',
  sprite: Sprite.quest('potw-fossil-helix'),
  encounter: 'potw-138',
},
{
  id: '6401708540632760321',
  badge: 'potw-fossil-root',
  description: 'A fossil from a prehistoric Pokémon that once lived in the sea. It looks as if it could be part of a plant root.',
  sprite: Sprite.quest('potw-fossil-root'),
  encounter: 'potw-345'
},
{
  id: '6509794931689652225',
  badge: 'potw-fossil-claw',
  description: 'A fossil from a prehistoric Pokémon that once lived in the sea. It appears to be a fragment of a claw.',
  sprite: Sprite.quest('potw-fossil-claw'),
  encounter: 'potw-347'
},
{
  id: '7092544890503954433',
  badge: 'potw-fossil-skull',
  description: `A fossil of a prominent forehead.`,
  sprite: Sprite.quest('potw-fossil-skull'),
  encounter: 'potw-408',
},
{
  id: '2264686089962782721',
  badge: 'potw-fossil-armor',
  description: 'A fossil of a fortified forehead.',
  sprite: Sprite.quest('potw-fossil-armor'),
  encounter: 'potw-410',
},
{
  id: '2264686089962782721',
  badge: 'potw-fossil-cover',
  description: 'An ancient fossil. Whatever it came from, it had a hard shell.',
  sprite: Sprite.quest('potw-fossil-cover'),
  encounter: 'potw-564',
},
{
  id: '2264686089962782721',
  badge: 'potw-fossil-plume',
  description: 'An ancient fossil. Whatever it came from, it could fly poorly.',
  sprite: Sprite.quest('potw-fossil-plume'),
  encounter: 'potw-566',
},*/
/*
  {
    badge: 'potw-item-leftovers',
    encounter: 'potw-143',
  }
*/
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

  return new Promise((res, rej) => {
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
  if (process.argv.length > 2) {
    // List instead of computing
    const items = await db.collection('hiddenItems').where('active', '==', true).get()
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

  const usersSnapshot = await db.collection('users').get()
  const playerSet = []
  usersSnapshot.forEach(doc => {
    const {ldap} = doc.data()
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
    const playerItemSet = []
    for (let j = 0; j < 10; j++) {
      const index = Math.floor(Math.random() * playerSet.length)
      const ldap = playerSet[index]
      playerSet.splice(index, 1) // Remove from set to avoid dupes
      playerItemSet.push(ldap)
    }
    item.active = true
    item.ldaps = playerItemSet
    const response = await db.collection('hiddenItems').add(item)
    const hiddenId = response.id
    const url = `https://pokemon-of-the-week.firebaseapp.com/dowsing?${hiddenId}`
    await updateBadge(item.id, item.badge, item.description, item.sprite, url)
    console.log(`  ${item.badge}  ${url}`)
  }

  console.log('Shuffling key items...')
  for (let i = 0; i < shuffle.length; i++) {
    const hiddenId = shuffle[i];
    const ldaps = []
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
