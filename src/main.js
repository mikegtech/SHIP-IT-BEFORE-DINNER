import '@fontsource-variable/fredoka/wght.css';
import '@fontsource-variable/nunito/wght.css';
import './style.css';
import { renderArt } from './artwork.js';
import { characters, pages, title } from './story.js';

const audioFiles = import.meta.glob('../narration/v1/*.mp3', {
  eager: true,
  import: 'default',
  query: '?url',
});
const audioUrls = Object.fromEntries(
  Object.entries(audioFiles).map(([path, url]) => [path.split('/').at(-1), url]),
);

const icons = {
  book: '<path d="M12 5.5C9.5 3.8 6.2 3.6 3 5v14c3.2-1.4 6.5-1.2 9 .5 2.5-1.7 5.8-1.9 9-.5V5c-3.2-1.4-6.5-1.2-9 .5Zm0 0v14"/>',
  left: '<path d="m12 5-7 7 7 7M5 12h14"/>',
  right: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  speaker: '<path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>',
};

for (const element of document.querySelectorAll('[data-icon]')) {
  element.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[element.dataset.icon]}</svg>`;
}

const get = (id) => document.getElementById(id);

const cover = get('book-cover');
const coverTitle = get('cover-title');
const castTitle = get('cast-title');
const headerLink = get('header-link');
const reader = get('reader');
const pageTitle = get('page-title');
const pageArt = get('page-art');
const storyText = get('story-text');
const pageCounter = get('page-counter');
const previous = get('previous-page');
const next = get('next-page');
const listen = get('listen');
const listenLabel = get('listen-label');
const audioStatus = get('audio-status');
let currentPage;
let narration;

renderArt(get('cover-art'), 'cover', !location.hash.startsWith('#page-'));

for (const character of characters) {
  const card = document.createElement('article');
  card.className = 'cast-card';

  const art = document.createElement('div');
  art.className = 'cast-art';
  renderArt(art, character.scene);

  const copy = document.createElement('div');
  copy.className = 'cast-copy';
  const name = document.createElement('h3');
  name.textContent = character.name;
  const description = document.createElement('p');
  description.textContent = character.description;
  copy.append(name, description);
  card.append(art, copy);
  get('cast-cards').append(card);
}

const markers = pages.map((page, index) => {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = pageHash(index);
  link.setAttribute('aria-label', `Page ${index + 1} of ${pages.length}. ${page.title}`);
  item.append(link);
  get('page-markers').append(item);
  return link;
});

function pageHash(index) {
  return `#page-${index + 1}`;
}

function routePage() {
  const match = /^#page-(\d+)$/.exec(location.hash);
  if (!match) return null;

  const index = Number(match[1]) - 1;
  return pages[index] ? index : null;
}

function storyParagraph(lines) {
  const paragraph = document.createElement('p');
  lines.forEach((line, index) => {
    if (index) paragraph.append(document.createElement('br'));

    line.split(/\*([^*]+)\*/g).forEach((part, partIndex) => {
      if (partIndex % 2 === 0) {
        paragraph.append(part);
      } else {
        const emphasis = document.createElement('em');
        emphasis.textContent = part;
        paragraph.append(emphasis);
      }
    });
  });
  return paragraph;
}

function showRoute(moveFocus = false) {
  const index = routePage();
  const page = pages[index];
  const changed = currentPage !== index;
  currentPage = index;
  cover.hidden = Boolean(page);
  reader.hidden = !page;
  headerLink.textContent = page ? 'Book cover' : 'Meet the cast';
  headerLink.href = page ? '#' : '#cast';

  if (changed) {
    stopNarration();
    audioStatus.hidden = true;
  }

  if (!page) {
    document.title = title;
    if (location.hash === '#cast') {
      castTitle.parentElement.scrollIntoView();
      if (moveFocus) castTitle.focus({ preventScroll: true });
    } else if (moveFocus && changed && location.hash !== '#main') {
      focusAtTop(coverTitle);
    }
    return;
  }

  if (!changed) return;
  document.title = `${page.title} · ${title}`;
  pageTitle.textContent = page.title;
  pageCounter.textContent = `Page ${index + 1} of ${pages.length}`;
  storyText.replaceChildren(...page.stanzas.map(storyParagraph));
  renderArt(pageArt, page.scene, true);

  const atStart = index === 0;
  const atEnd = index === pages.length - 1;
  previous.href = atStart ? '#' : pageHash(index - 1);
  get('previous-label').textContent = atStart ? 'Cover' : 'Back';
  next.href = atEnd ? '#' : pageHash(index + 1);
  get('next-label').textContent = atEnd ? 'Finish story' : 'Next page';

  markers.forEach((marker, markerIndex) => {
    if (markerIndex === index) marker.setAttribute('aria-current', 'page');
    else marker.removeAttribute('aria-current');
    marker.classList.toggle('is-read', markerIndex < index);
  });

  if (moveFocus) focusAtTop(pageTitle);
}

function focusAtTop(heading) {
  window.scrollTo(0, 0);
  heading.focus({ preventScroll: true });
}

function stopNarration() {
  if (!narration) return;

  const audio = narration;
  narration = null;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  listenLabel.textContent = 'Read aloud';
}

function showAudioError() {
  audioStatus.textContent = 'The read-aloud recording could not play. Try again.';
  audioStatus.hidden = false;
}

listen.addEventListener('click', () => {
  if (narration) {
    stopNarration();
    return;
  }

  const page = pages[currentPage];
  if (!page) return;

  const source = audioUrls[`${page.scene}.mp3`];
  if (!source) {
    showAudioError();
    return;
  }

  audioStatus.hidden = true;
  const audio = new Audio();
  narration = audio;
  listenLabel.textContent = 'Stop reading';

  function endPlayback(failed) {
    if (narration !== audio) return;

    stopNarration();
    if (failed) showAudioError();
  }

  audio.addEventListener('ended', () => endPlayback(false), { once: true });
  audio.addEventListener('error', () => endPlayback(true), { once: true });
  audio.src = source;
  audio.play().catch(() => endPlayback(true));
});

document.querySelector('.skip-link').addEventListener('click', (event) => {
  event.preventDefault();
  get('main').focus();
});

window.addEventListener('hashchange', () => showRoute(true));
window.addEventListener('pagehide', stopNarration);
document.addEventListener('keydown', (event) => {
  if (
    reader.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
    event.target.closest('input, textarea, select, [contenteditable]')
  ) return;

  if (event.key === 'ArrowLeft') previous.click();
  else if (event.key === 'ArrowRight') next.click();
  else return;

  event.preventDefault();
});

showRoute();
