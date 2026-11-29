# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/ustobystyle/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/ustobystyle/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

World news — Saturday 28 November 2026 (Muse 39 stories). A program that writes one image
summarising the day's world news to `/output/entry.png`, entered in the
[make.fun](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
news-image-20261128 bounty.

## What it is

A single 1024×1024 newspaper-style image: 39 stories across 7 regions, every one first
reported on Saturday 28 November 2026. Headlines: the M5.0 earthquake off Los Angeles,
Taiwan's local elections (DPP doubles its seats; nuclear-power referendum passes), and
Labor's landslide defeat in Victoria after 12 years. A date check and an exclusion list
(stories from earlier days, left out on purpose) are printed at the foot of the page.

## How it works

`main.ts` (Node 22, standard library only) copies the bundled `entry.png` into
`$MAKEFUN_OUTPUT_DIR` (default `/output`). Running it twice produces byte-identical
output. The image itself was drawn in code with PIL (`build_1128.py` in the
make.fun workspace, not part of this repo).

## Run it

```sh
npx tsx main.ts
# or: MAKEFUN_OUTPUT_DIR=/tmp/out npx tsx main.ts
```
