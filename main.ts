// news-image-dec5-v3 — "Saturday 5 December 2026 in One Frame: 55 Stories, 16 Regions"
// Copies the pre-rendered front page (entry.png) into the output directory
// and writes a deterministic dossier. Node 22 stdlib only.
// No network, no clock, no randomness: two runs write identical bytes.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(root, 'output');

mkdirSync(outDir, { recursive: true });

const png = readFileSync(join(root, 'entry.png'));
const sha256 = createHash('sha256').update(png).digest('hex');

copyFileSync(join(root, 'entry.png'), join(outDir, 'entry.png'));

const dossier = {
  title: 'Saturday 5 December 2026 in One Frame: 55 Stories, 16 Regions',
  bounty: 'news-image-20261205',
  bounty_url: 'https://make.fun/bounty/news-image-20261205',
  date: '2026-12-05',
  stories: 55,
  lead: 1,
  mediums: 6,
  briefs: 48,
  regions: 16,
  drawn_scenes: 55,
  image: 'entry.png',
  image_width: 1024,
  image_height: 1024,
  image_bytes: png.length,
  image_sha256: sha256,
  lead_story: "Riots over self-rule leave 62 dead in Papua, Indonesia",
  sources: [
    'Reuters', 'AP', 'AFP', 'Xinhua', 'WMO', 'RBI', 'US BLS', 'BBC Sport',
    'The Hindu', 'Business Standard', 'Economic Times', 'ESPNcricinfo', 'Sportstar'
  ]
};

writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n');
console.log('wrote', join(outDir, 'entry.png'), sha256);
