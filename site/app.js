import { games, featured, genres, selectGames, toggleSaved, wrapIndex } from './games.js';

const $ = selector => document.querySelector(selector);
const state = { view: 'discover', genre: 'All games', search: '', saved: [], slide: 0 };
try {
  const stored = JSON.parse(localStorage.getItem('arcade-nova-library') || '[]');
  if (Array.isArray(stored)) state.saved = [...new Set(stored.filter(id => games.some(game => game.id === id)))];
} catch { /* Library is optional when storage is unavailable. */ }
let selected = null;
let toastTimer;
let carouselTimer;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 2300);
}

function save(id) {
  state.saved = toggleSaved(state.saved, id);
  try { localStorage.setItem('arcade-nova-library', JSON.stringify(state.saved)); } catch { /* Keep current session usable. */ }
  notify(state.saved.includes(id) ? '♡ Added to your library' : 'Removed from your library');
  render();
  if (selected) updateDialogSave();
}

function renderHero() {
  const slide = featured[state.slide];
  const game = games.find(item => item.id === slide.id);
  $('#hero-art').src = `art/${slide.art}.svg`;
  $('#hero-tag').textContent = `EDITOR'S PICK · 0${state.slide + 1} / 03`;
  $('#hero-kicker').textContent = slide.kicker;
  $('#hero-title').innerHTML = `${slide.title[0]}<br><em>${slide.title[1]}</em>`;
  $('#hero-desc').textContent = slide.description;
  $('#hero-game-name').textContent = game.title;
  $('#hero-game-genre').textContent = `${game.genre} · ${game.sub}`;
  const saved = state.saved.includes(game.id);
  $('#hero-save').textContent = saved ? '♥' : '♡';
  $('#hero-save').setAttribute('aria-pressed', String(saved));
  $('#hero-dots').innerHTML = featured.map((_, index) => `<button class="dot ${index === state.slide ? 'active' : ''}" data-slide="${index}" aria-label="Featured game ${index + 1}" aria-pressed="${index === state.slide}"></button>`).join('');
}

function render() {
  const titles = { discover: 'Discover new worlds', trending: 'On everyone’s radar', library: 'Your little universe' };
  const descriptions = { discover: 'A little something for every kind of player.', trending: 'The highest-rated worlds in our collection.', library: 'All the adventures you’ve saved for another day.' };
  $('#breadcrumb').textContent = { discover: 'Discover', trending: 'Trending', library: 'My library' }[state.view];
  $('#section-title').innerHTML = `${titles[state.view]}<span>.</span>`;
  $('#section-description').textContent = descriptions[state.view];
  $('#library-count').textContent = state.saved.length;
  $('#saved-stat').innerHTML = `${String(state.saved.length).padStart(2, '0')} <span>saved</span>`;
  $('#world-count').innerHTML = `${String(games.length).padStart(2, '0')} <span>games</span>`;
  document.querySelectorAll('.nav').forEach(button => {
    const active = button.dataset.genre ? button.dataset.genre === state.genre && state.view === 'discover' : button.dataset.view === state.view && (state.genre === 'All games' || state.view !== 'discover');
    button.classList.toggle('active', active);
  });
  $('#filters').innerHTML = genres.map(genre => `<button class="filter ${genre === state.genre ? 'active' : ''}" data-filter="${genre}" aria-pressed="${genre === state.genre}">${genre}</button>`).join('');
  const list = selectGames(games, state);
  $('#result-count').textContent = `${list.length} ${list.length === 1 ? 'game' : 'games'} found`;
  $('#game-grid').innerHTML = list.length ? list.map(game => {
    const saved = state.saved.includes(game.id);
    return `<article class="game-card glass"><div class="cover" style="--game-color:${game.color}"><button class="cover-open" data-open="${game.id}" aria-label="Explore ${game.title}"><img src="art/${game.art}.svg" alt="" loading="lazy"></button><span class="game-tag">${game.label}</span><button class="save-btn ${saved ? 'saved' : ''}" data-save="${game.id}" aria-label="${saved ? 'Remove' : 'Save'} ${game.title}" aria-pressed="${saved}">${saved ? '♥' : '♡'}</button><span class="cover-index">NOVA / 0${games.indexOf(game) + 1}</span></div><div class="game-body"><div class="game-category"><span style="--game-color:${game.color}"></span>${game.genre} · ${game.sub}</div><div class="game-title-row"><button class="game-title" data-open="${game.id}">${game.title}</button><span class="rating">★ ${game.rating.toFixed(1)}</span></div><div class="game-bottom"><span>◷ &nbsp;${game.time}</span><button data-open="${game.id}" class="open-btn" aria-label="Details for ${game.title}">↗</button></div></div></article>`;
  }).join('') : `<div class="empty"><span>✧</span><h3>${state.view === 'library' ? 'Your library is waiting.' : 'No worlds found.'}</h3><p>${state.view === 'library' ? 'Tap the heart on any game to make it yours.' : 'Try a different search or genre.'}</p><button id="reset-empty" class="primary">Explore all games ↗</button></div>`;
  renderHero();
}

