export const MOODS = {
  happy: { led: '#22c55e', hearts: '♥♥♥♥♥', status: 'ONLINE' },
  sleepy: { led: '#60a5fa', hearts: '♥♥♥♡♡', status: 'SLEEP' },
  angry: { led: '#ef4444', hearts: '♥♡♡♡♡', status: 'ALERT' },
};

const escapeXml = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function renderSpriteStage({ mood, frames, x, y, size }) {
  if (mood === 'happy') {
    return `
      <g class="sp-happy">
        <image class="f0" href="data:image/png;base64,${frames[0]}" x="${x}" y="${y}" width="${size}" height="${size}" style="image-rendering:pixelated"/>
        <image class="f1" href="data:image/png;base64,${frames[1]}" x="${x}" y="${y}" width="${size}" height="${size}" style="image-rendering:pixelated"/>
        <image class="f2" href="data:image/png;base64,${frames[2]}" x="${x}" y="${y}" width="${size}" height="${size}" style="image-rendering:pixelated"/>
      </g>`;
  }
  if (mood === 'sleepy') {
    return `
      <g class="sp-sleepy">
        <image href="data:image/png;base64,${frames[3]}" x="${x}" y="${y}" width="${size}" height="${size}" style="image-rendering:pixelated"/>
      </g>`;
  }
  const ax = Math.round(x + size * 0.72);
  const ay = Math.round(y + size * 0.25);
  return `
    <g class="sp-angry">
      <image href="data:image/png;base64,${frames[4]}" x="${x}" y="${y}" width="${size}" height="${size}" style="image-rendering:pixelated"/>
    </g>
    <g transform="translate(${ax},${ay})">
      <g class="anger">
        <path d="M-2,-7 H-2 V-2 H-7 M2,-7 H2 V-2 H7 M-7,2 H-2 V7 M7,2 H2 V7" stroke="#450a0a" stroke-width="4" stroke-linecap="square" stroke-linejoin="miter"/>
        <path d="M-2,-7 H-2 V-2 H-7 M2,-7 H2 V-2 H7 M-7,2 H-2 V7 M7,2 H2 V7" stroke="#ef4444" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter"/>
      </g>
    </g>`;
}

function renderSpeechBubble({ phrases, cx, y, bg, stroke, textCol }) {
  const safe = phrases.slice(0, 3).map(escapeXml);
  while (safe.length < 3) safe.push(safe[0] || '');
  return `
    <g class="bub">
      <rect x="${cx - 94}" y="${y}" width="188" height="22" rx="6" fill="${bg}" stroke="${stroke}" stroke-width="1"/>
      <text class="p0" x="${cx}" y="${y + 15}" text-anchor="middle" fill="${textCol}" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${safe[0]}</text>
      <text class="p1" x="${cx}" y="${y + 15}" text-anchor="middle" fill="${textCol}" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${safe[1]}</text>
      <text class="p2" x="${cx}" y="${y + 15}" text-anchor="middle" fill="${textCol}" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${safe[2]}</text>
    </g>`;
}

const SHARED_CSS = `
@keyframes f0{0%,28%{opacity:1}28.1%,100%{opacity:0}}
@keyframes f1{0%,28%{opacity:0}28.1%,52%{opacity:1}52.1%,76%{opacity:0}76.1%,100%{opacity:1}}
@keyframes f2{0%,52%{opacity:0}52.1%,76%{opacity:1}76.1%,100%{opacity:0}}
@keyframes hop{0%,52%,76%,100%{transform:translateY(0)}64%{transform:translateY(-5px)}}
@keyframes breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(2px)}}
@keyframes angryBody{0%,100%{transform:translate(0,0)}35%{transform:translate(-0.7px,-1.2px)}70%{transform:translate(0.7px,-0.6px)}}
@keyframes angerPulse{0%,100%{transform:scale(0.76)}25%{transform:scale(1.26)}50%{transform:scale(0.88)}75%{transform:scale(1.22)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes p0{0%,32%{opacity:1}33.4%,100%{opacity:0}}
@keyframes p1{0%,33.3%{opacity:0}33.4%,65.5%{opacity:1}66.7%,100%{opacity:0}}
@keyframes p2{0%,66.6%{opacity:0}66.7%,99%{opacity:1}100%{opacity:0}}
@keyframes led{0%,100%{opacity:1}50%{opacity:0.45}}
.f0{animation:f0 3.4s steps(1) infinite}
.f1{animation:f1 3.4s steps(1) infinite}
.f2{animation:f2 3.4s steps(1) infinite}
.sp-happy{animation:hop 3.4s ease-in-out infinite}
.sp-sleepy{animation:breathe 2.6s ease-in-out infinite}
.sp-angry{animation:angryBody 1.3s ease-in-out infinite}
.anger{animation:angerPulse 0.9s ease-in-out infinite}
.bub{animation:bob 2.4s ease-in-out infinite}
.p0{animation:p0 9.6s linear infinite}
.p1{animation:p1 9.6s linear infinite}
.p2{animation:p2 9.6s linear infinite}
.led{animation:led 1.8s ease-in-out infinite}
`;

