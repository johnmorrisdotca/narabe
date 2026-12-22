---
title: The command line
section: how-to
order: 12
description: List games, draw a board, play at random and replay a saved game from a terminal.
---

## Commands and options

```sh
npx @johnmorrisdotca/narabe games                                 # every game, with its boards
npx @johnmorrisdotca/narabe board renju --size 9                  # a starting position, as text
npx @johnmorrisdotca/narabe play renju --size 9 --seed 7          # random play to the end
npx @johnmorrisdotca/narabe play hex --size 11 --seed 7 --record > hex.json
npx @johnmorrisdotca/narabe replay hex.json                       # read it back through the engine
npx @johnmorrisdotca/narabe simulate reversi --games 200 --seed 1 # count how random games end
```

| Command or option | What it does |
| --- | --- |
| `games [query]` | lists game IDs, board sizes and default boards, with optional search by tag or game ID |
| `board <game>` | prints the starting position as text: X for Black, O for White, `#` for a sealed square |
| `play <game>` | random play to the end, or until it is called off; prints the position and the result |
| `replay <file>` | reads a saved game back through the engine, from a file or from `--stdin`; exits 1 if the engine cannot play it out |
| `simulate <game>` | plays many random games and counts Black's wins, White's wins, draws and games not finished |
| `-s`, `--seed N` | the number a game's chance comes from; a fresh one is named on standard error if not given |
| `--size N` | the board's side; the one the game opens on if not given |
| `--games N` | `simulate`: how many games |
| `--record` | `play`: prints the saved game as JSON, ready for `replay` |
| `--stdin` | `replay`: reads the saved game from standard input |
| `-j`, `--json` | prints JSON |
| `--lang L` | `en`, `ja` or `fr` |

The moves are random: this is a way to see the engine work and to check a
record, not a player. A game of moving pieces need not end under random play,
so `play` calls it off after a while and says so. The exit code is 0 when all
went well, 1 when what was asked for could not be done and 2 when the command
itself was wrong. The same seed plays the same game on every machine.