function changeView(view, genre = 'All games') {
  state.view = view;
  state.genre = genre;
  state.search = '';
  $('#search').value = '';
  render();
  if (view !== 'discover' || genre !== 'All games') $('.catalog').scrollIntoView({ behavior: prefersReducedMotion ? 'instant' : 'smooth', block: 'start' });
}

function updateDialogSave() {
  $('#dialog-save').textContent = state.saved.includes(selected.id) ? '♥ Saved · Remove from library' : '♡ Save to library';
}

function openGame(id) {
  selected = games.find(game => game.id === id);
  if (!selected) return;
  $('#dialog-art').src = `art/${selected.art}.svg`;
  $('#dialog-genre').textContent = `${selected.genre} / ${selected.sub}`;
  $('#dialog-title').textContent = selected.title;
  $('#dialog-description').textContent = selected.description;
  $('#dialog-info').textContent = `★ ${selected.rating.toFixed(1)} rating    ·    ◷ ${selected.time}`;
  updateDialogSave();
  $('#game-dialog').showModal();
}

function moveSlide(index) {
  state.slide = wrapIndex(index, featured.length);
  renderHero();
  startCarousel();
}

function startCarousel() {
  clearInterval(carouselTimer);
  if (!prefersReducedMotion && !document.hidden && !$('#hero').matches(':hover') && !$('#hero').contains(document.activeElement)) {
    carouselTimer = setInterval(() => { state.slide = wrapIndex(state.slide + 1, featured.length); renderHero(); }, 7000);
  }
}

$('.sidebar').addEventListener('click', event => {
  const button = event.target.closest('[data-view], [data-genre]');
  if (button) changeView(button.dataset.view || 'discover', button.dataset.genre || 'All games');
});
$('#filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (button) { state.genre = button.dataset.filter; render(); }
});
$('#game-grid').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.save) save(button.dataset.save);
  if (button.dataset.open) openGame(button.dataset.open);
  if (button.id === 'reset-empty') changeView('discover');
});
$('#search').addEventListener('input', event => { state.search = event.target.value; render(); });
$('#see-all').addEventListener('click', () => changeView('discover'));
$('#profile-button').addEventListener('click', () => changeView('library'));
$('#random-game').addEventListener('click', () => openGame(games[Math.floor(Math.random() * games.length)].id));
$('#hero-prev').addEventListener('click', () => moveSlide(state.slide - 1));
$('#hero-next').addEventListener('click', () => moveSlide(state.slide + 1));
$('#hero-dots').addEventListener('click', event => {
  const button = event.target.closest('[data-slide]');
  if (button) moveSlide(Number(button.dataset.slide));
});
$('#hero-details').addEventListener('click', () => openGame(featured[state.slide].id));
$('#hero-save').addEventListener('click', () => save(featured[state.slide].id));
$('#hero').addEventListener('mouseenter', () => clearInterval(carouselTimer));
$('#hero').addEventListener('mouseleave', startCarousel);
$('#hero').addEventListener('focusin', () => clearInterval(carouselTimer));
$('#hero').addEventListener('focusout', () => setTimeout(startCarousel, 0));
document.addEventListener('visibilitychange', startCarousel);
$('#close-dialog').addEventListener('click', () => $('#game-dialog').close());
$('#game-dialog').addEventListener('click', event => { if (event.target === $('#game-dialog')) $('#game-dialog').close(); });
$('#game-dialog').addEventListener('close', () => { selected = null; });
$('#dialog-save').addEventListener('click', () => { if (selected) save(selected.id); });
document.addEventListener('keydown', event => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName) && !$('#game-dialog').open) { event.preventDefault(); $('#search').focus(); }
});
render();
startCarousel();
