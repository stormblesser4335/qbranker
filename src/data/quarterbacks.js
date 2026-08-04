// The 32 projected 2026 NFL starting quarterbacks.
// Starter for each team supplied by the repo owner on 2026-08-04.
// ESPN athlete ids and team colours from ESPN's public API.
// Headshots: ESPN CDN, uniformly cropped 350x254 transparent PNGs.

export const QUARTERBACKS = [
  { id: '2578570', name: "Jacoby Brissett", team: 'ARI', teamName: "Arizona Cardinals", color: '#a40227', alt: '#ffffff' },
  { id: '4360423', name: "Michael Penix Jr.", team: 'ATL', teamName: "Atlanta Falcons", color: '#a71930', alt: '#000000' },
  { id: '3916387', name: "Lamar Jackson", team: 'BAL', teamName: "Baltimore Ravens", color: '#29126f', alt: '#000000' },
  { id: '3918298', name: "Josh Allen", team: 'BUF', teamName: "Buffalo Bills", color: '#00338d', alt: '#d50a0a' },
  { id: '4685720', name: "Bryce Young", team: 'CAR', teamName: "Carolina Panthers", color: '#0085ca', alt: '#000000' },
  { id: '4431611', name: "Caleb Williams", team: 'CHI', teamName: "Chicago Bears", color: '#0b1c3a', alt: '#e64100' },
  { id: '3915511', name: "Joe Burrow", team: 'CIN', teamName: "Cincinnati Bengals", color: '#fb4f14', alt: '#000000' },
  { id: '3122840', name: "Deshaun Watson", team: 'CLE', teamName: "Cleveland Browns", color: '#472a08', alt: '#ff3c00' },
  { id: '2577417', name: "Dak Prescott", team: 'DAL', teamName: "Dallas Cowboys", color: '#002a5c', alt: '#b0b7bc' },
  { id: '4426338', name: "Bo Nix", team: 'DEN', teamName: "Denver Broncos", color: '#0a2343', alt: '#fc4c02' },
  { id: '3046779', name: "Jared Goff", team: 'DET', teamName: "Detroit Lions", color: '#0076b6', alt: '#bbbbbb' },
  { id: '4036378', name: "Jordan Love", team: 'GB', teamName: "Green Bay Packers", color: '#204e32', alt: '#ffb612' },
  { id: '4432577', name: "C.J. Stroud", team: 'HOU', teamName: "Houston Texans", color: '#021018', alt: '#eb0028' },
  { id: '3917792', name: "Daniel Jones", team: 'IND', teamName: "Indianapolis Colts", color: '#003b75', alt: '#ffffff' },
  { id: '4360310', name: "Trevor Lawrence", team: 'JAX', teamName: "Jacksonville Jaguars", color: '#007487', alt: '#d7a22a' },
  { id: '3139477', name: "Patrick Mahomes", team: 'KC', teamName: "Kansas City Chiefs", color: '#e31837', alt: '#ffb612' },
  { id: '4038941', name: "Justin Herbert", team: 'LAC', teamName: "Los Angeles Chargers", color: '#0080c6', alt: '#ffc20e' },
  { id: '12483', name: "Matthew Stafford", team: 'LAR', teamName: "Los Angeles Rams", color: '#003594', alt: '#ffd100' },
  { id: '14880', name: "Kirk Cousins", team: 'LV', teamName: "Las Vegas Raiders", color: '#000000', alt: '#a5acaf' },
  { id: '4241479', name: "Tua Tagovailoa", team: 'MIA', teamName: "Miami Dolphins", color: '#008e97', alt: '#fc4c02' },
  { id: '4433970', name: "J.J. McCarthy", team: 'MIN', teamName: "Minnesota Vikings", color: '#4f2683', alt: '#ffc62f' },
  { id: '4431452', name: "Drake Maye", team: 'NE', teamName: "New England Patriots", color: '#002a5c', alt: '#c60c30' },
  { id: '4360689', name: "Tyler Shough", team: 'NO', teamName: "New Orleans Saints", color: '#d3bc8d', alt: '#000000' },
  { id: '4689114', name: "Jaxson Dart", team: 'NYG', teamName: "New York Giants", color: '#003c7f', alt: '#c9243f' },
  { id: '4362887', name: "Justin Fields", team: 'NYJ', teamName: "New York Jets", color: '#115740', alt: '#ffffff' },
  { id: '4040715', name: "Jalen Hurts", team: 'PHI', teamName: "Philadelphia Eagles", color: '#06424d', alt: '#000000' },
  { id: '8439', name: "Aaron Rodgers", team: 'PIT', teamName: "Pittsburgh Steelers", color: '#000000', alt: '#ffb612' },
  { id: '3912547', name: "Sam Darnold", team: 'SEA', teamName: "Seattle Seahawks", color: '#002a5c', alt: '#69be28' },
  { id: '4361741', name: "Brock Purdy", team: 'SF', teamName: "San Francisco 49ers", color: '#aa0000', alt: '#b3995d' },
  { id: '3052587', name: "Baker Mayfield", team: 'TB', teamName: "Tampa Bay Buccaneers", color: '#bd1c36', alt: '#3e3a35' },
  { id: '4688380', name: "Cam Ward", team: 'TEN', teamName: "Tennessee Titans", color: '#4495d2', alt: '#001532' },
  { id: '4426348', name: "Jayden Daniels", team: 'WSH', teamName: "Washington Commanders", color: '#5a1414', alt: '#ffb612' },
];

export const headshot = (id) =>
  `https://a.espncdn.com/i/headshots/nfl/players/full/${id}.png`;
