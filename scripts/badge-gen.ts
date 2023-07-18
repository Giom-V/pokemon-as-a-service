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
      // 'potw-722',
      // 'potw-723',
      // 'potw-724',
      // 'potw-725',
      // 'potw-726',
      // 'potw-727',
      // 'potw-728',
      // 'potw-729',
      // 'potw-730',
      // 'potw-731',
      // 'potw-732',
      // 'potw-733',
      // 'potw-734',
      // 'potw-735',
      // 'potw-736',
      // 'potw-737',
      // 'potw-738',
      // 'potw-739',
      // 'potw-740',
      // 'potw-742',
      // 'potw-743',
      // 'potw-744',
      // 'potw-746',
      // 'potw-747',
      // 'potw-748',
      // 'potw-749',
      // 'potw-750',
      // 'potw-751',
      // 'potw-752',
      // 'potw-753',
      // 'potw-754',
      // 'potw-755',
      // 'potw-756',
      // 'potw-757',
      // 'potw-758',
      // 'potw-759',
      // 'potw-760',
      // 'potw-761',
      // 'potw-762',
      // 'potw-763',
      // 'potw-764',
      // 'potw-765',
      // 'potw-766',
      // 'potw-767',
      // 'potw-768',
      // 'potw-769',
      // 'potw-770',
      // 'potw-771',
      // 'potw-772',
      // 'potw-773',
      // 'potw-775',
      // 'potw-776',
      // 'potw-777',
      // 'potw-778',
      // 'potw-779',
      // 'potw-780',
      // 'potw-781',
      // 'potw-782',
      // 'potw-783',
      // 'potw-784',
      // 'potw-785',
      // 'potw-786',
      // 'potw-787',
      // 'potw-788',
      // 'potw-789',
      // 'potw-790',
      // 'potw-791',
      // 'potw-792',
      // 'potw-793',
      // 'potw-794',
      // 'potw-795',
      // 'potw-796',
      // 'potw-797',
      // 'potw-798',
      // 'potw-799',
      // 'potw-800',
      // 'potw-801',
      // 'potw-802',
      // 'potw-803',
      // 'potw-804',
      // 'potw-805',
      // 'potw-806',
      // 'potw-807',
      // 'potw-808',
      // 'potw-809',
      // 'potw-810',
      // 'potw-811',
      // 'potw-812',
      // 'potw-813',
      // 'potw-814',
      // 'potw-815',
      // 'potw-816',
      // 'potw-817',
      // 'potw-818',
      // 'potw-819',
      // 'potw-820',
      // 'potw-821',
      // 'potw-822',
      // 'potw-823',
      // 'potw-824',
      // 'potw-825',
      // 'potw-826',
      // 'potw-827',
      // 'potw-828',
      // 'potw-829',
      // 'potw-830',
      // 'potw-831',
      // 'potw-832',
      // 'potw-833',
      // 'potw-834',
      // 'potw-835',
      // 'potw-836',
      // 'potw-837',
      // 'potw-838',
      // 'potw-839',
      // 'potw-840',
      // 'potw-843',
      // 'potw-844',
      // 'potw-845',
      // 'potw-846',
      // 'potw-847',
      // 'potw-848',
      // 'potw-850',
      // 'potw-851',
      // 'potw-852',
      // 'potw-853',
      // 'potw-854-authentic',
      // 'potw-854-forgery',
      // 'potw-856',
      // 'potw-857',
      // 'potw-858',
      // 'potw-859',
      // 'potw-860',
      // 'potw-861',
      // 'potw-868',
      // 'potw-871',
      // 'potw-874',
      // 'potw-875',
      // 'potw-876',
      // 'potw-877-full_belly',
      // 'potw-877-hangry',
      // 'potw-878',
      // 'potw-879',
      // 'potw-891',
      // 'potw-899',
      // 'potw-900',
      // 'potw-052-galarian-shiny',
      // 'potw-077-galarian',
      // 'potw-078-galarian',
      // 'potw-079-galarian',
      // 'potw-083-galarian',
      // 'potw-144-galarian',
      // 'potw-145-galarian',
      // 'potw-146-galarian',
      // 'potw-263-galarian',
      // 'potw-554-galarian',
      // 'potw-562-galarian',
      // 'potw-618-galarian',
      // 'potw-618-galarian-shiny',
      // 'potw-746-school-shiny',
      // 'potw-754-totem-shiny',
      // 'potw-774-blue_meteor-shiny',
      // 'potw-774-green_core-shiny',
      // 'potw-841',
      // 'potw-866',
      // 'potw-888-crowned_sword',
      // 'potw-888-hero_of_many_battles',
      // 'potw-889-crowned_shield',
      // 'potw-889-hero_of_many_battles',
      'potw-052-galarian',
      'potw-842',
    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
