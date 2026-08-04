// The Seven's 2026 Hottest NFL QB Rankings, from The Ringer Fantasy Football Show.
//
// The list was revealed four at a time across four episodes and was never
// published in text, so each entry below is transcribed from the episodes:
//   Nos. 13-16  2026-07-13   theringer.com/podcasts/.../te-tiers-brock-bowers-trey-mcbride
//   Nos.  9-12  2026-07-20   .../wr-rankings-sleepers-and-tiers-plus-the-hot-qb-rankings-nos-9-12
//   Nos.  5-8   2026-07-27   .../rb-rankings-sleepers-and-tiers-plus-the-hot-qb-rankings-nos-5-8
//   Nos.  1-4   2026-08-04   .../major-training-camp-injuries-...-with-mina-kimes
//
// Entries with name: null are still missing. Fill in the name and the ESPN id
// and the reveal screen picks them up with no other changes.

export const THE_SEVEN = [
  { rank: 1, name: 'Jalen Hurts', id: '4040715', team: 'PHI' },
  { rank: 2, name: 'Josh Allen', id: '3918298', team: 'BUF' },
  { rank: 3, name: 'Joe Burrow', id: '3915511', team: 'CIN' },
  { rank: 4, name: 'Justin Herbert', id: '4038941', team: 'LAC' },
  { rank: 5, name: 'Dak Prescott', id: '2577417', team: 'DAL' },
  { rank: 6, name: 'Tua Tagovailoa', id: '4241479', team: 'ATL' },
  { rank: 7, name: 'Jordan Love', id: '4036378', team: 'GB' },
  // Sanders is Cleveland's backup in this build, so he is not in the rankable
  // 32 and will always land in "only theirs" on the reveal screen.
  { rank: 8, name: 'Shedeur Sanders', id: '4432762', team: 'CLE' },
  { rank: 9, name: null, id: null, team: null, clue: 'Another boyish cutie' },
  {
    rank: 10,
    name: null,
    id: null,
    team: null,
    clue: 'First-team All-Aura, breaks the top 10',
  },
  {
    rank: 11,
    name: null,
    id: null,
    team: null,
    clue: 'A shocking salt-and-pepper DILF',
  },
  {
    rank: 12,
    name: null,
    id: null,
    team: null,
    clue: 'The fourth and final former no. 1 pick in the pack',
  },
  { rank: 13, name: 'Brock Purdy', id: '4361741', team: 'SF' },
  { rank: 14, name: 'Jayden Daniels', id: '4426348', team: 'WSH' },
  { rank: 15, name: 'Tyler Shough', id: '4360689', team: 'NO' },
  { rank: 16, name: 'Jaxson Dart', id: '4689114', team: 'NYG' },
]

export const SEVEN_COMPLETE = THE_SEVEN.every((e) => e.name)
export const SEVEN_MISSING = THE_SEVEN.filter((e) => !e.name).length

// Named on the show but ranked outside the top 20.
export const OUTSIDE_TOP_20 = [
  'Sam Darnold',
  'Daniel Jones',
  'Kyler Murray',
  'Bo Nix',
]

// Honourable mentions, unranked.
export const HONORABLE_MENTIONS = [
  'Drake Maye',
  'Jared Goff',
  'Fernando Mendoza',
  'Kirk Cousins',
]
