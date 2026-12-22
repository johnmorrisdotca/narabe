---
title: APIの一覧
section: explanation
order: 13
description: 開始、手を打つ、調べる、棋譜、描画、React、ゲーム一覧の順に、主なエクスポートをまとめます。
---

以下はすべてパッケージのルートからエクスポートしています。型もすべてエクスポートしています。ルートに含まれない部分は、`@johnmorrisdotca/narabe/rules/go`のように、深いモジュールをパスで読み込めます。

## ゲームを始める

```ts no-check
createGame(settings?: Partial<GameSettings>, roll?: number): GameState
normaliseSettings(settings: GameSettings): GameSettings  // clamps a size, a line length, an opening
availableOpenings(settings: GameSettings): OpeningRule[]
boardSizesFor(variant: RuleVariant): readonly number[]
defaultBoardFor(variant: RuleVariant): number

type GameSettings = {
  variant: RuleVariant; size: number; winLength: number;
  opening: OpeningRule;           // "free", "pro", "swap2", "rif", …
  handicap: Handicap; headStart: HeadStart;
  seed: number;                   // decides everything left to chance
  capturesToWin: number; firstPlayer: "black" | "white" | "random";
  obstacles: "none" | "hoshi"; drawLimit: "none" | "half" | "threeQuarters";
  allowUndo: boolean; allowSkip: boolean; allowSwap: boolean; swapsPerSeat: number; allowResize: boolean;
};
```

`roll`は0から1までの数です。設定で決まっていないシードと最初の手番を、この数で選びます。新しいゲームには`Math.random()`を渡します。

## 手を打つ

```ts no-check
playMove(state, point, kind?, colour?): GameState    // place a stone; colour where the mover picks it
movePiece(state, from, to): GameState                 // step, slide or jump
placePiece(state, cells): GameState                   // lay a queued domino or block
twistBoard(state, quadrant, clockwise): GameState     // finish a twist game's move
passTurn(state): GameState
chooseColour(state, stone) / extendOpening(state)     // the swap openings' decisions
swapSeats(state) / resign(state, loser) / winOnTime(state, loser) / forfeitTurn(state)
growBoard(state) / shrinkBoard(state)
undoMove(state): GameState
skipMove(state, roll?): GameState
```

手が認められないとき、どの関数も元の局面をそのまま返します。先に調べるには`can…`の関数を使います。`isLegalMove`、`canPass`、`mustPass`、`canTwist`、`canUndo`、`canSkip`、`canSwapSeats`、`canChooseColour`、`canExtendOpening`、`canGrowBoard`、`canShrinkBoard`があります。

## 調べる

```ts no-check
turnChoices(state): TurnChoices | null   // what the player to move may do
legalPoints(state): Point[]              // every point a stone may go now
pieceMoves(state, from): Point[]         // where the piece on `from` may go
piecePlacements(state): PieceCell[][]    // every fit for the queued piece
forbiddenPoints(state): Point[]          // renju's and omok's forbidden shapes
forbiddenReason(state, point): ForbiddenPattern | null
findWinningLine(board, settings, point): Point[]
rulesFor(settings, stone): ColourRules   // the rules for one colour, handicap included
discCount(board) / scoreArea(board, size) / piecesHome(…)
lastMove(state): Point | null
longestPossibleGame(settings): number | null
endsOnItsOwn(settings): boolean          // false where pieces can wander for ever
```

終わったゲームには、`status`の`"won"`か`"draw"`、`winner`、`winBy`、列で勝った場合の`winningLine`があります。`winBy`は`"line"`、`"captures"`、`"count"`、`"camp"`、`"connection"`、`"territory"`、`"blocked"`などの`WinReason`です。

## 盤

```ts no-check
type Cell = "black" | "white" | "blocked" | "hot" | "worm" | null;
type Point = { row: number; col: number };

state.board: Cell[]                      // row-major, size × size
indexOf(size, point) / pointOf(size, index) / isOnBoard(size, point)
otherStone(stone)
```

`VARIANT_SPECS[variant].grid`は、そのゲームの伝統的な描き方を示します。囲碁のように線の交点に置くなら`"lines"`、チェッカーのようにマスの中に置くなら`"cells"`です。六角形の格子を使うゲーム（specの`connects`、`hexagon`、`chineseCheckers`）は、行ごとに半マスずらして描きます。`x = col + row / 2`、`y = row × √3 / 2`です。

## 棋譜と表記

```ts no-check
replayMoves(start, moves, choices?, facts?): GameState[]   // every position a record passed through
replayGame(stored: StoredGame): GameState                  // a stored game, as it stands
replayTimeline(stored: StoredGame): GameState[]
pointName(size, point): string            // "H8", counted from the bottom, with no I column
columnLetter(col) / rowNumber(size, row)
stonelessWord(kind): string | null        // "pass" or "timed out", for a move with no point
seededRandom(seed): () => number          // the generator every seeded choice uses
```

## 定数

`RULE_VARIANTS`、`RULE_VARIANT_LIST`、`VARIANT_SPECS`、`STONES`、`GAME_STATUS`、`MOVE_KINDS`、`WIN_REASONS`、`OPENING_RULES`、`DRAW_LIMITS`、`DEFAULT_SETTINGS`、`STAR_POINTS`などを使うと、文字列を直接書かずに値を比べられます。例は`state.status === GAME_STATUS.won`です。

## 描画

```ts no-check
boardSvg(state, options?): string        // one <svg> element, from "@johnmorrisdotca/narabe/draw"

type DrawBoardOptions = {
  width?: number; title?: string;        // pixels; what a screen reader says
  lastMove?: boolean; winningLine?: boolean;   // marked unless false
  forbidden?: boolean; legal?: boolean;  // off unless asked
  selected?: Point;                      // a piece picked up
}
```

## React

```ts no-check
useNarabe(settings?): {
  state: GameState; choices: TurnChoices | null;
  play(point, kind?, colour?): void; move(from, to): void; place(cells): void;
  twist(quadrant, clockwise): void; pass(): void;
  undo(): void; canUndo: boolean; reset(settings?): void;
}
```

## 種類からゲームを探す

ゲーム一覧には、各ルールのID、盤の大きさ、ルールのタグがあります。検索には、タグのID、名前、読み方、英語・日本語・フランス語の検索語が使えます。各ゲームのタグには上位のタグも含まれるため、飛び越して取るゲームは「取り」にも表示されます。

```ts
import { facets, findGames, TAGS } from "@johnmorrisdotca/narabe/catalogue";

console.log(findGames("territory games").map(({ variant }) => variant)); // ["go"]
console.log(findGames({ tag: ["territory", "connection"], size: 13 }).map(({ variant }) => variant)); // ["hex", "go"]
console.log(facets({ tag: "jumping-capture" }).tags.capture); // 6
console.log(TAGS.find(({ id }) => id === "territory")?.en); // "Territory"
```

`GAME_CATALOGUE`は、`RULE_VARIANT_LIST`と同じ順の全一覧です。`findGames()`には、文字列か、`text`、`tag`、`size`を持つ絞り込み条件を渡します。タグを一覧で渡すと、どれか1つに合うゲームを返します。`facets(query).tags`は、合うゲームをタグごとに1回ずつ数えます。コマンドラインでは、同じ検索語を`narabe games [query]`で使えます。
