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
    await postBadgeFor('potw-550-redstripe')
    await postBadgeFor('potw-550-redstripe-shiny')
    await postBadgeFor('potw-550-bluestripe')
    await postBadgeFor('potw-550-bluestripe-shiny')
    await postBadgeFor('potw-555-zen')
    await postBadgeFor('potw-555-zen-shiny')
    await postBadgeFor('potw-585-spring')
    await postBadgeFor('potw-585-spring-shiny')
    await postBadgeFor('potw-585-summer')
    await postBadgeFor('potw-585-summer-shiny')
    await postBadgeFor('potw-585-autumn')
    await postBadgeFor('potw-585-autumn-shiny')
    await postBadgeFor('potw-585-winter-shiny')
    await postBadgeFor('potw-585-winter')
    await postBadgeFor('potw-586-spring')
    await postBadgeFor('potw-586-spring-shiny')
    await postBadgeFor('potw-586-summer')
    await postBadgeFor('potw-586-summer-shiny')
    await postBadgeFor('potw-586-autumn')
    await postBadgeFor('potw-586-autumn-shiny')
    await postBadgeFor('potw-586-winter-shiny')
    await postBadgeFor('potw-586-winter')
    await postBadgeFor('potw-592-male')
    await postBadgeFor('potw-592-male-shiny')
    await postBadgeFor('potw-592-female')
    await postBadgeFor('potw-592-female-shiny')
    await postBadgeFor('potw-593-male')
    await postBadgeFor('potw-593-male-shiny')
    await postBadgeFor('potw-593-female')
    await postBadgeFor('potw-593-female-shiny')
    for (let i = 551; i <= 584; i++) {
      await postBadgeFor(`potw-${i}`)
      await postBadgeFor(`potw-${i}-shiny`)
    }
    for (let i = 587; i <= 591; i++) {
      await postBadgeFor(`potw-${i}`)
      await postBadgeFor(`potw-${i}-shiny`)
    }
    for (let i = 594; i <= 640; i++) {
      await postBadgeFor(`potw-${i}`)
      await postBadgeFor(`potw-${i}-shiny`)
    }
    for (let i = 643; i <= 644; i++) {
      await postBadgeFor(`potw-${i}`)
      await postBadgeFor(`potw-${i}-shiny`)
    }
    await postBadgeFor('potw-641-incarnate')
    await postBadgeFor('potw-641-incarnate-shiny')
    await postBadgeFor('potw-641-therian')
    await postBadgeFor('potw-641-therian-shiny')

    await postBadgeFor('potw-642-incarnate')
    await postBadgeFor('potw-642-incarnate-shiny')
    await postBadgeFor('potw-642-therian')
    await postBadgeFor('potw-642-therian-shiny')

    await postBadgeFor('potw-645-incarnate')
    await postBadgeFor('potw-645-incarnate-shiny')
    await postBadgeFor('potw-645-therian')
    await postBadgeFor('potw-645-therian-shiny')

    await postBadgeFor('potw-646')
    await postBadgeFor('potw-646-shiny')
    await postBadgeFor('potw-646-black')
    await postBadgeFor('potw-646-black-shiny')
    await postBadgeFor('potw-646-white')
    await postBadgeFor('potw-646-white-shiny')

    await postBadgeFor('potw-647-ordinary')
    await postBadgeFor('potw-647-ordinary-shiny')
    await postBadgeFor('potw-647-resolute')
    await postBadgeFor('potw-647-resolute-shiny')
    await postBadgeFor('potw-648-aria')
    await postBadgeFor('potw-648-aria-shiny')
    await postBadgeFor('potw-648-pirouette')
    await postBadgeFor('potw-648-pirouette-shiny')
    await postBadgeFor('potw-649')
    await postBadgeFor('potw-649-shiny')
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
