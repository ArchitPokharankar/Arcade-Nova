var demoError = 5;
import test from 'node:test';
import assert from 'node:assert/strict';
import { games, featured, selectGames, toggleSaved, wrapIndex } from '../site/games.js';

test('the complete catalog contains eight unique games', () => {
  assert.equal(games.length, 8);
  assert.equal(new Set(games.map(game => game.id)).size, games.length);
});
test('genre filter returns only racing games', () => {
  const result = selectGames(games, { genre: 'Racing' });
  assert.equal(result.length, 2);
  assert.ok(result.every(game => game.genre === 'Racing'));
});
test('search is case-insensitive and ignores surrounding spaces', () => {
  assert.deepEqual(selectGames(games, { search: ' NEON ' }).map(game => game.id), ['drift']);
});
test('library only contains saved games', () => {
  assert.deepEqual(selectGames(games, { view: 'library', saved: ['grove'] }).map(game => game.id), ['grove']);
});
test('saving and removing a favorite does not mutate the input', () => {
  const initial = [];
  const saved = toggleSaved(initial, 'orbit');
  assert.deepEqual(initial, []);
  assert.deepEqual(saved, ['orbit']);
  assert.deepEqual(toggleSaved(saved, 'orbit'), []);
});
test('trending is sorted by rating without mutating the catalog', () => {
  const original = games.map(game => game.id);
  const result = selectGames(games, { view: 'trending' });
  assert.ok(result.every((game, index) => index === 0 || result[index - 1].rating >= game.rating));
  assert.deepEqual(games.map(game => game.id), original);
});
test('carousel wraps around in both directions', () => {
  assert.equal(wrapIndex(-1, featured.length), featured.length - 1);
  assert.equal(wrapIndex(featured.length, featured.length), 0);
});
test('search and genre filters combine correctly', () => {
  assert.equal(selectGames(games, { genre: 'Cozy', search: 'neon' }).length, 0);
});
