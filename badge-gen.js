/**
 * @fileoverview Scripting for use w/ Moma Badges
 * @see [Badges Console](moma-badges.corp.google.com)
 * @see [Badges API](https://g3doc.corp.google.com/moma/badges/g3doc/api.md?cl=head)
 */

const Pkmn = require('./functions/lib/shared/pokemon')
const Sprite = require('./functions/lib/shared/sprites')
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
    // burmy, wormadam, shellos, gastrodon, rotom, giratina
    for (let i = 480; i < 487; i++) {
      await postBadgeFor(`potw-${i}`)
      await postBadgeFor(`potw-${i}-shiny`)
    }
    for (let i = 488; i < 491; i++) {
      await postBadgeFor(`potw-${i}`)
      await postBadgeFor(`potw-${i}-shiny`)
    }
    await postBadgeFor('potw-492-land')
    await postBadgeFor('potw-492-land-shiny')
    await postBadgeFor('potw-492-sky')
    await postBadgeFor('potw-492-sky-shiny')
    await postBadgeFor('potw-493')
    await postBadgeFor('potw-493-shiny')
    await postBadgeFor('potw-412-plant')
    await postBadgeFor('potw-412-plant-shiny')
    await postBadgeFor('potw-412-trash')
    await postBadgeFor('potw-412-trash-shiny')
    await postBadgeFor('potw-412-sandy')
    await postBadgeFor('potw-412-sandy-shiny')
    await postBadgeFor('potw-413-plant')
    await postBadgeFor('potw-413-plant-shiny')
    await postBadgeFor('potw-413-trash')
    await postBadgeFor('potw-413-trash-shiny')
    await postBadgeFor('potw-413-sandy')
    await postBadgeFor('potw-413-sandy-shiny')
    await postBadgeFor('potw-422-westsea')
    await postBadgeFor('potw-422-westsea-shiny')
    await postBadgeFor('potw-422-eastsea')
    await postBadgeFor('potw-422-eastsea-shiny')
    await postBadgeFor('potw-423-westsea')
    await postBadgeFor('potw-423-westsea-shiny')
    await postBadgeFor('potw-423-eastsea')
    await postBadgeFor('potw-423-eastsea-shiny')
    await postBadgeFor('potw-479')
    await postBadgeFor('potw-479-shiny')
    await postBadgeFor('potw-479-fan')
    await postBadgeFor('potw-479-fan-shiny')
    await postBadgeFor('potw-479-frost')
    await postBadgeFor('potw-479-frost-shiny')
    await postBadgeFor('potw-479-heat')
    await postBadgeFor('potw-479-heat-shiny')
    await postBadgeFor('potw-479-mow')
    await postBadgeFor('potw-479-mow-shiny')
    await postBadgeFor('potw-479-wash')
    await postBadgeFor('potw-479-wash-shiny')
    await postBadgeFor('potw-487-altered')
    await postBadgeFor('potw-487-altered-shiny')
    await postBadgeFor('potw-487-origin')
    await postBadgeFor('potw-487-origin-shiny')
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