export const DEVICES = {
  pocket: ({ mood, frames, phrases }) => {
    const m = MOODS[mood];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 248" width="280" height="248" fill="none">
<style>${SHARED_CSS}</style>
<defs>
<linearGradient id="sh" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#e2e8f0"/>
<stop offset="100%" stop-color="#cbd5e1"/>
</linearGradient>
</defs>
<rect x="2" y="2" width="276" height="244" rx="22" fill="url(#sh)" stroke="#64748b" stroke-width="2.5"/>
<rect x="16" y="14" width="248" height="168" rx="14" fill="#1e293b" stroke="#475569" stroke-width="2"/>
<circle class="led" cx="30" cy="28" r="4" fill="${m.led}"/>
<text x="40" y="32" fill="#cbd5e1" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" font-weight="700">POCKET</text>
<text x="250" y="32" text-anchor="end" fill="#f9a8d4" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${m.hearts}</text>
<rect x="26" y="40" width="228" height="132" rx="10" fill="#0f172a"/>
${renderSpeechBubble({ phrases, cx: 140, y: 48, bg: '#1e293b', stroke: '#f472b6', textCol: '#fce7f3' })}
${renderSpriteStage({ mood, frames, x: 94, y: 74, size: 92 })}
<rect x="44" y="194" width="12" height="36" rx="3" fill="#1e293b"/>
<rect x="32" y="206" width="36" height="12" rx="3" fill="#1e293b"/>
<circle cx="50" cy="212" r="3" fill="#334155"/>
<g opacity="0.35" transform="rotate(-14 140 212)">
<rect x="128" y="202" width="4" height="20" rx="2" fill="#1e293b"/>
<rect x="138" y="202" width="4" height="20" rx="2" fill="#1e293b"/>
<rect x="148" y="202" width="4" height="20" rx="2" fill="#1e293b"/>
</g>
<circle cx="212" cy="218" r="10" fill="#be185d" stroke="#831843" stroke-width="1.5"/>
<circle cx="238" cy="206" r="10" fill="#be185d" stroke="#831843" stroke-width="1.5"/>
</svg>`;
  },

  pager: ({ mood, frames, phrases }) => {
    const m = MOODS[mood];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 264 252" width="264" height="252" fill="none">
<style>${SHARED_CSS}</style>
<defs>
<linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#312e81"/>
<stop offset="100%" stop-color="#1e1b4b"/>
</linearGradient>
</defs>
<rect x="210" y="2" width="12" height="24" rx="6" fill="#64748b" stroke="#94a3b8" stroke-width="1.5"/>
<rect x="2" y="18" width="260" height="232" rx="16" fill="url(#pg)" stroke="#818cf8" stroke-width="2.5"/>
<circle class="led" cx="24" cy="36" r="4" fill="${m.led}"/>
<text x="34" y="40" fill="#c7d2fe" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" font-weight="700">CYBER-PAGER</text>
<text x="242" y="40" text-anchor="end" fill="#f9a8d4" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${m.hearts}</text>
<rect x="16" y="48" width="232" height="148" rx="10" fill="#0f172a" stroke="#6366f1" stroke-width="1.8"/>
${renderSpeechBubble({ phrases, cx: 132, y: 58, bg: '#1e1b4b', stroke: '#818cf8', textCol: '#e0e7ff' })}
${renderSpriteStage({ mood, frames, x: 84, y: 88, size: 96 })}
<rect x="38" y="212" width="52" height="16" rx="5" fill="#a5b4fc" stroke="#1e1b4b" stroke-width="1.5"/>
<rect x="106" y="212" width="52" height="16" rx="5" fill="#f472b6" stroke="#1e1b4b" stroke-width="1.5"/>
<rect x="174" y="212" width="52" height="16" rx="5" fill="#a5b4fc" stroke="#1e1b4b" stroke-width="1.5"/>
</svg>`;
  },

  cyberdeck: ({ mood, frames, phrases }) => {
    const m = MOODS[mood];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 264 242" width="264" height="242" fill="none">
<style>${SHARED_CSS}</style>
<defs>
<linearGradient id="cd" x1="0%" y1="0%" x2="100%" y2="100%">
<stop offset="0%" stop-color="#1e293b"/>
<stop offset="100%" stop-color="#0f172a"/>
</linearGradient>
</defs>
<rect x="2" y="2" width="260" height="238" rx="18" fill="url(#cd)" stroke="#475569" stroke-width="2"/>
<circle cx="13" cy="13" r="3" fill="#64748b"/>
<circle cx="251" cy="13" r="3" fill="#64748b"/>
<circle cx="13" cy="229" r="3" fill="#64748b"/>
<circle cx="251" cy="229" r="3" fill="#64748b"/>
<circle class="led" cx="28" cy="28" r="4" fill="${m.led}"/>
<text x="38" y="32" fill="#cbd5e1" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" font-weight="700">DECK-01</text>
<text x="236" y="32" text-anchor="end" fill="#f472b6" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${m.hearts}</text>
<rect x="18" y="42" width="228" height="154" rx="12" fill="#0b1120" stroke="#475569" stroke-width="1.5"/>
${renderSpeechBubble({ phrases, cx: 132, y: 52, bg: '#1e293b', stroke: '#f472b6', textCol: '#fce7f3' })}
${renderSpriteStage({ mood, frames, x: 84, y: 84, size: 96 })}
<text x="26" y="220" fill="#94a3b8" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${m.status}</text>
<rect x="186" y="211" width="24" height="9" rx="2" fill="#475569"/>
<rect x="216" y="211" width="24" height="9" rx="2" fill="#ec4899"/>
</svg>`;
  },

  pixelos: ({ mood, frames, phrases }) => {
    const m = MOODS[mood];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 272 230" width="272" height="230" fill="none">
<style>${SHARED_CSS}</style>
<defs>
<linearGradient id="tb" x1="0%" y1="0%" x2="100%" y2="0%">
<stop offset="0%" stop-color="#be185d"/>
<stop offset="100%" stop-color="#7c3aed"/>
</linearGradient>
</defs>
<rect x="2" y="2" width="268" height="226" rx="8" fill="#161b22" stroke="#f472b6" stroke-width="2"/>
<path d="M3 9 C3 5 6 3 10 3 H262 C266 3 269 5 269 9 V30 H3 Z" fill="url(#tb)"/>
<text x="14" y="21" fill="#ffffff" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11" font-weight="700">CHIBI.EXE</text>
<rect x="206" y="9" width="16" height="14" rx="2" fill="#000000" fill-opacity="0.3"/>
<text x="214" y="20" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="10">_</text>
<rect x="226" y="9" width="16" height="14" rx="2" fill="#000000" fill-opacity="0.3"/>
<text x="234" y="20" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="10">□</text>
<rect x="246" y="9" width="16" height="14" rx="2" fill="#000000" fill-opacity="0.3"/>
<text x="254" y="20" text-anchor="middle" fill="#ffffff" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="10">×</text>
<rect x="3" y="30" width="266" height="168" fill="#0d1117"/>
${renderSpeechBubble({ phrases, cx: 136, y: 42, bg: '#1f1627', stroke: '#f472b6', textCol: '#fbcfe8' })}
${renderSpriteStage({ mood, frames, x: 86, y: 74, size: 100 })}
<line x1="3" y1="198" x2="269" y2="198" stroke="#30363d" stroke-width="1"/>
<text x="14" y="216" fill="#cbd5e1" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">MOOD: <tspan fill="${m.led}" font-weight="700">${m.status}</tspan></text>
<text x="258" y="216" text-anchor="end" fill="#f472b6" font-family="ui-monospace,SFMono-Regular,Menlo,monospace" font-size="11">${m.hearts}</text>
</svg>`;
  },
};
