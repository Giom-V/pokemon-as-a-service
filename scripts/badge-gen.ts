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
      // 'potw-157-hisuian',
      // 'potw-157-hisuian-shiny',
      // 'potw-503-hisuian',
      // 'potw-503-hisuian-shiny',
      // 'potw-549-hisuian',
      // 'potw-628-hisuian',
      // 'potw-705-hisuian',
      // 'potw-713-hisuian',
      // 'potw-724-hisuian',
      // 'potw-724-hisuian-shiny',
      // 'potw-869-star_lemon_cream',
      // 'potw-869-star_mint_cream',
      // 'potw-549-hisuian-shiny',
      // 'potw-628-hisuian-shiny',
      // 'potw-705-hisuian-shiny',
      // 'potw-263-galarian-shiny',
      // 'potw-904',
      // 'potw-211-hisuian',
      // 'potw-743-totem-shiny',
      // 'potw-752-totem-shiny',
      // 'potw-895',
      // 'potw-058-hisuian',
      // 'potw-100-hisuian',
      // 'potw-483-origin',
      // 'potw-484-origin',
      // 'potw-555-galarian_zen',
      // 'potw-706-hisuian-shiny',
      // 'potw-735-totem-shiny',
      // 'potw-758-totem-shiny',
      // 'potw-774-violet_core-shiny',
      // 'potw-777-totem-shiny',
      // 'potw-778-totem-shiny',
      // 'potw-869-strawberry_lemon_cream',
      // 'potw-869-strawberry_mint_cream',
      // 'potw-869-strawberry_salted_cream',
      // 'potw-896',
      // 'potw-897',
      // 'potw-898',
      // 'potw-058-hisuian',
      // 'potw-059-hisuian',
      // 'potw-100-hisuian',
      // 'potw-101-hisuian',
      // 'potw-483-origin',
      // 'potw-483-origin-shiny',
      // 'potw-484-origin',
      // 'potw-484-origin-shiny',
      // 'potw-555-galarian_zen',
      // 'potw-706-hisuian',
      // 'potw-706-hisuian-shiny',
      // 'potw-735-totem-shiny',
      // 'potw-758-totem-shiny',
      // 'potw-774-violet_core-shiny',
      // 'potw-777-totem-shiny',
      // 'potw-778-totem-shiny',
      // 'potw-869-flower_lemon_cream',
      // 'potw-869-strawberry_lemon_cream',
      // 'potw-869-strawberry_mint_cream',
      // 'potw-869-strawberry_salted_cream',
      // 'potw-896',
      // 'potw-897',
      // 'potw-898',
      'potw-854-antique-shiny',
      'potw-854-phony-shiny',
    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
