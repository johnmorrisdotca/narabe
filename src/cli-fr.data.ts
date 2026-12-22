/** The command line's words in French: the same names as the English table in `cli.ts`. */
export const CLI_FR: Record<string, string> = {
  unknown: "option inconnue {part}",
  needs: "{part} attend une valeur",
  tryHelp: "Essayez `narabe --help`.",
  langBad: "--lang attend en, ja ou fr",
  seedBad: "--seed attend un nombre entier de 0 à {most}",
  sizeBad: "{game} se joue sur des plateaux de {sizes}",
  countBad: "--games attend un nombre entier de 1 à {most}",
  noCommand: "« {part} » n'est pas une commande",
  noGame: "aucun jeu ne s'appelle « {part} » (essayez `narabe games`)",
  noRecord: "il n'y a aucune partie enregistrée à lire",
  notRecord: "ce n'est pas une partie enregistrée : le moteur ne peut pas la rejouer",
  fresh: "graine {seed} (ajoutez --seed {seed} pour refaire ce tirage)",
  gameLine: "{key}  plateaux {sizes}, {board} par défaut",
  black: "Noir",
  white: "Blanc",
  toPlay: "Au tour de {who}.",
  wonBy: "Victoire de {who} : {how}.",
  drawn: "Partie nulle.",
  stopped:
    "Arrêt après {moves} coups, sans vainqueur : une partie jouée au hasard ne se termine pas toujours.",
  played: "{game} sur {size} × {size}, graine {seed} : {moves} coups.",
  replayed: "{game} sur {size} × {size} : {moves} coups relus.",
  simulated:
    "{game}, {n} parties au hasard sur {size} × {size} à partir de la graine {seed} : victoires de Noir : {black}, victoires de Blanc : {white}, parties nulles : {drawn}, inachevées : {open}. La plus longue a duré {longest} coups.",
  usage: `Utilisation : narabe <commande> [options]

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
`,
};
