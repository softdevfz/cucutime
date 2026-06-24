#!/usr/bin/env node
/**
 * cucutime — generate a personalized children's-song idea from your terminal.
 *
 *   npx cucutime Mia --theme space --lang en
 *   npx cucutime "Sofía" -t "hora de dormir" -l es
 *   npx cucutime Mia --json        # raw JSON
 *
 * Calls the public Cucutime Song-Idea API. No key required.
 */
'use strict';

const BASE = process.env.CUCUTIME_API || 'https://cucutime.org';

function parseArgs(argv) {
  const out = { name: [], theme: '', lang: '', json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--theme' || a === '-t') out.theme = argv[++i] || '';
    else if (a === '--lang' || a === '-l') out.lang = argv[++i] || '';
    else if (a === '--json' || a === '-j') out.json = true;
    else if (a === '--help' || a === '-h') out.help = true;
    else if (!a.startsWith('-')) out.name.push(a);
  }
  out.name = out.name.join(' ').trim();
  return out;
}

const HELP = `cucutime — personalized kids' song ideas

Usage:
  npx cucutime <name> [--theme <theme>] [--lang en|es|pt] [--json]

Examples:
  npx cucutime Mia --theme space --lang en
  npx cucutime "Sofía" -t "hora de dormir" -l es

Output is a song concept (title, style, characters, chorus, lyric outline) plus
a link to hear a free 30-second sample at cucutime.org.`;

function pretty(idea) {
  const L = idea.language;
  const tag = L === 'es' ? 'Idea de canción' : L === 'pt' ? 'Ideia de música' : 'Song idea';
  const lines = [];
  lines.push('');
  lines.push(`  🎵 ${tag}: ${idea.title}`);
  lines.push('');
  lines.push(`  ${idea.concept}`);
  lines.push('');
  lines.push(`  Style:     ${idea.musicStyle}`);
  lines.push(`  Character: ${idea.companionCharacter}`);
  lines.push(`  Chorus:    ${idea.chorusSeed}`);
  lines.push('');
  lines.push('  Lyric outline:');
  for (const l of idea.lyricIdeas) lines.push(`    • ${l}`);
  lines.push('');
  lines.push(`  👉 ${idea.callToAction.label}:`);
  lines.push(`     ${idea.callToAction.url}`);
  lines.push('');
  return lines.join('\n');
}

(async () => {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.name) { console.log(HELP); process.exit(args.name ? 0 : 1); }
  const url = new URL('/api/song-idea', BASE);
  url.searchParams.set('name', args.name);
  if (args.theme) url.searchParams.set('theme', args.theme);
  if (args.lang) url.searchParams.set('lang', args.lang);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`API returned ${res.status}`);
    const idea = await res.json();
    console.log(args.json ? JSON.stringify(idea, null, 2) : pretty(idea));
  } catch (e) {
    console.error('cucutime: ' + e.message);
    process.exit(1);
  }
})();
