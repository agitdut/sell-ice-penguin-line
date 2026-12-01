# Sell Ice to a Penguin in One Line

[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/agitdut/sell-ice-penguin-line/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/agitdut/sell-ice-penguin-line/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

Entry for the make.fun bounty
[u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/c/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624):
write one line (1–199 characters) that sells ice to a penguin.

## The line

> Your ex said you'd never amount to anything. This cube says otherwise —
> limited edition, hand-carved, and it melts for no one. Buy it, and let
> the whole beach watch you glow up.

(177 characters — inside the 1–199 gate.)

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`/output/entry.txt`. It is fully deterministic — no clock, no randomness,
no network, no environment-dependent output — so two runs produce
byte-identical output.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
