const files = import.meta.glob('../artwork/sets/v1/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

const sceneUrls = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').at(-1).slice(0, -5), url]),
);

const descriptions = {
  cover: 'June cheers beside a roller-skate robot carrying two glasses of lemonade. Max and his sock puppet watch from a blanket fort.',
  june: '',
  'lemonade-bot': '',
  max: '',
  mom: '',
  'spread-01': 'June hangs a sign by the maple tree. Max waves a purple sock puppet from his blanket fort.',
  'spread-02': 'A spoon winding key sticks out of the shoebox robot. A puddle lies ahead.',
  'spread-03': 'June adds a brass bell and gives the robot a colander hat.',
  'spread-04': 'Giant bubbles carry the bell and the colander away from the robot.',
  'spread-05': 'Mom sets the dinner table while Max pretends to give his puppet a drink.',
  'spread-06': 'June winds the spoon key. A little snail peeks from beneath the discarded colander.',
  'spread-07': 'The robot splashes through a puddle as Max reaches for the lemonade.',
  'spread-08': 'June and Max share the lemonade in the yard as the sun goes down.',
};

export function renderArt(container, scene, priority = false) {
  const img = new Image();
  img.alt = descriptions[scene] ?? '';
  img.decoding = 'async';
  img.loading = priority ? 'eager' : 'lazy';
  img.fetchPriority = priority ? 'high' : 'auto';

  function showFallback() {
    const fallback = document.createElement('span');
    fallback.className = 'art-fallback';
    fallback.textContent = img.alt || 'Illustration unavailable';
    container.replaceChildren(fallback);
  }

  const src = sceneUrls[scene];
  if (!src) {
    showFallback();
    return;
  }

  img.addEventListener('error', () => {
    if (container.contains(img)) showFallback();
  }, { once: true });
  img.src = src;
  container.replaceChildren(img);
}
