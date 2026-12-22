---
title: コマンドライン
section: how-to
order: 12
description: ターミナルからゲームを一覧にし、盤を描き、ランダムに対局し、保存した棋譜を再生します。
---

## コマンドとオプション

```sh
npx @johnmorrisdotca/narabe games                                 # every game, with its boards
npx @johnmorrisdotca/narabe board renju --size 9                  # a starting position, as text
npx @johnmorrisdotca/narabe play renju --size 9 --seed 7          # random play to the end
npx @johnmorrisdotca/narabe play hex --size 11 --seed 7 --record > hex.json
npx @johnmorrisdotca/narabe replay hex.json                       # read it back through the engine
npx @johnmorrisdotca/narabe simulate reversi --games 200 --seed 1 # count how random games end
```

| コマンド・オプション | 内容 |
| --- | --- |
| `games [query]` | ゲームのID、盤の大きさ、最初の大きさを一覧にします。タグやゲームのIDで探すこともできます |
| `board <game>` | 開始の局面を文字で表示します。Xは黒、Oは白、`#`は使えないマスです |
| `play <game>` | 終局するか打ち切るまでランダムに打ち、局面と結果を表示します |
| `replay <file>` | 保存したゲームをファイルか`--stdin`から読み、エンジンで再生します。最後まで再生できないときは終了コード1です |
| `simulate <game>` | ランダムな対局を何回も行い、黒の勝ち、白の勝ち、引き分け、終わらなかった対局を数えます |
| `-s`, `--seed N` | ゲームの偶然を決める数です。指定しないときは新しい数を選び、標準エラーに表示します |
| `--size N` | 盤の一辺の大きさです。指定しないときは、そのゲームの最初の大きさです |
| `--games N` | `simulate`で行う対局の数です |
| `--record` | `play`で、保存したゲームをJSONで出力します。`replay`でそのまま使えます |
| `--stdin` | `replay`で、保存したゲームを標準入力から読みます |
| `-j`, `--json` | JSONで出力します |
| `--lang L` | `en`、`ja`、`fr`のどれかです |

手はランダムです。エンジンの動きを見たり棋譜を確かめたりするためのもので、打ち手ではありません。駒を動かすゲームはランダムに打つと終わらないことがあるため、`play`はしばらくすると打ち切り、そのことを表示します。終了コードは、うまくいけば0、頼まれたことができなければ1、コマンドが間違っていれば2です。同じシードなら、どのコンピューターでも同じ対局になります。
