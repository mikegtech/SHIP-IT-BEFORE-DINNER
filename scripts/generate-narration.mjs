import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSpreads } from '../src/manuscript.js';

const version = process.argv[2];
if (!/^v[1-9]\d*$/.test(version ?? '')) {
  throw new Error('Supply a new version directory, for example npm run narration:generate -- v2.');
}

const manuscriptPath = 'manuscript/first-draft.md';
const manuscript = readFileSync(new URL(`../${manuscriptPath}`, import.meta.url), 'utf8');
const spreads = readSpreads(manuscript);
const audioDirectory = fileURLToPath(new URL('../narration/', import.meta.url));
const outputDirectory = join(audioDirectory, version);
if (existsSync(outputDirectory)) {
  throw new Error(`narration/${version} already exists. Use a new version to preserve the recordings.`);
}

const sha256 = (data) => createHash('sha256').update(data).digest('hex');
const manifest = {
  service: 'Amazon Polly',
  engine: 'generative',
  voice: 'Ruth',
  language: 'en-US',
  region: 'us-east-1',
  format: 'mp3',
  sampleRateHz: 24000,
  manuscript: manuscriptPath,
  manuscriptSha256: sha256(manuscript),
  tracks: [],
};

function escapeLine(line) {
  return line.replaceAll('*', '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

mkdirSync(audioDirectory, { recursive: true });
const stagingDirectory = mkdtempSync(join(audioDirectory, '.generate-'));

try {
  for (const spread of spreads) {
    const filename = `${spread.scene}.mp3`;
    const destination = join(stagingDirectory, filename);
    const verse = spread.stanzas.map((lines) => lines.map(escapeLine).join('<break time="180ms"/>'));
    const ssml = `<speak>${verse.join('<break time="380ms"/>')}</speak>`;
    const response = JSON.parse(execFileSync('aws', [
      'polly', 'synthesize-speech',
      '--engine', manifest.engine,
      '--voice-id', manifest.voice,
      '--language-code', manifest.language,
      '--region', manifest.region,
      '--output-format', manifest.format,
      '--sample-rate', String(manifest.sampleRateHz),
      '--text-type', 'ssml', '--text', ssml,
      '--no-cli-pager', '--output', 'json', destination,
    ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }));
    const audio = readFileSync(destination);
    if (response.ContentType !== 'audio/mpeg' || audio.length === 0) {
      throw new Error(`Polly returned no MP3 audio for ${spread.scene}.`);
    }

    manifest.tracks.push({
      filename,
      requestCharacters: response.RequestCharacters,
      ssmlSha256: sha256(ssml),
      sha256: sha256(audio),
    });
    console.log(`${filename} · ${response.RequestCharacters} characters · ${audio.length} bytes`);
  }

  writeFileSync(join(stagingDirectory, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  renameSync(stagingDirectory, outputDirectory);
} finally {
  rmSync(stagingDirectory, { recursive: true, force: true });
}
