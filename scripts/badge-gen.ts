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
      // 'potw-076-alpha-shiny',
      // 'potw-128-combat_breed-shiny',
      // 'potw-129-apricot_stripes-shiny',
      // 'potw-129-apricot_tiger-shiny',
      // 'potw-129-brown_stripes-shiny',
      // 'potw-129-brown_tiger-shiny',
      // 'potw-129-gray_bubbles-shiny',
      // 'potw-129-orange_and_gold_calico-shiny',
      // 'potw-129-orange_and_white_calico-shiny',
      // 'potw-129-orange_orca-shiny',
      // 'potw-129-orange_two_tone-shiny',
      // 'potw-129-purple_bubbles-shiny',
      // 'potw-129-purple_diamonds-shiny',
      // 'potw-129-violet_raindrop-shiny',
      // 'potw-143-alpha-shiny',
      // 'potw-845-gorging-shiny',
      // 'potw-869-flower_caramel_swirl-shiny',
      // 'potw-869-flower_lemon_cream-shiny',
      // 'potw-869-flower_mint_cream-shiny',
      // 'potw-869-flower_ruby_swirl-shiny',
      // 'potw-869-ribbon_caramel_swirl-shiny',
      // 'potw-869-ribbon_lemon_cream-shiny',
      // 'potw-869-ribbon_matcha_cream-shiny',
      // 'potw-869-ribbon_mint_cream-shiny',
      // 'potw-869-ribbon_rainbow_swirl-shiny',
      // 'potw-869-ribbon_ruby_cream-shiny',
      // 'potw-869-ribbon_ruby_swirl-shiny',
      // 'potw-869-ribbon_salted_cream-shiny',
      // 'potw-869-ribbon_vanilla_cream-shiny',
      // 'potw-869-star_lemon_cream-shiny',
      // 'potw-931-blue_plumage',
      // 'potw-931-green_plumage',
      // 'potw-931-white_plumage',
      // 'potw-931-yellow_plumage',
      // 'potw-935',
      // 'potw-936',
      // 'potw-937',
      // 'potw-938',
      // 'potw-939',
      // 'potw-940',
      // 'potw-941',
      // 'potw-946',
      // 'potw-947',
      // 'potw-950',
      // 'potw-950-titan',
      // 'potw-951',
      // 'potw-952',
      // 'potw-953',
      // 'potw-954',
      // 'potw-957',
      // 'potw-958',
      // 'potw-959',
      // 'potw-962',
      // 'potw-962-titan',
      // 'potw-963',
      // 'potw-964-zero',
      // 'potw-965',
      // 'potw-966',
      // 'potw-967',
      // 'potw-968',
      // 'potw-969',
      // 'potw-970',
      // 'potw-971',
      // 'potw-972',
      // 'potw-973',
      // 'potw-974',
      // 'potw-975',
      // 'potw-976',
      // 'potw-977',
      // 'potw-978-curly',
      // 'potw-978-droopy',
      // 'potw-978-stretchy',
      // 'potw-999-chest',
      // 'potw-999-roaming',
      // 'potw-128-aqua_breed',
      // 'potw-996',
      // 'potw-997',
      // 'potw-998',
      'potw-199-galarian-shiny',
    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
