/**
 * @fileoverview Scripting for use w/ Moma Badges
 * @see [Badges Console](moma-badges.corp.google.com)
 * @see [Badges API](https://g3doc.corp.google.com/moma/badges/g3doc/api.md?cl=head)
 */

const Pkmn = require('./functions/lib/shared/src/pokemon')
const Sprite = require('./functions/lib/shared/src/sprites')
const { exec } = require('child_process')

function postBadgeFor(badgeId) {
  const badgeName = badgeId
  const pkmn = Pkmn.get(badgeId)
  const badgeDescription = pkmn.pokedex
  const badgeImageFile = Sprite.pkmn(badgeId)
  const url = 'https://pokemon-of-the-week.web.app'
  console.info(`Creating badge ${badgeName} with ${badgeImageFile}`)
  // console.info(`    ${badgeDescription} - ${url}`)
  const command =
  `/google/data/ro/projects/gaiamint/bin/get_mint --type=loas --text --endusercreds > /tmp/euc.txt
echo "
  badge {
    owners {
      user_ids {
        username: 'fleker'
      }
      user_ids {
        email: 'sheets-badge-updater@prod.google.com'
      }
    }
    name: '${badgeName}'
    url: '${url}'
    description: \\"${badgeDescription}\\"
    compliance_status: API_OWNER_COMPLIANCE_RECORDED
  }" \\
  | stubby --rpc_creds_file=/tmp/euc.txt \\
    call blade:google.corp.moma.badges.v1.badgesservice-prod BadgesService.CreateBadge \\
      --set_field "badge.image_bytes=readfile(.${badgeImageFile})" \\
      --field badge.badge_id`
  return new Promise((res, rej) => {
    exec(command, (err, stdout, stderr) => {
      if (stdout) {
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

async function getBadge(internalBadgeCode) {
  const command =
  `/google/data/ro/projects/gaiamint/bin/get_mint --type=loas --text --endusercreds > /tmp/euc.txt
echo "
  filter {
    badge_id: ${internalBadgeCode}
  }
  page_size:1
  " \\
    | stubby --rpc_creds_file=/tmp/euc.txt \\
    call blade:google.corp.moma.badges.v1.badgesservice-prod BadgesService.ListBadges
`

  return new Promise((res, rej) => {
    exec(command, (err, stdout, stderr) => {
      if (stdout) {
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

// Here is where we run scripts
(async () => {
  try {
const x = [
  'potw-020-totem',
  'potw-025-alolan',
  'potw-027-alolan',
  'potw-028-alolan',
  'potw-037-alolan',
  'potw-038-alolan',
  'potw-050-alolan',
  'potw-051-alolan',
  'potw-052-alolan',
  'potw-074-alolan',
  'potw-074-alolan-shiny',
  'potw-075-alolan',
  'potw-076-alolan',
  'potw-088-alolan',
  'potw-088-alolan-shiny',
  'potw-089-alolan',
  'potw-710',
  'potw-720-confined-shiny',
  'potw-720-unbound-shiny',
  'potw-745-dusk',
  'potw-745-midday',
  'potw-745-midnight',
]

for (const y of x) {
  await postBadgeFor(y)
}
    // const owners = await getRecipients('1977168197345869825')
    // console.log(owners)
    // const deleter = await removeRecipients('1977168197345869825', owners)
    // console.log(deleter)
    // const adder = await addRecipients('1977168197345869825', ['fleker'])
    // console.log(adder)
    // await updateBadge('1977168197345869825',
    //   'potw-item-hpup',
    //   'A nutritious drink for Pokémon. When consumed, it raises the base HP of a single Pokémon.',
    //   Sprite.item('oran'),
    //   'http://google.com')
  } catch (e) {
    console.error(e)
  }
})()
