# What the Fridge Grumbles at 2 AM

[![Bounty](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5)
[![Rank](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/1touhou/fridge-grumbles/rank.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/leaderboard)
[![Reward](https://make.fun/badge/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/1touhou/fridge-grumbles/reward.svg)](https://make.fun/bounty/u-presidonut-what-the-fridge-grumbles-at-2-am-86c977e5/leaderboard)

> It's 2 a.m. and you're visiting your ex's hot sauce in my door again; I do preservation, not resurrection.

## The joke

The fridge has watched this ritual before: at 2 a.m. its owner opens the
door not really for food, but to visit the hot sauce an ex left behind.
"Visiting ... again" turns a condiment in the door into a shrine the fridge
is forced to keep cold. The punchline is the fridge drawing a professional
boundary — preservation is its job, resurrection is not. It can keep the
sauce indefinitely; it cannot bring the relationship back.

## How it works

`main.ts` uses only the Node.js standard library. It holds the line in a
`LINE` constant, validates that it is a single line of 1–139 printable
ASCII characters with no leading, trailing, or double spaces, writes it
followed by a newline to `entry.txt` inside `OUTPUT_DIR` (default
`/output`, created recursively if needed), then reads the file back and
verifies it matches before logging the character count.

## Run it

```sh
node main.ts
```

This writes `/output/entry.txt`. To write somewhere else:

```sh
OUTPUT_DIR=/tmp/fridge-out node main.ts
```
