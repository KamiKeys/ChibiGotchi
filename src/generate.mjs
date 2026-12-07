import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { DEVICES, MOODS } from './devices.mjs';

const ROOT = process.cwd();
const OUTPUT_DIR = join(ROOT, 'assets');
const LOCALES_DIR = join(ROOT, 'locales');
const SPRITES_DIR = join(ROOT, 'sprites', 'chibi');

export function loadFrames(dir = SPRITES_DIR) {
  return [0, 1, 2, 3, 4].map((i) => readFileSync(join(dir, `frame_${i}.png`)).toString('base64'));
}

export function loadLocale(lang) {
  return JSON.parse(readFileSync(join(LOCALES_DIR, `${lang}.json`), 'utf8'));
}

export function renderGotchi({ device, mood, lang, frames, locale }) {
  const fn = DEVICES[device];
  if (!fn) throw new Error(`Unknown device: ${device}`);
  if (!MOODS[mood]) throw new Error(`Unknown mood: ${mood}`);
  const activeFrames = frames || loadFrames();
  const activeLocale = locale || loadLocale(lang);
  return fn({ mood, frames: activeFrames, phrases: activeLocale[mood] });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const frames = loadFrames();
  const langs = readdirSync(LOCALES_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => basename(f, '.json'));

  for (const lang of langs) {
    const locale = loadLocale(lang);
    for (const device of Object.keys(DEVICES)) {
      for (const mood of Object.keys(MOODS)) {
        const svg = renderGotchi({ device, mood, lang, frames, locale });
        writeFileSync(join(OUTPUT_DIR, `${device}-${mood}-${lang}.svg`), svg, 'utf8');
      }
    }
  }
}
