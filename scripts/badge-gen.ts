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
      'potw-1000-shiny',
      'potw-1001-shiny',
      'potw-1002-shiny',
      'potw-1003-shiny',
      'potw-1004-shiny',
      'potw-1009-shiny',
      'potw-1010-shiny',
      'potw-1011',
      'potw-1011-shiny',
      'potw-1014',
      'potw-1014-shiny',
      'potw-1015',
      'potw-1015-shiny',
      'potw-1016',
      'potw-1016-shiny',
      'potw-1017',
      'potw-1017-shiny',
      'potw-1018',
      'potw-1018-shiny',
      'potw-1019',
      'potw-1019-shiny',
      'potw-1020',
      'potw-1020-shiny',
      'potw-1021',
      'potw-1021-shiny',
      'potw-1022',
      'potw-1022-shiny',
      'potw-1023',
      'potw-1023-shiny',
      'potw-1024',
      'potw-1025',
      'potw-242-alpha',
      'potw-242-alpha-shiny',
      'potw-650-shiny',
      'potw-651-shiny',
      'potw-652-shiny',
      'potw-653-shiny',
      'potw-654-shiny',
      'potw-655-shiny',
      'potw-656-shiny',
      'potw-657-shiny',
      'potw-658-shiny',
      'potw-659-shiny',
      'potw-660-shiny',
      'potw-661-shiny',
      'potw-662-shiny',
      'potw-663-shiny',
      'potw-664-shiny',
      'potw-665-shiny',
      'potw-666-shiny',
      'potw-667-shiny',
      'potw-668-shiny',
      'potw-672-shiny',
      'potw-673-shiny',
      'potw-674-shiny',
      'potw-675-shiny',
      'potw-676-shiny',
      'potw-677-shiny',
      'potw-678-shiny',
      'potw-679-shiny',
      'potw-680-shiny',
      'potw-681-shiny',
      'potw-682-shiny',
      'potw-683-shiny',
      'potw-684-shiny',
      'potw-685-shiny',
      'potw-686-shiny',
      'potw-687-shiny',
      'potw-688-shiny',
      'potw-689-shiny',
      'potw-690-shiny',
      'potw-691-shiny',
      'potw-692-shiny',
      'potw-693-shiny',
      'potw-694-shiny',
      'potw-695-shiny',
      'potw-696-shiny',
      'potw-697-shiny',
      'potw-698-shiny',
      'potw-699-shiny',
      'potw-700-shiny',
      'potw-701-shiny',
      'potw-702-shiny',
      'potw-703-shiny',
      'potw-704-shiny',
      'potw-705-shiny',
      'potw-706-shiny',
      'potw-707-shiny',
      'potw-708-shiny',
      'potw-709-shiny',
      'potw-710-shiny',
      'potw-712-shiny',
      'potw-713-shiny',
      'potw-714-shiny',
      'potw-715-shiny',
      'potw-716-shiny',
      'potw-717-shiny',
      'potw-719-shiny',
      'potw-722-shiny',
      'potw-723-shiny',
      'potw-724-shiny',
      'potw-725-shiny',
      'potw-726-shiny',
      'potw-727-shiny',
      'potw-728-shiny',
      'potw-729-shiny',
      'potw-730-shiny',
      'potw-731-shiny',
      'potw-732-shiny',
      'potw-733-shiny',
      'potw-734-shiny',
      'potw-735-shiny',
      'potw-736-shiny',
      'potw-737-shiny',
      'potw-738-shiny',
      'potw-739-shiny',
      'potw-740-shiny',
      'potw-742-shiny',
      'potw-743-shiny',
      'potw-744-shiny',
      'potw-746-shiny',
      'potw-747-shiny',
      'potw-748-shiny',
      'potw-749-shiny',
      'potw-750-shiny',
      'potw-751-shiny',
      'potw-752-shiny',
      'potw-753-shiny',
      'potw-754-shiny',
      'potw-755-shiny',
      'potw-756-shiny',
      'potw-757-shiny',
      'potw-758-shiny',
      'potw-759-shiny',
      'potw-760-shiny',
      'potw-761-shiny',
      'potw-762-shiny',
      'potw-763-shiny',
      'potw-764-shiny',
      'potw-765-shiny',
      'potw-766-shiny',
      'potw-767-shiny',
      'potw-768-shiny',
      'potw-769-shiny',
      'potw-770-shiny',
      'potw-771-shiny',
      'potw-772-shiny',
      'potw-773-shiny',
      'potw-775-shiny',
      'potw-776-shiny',
      'potw-777-shiny',
      'potw-778-shiny',
      'potw-779-shiny',
      'potw-780-shiny',
      'potw-781-shiny',
      'potw-782-shiny',
      'potw-783-shiny',
      'potw-784-shiny',
      'potw-785-shiny',
      'potw-786-shiny',
      'potw-787-shiny',
      'potw-788-shiny',
      'potw-789-shiny',
      'potw-790-shiny',
      'potw-791-shiny',
      'potw-792-shiny',
      'potw-793-shiny',
      'potw-794-shiny',
      'potw-795-shiny',
      'potw-796-shiny',
      'potw-797-shiny',
      'potw-798-shiny',
      'potw-799-shiny',
      'potw-800-shiny',
      'potw-801-shiny',
      'potw-802-shiny',
      'potw-803-shiny',
      'potw-804-shiny',
      'potw-805-shiny',
      'potw-806-shiny',
      'potw-807-shiny',
      'potw-808-shiny',
      'potw-809-shiny',
      'potw-810-shiny',
      'potw-811-shiny',
      'potw-812-shiny',
      'potw-813-shiny',
      'potw-814-shiny',
      'potw-815-shiny',
      'potw-816-shiny',
      'potw-817-shiny',
      'potw-818-shiny',
      'potw-819-shiny',
      'potw-820-shiny',
      'potw-821-shiny',
      'potw-822-shiny',
      'potw-823-shiny',
      'potw-824-shiny',
      'potw-825-shiny',
      'potw-826-shiny',
      'potw-827-shiny',
      'potw-828-shiny',
      'potw-829-shiny',
      'potw-830-shiny',
      'potw-831-shiny',
      'potw-832-shiny',
      'potw-833-shiny',
      'potw-834-shiny',
      'potw-835-shiny',
      'potw-836-shiny',
      'potw-837-shiny',
      'potw-838-shiny',
      'potw-839-shiny',
      'potw-840-shiny',
      'potw-841-shiny',
      'potw-842-shiny',
      'potw-843-shiny',
      'potw-844-shiny',
      'potw-845-shiny',
      'potw-846-shiny',
      'potw-847-shiny',
      'potw-848-shiny',
      'potw-850-shiny',
      'potw-851-shiny',
      'potw-852-shiny',
      'potw-853-shiny',
      'potw-854-shiny',
      'potw-856-shiny',
      'potw-857-shiny',
      'potw-858-shiny',
      'potw-859-shiny',
      'potw-860-shiny',
      'potw-861-shiny',
      'potw-862-shiny',
      'potw-863-shiny',
      'potw-864-shiny',
      'potw-865-shiny',
      'potw-866-shiny',
      'potw-867-shiny',
      'potw-868-shiny',
      'potw-870-shiny',
      'potw-871-shiny',
      'potw-872-shiny',
      'potw-873-shiny',
      'potw-874-shiny',
      'potw-876-shiny',
      'potw-878-shiny',
      'potw-879-shiny',
      'potw-880-shiny',
      'potw-881-shiny',
      'potw-882-shiny',
      'potw-883-shiny',
      'potw-884-shiny',
      'potw-885-shiny',
      'potw-886-shiny',
      'potw-887-shiny',
      'potw-893-shiny',
      'potw-894-shiny',
      'potw-895-shiny',
      'potw-896-shiny',
      'potw-897-shiny',
      'potw-898-shiny',
      'potw-899-shiny',
      'potw-900-shiny',
      'potw-901-shiny',
      'potw-902-shiny',
      'potw-903-shiny',
      'potw-904-shiny',
      'potw-906-shiny',
      'potw-907-shiny',
      'potw-908-shiny',
      'potw-909-shiny',
      'potw-910-shiny',
      'potw-911-shiny',
      'potw-912-shiny',
      'potw-913-shiny',
      'potw-914-shiny',
      'potw-915-shiny',
      'potw-916-shiny',
      'potw-917-shiny',
      'potw-918-shiny',
      'potw-919-shiny',
      'potw-920-shiny',
      'potw-921-shiny',
      'potw-923-shiny',
      'potw-924-shiny',
      'potw-926-shiny',
      'potw-927-shiny',
      'potw-928-shiny',
      'potw-930-shiny',
      'potw-931-yellow_plumage-shiny',
      'potw-932-shiny',
      'potw-933-shiny',
      'potw-934-shiny',
      'potw-935-shiny',
      'potw-936-shiny',
      'potw-937-shiny',
      'potw-938-shiny',
      'potw-939-shiny',
      'potw-940-shiny',
      'potw-941-shiny',
      'potw-943-shiny',
      'potw-944-shiny',
      'potw-945-shiny',
      'potw-946-shiny',
      'potw-947-shiny',
      'potw-949-shiny',
      'potw-950-shiny',
      'potw-951-shiny',
      'potw-953-shiny',
      'potw-956-shiny',
      'potw-957-shiny',
      'potw-958-shiny',
      'potw-959-shiny',
      'potw-960-shiny',
      'potw-961-shiny',
      'potw-962-shiny',
      'potw-963-shiny',
      'potw-964-hero',
      'potw-964-zero-shiny',
      'potw-965-shiny',
      'potw-966-shiny',
      'potw-967-shiny',
      'potw-969-shiny',
      'potw-970-shiny',
      'potw-971-shiny',
      'potw-972-shiny',
      'potw-973-shiny',
      'potw-974-shiny',
      'potw-975-shiny',
      'potw-976-shiny',
      'potw-979-shiny',
      'potw-980-shiny',
      'potw-981-shiny',
      'potw-983-shiny',
      'potw-984-shiny',
      'potw-985-shiny',
      'potw-986-shiny',
      'potw-988-shiny',
      'potw-990-shiny',
      'potw-991-shiny',
      'potw-992-shiny',
      'potw-993-shiny',
      'potw-996-shiny',
      'potw-998-shiny',
    ]

    for (const y of x) {
      await postBadgeFor(y as BadgeId)
    }
  } catch (e) {
    console.error(e)
  }
})()
