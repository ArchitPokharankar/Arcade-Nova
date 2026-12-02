export const games = [
  { id: 'orbit', title: 'Beyond Orbit', genre: 'Adventure', sub: 'Sci-fi', rating: 4.9, time: '12–16 hrs', art: 'orbit', label: 'EDITOR’S PICK', color: '#8175dd', description: 'Chart unknown galaxies, decode strange signals and uncover a forgotten civilization among the stars.' },
  { id: 'drift', title: 'Neon Drift', genre: 'Racing', sub: 'Arcade', rating: 4.8, time: '6–10 hrs', art: 'drift', label: 'TRENDING', color: '#f27d9b', description: 'Race through luminous midnight streets, master tight corners and chase the perfect lap in a city that never sleeps.' },
  { id: 'grove', title: 'Whispering Grove', genre: 'Cozy', sub: 'Simulation', rating: 4.9, time: 'At your pace', art: 'grove', label: 'COZY PICK', color: '#8cbba0', description: 'Build a tiny woodland retreat, collect magical plants and make friends in a peaceful forest full of secrets.' },
  { id: 'sky', title: 'Skybound', genre: 'Adventure', sub: 'Exploration', rating: 4.7, time: '10–14 hrs', art: 'sky', label: 'NEW WORLD', color: '#b5a0eb', description: 'Glide between floating islands, solve ancient puzzles and rediscover the wonders hidden above the clouds.' },
  { id: 'pixel', title: 'Pixel Parade', genre: 'Puzzle', sub: 'Casual', rating: 4.6, time: '4–8 hrs', art: 'pixel', label: 'QUICK PLAY', color: '#edb28c', description: 'Match colorful tiles, discover playful patterns and unlock delightful little worlds one clever puzzle at a time.' },
  { id: 'tide', title: 'Moonlit Tides', genre: 'Cozy', sub: 'Exploration', rating: 4.8, time: 'At your pace', art: 'tide', label: 'FAN FAVORITE', color: '#7eaddf', description: 'Sail a quiet ocean beneath a silver moon, discover tiny islands and collect stories from the stars.' },
  { id: 'relay', title: 'Rocket Relay', genre: 'Racing', sub: 'Arcade', rating: 4.5, time: '5–9 hrs', art: 'relay', label: 'FAST TRACK', color: '#eb98b7', description: 'Pilot a little racing rocket through colorful orbital courses and improve your best time with every run.' },
  { id: 'echo', title: 'Echo Architect', genre: 'Puzzle', sub: 'Strategy', rating: 4.7, time: '8–12 hrs', art: 'echo', label: 'BRAIN TEASER', color: '#9e8ee3', description: 'Rearrange impossible architecture, connect resonant shapes and uncover the logic of a mesmerizing dream world.' }
];

export const featured = [
  { id: 'orbit', art: 'hero-orbit', kicker: 'THE UNIVERSE IS YOURS.', title: ['Play beyond', 'ordinary.'], description: 'Lose yourself in worlds worth getting lost in. Discover handpicked adventures, unreal worlds and your next favorite game.' },
  { id: 'drift', art: 'hero-drift', kicker: 'CHASE THE AFTERGLOW.', title: ['Own the', 'night.'], description: 'Fast turns, electric skies and a city built for speed. Find your rhythm on the roads of tomorrow.' },
  { id: 'grove', art: 'hero-grove', kicker: 'A LITTLE MORE MAGIC.', title: ['Get lost in', 'wonder.'], description: 'Leave the rush behind. Find a softer kind of adventure in a forest filled with small discoveries.' }
];

export const genres = ['All games', 'Adventure', 'Racing', 'Cozy', 'Puzzle'];

export function selectGames(list, { genre = 'All games', search = '', view = 'discover', saved = [] } = {}) {
  const query = search.trim().toLowerCase();
  const matches = list.filter(game => (genre === 'All games' || game.genre === genre)
    && (!query || `${game.title} ${game.genre} ${game.sub}`.toLowerCase().includes(query))
    && (view !== 'library' || saved.includes(game.id)));
  return view === 'trending' ? matches.sort((a, b) => b.rating - a.rating) : matches;
}

export function toggleSaved(saved, id) {
  return saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
}

export function wrapIndex(index, length) {
  return ((index % length) + length) % length;
}
