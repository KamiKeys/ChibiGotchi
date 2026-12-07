import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { renderGotchi } from './generate.mjs';

const username = process.env.GITHUB_USERNAME || process.env.GITHUB_REPOSITORY_OWNER;
const device = process.env.GOTCHI_DEVICE || 'pocket';
const lang = process.env.GOTCHI_LANG || 'es';
const output = process.env.GOTCHI_OUTPUT || 'assets/chibi-gotchi.svg';
const token = process.env.GITHUB_TOKEN || '';

const CONTRIB_QUERY = `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}`;

function daysBetweenDateStrings(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const lastMs = Date.UTC(y, m - 1, d);
  const now = new Date();
  const todayMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.max(0, Math.floor((todayMs - lastMs) / 86400000));
}

async function fetchDaysViaGraphQL(user) {
  if (!token) return null;
  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'ChibiGotchi',
      },
      body: JSON.stringify({ query: CONTRIB_QUERY, variables: { login: user } }),
    });
    if (!res.ok) return null;

    const json = await res.json();
    const weeks = json?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (!Array.isArray(weeks)) return null;

    const activeDays = weeks
      .flatMap((w) => w.contributionDays || [])
      .filter((day) => day.contributionCount > 0);
    if (!activeDays.length) return 7;

    return daysBetweenDateStrings(activeDays[activeDays.length - 1].date);
  } catch {
    return null;
  }
}

async function fetchDaysViaRepos(user) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'ChibiGotchi' };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=5`,
      { headers }
    );
    if (!res.ok) return 0;

    const repos = await res.json();
    const latest = Array.isArray(repos) ? repos.find((r) => r.pushed_at) : null;
    if (!latest?.pushed_at) return 7;

    const diffMs = Date.now() - new Date(latest.pushed_at).getTime();
    return Math.max(0, Math.floor(diffMs / 86400000));
  } catch {
    return 0;
  }
}

async function fetchDaysSinceLastActivity(user) {
  const viaGraphQL = await fetchDaysViaGraphQL(user);
  if (viaGraphQL !== null) return viaGraphQL;
  return fetchDaysViaRepos(user);
}

function resolveMood(days) {
  if (days <= 2) return 'happy';
  if (days <= 6) return 'sleepy';
  return 'angry';
}

const days = username ? await fetchDaysSinceLastActivity(username) : 0;
const mood = resolveMood(days);
const svg = renderGotchi({ device, mood, lang });

mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, svg, 'utf8');
