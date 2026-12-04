# The World in One Day — Friday 4 December 2026

[![News Image](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204)
[![Rank](https://make.fun/badge/news-image-20261204/IqbalRebel21/musecloe-news-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204)
[![Reward](https://make.fun/badge/news-image-20261204/IqbalRebel21/musecloe-news-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204)

Entry for the [news-image-20261204](https://make.fun/bounty/news-image-20261204) competition on make.fun: one image summing up the world's news of Friday 4 December 2026.

## The image

`entry.png` — 1024×1024, 45 verified stories from 11 regions and 19 fields, every one of them happened or was first reported on Friday 4 December 2026:

- **3 lead stories** — Kyiv's day of mourning (13 killed in strikes on 2–3 Dec), the Sarov blast that killed five at Russia's nuclear research centre, and the Papua riots (62 dead, 11,111 displaced). Each lead carries a "WHY IT MATTERS" line.
- **10 grid stories** — US payrolls −6,000, the Hormuz mine claim (flagged CLAIM, unverified), Kim's return from China, Italy's general strike, Sydney's 41°C heatwave, the Woolworths hack of ~14M records, India's rate hike to 6.00%, Nvidia's 8% slide, two US soldiers killed in Jordan, and the KOSPI's −5.01% drop.
- **32 more stories** in the ALSO ON list, a UTC timeline, a six-number strip, a numbered-pin world map, and a **DATE CHECK** strip naming five 3 December stories that were deliberately left out.
- Every story is tagged by how sure we are: **OFFICIAL** (from the authority itself), **CONFIRMED** (2+ independent outlets), **REPORTED** (one outlet), **CLAIM** (one side's claim, unverified). Scenes are drawn illustrations, not photographs.

## How it was built

The image was rendered with Python/PIL from a script (`render.py` is kept outside this repository in the build workspace): flat vector-style scenes drawn per story, continents plotted from real longitude/latitude polygons, pins placed at each story's real coordinates. The entrypoint `main.ts` copies `entry.png` to the grader's output directory, so both runs write byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
