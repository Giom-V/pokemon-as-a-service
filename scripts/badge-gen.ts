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
      // 'potw-550-white_stripe',
      // 'potw-713-hisuian-shiny',
      // 'potw-902',
      // 'potw-215-hisuian',
      // 'potw-571-hisuian',
      // 'potw-869-flower_mint_cream',
      // 'potw-877-full_belly-shiny',
      // 'potw-877-hangry-shiny',
      // 'potw-901',
      // 'potw-065-alpha',
      // 'potw-078-galarian-shiny',
      // 'potw-083-galarian-shiny',
      // 'potw-570-hisuian',
      // 'potw-869-ribbon_caramel_swirl',
      // 'potw-800-dawn_wings-shiny',
      // 'potw-869-ribbon_ruby_swirl',
      // 'potw-869-ribbon_vanilla_cream',
      // 'potw-869-strawberry_ruby_swirl',
      // 'potw-898-shadow_rider',
      // 'potw-903',
      // 'potw-905-incarnate',
      // 'potw-169-alpha',
      // 'potw-550-white_stripe-shiny',
      // 'potw-869-ribbon_lemon_cream',
      // 'potw-905-therian',
      // 'potw-047-alpha-shiny',
      // 'potw-211-hisuian-shiny',
      // 'potw-784-totem-shiny',
      // 'potw-849-amped-shiny',
      // 'potw-047-alpha',
      // 'potw-800-dusk_mane-shiny',
      // 'potw-059-hisuian-shiny',
      // 'potw-100-hisuian-shiny',
      // 'potw-146-galarian-shiny',
      // 'potw-800-ultra_burst-shiny',
      // 'potw-849-low_key-shiny',
      // 'potw-855-phony-shiny',
      // 'potw-869-berry_vanilla_cream-shiny',
      // 'potw-869-love_vanilla_cream-shiny',
      // 'potw-869-strawberry_matcha_cream-shiny',
      // 'potw-869-strawberry_rainbow_swirl-shiny',
      // 'potw-869-strawberry_vanilla_cream-shiny',
      // 'potw-875-ice_face-shiny',
      // 'potw-875-noice_face-shiny',
      // 'potw-shiny-unknown',
      'potw-122-galarian-shiny',
      'potw-215-hisuian-shiny',
      'potw-869-clover_vanilla_cream-shiny',
      'potw-869-star_vanilla_cream-shiny',
      'potw-888-hero_of_many_battles-shiny',
    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
