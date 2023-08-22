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
      // 'potw-053-alolan-shiny',
      // 'potw-077-galarian-shiny',
      // 'potw-555-galarian',
      // 'potw-869-berry_ruby_cream',
      // 'potw-774-indigo_core-shiny',
      // 'potw-869-berry_matcha_cream',
      // 'potw-869-berry_ruby_swirl',
      // 'potw-869-clover_caramel_swirl',
      // 'potw-869-clover_ruby_cream',
      // 'potw-869-clover_ruby_swirl',
      // 'potw-869-clover_vanilla_cream',
      // 'potw-869-flower_caramel_swirl',
      // 'potw-869-flower_ruby_cream',
      // 'potw-869-flower_salted_cream',
      // 'potw-869-flower_vanilla_cream',
      // 'potw-869-love_lemon_cream',
      // 'potw-869-love_matcha_cream',
      // 'potw-869-love_ruby_cream',
      // 'potw-869-love_vanilla_cream',
      // 'potw-869-ribbon_matcha_cream',
      // 'potw-869-ribbon_mint_cream',
      // 'potw-869-star_matcha_cream',
      // 'potw-869-star_ruby_cream',
      // 'potw-869-strawberry_matcha_cream',
      // 'potw-869-strawberry_ruby_cream',
      // 'potw-869-strawberry_vanilla_cream',
      // 'potw-869-ribbon_ruby_cream',
      // 'potw-869-star_caramel_swirl',
      // 'potw-110-galarian-shiny',
      // 'potw-869-berry_lemon_cream',
      // 'potw-869-berry_mint_cream',
      // 'potw-869-berry_salted_cream',
      // 'potw-869-flower_ruby_swirl',
      // 'potw-869-love_caramel_swirl',
      // 'potw-869-star_salted_cream',
      // 'potw-890',
      // 'potw-894',
      'potw-869-clover_lemon_cream',
      'potw-869-clover_mint_cream',
      'potw-869-clover_salted_cream',
      'potw-869-love_mint_cream',

    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
