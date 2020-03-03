const admin = require('firebase-admin');

admin.initializeApp({
  storageBucket: 'pokemon-of-the-week.appspot.com',
  credential: admin.credential.cert(require('./service-key.json'))
});
const db = admin.firestore()
const FieldValue = admin.firestore.FieldValue
const settings = {timestampsInSnapshots: true};
db.settings(settings);

// FIXME
const SHINY_LIST_ALL = [
  'potw-001',
  'potw-002',
  'potw-003',
  'potw-004',
  'potw-005',
  'potw-006',
  'potw-007',
  'potw-008',
  'potw-009',
  'potw-012',
  'potw-019',
  'potw-020',
  'potw-025',
  'potw-026',
  'potw-054',
  'potw-055',
  'potw-081',
  'potw-082',
  'potw-092',
  'potw-093',
  'potw-094',
  'potw-095',
  'potw-104',
  'potw-105',
  'potw-113',
  'potw-115',
  'potw-129',
  'potw-130',
  'potw-131',
  'potw-132',
  'potw-133',
  'potw-134',
  'potw-135',
  'potw-136',
  'potw-142',
  'potw-147',
  'potw-148',
  'potw-149',
  'potw-163',
  'potw-164',
  'potw-170',
  'potw-171',
  'potw-172',
  'potw-185',
  'potw-187',
  'potw-188',
  'potw-189',
  'potw-193',
  'potw-196',
  'potw-197',
  'potw-200',
  'potw-202',
  'potw-203',
  'potw-208',
  'potw-213',
  'potw-215',
  'potw-225',
  'potw-231',
  'potw-232',
  'potw-234',
  'potw-235',
  'potw-241',
  'potw-242',
]

const moves = {
  // TM-001
  'Hyper Beam': [
    'potw-003', 'potw-006', 'potw-009', 'potw-012', 'potw-015', 'potw-018',
    'potw-020', 'potw-022', 'potw-024', 'potw-026', 'potw-028', 'potw-031',
    'potw-034', 'potw-036', 'potw-038', 'potw-040', 'potw-042', 'potw-045',
    'potw-047', 'potw-049', 'potw-051', 'potw-053', 'potw-055', 'potw-057',
    'potw-059', 'potw-062', 'potw-065', 'potw-068', 'potw-071', 'potw-073',
    'potw-076', 'potw-078', 'potw-080', 'potw-082', 'potw-085', 'potw-087',
    'potw-089', 'potw-091', 'potw-094', 'potw-097', 'potw-099', 'potw-101',
    'potw-103', 'potw-105', 'potw-108', 'potw-110', 'potw-112', 'potw-113',
    'potw-114', 'potw-115', 'potw-117', 'potw-119', 'potw-121', 'potw-122',
    'potw-123', 'potw-124', 'potw-125', 'potw-126', 'potw-127', 'potw-128',
    'potw-130', 'potw-131', 'potw-134', 'potw-135', 'potw-136', 'potw-137',
    'potw-139', 'potw-141', 'potw-142', 'potw-143', 'potw-144', 'potw-145',
    'potw-146', 'potw-147', 'potw-148', 'potw-149', 'potw-150', 'potw-151',
    'potw-154', 'potw-157', 'potw-160', 'potw-162', 'potw-164', 'potw-166',
    'potw-168', 'potw-169', 'potw-171', 'potw-176', 'potw-178', 'potw-181',
    'potw-182', 'potw-184', 'potw-186', 'potw-189', 'potw-192', 'potw-195',
    'potw-196', 'potw-197', 'potw-199', 'potw-205', 'potw-208', 'potw-210',
    'potw-212', 'potw-214', 'potw-217', 'potw-219', 'potw-221', 'potw-223',
    'potw-224', 'potw-226', 'potw-229', 'potw-230', 'potw-232', 'potw-233',
    'potw-241', 'potw-242', 'potw-243', 'potw-244', 'potw-245', 'potw-246',
    'potw-247', 'potw-248', 'potw-249', 'potw-250', 'potw-251',
  ],
  // TR-001
  'String Shot': [
    'potw-010', 'potw-011', 'potw-012', 'potw-013', 'potw-014', 'potw-015',
    'potw-046', 'potw-047', 'potw-048', 'potw-049', 'potw-127', 'potw-151',
    'potw-165', 'potw-166', 'potw-167', 'potw-168', 'potw-193', 'potw-204',
    'potw-205', 'potw-213', 'potw-223', 'potw-224', 'potw-226',
  ]
}

async function main() {
  const generatedPromises = []
  for (const moveName of Object.keys(moves)) {
    const moveList = moves[moveName]
    moveList.forEach(badgeId => {
      generatedPromises.push(
        db.collection('badges').doc(badgeId).update({
          moveTMs: FieldValue.arrayUnion(moveName)
        }),
      )
      if (SHINY_LIST_ALL.includes(badgeId)) {
        generatedPromises.push(
          db.collection('badges').doc(`${badgeId}-shiny`).update({
            moveTMs: FieldValue.arrayUnion(moveName)
          })
        )
      }
    })
  }

  await Promise.all(generatedPromises)
  console.log('Done')
}

main()