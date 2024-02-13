/**
 * @fileoverview Scripting for use w/ Moma Badges
 * @see [Badges Console](moma-badges.corp.google.com)
 * @see [Badges API](https://g3doc.corp.google.com/moma/badges/g3doc/api.md?cl=head)
 */

import { BadgeId } from "../shared/src/pokemon/types"
import * as Pkmn from '../shared/src/pokemon'
import * as Sprite from '../shared/src/sprites'
const { exec } = require('child_process')

function postBadgeFor(badgeId: BadgeId) {
  const badgeName = badgeId
  const pkmn = Pkmn.get(badgeId)
  if (!pkmn) throw new Error(`${badgeId} is invalid Pokemon!`)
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
  return new Promise<void>((res, rej) => {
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

async function getBadge(internalBadgeCode: string) {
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

  return new Promise<void>((res, rej) => {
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

async function updateBadge(internalBadgeCode: string, name: string, description: string, image: string, url: string) {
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
    name: '${name.replace(/,/g, '')}'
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
    const x: string[] = [
      // 'potw-869-love_caramel_swirl-shiny',
      // 'potw-869-strawberry_caramel_swirl-shiny',
      // 'potw-129-black_forehead',
      // 'potw-869-star_ruby_swirl-shiny'
      // 'potw-078-alpha',
      // 'potw-076-alpha',
      // 'potw-128-combat_breed',
      // 'potw-129-alpha-shiny',
      // 'potw-212-alpha',
      // 'potw-869-love_lemon_cream-shiny',
      // 'potw-869-strawberry_lemon_cream-shiny',
      // 'potw-869-strawberry_salted_cream-shiny',
      // 'potw-905-incarnate-shiny',
      // 'potw-194-paldean',
      // 'potw-075-alpha',
      // 'potw-130-alpha-shiny',
      // 'potw-143-alpha',
      // 'potw-980',
      // 'potw-078-alpha-shiny',
      // 'potw-123-alpha',
      // 'potw-555-galarian_zen-shiny',
      // 'potw-869-berry_caramel_swirl-shiny',
      // 'potw-869-berry_rainbow_swirl-shiny',
      // 'potw-869-flower_rainbow_swirl-shiny',
      // 'potw-869-love_ruby_cream-shiny',
      // 'potw-869-love_ruby_swirl-shiny',
      // 'potw-869-star_caramel_swirl-shiny',
      // 'potw-869-star_mint_cream-shiny',
      // 'potw-869-star_salted_cream-shiny',
      // 'potw-900-noble-shiny',
// 'potw-912',
// 'potw-913',
// 'potw-914',
'potw-129-orange_white_and_black_calico-shiny',
'potw-129-purple_patches-shiny',
'potw-129-skelly-shiny',
'potw-130-alpha',
'potw-222-galarian-shiny',
'potw-648',
'potw-670',
'potw-718',
'potw-869-love_matcha_cream-shiny',
'potw-869-love_mint_cream-shiny',
'potw-906',
'potw-907',
'potw-908',
    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
