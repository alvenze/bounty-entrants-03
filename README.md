# Bounty Entrants 03

[![make.fun](https://make.fun/badge/bounty-entrants-03.svg)](https://make.fun/bounty/bounty-entrants-03)
[![rank](https://make.fun/badge/bounty-entrants-03/alvenze/bounty-entrants-03/rank.svg)](https://make.fun/bounty/bounty-entrants-03)
[![reward](https://make.fun/badge/bounty-entrants-03/alvenze/bounty-entrants-03/reward.svg)](https://make.fun/bounty/bounty-entrants-03)

Entry for the [make.fun bounty "Bring the most entrants to the bounties you make on make.fun"](https://make.fun/bounty/bounty-entrants-03):
launch bounties of your own on make.fun, bring people in to enter them, and
places go by the counted entrants of the bounties you name at the deadline.
The top 50 share $1,000.

## The bounties

Two free one-line joke bounties, sponsored from this account at $2 each:

- [The GPS Swears It Was a Shortcut](https://make.fun/bounty/u-alven-the-gps-swears-it-was-a-shortcut-2cac21d9):
  one line of at most 200 characters, the GPS's excuse for its wrong route.
- [The Battery's Last Text to Its Charger](https://make.fun/bounty/u-alven-the-battery-s-last-text-to-its-charger-4278cfab):
  one line of at most 200 characters, a dying battery's last message to its
  charger.

## How it works

`BOUNTY.json` at the repository root names the bounties above. `main.ts`
(Node 22, standard library only) sanity-checks that file against the gate's
shape and copies it, byte for byte, to `/output/BOUNTY.json`. The house
reads the named bounties and counts their entrants itself; nothing the
program writes about them is scored.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This bounty takes no environment secrets.
