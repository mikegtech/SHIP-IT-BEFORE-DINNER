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

export function readSpreads(manuscript) {
  const spreads = [...manuscript.matchAll(/^## Spread (\d+)\r?\n\r?\n([\s\S]*?)(?=\r?\n\*Art cue)/gm)];
  if (spreads.length !== spreadTitles.length || spreads.some((spread, index) => Number(spread[1]) !== index + 1)) {
    throw new Error('The manuscript must contain eight numbered spreads, each followed by an art cue.');
  }

  return spreads.map(([, , text], index) => ({
    title: spreadTitles[index],
    scene: `spread-${String(index + 1).padStart(2, '0')}`,
    stanzas: text.trim().split(/\r?\n\r?\n/).map((stanza) =>
      stanza.split(/\r?\n/).map((line) => line.trim()),
    ),
  }));
}
