import manuscript from '../manuscript/first-draft.md?raw';

export const title = 'Ship It Before Dinner!';

const spreadTitles = [
  'Under the maple',
  'A box and a skate',
  'Just one more thing',
  'A bubble machine',
  'Dinner in five',
  'First delivery',
  'Through the puddle',
  'One last sip',
];

// Keep the reader text in sync with the original read-aloud draft.
const spreads = [...manuscript.matchAll(/^## Spread (\d+)\r?\n\r?\n([\s\S]*?)(?=\r?\n\*Art cue)/gm)];
if (spreads.length !== spreadTitles.length || spreads.some((spread, index) => Number(spread[1]) !== index + 1)) {
  throw new Error('The manuscript must contain eight numbered spreads, each followed by an art cue.');
}

export const pages = spreads.map(([, , text], index) => ({
  title: spreadTitles[index],
  scene: `spread-${String(index + 1).padStart(2, '0')}`,
  stanzas: text.trim().split(/\r?\n\r?\n/).map((stanza) =>
    stanza.split(/\r?\n/).map((line) => line.trim()),
  ),
}));

export const characters = [
  { name: 'June', description: 'An inventor with one more idea.', scene: 'june' },
  { name: 'The lemonade bot', description: 'A box, a skate, and a job to do.', scene: 'lemonade-bot' },
  { name: 'Max', description: 'June’s little brother and first customer.', scene: 'max' },
  { name: 'Mom', description: 'She knows when it’s time for dinner.', scene: 'mom' },
];
