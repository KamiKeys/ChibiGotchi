import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { renderGotchi } from './generate.mjs';

const username = process.env.GITHUB_USERNAME || process.env.GITHUB_REPOSITORY_OWNER;
const device = process.env.GOTCHI_DEVICE || 'pocket';
const lang = process.env.GOTCHI_LANG || 'es';
const output = process.env.GOTCHI_OUTPUT || 'assets/chibi-gotchi.svg';
const token = process.env.GITHUB_TOKEN || '';

async function fetchDaysSinceLastPush(user) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'ChibiGotchi' };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`https://api.github.com/users/${encodeURIComponent(user)}/events/public?per_page=30`, {
      headers,
    });
    if (!res.ok) return 0;

    const events = await res.json();
    const pushEvent = Array.isArray(events)
      ? events.find((e) => e.type === 'PushEvent' || e.type === 'PullRequestEvent' || e.type === 'CreateEvent')
      : null;
    if (!pushEvent?.created_at) return 7;

    const diffMs = Date.now() - new Date(pushEvent.created_at).getTime();
    return Math.max(0, Math.floor(diffMs / 86400000));
  } catch {
    return 0;
  }
}

function resolveMood(days) {
  if (days <= 2) return 'happy';
  if (days <= 6) return 'sleepy';
  return 'angry';
}

const days = username ? await fetchDaysSinceLastPush(username) : 0;
const mood = resolveMood(days);
const svg = renderGotchi({ device, mood, lang });

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, svg, 'utf8');
