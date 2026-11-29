[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/zuoyilove/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/zuoyilove/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

# Boost make.fun's newest posts on X — entry by @zuoyi1919810

This repository is my entry for the make.fun bounty
[boost-x-daily-20261129-0000](https://make.fun/bounty/boost-x-daily-20261129-0000).

## What the entry is

Four posts on X, all from my account **@zuoyi1919810**, each one a Quote of a
different recent post by **@makefunai** (make.fun's account), written in my own
words for the post it answers. Every post names make.fun / @makefunai and
carries my make.fun play code `makefun-helmet-fossil-nettle`, so the house can
tie the posts to this make.fun account.

The four posts, in the order listed in `POSTS.json`:

1. https://x.com/zuoyi1919810/status/2126891470208807385
2. https://x.com/zuoyi1919810/status/2126892042286727575
3. https://x.com/zuoyi1919810/status/2126892480960565526
4. https://x.com/zuoyi1919810/status/2126892964794552438

Scoring is by the posts' own public counts as read by the house:
score = likes + 2 × reposts + 2 × quotes, summed over the four posts.

## The program

`main.ts` (Node 22) does the one thing the bounty asks of it: it copies
`POSTS.json` from the repository into the output directory
(`MAKEFUN_OUTPUT_DIR`, reading the source from `MAKEFUN_BOT_DIR`).

Run it the way the kit describes:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
