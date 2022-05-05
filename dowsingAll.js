const admin = require('firebase-admin');
const Sprite = require('./functions/lib/shared/src/sprites')

admin.initializeApp({
  credential: admin.credential.cert(require('./service-key.json'))
});

const db = admin.firestore();
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// --- Here are the constants ---
const inactive = [
  '5miKWR4UI8M0XAhySnxO', // potw-encounter-grass          potw-072
  '6CCgvnebCBI7EzgNSgc9', // potw-npc-haircutbros          undefined
  '6VD3oCeMT3gVywNBZXbJ', // potw-npc-haircutbros          undefined
  '7lL0tAnNQ2RHUElQT2OP', // potw-item-pokeball          pokeball
  'K3SPj0IjkWh5215x4BAj', // potw-encounter-rocksmash          potw-557
  'K3cz8SlBCrYnHqQcI4DA', // potw-npc-steven          moonstone
  'KZhtwW1fCx6FDzBx2ywo', // potw-encounter-surfing          potw-195
  'Krz9VfXQVjCt3ZnrQOZn', // potw-npc-steven          sunstone
  'N8c2MZeNcsTEGvuscCbk', // potw-encounter-honey          potw-190
  'Nytd8qWAypeSITqlMxVH', // potw-encounter-fishing          potw-456
  'QNm6aubzPM5lC2De7xL8', // potw-item-blueapricorn          lureball
  'SH3E2aX4NLxy9TthibOG', // potw-encounter-honey          potw-446
  'UIAu3Sf3Nl94fryL4ofo', // potw-npc-radio          undefined
  'UiXI53aBwLbszEZ253L8', // potw-encounter-headbutt          potw-102
  'WViRaXuSPoQkmITfys6j', // potw-encounter-grass          potw-069
  'Y9gnccgCu8Px9xVTwlwg', // potw-encounter-egg          undefined
  'YgnAPL3s7dKWDIokG8JW', // potw-npc-radio          undefined
  'aBYurtMAsxliEr6iyLLg', // potw-encounter-headbutt          potw-190
  'elwsmO8WxY2IiaJrJwOa', // potw-encounter-surfing          potw-226
  'fYqlqGIWlKDibMZ58Iog', // potw-location-cave          potw-220
  'hJBeTGuuArTCEAg3pmdq', // potw-item-magnettrainpass          potw-113
  'iYuSJPA5sJsGFvsvA6of', // potw-item-pinkapricorn          loveball
  'lKyVxXkqZaBcP2JAbwRs', // potw-encounter-fishing          potw-339
  'sx3S8VXdVaeTtJg1Ly9Y', // potw-encounter-egg          undefined
  't7wiq3TvaPPczKx0yEoB', // potw-encounter-rocksmash          potw-524
  'tre2ORqILFpeTCJr5C1f', // potw-location-cave          potw-218
  'unown-potw-177', // undefined          undefined
  'unown-potw-178', // undefined          undefined
  'unown-potw-179', // undefined          undefined
  'unown-potw-180', // undefined          undefined
  'yk3cHNoGg7VNLVMrs5kY', // potw-item-pokeball          pokeball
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
  encounter: 'potw-074', // Rocknroll
}, {
  id: '6673243932228321281',
  badge: 'potw-encounter-fishing',
  description: '!! Something is biting!',
  sprite: Sprite.quest('potw-encounter-fishing'),
  // encounter: 'potw-116', // Horsea
  // encounter: 'potw-118', // Goldeen
  // encounter: 'potw-120', // Staryu
  // encounter: 'potw-129', // Magikarp
  // encounter: 'potw-223', // Remoraid
  // encounter: 'potw-318', // Carvanha
  // encounter: 'potw-339', // Barboach
  // encounter: 'potw-456', // Finneon
  encounter: 'potw-550-redstripe', // Basculin-Red
  // encounter: 'potw-550-bluestripe', // Basculin-Blue
}, {
  id: '2044511085523894273',
  badge: 'potw-encounter-rocksmash',
  description: 'These rocks appear to be breakable. Want to use ROCKSMASH?',
  sprite: Sprite.quest('potw-encounter-rocksmash'),
  encounter: 'potw-074' // Geodude
  // encounter: 'potw-098' // Krabby
  // encounter: 'potw-206' // Dunsparce
  // encounter: 'potw-213' // Shuckle
  // encounter: 'potw-222' // Corsola
  // encounter: 'potw-524' // Roggenrola
  // encounter: 'potw-557' // Dwebble
  // encounter: 'potw-688' // Binacle
}, {
  id: '3403630602757341185',
  badge: 'potw-encounter-surfing',
  description: 'The water is a deep blue color. Want to use SURF?',
  sprite: Sprite.quest('potw-encounter-surfing'),
  // encounter: 'potw-072', // Tentacool
  // encounter: 'potw-073', // Tentacruel
  // encounter: 'potw-131', // Lapras
  // encounter: 'potw-194', // Wooper
  // encounter: 'potw-226', // Mantine
  encounter: 'potw-339', // Barboach
  // encounter: 'potw-341', // Corphish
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
  encounter: 'potw-302', // Sableye
  // encounter: 'potw-303', // Mawile
  // encounter: 'potw-527', // Woobat
}, {
  id: '603359204765335553',
  description: 'A Pokemon could be hiding in these trees. Want to use HEADBUTT?',
  badge: 'potw-encounter-headbutt',
  sprite: Sprite.quest('potw-encounter-headbutt'),
  // encounter: 'potw-012' // Butterfree
  // encounter: 'potw-015' // Beedrill
  // encounter: 'potw-102' // Exeggcute
  // encounter: 'potw-190' // Aipom
  encounter: 'potw-204' // Pineco
  // encounter: 'potw-214' // Heracross
}, {
  id: '4831271684633788417',
  badge: 'potw-encounter-egg',
  description: 'This egg was found! We have no idea where it came from.',
  sprite: Sprite.egg('potw-001'), // any
  // egg: 'potw-172', // Pichu
  // egg: 'potw-173', // Cleffa
  // egg: 'potw-174', // Igglybuff
  // egg: 'potw-175' // Togepi
  // egg: 'potw-236' // Tyrogue
  // egg: 'potw-238' // Smoochum
  // egg: 'potw-239' // Elekid
  egg: 'potw-240' // Magby
  // egg: 'potw-298', // Azurill
  // egg: 'potw-360', // Wynaut
}, {
  id: '6876372108390170625',
  badge: 'potw-encounter-honey',
  description: 'A Pokémon is attracted to the sweet scent.',
  sprite: Sprite.quest('potw-encounter-honey'),
  // encounter: 'potw-190',
  encounter: 'potw-214',
  // encounter: 'potw-412-plant-male',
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
  // ...APRICORN_WHITE,
  // ...APRICORN_GREEN,
  // ...APRICORN_BLACK,
  // ...APRICORN_RED,
  // ...APRICORN_PINK,
  // ...APRICORN_BLUE,
  ...APRICORN_YELLOW,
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
  item: 'leafstone',
  // item: 'firestone',
  // item: 'waterstone',
  // item: 'thunderstone',
  // item: 'sunstone',
  // item: 'moonstone',
},
{
  id: '4205271336429289473',
  badge: 'potw-item-magnettrainpass',
  description: `A card that grants you access to the maglev train traveling between Kanto and Johto.`,
  sprite: Sprite.quest('potw-item-magnettrainpass'),
    // encounter: 'potw-042', // Golbat
    // encounter: 'potw-061', // Poliwhirl
    // encounter: 'potw-079', // Slowpoke
    // encounter: 'potw-095', // Onix
    // encounter: 'potw-113', // Chansey
   encounter: 'potw-117', // Seadra*
      //  encounter: 'potw-123', // Scyther
    // encounter: 'potw-137', // Porygon
    // itemGift: 'kingsrock', //
    // itemGift: 'metalcoat', //*,
   itemGift: 'dragonscale', //*
      // itemGift: 'upgrade', //
    magnet: true,
}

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
},*/
/*,{
  id: '8992817642649681921',
  badge: 'potw-fossil-armor',
  description: 'A fossil of a fortified forehead.',
  sprite: Sprite.quest('potw-fossil-armor'),
  encounter: 'potw-410',
},
{
  id: '922367110401753089',
  badge: 'potw-fossil-cover',
  description: 'An ancient fossil. Whatever it came from, it had a hard shell.',
  sprite: Sprite.quest('potw-fossil-cover'),
  encounter: 'potw-564',
},
{
  id: '5534053128829140993',
  badge: 'potw-fossil-plume',
  description: 'An ancient fossil. Whatever it came from, it could fly poorly.',
  sprite: Sprite.quest('potw-fossil-plume'),
  encounter: 'potw-566',
},
{
  id: '3402531091129565185',
  badge: 'potw-fossil-jaw',
  description: 'It is hard to say what this fossil may have come from. All that is left is a jaw.',
  sprite: Sprite.quest('potw-fossil-jaw'),
  encounter: 'potw-696',
},
{
  id: '5870503686928596993',
  badge: 'potw-fossil-sail',
  description: 'It is hard to say what this fossil may have come from. All that is left is a sail.',
  sprite: Sprite.quest('potw-fossil-sail'),
  encounter: 'potw-698',
},/*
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
