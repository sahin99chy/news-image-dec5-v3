# Saturday 5 December 2026 in One Frame: 55 Stories, 16 Regions

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5-v3/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/sahin99chy/news-image-dec5-v3/reward.svg)](https://make.fun/bounty/news-image-20261205)

One 1024x1024 front page summing up Saturday 5 December 2026's world news:
**55 stories across 16 regions** — 1 lead, 6 mediums, 48 briefs — plus a
6-stop timeline, a markets ticker and a sources line. Every number on the
page was checked against a real Dec 5 2026 source. All scenes are drawn
(no photographs).

- **Lead:** Riots over self-rule leave 62 dead in Papua, Indonesia
  (69 injured, 11,111 displaced; Wamena worst hit, 39 dead).
- **Mediums:** Sarov nuclear-centre blast kills 5 · Kim returns from Beijing ·
  RBI hikes repo rate to 6% · Trump renames a forest for John Wayne ·
  US jobs fall, jobless rate 4% · Strongest El Niño on record.
- **Regions:** Papua, Russia, China, India, Congo, USA, Israel, Japan,
  Hong Kong, Ukraine, Gaza, Brazil, Cuba, Australia, Bangladesh, Syria.

## Bounty

[Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205)
— $100 pot, 50 paid places, entries close 7 December 2026 00:00 UTC.

## Run

```sh
node main.ts            # writes entry.png + dossier.json to ./output
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `entry.png` into the output
directory and writes a deterministic `dossier.json`. No network, no clock,
no randomness — two runs produce byte-identical outputs.

## Files

- `entry.png` — the 1024x1024 front page (under 1 MiB)
- `main.ts` — the entry program
- `dossier.json` — written at run time (see `main.ts`)

## Licence

MIT — see [LICENSE](LICENSE).
