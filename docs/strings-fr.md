# Narabe's command line and game tags, in English and French

Made from `src/cli.ts` and `src/gameTags.data.ts` by `pnpm docs:make`; a test checks this list against the source.
The engine itself holds no words for people: names, rules text and pictures belong to the app that shows the games.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{n}`, `{seed}` and the other braces are filled in when shown.

| Name | English | French |
| --- | --- | --- |
| `unknown` | unknown option {part} | option inconnue {part} |
| `needs` | {part} needs a value | {part} attend une valeur |
| `tryHelp` | Try `narabe --help`. | Essayez `narabe --help`. |
| `langBad` | --lang takes en, ja or fr | --lang attend en, ja ou fr |
| `seedBad` | --seed takes a whole number from 0 to {most} | --seed attend un nombre entier de 0 à {most} |
| `sizeBad` | {game} is played on boards of {sizes} | {game} se joue sur des plateaux de {sizes} |
| `countBad` | --games takes a whole number from 1 to {most} | --games attend un nombre entier de 1 à {most} |
| `noCommand` | “{part}” is not a command | « {part} » n'est pas une commande |
| `noGame` | no game is called “{part}” (try `narabe games`) | aucun jeu ne s'appelle « {part} » (essayez `narabe games`) |
| `noRecord` | there is no saved game to read | il n'y a aucune partie enregistrée à lire |
| `notRecord` | that is not a saved game: the engine cannot play it out | ce n'est pas une partie enregistrée : le moteur ne peut pas la rejouer |
| `fresh` | seed {seed} (pass --seed {seed} to repeat this) | graine {seed} (ajoutez --seed {seed} pour refaire ce tirage) |
| `gameLine` | {key}  boards {sizes}, {board} by default | {key}  plateaux {sizes}, {board} par défaut |
| `black` | Black | Noir |
| `white` | White | Blanc |
| `toPlay` | {who} to play. | Au tour de {who}. |
| `wonBy` | {who} won by {how}. | Victoire de {who} : {how}. |
| `drawn` | Drawn. | Partie nulle. |
| `stopped` | Stopped after {moves} moves, with nobody having won: random play does not always end. | Arrêt après {moves} coups, sans vainqueur : une partie jouée au hasard ne se termine pas toujours. |
| `played` | {game} on {size} by {size}, seed {seed}: {moves} moves. | {game} sur {size} × {size}, graine {seed} : {moves} coups. |
| `replayed` | {game} on {size} by {size}: {moves} moves read back. | {game} sur {size} × {size} : {moves} coups relus. |
| `simulated` | {game}, {n} random games on {size} by {size} from seed {seed}: Black won {black}, White won {white}, {drawn} drawn, {open} not finished. The longest took {longest} moves. | {game}, {n} parties au hasard sur {size} × {size} à partir de la graine {seed} : victoires de Noir : {black}, victoires de Blanc : {white}, parties nulles : {drawn}, inachevées : {open}. La plus longue a duré {longest} coups. |

## The help

`usage`, in English:

```
Usage: narabe <command> [options]

One rules engine for the abstract board games. The engine makes every move
and decides every result; nothing here plays well, moves are random.

Commands:
  games [query]          list games and their boards, optionally by tag or game ID
  board <game>           the starting position, as text
  play <game>            random play to the end (or until it is called off)
  replay <file>          read a saved game back through the engine (or --stdin)
  simulate <game>        play many random games and count how they ended

Options:
  -s, --seed N      the number a game's chance comes from (a fresh one is named if not given)
      --size N      the board's side; the game's usual one if not given
      --games N     simulate: how many games, 1 to 10000 (100 if not given)
      --record      play: print the saved game as JSON, ready for replay
  -j, --json        print JSON
      --stdin       replay: read the saved game from standard input
      --lang L      en, ja or fr (the environment's language if not given)
  -h, --help        this help
  -v, --version     the version

Examples:
  narabe games
  narabe play renju --seed 7
  narabe play hex --size 11 --seed 7 --record > hex.json && narabe replay hex.json
  narabe simulate reversi --games 200 --seed 1
```

and in French:

```
Utilisation : narabe <commande> [options]

Un seul moteur de règles pour les jeux de plateau abstraits. Le moteur joue
chaque coup et décide chaque résultat; rien ici ne joue bien, les coups sont
tirés au hasard.

Commandes :
  games [query]          liste des jeux et de leurs plateaux, avec recherche par catégorie ou identifiant
  board <jeu>            la position de départ, en texte
  play <jeu>             une partie au hasard, jusqu'à la fin ou à l'arrêt
  replay <fichier>       relire un fichier de partie avec le moteur (ou --stdin)
  simulate <jeu>         jouer plusieurs parties au hasard et compter les fins

Options :
  -s, --seed N      la graine d'une partie (sinon, une nouvelle est affichée)
      --size N      le côté du plateau (par défaut, celui du jeu)
      --games N     simulate : nombre de parties, de 1 à 10 000 (100 par défaut)
      --record      play : écrire la partie enregistrée en JSON (pour replay)
  -j, --json        écrire en JSON
      --stdin       replay : lire la partie sur l'entrée standard
      --lang L      en, ja ou fr (sinon, la langue de l'environnement)
  -h, --help        cette aide
  -v, --version     la version

Exemples :
  narabe games
  narabe play renju --seed 7
  narabe play hex --size 11 --seed 7 --record > hex.json && narabe replay hex.json
  narabe simulate reversi --games 200 --seed 1
```

## Game tags

| ID | English | French | English search terms | French search terms |
| --- | --- | --- | --- | --- |
| `alignment` | Alignment | Alignement | line games, in a row | jeux d’alignement, en ligne |
| `capture` | Capture | Prise | captures, capturing pieces | prises, capture |
| `connection` | Connection | Connexion | connection games, joining pieces | jeux de connexion, relier |
| `drop` | Drop | Chute de pièces | drop games, gravity | gravité, jeux de chute |
| `five-in-a-row` | Five in a row | Cinq en ligne | gomoku, five in a line | aligner cinq pièces |
| `flipping` | Flipping | Retournement de pièces | disc flipping, flip discs | retourner des pions, retournement |
| `jumping-capture` | Jumping capture | Prise par saut | capture by jumping, jump captures | prises par saut, sauter pour prendre |
| `misere` | Misère | Misère | misère games, giveaway | jeux de misère, règles inversées |
| `movement` | Movement | Déplacement de pièces | moving pieces, piece movement | déplacer des pions, déplacement |
| `obstacles` | Obstacles | Obstacles | obstacle, blocked squares, rocks | cases bloquées, obstacle |
| `opening-protocol` | Opening protocol | Règle d’ouverture | opening protocols, opening rules, set openings | règles d’ouverture, ouverture |
| `race` | Race | Course | race games, racing | jeux de course, courses |
| `territory` | Territory | Territoire | territory games, area scoring | jeux de territoire, contrôle du territoire |
| `wraparound` | Wraparound | Bords reliés | wrap around, toroidal, cylindrical | bords joints, torique, cylindrique |
